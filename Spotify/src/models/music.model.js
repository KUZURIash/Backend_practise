const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    uri:{
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }
})//this is the schema for the music collection in the database and it defines the structure of the documents in the collection

const musicModel = mongoose.model('Music', musicSchema);//this is the model for the music collection in the database and it provides an interface to interact with the collection

module.exports = musicModel;