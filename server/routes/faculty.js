const express = require('express');
const router = express.Router();
const {
  getFacultyByDepartment,
  createFaculty,
  updateFaculty
} = require('../controllers/facultyController');
const { protect, authorize } = require('../middleware/auth');

router.route('/department/:departmentId')
  .get(getFacultyByDepartment);

router.route('/')
  .post(protect, authorize('admin', 'department_admin'), createFaculty);

router.route('/:id')
  .put(protect, authorize('admin', 'department_admin'), updateFaculty);

module.exports = router;