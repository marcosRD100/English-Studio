import test from 'node:test';
import assert from 'node:assert/strict';
import { lookupTranslation } from '../src/utils/translate.js';

test('translates known English words after trimming and lowercasing', () => {
  assert.deepEqual(lookupTranslation('  HELLO  '), {
    status: 'found',
    text: 'hola',
    source: 'diccionario básico integrado'
  });
});

test('supports reverse Spanish-to-English lookup', () => {
  const result = lookupTranslation('gracias');
  assert.equal(result.status, 'found');
  assert.ok(['thanks', 'thank you'].includes(result.text));
});

test('returns a clear empty state for blank input', () => {
  assert.deepEqual(lookupTranslation('   '), { status: 'empty', text: '' });
});

test('does not pretend unknown phrases were translated', () => {
  const result = lookupTranslation('I need a complete sentence translated');
  assert.equal(result.status, 'missing');
  assert.match(result.text, /diccionario sin conexión/i);
});
