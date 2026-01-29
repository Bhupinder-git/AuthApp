// Import Express
const express = require('express');

// Import env variables
require('dotenv').config();

// Importing Function to connect with DB
const connectWithRetry = require('./config/database');

// Importing routes
const routes = require('./routes/routes');

// Importing Cookie-parser
const cookieParser = require('cookie-parser');

// Initializing app
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware to parse json body
app.use(express.json());

// Middleware to parse cookie
app.use(cookieParser());

// DB connection
connectWithRetry();

// Mounting the routes
app.use('/api/v1',routes);

// Starting the server
app.listen(PORT, () => console.log("App Started Running Successfully"));

// Default route
app.get('/',(req,res) => res.send("<h1>Hello Jee Kaise Ho Saare</h1>"))

