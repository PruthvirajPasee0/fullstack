const express = require("express");
require("dotenv").config();
const db = require("../db");
const bcrypt = require("bcrypt");
const sendEmail = require("../Utils/SendEmail");
const passport = require("passport");
const {
  getOptionMailForAllThreeParties,
  getOptionMailForTwoParties,
  getOptionMailForAdmin,
} = require("../constant/EmailConstant");
const app = express();

// Get Booking Vendors

app.get("/get-booking-vendors", (req, res) => {
  const { user_id } = req.headers;

  const query = `
    SELECT 
      b.*, 
      v.vendor_name, 
      v.contact_number, 
      v.email AS vendor_email,
      v.service_reg_id
    FROM bookings b
    JOIN vendors v ON b.vendor_id = v.service_reg_id
    WHERE b.user_id = ?
    ORDER BY b.booking_id DESC
  `;

  db.query(query, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching vendor bookings:", err);
      return res.status(500).send({ error: "Database query failed" });
    }

    res.send({ results });
  });
});

// Send Email to All Three

app.post("/send-email-to-three", async (req, res) => {
  const {
    user_email,
    venue_email,
    venue_name,
    venue_phone_no,
    venue_rate,
    venue_address,
    venue_region_name,
    venue_state,
    venue_pincode,
  } = req.body;

  const mailOptions = getOptionMailForTwoParties(
    user_email,
    venue_email,
    venue_name,
    venue_phone_no,
    venue_rate,
    venue_address,
    venue_region_name,
    venue_state,
    venue_pincode
  );
  const mailOptions2 = getOptionMailForAdmin(
    user_email,
    venue_email,
    venue_name,
    venue_phone_no,
    venue_rate,
    venue_address,
    venue_region_name,
    venue_state,
    venue_pincode
  );
  try {
    await sendEmail(mailOptions);
    await sendEmail(mailOptions2);
    res
      .status(200)
      .send({ message: "Booking Email sent successfully to All Three!" });
  } catch (error) {
    console.log("Error :", error);
    res.status(500).send({ message: "Error sending email", error });
  }
});
app.post("/create-booking", (req, res) => {
  const {
    user_id,
    venue_id,
    vendor_id,
    type,
    status,
    booking_dates,
    appointment_date,
    full_name,
    phone,
    email,
    guests,
    rooms,
    function_types,
    notify_whatsapp,
  } = req.body;

  const query = `
    INSERT INTO bookings (
      user_id, venue_id, vendor_id, type, status,
      booking_dates, appointment_date, full_name, phone,
      email, guests, rooms, function_types, notify_whatsapp
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      user_id,
      venue_id,
      vendor_id,
      type,
      status,
      JSON.stringify(booking_dates),
      appointment_date,
      full_name,
      phone,
      email,
      guests,
      rooms,
      JSON.stringify(function_types),
      notify_whatsapp,
    ],
    (err, result) => {
      if (err) {
        console.error("Booking creation failed:", err);
        return res.status(500).json({ error: "Booking creation failed" });
      }

      // ✅ After booking is created, log a "lead generated" event
      const analyticsQuery = `
        INSERT INTO vendor_analytics (vendor_id, event_type, event_date)
        VALUES (?, 'lead_generated', NOW())
      `;

      db.query(analyticsQuery, [vendor_id], (analyticsErr) => {
        if (analyticsErr) {
          console.error("Failed to log lead in vendor_analytics:", analyticsErr);
          // we don’t return error here since booking already succeeded
        }
      });

      res.status(201).json({ message: "Booking created successfully" });
    }
  );
});

// 2. Read All Bookings
app.get("/get-bookings", (req, res) => {
  const { user_id, venue_id, vendor_id } = req.headers; // Get filters from headers
  const { page = 1, limit = 10, search = "", tab = "" } = req.query; // Pagination and search parameters

  console.log(venue_id);
  console.log(vendor_id);
  const offset = (page - 1) * limit;

  // Base query with JOINs
  let query = `
  SELECT 
    bookings.*, 
    bookings.full_name, 
    bookings.phone, 
    bookings.email, 
    bookings.guests, 
    bookings.rooms, 
    bookings.function_types, 
    bookings.notify_whatsapp,
    user.name AS user_name, 
    user.email AS user_email,
    user.mobile AS user_mobile,
    venues.venue_name AS venue_name,
    venues.user_id AS venue_owner_id,
    venues.venue_phone_no AS venue_phone_no,
    vendors.vendor_name AS vendor_name,
    vendors.vendor_service AS vendor_service,
    vendors.contact_number AS contact_number
    FROM bookings
    INNER JOIN user ON bookings.user_id = user.user_id
    LEFT JOIN venues ON bookings.venue_id = venues.venue_id
    LEFT JOIN vendors ON bookings.vendor_id = vendors.service_reg_id
    WHERE 1=1
  `;

  const params = [];
  if (user_id) {
    query += " AND bookings.user_id = ?";
    params.push(user_id);
  }
  if (venue_id) {
    query += " AND venues.user_id = ?";
    params.push(venue_id);
  }
  if (vendor_id) {
    query += ` AND bookings.vendor_id IN (
      SELECT business_id 
      FROM business_claims 
      WHERE user_id = ? AND business_type = 'vendor' AND claim_status = 'Approved'
    )`;
    params.push(vendor_id);
  }
  if (tab) {
    query += " AND bookings.status = ?";
    params.push(tab);
  }

  // Add search functionality
  if (search) {
    query += `
      AND (
        user.name LIKE ? OR 
        user.email LIKE ? OR 
        venues.venue_name LIKE ? OR 
        vendors.vendor_name LIKE ?
      )
    `;
    const searchPattern = `%${search}%`;
    params.push(searchPattern, searchPattern, searchPattern, searchPattern);
  }

  // Add sorting by created_at
  query += " ORDER BY bookings.created_at DESC";

  // Add pagination
  query += " LIMIT ? OFFSET ?";
  params.push(parseInt(limit, 10), offset);

  // Query to get the total count
  let countQuery = `
    SELECT COUNT(*) AS total
    FROM bookings
    INNER JOIN user ON bookings.user_id = user.user_id
    LEFT JOIN venues ON bookings.venue_id = venues.venue_id
    LEFT JOIN vendors ON bookings.vendor_id = vendors.service_reg_id
    WHERE 1=1
  `;

  // Add the same filters to the count query
  if (user_id) {
    countQuery += " AND bookings.user_id = ?";
  }
  if (venue_id) {
    countQuery += " AND venues.user_id = ?";
  }
  if (vendor_id) {
    countQuery += ` AND bookings.vendor_id IN (
      SELECT business_id 
      FROM business_claims 
      WHERE user_id = ? AND business_type = 'vendor' AND claim_status = 'Approved'
    )`;
  }
  if (tab) {
    countQuery += " AND bookings.status = ?";
  }
  if (search) {
    countQuery += `
      AND (
        user.name LIKE ? OR 
        user.email LIKE ? OR 
        venues.venue_name LIKE ? OR 
        vendors.vendor_name LIKE ?
      )
    `;
  }
  countQuery +=
    " AND (bookings.venue_id IS NOT NULL OR bookings.vendor_id IS NOT NULL)";

  // Execute the count query first
  db.query(
    countQuery,
    params.slice(0, params.length - 2),
    (countErr, countResults) => {
      if (countErr) {
        console.error("Error fetching booking count:", countErr);
        return res
          .status(500)
          .json({ error: "Failed to fetch booking count." });
      }

      const totalRecords = countResults[0]?.total || 0; // Get the total records
      const totalPages = Math.ceil(totalRecords / limit); // Calculate total pages

      // Execute the main query
      db.query(query, params, (err, results) => {
        if (err) {
          console.error("Error fetching bookings:", err);
          return res.status(500).json({ error: "Failed to fetch bookings." });
        }

        // Respond with results, pagination info, and total pages
        res.json({
          results,
          success: true,
          pagination: {
            currentPage: parseInt(page, 10),
            limit: parseInt(limit, 10),
            totalPages,
          },
        });
      });
    }
  );
});

// 3. Read a Single Booking by ID
app.get("/get-booking/:id", (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM bookings WHERE booking_id = ?";
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching booking:", err);
      return res.status(500).send("Failed to fetch booking.");
    }
    if (results.length === 0) {
      return res.status(404).send("Booking not found.");
    }
    res.json(results[0]);
  });
});


// 4. Update a Booking
app.put("/update-booking/:id", (req, res) => {
  const { id } = req.params;
  const { status, booking_dates, appointment_date } = req.body;

  const query = `
    UPDATE bookings
    SET status = ?, booking_dates = ?, appointment_date = ?
    WHERE booking_id = ?
  `;

  db.query(
    query,
    [status, JSON.stringify(booking_dates), appointment_date, id],
    (err, result) => {
      if (err) {
        console.error("Error updating booking:", err);
        return res.status(500).send("Failed to update booking.");
      }
      if (result.affectedRows === 0) {
        return res.status(404).send("Booking not found.");
      }
      db.query(
        "select * from bookings where booking_id = ?",
        [id],
        (err, result) => {
          const bookingDetails = result[0];
          sendBookingEnqueryMail(
            bookingDetails?.user_id,
            bookingDetails?.venue_id,
            bookingDetails?.vendor_id,
            bookingDetails?.type,
            status,
            JSON.stringify(booking_dates),
            appointment_date
          );
        }
      );
      res.json({ message: "Booking updated successfully!", success: true });
    }
  );
});

// 5. Delete a Booking
app.delete("/delete-booking/:id", (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM bookings WHERE booking_id = ?";
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error deleting booking:", err);
      return res.status(500).send("Failed to delete booking.");
    }
    if (result.affectedRows === 0) {
      return res.status(404).send("Booking not found.");
    }
    res.json({ message: "Booking deleted successfully!", success: true });
  });
});

const sendBookingEnqueryMail = async (
  user_id,
  venue_id,
  vendor_id,
  type,
  status,
  booking_dates,
  appointment_date
) => {
  let userData = null;
  let venueData = null;
  let vendorData = null;
  let mailOptions = null;
  db.query(`select * from user where user_id = ?`, [user_id], (err, result) => {
    userData = result[0];
    if (type === "venue") {
      db.query(
        `select * from venues where venue_id = ?`,
        [venue_id],
        (err, result) => {
          venueData = result[0];
          mailOptions = {
            from: "info@wedeazzy.com",
            to: userData.email,
            subject: `🗓️ Your Visit is Scheduled – We Can’t Wait to Welcome You!`,
            text: `Dear ${userData.name},
      
      We’re excited to confirm your visit to ${
        type === "venue" ? "Venue" : "Service"
      }! Here are the details of your scheduled appointment and booking information for your convenience.
      
      Booking Details:
      Booking Date: ${booking_dates}
      Venue Name: ${venueData.venue_name}
      Location: ${venueData.venue_map_url}
      
      Appointment Details:
      Scheduled Visit Date and Time: ${appointment_date}
      
      Your booking status is : ${status}
      If you have any questions, updates, or special requests ahead of your visit, please don’t hesitate to reach out to us at wedeazzy@gmail.com or +91 99300 90487.
      
      We look forward to welcoming you and helping make your event truly special!
      
      Warm regards,
      Wedeazzy Team`,
          };
          sendEmail(mailOptions);
        }
      );
    } else {
      db.query(
        `select * from vendors where service_reg_id = ?`,
        [vendor_id],
        (err, result) => {
          vendorData = result[0];
          mailOptions = {
            from: "info@wedeazzy.com",
            to: userData.email,
            subject: `🗓️ Your Visit is Scheduled – We Can’t Wait to Welcome You!`,
            text: `Dear ${userData.name},
      
      We’re excited to confirm your visit to ${
        type === "venue" ? "Venue" : "Service"
      }! Here are the details of your scheduled appointment and booking information for your convenience.
      
      Booking Details:
      Booking Date: ${booking_dates}
      Venue Name: ${vendorData.vendor_name}
      Location: ${vendorData.maplink}
      Service : ${vendorData.vendor_service}
      
      Your booking status is : ${status}
      If you have any questions, updates, or special requests ahead of your visit, please don’t hesitate to reach out to us at wedeazzy@gmail.com or +91 99300 90487.
      
      We look forward to welcoming you and helping make your event truly special!
      
      Warm regards,
      Wedeazzy Team`,
          };
          sendEmail(mailOptions);
        }
      );
    }
  });
};
module.exports = app;
