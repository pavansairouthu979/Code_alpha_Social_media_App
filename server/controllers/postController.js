const Post = require('../models/Post');
const User = require('../models/User');
const Follow = require('../models/Follow');
const Like = require('../models/Like');
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');
const fs = require('fs');
const path = require('path');

// Helper to check if user liked and/or followed authors of posts
const attachLikesAndFollowsToPosts = async (posts, userId) => {
  const postIds = posts.map(p => p._id);
  const likes = await Like.find({ user: userId, post: { $in: postIds } });
  const likedPostIds = likes.map(l => l.post.toString());

  // Fetch follow list to compute following relationship
  const followed = await Follow.find({ follower: userId });
  const followedIdsSet = new Set(followed.map(f => f.following.toString()));

  return posts.map(post => {
    const postObj = post.toObject ? post.toObject() : post;
    const authorId = postObj.author._id ? postObj.author._id.toString() : (postObj.author.toString() || '');
    return {
      ...postObj,
      isLiked: likedPostIds.includes(postObj._id.toString()),
      isFollowing: followedIdsSet.has(authorId)
    };
  });
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
exports.createPost = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: 'Content is required' });
    }

    let image = '';
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    const post = await Post.create({
      author: req.user._id,
      content,
      image
    });

    // Increment user's total posts count
    await User.findByIdAndUpdate(req.user._id, { $inc: { totalPosts: 1 } });

    // Populate author before sending back
    const populatedPost = await Post.findById(post._id).populate('author', 'username fullName profilePicture');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: populatedPost
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get home feed posts (followed users + self, trending, or discover feed)
// @route   GET /api/posts/feed
// @access  Private
exports.getFeed = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { filter } = req.query;

    let posts = [];

    if (filter === 'following') {
      // Get users that current user follows
      const followed = await Follow.find({ follower: userId });
      const followedIds = followed.map(f => f.following);
      
      // Include self in following feed
      followedIds.push(userId);

      posts = await Post.find({ author: { $in: followedIds } })
        .populate('author', 'username fullName profilePicture')
        .sort({ createdAt: -1 });
    } else if (filter === 'trending') {
      // All posts in the network sorted by popularity
      posts = await Post.find()
        .populate('author', 'username fullName profilePicture')
        .sort({ likesCount: -1, commentsCount: -1, createdAt: -1 });
    } else {
      // Discovery feed ('all' or 'recent' or unspecified): show ALL posts from ALL users
      posts = await Post.find()
        .populate('author', 'username fullName profilePicture')
        .sort({ createdAt: -1 });
    }

    // Attach isLiked and isFollowing fields to posts
    const postsWithDetails = await attachLikesAndFollowsToPosts(posts, userId);

    res.json({
      success: true,
      data: postsWithDetails
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
// @access  Private
exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username fullName profilePicture');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Check if liked
    const isLiked = await Like.exists({ user: req.user._id, post: post._id });

    res.json({
      success: true,
      data: {
        ...post.toObject(),
        isLiked: !!isLiked
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Private
exports.updatePost = async (req, res, next) => {
  try {
    const { content } = req.body;
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Make sure user is post author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'User not authorized to edit this post' });
    }

    post = await Post.findByIdAndUpdate(
      req.params.id,
      { content },
      { new: true, runValidators: true }
    ).populate('author', 'username fullName profilePicture');

    res.json({
      success: true,
      message: 'Post updated successfully',
      data: post
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a post
// @route   DELETE /api/posts/:id
// @access  Private
exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Make sure user is post author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'User not authorized to delete this post' });
    }

    // Clean up uploaded image if exists
    if (post.image) {
      const imgPath = path.join(__dirname, '..', post.image);
      if (fs.existsSync(imgPath)) {
        fs.unlink(imgPath, (err) => {
          if (err) console.error('Failed to delete post image file:', err);
        });
      }
    }

    // Delete post, associated likes, and comments
    await Post.findByIdAndDelete(req.params.id);
    await Like.deleteMany({ post: req.params.id });
    await Comment.deleteMany({ post: req.params.id });
    await Notification.deleteMany({ post: req.params.id });

    // Decrement user's total posts count
    await User.findByIdAndUpdate(req.user._id, { $inc: { totalPosts: -1 } });

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like a post
// @route   POST /api/posts/:id/like
// @access  Private
exports.likePost = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Check if already liked
    const alreadyLiked = await Like.findOne({ post: postId, user: req.user._id });
    if (alreadyLiked) {
      return res.status(400).json({ success: false, message: 'Post already liked' });
    }

    // Create Like
    await Like.create({ post: postId, user: req.user._id });

    // Increment like count
    post.likesCount += 1;
    await post.save();

    // Create notification (if the liker is not the post author)
    if (post.author.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: post.author,
        sender: req.user._id,
        type: 'like',
        post: postId
      });
    }

    res.json({
      success: true,
      message: 'Post liked successfully',
      likesCount: post.likesCount
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Unlike a post
// @route   DELETE /api/posts/:id/unlike
// @access  Private
exports.unlikePost = async (req, res, next) => {
  try {
    const postId = req.params.id;
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    const like = await Like.findOneAndDelete({ post: postId, user: req.user._id });
    if (!like) {
      return res.status(400).json({ success: false, message: 'Post has not been liked' });
    }

    // Decrement like count
    post.likesCount = Math.max(0, post.likesCount - 1);
    await post.save();

    // Remove notification
    await Notification.findOneAndDelete({
      recipient: post.author,
      sender: req.user._id,
      type: 'like',
      post: postId
    });

    res.json({
      success: true,
      message: 'Post unliked successfully',
      likesCount: post.likesCount
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get trending hashtags
// @route   GET /api/posts/trending
// @access  Private
exports.getTrendingHashtags = async (req, res, next) => {
  try {
    const recentPosts = await Post.find().sort({ createdAt: -1 }).limit(100);
    const hashtagCounts = {};

    recentPosts.forEach(post => {
      if (post.content) {
        const tags = post.content.match(/#[a-zA-Z0-9_]+/g);
        if (tags) {
          tags.forEach(tag => {
            const normalized = tag.toLowerCase();
            hashtagCounts[normalized] = (hashtagCounts[normalized] || 0) + 1;
          });
        }
      }
    });

    let sortedTags = Object.keys(hashtagCounts).sort((a, b) => hashtagCounts[b] - hashtagCounts[a]);

    const fallbacks = ['#ai', '#football', '#photography', '#travel', '#coding'];
    fallbacks.forEach(tag => {
      if (!sortedTags.includes(tag) && sortedTags.length < 5) {
        sortedTags.push(tag);
      }
    });

    sortedTags = sortedTags.slice(0, 5);

    const result = sortedTags.map(tag => {
      const count = hashtagCounts[tag] || Math.floor(Math.random() * 20) + 5;
      return { tag, count };
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

