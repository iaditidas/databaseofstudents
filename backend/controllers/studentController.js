const mongoose = require('mongoose');
const Student = require('../models/Student');
const { getFallbackStudents } = require('../config/fallbackData');

// In-memory array cache for fallback mode when database URI is not configured on Vercel
let memoryStudents = getFallbackStudents();

/**
 * Helper to check if Mongoose DB connection is ready
 */
const isDbConnected = () => mongoose.connection.readyState === 1;

/**
 * @desc    Get all students with optional pagination and branch filtering
 * @route   GET /api/students
 * @access  Public
 */
exports.getStudents = async (req, res, next) => {
  try {
    const { page, limit, branch, sort = 'rollNumber' } = req.query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 50;
    const skip = (pageNum - 1) * limitNum;

    if (isDbConnected()) {
      const query = {};
      if (branch) {
        const cleanBranch = branch.toUpperCase();
        if (['CSE', 'AIML'].includes(cleanBranch)) {
          query.branch = cleanBranch;
        }
      }
      const totalStudents = await Student.countDocuments(query);
      const students = await Student.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limitNum);

      return res.status(200).json({
        success: true,
        count: students.length,
        totalStudents,
        totalPages: Math.ceil(totalStudents / limitNum) || 1,
        currentPage: pageNum,
        data: students,
      });
    }

    // High-availability fallback when MONGO_URI is missing on Vercel
    let filtered = [...memoryStudents];
    if (branch && ['CSE', 'AIML'].includes(branch.toUpperCase())) {
      filtered = filtered.filter((s) => s.branch === branch.toUpperCase());
    }
    const totalStudents = filtered.length;
    const paginatedData = filtered.slice(skip, skip + limitNum);

    res.status(200).json({
      success: true,
      count: paginatedData.length,
      totalStudents,
      totalPages: Math.ceil(totalStudents / limitNum) || 1,
      currentPage: pageNum,
      data: paginatedData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get students filtered by branch (CSE or AIML)
 * @route   GET /api/students/branch/:branch
 * @access  Public
 */
exports.getStudentsByBranch = async (req, res, next) => {
  try {
    const branch = req.params.branch.toUpperCase();
    if (!['CSE', 'AIML'].includes(branch)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid branch parameter. Must be CSE or AIML.',
        statusCode: 400,
      });
    }

    const { page, limit } = req.query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 50;
    const skip = (pageNum - 1) * limitNum;

    if (isDbConnected()) {
      const totalStudents = await Student.countDocuments({ branch });
      const students = await Student.find({ branch })
        .sort({ rollNumber: 1 })
        .skip(skip)
        .limit(limitNum);

      return res.status(200).json({
        success: true,
        branch,
        count: students.length,
        totalStudents,
        totalPages: Math.ceil(totalStudents / limitNum) || 1,
        currentPage: pageNum,
        data: students,
      });
    }

    const filtered = memoryStudents.filter((s) => s.branch === branch);
    const totalStudents = filtered.length;
    const paginatedData = filtered.slice(skip, skip + limitNum);

    res.status(200).json({
      success: true,
      branch,
      count: paginatedData.length,
      totalStudents,
      totalPages: Math.ceil(totalStudents / limitNum) || 1,
      currentPage: pageNum,
      data: paginatedData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search students by partial name or roll number (case-insensitive)
 * @route   GET /api/students/search?name=
 * @access  Public
 */
exports.searchStudents = async (req, res, next) => {
  try {
    const { name, query: searchTerm } = req.query;
    const searchString = (name || searchTerm || '').trim();

    if (isDbConnected()) {
      if (!searchString) {
        const allStudents = await Student.find().sort({ rollNumber: 1 });
        return res.status(200).json({
          success: true,
          count: allStudents.length,
          data: allStudents,
        });
      }

      const regex = new RegExp(searchString, 'i');
      const students = await Student.find({
        $or: [{ fullName: regex }, { rollNumber: regex }, { parentsName: regex }],
      }).sort({ rollNumber: 1 });

      return res.status(200).json({
        success: true,
        count: students.length,
        searchTerm: searchString,
        data: students,
      });
    }

    if (!searchString) {
      return res.status(200).json({
        success: true,
        count: memoryStudents.length,
        data: memoryStudents,
      });
    }

    const term = searchString.toLowerCase();
    const results = memoryStudents.filter(
      (s) =>
        s.fullName.toLowerCase().includes(term) ||
        s.rollNumber.toLowerCase().includes(term) ||
        s.parentsName.toLowerCase().includes(term)
    );

    res.status(200).json({
      success: true,
      count: results.length,
      searchTerm: searchString,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single student by ID or roll number
 * @route   GET /api/students/:id
 * @access  Public
 */
exports.getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const upperId = id.toUpperCase();

    if (isDbConnected()) {
      let student;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        student = await Student.findById(id);
      } else {
        student = await Student.findOne({ rollNumber: upperId });
      }

      if (!student) {
        return res.status(404).json({
          success: false,
          message: `Student not found with identifier: ${id}`,
          statusCode: 404,
        });
      }

      return res.status(200).json({
        success: true,
        data: student,
      });
    }

    const student = memoryStudents.find((s) => s._id === id || s.rollNumber.toUpperCase() === upperId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student not found with identifier: ${id}`,
        statusCode: 404,
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new student record
 * @route   POST /api/students
 * @access  Public (Admin)
 */
exports.createStudent = async (req, res, next) => {
  try {
    const { rollNumber, fullName, branch, cgpa, parentsName, phoneNumber, email, semester } = req.body;
    const upperRoll = rollNumber.toUpperCase();

    if (isDbConnected()) {
      const existingStudent = await Student.findOne({ rollNumber: upperRoll });
      if (existingStudent) {
        return res.status(400).json({
          success: false,
          message: `Student with Roll Number '${upperRoll}' already exists.`,
          statusCode: 400,
        });
      }

      const student = await Student.create({
        rollNumber: upperRoll,
        fullName,
        branch: branch.toUpperCase(),
        cgpa,
        parentsName,
        phoneNumber,
        email,
        semester,
      });

      return res.status(201).json({
        success: true,
        message: 'Student record created successfully',
        data: student,
      });
    }

    const newStudent = {
      _id: `66${Date.now().toString(16).slice(-22)}`,
      rollNumber: upperRoll,
      fullName,
      branch: branch.toUpperCase(),
      cgpa: parseFloat(cgpa),
      parentsName,
      phoneNumber,
      email: email || `${fullName.toLowerCase().replace(/[^a-z0-9]/g, '.')}@lpu.in`,
      semester: parseInt(semester, 10) || 4,
    };
    memoryStudents.unshift(newStudent);

    res.status(201).json({
      success: true,
      message: 'Student record created successfully',
      data: newStudent,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update student record
 * @route   PUT /api/students/:id
 * @access  Public (Admin)
 */
exports.updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let student = await Student.findById(id);
      if (!student) {
        student = await Student.findOne({ rollNumber: id.toUpperCase() });
      }

      if (!student) {
        return res.status(404).json({
          success: false,
          message: `Student not found with identifier: ${id}`,
          statusCode: 404,
        });
      }

      const updatedStudent = await Student.findByIdAndUpdate(student._id, req.body, {
        new: true,
        runValidators: true,
      });

      return res.status(200).json({
        success: true,
        message: 'Student record updated successfully',
        data: updatedStudent,
      });
    }

    const idx = memoryStudents.findIndex((s) => s._id === id || s.rollNumber.toUpperCase() === id.toUpperCase());
    if (idx === -1) {
      return res.status(404).json({
        success: false,
        message: `Student not found with identifier: ${id}`,
        statusCode: 404,
      });
    }

    memoryStudents[idx] = { ...memoryStudents[idx], ...req.body };

    res.status(200).json({
      success: true,
      message: 'Student record updated successfully',
      data: memoryStudents[idx],
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete student record
 * @route   DELETE /api/students/:id
 * @access  Public (Admin)
 */
exports.deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let student = await Student.findById(id);
      if (!student) {
        student = await Student.findOne({ rollNumber: id.toUpperCase() });
      }

      if (!student) {
        return res.status(404).json({
          success: false,
          message: `Student not found with identifier: ${id}`,
          statusCode: 404,
        });
      }

      await Student.findByIdAndDelete(student._id);

      return res.status(200).json({
        success: true,
        message: `Student ${student.fullName} (${student.rollNumber}) deleted successfully`,
        data: { id: student._id },
      });
    }

    const idx = memoryStudents.findIndex((s) => s._id === id || s.rollNumber.toUpperCase() === id.toUpperCase());
    if (idx === -1) {
      return res.status(404).json({
        success: false,
        message: `Student not found with identifier: ${id}`,
        statusCode: 404,
      });
    }

    const deleted = memoryStudents.splice(idx, 1)[0];

    res.status(200).json({
      success: true,
      message: `Student ${deleted.fullName} (${deleted.rollNumber}) deleted successfully`,
      data: { id: deleted._id },
    });
  } catch (error) {
    next(error);
  }
};
