const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    anime_id: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['watching', 'completed', 'on_hold', 'dropped', 'plan_to_watch'],
        default: 'watching'
    },
    score: {
        type: Number,
        min: 0,
        max: 10
    },
    is_rewatching: {
        type: Number,
        default: false
    },
    num_watched_episodes: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Rating', ratingSchema);