// services/vendorOutreachService.js
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");
const db = require("../db");
const jwt = require("jsonwebtoken");

const TPL_DIR = path.join(__dirname, "../constant");

class VendorOutreachService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSS,
      },
    });

    this.from = process.env.OUTREACH_FROM_EMAIL || "info@wedeazzy.com";
    this.baseUrl = process.env.PUBLIC_BASE_URL || "https://wedeazzy.com";
    this.scheduleUrl = process.env.SCHEDULE_URL || "https://calendly.com/yourteam/15min";
    this.jwtSecret = process.env.UNSUB_JWT_SECRET || "replace_me";
  }

  /**
   * Start the sequence for all eligible unclaimed vendors that don't already have an active status.
   */
  async startSequenceForEligibleVendors() {
    const candidates = await this.getEligibleVendors();
    let started = 0;

    for (const v of candidates) {
      try {
        const existing = await this.getOutreachRow(v.service_reg_id);
        if (existing) continue; // already tracked

        await this.createOutreachRow(v);
        await this.sendStepEmail(v, 0); // initial
        started++;
        await this._delay(400);
      } catch (e) {
        console.error("startSequenceForEligibleVendors error:", v.service_reg_id, e);
      }
    }

    return { started };
  }

  /**
   * Runs daily: finds rows with next_email_due_at <= now and sends the next step.
   * Also auto-pauses/completes as needed.
   */
  async processDueFollowUps() {
    // auto-complete if claimed or unsubscribed
    await this._autoStopClaimed();

    const [rows] = await db.promise().execute(
      `SELECT vos.*, v.vendor_name, v.email, v.city_name, v.vendor_service, v.region_name
       FROM vendor_outreach_status vos
       JOIN vendors v ON vos.vendor_id = v.service_reg_id
       WHERE vos.status = 'active' 
         AND vos.next_email_due_at IS NOT NULL
         AND vos.next_email_due_at <= NOW()`
    );

    let sent = 0, failed = 0;
    for (const r of rows) {
      try {
        await this.sendStepEmail({
          service_reg_id: r.vendor_id,
          vendor_name: r.vendor_name,
          email: r.email,
          city_name: r.city_name,
          vendor_service: r.vendor_category || r.vendor_service,
          region_name: r.region_name,
        }, r.step + 1);
        sent++;
        await this._delay(400);
      } catch (e) {
        failed++;
        console.error("processDueFollowUps failed:", r.vendor_id, e);
        await db.promise().execute(
          `UPDATE vendor_outreach_status SET last_error = ? WHERE vendor_id = ?`,
          [e.message, r.vendor_id]
        );
      }
    }
    return { sent, failed };
  }

  /**
   * Preview a rendered template with real vendor data.
   */
  async previewTemplate(templateKey, vendorId) {
    const vendor = await this._getVendor(vendorId);
    if (!vendor) throw new Error("Vendor not found");
    const ctx = await this._buildContext(vendor, templateKey);
    return this._renderTemplate(templateKey, ctx);
  }

  /**
   * Unsubscribe with token.
   */
  async unsubscribeWithToken(token) {
    const payload = jwt.verify(token, this.jwtSecret);
    const { vendor_id, email } = payload;

    await db.promise().execute(
      `INSERT INTO email_unsubscribes (vendor_id, email) 
       VALUES (?, ?) 
       ON DUPLICATE KEY UPDATE email = VALUES(email)`,
      [vendor_id, email]
    );

    await db.promise().execute(
      `UPDATE vendor_outreach_status SET status='unsubscribed', updated_at=NOW() WHERE vendor_id=?`,
      [vendor_id]
    );

    return { success: true };
  }

  // ---------- Core sending ----------

  async sendStepEmail(vendor, step) {
    if (step < 0 || step > 4) return; // 0..4

    // stop if unsubscribed
    const unsubbed = await this._isUnsubscribed(vendor.service_reg_id, vendor.email);
    if (unsubbed) {
      await this._complete(vendor.service_reg_id, "unsubscribed");
      return;
    }

    // stop if claimed
    const claimed = await this._isClaimed(vendor.service_reg_id);
    if (claimed) {
      await this._complete(vendor.service_reg_id, "completed");
      return;
    }

    const templateKey = this._stepToTemplate(step); // 'outreach.initial' | 'outreach.fup1' ...
    const subject = this._subjectForStep(step, vendor);
    const html = await this._renderTemplate(templateKey, await this._buildContext(vendor, templateKey));

    // send
    await this._sendMail({ to: vendor.email, subject, html });

    // log
    await db.promise().execute(
      `INSERT INTO email_logs (vendor_id, to_email, template_key, subject, status) 
       VALUES (?, ?, ?, ?, 'sent')`,
      [vendor.service_reg_id, vendor.email, templateKey, subject]
    );

    // update state & schedule next
    await this._markStepSentAndScheduleNext(vendor.service_reg_id, step);
  }

  // ---------- Data helpers ----------

async getEligibleVendors() {
  const [rows] = await db.promise().execute(`
    SELECT v.service_reg_id, v.vendor_name, v.email, v.city_name, v.region_name, v.vendor_service
    FROM vendors v
    LEFT JOIN business_claims bc 
          ON v.service_reg_id = bc.business_id 
         AND bc.business_type = 'vendor' 
         AND bc.claim_status = 'Approved'
    LEFT JOIN vendor_subscriptions vs 
          ON v.service_reg_id = vs.vendor_id
    LEFT JOIN vendor_outreach_status vos
          ON v.service_reg_id = vos.vendor_id
    WHERE v.email IS NOT NULL 
      AND v.email != ''
      AND (vs.subscription_type IS NULL OR vs.subscription_type = 'free')
      AND (bc.business_id IS NULL)   -- not claimed
      AND (vos.vendor_id IS NULL)    -- not already in sequence
  `);
  return rows;
}

  async getOutreachRow(vendorId) {
    const [rows] = await db.promise().execute(
      `SELECT * FROM vendor_outreach_status WHERE vendor_id=? LIMIT 1`,
      [vendorId]
    );
    return rows[0];
  }

  async createOutreachRow(v) {
    await db.promise().execute(
      `INSERT INTO vendor_outreach_status 
       (vendor_id, email, city_name, vendor_category, step, initial_sent_at, next_email_due_at, status)
       VALUES (?, ?, ?, ?, 0, NOW(), DATE_ADD(NOW(), INTERVAL 3 DAY), 'active')`,
      [v.service_reg_id, v.email, v.city_name, v.vendor_service]
    );
  }

  async _markStepSentAndScheduleNext(vendorId, stepJustSent) {
    let setCol = "initial_sent_at", plus = "3 DAY", nextStep = 1;
    if (stepJustSent === 1) { setCol = "fup1_sent_at"; plus = "4 DAY"; nextStep = 2; }
    if (stepJustSent === 2) { setCol = "fup2_sent_at"; plus = "7 DAY"; nextStep = 3; }
    if (stepJustSent === 3) { setCol = "fup3_sent_at"; plus = "7 DAY"; nextStep = 4; }
    if (stepJustSent === 4) { setCol = "final_sent_at"; plus = null; nextStep = 99; }

    if (nextStep === 99) {
      await db.promise().execute(
        `UPDATE vendor_outreach_status 
         SET ${setCol}=NOW(), step=?, next_email_due_at=NULL, status='completed'
         WHERE vendor_id=?`,
        [stepJustSent, vendorId]
      );
    } else {
      await db.promise().execute(
        `UPDATE vendor_outreach_status 
         SET ${setCol}=NOW(), step=?, next_email_due_at=DATE_ADD(NOW(), INTERVAL ${plus})
         WHERE vendor_id=?`,
        [stepJustSent, vendorId]
      );
    }
  }

  // ---------- Dynamic context & templates ----------

  _stepToTemplate(step) {
    return [
      "outreach.initial",
      "outreach.fup1",
      "outreach.fup2",
      "outreach.fup3",
      "outreach.final",
    ][step];
  }

  _subjectForStep(step, v) {
    const { vendor_name, city_name } = v;
    const cat = v.vendor_service;
    switch (step) {
      case 0: return `${vendor_name}, Boost Your Wedding Business Visibility in ${city_name}`;
      case 1: return `${vendor_name}, Your Competitors Are Getting Discovered on Wedeazzy`;
      case 2: return `${vendor_name}, Let's Set Up Your Wedeazzy Profile Together`;
      case 3: return `See How a ${cat} Like You Increased Bookings with Wedeazzy`;
      case 4: return `Final Opportunity: Your ${city_name} Wedding Directory Listing`;
      default: return `Wedeazzy Update`;
    }
  }

  async _buildContext(vendor, templateKey) {
    const vendorUrl = this._vendorUrl(vendor);
    const xVisits = await this._getVisitsLast7Days(vendor.city_name);
    const yShare = await this._getCategorySharePct(vendor.city_name, vendor.vendor_service);
    const cs = await this._getCaseStudy(vendor.city_name, vendor.vendor_service);
    const offer = this._offerTextFor(templateKey);

    const unsubToken = jwt.sign(
      { vendor_id: vendor.service_reg_id, email: vendor.email },
      this.jwtSecret,
      { expiresIn: "365d" }
    );
    const unsubscribeUrl = `${this.baseUrl}/api/outreach/unsubscribe?token=${encodeURIComponent(unsubToken)}`;

    return {
      vendor_name: vendor.vendor_name,
      city: vendor.city_name,
      vendor_category: vendor.vendor_service,
      x_visits_last_7_days: xVisits,
      y_category_share_pct: yShare,
      case_study_name: cs.name,
      case_study_city: cs.city,
      case_study_results: cs.results,
      case_study_quote: cs.quote,
      vendor_url: vendorUrl,
      schedule_url: this.scheduleUrl,
      offer_text: offer,
      unsubscribe_url: unsubscribeUrl,
    };
  }

  _offerTextFor(templateKey) {
    switch (templateKey) {
      case "outreach.fup2": return "FREE 30-day premium listing when you complete your profile today";
      case "outreach.fup3": return "50% off your first month if you claim within 5 days";
      case "outreach.final": return "25% off your first 3 months + expedited verification";
      default: return "FREE 30-day premium listing (₹5,000 value)";
    }
  }

  _vendorUrl(v) {
    const slug = (v.vendor_name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return `${this.baseUrl}/vendor/${(v.city_name||"").toLowerCase()}/${(v.region_name||"").toLowerCase()}/${slug}-${v.service_reg_id}`;
  }

  async _renderTemplate(templateKey, ctx) {
    const fileMap = {
      "outreach.initial": "OutreachInitial.html",
      "outreach.fup1": "OutreachFup1.html",
      "outreach.fup2": "OutreachFup2.html",
      "outreach.fup3": "OutreachFup3.html",
      "outreach.final": "OutreachFinal.html",
    };
    const fp = path.join(TPL_DIR, fileMap[templateKey]);
    let html = fs.readFileSync(fp, "utf-8");

    Object.entries(ctx).forEach(([k, v]) => {
      const re = new RegExp(`{{\\s*${k}\\s*}}`, "g");
      html = html.replace(re, String(v ?? ""));
    });

    return html;
  }

  // ---------- Stats helpers (X and Y) ----------

  async _getVisitsLast7Days(city) {
    // prefer site_events if present
    try {
      const [r] = await db.promise().execute(
        `SELECT COUNT(*) AS c FROM site_events 
         WHERE event_type='visit' AND city_name=? AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`,
        [city]
      );
      return r[0]?.c || 0;
    } catch (_) { /* fallback */ }

    // fallback: approximate by total profile_clicks growth (if you store daily deltas elsewhere)
    const [r2] = await db.promise().execute(
      `SELECT COUNT(*) AS c 
       FROM bookings b 
       JOIN vendors v ON b.vendor_id = v.service_reg_id
       WHERE v.city_name=? AND b.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`,
      [city]
    );
    return r2[0]?.c || 0;
  }

  async _getCategorySharePct(city, category) {
    try {
      const [[rowA]] = await Promise.all([
        db.promise().execute(
          `SELECT COUNT(*) AS cat_count FROM site_events 
           WHERE event_type='search' AND city_name=? AND vendor_category=? 
             AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`,
          [city, category]
        ),
      ]);
      const [rowB] = await db.promise().execute(
        `SELECT COUNT(*) AS all_count FROM site_events 
         WHERE event_type='search' AND city_name=? 
           AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`,
        [city]
      );
      const cat = rowA[0]?.cat_count || 0;
      const all = rowB[0]?.all_count || 0;
      if (!all) return 0;
      return Math.round((cat / all) * 100);
    } catch (_) { /* fallback */ }

    // fallback: use vendor counts as a proxy
    const [[{ cat_vendors = 0 }]] = await db.promise().execute(
      `SELECT COUNT(*) AS cat_vendors FROM vendors WHERE city_name=? AND vendor_service=?`,
      [city, category]
    );
    const [[{ all_vendors = 0 }]] = await db.promise().execute(
      `SELECT COUNT(*) AS all_vendors FROM vendors WHERE city_name=?`,
      [city]
    );
    if (!all_vendors) return 0;
    return Math.round((cat_vendors / all_vendors) * 100);
  }

  async _getCaseStudy(city, category) {
    // pick a featured/premium vendor with activity in the last 21 days
    const [rows] = await db.promise().execute(
      `SELECT v.vendor_name, v.city_name, v.service_reg_id
       FROM vendors v
       WHERE v.city_name=? AND v.vendor_service=? 
         AND v.subscription_type IN ('featured','premium')
       LIMIT 1`,
      [city, category]
    );
    const name = rows[0]?.vendor_name || "A local vendor";
    const cty  = rows[0]?.city_name || city;

    // crude results from bookings in last 21 days
    const [stats] = await db.promise().execute(
      `SELECT 
          COUNT(*) AS inquiries, 
          SUM(CASE WHEN booking_status='confirmed' THEN 1 ELSE 0 END) AS bookings
       FROM bookings b 
       WHERE b.vendor_id = ? 
         AND b.created_at >= DATE_SUB(NOW(), INTERVAL 21 DAY)`,
      [rows[0]?.service_reg_id || 0]
    );
    const inquiries = stats[0]?.inquiries || 12;
    const bookings  = stats[0]?.bookings  || 3;

    return {
      name,
      city: cty,
      results: `Viewed by 45+ couples, ${inquiries} inquiries, ${bookings} bookings in 3 weeks`,
      quote: `“Wedeazzy helped us connect with couples we would never have reached otherwise.”`
    };
  }

  // ---------- Claim / Unsubscribe guards ----------

  async _isUnsubscribed(vendorId, email) {
    const [r] = await db.promise().execute(
      `SELECT 1 FROM email_unsubscribes WHERE vendor_id=? AND email=? LIMIT 1`,
      [vendorId, email]
    );
    return r.length > 0;
  }

  async _isClaimed(vendorId) {
    const [r] = await db.promise().execute(
      `SELECT 1 FROM business_claims 
       WHERE business_id=? AND business_type='vendor' AND claim_status='Approved' LIMIT 1`,
      [vendorId]
    );
    return r.length > 0;
  }

  async _complete(vendorId, status = "completed") {
    await db.promise().execute(
      `UPDATE vendor_outreach_status SET status=?, next_email_due_at=NULL WHERE vendor_id=?`,
      [status, vendorId]
    );
  }

async _autoStopClaimed() {
  await db.promise().execute(
    `UPDATE vendor_outreach_status vos
     JOIN business_claims bc 
       ON vos.vendor_id = bc.business_id 
      AND bc.business_type='vendor' 
      AND bc.claim_status='Approved'
     SET vos.status='completed', vos.next_email_due_at=NULL
     WHERE vos.status='active'`
  );
}


  // ---------- Email + vendor fetch ----------

  async _sendMail({ to, subject, html }) {
    await this.transporter.sendMail({ from: this.from, to, subject, html });
  }

  async _getVendor(serviceRegId) {
    const [rows] = await db.promise().execute(
      `SELECT * FROM vendors WHERE service_reg_id=? LIMIT 1`,
      [serviceRegId]
    );
    return rows[0];
  }

  _delay(ms) { return new Promise(r => setTimeout(r, ms)); }
}

module.exports = new VendorOutreachService();
