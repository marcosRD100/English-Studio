import test from 'node:test';
import assert from 'node:assert/strict';
import { clearTutorHistory, loadTutorHistory, saveTutorHistory } from '../src/utils/tutorHistory.js';

function storageMock() {
  const data = new Map();
  globalThis.localStorage = {
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: key => data.delete(key)
  };
}

test('stores only valid messages and keeps the latest 40', () => {
  storageMock();
  const messages = Array.from({ length: 45 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: String(i) }));
  assert.equal(saveTutorHistory(messages), true);
  const loaded = loadTutorHistory();
  assert.equal(loaded.length, 40);
  assert.equal(loaded[0].content, '5');
  assert.equal(loaded.at(-1).content, '44');
});

test('ignores malformed stored data and clears history', () => {
  storageMock();
  globalThis.localStorage.setItem('english-studio-tutor-history-v1', '{broken');
  assert.deepEqual(loadTutorHistory(), []);
  saveTutorHistory([{ role: 'user', content: 'hello' }]);
  assert.equal(clearTutorHistory(), true);
  assert.deepEqual(loadTutorHistory(), []);
});
