const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(verifyToken);

// POST /api/enrollments/enroll - Enroll in a course (Student)
router.post('/enroll', checkRole('student'), enrollmentController.enroll);

// POST /api/enrollments/unenroll - Unenroll from a course (Student)
router.post('/unenroll', checkRole('student'), enrollmentController.unenroll);

// GET /api/enrollments/my-enrollments - Get user's enrollments
router.get('/my-enrollments', enrollmentController.getUserEnrollments);

// GET /api/enrollments/course/:courseId - Get course enrollments (Instructor/Admin)
router.get('/course/:courseId', checkRole('instructor', 'admin'), enrollmentController.getCourseEnrollments);

// GET /api/enrollments - Get all enrollments (Admin only)
router.get('/', checkRole('admin'), enrollmentController.getAllEnrollments);

module.exports = router;
