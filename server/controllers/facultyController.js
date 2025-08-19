const Faculty = require('../models/Faculty');

// @desc Get faculty by department
// @route GET /api/faculty/department/:departmentId
// @access Public
exports.getFacultyByDepartment = async (req, res) => {
  try {
    const faculty = await Faculty.find({ 
      department: req.params.departmentId, 
      isActive: true 
    })
    .populate('department', 'name')
    .sort({ designation: 1, name: 1 });
    
    res.json({
      success: true,
      count: faculty.length,
      data: faculty
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty',
      error: error.message
    });
  }
};

// @desc Create faculty member
// @route POST /api/faculty
// @access Private
exports.createFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Faculty member created successfully',
      data: faculty
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Faculty with this employee ID already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating faculty member',
      error: error.message
    });
  }
};

// @desc Update faculty member
// @route PUT /api/faculty/:id
// @access Private
exports.updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty member not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Faculty member updated successfully',
      data: faculty
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating faculty member',
      error: error.message
    });
  }
};
