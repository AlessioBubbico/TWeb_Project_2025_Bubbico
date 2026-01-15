var express = require('express');
var router = express.Router();
var axios = require('axios');

const RATING_SERVICE_URL = 'http://localhost:3001';

/**
 * @swagger
 * /api/favs/{username}:
 *   get:
 *     summary: Recupera i preferiti di un utente dal gateway
 *     description: Richiama il servizio di rating per ottenere la lista dei preferiti dell'utente specificato.
 *     tags:
 *       - Favorites
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         description: Username dell'utente di cui recuperare i preferiti
 *     responses:
 *       '200':
 *         description: Lista dei preferiti recuperata con successo
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Fav'
 *       '400':
 *         description: Username non valido
 *       '404':
 *         description: Utente non trovato o nessun preferito
 *       '500':
 *         description: Errore interno del server
 */

router.get('/:username', async (req, res) => {
    try {
        const username = req.params.username;

        const response = await axios.get(`${RATING_SERVICE_URL}/favs/${username}`);
        res.json(response.data);
    } catch (error) {
        console.error("Errore Gateway Favs:", error.message);
        res.json([]);
    }
});

module.exports = router;