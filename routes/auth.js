const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const auth = require('../middleware/auth');
const { validate, validateQuery } = require('../middleware/validation');

// Public routes
router.post('/register', validate('register'), AuthController.register);
router.post('/login', validate('login'), AuthController.login);

// Protected routes
router.get('/me', auth, AuthController.getProfile);
router.put('/profile', auth, validate('profile'), AuthController.updateProfile);
router.get('/profile/:userId', AuthController.getPublicProfile);

module.exports = router;
