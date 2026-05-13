const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const postModel = require('./models/post.model');
const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });


app.post("/create-post", upload.single("image"), async (req, res) => {
 

    const result = await uploadFile(req.file.buffer);
    const post = await postModel.create({ //this is where the post is being created in the database and the image is being uploaded to the imagekit storage service and the url of the image is being stored in the database along with the caption of the post.postmodel is the model of the post which is defined in the models/post.model.js file
        image: result.url,
        caption: req.body.caption,
    })
return res.status(201).json({
    message: "Post created successfully",
    post,
});
  
});
app.get("/get-posts", async (req, res) => {
    const posts = await postModel.find();
    return res.status(200).json({
        message: "Posts fetched successfully",
        posts,
    });
})


module.exports = app;