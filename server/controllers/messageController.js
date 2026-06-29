const Message = require('../models/Message');
const User = require('../models/User');
const mongoose = require('mongoose');

// @desc    Get conversation messages between current user and another user
// @route   GET /api/messages/:userId
// @access  Private
exports.getMessages = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const myId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: 'Invalid user ID' });
    }

    const messages = await Message.find({
      $or: [
        { sender: myId, recipient: userId },
        { sender: userId, recipient: myId }
      ]
    })
      .populate('sender', 'username fullName profilePicture')
      .populate('recipient', 'username fullName profilePicture')
      .sort({ createdAt: 1 })
      .limit(200);

    // Mark incoming messages as read
    await Message.updateMany(
      { sender: userId, recipient: myId, read: false },
      { read: true }
    );

    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message to a user
// @route   POST /api/messages
// @access  Private
exports.sendMessage = async (req, res, next) => {
  try {
    const { recipientId, text } = req.body;

    if (!recipientId || !text || !text.trim()) {
      return res.status(400).json({ success: false, message: 'Recipient and message text are required' });
    }

    if (recipientId === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'You cannot message yourself' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ success: false, message: 'Recipient not found' });
    }

    const message = await Message.create({
      sender: req.user._id,
      recipient: recipientId,
      text: text.trim()
    });

    const populated = await Message.findById(message._id)
      .populate('sender', 'username fullName profilePicture')
      .populate('recipient', 'username fullName profilePicture');

    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Get list of conversations (unique users messaged)
// @route   GET /api/messages/conversations
// @access  Private
exports.getConversations = async (req, res, next) => {
  try {
    const myId = req.user._id;

    // Get all messages involving the current user
    const messages = await Message.find({
      $or: [{ sender: myId }, { recipient: myId }]
    })
      .sort({ createdAt: -1 })
      .populate('sender', 'username fullName profilePicture')
      .populate('recipient', 'username fullName profilePicture');

    // Build unique conversations map
    const convoMap = new Map();
    for (const msg of messages) {
      const other = msg.sender._id.toString() === myId.toString() ? msg.recipient : msg.sender;
      const otherId = other._id.toString();
      if (!convoMap.has(otherId)) {
        const unreadCount = await Message.countDocuments({
          sender: other._id,
          recipient: myId,
          read: false
        });
        convoMap.set(otherId, {
          user: other,
          lastMessage: msg.text,
          lastTime: msg.createdAt,
          unread: unreadCount
        });
      }
    }

    const conversations = Array.from(convoMap.values());
    res.json({ success: true, data: conversations });
  } catch (error) {
    next(error);
  }
};
