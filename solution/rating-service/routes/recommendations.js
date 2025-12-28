const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/Recommendation');

/**
 * @swagger
 * /recommendations/anime/{id}:
 *   get:
 *     summary: Ottieni le raccomandazioni per un anime
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID dell'anime
 *     responses:
 *       200:
 *         description: Raccomandazioni trovate
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   recommendation_mal_id:
 *                     type: integer
 *                   recommendation_count:
 *                     type: integer
 *                 example:
 *                   recommendation_mal_id: 5114
 *                   recommendation_count: 150
 *
 * */
router.get('/anime/:id', recommendationController.getRecommendations);

module.exports = router;