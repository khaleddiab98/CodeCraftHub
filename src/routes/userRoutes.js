'use strict';
// API routes for user management
const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  listUsers,
  getUserById,
  updateUserById,
  deleteUserById
} = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Protected user routes
router.get('/me', authMiddleware.authenticate, getProfile);
router.patch('/me', authMiddleware.authenticate, updateProfile);

// Admin routes
router.get('/', authMiddleware.authenticate, authMiddleware.authorize(['admin']), listUsers);
router.get('/:id', authMiddleware.authenticate, authMiddleware.authorize(['admin']), getUserById);
router.patch('/:id', authMiddleware.authenticate, authMiddleware.authorize(['admin']), updateUserById);
router.delete('/:id', authMiddleware.authenticate, authMiddleware.authorize(['admin']), deleteUserById);

module.exports = router;