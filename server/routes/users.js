const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updateProfile,
  uploadProfilePicture,
  searchUsers,
  getDashboard,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  getSuggestedUsers,
  getUnifiedSearch
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/suggested', protect, getSuggestedUsers);
router.get('/search/all', protect, getUnifiedSearch);
router.get('/profile/:username', protect, getUserProfile);

router.put('/profile', protect, updateProfile);
router.post('/profile/picture', protect, upload.single('profilePicture'), uploadProfilePicture);
router.get('/search', protect, searchUsers);
router.get('/dashboard', protect, getDashboard);
router.post('/:id/follow', protect, followUser);
router.delete('/:id/unfollow', protect, unfollowUser);
router.get('/:username/followers', protect, getFollowers);
router.get('/:username/following', protect, getFollowing);


module.exports = router;
