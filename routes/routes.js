// Importing Express
const express = require('express');
const router = express.Router();

// Importing Controllers
const {signup, login} = require('../controllers/userController');

// Importing Middlewares
const {auth, isStudent, isAdmin} = require('../middlewares/auth');

// Mapping Controllers
router.post('/signup',signup);
router.post('/login',login)

// Protected route
router.get('/test',auth,(req,res)=>{
    res.status(200).json({
        success : true,
        message : "Welcome to the protected route for testing"
    });
})
router.get('/student',auth,isStudent,(req,res) =>{
    res.status(200).json({
        success : true,
        message : "Welcome to the protected route for students"
    });
})
router.get('/admin',auth,isAdmin,(req,res) =>{
    res.status(200).json({
        success : true,
        message : "Welcome to the protected route for admin"
    });
})

// Exporting router
module.exports = router;