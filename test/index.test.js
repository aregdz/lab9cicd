'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { greeting } = require('../src/index');

test('greeting returns the expected string', () => {
  assert.equal(greeting('Арег'), 'Привет, Арег!');
});

test('greeting trims extra spaces', () => {
  assert.equal(greeting('  Арег  '), 'Привет, Арег!');
});

test('greeting rejects empty names', () => {
  assert.throws(() => greeting('  '), TypeError);
});
