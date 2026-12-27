import test from 'node:test';
import assert from 'node:assert/strict';
import { ensurePuter } from '../src/utils/puterLoader.js';

test('tutor loader shares requests and retries after a network error', async () => {
  const scripts = [];
  globalThis.window = {};
  globalThis.document = {
    createElement: () => ({ dataset: {}, remove() { this.removed = true; } }),
    head: { appendChild(script) { scripts.push(script); } }
  };
  try {
    const first = ensurePuter();
    assert.equal(ensurePuter(), first);
    assert.equal(scripts.length, 1);
    scripts[0].onerror();
    await assert.rejects(first, /No se pudo cargar/);
    assert.equal(scripts[0].removed, true);
    const retry = ensurePuter();
    assert.equal(scripts.length, 2);
    window.puter = { ai: { chat() {} } };
    scripts[1].onload();
    await retry;
    await ensurePuter();
    assert.equal(scripts.length, 2);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});
