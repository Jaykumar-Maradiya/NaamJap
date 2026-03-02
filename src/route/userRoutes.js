const express = require("express");
const { loginUser, registerUser } = require("../controller/userController");

const router = express.Router();

// Login route
router.post("/login", loginUser);

// Register route (optional - for creating users)
router.post("/register", registerUser);

module.exports = router;
