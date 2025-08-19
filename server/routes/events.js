const express = require('express');
const router = express.Router();
const {
  getEventsByDepartment,
  createEvent,
  updateEvent
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

router.route('/department/:departmentId')
  .get(getEventsByDepartment);

router.route('/')
  .post(protect, authorize('admin', 'department_admin', 'editor'), createEvent);

router.route('/:id')
  .put(protect, authorize('admin', 'department_admin', 'editor'), updateEvent);

module.exports = router;