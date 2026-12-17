// Tests - Node oda built-in test runner (extra install theva illa)
const test = require('node:test');
const assert = require('node:assert');
const { add, greet } = require('../app');

test('add 2 + 3 = 5', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('greet message correct ah irukkanum', () => {
  assert.strictEqual(greet('Ravi'), 'Vanakkam, Ravi!');
});
