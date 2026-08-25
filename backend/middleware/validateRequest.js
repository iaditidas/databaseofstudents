const { body, validationResult } = require('express-validator');

const validateStudentInput = [
  body('rollNumber')
    .notEmpty()
    .withMessage('Roll number is required')
    .matches(/^LPU24(CSE|AIML)\d{3}$/)
    .withMessage('Roll number must follow format LPU24CSE001 or LPU24AIML001'),
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),
  body('branch')
    .notEmpty()
    .withMessage('Branch is required')
    .isIn(['CSE', 'AIML'])
    .withMessage('Branch must be either CSE or AIML'),
  body('cgpa')
    .notEmpty()
    .withMessage('CGPA is required')
    .isFloat({ min: 6.0, max: 10.0 })
    .withMessage('CGPA must be a number between 6.0 and 10.0'),
  body('parentsName')
    .trim()
    .notEmpty()
    .withMessage("Parent's name is required"),
  body('phoneNumber')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Phone number must be a valid 10-digit Indian phone number starting with 6-9'),
  body('email')
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage('Must be a valid email address'),
  body('semester')
    .optional()
    .isInt({ min: 1, max: 8 })
    .withMessage('Semester must be an integer between 1 and 8'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        statusCode: 400,
        errors: errors.array().map((err) => err.msg),
      });
    }
    next();
  },
];

const validateUpdateInput = [
  body('rollNumber')
    .optional()
    .matches(/^LPU24(CSE|AIML)\d{3}$/)
    .withMessage('Roll number must follow format LPU24CSE001 or LPU24AIML001'),
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),
  body('branch')
    .optional()
    .isIn(['CSE', 'AIML'])
    .withMessage('Branch must be either CSE or AIML'),
  body('cgpa')
    .optional()
    .isFloat({ min: 6.0, max: 10.0 })
    .withMessage('CGPA must be a number between 6.0 and 10.0'),
  body('parentsName')
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Parent's name cannot be empty"),
  body('phoneNumber')
    .optional()
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Phone number must be a valid 10-digit Indian phone number'),
  body('email')
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage('Must be a valid email address'),
  body('semester')
    .optional()
    .isInt({ min: 1, max: 8 })
    .withMessage('Semester must be an integer between 1 and 8'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        statusCode: 400,
        errors: errors.array().map((err) => err.msg),
      });
    }
    next();
  },
];

module.exports = { validateStudentInput, validateUpdateInput };
