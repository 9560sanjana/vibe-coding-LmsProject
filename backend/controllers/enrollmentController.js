const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

const enrollmentController = {
  // Enroll in a course
  enroll: async (req, res) => {
    try {
      const { courseId } = req.body;
      const userId = req.user.id; // From JWT token

      // Validate input
      if (!courseId) {
        return res.status(400).json({
          success: false,
          message: 'Course ID is required'
        });
      }

      // Check if course exists
      const course = await Course.findById(courseId);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }

      // Check if already enrolled
      const isEnrolled = await Enrollment.isEnrolled(userId, courseId);
      if (isEnrolled) {
        return res.status(400).json({
          success: false,
          message: 'You are already enrolled in this course'
        });
      }

      // Enroll user
      await Enrollment.create(userId, courseId);

      res.status(201).json({
        success: true,
        message: 'Successfully enrolled in the course'
      });
    } catch (error) {
      console.error('Enroll error:', error);
      res.status(500).json({
        success: false,
        message: 'Error enrolling in course',
        error: error.message
      });
    }
  },

  // Unenroll from a course
  unenroll: async (req, res) => {
    try {
      const { courseId } = req.body;
      const userId = req.user.id; // From JWT token

      // Check if enrolled
      const isEnrolled = await Enrollment.isEnrolled(userId, courseId);
      if (!isEnrolled) {
        return res.status(400).json({
          success: false,
          message: 'You are not enrolled in this course'
        });
      }

      // Unenroll user
      await Enrollment.delete(userId, courseId);

      res.json({
        success: true,
        message: 'Successfully unenrolled from the course'
      });
    } catch (error) {
      console.error('Unenroll error:', error);
      res.status(500).json({
        success: false,
        message: 'Error unenrolling from course',
        error: error.message
      });
    }
  },

  // Get user's enrollments
  getUserEnrollments: async (req, res) => {
    try {
      const userId = req.user.id; // From JWT token
      const enrollments = await Enrollment.findByUser(userId);

      res.json({
        success: true,
        data: enrollments
      });
    } catch (error) {
      console.error('Get enrollments error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching enrollments',
        error: error.message
      });
    }
  },

  // Get students in a course (Instructor/Admin only)
  getCourseEnrollments: async (req, res) => {
    try {
      const { courseId } = req.params;
      const enrollments = await Enrollment.findByCourse(courseId);

      res.json({
        success: true,
        data: enrollments
      });
    } catch (error) {
      console.error('Get course enrollments error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching enrollments',
        error: error.message
      });
    }
  },

  // Get all enrollments (Admin only)
  getAllEnrollments: async (req, res) => {
    try {
      const enrollments = await Enrollment.findAll();

      res.json({
        success: true,
        data: enrollments
      });
    } catch (error) {
      console.error('Get all enrollments error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching enrollments',
        error: error.message
      });
    }
  }
};

module.exports = enrollmentController;
