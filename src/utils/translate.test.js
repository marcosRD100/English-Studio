import test from 'node:test';
import assert from 'node:assert/strict';
import { lookupTranslation } from './translate.js';

test('dictionary works both ways', () => {
  assert.equal(lookupTranslation('Hello!').text, 'hola');
  assert.equal(lookupTranslation('¿Agua?').text, 'water');
});
test('phrasebook supports punctuation and curly apostrophes', () => {
  assert.equal(lookupTranslation('What’s up?').status, 'found');
  assert.equal(lookupTranslation('¿Qué tal?').status, 'found');
});
test('unknown and empty input are not invented translations', () => {
  assert.equal(lookupTranslation('   ').status, 'empty');
  assert.equal(lookupTranslation('unlisted phrase xyz').status, 'missing');
});
