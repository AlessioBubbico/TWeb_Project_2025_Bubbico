const Fav = require('../models/Fav');

/**
 * Route handler for fetching user favorites.
 * 
 * @param req
 * @param res
 * @returns {Promise<void>}
 */
exports.getUserFavs = async (req, res) => {
    try {
        const username = req.params.username;

        const favs = await Fav.find({ username: username });
        res.json(favs);
    } catch (error) {
        console.error("Errore fetch favs:", error);
        res.status(500).json({ error: "Errore server" });
    }
};