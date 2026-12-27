import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTranslationPrompt, readTranslationResponse } from './translate.js';

test('translation prompt preserves input and target', () => {
  const prompt = buildTranslationPrompt('Hello, Ana! 42', 'es');
  assert.match(prompt, /Spanish/);
  assert.ok(prompt.includes(JSON.stringify('Hello, Ana! 42')));
  assert.match(buildTranslationPrompt('Hola', 'en'), /English/);
});
test('reject empty and oversized input', () => {
  assert.throws(() => buildTranslationPrompt('  '));
  assert.throws(() => buildTranslationPrompt('x'.repeat(5001)));
});
test('parse provider response variants', () => {
  assert.equal(readTranslationResponse('  Hola  '), 'Hola');
  assert.equal(readTranslationResponse({message:{content:[{text:'Hola'}]}}), 'Hola');
  assert.throws(() => readTranslationResponse({message:{content:''}}));
});
