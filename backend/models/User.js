const db = require('../config/database');

const User = {
  // Create new user
  create: async (userData) => {
    const { name, email, password, role } = userData;
    const query = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
    const [result] = await db.execute(query, [name, email, password, role]);
    return result;
  },

  // Find user by email
  findByEmail: async (email) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.execute(query, [email]);
    return rows[0];
  },

  // Find user by ID
  findById: async (id) => {
    const query = 'SELECT id, name, email, role, created_at FROM users WHERE id = ?';
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  },

  // Get all users
  findAll: async () => {
    const query = 'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC';
    const [rows] = await db.execute(query);
    return rows;
  },

  // Update user
  update: async (id, userData) => {
    const { name, email, role } = userData;
    const query = 'UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?';
    const [result] = await db.execute(query, [name, email, role, id]);
    return result;
  },

  // Delete user
  delete: async (id) => {
    const query = 'DELETE FROM users WHERE id = ?';
    const [result] = await db.execute(query, [id]);
    return result;
  },

  // Update password
  updatePassword: async (id, hashedPassword) => {
    const query = 'UPDATE users SET password = ? WHERE id = ?';
    const [result] = await db.execute(query, [hashedPassword, id]);
    return result;
  }
};

module.exports = User;
