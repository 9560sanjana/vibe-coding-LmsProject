const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(verifyToken);

// GET /api/users - Get all users (Admin only)
router.get('/', checkRole('admin'), userController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', userController.getUserById);

// POST /api/users - Create user (Admin only)
router.post('/', checkRole('admin'), userController.createUser);

// PUT /api/users/:id - Update user (Admin only)
router.put('/:id', checkRole('admin'), userController.updateUser);

// DELETE /api/users/:id - Delete user (Admin only)
router.delete('/:id', checkRole('admin'), userController.deleteUser);

module.exports = router;
