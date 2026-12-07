const express = require('express');
const multer = require('multer');
const { uploadFile } = require('./services/storage.service');
const postModel = require('./modules/post.model');


const app = express();
app.use(express.json());


const upload =multer({storage:multer.memoryStorage()});  //multer is used to handle file uploads, and memoryStorage() stores the uploaded files in memory instead of saving them to disk.



app.post('/create-post', upload.single("image"),async (req, res) => {
    // Handle the creation of a new post

    console.log(req.body);
    console.log(req.file);

        const result = await uploadFile(req.file.buffer);  // Upload the image file to ImageKit using the uploadFile function from the storage service

        const post= await postModel.create({
            image:result.url,  // Store the URL of the uploaded image in the database
            caption:req.body.caption  // Store the caption provided in the request body
        });

        res.status(201).json({
            message:"Post created successfully",
            post:post  // Return the created post in the response
        });
});



app.get('/posts',async (req, res) => {
    const posts = await postModel.find();
    res.json(posts);
});

module.exports = app;