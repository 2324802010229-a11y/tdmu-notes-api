const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) throw new Error('Thiếu biến môi trường MONGODB_URI');
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  return mongoose.connect(uri);
}

module.exports = { connectDB };
