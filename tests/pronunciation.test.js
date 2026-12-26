import test from 'node:test';
import assert from 'node:assert/strict';
import { comparePronunciation } from '../src/utils/pronunciation.js';

test('matches words without case or punctuation differences', () => {
  const result = comparePronunciation("I'm ready to play!", `I'm ready to play`);
  assert.equal(result.total, 4);
  assert.equal(result.correct, 4);
  assert.equal(result.percent, 100);
});

test('reports missing words without claiming phonetic accuracy', () => {
  const result = comparePronunciation('I want to learn English', 'I want learn');
  assert.equal(result.correct, 3);
  assert.equal(result.total, 5);
  assert.equal(result.percent, 60);
});

test('handles empty target safely', () => {
  assert.deepEqual(comparePronunciation('', 'hello'), { words: [], correct: 0, total: 0, percent: 0, extraWords: 1 });
});
