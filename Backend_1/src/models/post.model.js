const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
image:String,
caption:String,
})

const postModel = mongoose.model("post", postSchema);//post is the name of the collection in the database and postSchema is the schema we defined for that collection and postModel is the model we will use to interact with the collection in the database and we will use this model to create, read, update and delete documents in the collection and we will export this model to use it in other files in our project

module.exports = postModel;