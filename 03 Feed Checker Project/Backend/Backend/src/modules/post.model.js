const mongoose = require('mongoose');


// Define the schema for the Post model

const postSchema = new mongoose.Schema({
    image:String,
    caption:String
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;


