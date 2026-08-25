const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { connectDB, disconnectDB } = require('../config/db');
const Student = require('../models/Student');

// 25 Realistic CSE Student Datasets
const cseStudentsData = [
  { fullName: 'Aarav Sharma', parentsName: 'Rajesh Sharma', phoneNumber: '9876543210', cgpa: 9.45, semester: 4 },
  { fullName: 'Ananya Patel', parentsName: 'Suresh Patel', phoneNumber: '9876543211', cgpa: 8.90, semester: 4 },
  { fullName: 'Rohan Verma', parentsName: 'Anil Verma', phoneNumber: '9876543212', cgpa: 7.85, semester: 4 },
  { fullName: 'Ishita Gupta', parentsName: 'Vikram Gupta', phoneNumber: '9876543213', cgpa: 9.60, semester: 4 },
  { fullName: 'Devansh Reddy', parentsName: 'Venkat Reddy', phoneNumber: '9876543214', cgpa: 8.20, semester: 4 },
  { fullName: 'Sanya Malhotra', parentsName: 'Sunil Malhotra', phoneNumber: '9876543215', cgpa: 6.85, semester: 4 },
  { fullName: 'Kabir Mehta', parentsName: 'Ramesh Mehta', phoneNumber: '9876543216', cgpa: 9.15, semester: 4 },
  { fullName: 'Riya Sen', parentsName: 'Subhash Sen', phoneNumber: '9876543217', cgpa: 7.40, semester: 4 },
  { fullName: 'Aditya Srivastava', parentsName: 'Alok Srivastava', phoneNumber: '9876543218', cgpa: 8.75, semester: 4 },
  { fullName: 'Diya Joshi', parentsName: 'Mahesh Joshi', phoneNumber: '9876543219', cgpa: 9.80, semester: 4 },
  { fullName: 'Vihaan Agarwal', parentsName: 'Pankaj Agarwal', phoneNumber: '9876543220', cgpa: 7.10, semester: 4 },
  { fullName: 'Kavya Singh', parentsName: 'Dharmendra Singh', phoneNumber: '9876543221', cgpa: 8.45, semester: 4 },
  { fullName: 'Arjun Das', parentsName: 'Debabrata Das', phoneNumber: '9876543222', cgpa: 6.50, semester: 4 },
  { fullName: 'Meera Nair', parentsName: 'Unnikrishnan Nair', phoneNumber: '9876543223', cgpa: 9.30, semester: 4 },
  { fullName: 'Yash Saxena', parentsName: 'Praveen Saxena', phoneNumber: '9876543224', cgpa: 7.95, semester: 4 },
  { fullName: 'Tanvi Bansal', parentsName: 'Vinod Bansal', phoneNumber: '9876543225', cgpa: 8.60, semester: 4 },
  { fullName: 'Siddharth Roy', parentsName: 'Swapan Roy', phoneNumber: '9876543226', cgpa: 9.05, semester: 4 },
  { fullName: 'Avani Choudhury', parentsName: 'Biren Choudhury', phoneNumber: '9876543227', cgpa: 6.90, semester: 4 },
  { fullName: 'Pranav Kulkarni', parentsName: 'Shripad Kulkarni', phoneNumber: '9876543228', cgpa: 8.10, semester: 4 },
  { fullName: 'Sneha Rao', parentsName: 'Narayana Rao', phoneNumber: '9876543229', cgpa: 9.70, semester: 4 },
  { fullName: 'Madhav Bhatia', parentsName: 'Harish Bhatia', phoneNumber: '9876543230', cgpa: 7.65, semester: 4 },
  { fullName: 'Pooja Kapoor', parentsName: 'Raman Kapoor', phoneNumber: '9876543231', cgpa: 8.80, semester: 4 },
  { fullName: 'Karan Mishra', parentsName: 'Sanijy Mishra', phoneNumber: '9876543232', cgpa: 6.70, semester: 4 },
  { fullName: 'Tara Deshmukh', parentsName: 'Anand Deshmukh', phoneNumber: '9876543233', cgpa: 9.25, semester: 4 },
  { fullName: 'Nikhil Kumar', parentsName: 'Bijay Kumar', phoneNumber: '9876543234', cgpa: 7.35, semester: 4 },
];

// 25 Realistic AIML Student Datasets
const aimlStudentsData = [
  { fullName: 'Aanya Chatterjee', parentsName: 'Partha Chatterjee', phoneNumber: '9876543235', cgpa: 9.55, semester: 4 },
  { fullName: 'Dhruv Singhal', parentsName: 'Ashok Singhal', phoneNumber: '9876543236', cgpa: 8.65, semester: 4 },
  { fullName: 'Kiara Ahuja', parentsName: 'Sanjay Ahuja', phoneNumber: '9876543237', cgpa: 9.85, semester: 4 },
  { fullName: 'Shreyas Pillai', parentsName: 'Gopalan Pillai', phoneNumber: '9876543238', cgpa: 7.20, semester: 4 },
  { fullName: 'Bhavya Jain', parentsName: 'Nitin Jain', phoneNumber: '9876543239', cgpa: 8.40, semester: 4 },
  { fullName: 'Athan Nambiar', parentsName: 'Chandran Nambiar', phoneNumber: '9876543240', cgpa: 9.10, semester: 4 },
  { fullName: 'Isha Rastogi', parentsName: 'Deepak Rastogi', phoneNumber: '9876543241', cgpa: 6.95, semester: 4 },
  { fullName: 'Parth Tripathi', parentsName: 'Virendra Tripathi', phoneNumber: '9876543242', cgpa: 8.95, semester: 4 },
  { fullName: 'Khushi Tyagi', parentsName: 'Mukesh Tyagi', phoneNumber: '9876543243', cgpa: 9.40, semester: 4 },
  { fullName: 'Naman Pandita', parentsName: 'Rattan Pandita', phoneNumber: '9876543244', cgpa: 7.50, semester: 4 },
  { fullName: 'Simran Gill', parentsName: 'Harpreet Gill', phoneNumber: '9876543245', cgpa: 8.30, semester: 4 },
  { fullName: 'Tushar Anand', parentsName: 'Satish Anand', phoneNumber: '9876543246', cgpa: 9.65, semester: 4 },
  { fullName: 'Rhea Menon', parentsName: 'Krishnan Menon', phoneNumber: '9876543247', cgpa: 6.60, semester: 4 },
  { fullName: 'Lakshya Chawla', parentsName: 'Jitendra Chawla', phoneNumber: '9876543248', cgpa: 8.85, semester: 4 },
  { fullName: 'Navya Dsouza', parentsName: 'Francis Dsouza', phoneNumber: '9876543249', cgpa: 9.20, semester: 4 },
  { fullName: 'Chaitanya Hegde', parentsName: 'Subraya Hegde', phoneNumber: '9876543250', cgpa: 7.80, semester: 4 },
  { fullName: 'Pari Solanki', parentsName: 'Bhartendra Solanki', phoneNumber: '9876543251', cgpa: 8.50, semester: 4 },
  { fullName: 'Gautam Bishnoi', parentsName: 'Omprakash Bishnoi', phoneNumber: '9876543252', cgpa: 9.75, semester: 4 },
  { fullName: 'Jahnavi Dixit', parentsName: 'Kailash Dixit', phoneNumber: '9876543253', cgpa: 6.40, semester: 4 },
  { fullName: 'Hrithik Bhatt', parentsName: 'Navin Bhatt', phoneNumber: '9876543254', cgpa: 8.15, semester: 4 },
  { fullName: 'Trisha Mahajan', parentsName: 'Vikas Mahajan', phoneNumber: '9876543255', cgpa: 9.00, semester: 4 },
  { fullName: 'Ojas Sengupta', parentsName: 'Sourav Sengupta', phoneNumber: '9876543256', cgpa: 7.70, semester: 4 },
  { fullName: 'Akanksha Somani', parentsName: 'Kamal Somani', phoneNumber: '9876543257', cgpa: 8.90, semester: 4 },
  { fullName: 'Reyansh Sethi', parentsName: 'Tarun Sethi', phoneNumber: '9876543258', cgpa: 9.50, semester: 4 },
  { fullName: 'Zoya Khan', parentsName: 'Tariq Khan', phoneNumber: '9876543259', cgpa: 7.05, semester: 4 },
];

const seedDatabase = async () => {
  const formattedStudents = [];

  // Format CSE Students: LPU24CSE001 - LPU24CSE025
  cseStudentsData.forEach((s, idx) => {
    const rollSeq = String(idx + 1).padStart(3, '0');
    const rollNumber = `LPU24CSE${rollSeq}`;
    const cleanName = s.fullName.toLowerCase().replace(/[^a-z0-9]/g, '.');
    const email = `${cleanName}@lpu.in`;

    formattedStudents.push({
      rollNumber,
      fullName: s.fullName,
      branch: 'CSE',
      cgpa: s.cgpa,
      parentsName: s.parentsName,
      phoneNumber: s.phoneNumber,
      email,
      semester: s.semester || 4,
    });
  });

  // Format AIML Students: LPU24AIML001 - LPU24AIML025
  aimlStudentsData.forEach((s, idx) => {
    const rollSeq = String(idx + 1).padStart(3, '0');
    const rollNumber = `LPU24AIML${rollSeq}`;
    const cleanName = s.fullName.toLowerCase().replace(/[^a-z0-9]/g, '.');
    const email = `${cleanName}@lpu.in`;

    formattedStudents.push({
      rollNumber,
      fullName: s.fullName,
      branch: 'AIML',
      cgpa: s.cgpa,
      parentsName: s.parentsName,
      phoneNumber: s.phoneNumber,
      email,
      semester: s.semester || 4,
    });
  });

  await Student.deleteMany({});
  await Student.insertMany(formattedStudents);
  console.log('✅ Seeded 50 initial student records (25 CSE, 25 AIML)');
};

if (require.main === module) {
  (async () => {
    try {
      console.log('[Seed] Connecting to database...');
      await connectDB();
      await seedDatabase();
      await disconnectDB();
      process.exit(0);
    } catch (error) {
      console.error(`❌ [Seed Error] Reseeding failed: ${error.message}`);
      await disconnectDB();
      process.exit(1);
    }
  })();
}

module.exports = { seedDatabase };
