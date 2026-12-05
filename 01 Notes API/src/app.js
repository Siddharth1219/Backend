// step-1) server ko create krna

const express = require('express');              // express module ko import kr rhe hai

const app = express()                            // server instance create kar rhe hai
app.use(express.json())                          // express.json() middleware use kr rhe hai taki user se data get kr sake

const notes =[]                                  // notes is an API jisme data store hoga






// step-2) server ko start krna
// using [POST] API /notes => user se data get krne ke liye use hota hai
app.post('/notes', (req, res) => {               //req-request is to get the data from the user

    console.log(req.body)                        // user se data get kr rhe hai

    notes.push(req.body)                         // user se data ko notes array me push kr rhe hai

    res.status(201).json({                       // res.status(201) means data created successfully
        message: 'Note created successfully',    // user ko message send kr rhe hai
    })
})






// using [GET] API /notes => server se data fetch krne ke liye use hota hai
app.get('/notes', (req, res) => {                //req-request is to get the data from the user
    res.status(200).json({                       // res.status(200) means data fetched successfully
        message: 'Notes fetched successfully',   // user ko message send kr rhe hai
        notes,                                   // notes array ko user ko send kr rhe hai
    })
})







// using [DELETE] API /notes => server se data delete krne ke liye use hota hai
app.delete('/notes/:index', (req, res) => {       //req-request is to get the data from the user
    const index = req.params.index;                       // user se index get kr rhe hai taki uss index ke data ko delete kr sake

    delete notes[index]                          // user se index ke data ko delete kr rhe hai

    res.status(200).json({                       // res.status(200) means data deleted successfully
        message: 'Note deleted successfully',    // user ko message send kr rhe hai
    })
})








// using [PATCH] API /notes => server me data update krne ke liye use hota hai
app.patch('/notes/:index', (req, res) => {       //req-request is to get the data from the user
    const index = req.params.index;              // user se index get kr rhe hai taki uss index ke data ko update kr sake
    const description = req.body.description;        // user se description get kr rhe hai taki uss index ke data ko update kr sake
    const title = req.body.title;                          // user se title get kr rhe hai taki uss index ke data ko update kr sake

    notes[index].description = description;      // user se index ke data ko update kr rhe hai
    notes[index].title = title;                  // user se index ke data ko update kr rhe hai
    res.status(200).json({                       // res.status(200) means data updated successfully
        message: 'Note updated successfully using PATCH',    // user ko message send kr rhe hai
    })
})







module.exports = app;                             // app ko export kr rhe hai taki dusre file me use kr sake







// Get => server se data fetch krne ke liye use hota hai
// POST => server me data send krne ke liye use hota hai
// PATCH => server me data update krne ke liye use hota hai
// DELETE => server me data delete krne ke liye use hota hai