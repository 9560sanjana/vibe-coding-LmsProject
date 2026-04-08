const db = require('../config/database');

const Progress = {
  // Create or update progress
  upsert: async (userId, courseId, completionPercentage) => {
    const checkQuery = 'SELECT * FROM progress WHERE user_id = ? AND course_id = ?';
    const [existing] = await db.execute(checkQuery, [userId, courseId]);

    if (existing.length > 0) {
      // Update existing progress
      const updateQuery = 'UPDATE progress SET completion_percentage = ?, updated_at = NOW() WHERE user_id = ? AND course_id = ?';
      const [result] = await db.execute(updateQuery, [completionPercentage, userId, courseId]);
      return result;
    } else {
      // Insert new progress
      const insertQuery = 'INSERT INTO progress (user_id, course_id, completion_percentage) VALUES (?, ?, ?)';
      const [result] = await db.execute(insertQuery, [userId, courseId, completionPercentage]);
      return result;
    }
  },

  // Get progress for a specific user and course
  findByUserAndCourse: async (userId, courseId) => {
    const query = 'SELECT * FROM progress WHERE user_id = ? AND course_id = ?';
    const [rows] = await db.execute(query, [userId, courseId]);
    return rows[0];
  },

  // Get all progress for a user
  findByUser: async (userId) => {
    const query = `
      SELECT p.*, c.title as course_title, c.description, u.name as instructor_name
      FROM progress p
      JOIN courses c ON p.course_id = c.id
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE p.user_id = ?
      ORDER BY p.updated_at DESC
    `;
    const [rows] = await db.execute(query, [userId]);
    return rows;
  },

  // Get all progress for a course
  findByCourse: async (courseId) => {
    const query = `
      SELECT p.*, u.name as student_name, u.email
      FROM progress p
      JOIN users u ON p.user_id = u.id
      WHERE p.course_id = ?
      ORDER BY p.completion_percentage DESC
    `;
    const [rows] = await db.execute(query, [courseId]);
    return rows;
  },

  // Get all progress
  findAll: async () => {
    const query = `
      SELECT p.*, u.name as student_name, c.title as course_title
      FROM progress p
      JOIN users u ON p.user_id = u.id
      JOIN courses c ON p.course_id = c.id
      ORDER BY p.updated_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
  }
};

module.exports = Progress;
