const mongoose = require('mongoose');

/* Schema for storing statistics related to anime/manga.
   Each document represents the statistics for a specific item,
   identified by its MyAnimeList ID (mal_id).
   The schema includes fields for tracking the number of users
   in various status categories (watching, completed, on_hold, dropped, plan_to_watch)
   as well as the total number of users.
   Additionally, it includes fields for vote counts for scores from 1 to 10,
   which can be useful for generating rating distribution graphs.
*/
const statsSchema = new mongoose.Schema({
    mal_id: { type: Number, required: true },
    watching: Number,
    completed: Number,
    on_hold: Number,
    dropped: Number,
    plan_to_watch: Number,
    total: Number,
    score_10_votes: Number,
    score_9_votes: Number,
    score_8_votes: Number,
    score_7_votes: Number,
    score_6_votes: Number,
    score_5_votes: Number,
    score_4_votes: Number,
    score_3_votes: Number,
    score_2_votes: Number,
    score_1_votes: Number
});

module.exports = mongoose.model('Stats', statsSchema, 'stats');