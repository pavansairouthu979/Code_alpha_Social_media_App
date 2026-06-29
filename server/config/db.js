const mongoose = require('mongoose');

// ─── Connection State Tracker ────────────────────────────────────────────────
let dbStatus = {
  connected: false,
  host: null,
  name: null,
  readyState: 0,
  connectedAt: null,
  error: null
};

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/connecthub';
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      socketTimeoutMS: 45000
    });

    dbStatus = {
      connected: true,
      host: conn.connection.host,
      name: conn.connection.name,
      readyState: conn.connection.readyState,
      connectedAt: new Date().toISOString(),
      error: null
    };

    const isAtlas = conn.connection.host.includes('mongodb.net');
    console.log(`\n✅ MongoDB ${isAtlas ? 'Atlas' : 'Local'} Connected`);
    console.log(`   Host  : ${conn.connection.host}`);
    console.log(`   DB    : ${conn.connection.name}`);
    console.log(`   State : ${conn.connection.readyState === 1 ? 'CONNECTED' : 'UNKNOWN'}\n`);

    // Live event listeners
    mongoose.connection.on('disconnected', () => {
      dbStatus.connected = false;
      dbStatus.readyState = 0;
      console.warn('⚠️  MongoDB disconnected');
    });
    mongoose.connection.on('reconnected', () => {
      dbStatus.connected = true;
      dbStatus.readyState = 1;
      console.log('🔄 MongoDB reconnected');
    });
    mongoose.connection.on('error', (err) => {
      dbStatus.error = err.message;
      console.error('❌ MongoDB error:', err.message);
    });

  } catch (error) {
    dbStatus.connected = false;
    dbStatus.error = error.message;
    console.error(`\n❌ MongoDB Connection Failed: ${error.message}\n`);
    process.exit(1);
  }
};

// Expose status for the health API
const getDbStatus = () => ({
  ...dbStatus,
  readyStateLabel: ['disconnected', 'connected', 'connecting', 'disconnecting'][dbStatus.readyState] || 'unknown'
});

module.exports = connectDB;
module.exports.getDbStatus = getDbStatus;
