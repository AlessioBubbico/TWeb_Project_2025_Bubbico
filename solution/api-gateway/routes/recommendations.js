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
 *     summary: Get anime recommendations based on a given anime ID
 *     tags:
 *       - Recommendations
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the anime to get recommendations for
 *     responses:
 *       200:
 *         description: A list of recommended animes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Recommendation'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Recommendation'
 *                 example: []
 *                 description: Returns an empty array in case of error
 *
 */
// URL Rating Service
const RATING_SERVICE_URL = 'http://localhost:3001';
const CATALOG_SERVICE_URL = 'http://localhost:8081';

router.get('/anime/:id', async function(req, res) {
    try {
        const animeId = req.params.id;

        const mongoResponse = await axios.get(`${RATING_SERVICE_URL}/recommendations/anime/${animeId}`);
        const recommendedIds = mongoResponse.data;

        if (!recommendedIds || recommendedIds.length === 0) {
            return res.json([]);
        }

        console.log(`Gateway: Trovati ID raccomandati: ${recommendedIds}. Recupero dettagli...`);

        const detailsPromises = recommendedIds.map(recId =>
            axios.get(`${CATALOG_SERVICE_URL}/api/anime/${recId}`)
                .then(response => response.data)
                .catch(err => {

                    console.error(`Errore recupero dettagli per ID ${recId}:`, err.message);
                    return null;
                })
        );

        const animesRaw = await Promise.all(detailsPromises);

        const validAnimes = animesRaw.filter(a => a !== null);

        res.json(validAnimes);

    } catch (error) {
        console.error("Errore Gateway Aggregation:", error.message);
        res.status(500).json([]);
    }
});

module.exports = router;