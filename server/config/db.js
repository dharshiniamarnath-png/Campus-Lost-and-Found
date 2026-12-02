const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Connect to MongoDB using MONGO_URI, with an optional in-memory fallback
 * for local development and tests when mongod is unavailable.
 */
const connectDB = async () => {
  const useMemoryOnly = process.env.USE_IN_MEMORY_DB === 'true';
  const allowFallback =
    process.env.NODE_ENV !== 'production' &&
    process.env.ALLOW_IN_MEMORY_FALLBACK !== 'false';
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus_lost_found';

  if (!useMemoryOnly) {
    try {
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: allowFallback ? 3000 : 10000,
      });
      console.log(`Connected to MongoDB: ${conn.connection.host}`);
      return { conn, isInMemory: false };
    } catch (error) {
      if (!allowFallback) {
        throw error;
      }
      console.warn(
        `Local MongoDB unavailable (${error.message}). Starting in-memory MongoDB fallback...`
      );
    }
  }

  const { MongoMemoryServer } = require('mongodb-memory-server');
  if (!memoryServer) {
    memoryServer = await MongoMemoryServer.create();
  }
  const memoryUri = memoryServer.getUri();
  const conn = await mongoose.connect(memoryUri);
  console.log(`In-memory MongoDB started: ${memoryUri}`);
  return { conn, isInMemory: true };
};

const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};

module.exports = { connectDB, disconnectDB };
