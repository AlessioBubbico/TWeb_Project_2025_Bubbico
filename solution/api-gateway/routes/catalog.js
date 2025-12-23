// javascript
var express = require('express');
var router = express.Router();
var axios = require('axios');

// URL Catalog Service
const CATALOG_SERVICE_URL = 'http://localhost:8081/api/anime';

/**
 * @swagger
 * components:
 *   schemas:
 *     AnimeCatalog:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: The anime ID (mal_id)
 *         title:
 *           type: string
 *           description: The anime title
 *         synopsis:
 *           type: string
 *           description: Short description
 *         img_url:
 *           type: string
 *           description: URL of the cover image
 *         score:
 *           type: number
 *           description: Average score
 */

/**
 * @swagger
 * /api/catalog/anime:
 *   get:
 *     summary: Get a paginated list of anime from the SQL Catalog (Postgres)
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number (default 0)
 *       - in: query
 *         name: size
 *         schema:
 *           type: integer
 *         description: Items per page (default 10)
 *     responses:
 *       200:
 *         description: List of anime found
 */
router.get('/anime', async function(req, res, next) {
    try {
        const response = await axios.get(CATALOG_SERVICE_URL, {
            params: req.query
        });
        res.json(response.data);
    } catch (error) {
        console.error("Errore Catalog Service (List):", error.message);
        res.status(500).json({ error: "Catalog Service non raggiungibile o errore interno" });
    }
});

/**
 * @swagger
 * /api/catalog/anime/search:
 *   get:
 *     summary: Search anime by title
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: query
 *         name: title
 *         required: true
 *         schema:
 *           type: string
 *         description: The title to search for
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/anime/search', async function(req, res, next) {
    try {
        const response = await axios.get(`${CATALOG_SERVICE_URL}/search`, {
            params: req.query
        });
        res.json(response.data);
    } catch (error) {
        console.error("Errore Catalog Service (Search):", error.message);
        res.status(500).json({ error: "Errore durante la ricerca" });
    }
});

/**
 * @swagger
 * /api/catalog/anime/{id}:
 *   get:
 *     summary: Get anime details by ID
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The numeric ID of the anime
 *     responses:
 *       200:
 *         description: Anime details
 *       404:
 *         description: Anime not found
 */
router.get('/anime/:id', async function(req, res, next) {
    try {
        const animeId = req.params.id;


        const response = await axios.get(`${CATALOG_SERVICE_URL}/id`, {
            params: { id: animeId }
        });

        res.json(response.data);

    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: "Anime non trovato nel catalogo SQL" });
        }
        console.error("Errore Catalog Service (Detail):", error.message);
        res.status(500).json({ error: "Errore nel recupero dettagli" });
    }
});

module.exports = router;
