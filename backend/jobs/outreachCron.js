// cron/outreachCron.js
const cron = require("node-cron");
const VendorOutreachService = require("../service/vendorOutreachService");

// 10:00 AM Asia/Kolkata daily -> cron uses server time; adjust or use TZ
cron.schedule("0 10 * * *", async () => {
  try {
    console.log("⏰ Outreach cron: start sequences for new vendors...");
    await VendorOutreachService.startSequenceForEligibleVendors();

    console.log("⏰ Outreach cron: process due follow-ups...");
    await VendorOutreachService.processDueFollowUps();

    console.log("✅ Outreach cron completed");
  } catch (e) {
    console.error("❌ Outreach cron error:", e);
  }
}, {
  timezone: "Asia/Kolkata"
});

module.exports = {};
