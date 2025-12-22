const Rating = require('../models/Rating');

/**
 * Function 1: bring back all ratings for a specific anime
 *
 * This function retrieves all ratings for a given anime ID,
 * with optional pagination support via query parameters.
 * * @param {Object} req - The request object, containing the anime ID in req.params.id
 * @param {Object} res - The response object used to send back the result
 *
 * */
exports.getRatingsByAnime = async (req, res) => {
    try {
        const animeId = parseInt(req.params.id);

        // Read pagination parameters from query string
        // if not provided, default to page 1 and limit 20
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        if (isNaN(animeId)) {
            return res.status(400).json({ error: "L'ID deve essere un numero" });
        }

        const ratings = await Rating.find({ anime_id: animeId })
            .lean()
            .sort({ score: -1 }) // sort by score descending
            .skip(skip)          // skip
            .limit(limit);       // Limit the number of results per page

        // return total count for pagination metadata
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
 * Function 2: Create a new rating
 *
 * This function creates a new rating document in the database
 *  @param {Object} req - The request object, containing the rating data in req.body
 * @param {Object} res - The response object used to send back the result
 *
 * */
exports.createRating = async (req, res) => {
    try {
        // create a new Rating instance with the request body
        // Mongoose will validate according to the schema
        const newRating = new Rating(req.body);

        // save the new rating to the database
        const savedRating = await newRating.save();


        res.status(201).json(savedRating);
    } catch (err) {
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

        // Use MongoDB Aggregation Pipeline to calculate the average efficiently
        const result = await Rating.aggregate([
            {
                // Step 1: Filter documents by anime_id (Uses the index we created!)
                $match: { anime_id: animeId }
            },
            {
                // Step 2: Group them together and calculate metrics
                $group: {
                    _id: "$anime_id", // Group by anime_id
                    averageScore: { $avg: "$score" }, // Calculate average of 'score' field
                    totalVotes: { $sum: 1 } // Count total number of ratings
                }
            },
            {
                // Step 3: Format the output (Optional, rounds the score)
                $project: {
                    _id: 0, // Exclude the internal _id
                    anime_id: "$_id",
                    average_score: { $round: ["$averageScore", 2] }, // Round to 2 decimal places
                    total_votes: "$totalVotes"
                }
            }
        ]);

        // If no ratings are found, return a default object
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