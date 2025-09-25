'use strict';
// Centralized error handling middleware and simple error classes
class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Not Found') {
    super(message, 404);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401);
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403);
  }
}

function errorHandler(err, req, res, next) {
  if (err && err.isOperational) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  // Unknown error: avoid leaking internal details in production
  res.status(500).json({ error: 'Internal Server Error' });
}

module.exports = {
  AppError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  errorHandler
};