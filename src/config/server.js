'use strict';
// Server configuration and initialization (Express app)
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const logger = require('../utils/logger');

function createServer() {
  const app = express();

  // Security headers
  app.use(helmet());
  // CORS: permissive in dev; tighten in prod
  app.use(cors({ origin: true, credentials: true }));
  // Body parsers
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Simple request logging in non-production environments
  if ((process.env.NODE_ENV || 'development') !== 'production') {
    app.use(morgan('dev', { stream: { write: (msg) => logger.info(msg.trim()) } }));
  }

  // Health check endpoint
  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  return app;
}

module.exports = { createServer };