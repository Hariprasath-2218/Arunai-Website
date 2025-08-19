const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  established: {
    type: String,
    required: true
  },
  head: {
    name: String,
    qualification: String,
    experience: String,
    image: String
  },
  image: String,
  description: String,
  vision: String,
  mission: String,
  objective: String,
  qualityPolicy: String,
  
  // Programs
  programs: [{
    level: String, // UG, PG
    name: String,
    duration: String,
    intake: String,
    eligibility: String,
    syllabus: String // PDF URL
  }],
  
  // PEO's, PSO's, PO's
  peos: [{
    code: String, // PEO1, PEO2, etc.
    description: String
  }],
  pos: [{
    code: String, // PO1, PO2, etc.
    description: String
  }],
  psos: [{
    code: String, // PSO1, PSO2, etc.
    description: String
  }],
  
  // Facilities
  facilities: {
    classrooms: Number,
    tutorialHalls: Number,
    seminarHalls: Number,
    laboratories: [{
      name: String,
      description: String,
      equipment: [String]
    }],
    facultyCabins: Number
  },
  
  // Achievements
  achievements: [{
    title: String,
    description: String,
    date: Date,
    image: String
  }],
  
  // Research Papers
  research: [{
    title: String,
    authors: [String],
    journal: String,
    year: Number,
    description: String,
    pdfUrl: String,
    tags: [String]
  }],
  
  // Placements
  placement: {
    statistics: {
      totalStudents: Number,
      placed: Number,
      percentage: Number,
      averagePackage: Number,
      highestPackage: Number
    },
    topRecruiters: [String],
    successStories: [{
      studentName: String,
      company: String,
      package: Number,
      image: String,
      testimonial: String
    }]
  },
  
  // Course Outcomes
  courseOutcomes: [{
    courseCode: String,
    courseName: String,
    outcomes: [{
      code: String, // CO1, CO2, etc.
      description: String
    }]
  }],
  
  // Activities
  activities: [{
    name: String,
    description: String,
    date: Date,
    images: [String],
    category: String // Technical, Cultural, Sports, etc.
  }],
  
  // Associations
  associations: [{
    name: String,
    description: String,
    type: String, // Professional, Student, etc.
    website: String
  }],
  
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Pre-save middleware to generate slug
departmentSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9-]/g, '');
  }
  next();
});

module.exports = mongoose.model('Department', departmentSchema);