const express = require('express');
const router = express.Router();
const {
  getAllDepartments,
  getDepartmentBySlug,
  createDepartment,
  updateDepartment,
  deleteDepartment
} = require('../controllers/departmentController');
const { protect, authorize } = require('../middleware/auth');

// Get all departments and create new department
router.route('/')
  .get(getAllDepartments)
  .post(protect, authorize('admin'), createDepartment);

// IMPORTANT: Specific routes must come BEFORE parameter routes
// Management routes (admin operations) - use /manage prefix
router.route('/manage/:id')
  .put(protect, authorize('admin', 'department_admin'), updateDepartment)
  .delete(protect, authorize('admin'), deleteDepartment);

// Public route - Get department by slug (this MUST come after specific routes)
router.route('/:slug')
  .get(getDepartmentBySlug);

module.exports = router;