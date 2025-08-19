const Department = require('../models/Department');
const Faculty = require('../models/Faculty');
const Event = require('../models/Event');
const Gallery = require('../models/Gallery');
const Alumni = require('../models/Alumni');

// @desc Get all departments
// @route GET /api/departments
// @access Public
exports.getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true })
      .select('name slug description image established head')
      .sort({ name: 1 });
    
    res.json({
      success: true,
      count: departments.length,
      data: departments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching departments',
      error: error.message
    });
  }
};

// @desc Get department by slug
// @route GET /api/departments/:slug
// @access Public
exports.getDepartmentBySlug = async (req, res) => {
  try {
    const department = await Department.findOne({ 
      slug: req.params.slug, 
      isActive: true 
    });
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    // Get faculty for this department
    const faculty = await Faculty.find({ 
      department: department._id, 
      isActive: true 
    }).select('-department');

    // Get recent events
    const events = await Event.find({ 
      department: department._id, 
      isActive: true 
    })
    .sort({ startDate: -1 })
    .limit(5);

    // Get gallery items
    const gallery = await Gallery.find({ 
      department: department._id, 
      isActive: true 
    })
    .sort({ createdAt: -1 })
    .limit(10);

    // Get alumni testimonials
    const alumni = await Alumni.find({ 
      department: department._id,
      'testimonial.isApproved': true,
      isActive: true 
    })
    .select('name currentDesignation currentCompany testimonial image')
    .sort({ 'testimonial.submittedAt': -1 })
    .limit(5);

    const departmentData = {
      ...department.toObject(),
      faculty,
      events,
      gallery,
      alumni
    };

    res.json({
      success: true,
      data: departmentData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching department',
      error: error.message
    });
  }
};

// @desc Create department (Admin only)
// @route POST /api/departments
// @access Private
exports.createDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Department created successfully',
      data: department
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Department with this name already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating department',
      error: error.message
    });
  }
};

// @desc Update department
// @route PUT /api/departments/:id
// @access Private
exports.updateDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Department updated successfully',
      data: department
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating department',
      error: error.message
    });
  }
};

// @desc Delete department
// @route DELETE /api/departments/:id
// @access Private
exports.deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Department deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting department',
      error: error.message
    });
  }
};
