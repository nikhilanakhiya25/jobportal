const express = require('express');
const router = express.Router();
const { linkedInAuth, getLinkedInProfile } = require('../controllers/linkedinController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/linkedin
// @desc    Authenticate with LinkedIn
// @access  Public
router.post('/', linkedInAuth);

// @route   GET /api/linkedin/profile
// @desc    Get LinkedIn profile data
// @access  Private
router.get('/profile', protect, getLinkedInProfile);

module.exports = router;
