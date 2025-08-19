const Gallery = require('../models/Gallery');

// @desc Get gallery by department
// @route GET /api/gallery/department/:departmentId
// @access Public
exports.getGalleryByDepartment = async (req, res) => {
  try {
    const { type, limit = 12, page = 1 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    let query = {
      department: req.params.departmentId,
      isActive: true
    };
    
    if (type) {
      query.type = type;
    }
    
    const gallery = await Gallery.find(query)
      .populate('event', 'title startDate')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Gallery.countDocuments(query);
    
    res.json({
      success: true,
      count: gallery.length,
      total,
      data: gallery,
      pagination: {
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching gallery',
      error: error.message
    });
  }
};

// @desc Upload gallery item
// @route POST /api/gallery
// @access Private
exports.uploadGalleryItem = async (req, res) => {
  try {
    const galleryItem = await Gallery.create({
      ...req.body,
      uploadedBy: req.user.id
    });
    
    res.status(201).json({
      success: true,
      message: 'Gallery item uploaded successfully',
      data: galleryItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading gallery item',
      error: error.message
    });
  }
};
