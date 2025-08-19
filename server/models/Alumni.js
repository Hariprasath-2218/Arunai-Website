const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: String,
  phone: String,
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  graduationYear: Number,
  rollNumber: String,
  currentDesignation: String,
  currentCompany: String,
  currentLocation: String,
  image: String,
  
  // Professional Details
  experience: [{
    company: String,
    designation: String,
    duration: String,
    location: String
  }],
  
  // Feedback & Testimonials
  testimonial: {
    content: String,
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    isApproved: {
      type: Boolean,
      default: false
    },
    submittedAt: {
      type: Date,
      default: Date.now
    }
  },
  
  // Achievements
  achievements: [{
    title: String,
    description: String,
    year: Number
  }],
  
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Alumni', alumniSchema);