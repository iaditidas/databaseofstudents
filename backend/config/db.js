const mongoose = require('mongoose');

let mongoMemoryServer = null;

const connectDB = async () => {
  // Connection reuse for serverless environment
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  try {
    const mongoUri = process.env.MONGO_URI;

    if (mongoUri) {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log(`[DB] Connected to MongoDB Atlas at: ${conn.connection.host}`);
      return conn;
    }

    // Local environment fallback (non-Vercel)
    if (!process.env.VERCEL) {
      try {
        const localUri = 'mongodb://127.0.0.1:27017/lovely_university_db';
        const conn = await mongoose.connect(localUri, { serverSelectionTimeoutMS: 2000 });
        console.log(`[DB] Connected to local MongoDB at: ${conn.connection.host}`);
        return conn;
      } catch (primaryErr) {
        console.warn(`[DB Warning] Local MongoDB connection failed (${primaryErr.message}). Initiating fallback to MongoMemoryServer...`);
        const { MongoMemoryServer } = require('mongodb-memory-server');
        mongoMemoryServer = await MongoMemoryServer.create({
          instance: { dbName: 'lovely_university_db' },
        });
        const memoryUri = mongoMemoryServer.getUri();
        const conn = await mongoose.connect(memoryUri);
        console.log(`[DB] Successfully connected to MongoMemoryServer at: ${memoryUri}`);

        if (process.env.NODE_ENV !== 'test') {
          try {
            const Student = require('../models/Student');
            const count = await Student.countDocuments();
            if (count === 0) {
              console.log('[DB] Database is empty. Auto-seeding initial student records...');
              const { seedDatabase } = require('../seed/seedStudents');
              await seedDatabase();
            }
          } catch (err) {
            console.warn(`[DB Seed Warning] Auto-seed check failed: ${err.message}`);
          }
        }
        return conn;
      }
    }

    console.warn('[DB Warning] MONGO_URI environment variable is not defined on Vercel. Operating with high-availability fallback dataset.');
    return null;
  } catch (error) {
    console.error(`[DB Error] Database connection issue: ${error.message}`);
    return null;
  }
};

const disconnectDB = async () => {
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    if (mongoMemoryServer) {
      await mongoMemoryServer.stop();
      console.log('[DB] MongoMemoryServer stopped successfully.');
    }
  } catch (err) {
    console.error(`[DB Error] Error disconnecting database: ${err.message}`);
  }
};

module.exports = { connectDB, disconnectDB };
