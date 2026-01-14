var express = require('express');
var router = express.Router();
var axios = require('axios');

const RATING_SERVICE_URL = 'http://localhost:3001';

// GET /api/stats/:id
/**
 * @swagger
 * /api/stats/{id}:
 *   get:
 *     summary: Recupera le statistiche di un anime tramite il suo id (proxi verso rating-service)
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
 *         description: Statistiche trovate (oggetto JSON restituito dal rating-service)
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
 *       '502':
 *         description: Errore di comunicazione con il rating-service
 *       '500':
 *         description: Errore interno del gateway
 */

router.get('/:id', async (req, res) => {
    try {
        const animeId = req.params.id;

        const response = await axios.get(`${RATING_SERVICE_URL}/stats/${animeId}`);
        res.json(response.data);
    } catch (error) {
        console.error("Errore comunicazione con rating-service:", error.message);
        res.json(null);
    }
});

module.exports = router;
