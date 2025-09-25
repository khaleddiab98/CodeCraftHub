'use strict';
// Simple logger utility (could be swapped for a more robust logger like pino/winston)
function now() {
  return new Date().toISOString();
}

const logger = {
  info: (...args) => console.log('[INFO]', now(), ...args),
  warn: (...args) => console.warn('[WARN]', now(), ...args),
  error: (...args) => console.error('[ERROR]', now(), ...args),
  debug: (...args) => console.debug('[DEBUG]', now(), ...args)
};

module.exports = logger;