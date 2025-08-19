const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  description: String,
  type: {
    type: String,
    enum: ['Workshop', 'Seminar', 'Conference', 'Technical Event', 'Cultural Event', 'Sports', 'Guest Lecture'],
    required: true
  },
  startDate: Date,
  endDate: Date,
  venue: String,
  organizers: [String],
  speakers: [{
    name: String,
    designation: String,
    organization: String,
    topic: String
  }],
  images: [String],
  poster: String,
  registrationRequired: Boolean,
  registrationLink: String,
  maxParticipants: Number,
  status: {
    type: String,
    enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
    default: 'Upcoming'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);