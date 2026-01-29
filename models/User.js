// Importing Mongoose
const mongoose = require('mongoose');

// Defining Schema 
const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
    },
    email : {
        type : String,
        required : true,
        trim : true,
    },
    password : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        enum : ["Admin","Student","Visitor"]
    }
});

// Exporting the model
module.exports = new mongoose.model("User",userSchema);