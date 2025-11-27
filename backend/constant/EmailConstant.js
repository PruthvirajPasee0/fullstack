const fs = require("fs");
const path = require("path");

const getOptionMailForUserOnboarding = (name, email, password) => {
  const templatePath = path.join(__dirname, "../constant/AccountCreation.html");
  let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

  // Replace placeholders
  htmlTemplate = htmlTemplate
    .replace(/{{name}}/g, name)
    .replace(/{{email}}/g, email)
    .replace(/{{password}}/g, password);

  const mailOptions = {
    from: "pets24x7.com@gmail.com",
    to: email,
    subject: `Let’s Pamper Your Pet with Love at Pets24x7!!! 🐾`,
    html: htmlTemplate,
  };
  return mailOptions;
};

const getOptionMailForTwoParties = (
  user_email,
  venue_email,
  venue_name,
  venue_phone_no,
  venue_rate,
  venue_address,
  venue_region_name,
  venue_state,
  venue_pincode
) => {
  const templatePath = path.join(
    __dirname,
    "../constant/UserBookingCreationEmail.html"
  );
  let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

  // Replace placeholders
  htmlTemplate = htmlTemplate
    .replace(/{{user_email}}/g, user_email)
    .replace(/{{venue_email}}/g, venue_email)
    .replace(/{{venue_name}}/g, venue_name)
    .replace(/{{venue_phone_no}}/g, venue_phone_no)
    .replace(/{{venue_rate}}/g, venue_rate)
    .replace(/{{venue_address}}/g, venue_address)
    .replace(/{{venue_region_name}}/g, venue_region_name)
    .replace(/{{venue_state}}/g, venue_state)
    .replace(/{{venue_pincode}}/g, venue_pincode);

  // const mailOptions = {
  //   from: "pets24x7.com@gmail.com",
  //   to: [user_email],
  //   subject: `Booking Success, Let's Plan Your Perfect Wedding with Wedeazzy!!! 💍`,
  //   html: htmlTemplate,
  // };

  const mailOptions = {
    from: "pets24x7.com@gmail.com",
    to: [user_email, venue_email],
    subject: `Booking Confirmed, Let’s Give Your Pet the Best Care with Pets24x7!!! 🐾`,
    html: htmlTemplate,
  };

  return mailOptions;
};

const getOptionMailForAdmin = (
  user_email,
  venue_email,
  venue_name,
  venue_phone_no,
  venue_rate,
  venue_address,
  venue_region_name,
  venue_state,
  venue_pincode
) => {
  const templatePath = path.join(
    __dirname,
    "../constant/UserBookingCreationEmail.html"
  );
  let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

  // Replace placeholders
  htmlTemplate = htmlTemplate
    .replace(/{{user_email}}/g, user_email)
    .replace(/{{venue_email}}/g, venue_email)
    .replace(/{{venue_name}}/g, venue_name)
    .replace(/{{venue_phone_no}}/g, venue_phone_no)
    .replace(/{{venue_rate}}/g, venue_rate)
    .replace(/{{venue_address}}/g, venue_address)
    .replace(/{{venue_region_name}}/g, venue_region_name)
    .replace(/{{venue_state}}/g, venue_state)
    .replace(/{{venue_pincode}}/g, venue_pincode);

  // const mailOptions = {
  //   from: "pets24x7.com@gmail.com",
  //   to: [user_email],
  //   subject: `Booking Success, Let's Plan Your Perfect Wedding with Wedeazzy!!! 💍`,
  //   html: htmlTemplate,
  // };

  const mailOptions = {
    from: "pets24x7.com@gmail.com",
    to: ["pets24x7.com@gmail.com"],
    subject: `Booking Confirmed, Let’s Give Your Pet the Best Care with Pets24x7!!! 🐾`,
    html: htmlTemplate,
  };

  return mailOptions;
};
// Add these functions to your existing email template file
const getOptionMailFromAdmin = (
  recipientEmail,
  adminMessage,
  subject = "Important Update from Pets24x7"
) => {
  const templatePath = path.join(__dirname, "../constant/AdminToVendorEmail.html");
  let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

  // Replace placeholders in template
  htmlTemplate = htmlTemplate
    .replace(/{{admin_message}}/g, adminMessage)
    .replace(/{{subject}}/g, subject);

  const mailOptions = {
    from: "pets24x7.com@gmail.com",
    to: recipientEmail,
    subject: subject,
    html: htmlTemplate,
  };

  return mailOptions;
};
// For bulk emails to multiple venues/vendors
const getOptionBulkMailForVenuesVendors = (
  recipients, // Array of email strings
  admin_message,
  subject = "Important Update from Pets24x7"
) => {
  const templatePath = path.join(__dirname, "../constant/AdminToBulkEmail.html");
  let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

  // Replace placeholders in template
  htmlTemplate = htmlTemplate
    .replace(/{{admin_message}}/g, admin_message)
    .replace(/{{subject}}/g, subject);

  const mailOptions = {
    from: "pets24x7.com@gmail.com",
    to: recipients, // directly use array of email strings
    subject: subject,
    html: htmlTemplate,
  };

  return mailOptions;
};

// Add to your email template functions file
const getPerformanceInsightsEmail = (
    vendorName,
    vendorEmail,
    profileImpressions,
    profileClicks,
    leadsLostToFeatured,
    weekPeriod
) => {
    const templatePath = path.join(__dirname, "../constant/PerformanceInsights.html");
    let htmlTemplate = fs.readFileSync(templatePath, "utf-8");

    // Replace placeholders
    htmlTemplate = htmlTemplate
        .replace(/{{vendor_name}}/g, vendorName)
        .replace(/{{profile_impressions}}/g, profileImpressions)
        .replace(/{{profile_clicks}}/g, profileClicks)
        .replace(/{{leads_lost_to_featured}}/g, leadsLostToFeatured)
        .replace(/{{week_period}}/g, weekPeriod);

    const mailOptions = {
        from: "pets24x7.com@gmail.com",
        to: vendorEmail,
        subject: `👉 ${profileImpressions} people found you this week — but ${leadsLostToFeatured} chose Featured Services instead`,
        html: htmlTemplate,
    };

    return mailOptions;
};

module.exports = {
  getOptionMailForUserOnboarding,
  getOptionMailForTwoParties,
  getOptionMailForAdmin,
  getPerformanceInsightsEmail,
  getOptionMailFromAdmin,
  getOptionBulkMailForVenuesVendors,
};

