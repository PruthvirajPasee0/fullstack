// routes/leads.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const db = require("../db.js");

const router = express.Router();

// Get Leads for Claimed Businesses (GET /get-leads)
router.get("/get-leads", async (req, res) => {
  const { vendor_id } = req.headers;
  
  if (!vendor_id) {
    return res.status(400).json({ 
      success: false, 
      message: "Vendor ID is required in headers" 
    });
  }

  try {
    // Query to get leads from bookings for claimed businesses
    const query = `
      SELECT 
        b.booking_id,
        b.full_name,
        b.phone,
        b.email,
        b.guests,
        b.rooms,
        b.function_types,
        b.booking_dates,
        b.appointment_date,
        b.created_at,
        b.vendor_id,
        b.venue_id,
        b.type,
        v.vendor_name,
        ve.venue_name,
        bc.business_type,
        bc.business_id,
        'partial' as access -- Default to partial access
      FROM bookings b
      LEFT JOIN business_claims bc ON (
        (b.vendor_id = bc.business_id AND bc.business_type = 'vendor') OR 
        (b.venue_id = bc.business_id AND bc.business_type = 'venue')
      )
      LEFT JOIN vendors v ON b.vendor_id = v.service_reg_id
      LEFT JOIN venues ve ON b.venue_id = ve.venue_id
      WHERE bc.user_id = ? 
        AND bc.claim_status = 'Approved'
        AND b.full_name IS NOT NULL
      ORDER BY b.created_at DESC
    `;

    const [results] = await db.promise().execute(query, [vendor_id]);
    
    // For demonstration, show first 2 leads with full access
    // In production, you'd check user's subscription/payment status
    const leadsWithAccess = results.map((lead, index) => ({
      ...lead,
      access: index < 2 ? 'full' : 'partial', // First 2 leads get full access
      // Blur sensitive info for partial access
      phone: index < 2 ? lead.phone : lead.phone ? '***-***-' + lead.phone.slice(-4) : null,
      email: index < 2 ? lead.email : lead.email ? '***@' + lead.email.split('@')[1] : null,
    }));

    res.json({ 
      success: true, 
      leads: leadsWithAccess 
    });

  } catch (err) {
    console.error("Get Leads Error:", err);
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch leads" 
    });
  }
});

// Create Lead (POST /user-leads) - Updated to work with existing bookings table
router.post("/user-leads", [
    body("ownerUserId").isInt().toInt(),
    body("ownerType").isIn(["vendor", "venue"]),
    body("customerName").isString().trim().notEmpty(),
    body("customerEmail").optional().isEmail().normalizeEmail(),
    body("customerMobile").optional().isString().trim().isLength({ min: 8 }),
    body("eventDate").optional().isISO8601().toDate(),
    body("guests").optional().isInt({ min: 1 }).toInt(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      ownerUserId,
      ownerType,
      customerName,
      customerEmail,
      customerMobile,
      eventType,
      eventDate,
      city,
      guests,
      budgetMin,
      budgetMax,
      message,
      sourceUrl,
    } = req.body;

    try {
      // Insert into bookings table instead of separate leads table
      const [result] = await db.promise().execute(
        `INSERT INTO bookings 
          (user_id, ${ownerType}_id, type, full_name, email, phone, guests, 
           booking_dates, appointment_date, function_types, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          1, // Temporary user_id for anonymous leads, you might want to create a system user
          ownerUserId,
          ownerType,
          customerName,
          customerEmail || null,
          customerMobile || null,
          guests || null,
          eventDate ? JSON.stringify([eventDate]) : null,
          eventDate || null,
          eventType ? JSON.stringify([eventType]) : null,
          'Pending'
        ]
      );

      res.json({ success: true, leadId: result.insertId });
    } catch (err) {
      console.error("Create Lead Error:", err);
      res.status(500).json({ 
        success: false, 
        message: "Failed to create lead" 
      });
    }
  }
);

// Unlock leads endpoint (for premium feature)
router.post("/unlock-leads", async (req, res) => {
  const { vendor_id } = req.headers;
  
  // Here you would typically:
  // 1. Check if user has paid for premium
  // 2. Update their subscription status
  // 3. Allow full access to all leads
  
  // For now, just return success
  res.json({ 
    success: true, 
    message: "Leads unlocked successfully" 
  });
});

module.exports = router;