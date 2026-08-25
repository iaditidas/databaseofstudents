const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  getStudents,
  getStudentsByBranch,
  searchStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');
const { validateStudentInput, validateUpdateInput } = require('../middleware/validateRequest');

const router = express.Router();

// Production-ready rate limiting for search endpoint
const searchRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: 60, // Limit each IP to 60 search requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many search requests from this IP, please try again after a minute',
    statusCode: 429,
  },
});

// Route Definitions
router.get('/', getStudents);
router.get('/search', searchRateLimiter, searchStudents);
router.get('/branch/:branch', getStudentsByBranch);
router.get('/:id', getStudentById);

// Admin / Mutation Endpoints
router.post('/', validateStudentInput, createStudent);
router.put('/:id', validateUpdateInput, updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
