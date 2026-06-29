const Story = require('../models/Story');
const Follow = require('../models/Follow');

// @desc    Get active stories (24h) for current user's feed
// @route   GET /api/stories
// @access  Private
exports.getStories = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Fetch active stories (within last 24h)
    const activeStories = await Story.find({
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    })
      .populate('author', 'username fullName profilePicture')
      .sort({ createdAt: -1 });

    // Deduplicate stories per user for the feed (show latest story per user)
    const uniqueUsersMap = new Map();
    activeStories.forEach(story => {
      const authorId = story.author._id.toString();
      if (!uniqueUsersMap.has(authorId)) {
        uniqueUsersMap.set(authorId, story);
      }
    });

    res.json({
      success: true,
      data: Array.from(uniqueUsersMap.values())
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new story
// @route   POST /api/stories
// @access  Private
exports.createStory = async (req, res, next) => {
  try {
    const { mediaUrl } = req.body;

    if (!mediaUrl) {
      return res.status(400).json({ success: false, message: 'Media URL is required' });
    }

    const story = await Story.create({
      author: req.user._id,
      mediaUrl
    });

    const populated = await Story.findById(story._id).populate('author', 'username fullName profilePicture');

    res.status(201).json({
      success: true,
      message: 'Story created successfully',
      data: populated
    });
  } catch (error) {
    next(error);
  }
};
