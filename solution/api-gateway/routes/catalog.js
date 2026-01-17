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
        res.status(500).json({ error: "Catalog Service error" });
    }
});

/**
 * @swagger
 * components:
 *   schemas:
 *     Profile:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: Profile ID
 *         username:
 *           type: string
 *           description: User's username
 *         displayName:
 *           type: string
 *           description: Display name
 *         avatarUrl:
 *           type: string
 *           description: Avatar URL
 */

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
        res.status(500).json({ error: "Error during fetching anime details" });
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


        const response = await axios.get(`${CATALOG_SERVICE_URL}/${animeId}`);

        res.json(response.data);

    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: "Anime not found in catalog" });
        }
        console.error("Errore Catalog Service (Detail):", error.message);
        res.status(500).json({ error: "Error during fetching anime details" });
    }
});

/**
 * @swagger
 * /api/catalog/profiles/search:
 *   post:
 *     summary: Retrieve profiles from a list of usernames
 *     tags:
 *       - Catalog
 *     requestBody:
 *       description: Array of usernames to search for
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: string
 *             example: ["alice","bob"]
 *     responses:
 *       200:
 *         description: List of profiles found
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Profile'
 *       400:
 *         description: Bad request (e.g., missing body or invalid format)
 *       500:
 *         description: Internal gateway or Profiles Service error
 */

const JAVA_SERVICE_URL = 'http://localhost:8081';

router.post('/profiles/search', async function(req, res) {
    try {
        const usernamesList = req.body;
        const response = await axios.post(`${JAVA_SERVICE_URL}/api/profiles/searchProfiles`, usernamesList);

        res.json(response.data);

    } catch (error) {
        console.error("Error : ", error.message);
        res.json([]);
    }
});

/**
 * @swagger
 * /api/catalog/profiles/{username}:
 *   get:
 *     summary: Retrieve a profile by username
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         description: Username to retrieve
 *     responses:
 *       200:
 *         description: Profile found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Profile'
 *       404:
 *         description: Profile not found
 *       500:
 *         description: Internal gateway or Profiles Service error
 */
router.get('/profiles/:username', async function(req, res) {
    try {
        const username = req.params.username;


        const response = await axios.get(`${JAVA_SERVICE_URL}/api/profiles/${username}`);

        res.json(response.data);

    } catch (error) {

        if (error.response && error.response.status === 404) {
            return res.status(404).json({ message: "User not found" });
        }

        console.error("Java error:", error.message);
        res.status(500).json({ error: "Profiles server error" });
    }
});

/**
 * @swagger
 * /api/catalog/anime/{id}/characters:
 *   get:
 *     summary: Retrieve the list of characters for a specific anime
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
 *         description: List of characters for the specified anime
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: Character ID
 *                   name:
 *                     type: string
 *                     description: Character name
 *                   role:
 *                     type: string
 *                     description: Role of the character in the anime
 *       404:
 *         description: Anime not found
 *       500:
 *         description: Internal server error
 */

router.get('/anime/:id/characters', async function(req, res) {
    try {
        const animeId = req.params.id;

        console.log(`Gateway: Richiedo personaggi per anime ${animeId} a Java...`);

        const response = await axios.get(`${CATALOG_SERVICE_URL}/${animeId}/characters`);

        res.json(response.data);
    } catch (error) {
        console.error("Errore Gateway Characters:", error.message);
        res.json([]);
    }
});

/**
 * @swagger
 * /api/catalog/anime/{id}/staff:
 *   get:
 *     summary: Retrieve the list of staff members for a specific anime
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
 *         description: List of staff members for the specified anime
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     description: Staff member ID
 *                   name:
 *                     type: string
 *                     description: Staff member name
 *                   role:
 *                     type: string
 *                     description: Role of the staff member in the anime
 *       404:
 *         description: Anime not found
 *       500:
 *         description: Internal server error
 */

router.get('/anime/:id/staff', async function(req, res) {
    try {
        const animeId = req.params.id;
        console.log(`Gateway: Richiedo Staff per anime ${animeId}...`);

        const response = await axios.get(`${CATALOG_SERVICE_URL}/${animeId}/staff`);
        res.json(response.data);
    } catch (error) {
        console.error("Errore Gateway Staff:", error.message);
        res.json([]);
    }
});

// GET /api/catalog/character/:id
/**
 * @swagger
 * /api/catalog/character/{id}:
 *   get:
 *     summary: Retrieve character details by ID
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The numeric ID of the character
 *     responses:
 *       200:
 *         description: Character details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   description: Character ID
 *                 name:
 *                   type: string
 *                   description: Character name
 *                 description:
 *                   type: string
 *                   description: Character description
 *       404:
 *         description: Character not found
 *       500:
 *         description: Internal server error
 */

router.get('/character/:id', async (req, res) => {
    try {
        const charId = req.params.id;
        const SERVICE_URL = 'http://localhost:8081';

        const response = await axios.get(`${SERVICE_URL}/api/characters/${charId}`);

        res.json(response.data);
    } catch (error) {
        console.error("Errore Gateway Character Detail:", error.message);
        res.status(404).json({ error: "Character not found" });
    }
});

// GET /api/catalog/person/:id
/**
 * @swagger
 * /api/catalog/person/{id}:
 *   get:
 *     summary: Recupera i dettagli di una persona per ID
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID numerico della persona
 *     responses:
 *       200:
 *         description: Dettagli della persona
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Person'
 *       404:
 *         description: Persona non trovata
 *       500:
 *         description: Errore interno del server
 *
 * components:
 *   schemas:
 *     Person:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: ID della persona
 *         name:
 *           type: string
 *           description: Nome della persona
 *         biography:
 *           type: string
 *           description: Biografia o descrizione
 *         birthday:
 *           type: string
 *           format: date
 *           description: Data di nascita (YYYY-MM-DD)
 *         img_url:
 *           type: string
 *           description: URL dell'immagine della persona
 */

router.get('/person/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const SERVICE_URL = 'http://localhost:8081';

        const response = await axios.get(`${SERVICE_URL}/api/persons/${id}`);
        res.json(response.data);
    } catch (error) {
        console.error("Errore Gateway Person Detail:", error.message);
        res.status(404).json({ error: "Person not found" });
    }
});

/**
 * @swagger
 * /api/catalog/character/{id}/voices:
 *   get:
 *     summary: Retrieve voice actors for a specific character
 *     tags:
 *       - Catalog
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The numeric ID of the character
 *     responses:
 *       200:
 *         description: List of voice actors
 */

router.get('/character/:id/voices', async (req, res) => {
    try {
        const charId = req.params.id;
        const SERVICE_URL = 'http://localhost:8081';

        const response = await axios.get(`${SERVICE_URL}/api/persons/${charId}/voices`);

        res.json(response.data);
    } catch (error) {
        console.error("Errore Gateway Character Voices:", error.message);

        res.json([]);
    }
});
module.exports = router;
