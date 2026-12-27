import test from 'node:test';
import assert from 'node:assert/strict';
import { detectRequestedAccent, interpretVoiceCommand } from './voice.js';

const voices = [{ name: 'David', lang: 'en-US' }, { name: 'Jenny', lang: 'en-US' }];
const settings = { accent: 'en-US', voiceName: 'David', rate: 0.92 };

test('country mentions do not change the accent', () => {
  assert.equal(detectRequestedAccent('Translate: I live in Canada'), null);
  assert.equal(detectRequestedAccent('I visited India'), null);
  assert.equal(detectRequestedAccent('Please speak with a British accent'), 'en-GB');
});

test('translation requests do not change voice settings', () => {
  assert.equal(interpretVoiceCommand('Translate: the woman has a voice', voices, settings), null);
  assert.equal(interpretVoiceCommand('What does female voice mean?', voices, settings), null);
});

test('explicit voice commands still work', () => {
  const command = interpretVoiceCommand('Change to a female voice', voices, settings);
  assert.equal(command.settings.voiceName, 'Jenny');
  assert.equal(interpretVoiceCommand('Speak slower', voices, settings).settings.rate, 0.8);
});
