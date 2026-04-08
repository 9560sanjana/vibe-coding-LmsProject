const Course = require('../models/Course');

const courseController = {
  // Get all courses
  getAllCourses: async (req, res) => {
    try {
      const courses = await Course.findAll();
      res.json({
        success: true,
        data: courses
      });
    } catch (error) {
      console.error('Get courses error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching courses',
        error: error.message
      });
    }
  },

  // Get course by ID
  getCourseById: async (req, res) => {
    try {
      const { id } = req.params;
      const course = await Course.findById(id);

      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }

      res.json({
        success: true,
        data: course
      });
    } catch (error) {
      console.error('Get course error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching course',
        error: error.message
      });
    }
  },

  // Get courses by instructor
  getInstructorCourses: async (req, res) => {
    try {
      const instructorId = req.user.id; // From JWT token
      const courses = await Course.findByInstructor(instructorId);

      res.json({
        success: true,
        data: courses
      });
    } catch (error) {
      console.error('Get instructor courses error:', error);
      res.status(500).json({
        success: false,
        message: 'Error fetching courses',
        error: error.message
      });
    }
  },

  // Create course
  createCourse: async (req, res) => {
    try {
      const { title, description, category, duration } = req.body;
      const instructor_id = req.user.id; // From JWT token

      // Validate input
      if (!title || !description || !category) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required fields'
        });
      }

      // Create course
      const result = await Course.create({
        title,
        description,
        category,
        duration: duration || 0,
        instructor_id
      });

      res.status(201).json({
        success: true,
        message: 'Course created successfully',
        courseId: result.insertId
      });
    } catch (error) {
      console.error('Create course error:', error);
      res.status(500).json({
        success: false,
        message: 'Error creating course',
        error: error.message
      });
    }
  },

  // Update course
  updateCourse: async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, category, duration } = req.body;

      // Check if course exists
      const course = await Course.findById(id);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }

      // Check if user is the instructor or admin
      if (req.user.role !== 'admin' && course.instructor_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'You do not have permission to update this course'
        });
      }

      // Update course
      await Course.update(id, { title, description, category, duration });

      res.json({
        success: true,
        message: 'Course updated successfully'
      });
    } catch (error) {
      console.error('Update course error:', error);
      res.status(500).json({
        success: false,
        message: 'Error updating course',
        error: error.message
      });
    }
  },

  // Delete course
  deleteCourse: async (req, res) => {
    try {
      const { id } = req.params;

      // Check if course exists
      const course = await Course.findById(id);
      if (!course) {
        return res.status(404).json({
          success: false,
          message: 'Course not found'
        });
      }

      // Check if user is the instructor or admin
      if (req.user.role !== 'admin' && course.instructor_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'You do not have permission to delete this course'
        });
      }

      // Delete course
      await Course.delete(id);

      res.json({
        success: true,
        message: 'Course deleted successfully'
      });
    } catch (error) {
      console.error('Delete course error:', error);
      res.status(500).json({
        success: false,
        message: 'Error deleting course',
        error: error.message
      });
    }
  }
};

module.exports = courseController;
