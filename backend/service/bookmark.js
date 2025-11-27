const express = require('express');
const router = express.Router();
const db = require('../db'); 

// Update your bookmarks endpoints to handle both vendor_id and venue_id

// POST - Add bookmark (updated to handle both venue and vendor)
router.post('/add-bookmark', (req, res) => {
  const { user_email, vendor_id, venue_id } = req.body;
  
  if (!vendor_id && !venue_id) {
    return res.status(400).json({ 
      success: false, 
      message: 'Either vendor_id or venue_id is required' 
    });
  }

  const query = 'INSERT INTO bookmarks (user_email, vendor_id, venue_id) VALUES (?, ?, ?)';
  db.query(query, [user_email, vendor_id || null, venue_id || null], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ 
          success: false, 
          message: 'Bookmark already exists' 
        });
      }
      return res.status(500).json({ 
        success: false, 
        error: 'Error adding bookmark', 
        details: err 
      });
    } else {
      res.status(201).json({ 
        success: true, 
        message: 'Bookmark added successfully', 
        bookmarkId: result.insertId 
      });
    }
  });
});

// GET - Check if item is bookmarked by user (updated)
router.get('/check-bookmark/:user_email/:type/:id', (req, res) => {
  const { user_email, type, id } = req.params;
  
  let query;
  let params;
  
  if (type === 'venue') {
    query = 'SELECT * FROM bookmarks WHERE user_email = ? AND venue_id = ?';
    params = [user_email, id];
  } else if (type === 'vendor') {
    query = 'SELECT * FROM bookmarks WHERE user_email = ? AND vendor_id = ?';
    params = [user_email, id];
  } else {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid type. Use "venue" or "vendor"' 
    });
  }
  
  db.query(query, params, (err, results) => {
    if (err) {
      return res.status(500).json({ 
        success: false, 
        error: 'Error checking bookmark', 
        details: err 
      });
    } else {
      res.status(200).json({ 
        success: true, 
        isBookmarked: results.length > 0 
      });
    }
  });
});

// DELETE - Remove bookmark (updated)
router.delete('/remove-bookmark', (req, res) => {
  const { user_email, vendor_id, venue_id } = req.body;
  
  if (!vendor_id && !venue_id) {
    return res.status(400).json({ 
      success: false, 
      message: 'Either vendor_id or venue_id is required' 
    });
  }

  let query;
  let params;
  
  if (vendor_id) {
    query = 'DELETE FROM bookmarks WHERE user_email = ? AND vendor_id = ?';
    params = [user_email, vendor_id];
  } else {
    query = 'DELETE FROM bookmarks WHERE user_email = ? AND venue_id = ?';
    params = [user_email, venue_id];
  }
  
  db.query(query, params, (err, result) => {
    if (err) {
      return res.status(500).json({ 
        success: false, 
        error: 'Error removing bookmark', 
        details: err 
      });
    } else {
      if (result.affectedRows === 0) {
        return res.status(404).json({ 
          success: false, 
          message: 'Bookmark not found' 
        });
      }
      res.status(200).json({ 
        success: true, 
        message: 'Bookmark removed successfully' 
      });
    }
  });
});

// GET - Get all bookmarks for a user (updated to handle both types)
router.get('/user-bookmarks/:user_email', (req, res) => {
  const { user_email } = req.params;
  
  const query = `
    SELECT 
      b.*, 
      v.venue_name, v.venue_images, v.city_name, v.region_name,
      vr.vendor_name, vr.portfolio, vr.vendor_service, vr.city_name as vendor_city, vr.region_name as vendor_region
    FROM bookmarks b 
    LEFT JOIN venues v ON b.venue_id = v.venue_id 
    LEFT JOIN vendors vr ON b.vendor_id = vr.service_reg_id 
    WHERE b.user_email = ?
  `;
  
  db.query(query, [user_email], (err, results) => {
    if (err) {
      return res.status(500).json({ 
        success: false, 
        error: 'Error fetching bookmarks', 
        details: err 
      });
    } else {
      res.status(200).json({ 
        success: true, 
        bookmarks: results 
      });
    }
  });
});
module.exports = router;