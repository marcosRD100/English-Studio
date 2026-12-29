import test from 'node:test';
import assert from 'node:assert/strict';
import { rankVoices } from '../src/utils/voice-preferences.js';
import { chooseVoice } from '../src/utils/voice.js';

const basic = { name: 'Google English', lang: 'en-US', default: true, localService: true };
const natural = { name: 'Neural English', lang: 'en-US' };
const other = { name: 'Spanish Natural', lang: 'es-ES' };

test('natural label outranks a basic default in the same locale', () => {
  assert.equal(rankVoices([basic, natural, other], 'en-US')[0], natural);
  assert.equal(chooseVoice('en-US', {}, [basic, natural, other]), natural);
});
test('explicit voice choice is respected', () => {
  assert.equal(chooseVoice('en-US', { voiceName: basic.name }, [basic, natural]), basic);
});
test('locale and language boundaries are respected', () => {
  const british = { name: 'British Neural', lang: 'en-GB' };
  assert.equal(chooseVoice('en-US', {}, [british, basic, other]), basic);
  assert.equal(chooseVoice('fr-FR', {}, [basic, other]), null);
  assert.deepEqual(rankVoices([other], 'en-US'), []);
});
