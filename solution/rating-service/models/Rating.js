const mongoose = require('mongoose');

/**
 * Schema for storing user ratings and statuses for anime.
 * Each document represents a user's interaction with a specific anime,
 * identified by the anime_id. The schema includes fields for tracking
 * the user's status, score, rewatching status, and number of episodes watched.
 *
 * @type {module:mongoose.Schema<any, Model<any, any, any, any>, {}, {}, {}, {}, DefaultSchemaOptions, {username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, HydratedDocument<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, AddDefaultId<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, {}, DefaultSchemaOptions> & {}, {}, AddDefaultId<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, {}, DefaultSchemaOptions>, IsItRecordAndNotAny<any> extends true ? any : {username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, ResolveSchemaOptions<DefaultSchemaOptions>>, SchemaDefinition<SchemaDefinitionType<any>, any, HydratedDocument<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, AddDefaultId<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, {}, DefaultSchemaOptions> & {}, {}, AddDefaultId<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, {}, DefaultSchemaOptions>, IsItRecordAndNotAny<any> extends true ? any : {username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}, ResolveSchemaOptions<DefaultSchemaOptions>>>, IsItRecordAndNotAny<any> extends true ? any : Default__v<Require_id<BufferToBinary<FlattenMaps<{username: {type: String | StringConstructor, required: boolean}, anime_id: {type: Number | NumberConstructor, required: boolean}, status: {type: String | StringConstructor, enum: string[], default: string}, score: {type: Number | NumberConstructor, min: number, max: number}, is_rewatching: {type: Number | NumberConstructor, default: boolean}, num_watched_episodes: {type: Number | NumberConstructor, default: number}}>>>>>}
 */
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
        type: Boolean,
        default: false
    },
    num_watched_episodes: {
        type: Number,
        default: 0
    }
});

/**
 * Index to optimize queries filtering by anime_id and username.
 * @type {IndexOptions}
 */
ratingSchema.index({ anime_id: 1, username: 1 });

module.exports = mongoose.model('Rating', ratingSchema);