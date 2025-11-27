const express = require("express");
const db = require("../db");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin-related endpoints
 */

/**
 * @swagger
 * /admin/posts:
 *   get:
 *     summary: Get admin posts with optional filters for status and platform
 *     tags: [Admin]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter posts by status (e.g., pending, approved)
 *       - in: query
 *         name: platform
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter posts by platform (e.g., facebook, instagram)
 *     responses:
 *       200:
 *         description: Successfully fetched admin posts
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
 *                   status:
 *                     type: string
 *                   platform:
 *                     type: string
 *       500:
 *         description: DB fetch error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: DB fetch error
 */

// GET /admin/posts?status=pending&platform=facebook
router.get("/admin/posts", (req, res) => {
  const { status, platform } = req.query;
  let query = "SELECT * FROM posts WHERE 1";
  const params = [];

  if (status) {
    query += " AND status = ?";
    params.push(status);
  }
  if (platform) {
    query += " AND platform = ?";
    params.push(platform);
  }

  db.query(query, params, (err, results) => {
    if (err) return res.status(500).json({ message: "DB fetch error", err });
    res.status(200).json(results);
  });
});

/**
 * @swagger
 * /admin/posts/{postId}/mark-lead:
 *   patch:
 *     summary: Mark a post as a lead and update lead details
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the post to mark as lead
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phone
 *               - email
 *               - platform
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *               platform:
 *                 type: string
 *     responses:
 *       200:
 *         description: Lead marked successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: Lead marked successfully
 *       400:
 *         description: Missing required lead fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: All lead fields are required
 *       500:
 *         description: DB update error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: DB update error
 */

// PATCH /admin/posts/:postId/mark-lead
router.patch("/admin/posts/:postId/mark-lead", (req, res) => {
  const postId = req.params.postId;
  const { name, phone, email, platform } = req.body;

  if (!name || !phone || !email || !platform) {
    return res.status(400).json({ message: "All lead fields are required" });
  }

  const updateQuery = `
    UPDATE posts 
    SET lead_name = ?, lead_phone = ?, lead_email = ?, lead_platform = ?, is_lead = 1 
    WHERE id = ?
  `;

  db.query(updateQuery, [name, phone, email, platform, postId], (err, result) => {
    if (err) return res.status(500).json({ message: "DB update error", err });
    res.status(200).json({ message: "Lead marked successfully" });
  });
});

/**
 * @swagger
 * /admin/posts/{postId}:
 *   patch:
 *     summary: Update the status or platform of a post
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the post to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *               platform:
 *                 type: string
 *             example:
 *               status: approved
 *               platform: facebook
 *     responses:
 *       200:
 *         description: Post updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: Post updated successfully
 *       400:
 *         description: "Provide at least one field: status or platform"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: "Provide at least one field: status or platform"
 *       500:
 *         description: DB update error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: DB update error
 */

// PATCH /admin/posts/:postId
router.patch("/admin/posts/:postId", (req, res) => {
  const postId = req.params.postId;
  const { status, platform } = req.body;

  if (!status && !platform) {
    return res.status(400).json({ message: "Provide at least one field: status or platform" });
  }

  let fields = [];
  let params = [];

  if (status) {
    fields.push("status = ?");
    params.push(status);
  }

  if (platform) {
    fields.push("platform = ?");
    params.push(platform);
  }

  const query = `UPDATE posts SET ${fields.join(", ")} WHERE id = ?`;
  params.push(postId);

  db.query(query, params, (err, result) => {
    if (err) return res.status(500).json({ message: "DB update error", err });
    res.status(200).json({ message: "Post updated successfully" });
  });
});

module.exports = router;
