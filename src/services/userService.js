'use strict';
// Service layer for user-related operations
const bcrypt = require('bcryptjs');
const UserModel = require('../models/userModel');

async function hashPassword(plain) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
}

async function findUserById(id) {
  return UserModel.findById(id).select('-passwordHash -__v');
}

async function updateUser(id, updates) {
  return UserModel.findByIdAndUpdate(id, updates, { new: true }).select('-passwordHash -__v');
}

module.exports = {
  hashPassword,
  findUserById,
  updateUser
};