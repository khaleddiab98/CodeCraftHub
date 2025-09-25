'use strict';
// User schema and model definition using Mongoose
const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  name: { type: String, trim: true },
  roles: { type: [String], default: ['user'] },
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false },
  passwordResetToken: { type: String, default: null },
  passwordResetExpires: { type: Date, default: null },
  provider: { type: String, default: 'local' },
  providerId: { type: String, default: null },
  metadata: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true });

module.exports = model('User', UserSchema);