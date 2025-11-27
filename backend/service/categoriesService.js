const express = require("express");
require("dotenv").config();
const db = require("../db");
const app = express();

/**
 * @swagger
 * /create-categories:
 *   post:
 *     summary: Add a new category
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category_name:
 *                 type: string
 *               category_color_class:
 *                 type: string
 *     responses:
 *       201:
 *         description: Category created successfully
 */
// CREATE: Add a new category
app.post("/create-categories", (req, res) => {
  const { category_name, category_color_class } = req.body;

  const query =
    "INSERT INTO categories (category_name,category_color_class) VALUES (?,?)";
  db.query(query, [category_name, category_color_class], (err, result) => {
    if (err) {
      console.error("Error inserting category:", err);
      return res.status(500).json({ message: "Error inserting category" });
    }
    res
      .status(201)
      .json({
        success: true,
        message: "Category created successfully",
        category_id: result.insertId,
        success: true,
      });
  });
});

/**
 * @swagger
 * /get-categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of all categories
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       category_id:
 *                         type: integer
 *                       category_name:
 *                         type: string
 *                       category_color_class:
 *                         type: string
 */
// READ: Get all categories
app.get("/get-categories", (req, res) => {
  const query = "SELECT * FROM categories";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching categories:", err);
      return res.status(500).json({ message: "Error fetching categories" });
    }
    res.status(200).json({ success: true, results });
  });
});

/**
 * @swagger
 * /get-categories/{category_id}:
 *   get:
 *     summary: Get a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: category_id
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Category found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 category_id:
 *                   type: integer
 *                 category_name:
 *                   type: string
 *                 category_color_class:
 *                   type: string
 *       404:
 *         description: Category not found
 */
// READ: Get a category by ID
app.get("/get-categories/:category_id", (req, res) => {
  const { category_id } = req.params;

  const query = "SELECT * FROM categories, WHERE category_id = ?";
  db.query(query, [category_id], (err, result) => {
    if (err) {
      console.error("Error fetching category:", err);
      return res.status(500).json({ message: "Error fetching category" });
    }
    if (!result.length) {
      return res
        .status(404)
        .json({ success: true, message: "Category not found" });
    }
    res.status(200).json(result[0]);
  });
});

/**
 * @swagger
 * /update-categories/{category_id}:
 *   put:
 *     summary: Update a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: category_id
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category_name:
 *                 type: string
 *               category_color_class:
 *                 type: string
 *     responses:
 *       200:
 *         description: Category updated successfully
 *       404:
 *         description: Category not found
 *       500:
 *         description: Error updating category
 */
// UPDATE: Update a category by ID
app.put("/update-categories/:category_id", (req, res) => {
  const { category_id } = req.params;
  const { category_name, category_color_class } = req.body;

  const query =
    "UPDATE categories SET category_name = ?, category_color_class=? WHERE category_id = ?";
  db.query(
    query,
    [category_name, category_color_class, category_id],
    (err, result) => {
      if (err) {
        console.error("Error updating category:", err);
        return res.status(500).json({ message: "Error updating category" });
      }
      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ success: true, message: "Category not found" });
      }
      res
        .status(200)
        .json({ message: "Category updated successfully", success: true });
    }
  );
});

/**
 * @swagger
 * /delete-categories/{category_id}:
 *   delete:
 *     summary: Delete a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: category_id
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Category deleted successfully
 *       404:
 *         description: Category not found
 *       500:
 *         description: Error deleting category
 */
// DELETE: Delete a category by ID
app.delete("/delete-categories/:category_id", (req, res) => {
  const { category_id } = req.params;

  const query = "DELETE FROM categories WHERE category_id = ?";
  db.query(query, [category_id], (err, result) => {
    if (err) {
      console.error("Error deleting category:", err);
      return res.status(500).json({ message: "Error deleting category" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Category not found" });
    }
    res
      .status(200)
      .json({
        success: true,
        message: "Category deleted successfully",
        success: true,
      });
  });
});

module.exports = app;
