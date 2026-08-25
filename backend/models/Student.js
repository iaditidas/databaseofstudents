const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^LPU24(CSE|AIML)\d{3}$/, 'Roll number must follow format: LPU24CSE001 or LPU24AIML001'],
      index: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters long'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    branch: {
      type: String,
      required: [true, 'Branch is required'],
      enum: {
        values: ['CSE', 'AIML'],
        message: 'Branch must be either CSE or AIML',
      },
      index: true,
    },
    cgpa: {
      type: Number,
      required: [true, 'CGPA is required'],
      min: [6.0, 'CGPA must be at least 6.0'],
      max: [10.0, 'CGPA cannot exceed 10.0'],
      set: (val) => Math.round(val * 100) / 100, // 2 decimal precision
    },
    parentsName: {
      type: String,
      required: [true, "Parent's name is required"],
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Phone number must be a valid 10-digit Indian phone number starting with 6-9'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address'],
    },
    semester: {
      type: Number,
      min: [1, 'Semester must be at least 1'],
      max: [8, 'Semester cannot exceed 8'],
      default: 4,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save middleware to auto-generate email if missing
studentSchema.pre('save', function (next) {
  if (!this.email && this.fullName) {
    const cleanName = this.fullName.toLowerCase().replace(/[^a-z0-9]/g, '.').replace(/\.+/g, '.').replace(/^\.|\.$/g, '');
    this.email = `${cleanName}@lpu.in`;
  }
  next();
});

// Index optimization for fast compound queries
studentSchema.index({ branch: 1, rollNumber: 1 });
studentSchema.index({ fullName: 'text' });

module.exports = mongoose.model('Student', studentSchema);
