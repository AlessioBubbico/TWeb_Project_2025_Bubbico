var express = require('express');
var router = express.Router();
var ratingController = require('../controllers/Rating');

/**
 * @swagger
 * components:
 *   schemas:
 *     Rating:
 *       type: object
 *       required:
 *         - username
 *         - anime_id
 *         - score
 *       properties:
 *         username:
 *           type: string
 *           description: Nome utente (es. user-788)
 *         anime_id:
 *           type: integer
 *           description: ID dell'anime
 *         status:
 *           type: string
 *           description: Stato di visione
 *           enum: [watching, completed, on_hold, dropped, plan_to_watch]
 *         score:
 *           type: integer
 *           description: Voto da 1 a 10
 *         is_rewatching:
 *           type: boolean
 *           description: Se l'utente sta riguardando l'anime
 *         num_watched_episodes:
 *           type: integer
 *           description: Numero di episodi visti
 *       example:
 *         username: "user-788"
 *         anime_id: 30276
 *         status: "watching"
 *         score: 7
 *         is_rewatching: false
 *         num_watched_episodes: 3
 */

/**
 * @swagger
 * /ratings/anime/{id}:
 *   get:
 *     summary: Ottieni i voti di un anime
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
 *         description: Lista dei voti trovata
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Rating'
 */
router.get('/anime/:id', ratingController.getRatingsByAnime);

/**
 * @swagger
 * /ratings:
 *   post:
 *     summary: Aggiungi un nuovo voto
 *     tags: [Ratings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Rating'
 *     responses:
 *       201:
 *         description: Voto creato con successo
 *       400:
 *         description: Errore nei dati
 */
router.post('/', ratingController.createRating);


/**
 * @swagger
 * /ratings/anime/{id}/average:
 *   get:
 *     summary: Ottieni il punteggio medio di un anime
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
 *         description: Punteggio medio trovato
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 anime_id:
 *                   type: integer
 *                 average:
 *                   type: number
 *                   format: float
 *                   description: Punteggio medio (es. 7.3)
 *               example:
 *                 anime_id: 30276
 *                 average: 7.3
 *       404:
 *         description: Anime non trovato o nessun voto disponibile
 */

router.get('/anime/:id/average', ratingController.getAnimeAverageScore);

module.exports = router;
