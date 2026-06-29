const Comment = require('../models/Comment');
const Post = require('../models/Post');
const Notification = require('../models/Notification');

// @desc    Get comments for a specific post
// @route   GET /api/comments/post/:postId
// @access  Private
exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username fullName profilePicture')
      .sort({ createdAt: 1 }); // Oldest first

    res.json({
      success: true,
      data: comments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a comment to a post
// @route   POST /api/comments/post/:postId
// @access  Private
exports.createComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    const postId = req.params.postId;

    if (!content) {
      return res.status(400).json({ success: false, message: 'Comment content cannot be empty' });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Create Comment
    const comment = await Comment.create({
      post: postId,
      author: req.user._id,
      content
    });

    // Increment commentsCount on Post
    post.commentsCount += 1;
    await post.save();

    // Create Notification (if comment author is not post author)
    if (post.author.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: post.author,
        sender: req.user._id,
        type: 'comment',
        post: postId,
        comment: comment._id
      });
    }

    // Populate author
    const populatedComment = await Comment.findById(comment._id).populate('author', 'username fullName profilePicture');

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: populatedComment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete own comment
// @route   DELETE /api/comments/:commentId
// @access  Private
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ success: false, message: 'Comment not found' });
    }

    // Check ownership (only comment author can delete, or we can optionally let post author delete too, but let's stick to comment author)
    if (comment.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'User not authorized to delete this comment' });
    }

    // Decrement commentsCount on Post
    const post = await Post.findById(comment.post);
    if (post) {
      post.commentsCount = Math.max(0, post.commentsCount - 1);
      await post.save();
    }

    // Delete comment
    await Comment.findByIdAndDelete(req.params.commentId);

    // Clean up notifications for this comment
    await Notification.deleteMany({ comment: req.params.commentId });

    res.json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
