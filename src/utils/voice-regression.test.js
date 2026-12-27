import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseVoice, getEnglishVoices, findAlternativeVoice, classifyVoiceGender, splitSpeech } from './voice.js';

const voices = [
  { name: 'Jenny', lang: 'en-US' },
  { name: 'Daniel', lang: 'en-GB' },
  { name: 'Spanish', lang: 'es-DO' }
];
test('voice selection respects the requested language', () => {
  assert.equal(chooseVoice('es-DO', { voiceName: 'Jenny' }, voices)?.name, 'Spanish');
  assert.equal(chooseVoice('en-GB', {}, voices)?.name, 'Daniel');
  assert.equal(getEnglishVoices(voices).length, 2);
});
test('alternative voice does not repeat the only available voice', () => {
  assert.equal(findAlternativeVoice(voices, 'Jenny', 'en-US', 'female'), null);
  assert.equal(findAlternativeVoice(voices, 'Jenny', 'en-US', 'male')?.name, 'Daniel');
  assert.equal(classifyVoiceGender({ name: 'Unknown' }), 'unknown');
});
test('long speech is split into bounded nonempty chunks', () => {
  const chunks = splitSpeech('Hello world. '.repeat(50), 80);
  assert.ok(chunks.length > 1);
  assert.ok(chunks.every(chunk => chunk.length > 0 && chunk.length <= 80));
  assert.deepEqual(splitSpeech(''), []);
});
