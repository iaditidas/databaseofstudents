const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoMemoryServer = null;

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lovely_university_db';
    
    // Attempt connecting with short selection timeout so fallback activates quickly if local mongod is absent
    const options = {
      serverSelectionTimeoutMS: 3000,
    };

    let conn;
    try {
      conn = await mongoose.connect(mongoUri, options);
      console.log(`[DB] Connected to MongoDB at: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`);
    } catch (primaryErr) {
      console.warn(`[DB Warning] Primary MongoDB connection failed (${primaryErr.message}). Initiating fallback to MongoMemoryServer...`);
      
      mongoMemoryServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'lovely_university_db',
        },
      });
      const memoryUri = mongoMemoryServer.getUri();
      conn = await mongoose.connect(memoryUri);
      console.log(`[DB] Successfully connected to MongoMemoryServer at: ${memoryUri}`);
    }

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
  } catch (error) {
    console.error(`[DB Error] Fatal database connection failure: ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    if (mongoMemoryServer) {
      await mongoMemoryServer.stop();
      console.log('[DB] MongoMemoryServer stopped successfully.');
    }
  } catch (err) {
    console.error(`[DB Error] Error disconnecting database: ${err.message}`);
  }
};

module.exports = { connectDB, disconnectDB };
