const mongoose = require('mongoose');

const StorySchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mediaUrl: {
    type: String,
    required: [true, 'Media URL is required']
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400 // Expire in 24 hours
  }
});

module.exports = mongoose.model('Story', StorySchema);
