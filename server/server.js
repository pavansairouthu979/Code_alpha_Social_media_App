require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const fs = require('fs');
const path = require('path');
const app = require('./app');
const connectDB = async () => {
  const dbConnect = require('./config/db');
  await dbConnect();
};

const PORT = process.env.PORT || 5000;

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Ensure other folder structures exist
const dirsToCreate = [
  '../client/pages',
  '../client/css',
  '../client/js',
  '../client/components',
  '../client/assets'
];
dirsToCreate.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

// Start DB then server
connectDB().then(async () => {
  // Check if DB needs seeding
  try {
    const User = require('./models/User');
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Database appears empty, initiating automatic seed...');
      const seedData = require('./config/seed');
      await seedData();
    }
  } catch (seedErr) {
    console.error('Seeding check failed:', seedErr.message);
  }

  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to start server:', err);
});

