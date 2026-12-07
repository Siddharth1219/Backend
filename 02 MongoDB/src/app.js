// Start the server.js file
const express = require('express');
const noteModel = require('./models/note.model');


const app = express();
app.use(express.json());

/*
POST /notes =>Create a new note
GET /notes  => Get all notes
GET /notes/:id  => Get a single note by id
PATCH /notes/:id  => Update a note by id
DELETE /notes/:id  => Delete a note by id
*/


app.post("/notes",async (req, res) => {
    const data = req.body;      //{title: "Note 1", description: "This is note 1"}
    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({message: "Note created successfully"});
});

app.get("/notes", async (req, res) => {

    const notes = await noteModel.find();

    // const notes = await noteModel.findOne({   //this use to find a single note with the title "test_title" or "test_title_3" note
    //     title: "test_title"
    // })

    res.status(200).json({

        message: "Notes fetched successfully",
        notes: notes

    });
});


app.delete("/notes/:id", async (req, res) => {
    const id = req.params.id;
    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message: "Note deleted successfully"
    });
});


app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id;
    const description = req.body.description;

    await noteModel.findOneAndUpdate({
        _id: id
    }, {
        description: description
    })

    res.status(200).json({
        message: "Note updated successfully"
    });
});

module.exports = app;