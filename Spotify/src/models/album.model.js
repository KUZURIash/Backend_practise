const mongoose = require('mongoose');
const multer = require('multer');

const albumSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
   musics: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'music',//this is used to reference the music collection in the database and it is used to store the music files in the album
        
    }],
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',//this is used to reference the user collection in the database and it is used to store the artist who created the album
        required: true
    }
})

const albumModel = mongoose.model('album', albumSchema);//this is the model for the album collection in the database and it provides an interface to interact with the collection

module.exports = albumModel;