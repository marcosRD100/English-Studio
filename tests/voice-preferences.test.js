import test from 'node:test';
import assert from 'node:assert/strict';
import { rankVoices } from '../src/utils/voice-preferences.js';
test('rank exact locale before other English voices', () => {
  const a={name:'British',lang:'en-GB',localService:true}, b={name:'US',lang:'en-US'};
  assert.deepEqual(rankVoices([a,b],'en-US'),[b,a]);
});
test('exclude unrelated languages and prefer local voices', () => {
  const a={lang:'en-US'}, b={lang:'en-US',localService:true}, c={lang:'es-DO'};
  assert.deepEqual(rankVoices([a,c,b],'en-US'),[b,a]);
});
