const express = require("express")
const app = express()
const path = require("path")

//import the dependency for mongoose library
const mongoose = require('mongoose')

// router to store routes in movies
const movieRoutes = require('./routes/movie')

const PORT = process.env.PORT || 8000

//connection string for MongoDB cluster
const CONNECTION_STRING = `mongodb+srv://dbUser:Turtle12@cluster0.1uh9s2u.mongodb.net/Group_project`

//configure the server to use EJS template engine
app.set("view engine", "ejs")

//set the views directory for template engine views
app.set("views", path.join(__dirname, "views"))

//set the static resource folder (public) using static middleware
// app.use(express.static(path.join(__dirname, "public")))

app.use(express.static('public'));

// Middleware to parse JSON and URL-encoded data
app.use(express.json()); // For parsing JSON
app.use(express.urlencoded({ extended: true })); // For parsing URL-encoded data from forms

// Routes
app.use('/movies', movieRoutes);

// Home route
app.get('/', (req, res) => {
    res.redirect('/movies');
});

//helper function to connect to MongoDB asychronously
const connectDB = async() => {
    try{
        console.log(`Attempting to connect to DB`);

        //use mongoose.connect() function to establish connection to MongoDB cluster
        mongoose.connect(CONNECTION_STRING)
        .then(() => console.log(`Database connection established successfully.`))
        .catch( (err) => 
            console.log(`Can't established database connection : ${JSON.stringify(err)}`))
    }catch(error){
        console.log(`Unable to connect to DB : ${error.message}`);
        
    }
}

const onServerStart = () => {
    console.log(`The server started running at http://localhost:${PORT}`);
    console.log(`Press Ctrl+c to stop`);

    //connect to database
    connectDB()
}
app.listen(PORT, onServerStart)
 