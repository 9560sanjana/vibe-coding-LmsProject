const db = require('../config/database');

const Enrollment = {
  // Create enrollment
  create: async (userId, courseId) => {
    const query = 'INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)';
    const [result] = await db.execute(query, [userId, courseId]);
    return result;
  },

  // Check if user is enrolled
  isEnrolled: async (userId, courseId) => {
    const query = 'SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?';
    const [rows] = await db.execute(query, [userId, courseId]);
    return rows.length > 0;
  },

  // Get all enrollments for a user
  findByUser: async (userId) => {
    const query = `
      SELECT e.*, c.title, c.description, c.category, u.name as instructor_name
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE e.user_id = ?
      ORDER BY e.enrolled_at DESC
    `;
    const [rows] = await db.execute(query, [userId]);
    return rows;
  },

  // Get all students enrolled in a course
  findByCourse: async (courseId) => {
    const query = `
      SELECT e.*, u.name, u.email
      FROM enrollments e
      JOIN users u ON e.user_id = u.id
      WHERE e.course_id = ?
      ORDER BY e.enrolled_at DESC
    `;
    const [rows] = await db.execute(query, [courseId]);
    return rows;
  },

  // Get all enrollments
  findAll: async () => {
    const query = `
      SELECT e.*, u.name as student_name, u.email, c.title as course_title
      FROM enrollments e
      JOIN users u ON e.user_id = u.id
      JOIN courses c ON e.course_id = c.id
      ORDER BY e.enrolled_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
  },

  // Delete enrollment (unenroll)
  delete: async (userId, courseId) => {
    const query = 'DELETE FROM enrollments WHERE user_id = ? AND course_id = ?';
    const [result] = await db.execute(query, [userId, courseId]);
    return result;
  }
};

module.exports = Enrollment;
