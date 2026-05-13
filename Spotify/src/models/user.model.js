const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({//this is the schema for the user collection in the database and it defines the structure of the documents in the collection

    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'artist'],
        default: 'user'
    }


})

const userModel = mongoose.model('User', userSchema);//this is the model for the user collection in the database and it provides an interface to interact with the collection

module.exports = userModel;