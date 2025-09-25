'use strict';
// Main application file. Wires middleware, routes, logging, and error handling.
const { createServer } = require('./config/server');
const { connectDB } = require('./config/db');
const config = require('./config/env');
const userRoutes = require('./routes/userRoutes');

// Initialize app
const app = createServer();

// Routes
app.use('/api/users', userRoutes);

// Global error handling middleware (defined in utils/errorHandler.js)
const { errorHandler } = require('./utils/errorHandler');
app.use(errorHandler); // should be last

async function start() {
  try {
    await connectDB();
    const port = config.port || 3000;
    app.listen(port, () => {
      // Simple, human-friendly startup log
      console.log(`User Management Service listening on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to start service:', err);
    process.exit(1);
  }
}

start();

module.exports = app;