// Prefer the selected accent without silently changing language.
export function rankVoices(voices, language = 'en-US') {
  const locale = String(language).toLowerCase();
  const base = locale.split('-')[0];
  return voices.filter(v => String(v.lang || '').toLowerCase().split('-')[0] === base)
    .map((voice, index) => ({voice, index, score:
      (String(voice.lang).toLowerCase() === locale ? 4 : 0) +
      (voice.localService ? 2 : 0) + (voice.default ? 1 : 0)}))
    .sort((a,b) => b.score-a.score || a.index-b.index).map(x => x.voice);
}
