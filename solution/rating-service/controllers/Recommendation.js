const Recommendation = require('../models/Recommendation');
/**
 * Function: Get top 5 recommended anime IDs for a specific anime
 *
 * This function retrieves the top 5 recommended anime IDs based on recommendation counts
 * for a given anime ID.
 * * @param {Object} req - The request object, containing the anime ID in req.params.id
 * @param {Object} res - The response object used to send back the result
 *
 * */
exports.getRecommendations = async (req, res) => {
    try {
        const animeId = parseInt(req.params.id);

        const results = await Recommendation.find({ mal_id: animeId })
            .sort({ recommendation_count: -1 }) // sort by recommendation_count descending
            .limit(5)
            .lean();

        // return only the recommended anime IDs
        const recommendedIds = results.map(rec => rec.recommendation_mal_id);

        res.status(200).json(recommendedIds);

    } catch (err) {
        console.error("Errore Recommendations:", err);
        res.status(500).json({ error: "Errore server raccomandazioni" });
    }
};