const express = require('express');
const router = express.Router();
const db = require("../db");

// Get email statistics for admin dashboard
router.get('/email-stats', async (req, res) => {
    try {
        // Get this week's email count
        const [thisWeekEmails] = await db.promise().query(`
            SELECT COUNT(*) as count 
            FROM performance_email_logs 
            WHERE email_sent_date >= DATE_SUB(CURDATE(), INTERVAL DAYOFWEEK(CURDATE())-1 DAY)
            AND email_status = 'sent'
        `);

        // Get total free vendors
        const [totalFreeVendors] = await db.promise().query(`
            SELECT COUNT(*) as count 
            FROM vendors 
            WHERE is_featured = 0 AND email IS NOT NULL AND email != ''
        `);

        // Get email failures this week
        const [emailFailures] = await db.promise().query(`
            SELECT COUNT(*) as count 
            FROM performance_email_logs 
            WHERE email_sent_date >= DATE_SUB(CURDATE(), INTERVAL DAYOFWEEK(CURDATE())-1 DAY)
            AND email_status = 'failed'
        `);

        res.status(200).json({
            success: true,
            stats: {
                thisWeek: thisWeekEmails[0].count,
                totalFreeVendors: totalFreeVendors[0].count,
                failures: emailFailures[0].count
            }
        });

    } catch (error) {
        console.error('Error getting email stats:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to get email statistics' 
        });
    }
});

// Get recent email logs for admin
router.get('/email-logs', async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const offset = (page - 1) * limit;

        const [logs] = await db.promise().query(`
            SELECT pel.*, v.name as vendor_name, v.email as vendor_email
            FROM performance_email_logs pel
            JOIN vendors v ON pel.vendor_id = v.id
            ORDER BY pel.created_at DESC
            LIMIT ? OFFSET ?
        `, [parseInt(limit), parseInt(offset)]);

        const [totalCount] = await db.promise().query(`
            SELECT COUNT(*) as count FROM performance_email_logs
        `);

        res.status(200).json({
            success: true,
            logs: logs,
            totalCount: totalCount[0].count,
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalCount[0].count / limit)
        });

    } catch (error) {
        console.error('Error getting email logs:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to get email logs' 
        });
    }
});

// routes/adminEmail.js (or a new /routes/outreachAdmin.js)
router.get("/outreach-stats", async (req, res) => {
  try {
    const [[{ activeSequences = 0 }]] = await db.promise().execute(
      `SELECT COUNT(*) AS activeSequences FROM vendor_outreach_status WHERE status='active'`
    );
    const [[{ completed = 0 }]] = await db.promise().execute(
      `SELECT COUNT(*) AS completed FROM vendor_outreach_status WHERE status='completed'`
    );
    const [[{ unsubscribed = 0 }]] = await db.promise().execute(
      `SELECT COUNT(*) AS unsubscribed FROM vendor_outreach_status WHERE status='unsubscribed'`
    );
    const [[{ emailsLast7d = 0 }]] = await db.promise().execute(
      `SELECT COUNT(*) AS emailsLast7d FROM email_logs WHERE sent_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`
    );

    res.json({ success: true, stats: { activeSequences, completed, unsubscribed, emailsLast7d } });
  } catch (e) {
    res.status(500).json({ success: false });
  }
});


module.exports = router;
