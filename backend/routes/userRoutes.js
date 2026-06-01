// 👤 User Routes
// Routes for user profile operations (all protected)

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const userController = require('../controllers/userController');

// All routes below require authentication
router.use(authMiddleware);

// GET /api/users/profile - Get user profile
router.get('/profile', userController.getProfile);

// PUT /api/users/profile - Update user profile
router.put('/profile', userController.updateProfile);

// POST /api/users/avatar - Upload avatar
router.post('/avatar', upload.single('avatar'), userController.uploadAvatar);

module.exports = router;
