const express = require('express')
const app = express();
const db = require('./db');
const cors = require('cors');
app.use(cors());
require('dotenv').config();


const bodyParser = require('body-parser'); 
app.use(bodyParser.json()); // req.body
 const PORT = process.env.PORT ;


// Middleware Function
const logRequest = (req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] Request Made to : ${req.originalUrl}`);
    next(); // Move on to the next phase
}
app.use(logRequest);

app.get('/', function (req, res) {
    res.send('Welcome to our Hotel');
})

// Import the router files
const personRoutes = require('./personRoutes');


// Use the routers
app.use('/person', personRoutes);

  
app.listen(PORT, ()=>{
    console.log('listening on http://localhost:3000');
})