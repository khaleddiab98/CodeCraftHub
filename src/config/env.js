'use strict';
// Environment configuration loader for the User Management Service (JS/Express + MongoDB)
// Loads environment variables, validates them, and exposes a typed config object.

// Lightweight, in-repo validation to avoid external deps in this minimal skeleton.
function validateEnv(value) {
  const missing = [];
  if (!value.MONGO_URI) missing.push('MONGO_URI');
  if (!value.JWT_ACCESS_SECRET) missing.push('JWT_ACCESS_SECRET');
  if (!value.JWT_REFRESH_SECRET) missing.push('JWT_REFRESH_SECRET');
  if (missing.length) throw new Error(`Environment validation error: missing ${missing.join(', ')}`);
  return value;
}

const raw = {
  MONGO_URI: process.env.MONGO_URI,
  APP_PORT: process.env.APP_PORT,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  NODE_ENV: process.env.NODE_ENV || 'development',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};

const validated = validateEnv(raw);

module.exports = {
  mongoUri: validated.MONGO_URI,
  port: validated.APP_PORT ? Number(validated.APP_PORT) : 3000,
  jwtAccessSecret: validated.JWT_ACCESS_SECRET,
  jwtRefreshSecret: validated.JWT_REFRESH_SECRET,
  jwtAccessExpiresIn: validated.JWT_ACCESS_EXPIRES_IN,
  jwtRefreshExpiresIn: validated.JWT_REFRESH_EXPIRES_IN,
  nodeEnv: validated.NODE_ENV,
  logLevel: validated.LOG_LEVEL
};