const mongoose = require('mongoose');

const notesSchema = new mongoose.Schema({
    title:String,
    description:String,
})


const noteModel = mongoose.model('note', notesSchema);
/*
CRUD Operations
C - Create
R - Read
U - Update/Patch
D - Delete
*/

module.exports = noteModel;