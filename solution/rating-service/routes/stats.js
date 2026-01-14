const express = require('express');
const router = express.Router();
const statsController = require('../controllers/Stats');

// GET /stats/:id
/**
 * @swagger
 * /stats/{id}:
 *   get:
 *     summary: Ottiene le statistiche di un anime dato il suo id (mal_id)
 *     tags:
 *       - Stats
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID dell'anime (mal_id)
 *         schema:
 *           type: integer
 *           format: int32
 *           example: 1
 *     responses:
 *       '200':
 *         description: Statistiche trovate
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mal_id:
 *                   type: integer
 *                   example: 1
 *                 watching:
 *                   type: integer
 *                   example: 123
 *                 completed:
 *                   type: integer
 *                   example: 456
 *                 on_hold:
 *                   type: integer
 *                   example: 7
 *                 dropped:
 *                   type: integer
 *                   example: 2
 *                 plan_to_watch:
 *                   type: integer
 *                   example: 890
 *                 total:
 *                   type: integer
 *                   example: 1478
 *                 scores:
 *                   type: object
 *                   additionalProperties:
 *                     type: integer
 *                   example:
 *                     "10": 100
 *                     "9": 200
 *       '400':
 *         description: ID non valido
 *       '404':
 *         description: Statistiche non trovate per l'id richiesto
 *       '500':
 *         description: Errore interno del server
 */

router.get('/:id', statsController.getStatsByAnimeId);

module.exports = router;