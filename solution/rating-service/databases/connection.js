const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const MONGO_URI = 'mongodb://127.0.0.1:27017/anime_ratings';

        await mongoose.connect(MONGO_URI);

        console.log('✅ MongoDB Connesso con successo (Rating Service)');
    } catch (err) {
        console.error('❌ Errore di connessione a MongoDB:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;