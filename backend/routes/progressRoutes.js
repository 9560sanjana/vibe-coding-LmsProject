const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(verifyToken);

// POST /api/progress - Update progress (Student)
router.post('/', checkRole('student'), progressController.updateProgress);

// GET /api/progress/my-progress - Get user's progress
router.get('/my-progress', progressController.getUserProgress);

// GET /api/progress/course/:courseId - Get progress for a specific course
router.get('/course/:courseId', progressController.getCourseProgress);

// GET /api/progress/course/:courseId/all - Get all students' progress for a course (Instructor/Admin)
router.get('/course/:courseId/all', checkRole('instructor', 'admin'), progressController.getAllCourseProgress);

// GET /api/progress - Get all progress records (Admin only)
router.get('/', checkRole('admin'), progressController.getAllProgress);

module.exports = router;
