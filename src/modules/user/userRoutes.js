
const express = require('express');
const router = express.Router();
const userController = require('./userController'); 
const { authMiddleware } = require('../../middleware/authMiddleware'); // middleware to protect routes

// Register new user
router.post('/register', userController.registerUser);

// Login user
router.post('/login', userController.loginUser);

// Get profile (protected route)
router.get('/profile', authMiddleware, userController.getProfile);

// Logout user (protected route)
router.get('/logout', authMiddleware, userController.logoutUser);

module.exports = router;
