var express = require('express');
var router = express.Router();
var axios = require('axios');

// URL Rating Service
const RATING_SERVICE_URL = 'http://localhost:3001';

/**
 * @swagger
 * components:
 *   schemas:
 *     Rating:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: The auto-generated id of the rating
 *         anime_id:
 *           type: integer
 *           description: The ID of the anime
 *         score:
 *           type: integer
 *           description: The score given (1-10)
 *         user_id:
 *           type: integer
 *           description: The user ID
 */

/**
 * @swagger
 * /api/ratings/anime/{id}:
 *   get:
 *     summary: Get a paginated list of ratings for a specific anime
 *     tags:
 *       - Ratings
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The numeric ID of the anime (e.g., 30276)
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: The page number (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of items per page (default 20)
 *     responses:
 *       200:
 *         description: The list of ratings
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 meta:
 *                   type: object
 *                   description: Pagination metadata
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Rating'
 *       500:
 *         description: Server error or Microservice unavailable
 */
router.get('/anime/:id', async function(req, res, next) {
    try {
        const animeId = req.params.id;
        const queryParams = req.query; // Prende ?page=1&limit=20

        // Chiamata Axios verso il microservizio
        const response = await axios.get(`${RATING_SERVICE_URL}/ratings/anime/${animeId}`, {
            params: queryParams
        });

        res.json(response.data);

    } catch (error) {
        console.error("Errore comunicazione con rating-service:", error.message);
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        } else {
            res.status(500).json({ error: "Rating Service non raggiungibile" });
        }
    }
});

/**
 * @swagger
 * /api/ratings/anime/{id}/average:
 *   get:
 *     summary: Get the average score of an anime
 *     tags:
 *       - Ratings
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The numeric ID of the anime
 *     responses:
 *       200:
 *         description: Average score and total votes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 anime_id:
 *                   type: integer
 *                 average_score:
 *                   type: number
 *                 total_votes:
 *                   type: integer
 *       500:
 *         description: Error calculating average
 */
router.get('/anime/:id/average', async function(req, res, next) {
    try {
        const animeId = req.params.id;
        const response = await axios.get(`${RATING_SERVICE_URL}/ratings/anime/${animeId}/average`);
        res.json(response.data);
    } catch (error) {
        console.error("Errore media voti:", error.message);
        res.status(500).json({ error: "Errore nel recupero della media" });
    }
});

module.exports = router;
