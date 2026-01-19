const mongoose = require('mongoose');

/**
 * Schema for storing user's favorite items.
 *
 * @type {module:mongoose.Schema<any, Model<any, any, any, any>, {}, {}, {}, {}, DefaultSchemaOptions, {username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, HydratedDocument<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, AddDefaultId<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, {}, DefaultSchemaOptions> & {}, {}, AddDefaultId<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, {}, DefaultSchemaOptions>, IsItRecordAndNotAny<any> extends true ? any : {username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, ResolveSchemaOptions<DefaultSchemaOptions>>, SchemaDefinition<SchemaDefinitionType<any>, any, HydratedDocument<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, AddDefaultId<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, {}, DefaultSchemaOptions> & {}, {}, AddDefaultId<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, {}, DefaultSchemaOptions>, IsItRecordAndNotAny<any> extends true ? any : {username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}, ResolveSchemaOptions<DefaultSchemaOptions>>>, IsItRecordAndNotAny<any> extends true ? any : Default__v<Require_id<BufferToBinary<FlattenMaps<{username: StringConstructor, fav_type: StringConstructor, id: NumberConstructor}>>>>>}
 */
const favSchema = new mongoose.Schema({
    username: String,
    fav_type: String,
    id: Number
});

/**
 * Index to optimize queries filtering by username.
 * Also ensures uniqueness of favorite items per user.
 * @type {IndexOptions}
 */
favSchema.index({ username: 1 });

/**
 * Unique index to prevent duplicate favorite entries for the same user and item.
 * @type {IndexOptions}
 */
favSchema.index({ username: 1, anime_id: 1 }, { unique: true });
module.exports = mongoose.model('Fav', favSchema, 'favs');