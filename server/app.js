const express = require('express');
const cors = require('cors');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve frontend assets (CSS, JS, Components, Assets)
app.use('/css', express.static(path.join(__dirname, '../client/css')));
app.use('/js', express.static(path.join(__dirname, '../client/js')));
app.use('/components', express.static(path.join(__dirname, '../client/components')));
app.use('/assets', express.static(path.join(__dirname, '../client/assets')));

// ─── Health / DB Status Endpoint ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  const { getDbStatus } = require('./config/db');
  const db = getDbStatus();
  const isAtlas = db.host && db.host.includes('mongodb.net');
  res.json({
    server: 'online',
    uptime: Math.floor(process.uptime()),
    db: {
      connected: db.connected,
      type: isAtlas ? 'Atlas (Cloud)' : 'Local',
      host: db.host,
      name: db.name,
      state: db.readyStateLabel,
      connectedAt: db.connectedAt,
      error: db.error
    },
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/reels', require('./routes/reels'));
app.use('/api/stories', require('./routes/stories'));

// Frontend Page Routes (Clean URLs)
const servePage = (pageName) => (req, res) => {
  res.sendFile(path.join(__dirname, `../client/pages/${pageName}`));
};

app.get('/', servePage('index.html'));
app.get('/login', servePage('login.html'));
app.get('/register', servePage('register.html'));
app.get('/feed', servePage('feed.html'));
app.get('/explore', servePage('explore.html'));
app.get('/create-post', servePage('create-post.html'));
app.get('/posts/:id', servePage('post.html'));
app.get('/profile/:username', servePage('profile.html'));
app.get('/edit-profile', servePage('edit-profile.html'));
app.get('/search', servePage('search.html'));
app.get('/notifications', servePage('notifications.html'));
app.get('/reels', servePage('reels.html'));
app.get('/privacy', servePage('privacy.html'));
app.get('/messages', servePage('messages.html'));
app.get('/messages/:userId', servePage('messages.html'));


// Wildcard / 404 Route
app.get('*', servePage('404.html'));

// Central Error Handler
app.use(errorHandler);

module.exports = app;
