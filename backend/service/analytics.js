const express = require("express")
const PerformanceEmailService = require("./performanceEmailService")
const db = require("../db")

const router = express.Router()

// helper: get or create analytics row (lifetime totals)
async function getOrCreateAnalyticsRow(vendorId) {
  const [rows] = await db.promise().execute(
    "SELECT id, profile_impressions, profile_clicks, leads_generated FROM vendor_analytics WHERE vendor_id = ? LIMIT 1",
    [vendorId]
  );
  if (rows.length > 0) return rows[0];

  // insert a new row with zeros
  await db.promise().execute(
    `INSERT INTO vendor_analytics 
     (vendor_id, profile_impressions, profile_clicks, leads_generated, created_at, updated_at)
     VALUES (?, 0, 0, 0, NOW(), NOW())`,
    [vendorId]
  );
  const [rows2] = await db.promise().execute(
    "SELECT id, profile_impressions, profile_clicks, leads_generated FROM vendor_analytics WHERE vendor_id = ? LIMIT 1",
    [vendorId]
  );
  return rows2[0];
}

// Send performance emails manually (for admin)
router.post("/send-performance-emails", async (req, res) => {
  try {
    console.log("📧 Manual performance email trigger initiated...")

    const result = await PerformanceEmailService.sendManualPerformanceEmails()

    res.json({
      success: true,
      message: "Performance emails sent successfully",
      result: result,
    })
  } catch (error) {
    console.error("❌ Manual email send failed:", error)
    res.status(500).json({
      success: false,
      message: "Failed to send performance emails",
      error: error.message,
    })
  }
})

// Get email statistics for admin dashboard
router.get("/email-stats", async (req, res) => {
  try {
    // Get total free vendors
    const [freeVendorsResult] = await db.promise().execute(`
            SELECT COUNT(*) as count
            FROM vendors v
            LEFT JOIN business_claims bc ON v.service_reg_id = bc.business_id 
                AND bc.business_type = 'vendor' 
                AND bc.claim_status = 'Approved'
            LEFT JOIN vendor_subscriptions vs ON v.service_reg_id = vs.vendor_id
            WHERE v.email IS NOT NULL 
                AND v.email != ''
                AND (vs.subscription_type IS NULL OR vs.subscription_type = 'free')
                AND bc.user_id IS NOT NULL
        `)

    // Get emails sent this week (you'll need to create an email_logs table)
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

    // For now, return mock data - you can implement email logging later
    const stats = {
      totalFreeVendors: freeVendorsResult[0]?.count || 0,
      thisWeek: 0, // Implement email logging to track this
      failures: 0, // Implement email logging to track this
      lastRun: null, // Implement email logging to track this
    }

    res.json({
      success: true,
      stats: stats,
    })
  } catch (error) {
    console.error("❌ Failed to get email stats:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get email statistics",
    })
  }
})

// Get vendor performance data (for testing)
router.get("/vendor-performance/:vendorId", async (req, res) => {
  try {
    const { vendorId } = req.params

    // Get vendor details
    const [vendorResult] = await db.promise().execute("SELECT * FROM vendors WHERE service_reg_id = ?", [vendorId])

    if (vendorResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      })
    }

    const vendor = vendorResult[0]
    const performanceData = await PerformanceEmailService.getVendorPerformanceData(vendor)

    res.json({
      success: true,
      vendor: vendor,
      performance: performanceData,
    })
  } catch (error) {
    console.error("❌ Failed to get vendor performance:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get vendor performance data",
    })
  }
})

// POST /api/analytics/track-impression
router.post("/track-impression", async (req, res) => {
  try {
    const { vendor_id, dwell_ms } = req.body;
    if (!vendor_id) return res.status(400).json({ success: false, message: "vendor_id is required" });

    // SERVER-SIDE guard if you want (optional but recommended)
    if (typeof dwell_ms === "number" && dwell_ms < 15000) {
      return res.status(200).json({ success: true, skipped: true, reason: "under-min-dwell" });
    }

    await db.promise().execute(
      `INSERT INTO vendor_analytics (vendor_id, profile_impressions, profile_clicks, leads_generated, created_at, updated_at)
       VALUES (?, 1, 0, 0, NOW(), NOW())
       ON DUPLICATE KEY UPDATE
         profile_impressions = profile_impressions + 1,
         updated_at = NOW()`,
      [vendor_id]
    );

    return res.json({ success: true });
  } catch (err) {
    console.error("track-impression error:", err);
    return res.status(500).json({ success: false });
  }
});

// POST /api/analytics/track-click
router.post("/track-click", async (req, res) => {
  try {
    const { vendor_id } = req.body;
    if (!vendor_id) return res.status(400).json({ success: false, message: "vendor_id is required" });

    await db.promise().execute(
      `INSERT INTO vendor_analytics (vendor_id, profile_impressions, profile_clicks, leads_generated, created_at, updated_at)
       VALUES (?, 0, 1, 0, NOW(), NOW())
       ON DUPLICATE KEY UPDATE
         profile_clicks = profile_clicks + 1,
         updated_at = NOW()`,
      [vendor_id]
    );

    return res.json({ success: true });
  } catch (err) {
    console.error("track-click error:", err);
    return res.status(500).json({ success: false });
  }
});

// GET /api/vendors/search?name=gul
router.get("/vendors/search", async (req, res) => {
  try {
    const { name } = req.query;

    if (!name || name.trim() === "") {
      return res.json({ success: true, vendors: [] });
    }

    const [rows] = await db
      .promise()
      .execute(
        "SELECT service_reg_id, vendor_name, email FROM vendors WHERE vendor_name LIKE ? LIMIT 10",
        [`%${name}%`]
      );

    res.json({ success: true, vendors: rows });
  } catch (error) {
    console.error("❌ Vendor search failed:", error);
    res.status(500).json({
      success: false,
      message: "Failed to search vendors",
      error: error.message,
    });
  }
});


// POST /api/analytics/send-performance-email/:vendorId
router.post("/send-performance-email/:vendorId", async (req, res) => {
  try {
    const { vendorId } = req.params;
    console.log(`📧 Sending performance email for vendor ${vendorId}...`);

    // fetch vendor from DB
    const [vendorResult] = await db.promise().execute(
      "SELECT * FROM vendors WHERE service_reg_id = ? LIMIT 1",
      [vendorId]
    );

    if (vendorResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    const vendor = vendorResult[0];

    // call PerformanceEmailService for this one vendor
    const result = await PerformanceEmailService.sendPerformanceEmailToVendor(vendor);

    res.json({
      success: true,
      message: `Performance email sent to vendor ${vendor.name}`,
      result,
    });
  } catch (error) {
    console.error("❌ Failed to send vendor email:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send vendor performance email",
      error: error.message,
    });
  }
});

module.exports = router
