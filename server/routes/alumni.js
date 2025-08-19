const express = require('express');
const router = express.Router();
const {
  getApprovedTestimonials,
  submitFeedback
} = require('../controllers/alumniController');

router.route('/testimonials/:departmentId')
  .get(getApprovedTestimonials);

router.route('/feedback')
  .post(submitFeedback);

module.exports = router;