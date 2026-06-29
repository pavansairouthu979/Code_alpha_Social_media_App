const mongoose = require('mongoose');

const BookmarkSchema = new mongoose.Schema({
  item: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  itemType: {
    type: String,
    enum: ['Post', 'Reel'],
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

// Enforce unique compound key so a user cannot bookmark the same item multiple times
BookmarkSchema.index({ item: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', BookmarkSchema);
