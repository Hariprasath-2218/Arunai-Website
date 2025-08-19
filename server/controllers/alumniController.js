const Alumni = require('../models/Alumni');

// @desc Get approved alumni testimonials
// @route GET /api/alumni/testimonials/:departmentId
// @access Public
exports.getApprovedTestimonials = async (req, res) => {
  try {
    const { limit = 5, page = 1 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const testimonials = await Alumni.find({
      department: req.params.departmentId,
      'testimonial.isApproved': true,
      isActive: true
    })
    .select('name currentDesignation currentCompany testimonial image graduationYear')
    .sort({ 'testimonial.rating': -1, 'testimonial.submittedAt': -1 })
    .limit(parseInt(limit))
    .skip(skip);
    
    const total = await Alumni.countDocuments({
      department: req.params.departmentId,
      'testimonial.isApproved': true,
      isActive: true
    });
    
    res.json({
      success: true,
      count: testimonials.length,
      total,
      data: testimonials,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching testimonials',
      error: error.message
    });
  }
};

// @desc Submit alumni feedback
// @route POST /api/alumni/feedback
// @access Public
exports.submitFeedback = async (req, res) => {
  try {
    const alumni = await Alumni.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully. It will be reviewed before publishing.',
      data: alumni
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting feedback',
      error: error.message
    });
  }
};
