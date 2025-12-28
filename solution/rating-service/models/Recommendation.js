const mongoose = require('mongoose');

const RecommendationSchema = new mongoose.Schema({
    mal_id: { type: Number, required: true, index: true },
    recommendation_mal_id: { type: Number, required: true },
    recommendation_count: { type: Number, default: 0 }
}, {
    collection: 'recommendations'
});

module.exports = mongoose.model('Recommendation', RecommendationSchema);