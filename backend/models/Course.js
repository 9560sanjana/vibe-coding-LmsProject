const db = require('../config/database');

const Course = {
  // Create new course
  create: async (courseData) => {
    const { title, description, category, duration, instructor_id } = courseData;
    const query = 'INSERT INTO courses (title, description, category, duration, instructor_id) VALUES (?, ?, ?, ?, ?)';
    const [result] = await db.execute(query, [title, description, category, duration, instructor_id]);
    return result;
  },

  // Get all courses
  findAll: async () => {
    const query = `
      SELECT c.*, u.name as instructor_name 
      FROM courses c 
      LEFT JOIN users u ON c.instructor_id = u.id 
      ORDER BY c.created_at DESC
    `;
    const [rows] = await db.execute(query);
    return rows;
  },

  // Find course by ID
  findById: async (id) => {
    const query = `
      SELECT c.*, u.name as instructor_name 
      FROM courses c 
      LEFT JOIN users u ON c.instructor_id = u.id 
      WHERE c.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  },

  // Get courses by instructor
  findByInstructor: async (instructorId) => {
    const query = `
      SELECT c.*, u.name as instructor_name 
      FROM courses c 
      LEFT JOIN users u ON c.instructor_id = u.id 
      WHERE c.instructor_id = ? 
      ORDER BY c.created_at DESC
    `;
    const [rows] = await db.execute(query, [instructorId]);
    return rows;
  },

  // Update course
  update: async (id, courseData) => {
    const { title, description, category, duration } = courseData;
    const query = 'UPDATE courses SET title = ?, description = ?, category = ?, duration = ? WHERE id = ?';
    const [result] = await db.execute(query, [title, description, category, duration, id]);
    return result;
  },

  // Delete course
  delete: async (id) => {
    const query = 'DELETE FROM courses WHERE id = ?';
    const [result] = await db.execute(query, [id]);
    return result;
  }
};

module.exports = Course;
