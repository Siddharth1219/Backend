// logic of connecting to the database
const mogoose = require('mongoose');



async function connectDB() {

    await mogoose.connect("mongodb+srv://Backent-YT:ntkedUA0UVHw03ZU@cluster0.gvq3zm3.mongodb.net/halley")

    console.log("MongoDB connected successfully");
}

module.exports = connectDB;