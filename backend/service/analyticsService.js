const express = require("express");
const db = require("../db");

const app = express();
app.use(express.json());

// Helper to calculate current week
function getCurrentWeek() {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday
  const startDate = new Date(now);
  startDate.setDate(now.getDate() - dayOfWeek);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);
  endDate.setHours(23, 59, 59, 999);

  return {
    start: startDate.toISOString().split("T")[0],
    end: endDate.toISOString().split("T")[0],
  };
}

/**
 * 📊 Track profile view (impression)
 */
app.post("/track-profile-view", (req, res) => {
  const { vendorId } = req.body;
  const currentWeek = getCurrentWeek();

  const query = `
    INSERT INTO vendor_analytics (vendor_id, profile_impressions, week_start_date, week_end_date)
    VALUES (?, 1, ?, ?)
    ON DUPLICATE KEY UPDATE profile_impressions = profile_impressions + 1, updated_at = CURRENT_TIMESTAMP
  `;

  db.query(query, [vendorId, currentWeek.start, currentWeek.end], (err) => {
    if (err) {
      console.error("Error tracking profile view:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Profile view tracked", success: true });
  });
});

/**
 * 📊 Track profile click
 */
app.post("/track-profile-click", (req, res) => {
  const { vendorId } = req.body;
  const currentWeek = getCurrentWeek();

  const query = `
    INSERT INTO vendor_analytics (vendor_id, profile_clicks, week_start_date, week_end_date)
    VALUES (?, 1, ?, ?)
    ON DUPLICATE KEY UPDATE profile_clicks = profile_clicks + 1, updated_at = CURRENT_TIMESTAMP
  `;

  db.query(query, [vendorId, currentWeek.start, currentWeek.end], (err) => {
    if (err) {
      console.error("Error tracking profile click:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Profile click tracked", success: true });
  });
});

/**
 * 📊 Track lead generation
 */
app.post("/track-lead", (req, res) => {
  const { vendorId } = req.body;
  const currentWeek = getCurrentWeek();

  const query = `
    INSERT INTO vendor_analytics (vendor_id, leads_generated, week_start_date, week_end_date)
    VALUES (?, 1, ?, ?)
    ON DUPLICATE KEY UPDATE leads_generated = leads_generated + 1, updated_at = CURRENT_TIMESTAMP
  `;

  db.query(query, [vendorId, currentWeek.start, currentWeek.end], (err) => {
    if (err) {
      console.error("Error tracking lead:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Lead tracked", success: true });
  });
});

/**
 * 📊 Get vendor weekly analytics
 */
app.get("/vendor-analytics/:vendorId/:weekStart", (req, res) => {
  const { vendorId, weekStart } = req.params;

  const query = `
    SELECT * FROM vendor_analytics 
    WHERE vendor_id = ? AND week_start_date = ?
  `;

  db.query(query, [vendorId, weekStart], (err, rows) => {
    if (err) {
      console.error("Error fetching vendor analytics:", err);
      return res.status(500).json({ error: err.message });
    }

    if (rows.length === 0) {
      return res.json({
        profile_impressions: 0,
        profile_clicks: 0,
        leads_generated: 0,
      });
    }

    res.json(rows[0]);
  });
});

module.exports = app;
