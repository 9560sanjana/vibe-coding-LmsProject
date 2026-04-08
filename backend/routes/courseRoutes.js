const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');

// GET /api/courses - Get all courses (Public or authenticated)
router.get('/', courseController.getAllCourses);

// GET /api/courses/:id - Get course by ID
router.get('/:id', courseController.getCourseById);

// All routes below require authentication
router.use(verifyToken);

// GET /api/courses/instructor/my-courses - Get instructor's courses
router.get('/instructor/my-courses', checkRole('instructor', 'admin'), courseController.getInstructorCourses);

// POST /api/courses - Create course (Instructor/Admin only)
router.post('/', checkRole('instructor', 'admin'), courseController.createCourse);

// PUT /api/courses/:id - Update course (Instructor/Admin only)
router.put('/:id', checkRole('instructor', 'admin'), courseController.updateCourse);

// DELETE /api/courses/:id - Delete course (Instructor/Admin only)
router.delete('/:id', checkRole('instructor', 'admin'), courseController.deleteCourse);

module.exports = router;
