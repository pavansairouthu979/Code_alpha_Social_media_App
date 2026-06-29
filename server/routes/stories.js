const express = require('express');
const router = express.Router();
const { getStories, createStory } = require('../controllers/storyController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getStories);
router.post('/', protect, createStory);

module.exports = router;
