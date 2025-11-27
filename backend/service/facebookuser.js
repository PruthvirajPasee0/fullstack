const express = require("express");
const multer = require("multer");
const db = require("../db");
const axios = require("axios");
const router = express.Router();

// Image upload config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

/**
 * @swagger
 * tags:
 *   - name: facebookUser
 *     description: Endpoints for facebook user posts
 */

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Upload a new post with image, title, hashtags and optional Facebook posting
 *     tags: [facebookUser]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *               - title
 *               - userId
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *               title:
 *                 type: string
 *               hashtags:
 *                 type: string
 *               userId:
 *                 type: integer
 *               postToFacebook:
 *                 type: string
 *                 enum: ["true", "false"]
 *     responses:
 *       201:
 *         description: Post uploaded successfully
 *       400:
 *         description: Missing required fields (image, title, or userId)
 *       500:
 *         description: Database insert error or Facebook upload failed
 */

// POST /posts - Upload a new post
router.post("/posts", upload.single("image"), async (req, res) => {
  const { title, hashtags, userId, postToFacebook } = req.body;

  if (!req.file || !title || !userId) {
    return res.status(400).json({ message: "Image, title, and userId are required" });
  }

  const imagePath = req.file.path;
  const query = `INSERT INTO posts (user_id, title, hashtags, image_path) VALUES (?, ?, ?, ?)`;

  db.query(query, [userId, title, hashtags || '', imagePath], async (err, result) => {
    if (err) return res.status(500).json({ message: "DB insert error", err });

    const postId = result.insertId;

    // Optional: Post to Facebook (mock, real implementation will need access token)
    if (postToFacebook === "true") {
      try {
        // Replace this with actual Facebook Graph API call
        console.log("Posting to Facebook... (mock)");
        // await axios.post(`https://graph.facebook.com/me/photos?...`);
      } catch (fbErr) {
        console.error("Facebook upload failed", fbErr);
      }
    }

    res.status(201).json({ message: "Post uploaded", postId });
  });
});

/**
 * @swagger
 * /posts:
 *   get:
 *     summary: Get all posts or filter posts by user ID
 *     tags: [facebookUser]
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: integer
 *         required: false
 *         description: ID of the user to filter posts
 *     responses:
 *       200:
 *         description: Successfully fetched posts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   user_id:
 *                     type: integer
 *                   title:
 *                     type: string
 *                   hashtags:
 *                     type: string
 *                   image_path:
 *                     type: string
 *       500:
 *         description: DB fetch error
 */

// GET /posts?userId=123 - Fetch user's posts
router.get("/posts", (req, res) => {
  const { userId } = req.query;
  const query = userId
    ? "SELECT * FROM posts WHERE user_id = ?"
    : "SELECT * FROM posts";

  db.query(query, userId ? [userId] : [], (err, results) => {
    if (err) return res.status(500).json({ message: "DB fetch error", err });
    res.status(200).json(results);
  });
});

module.exports = router;
