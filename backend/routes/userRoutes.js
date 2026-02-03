const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
} = require('../controllers/userController');

// GET user profile
router.get('/me', protect, getProfile);

// UPDATE user profile
router.put('/me', protect, updateProfile);

module.exports = router;
