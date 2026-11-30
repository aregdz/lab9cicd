'use strict';

/** Greeting function exported by the published npm package. */
function greeting(name) {
  if (typeof name !== 'string' || !name.trim()) {
    throw new TypeError('Name must be a non-empty string');
  }
  return `Привет, ${name.trim()}!`;
}

module.exports = { greeting };
