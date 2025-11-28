const mongoose = require('mongoose')

const movieSchema = new mongoose.Schema({
    movieID : {
        type : String,
        required : true,
        unique: true, //Ensured that movieID is unique throughout the collection (Primary key)
        index: true
    },
    name : {
        type : String,
        required : true,
    },
    description : {
        type : String,
    },
    Year : {
        type : Number,
    },
    genre : {
        type : [String]
    },
    rating : {
        type : Number,
    }
    
})

//create a Mongoose model instance to represent your entity and attach it to collection
let Movie = mongoose.model("Movie", movieSchema)
/*
first parameter - model name (singular entity name, noun)
second parameter - mongoose schema representing the document structure

If the model name is Movie, 
    MongoDB will automatically create collection named as students
    lowercases, plural form of model name
*/

//export the model to be used on server and EJS
module.exports = Movie