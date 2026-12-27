import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyVoiceGender, findAlternativeVoice, getEnglishVoices, getVoiceInventory, groupEnglishVoices, interpretVoiceCommand,
  splitSpeech, detectRequestedAccent, detectAccentFromText
} from '../src/utils/voice.js';

const voices = [
  { name: 'Microsoft Jenny Online (Natural)', lang: 'en-US' },
  { name: 'Microsoft Aria Online (Natural)', lang: 'en-US' },
  { name: 'Microsoft Guy Online (Natural)', lang: 'en-US' },
  { name: 'Google UK English Female', lang: 'en-GB' },
  { name: 'Unknown voice', lang: 'en-US' }
];

test('classifies known voice labels and keeps uncertain voices unknown', () => {
  assert.equal(classifyVoiceGender(voices[0]), 'female');
  assert.equal(classifyVoiceGender(voices[2]), 'male');
  assert.equal(classifyVoiceGender(voices[4]), 'unknown');
  assert.equal(classifyVoiceGender(null), 'unknown');
});

test('selects another voice with the requested language and best-effort gender', () => {
  assert.equal(findAlternativeVoice(voices, voices[0].name, 'en-US', 'female').name, voices[1].name);
  assert.equal(findAlternativeVoice(voices, voices[0].name, 'en-US', 'male').name, voices[2].name);
  assert.equal(findAlternativeVoice(voices, voices[0].name, 'en-US', 'female').lang, 'en-US');
  assert.equal(findAlternativeVoice([voices[0]], voices[0].name, 'en-US', 'female'), null);
  assert.equal(findAlternativeVoice([], '', 'en-US'), null);
});

test('lists every installed English voice as part of the selectable voice pack', () => {
  assert.deepEqual(getEnglishVoices(voices).map(voice => voice.name), voices.map(voice => voice.name));
  assert.equal(getEnglishVoices([{ name: 'Spanish', lang: 'es-ES' }, ...voices]).length, 5);
});

test('counts installed voices without pretending unknown genders are known', () => {
  assert.deepEqual(getVoiceInventory(voices, 'en-US'), {
    total: 5, englishTotal: 5, matchingLanguage: 4, sameLanguageFallback: 1, female: 3, male: 1, unknown: 1
  });
});

test('handles female, male, alternative and previous-voice commands', () => {
  const current = { accent: 'en-US', rate: 0.92, voiceName: voices[0].name };
  const female = interpretVoiceCommand('cambia a voz femenina', voices, { ...current, voiceName: voices[2].name });
  assert.equal(female.settings.voiceName, voices[0].name);
  assert.equal(female.settings.voiceGender, 'female');
  const male = interpretVoiceCommand('switch to a male voice', voices, current);
  assert.equal(male.settings.voiceName, voices[2].name);
  const better = interpretVoiceCommand('¿No tienes una mejor voz?', voices, current);
  assert.equal(better.settings.voiceName, voices[1].name);
  const previous = interpretVoiceCommand('vuelve a tu voz anterior', voices, { ...current, voiceName: voices[1].name, previousVoiceName: voices[0].name });
  assert.equal(previous.settings.voiceName, voices[0].name);
  assert.equal(interpretVoiceCommand('vuelve a tu voz anterior', voices, current).settings.voiceName, undefined);
});

test('changes speech speed in both directions and clamps limits', () => {
  const current = { accent: 'en-US', rate: 0.92, voiceName: voices[0].name };
  assert.ok(interpretVoiceCommand('habla más despacio', voices, current).settings.rate < current.rate);
  assert.ok(interpretVoiceCommand('speak more slowly', voices, current).settings.rate < current.rate);
  assert.ok(interpretVoiceCommand('talk faster', voices, current).settings.rate > current.rate);
  assert.equal(interpretVoiceCommand('habla más rápido', voices, { ...current, rate: 1.2 }).settings.rate, 1.2);
  assert.equal(interpretVoiceCommand('habla más despacio', voices, { ...current, rate: 0.65 }).settings.rate, 0.65);
});

test('recognizes requested accents and regional vocabulary clues', () => {
  assert.equal(detectRequestedAccent('usa acento británico'), 'en-GB');
  assert.equal(detectRequestedAccent('switch to an Australian accent'), 'en-AU');
  assert.equal(detectRequestedAccent('American accent please'), 'en-US');
  assert.equal(detectAccentFromText('I left my colour in the flat'), 'en-GB');
  assert.equal(detectAccentFromText('Let us meet for brekkie'), 'en-AU');
  assert.equal(detectAccentFromText('hello there'), null);
});

test('splits long speech into readable chunks and strips formatting noise', () => {
  const chunks = splitSpeech('**Hello there.** This is a long sentence, with several clauses; and enough words to be split into separate parts for speech playback.', 50);
  assert.ok(chunks.length > 2);
  assert.ok(chunks.every(chunk => chunk.length <= 50));
  assert.ok(chunks.every(chunk => !chunk.includes('**')));
  assert.deepEqual(splitSpeech('   '), []);
});

test('does not mistake ordinary tutor questions for voice commands', () => {
  assert.equal(interpretVoiceCommand('What does hello mean?', voices, { accent: 'en-US', rate: 0.92 }), null);
});

test('groups installed English voices into feminine, masculine and unclassified lists', () => {
  const groups = groupEnglishVoices(voices);
  assert.deepEqual(groups.female.map(voice => voice.name), [voices[0].name, voices[1].name, voices[3].name].sort((a, b) => a.localeCompare(b)));
  assert.deepEqual(groups.male.map(voice => voice.name), [voices[2].name]);
  assert.deepEqual(groups.unknown.map(voice => voice.name), [voices[4].name]);
  assert.deepEqual(groupEnglishVoices([{ name: 'Spanish', lang: 'es-ES' }]), { female: [], male: [], unknown: [] });
});

test('selects a named voice only when it matches the requested language', async () => {
  const { chooseVoice } = await import('../src/utils/voice.js');
  const spanish = { name: 'Spanish voice', lang: 'es-ES' };
  const english = { name: 'English voice', lang: 'en-US' };
  const all = [english, spanish];
  assert.equal(chooseVoice('es-ES', { voiceName: spanish.name }, all), spanish);
  assert.equal(chooseVoice('es-ES', { voiceName: english.name }, all), spanish);
  assert.equal(chooseVoice('en-US', { voiceName: spanish.name }, all), english);
  assert.equal(chooseVoice('fr-FR', { voiceName: english.name }, all), null);
});
