'use strict';
// User-related business logic (controllers)
const UserModel = require('../models/userModel');

// Get current user's profile
async function getProfile(req, res) {
  try {
    const userId = (req.user && req.user.userId) || (req.user && req.user.id);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const user = await UserModel.findById(userId).select('-passwordHash -__v');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user._id, email: user.email, name: user.name, roles: user.roles, metadata: user.metadata });
  } catch (err) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// Update current user's profile (name, metadata)
async function updateProfile(req, res) {
  try {
    const userId = (req.user && req.user.userId) || (req.user && req.user.id);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const updates = {};
    if (typeof req.body.name !== 'undefined') updates.name = req.body.name;
    if (typeof req.body.metadata !== 'undefined') updates.metadata = req.body.metadata;
    const updated = await UserModel.findByIdAndUpdate(userId, updates, { new: true }).select('-passwordHash -__v');
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json({ id: updated._id, email: updated.email, name: updated.name, metadata: updated.metadata });
  } catch (err) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// Admin: list users
async function listUsers(req, res) {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '20', 10);
    const skip = (page - 1) * limit;
    const users = await UserModel.find({}).select('-passwordHash -__v').skip(skip).limit(limit);
    const total = await UserModel.countDocuments();
    res.json({ page, limit, total, data: users });
  } catch (err) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// Admin: get user by id
async function getUserById(req, res) {
  try {
    const id = req.params.id;
    const user = await UserModel.findById(id).select('-passwordHash -__v');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user._id, email: user.email, name: user.name, roles: user.roles, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// Admin: update user by id
async function updateUserById(req, res) {
  try {
    const id = req.params.id;
    const updates = req.body || {};
    const updated = await UserModel.findByIdAndUpdate(id, updates, { new: true }).select('-passwordHash -__v');
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json({ id: updated._id, email: updated.email, name: updated.name, roles: updated.roles, isActive: updated.isActive });
  } catch (err) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// Admin: soft delete user (deactivate)
async function deleteUserById(req, res) {
  try {
    const id = req.params.id;
    const updated = await UserModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).select('-passwordHash -__v');
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deactivated', id: updated._id });
  } catch (err) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

module.exports = {
  getProfile,
  updateProfile,
  listUsers,
  getUserById,
  updateUserById,
  deleteUserById
};