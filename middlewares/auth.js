// Importing JWT as we need to decode the token
const jwt = require("jsonwebtoken");

// Importing env variables as we need the JWT SECRET
require("dotenv").config();

exports.auth = async (req, res, next) => {
  try {
    // Testing
    console.log(`Body : ${req.body?.token}`);
    console.log(`Cookie : ${req.cookies?.token}`);
    console.log(`Header : ${req.header("Authorization")}`);

    // Fetching token
    const token =
      req.cookies?.token ||
      req.body?.token ||
      (req.header("Authorization") &&
        req.header("Authorization").replace("Bearer ", ""));

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token is missing",
      });
    }

    // verify the token
    try {
      const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decodedToken; // appending the decoded token in the user
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: "Token is invalid",
      });
    }
    next(); // passing the control
  } catch (err) {
    res.status(500).json({
      success: false,
      data: "Error Occurred While AuthN",
      message: err.message,
    });
  }
};

exports.isStudent = (req, res, next) => {
  try {
    if (req.user.role != "Student") {
      return res.status(401).json({
        success: false,
        message: "Protected Route for Students only",
      });
    }
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      data: "Error Occurred While AuthZ",
      message: err.message,
    });
  }
};
exports.isAdmin = (req, res, next) => {
  try {
    if (req.user.role != "Admin") {
      return res.status(401).json({
        success: false,
        message: "Protected Route for Admin only",
      });
    }
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      data: "Error Occurred While AuthZ",
      message: err.message,
    });
  }
};
