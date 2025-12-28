var express = require('express');
var router = express.Router();
var axios = require('axios');


/**
 * @swagger
 * components:
 *   schemas:
 *     Recommendation:
 *       type: object
 *       properties:
 *         anime_id:
 *           type: integer
 *           description: The ID of the recommended anime
 *         score:
 *           type: number
 *           description: The recommendation score
 */

/**
 * @swagger
 * /api/recommendations/anime/{id}:
 *   get:
 *     summary: Get a list of recommended animes based on a specific anime
 *     tags:
 *       - Recommendations
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The numeric ID of the anime (e.g., 30276)
 *     responses:
 *       '200':
 *         description: The list of recommended animes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Recommendation'
 *       '500':
 *         description: Internal server error
 */
// URL Rating Service
const RATING_SERVICE_URL = 'http://localhost:3001';

/* * GET /api/recommendations/anime/:id
 * Il Gateway riceve la richiesta e la gira al microservice
 */
router.get('/anime/:id', async function(req, res, next) {
    try {
        const animeId = req.params.id;


        const targetUrl = `${RATING_SERVICE_URL}/recommendations/anime/${animeId}`;

        console.log(`Gateway: Inoltro richiesta raccomandazioni a ${targetUrl}`);

        const response = await axios.get(targetUrl);

        res.json(response.data);

    } catch (error) {
        console.error("Errore Gateway Recommendations:", error.message);

        res.json([]);
    }
});

module.exports = router;