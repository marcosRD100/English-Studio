import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('PWA manifest is valid and includes install metadata', async () => {
  const raw = await readFile(new URL('../public/manifest.webmanifest', import.meta.url), 'utf8');
  const manifest = JSON.parse(raw);
  assert.equal(manifest.name, 'English Studio');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, '/');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
});

test('HTML links the manifest and app icon', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /rel="manifest" href="\/manifest\.webmanifest"/);
  assert.match(html, /rel="icon"[^>]+href="\/icon\.svg"/);
});

test('production entry registers the service worker and shell handles lifecycle events', async () => {
  const entry = await readFile(new URL('../src/main.jsx', import.meta.url), 'utf8');
  const worker = await readFile(new URL('../public/sw.js', import.meta.url), 'utf8');
  assert.match(entry, /serviceWorker\.register\('\/sw\.js'\)/);
  for (const event of ['install', 'activate', 'fetch']) {
    assert.ok(worker.includes(`addEventListener('${event}'`), `service worker should handle ${event}`);
  }
  assert.match(worker, /skipWaiting/);
  assert.match(worker, /clients\.claim/);
});
