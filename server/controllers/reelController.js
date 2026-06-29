const Reel = require('../models/Reel');
const Post = require('../models/Post');
const Like = require('../models/Like');
const Follow = require('../models/Follow');
const Comment = require('../models/Comment');

// @desc    Get all reels (videos & photo posts) with creator and like/follow details
// @route   GET /api/reels
// @access  Private
exports.getReels = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // 1. Fetch all reels
    const reels = await Reel.find()
      .populate('author', 'username fullName profilePicture bio')
      .sort({ createdAt: -1 });

    // 2. Fetch all posts that contain images to mix into the immersive feed
    const postsWithImages = await Post.find({ image: { $ne: '' } })
      .populate('author', 'username fullName profilePicture bio')
      .sort({ createdAt: -1 });

    // 3. Normalize posts as photo reels
    const normalizedPosts = postsWithImages.map(post => {
      const obj = post.toObject();
      return {
        _id: obj._id,
        author: obj.author,
        caption: obj.content,
        imageUrl: obj.image, // Rendered as image in client
        musicTitle: 'Original Audio',
        likesCount: obj.likesCount || 0,
        commentsCount: obj.commentsCount || 0,
        createdAt: obj.createdAt,
        isPost: true // Demarcates a normal post
      };
    });

    // 4. Combine and sort by date
    const combined = [...reels.map(r => r.toObject()), ...normalizedPosts]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // 5. Fetch follow, like, and bookmark list of active user to compute relations
    const followed = await Follow.find({ follower: userId });
    const followedIds = new Set(followed.map(f => f.following.toString()));

    const itemIds = combined.map(item => item._id);
    const likes = await Like.find({ user: userId, post: { $in: itemIds } });
    const likedItemIds = new Set(likes.map(l => l.post.toString()));

    const Bookmark = require('../models/Bookmark');
    const bookmarks = await Bookmark.find({ user: userId, item: { $in: itemIds } });
    const savedItemIds = new Set(bookmarks.map(b => b.item.toString()));

    const result = combined.map(item => {
      const authorId = item.author ? item.author._id.toString() : '';
      return {
        ...item,
        isLiked: likedItemIds.has(item._id.toString()),
        isSaved: savedItemIds.has(item._id.toString()),
        isFollowing: followedIds.has(authorId)
      };
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like a reel or photo post
// @route   POST /api/reels/:id/like
// @access  Private
exports.likeReel = async (req, res, next) => {
  try {
    const targetId = req.params.id;
    let target = await Reel.findById(targetId);
    let isReel = true;

    if (!target) {
      target = await Post.findById(targetId);
      isReel = false;
    }

    if (!target) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    const alreadyLiked = await Like.findOne({ post: targetId, user: req.user._id });
    if (alreadyLiked) {
      return res.status(400).json({ success: false, message: 'Already liked' });
    }

    await Like.create({ post: targetId, user: req.user._id });

    target.likesCount = (target.likesCount || 0) + 1;
    await target.save();

    res.json({
      success: true,
      message: 'Liked successfully',
      likesCount: target.likesCount
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Unlike a reel or photo post
// @route   DELETE /api/reels/:id/unlike
// @access  Private
exports.unlikeReel = async (req, res, next) => {
  try {
    const targetId = req.params.id;
    let target = await Reel.findById(targetId);
    let isReel = true;

    if (!target) {
      target = await Post.findById(targetId);
      isReel = false;
    }

    if (!target) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    const like = await Like.findOneAndDelete({ post: targetId, user: req.user._id });
    if (!like) {
      return res.status(400).json({ success: false, message: 'Has not been liked yet' });
    }

    target.likesCount = Math.max(0, (target.likesCount || 0) - 1);
    await target.save();

    res.json({
      success: true,
      message: 'Unliked successfully',
      likesCount: target.likesCount
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Save/Bookmark a reel or photo post
// @route   POST /api/reels/:id/save
// @access  Private
exports.saveReel = async (req, res, next) => {
  try {
    const targetId = req.params.id;
    let target = await Reel.findById(targetId);
    let itemType = 'Reel';

    if (!target) {
      target = await Post.findById(targetId);
      itemType = 'Post';
    }

    if (!target) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    const Bookmark = require('../models/Bookmark');
    const alreadySaved = await Bookmark.findOne({ item: targetId, user: req.user._id });
    if (alreadySaved) {
      return res.status(400).json({ success: false, message: 'Already saved' });
    }

    await Bookmark.create({ item: targetId, itemType, user: req.user._id });

    res.json({
      success: true,
      message: 'Saved successfully',
      isSaved: true
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Unsave/Unbookmark a reel or photo post
// @route   DELETE /api/reels/:id/unsave
// @access  Private
exports.unsaveReel = async (req, res, next) => {
  try {
    const targetId = req.params.id;
    const Bookmark = require('../models/Bookmark');
    
    const saved = await Bookmark.findOneAndDelete({ item: targetId, user: req.user._id });
    if (!saved) {
      return res.status(400).json({ success: false, message: 'Has not been saved yet' });
    }

    res.json({
      success: true,
      message: 'Unsaved successfully',
      isSaved: false
    });
  } catch (error) {
    next(error);
  }
};
