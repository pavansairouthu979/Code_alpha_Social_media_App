const mongoose = require('mongoose');

const LikeSchema = new mongoose.Schema({
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Enforce unique compound key so a user cannot like a post multiple times
LikeSchema.index({ post: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Like', LikeSchema);
