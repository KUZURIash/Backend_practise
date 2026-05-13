const mongoose = require('mongoose');
async function connectDB() {

    try {
        await mongoose.connect("mongodb+srv://ayushedu684_db_user:bbnboKox3KYOKBMq@practise-backend.ltdvaif.mongodb.net/spotify");
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

module.exports = connectDB;