// Importing Mongoose
const mongoose = require('mongoose');

// Function to establish Db connection
const connectWithRetry = () =>{
    console.log("Attempting MongoDB Connection...");
    mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch((err) => {
        console.log("❌ Error Connecting DB");
        console.log(err.message);
        console.log("Trying MongoDB Connection in 5 seconds...");
        setTimeout(connectWithRetry, 5000);
    });
}

// Exporting the function 
module.exports = connectWithRetry;