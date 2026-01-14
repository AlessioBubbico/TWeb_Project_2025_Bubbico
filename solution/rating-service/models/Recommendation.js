const mongoose = require('mongoose');

/* Schema for storing recommendations related to anime/manga.
   Each document represents a recommendation relationship between two items,
   identified by their MyAnimeList IDs (mal_id and recommendation_mal_id).
   The recommendation_count field tracks how many times this recommendation
   has been made.
*/
const RecommendationSchema = new mongoose.Schema({
    mal_id: { type: Number, required: true, index: true },
    recommendation_mal_id: { type: Number, required: true },
    recommendation_count: { type: Number, default: 0 }
}, {
    collection: 'recommendations'
});

module.exports = mongoose.model('Recommendation', RecommendationSchema);