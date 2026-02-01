const Stats = require('../models/Stats');

/* GET /stats/:id */

/**
 * Function: Get statistics for a specific anime by its ID
 * This function retrieves statistical data for a given anime ID from the database.
 * @param req
 * @param res
 * @returns {Promise<*>}
 */
exports.getStatsByAnimeId = async (req, res) => {
    try {
        const animeId = parseInt(req.params.id);

        const stats = await Stats.findOne({ mal_id: animeId });

        if (!stats) {
            return res.status(404).json({ message: "Stats not found" });
        }

        res.json(stats);
    } catch (error) {
        console.error("Error fetching stats:", error);
        res.status(500).json({ message: "Server error" });
    }
};