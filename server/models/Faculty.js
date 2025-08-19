const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  employeeId: {
    type: String,
    unique: true,
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  designation: String,
  qualification: [String],
  specialization: [String],
  experience: {
    total: Number,
    teaching: Number,
    industry: Number
  },
  email: String,
  phone: String,
  image: String,
  joiningDate: Date,
  
  // Academic Details
  education: [{
    degree: String,
    institution: String,
    year: Number,
    specialization: String
  }],
  
  // Research & Publications
  publications: [{
    title: String,
    journal: String,
    year: Number,
    type: String, // Journal, Conference, Book Chapter
    indexing: String, // SCI, Scopus, etc.
  }],
  
  // Courses Teaching
  coursesTeaching: [{
    courseCode: String,
    courseName: String,
    semester: String,
    academicYear: String
  }],
  
  // Awards & Recognition
  awards: [{
    title: String,
    organization: String,
    year: Number,
    description: String
  }],
  
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Faculty', facultySchema);