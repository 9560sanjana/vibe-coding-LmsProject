const Progress = require('../models/Progress');
const Enrollment = require('../models/Enrollment');

const progressController = {
  // Update progress
  updateProgress: async (req, res) => {
    try {
      const { courseId, completionPercentage } = req.body;
      const userId = req.user.id; // From JWT token

      // Validate input
      if (!courseId || completionPercentage === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Course ID and completion percentage are required'
        });
      }

      // Validate completion percentage
      if (completionPercentage < 0 || completionPercentage > 100) {
        return res.status(400).json({
          success: false,
          message: 'Completion percentage must be between 0 and 100'
        });
      }

      // Check if user is enrolled
      const isEnrolled = await Enrollment.isEnrolled(userId, courseId);
      if (!isEnrolled) {
        return res.status(400).json({
          success: false,
          message: 'You must be enrolled in the course to track progress'
        });
      }

      // Update progress
      await Progress.upsert(userId, courseId, completionPercentage);

      res.json({
        success: true,
        message: 'Progress updated successfully'
      });
    } catch (error) {
      console.error('Update progress error:', error);
      res.status(500).json({
        success: false,
        message: 'Error updating progress',
        error: error.message
      });
    }
  },

  // Get user's progress
  getUserProgress: async (req, res) => {
    try {
      const userId = req.user.id; // From JWT token
      const progress = await Progress.findByUser(userId);

      res.json({
        success: true,
        data: progress
      });
    } catch (error) {
      console.error('Get progress error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching progress',
        error: error.message
      });
    }
  },

  // Get progress for a specific course
  getCourseProgress: async (req, res) => {
    try {
      const { courseId } = req.params;
      const userId = req.user.id;

      const progress = await Progress.findByUserAndCourse(userId, courseId);

      if (!progress) {
        return res.json({
          success: true,
          data: {
            completion_percentage: 0,
            message: 'No progress recorded yet'
          }
        });
      }

      res.json({
        success: true,
        data: progress
      });
    } catch (error) {
      console.error('Get course progress error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching progress',
        error: error.message
      });
    }
  },

  // Get all students' progress for a course (Instructor/Admin)
  getAllCourseProgress: async (req, res) => {
    try {
      const { courseId } = req.params;
      const progress = await Progress.findByCourse(courseId);

      res.json({
        success: true,
        data: progress
      });
    } catch (error) {
      console.error('Get all course progress error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching progress',
        error: error.message
      });
    }
  },

  // Get all progress records (Admin only)
  getAllProgress: async (req, res) => {
    try {
      const progress = await Progress.findAll();

      res.json({
        success: true,
        data: progress
      });
    } catch (error) {
      console.error('Get all progress error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching progress',
        error: error.message
      });
    }
  }
};

module.exports = progressController;
