// Voice engine for English Studio. Uses browser/device speech services only.
const DEFAULTS = { accent: 'en-US', accentMode: 'auto', rate: 0.92, pitch: 1, voiceName: '' };
const clamp = (value, min, max, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
};

const ACCENT_PATTERNS = [
  ['en-GB', /\b(lift|lorry|flat|queue|colour|favourite|centre|mum|rubbish|holiday|cheers)\b/i],
  ['en-AU', /\b(arvo|brekkie|ute|thongs|servo)\b/i],
  ['en-CA', /\b(toque|washroom|loonie|toonie|eh)\b/i],
  ['en-IN', /\b(prepone|do the needful|out of station|kindly revert)\b/i]
];
export function detectAccentFromText(text) {
  const value = String(text || '');
  for (const [accent, pattern] of ACCENT_PATTERNS) if (pattern.test(value)) return accent;
  return null;
}
export function detectRequestedAccent(text) {
  const value = String(text || '').toLowerCase();
  // A mention of a country in a translation is not a voice setting request.
  if (!/\b(accent|acento|pronunciation|pronunciaci[oó]n|voice|voz|speak|habla|hablar|pronuncia|pronounce)\b/i.test(value)) return null;
  if (/\b(british|uk|england|english accent from britain|brit[aá]nico|ingl[eé]s brit[aá]nico)\b/.test(value)) return 'en-GB';
  if (/\b(american|us accent|united states|americano|estadounidense|ingl[eé]s americano)\b/.test(value)) return 'en-US';
  if (/\b(australian|australia|australiano|ingl[eé]s australiano)\b/.test(value)) return 'en-AU';
  if (/\b(canadian|canada|canadiense|ingl[eé]s canadiense)\b/.test(value)) return 'en-CA';
  if (/\b(indian|india|indio|ingl[eé]s de india)\b/.test(value)) return 'en-IN';
  return null;
}
export function getVoiceSettings() {
  try {
    const stored = JSON.parse(globalThis.localStorage?.getItem('es-voice-settings') || '{}');
    return { ...DEFAULTS, ...stored };
  } catch { return { ...DEFAULTS }; }
}
export function saveVoiceSettings(settings) {
  try { globalThis.localStorage?.setItem('es-voice-settings', JSON.stringify({ ...getVoiceSettings(), ...settings })); } catch {}
}
export function getVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try { return window.speechSynthesis.getVoices() || []; } catch { return []; }
}
export function getEnglishVoices(voices = getVoices()) {
  return voices.filter(voice => String(voice?.lang || '').toLowerCase().startsWith('en'));
}
export function groupEnglishVoices(voices = getVoices()) {
  const groups = { female: [], male: [], unknown: [] };
  for (const voice of getEnglishVoices(voices)) groups[classifyVoiceGender(voice)].push(voice);
  const sort = (a, b) => String(a.name || '').localeCompare(String(b.name || ''));
  for (const group of Object.values(groups)) group.sort(sort);
  return groups;
}
export function getVoiceInventory(voices = getVoices(), lang = 'en-US') {
  const requested = String(lang || 'en-US').toLowerCase();
  const english = getEnglishVoices(voices);
  const exact = english.filter(voice => String(voice.lang || '').toLowerCase() === requested);
  const otherEnglish = english.filter(voice => String(voice.lang || '').toLowerCase() !== requested);
  return {
    total: voices.length,
    englishTotal: english.length,
    matchingLanguage: exact.length,
    sameLanguageFallback: otherEnglish.length,
    female: english.filter(voice => classifyVoiceGender(voice) === 'female').length,
    male: english.filter(voice => classifyVoiceGender(voice) === 'male').length,
    unknown: english.filter(voice => classifyVoiceGender(voice) === 'unknown').length
  };
}
export function chooseVoice(lang, settings = {}, all = getVoices()) {
  if (settings.voiceName) {
    const exact = all.find(v => v.name === settings.voiceName && String(v.lang || '').toLowerCase().split('-')[0] === String(lang || 'en-US').toLowerCase().split('-')[0]);
    if (exact) return exact;
  }
  const normalized = String(lang || 'en-US').toLowerCase();
  const candidates = all.filter(v => String(v.lang || '').toLowerCase() === normalized);
  const sameLanguage = all.filter(v => String(v.lang || '').toLowerCase().split('-')[0] === normalized.split('-')[0]);
  const preferred = list => list.find(v => /natural|neural|enhanced|google|microsoft/i.test(v.name))
    || list.find(v => v.default) || list[0] || null;
  return preferred(candidates) || preferred(sameLanguage) || null;
}
export function splitSpeech(text, max = 180) {
  const limit = clamp(max, 40, 500, 180);
  const clean = String(text || '').replace(/[\x00-\x08]/g, '').replace(/[*#`]/g, '').trim();
  const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
  const chunks = [];
  for (const sentence of sentences) {
    let rest = sentence.trim();
    while (rest.length > limit) {
      let cut = Math.max(rest.lastIndexOf(', ', limit), rest.lastIndexOf('; ', limit), rest.lastIndexOf(' ', limit));
      if (cut < Math.min(70, limit * 0.4)) cut = limit;
      chunks.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    if (rest) chunks.push(rest);
  }
  return chunks;
}
let activeUtterance = null;
let activeResolve = null;
let speechRequestId = 0;
function cancelActiveSpeech() {
  speechRequestId += 1;
  if (activeUtterance) {
    activeUtterance.onend = null;
    activeUtterance.onerror = null;
    activeUtterance = null;
  }
  const resolve = activeResolve;
  activeResolve = null;
  resolve?.();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); window.speechSynthesis.resume?.(); } catch {}
  }
}
async function waitForVoices(synth) {
  if (synth.getVoices().length) return;
  await new Promise(resolve => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      synth.removeEventListener?.('voiceschanged', finish);
      resolve();
    };
    const timeout = setTimeout(finish, 1000);
    synth.addEventListener?.('voiceschanged', finish, { once: true });
  });
}
export async function speak(text, options = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
    throw new Error('Este navegador no ofrece lectura por voz.');
  }
  const chunks = splitSpeech(text);
  if (!chunks.length) return;
  cancelActiveSpeech();
  const requestId = speechRequestId;
  const settings = { ...getVoiceSettings(), ...options };
  const lang = options.lang || settings.accent || 'en-US';
  const synth = window.speechSynthesis;
  await waitForVoices(synth);
  if (requestId !== speechRequestId) return;
  const voice = chooseVoice(lang, settings);
  for (const chunk of chunks) {
    if (requestId !== speechRequestId) return;
    await new Promise((resolve, reject) => {
      const utterance = new window.SpeechSynthesisUtterance(chunk);
      let settled = false;
      const finish = error => {
        if (settled) return;
        settled = true;
        if (activeUtterance === utterance) activeUtterance = null;
        if (activeResolve === finishResolve) activeResolve = null;
        if (error) reject(error); else resolve();
      };
      const finishResolve = () => finish();
      activeUtterance = utterance;
      activeResolve = finishResolve;
      utterance.lang = voice?.lang || lang;
      utterance.rate = clamp(settings.rate, 0.65, 1.25, 0.92);
      utterance.pitch = clamp(settings.pitch, 0.75, 1.25, 1);
      if (voice) utterance.voice = voice;
      utterance.onend = () => finish();
      utterance.onerror = event => {
        if (event.error === 'canceled' || event.error === 'interrupted') finish();
        else finish(new Error(event.error || 'Error de voz'));
      };
      try { synth.speak(utterance); }
      catch (error) { finish(error); }
    });
  }
}
export function stopSpeaking() { cancelActiveSpeech(); }
export function createRecognition({ lang = 'en-US', onText, onError, onEnd } = {}) {
  if (typeof window === 'undefined') throw new Error('El reconocimiento de voz necesita un navegador.');
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) throw new Error('Este navegador no admite reconocimiento de voz. Prueba Chrome actualizado.');
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.interimResults = true;
  recognition.maxAlternatives = 4;
  recognition.continuous = false;
  recognition.onresult = event => {
    const result = event.results[event.results.length - 1];
    if (!result) return;
    const best = Array.from(result).sort((a, b) => (b.confidence || 0) - (a.confidence || 0))[0];
    onText?.({ text: best?.transcript || '', confidence: best?.confidence ?? null, final: result.isFinal });
  };
  recognition.onerror = event => onError?.(event.error);
  recognition.onend = () => onEnd?.();
  try { recognition.start(); }
  catch (error) { throw new Error(error.message || 'No se pudo iniciar el micrófono.'); }
  return recognition;
}

// Browser voice gender is not standardized. Name matching is only a best-effort hint.
export function classifyVoiceGender(voice) {
  const name = String(voice?.name || '').toLowerCase();
  if (/\b(jenny|aria|zira|sara|samantha|victoria|karen|moira|tessa|ava|susan|female|woman)\b/.test(name)) return 'female';
  if (/\b(guy|david|mark|james|daniel|alex|fred|tom|george|christopher|eric|male|man)\b/.test(name)) return 'male';
  return 'unknown';
}
export function findAlternativeVoice(voices, currentName, lang, gender = 'any') {
  const language = String(lang || 'en-US').toLowerCase().split('-')[0];
  const candidates = voices.filter(voice =>
    String(voice?.lang || '').toLowerCase().split('-')[0] === language &&
    (gender === 'any' || classifyVoiceGender(voice) === gender)
  );
  if (!candidates.length) return null;
  const currentIndex = candidates.findIndex(voice => voice.name === currentName);
  if (candidates.length === 1) return candidates[0].name === currentName ? null : candidates[0];
  return candidates[(currentIndex + 1) % candidates.length];
}
export function interpretVoiceCommand(text, voices, settings) {
  const value = String(text || '').toLowerCase();
  // Only handle explicit voice controls, not sentences to translate or discuss.
  if (!/\b(voice|voz|speak|talk|habla|hablar|sonido|audio|velocidad|speed)\b/i.test(value)) return null;
  if (/\b(traduce|traducir|translate|translation|meaning|significa|significado)\b/i.test(value)) return null;
  const current = voices.find(voice => voice.name === settings.voiceName) || chooseVoice(settings.accent, settings);
  const currentGender = classifyVoiceGender(current);
  const asksFemale = /\b(voz|voice)?\s*(femenina|mujer|female|woman)\b/.test(value) ||
    /\b(cambia|change|switch|pon|usa|quiero|use|switch to)\b.{0,32}\b(femenina|mujer|female|woman)\b/.test(value);
  const asksMale = /\b(voz|voice)?\s*(masculina|hombre|male|man)\b/.test(value) ||
    /\b(cambia|change|switch|pon|usa|quiero|use|switch to)\b.{0,32}\b(masculina|hombre|male|man)\b/.test(value);
  const asksBetter = /\b(mejor|mejore[s]?|better|otra voz|another voice|cambia de voz|change your voice|switch voice)\b/.test(value);
  const asksPrevious = /\b(voz anterior|voice before|previous voice|vuelve a la anterior|go back to your previous voice)\b/.test(value);
  const asksSlower = /\b(m[aá]s despacio|m[aá]s lento|slower|slow down|speak more slowly|talk slower)\b/.test(value);
  const asksFaster = /\b(m[aá]s r[aá]pido|faster|speed up|speak faster|talk faster)\b/.test(value);
  if (!asksFemale && !asksMale && !asksBetter && !asksPrevious && !asksSlower && !asksFaster) return null;
  if (asksPrevious) {
    const previous = voices.find(voice => voice.name === settings.previousVoiceName);
    if (!previous) return { settings: {}, message: 'I don’t have another saved voice to return to yet.' };
    return { settings: { voiceName: previous.name, previousVoiceName: current?.name || '' }, message: 'Of course. I’ve switched back to the previous voice.' };
  }
  if (asksSlower || asksFaster) {
    const rate = clamp((Number(settings.rate) || 0.92) + (asksSlower ? -0.12 : 0.12), 0.65, 1.2, 0.92);
    return { settings: { rate }, message: asksSlower ? 'Sure. I’ll speak more slowly.' : 'Sure. I’ll speak a little faster.' };
  }
  const targetGender = asksFemale ? 'female' : asksMale ? 'male' : currentGender === 'unknown' ? 'any' : currentGender;
  const alternative = findAlternativeVoice(voices, current?.name || settings.voiceName, settings.accent, targetGender);
  const matchingCount = voices.filter(voice =>
    String(voice.lang || '').toLowerCase().split('-')[0] === String(settings.accent || 'en-US').toLowerCase().split('-')[0] &&
    (targetGender === 'any' || classifyVoiceGender(voice) === targetGender)
  ).length;
  if (!alternative || (alternative.name === current?.name && matchingCount < 2)) {
    const label = targetGender === 'female' ? 'femenina' : targetGender === 'male' ? 'masculina' : 'compatible';
    return { settings: {}, message: 'No encuentro otra voz ' + label + ' disponible en este dispositivo. Prueba instalar más voces de inglés en los ajustes del sistema o usar otro navegador.' };
  }
  const genderChanged = targetGender !== 'unknown' && targetGender !== 'any' && targetGender !== currentGender;
  return {
    settings: { voiceName: alternative.name, voiceGender: targetGender, previousVoiceName: current?.name || '' },
    message: genderChanged
      ? (targetGender === 'female' ? 'Of course. I’ve switched to a feminine voice.' : 'Of course. I’ve switched to a masculine voice.')
      : 'Sure. I’ll try another voice of the same type.'
  };
}
