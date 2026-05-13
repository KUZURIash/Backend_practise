const mongoose = require('mongoose');

async function connectDB() {
    await mongoose.connect("mongodb+srv://ayushedu684_db_user:bbnboKox3KYOKBMq@practise-backend.ltdvaif.mongodb.net/project-1")

    console.log("Connected to MongoDB");
}

module.exports = connectDB;