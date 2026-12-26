import test from 'node:test';
import assert from 'node:assert/strict';
import { recordStudy } from '../src/utils/progress.js';

const base = { completed: [], learnedWords: [], streak: 0, lastStudyDate: null, minutesGoal: 15, level: 'A1' };

test('starts a streak on the local calendar date', () => {
  const now = new Date(2026, 11, 26, 23, 45);
  const result = recordStudy(base, now);
  assert.equal(result.lastStudyDate, '2026-12-26');
  assert.equal(result.streak, 1);
});

test('does not count the same local day twice', () => {
  const now = new Date(2026, 11, 26, 21, 0);
  const previous = { ...base, streak: 4, lastStudyDate: '2026-12-26' };
  assert.equal(recordStudy(previous, now), previous);
});

test('continues a streak from the previous local day', () => {
  const now = new Date(2026, 11, 26, 8, 0);
  const previous = { ...base, streak: 4, lastStudyDate: '2026-12-25' };
  assert.equal(recordStudy(previous, now).streak, 5);
});
