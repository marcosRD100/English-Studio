import test from 'node:test';
import assert from 'node:assert/strict';
import { gamingEnglish } from '../src/data/gamingEnglish.js';

test('Gaming English contains useful, complete phrases for speaking practice', () => {
  assert.ok(gamingEnglish.length >= 12);
  for (const item of gamingEnglish) {
    assert.equal(typeof item.phrase, 'string');
    assert.ok(item.phrase.trim().length > 0);
    assert.equal(typeof item.meaning, 'string');
    assert.ok(item.meaning.trim().length > 0);
    assert.match(item.level, /^(A1|A2|B1|B2|C1|C2)$/);
  }
});

test('Gaming English phrases are unique', () => {
  const phrases = gamingEnglish.map(item => item.phrase.toLowerCase());
  assert.equal(new Set(phrases).size, phrases.length);
});
