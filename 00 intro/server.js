const express = require('express');

const app = express()   // server instance create kar rhe hai

app.get('/', (req, res) => {        //req-reuest is to get the data from the user
    res.send('Hello World!')        //res-response is to send the data to the user
})                                  //res.send used to send the data to the user

app.get('/about', (req, res) => {
    res.send('About Page')
})

app.listen(3000) // this use to start the server on port no. 3000(localhost:3000)