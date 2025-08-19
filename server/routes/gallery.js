const express = require('express');
const router = express.Router();
const {
  getGalleryByDepartment,
  uploadGalleryItem
} = require('../controllers/galleryController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/department/:departmentId')
  .get(getGalleryByDepartment);

router.route('/')
  .post(protect, authorize('admin', 'department_admin', 'editor'), upload.array('files', 10), uploadGalleryItem);

module.exports = router;