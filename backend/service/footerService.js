const express = require('express');
require('dotenv').config();
const db = require("../db");
const app = express();

/**
 * @swagger
 * /get-footer:
 *   get:
 *     summary: Fetch featured cities and optionally categories, services, or both for the footer
 *     tags: [Footer]
 *     parameters:
 *       - in: query
 *         name: footerType
 *         schema:
 *           type: string
 *           enum: [venue, vendor, both]
 *         description: Determines what data to include (venue = categories, vendor = services, both = categories + services)
 *     responses:
 *       200:
 *         description: Successfully fetched footer data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 cityData:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       city_id:
 *                         type: integer
 *                       city_name:
 *                         type: string
 *                 categoriesData:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       category_id:
 *                         type: integer
 *                       category_name:
 *                         type: string
 *                 serviceData:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       service_id:
 *                         type: integer
 *                       service_name:
 *                         type: string
 *                 success:
 *                   type: boolean
 *       500:
 *         description: Server error while fetching footer data
 */
app.get('/get-footer', (req, res) => {
	const { footerType = "" } = req.query;
	let data = {};
	const query = 'SELECT city_id, city_name from city where is_featured = 1';
	db.query(query, (err, cityData) => {
		
		if (err) {			
			res.status(500).json({ error: 'Error finding city ', details: err });
		} else {
			
			if (footerType === "venue") {
				return fetchCategory(cityData, res);
			} else if (footerType === "vendor") {
				return fetchService(cityData, res);
			}else if (footerType === "both") {
				return fetchServiceAndCategory(cityData, res);
			} else {
				return fetchCategory(cityData, res);
			}
		}
	});
});

const fetchCategory = (cityData, res) => {
	db.query("select category_id, category_name from categories", (err,categoriesData)=>{
		if (err) {
			res.status(500).json({ error: 'Error finding categories ', details: err });
		} else {
			res.status(200).json({ cityData : cityData , categoriesData : categoriesData, success : true });
		}
	})
}

const fetchService = (cityData, res) => {
	db.query("select service_id, service_name from services where is_featured = 1", (err,serviceData)=>{
		if (err) {
			res.status(500).json({ error: 'Error finding services', details: err });
		} else {
			res.status(200).json({ cityData : cityData , serviceData : serviceData, success : true });
		}
	})
}

const fetchServiceAndCategory = (cityData, res) => {
	db.query("select service_id, service_name from services where is_featured = 1", (err,serviceData)=>{
		if (err) {
			res.status(500).json({ error: 'Error finding services', details: err });
		} else {
			db.query("select category_id, category_name from categories", (err,categoriesData)=>{
				if (err) {
					res.status(500).json({ error: 'Error finding categories ', details: err });
				} else {
					res.status(200).json({ cityData : cityData , serviceData : serviceData, categoriesData : categoriesData, success : true });
				}
			})
		}
	})
}

module.exports = app;