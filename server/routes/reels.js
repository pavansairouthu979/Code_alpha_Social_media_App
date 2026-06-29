const express = require('express');
const router = express.Router();
const { getReels, likeReel, unlikeReel, saveReel, unsaveReel } = require('../controllers/reelController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getReels);
router.post('/:id/like', protect, likeReel);
router.delete('/:id/unlike', protect, unlikeReel);
router.post('/:id/save', protect, saveReel);
router.delete('/:id/unsave', protect, unsaveReel);

module.exports = router;
