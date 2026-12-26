import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyVoiceGender, findAlternativeVoice, interpretVoiceCommand } from '../src/utils/voice.js';

const voices = [
  { name: 'Microsoft Jenny Online (Natural)', lang: 'en-US' },
  { name: 'Microsoft Aria Online (Natural)', lang: 'en-US' },
  { name: 'Microsoft Guy Online (Natural)', lang: 'en-US' },
  { name: 'Google UK English Female', lang: 'en-GB' }
];

test('classifies common named system voices conservatively', () => {
  assert.equal(classifyVoiceGender(voices[0]), 'female');
  assert.equal(classifyVoiceGender(voices[2]), 'male');
  assert.equal(classifyVoiceGender({ name: 'Unlabelled Voice', lang: 'en-US' }), 'unknown');
});

test('finds another voice of the requested gender and language', () => {
  assert.equal(findAlternativeVoice(voices, voices[0].name, 'en-US', 'female').name, voices[1].name);
  assert.equal(findAlternativeVoice(voices, voices[0].name, 'en-US', 'male').name, voices[2].name);
  assert.equal(findAlternativeVoice(voices, voices[0].name, 'en-US', 'female').lang, 'en-US');
});

test('voice commands switch gender, find same-gender alternatives and slow speech', () => {
  const current = { accent: 'en-US', rate: 0.92, voiceName: voices[0].name };
  const feminine = interpretVoiceCommand('cambia a voz femenina', voices, { ...current, voiceName: voices[2].name });
  assert.equal(feminine.settings.voiceName, voices[0].name);
  assert.equal(feminine.settings.voiceGender, 'female');
  const better = interpretVoiceCommand('¿No tienes una mejor voz?', voices, current);
  assert.equal(better.settings.voiceName, voices[1].name);\n  const previous = interpretVoiceCommand('vuelve a tu voz anterior', voices, { ...current, voiceName: voices[1].name, previousVoiceName: voices[0].name });\n  assert.equal(previous.settings.voiceName, voices[0].name);
  const slower = interpretVoiceCommand('habla más despacio', voices, current);
  assert.ok(slower.settings.rate < current.rate);
  assert.equal(interpretVoiceCommand('What does hello mean?', voices, current), null);
});
