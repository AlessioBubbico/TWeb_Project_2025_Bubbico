const express = require('express');
const router = express.Router();
const favController = require('../controllers/Fav');

/**
 * @swagger
 * components:
 *   schemas:
 *     Fav:
 *       type: object
 *       description: Rappresenta un elemento preferito di un utente
 *       properties:
 *         id:
 *           type: string
 *           description: Identificativo univoco del fav
 *           example: "60f7c2a3b4d1e9001a2b3c4d"
 *         username:
 *           type: string
 *           description: Username del proprietario del fav
 *           example: "mario.rossi"
 *         itemId:
 *           type: string
 *           description: Identificativo dell'elemento favorited
 *           example: "product-123"
 *         itemType:
 *           type: string
 *           description: Tipo dell'elemento (es. product, article)
 *           example: "product"
 *         metadata:
 *           type: object
 *           description: Dati addizionali opzionali legati al fav
 *           additionalProperties: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Data di creazione del fav
 *           example: "2025-01-01T12:00:00Z"
 *       required:
 *         - id
 *         - username
 *         - itemId
 */

/**
 * @swagger
 * /favs/{username}:
 *   get:
 *     summary: Recupera i preferiti di un utente
 *     description: Restituisce la lista degli elementi favoriti per lo username specificato.
 *     tags:
 *       - Favorites
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         description: Username dell'utente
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

router.get('/:username', favController.getUserFavs);

module.exports = router;