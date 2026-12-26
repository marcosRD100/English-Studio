// Voice engine for English Studio. Uses browser/device speech services only.
const DEFAULTS = { accent: 'en-US', accentMode: 'auto', rate: 0.92, pitch: 1, voiceName: '' };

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
  if (/\b(british|uk|england|english accent from britain|brit[aá]nico|ingl[eé]s brit[aá]nico)\b/.test(value)) return 'en-GB';
  if (/\b(american|us accent|united states|americano|estadounidense|ingl[eé]s americano)\b/.test(value)) return 'en-US';
  if (/\b(australian|australia|australiano|ingl[eé]s australiano)\b/.test(value)) return 'en-AU';
  if (/\b(canadian|canada|canadiense|ingl[eé]s canadiense)\b/.test(value)) return 'en-CA';
  if (/\b(indian|india|indio|ingl[eé]s de india)\b/.test(value)) return 'en-IN';
  return null;
}
export function getVoiceSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem('es-voice-settings') || '{}') }; }
  catch { return DEFAULTS; }
}
export function saveVoiceSettings(settings) {
  try { localStorage.setItem('es-voice-settings', JSON.stringify({ ...getVoiceSettings(), ...settings })); } catch {}
}
export function getVoices() {
  return 'speechSynthesis' in window ? window.speechSynthesis.getVoices() : [];
}
function chooseVoice(lang, settings) {
  const all = getVoices();
  if (settings.voiceName) {
    const exact = all.find(v => v.name === settings.voiceName && v.lang.toLowerCase().startsWith(lang.toLowerCase()));
    if (exact) return exact;
  }
  const normalized = String(lang || 'en-US').toLowerCase();
  const candidates = all.filter(v => v.lang.toLowerCase() === normalized);
  const sameLanguage = all.filter(v => v.lang.toLowerCase().split('-')[0] === normalized.split('-')[0]);
  const preferred = list => list.find(v => /natural|neural|enhanced|google|microsoft/i.test(v.name))
    || list.find(v => v.default) || list[0] || null;
  return preferred(candidates) || preferred(sameLanguage) || null;
}
function splitSpeech(text, max = 180) {
  const clean = String(text || '').replace(/[\x00-\x08]/g, '').replace(/[*#`]/g, '').trim();
  const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];
  const chunks = [];
  for (const sentence of sentences) {
    let rest = sentence.trim();
    while (rest.length > max) {
      let cut = Math.max(rest.lastIndexOf(', ', max), rest.lastIndexOf('; ', max), rest.lastIndexOf(' ', max));
      if (cut < 70) cut = max;
      chunks.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    if (rest) chunks.push(rest);
  }
  return chunks;
}
let activeUtterance = null;
export async function speak(text, options = {}) {
  if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
    throw new Error('Este navegador no ofrece lectura por voz.');
  }
  const settings = { ...getVoiceSettings(), ...options };
  const lang = options.lang || settings.accent || 'en-US';
  const chunks = splitSpeech(text);
  if (!chunks.length) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  await new Promise(resolve => {
    if (synth.getVoices().length) resolve();
    else {
      const timeout = setTimeout(resolve, 900);
      synth.addEventListener('voiceschanged', () => { clearTimeout(timeout); resolve(); }, { once: true });
    }
  });
  const voice = chooseVoice(lang, settings);
  for (const chunk of chunks) {
    await new Promise((resolve, reject) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      activeUtterance = utterance;
      utterance.lang = lang;
      utterance.rate = Math.min(1.25, Math.max(0.65, Number(settings.rate) || 0.92));
      utterance.pitch = Math.min(1.25, Math.max(0.75, Number(settings.pitch) || 1));
      if (voice) utterance.voice = voice;
      utterance.onend = resolve;
      utterance.onerror = event => event.error === 'canceled' || event.error === 'interrupted' ? resolve() : reject(new Error(event.error || 'Error de voz'));
      synth.speak(utterance);
    });
  }
  activeUtterance = null;
}
export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    // Some mobile browsers keep a stale utterance after cancel; reset the queue.
    window.speechSynthesis.resume?.();
  }
  activeUtterance = null;
}
export function createRecognition({ lang = 'en-US', onText, onError, onEnd } = {}) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) throw new Error('Este navegador no admite reconocimiento de voz. Prueba Chrome actualizado.');
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.interimResults = true;
  recognition.maxAlternatives = 4;
  recognition.continuous = false;
  recognition.onresult = event => {
    const result = event.results[event.results.length - 1];
    const best = Array.from(result).sort((a, b) => (b.confidence || 0) - (a.confidence || 0))[0];
    onText?.({ text: best?.transcript || '', confidence: best?.confidence ?? null, final: result.isFinal });
  };
  recognition.onerror = event => onError?.(event.error);
  recognition.onend = () => onEnd?.();
  recognition.start();
  return recognition;
}
