// Importing Model
const User = require("../models/User");

// Importing the bcrypt because we had to hash the password
const bcrypt = require("bcrypt");

// Importing jsonwebtoken as we need to create a jwt
const jwt = require("jsonwebtoken");

// Importing env variables as we need JWT_SECRET
require("dotenv").config();

const { JWT_SECRET } = process.env;

// Defining the signup route handler
exports.signup = async (req, res) => {
  try {
    // Fetching the details from the request body
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Enter all the details carefully",
      });
    }

    // Check if user is already registered
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email Already Registered",
      });
    }

    // Hashing the password
    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(password, 10);
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: "Error Occurred While Hashing!",
      });
    }

    // Creating an user and saving it in DB
    const user = new User({ name, email, password: hashedPassword, role });
    await user.save();

    // returning the response
    res.status(200).json({
      success: true,
      data: user,
      message: "User Created Successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      data: "Error Occurred During Signup",
      message: err.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    // Fetching email and password
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Enter all the details carefully",
      });
    }

    // checking if user is already registered or not
    let user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User is not registered",
      });
    }

    // Payload passing to create a jwt
    const payload = {
      email: user.email,
      id: user._id,
      role: user.role, // for authorization
    };

    // options for jwt
    const options1 = {
      expiresIn: "2h",
    };

    // Comparing password
    if (await bcrypt.compare(password, user.password)) {
      // creating a jwt
      const token = jwt.sign(payload, JWT_SECRET, options1);

      // inserting the token in the response
      user = user.toObject();
      user.token = token; // appending the token in the user
      user.password = undefined; // removing the password

      // options for cookie
      const options2 = {
        expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        httpOnly: true,
      };

      // Sending the cookie in response
      res.cookie("token", token, options2).status(200).json({
        success: true,
        token,
        user,
        message: "Logged in successfully",
      });
    } else {
      return res.status(403).json({
        success: false,
        message: "Incorrect Password",
      });
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      data: "Error Occurred During Login",
      error: err.message,
    });
  }
};
