// routes/outreach.js
const express = require("express");
const VendorOutreachService = require("../service/vendorOutreachService");

const router = express.Router();

// Start sequences for newly eligible vendors
router.post("/start", async (req, res) => {
  try {
    const result = await VendorOutreachService.startSequenceForEligibleVendors();
    res.json({ success: true, result });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Process due follow-ups (cron or manual)
router.post("/run-due", async (req, res) => {
  try {
    const result = await VendorOutreachService.processDueFollowUps();
    res.json({ success: true, result });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// Preview a template with a real vendor
// /api/outreach/preview?template=outreach.fup1&vendorId=101
router.get("/preview", async (req, res) => {
  try {
    const { template, vendorId } = req.query;
    const html = await VendorOutreachService.previewTemplate(template, vendorId);
    res.set("Content-Type", "text/html").send(html);
  } catch (e) {
    res.status(500).send(`<pre>${e.message}</pre>`);
  }
});

// Unsubscribe link in emails -> /api/outreach/unsubscribe?token=...
router.get("/unsubscribe", async (req, res) => {
  try {
    const { token } = req.query;
    await VendorOutreachService.unsubscribeWithToken(token);
    res.send(`<html><body style="font-family:Arial"><h2>You’ve been unsubscribed</h2><p>You will no longer receive outreach emails from Wedeazzy.</p></body></html>`);
  } catch (e) {
    res.status(400).send(`<html><body style="font-family:Arial"><h2>Invalid or expired link</h2></body></html>`);
  }
});

module.exports = router;
