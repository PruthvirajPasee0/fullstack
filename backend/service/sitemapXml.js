const db = require("../db");
const express = require("express");
const router = express.Router();

router.get("/sitemap.xml", (req, res) => {
  const urls = [];

  // Step 1: Vendors
  db.query("SELECT service_reg_id FROM vendors", (err, results) => {
    if (err) {
      console.error("Error fetching vendors:", err);
      return res.status(500).end();
    }

    results.forEach((vendor) => {
      urls.push(`<url><loc>http://localhost:5173/vendors/${vendor.service_reg_id}</loc></url>`);
    });

    // Step 2: Venues
    db.query("SELECT venue_id FROM venues", (errVenues, venueResults) => {
      if (errVenues) {
        console.error("Error fetching venues:", errVenues);
        return res.status(500).end();
      }

      venueResults.forEach((venue) => {
        urls.push(`<url><loc>http://localhost:5173/venues/${venue.venue_id}</loc></url>`);
      });

      // Step 3: Cities
      db.query("SELECT city_name FROM city", (err2, results2) => {
        if (err2) {
          console.error("Error fetching city:", err2);
          return res.status(500).end();
        }

        results2.forEach((city) => {
          urls.push(`<url><loc>http://localhost:5173/city/${city.city_name}</loc></url>`);
        });

        // Step 4: Categories
        db.query("SELECT category_name FROM categories", (err3, results3) => {
          if (err3) {
            console.error("Error fetching categories:", err3);
            return res.status(500).end();
          }

          results3.forEach((cat) => {
            urls.push(`<url><loc>http://localhost:5173/category/${cat.category_name}</loc></url>`);
          });

          // Final sitemap XML
          const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

          res.setHeader("Content-Type", "application/xml");
          res.status(200).end(xml);
        });
      });
    });
  });
});

module.exports = router;
