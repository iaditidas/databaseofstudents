import axios from 'axios';

// Base URL configured for dev and production
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Response interceptor to format clean data output
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const customError = {
      message: error.response?.data?.message || error.message || 'An unexpected API error occurred',
      statusCode: error.response?.status || 500,
      errors: error.response?.data?.errors || null,
    };
    return Promise.reject(customError);
  }
);

export const studentApi = {
  /**
   * Fetch all students with pagination and branch filter
   */
  getAllStudents: async (params = {}) => {
    return api.get('/students', { params });
  },

  /**
   * Fetch students filtered by branch (CSE or AIML)
   */
  getStudentsByBranch: async (branch, params = {}) => {
    return api.get(`/students/branch/${branch}`, { params });
  },

  /**
   * Search students by name or roll number
   */
  searchStudents: async (nameQuery) => {
    return api.get('/students/search', {
      params: { name: nameQuery },
    });
  },

  /**
   * Get single student details by Mongo ObjectId or Roll Number
   */
  getStudentById: async (id) => {
    return api.get(`/students/${id}`);
  },

  /**
   * Create a new student record
   */
  createStudent: async (studentData) => {
    return api.post('/students', studentData);
  },

  /**
   * Update student record
   */
  updateStudent: async (id, studentData) => {
    return api.put(`/students/${id}`, studentData);
  },

  /**
   * Delete student record
   */
  deleteStudent: async (id) => {
    return api.delete(`/students/${id}`);
  },
};

export default studentApi;
