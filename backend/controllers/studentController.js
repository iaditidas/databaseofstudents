const Student = require('../models/Student');

/**
 * @desc    Get all students with optional pagination and branch filtering
 * @route   GET /api/students
 * @access  Public
 */
exports.getStudents = async (req, res, next) => {
  try {
    const { page, limit, branch, sort = 'rollNumber' } = req.query;

    const query = {};
    if (branch) {
      const cleanBranch = branch.toUpperCase();
      if (['CSE', 'AIML'].includes(cleanBranch)) {
        query.branch = cleanBranch;
      }
    }

    // Default: fetch all if limit is explicitly not provided or set to 0
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 50;
    const skip = (pageNum - 1) * limitNum;

    const totalStudents = await Student.countDocuments(query);
    const students = await Student.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: students.length,
      totalStudents,
      totalPages: Math.ceil(totalStudents / limitNum) || 1,
      currentPage: pageNum,
      data: students,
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

    const totalStudents = await Student.countDocuments({ branch });
    const students = await Student.find({ branch })
      .sort({ rollNumber: 1 })
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      branch,
      count: students.length,
      totalStudents,
      totalPages: Math.ceil(totalStudents / limitNum) || 1,
      currentPage: pageNum,
      data: students,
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
    const searchString = name || searchTerm || '';

    if (!searchString.trim()) {
      const allStudents = await Student.find().sort({ rollNumber: 1 });
      return res.status(200).json({
        success: true,
        count: allStudents.length,
        data: allStudents,
      });
    }

    const regex = new RegExp(searchString.trim(), 'i');
    const students = await Student.find({
      $or: [{ fullName: regex }, { rollNumber: regex }, { parentsName: regex }],
    }).sort({ rollNumber: 1 });

    res.status(200).json({
      success: true,
      count: students.length,
      searchTerm: searchString.trim(),
      data: students,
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

    let student;
    // Check if id is a valid Mongo ObjectId or a rollNumber
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      student = await Student.findById(id);
    } else {
      student = await Student.findOne({ rollNumber: id.toUpperCase() });
    }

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

    // Check if roll number already exists
    const existingStudent = await Student.findOne({ rollNumber: rollNumber.toUpperCase() });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: `Student with Roll Number '${rollNumber.toUpperCase()}' already exists.`,
        statusCode: 400,
      });
    }

    const student = await Student.create({
      rollNumber: rollNumber.toUpperCase(),
      fullName,
      branch: branch.toUpperCase(),
      cgpa,
      parentsName,
      phoneNumber,
      email,
      semester,
    });

    res.status(201).json({
      success: true,
      message: 'Student record created successfully',
      data: student,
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

    res.status(200).json({
      success: true,
      message: 'Student record updated successfully',
      data: updatedStudent,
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

    res.status(200).json({
      success: true,
      message: `Student ${student.fullName} (${student.rollNumber}) deleted successfully`,
      data: { id: student._id },
    });
  } catch (error) {
    next(error);
  }
};
