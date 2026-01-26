const Rating = require('../models/Rating');
const Stats = require('../models/Stats');
/**
 * Function 1: bring back all ratings for a specific anime
 *
 * This function retrieves all ratings for a given anime ID,
 * with optional pagination support via query parameters.
 * @param {Object} req - The request object, containing the anime ID in req.params.id
 * @param {Object} res - The response object used to send back the result
 *
 * */
exports.getRatingsByAnime = async (req, res) => {
    try {
        const animeId = parseInt(req.params.id);

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        if (isNaN(animeId)) {
            return res.status(400).json({ error: "L'ID deve essere un numero" });
        }

        const ratings = await Rating.find({ anime_id: animeId })
            .lean()
            .sort({ score: -1 })
            .skip(skip)
            .limit(limit);

        const totalDocs = await Rating.countDocuments({ anime_id: animeId });

        res.status(200).json({
            data: ratings,
            meta: {
                total: totalDocs,
                page: page,
                limit: limit,
                totalPages: Math.ceil(totalDocs / limit)
            }
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 *
 * Function 2: Create or update a rating
 * This function creates a new rating or updates an existing one
 * based on the anime_id and username provided in the request body.
 * @param req
 * @param res
 * @returns {Promise<*>}
 */
exports.createRating = async (req, res) => {
    try {
        console.log("Backend: Ricevuto payload:", req.body);

        const {
            anime_id,
            username,
            score,
            status,
            num_watched_episodes,
            is_rewatching
        } = req.body;

        if (!anime_id || !username || !score) {
            return res.status(400).json({ error: "Dati mancanti: anime_id, username e score sono obbligatori." });
        }

        const ratingData = {
            anime_id: parseInt(anime_id),
            username: username,
            score: parseInt(score),
            status: status,
            num_watched_episodes: parseInt(num_watched_episodes) || 0,
            is_rewatching: is_rewatching || false
        };

        const savedRating = await Rating.findOneAndUpdate(
            { anime_id: ratingData.anime_id, username: ratingData.username },
            { $set: ratingData },
            { new: true, upsert: true }
        );

        if (typeof Stats !== 'undefined') {
            await Stats.findOneAndUpdate(
                { mal_id: ratingData.anime_id },
                {
                    $inc: {
                        total: 1,
                        [`score_${ratingData.score}_votes`]: 1,
                        [ratingData.status]: 1
                    }
                },
                { upsert: true }
            );
        }

        console.log("Salvataggio riuscito:", savedRating);
        res.status(201).json(savedRating);

    } catch (err) {
        console.error("Errore salvataggio rating:", err);
        res.status(400).json({ error: err.message });
    }
};

/**
 * Function 3: Get the average score for a specific anime
 *
 * This function calculates the average score and total number of votes
 * for a given anime using MongoDB's aggregation framework for efficiency.
 *
 * @param {Object} req - The request object, containing the anime ID in req.params.id
 * @param {Object} res - The response object used to send back the result
 * */
exports.getAnimeAverageScore = async (req, res) => {
    try {
        // Parse the anime ID from the URL parameter
        const animeId = parseInt(req.params.id);

        if (isNaN(animeId)) {
            return res.status(400).json({ error: "Anime ID must be a valid number." });
        }

        const result = await Rating.aggregate([
            {

                $match: { anime_id: animeId }
            },
            {

                $group: {
                    _id: "$anime_id",
                    averageScore: { $avg: "$score" },
                    totalVotes: { $sum: 1 }
                }
            },
            {

                $project: {
                    _id: 0,
                    anime_id: "$_id",
                    average_score: { $round: ["$averageScore", 2] },
                    total_votes: "$totalVotes"
                }
            }
        ]);

        if (result.length === 0) {
            return res.status(200).json({
                anime_id: animeId,
                average_score: 0,
                total_votes: 0
            });
        }

        // Return the first (and only) result from the aggregation
        res.status(200).json(result[0]);

    } catch (err) {
        console.error("Error calculating average score:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
};