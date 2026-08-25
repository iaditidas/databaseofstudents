const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const Student = require('../models/Student');

let mongoServer;
let app;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();

  await mongoose.connect(uri);
  app = require('../server');

  // Seed sample data for testing
  await Student.insertMany([
    {
      rollNumber: 'LPU24CSE001',
      fullName: 'Aarav Sharma',
      branch: 'CSE',
      cgpa: 9.45,
      parentsName: 'Rajesh Sharma',
      phoneNumber: '9876543210',
      email: 'aarav.sharma@lpu.in',
      semester: 4,
    },
    {
      rollNumber: 'LPU24CSE002',
      fullName: 'Ananya Patel',
      branch: 'CSE',
      cgpa: 8.90,
      parentsName: 'Suresh Patel',
      phoneNumber: '9876543211',
      email: 'ananya.patel@lpu.in',
      semester: 4,
    },
    {
      rollNumber: 'LPU24AIML001',
      fullName: 'Aanya Chatterjee',
      branch: 'AIML',
      cgpa: 9.55,
      parentsName: 'Partha Chatterjee',
      phoneNumber: '9876543235',
      email: 'aanya.chatterjee@lpu.in',
      semester: 4,
    },
  ]);
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Student Information System API Endpoints', () => {
  describe('GET /health', () => {
    it('should return health status 200', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toEqual(200);
      expect(res.body.status).toEqual('online');
    });
  });

  describe('GET /api/students', () => {
    it('should fetch all seeded students with correct JSON structure', async () => {
      const res = await request(app).get('/api/students');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toEqual(3);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('should filter students by branch query parameter ?branch=CSE', async () => {
      const res = await request(app).get('/api/students?branch=CSE');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toEqual(2);
      expect(res.body.data.every((s) => s.branch === 'CSE')).toBe(true);
    });
  });

  describe('GET /api/students/branch/:branch', () => {
    it('should fetch students for AIML branch', async () => {
      const res = await request(app).get('/api/students/branch/AIML');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.branch).toEqual('AIML');
      expect(res.body.count).toEqual(1);
      expect(res.body.data[0].fullName).toEqual('Aanya Chatterjee');
    });

    it('should return 400 for invalid branch parameter', async () => {
      const res = await request(app).get('/api/students/branch/MECHANICAL');
      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/students/search?name=', () => {
    it('should perform case-insensitive partial name search', async () => {
      const res = await request(app).get('/api/students/search?name=Aarav');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toEqual(1);
      expect(res.body.data[0].rollNumber).toEqual('LPU24CSE001');
    });

    it('should return all students if search term is empty', async () => {
      const res = await request(app).get('/api/students/search?name=');
      expect(res.statusCode).toEqual(200);
      expect(res.body.count).toEqual(3);
    });
  });

  describe('GET /api/students/:id', () => {
    it('should fetch single student by roll number', async () => {
      const res = await request(app).get('/api/students/LPU24CSE001');
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.fullName).toEqual('Aarav Sharma');
    });

    it('should return 404 for non-existent student', async () => {
      const res = await request(app).get('/api/students/LPU24CSE999');
      expect(res.statusCode).toEqual(404);
      expect(res.body.success).toBe(false);
    });
  });
});
