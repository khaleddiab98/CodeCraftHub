'use strict';
// Simple JWT-based authentication & RBAC middleware
const jwt = require('jsonwebtoken');
const config = require('../config/env');

function extractToken(req) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return null;
  const parts = authHeader.split(' ');
  if (parts.length !== 2) return null;
  return parts[1];
}

function authenticate(req, res, next) {
  const token = extractToken(req);
  if (!token) return res.status(401).json({ message: 'Authentication required' });
  try {
    const payload = jwt.verify(token, config.jwtAccessSecret);
    req.user = payload; // attach payload (userId, email, roles)
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired access token' });
  }
}

function hasRole(userRoles = [], required) {
  if (!required || required.length === 0) return true;
  if (!userRoles || userRoles.length === 0) return false;
  return userRoles.some((r) => required.includes(r));
}

function authorize(requiredRoles = []) {
  return (req, res, next) => {
    const user = req.user;
    if (!user) return res.status(401).json({ message: 'Unauthorized' });
    if (!hasRole(user.roles, requiredRoles)) {
      return res.status(403).json({ message: 'Forbidden: insufficient permissions' });
    }
    next();
  };
}

module.exports = {
  authenticate,
  authorize
};