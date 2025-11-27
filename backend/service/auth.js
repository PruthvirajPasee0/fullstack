const express = require("express");
require("dotenv").config();
const db = require("../db");
const bcrypt = require("bcrypt");
const app = express();
const crypto = require("crypto");
const sendEmail = require("../Utils/SendEmail");
const fs = require("fs");
const path = require("path");
const { getOptionMailFromAdmin } = require("../constant/EmailConstant"); 
const { getOptionBulkMailForVenuesVendors } = require("../constant/EmailConstant"); 

let otpStore = {};

app.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res
      .status(400)
      .json({ message: "Email, password, and role are required" });
  }

  // Check if the user exists

  const query = "SELECT * FROM user WHERE email = ? AND role = ?";
  db.query(query, [email, role], async (err, results) => {
    if (err || results.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const user = results[0];

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials pass" });
    }

    res.status(200).json({ message: "Login successful", userDate: user });
  });
});


app.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).send({ message: "Email is required" });
  }

  const otp = crypto.randomInt(100000, 999999);
  otpStore[email] = otp;

  setTimeout(() => {
    delete otpStore[email];
    // console.log(`OTP for ${email} has expired.`);
  }, 5 * 60 * 1000);

  //   const mailOptions = {
  //     from: "info@wedeazzy.com", // sender address
  //     to: email, // list of receivers
  //     subject: `SignUp OTP from Wedeazzy !!`,
  //     text: `Hello Lovely Couple,

  // Here is your OTP: ${otp}.

  // This will only be valid for 5 minutes.

  // Warm regards,
  // Wedeazzy Team`,
  //   };

  const templatePath = path.join(__dirname, "../constant/SendOTP.html");
  let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

  // Replace placeholders
  htmlTemplate = htmlTemplate.replace(/{{otp}}/g, otp);

  const mailOptions = {
    from: "info@wedeazzy.com",
    to: email,
    subject: `Welcome to Pets24x7, Here's your OTP!!!`,
    html: htmlTemplate,
  };

  try {
    await sendEmail(mailOptions);
    res.status(200).send({ message: "OTP sent successfully" });
  } catch (error) {
    console.log("Error :", error);
    res.status(500).send({ message: "Error sending email", error });
  }
});


// Verify OTP
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] && otpStore[email].toString() === otp) {
    delete otpStore[email]; // Clear OTP after verification
    res.status(200).send({ message: "OTP verified successfully" });
  } else {
    res.status(400).send({ message: "Invalid or expired OTP" });
  }
});
// --------------------- SEND CUSTOM EMAIL ---------------------
app.post("/send-custom-email", async (req, res) => {
  const { email, subject, message } = req.body;

  // Basic validation
  if (!email || !subject || !message) {
    return res
      .status(400)
      .json({ message: "Email, subject, and message are required." });
  }

  try {
    const mailOptions = getOptionMailFromAdmin(email, message, subject);

    await sendEmail(mailOptions);
    res.status(200).json({ message: "Custom email sent successfully." });
  } catch (error) {
    console.error("❌ Error sending custom email:", error);
    res.status(500).json({
      message: "Failed to send custom email.",
      error: error.message,
    });
  }
});
// --------------------- SEND BULK EMAIL ---------------------
app.post("/send-bulk-email", async (req, res) => {
  const { emails, subject, message } = req.body;
  const recipients = emails;

  // recipients should be array of plain email strings
  if (!recipients || !Array.isArray(recipients) || recipients.length === 0 || !subject || !message) {
    return res
      .status(400)
      .json({ message: "Recipients (array of emails), subject, and message are required." });
  }

  try {
    const mailOptions = getOptionBulkMailForVenuesVendors(
      recipients, // now just emails
      message,
      subject
    );

    await sendEmail(mailOptions);

    res.status(200).json({ message: "Bulk email sent successfully." });
  } catch (error) {
    console.error("❌ Error sending bulk email:", error);
    res.status(500).json({ message: "Failed to send bulk email.", error: error.message });
  }
});

// ========================
// FACEBOOK LOGIN
// ========================
app.post("/facebook-login", async (req, res) => {
  const { accessToken } = req.body;
  if (!accessToken) {
    return res
      .status(400)
      .json({ message: "Facebook access token is required" });
  }

  try {
    const fbResponse = await axios.get(
      `https://graph.facebook.com/me?fields=id,name,email&access_token=${accessToken}`
    );
    const { id, name, email } = fbResponse.data;

    if (!email)
      return res
        .status(400)
        .json({ message: "Facebook account must provide an email." });

    // Check if user exists
    const query = "SELECT * FROM user WHERE email = ?";
    db.query(query, [email], async (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", err });

      if (results.length === 0) {
        // Register the user
        const insert = "INSERT INTO user (name, email, role) VALUES (?, ?, ?)";
        db.query(insert, [name, email, "user"], (err, insertResult) => {
          if (err)
            return res
              .status(500)
              .json({ message: "Error registering Facebook user", err });

          const token = jwt.sign(
            { id: insertResult.insertId, email, role: "user" },
            JWT_SECRET,
            { expiresIn: "7d" }
          );
          return res.status(201).json({
            message: "Facebook login success",
            token,
            user: { id: insertResult.insertId, name, email, role: "user" },
          });
        });
      } else {
        const user = results[0];
        const token = jwt.sign(
          { id: user.id, email: user.email, role: user.role },
          JWT_SECRET,
          { expiresIn: "7d" }
        );
        return res
          .status(200)
          .json({ message: "Facebook login success", token, user });
      }
    });
  } catch (error) {
    return res.status(400).json({ message: "Invalid Facebook token", error });
  }
});

module.exports = app;
