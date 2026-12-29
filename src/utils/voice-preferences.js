// Rank only voices in the requested language. Quality labels are hints, not guarantees.
export function rankVoices(voices, language = 'en-US') {
  const locale = String(language || 'en-US').toLowerCase().replace(/_/g, '-');
  const base = locale.split('-')[0];
  const normalize = v => String(v.lang || '').toLowerCase().replace(/_/g, '-');
  const score = v => {
    const name = String(v.name || '');
    // A voice explicitly labelled neural/natural should outrank a generic
    // default voice in the same locale. Labels remain hints, not proof of quality.
    const quality = /neural|natural|enhanced|premium|wavenet/i.test(name) ? 5 : 0;
    return (normalize(v) === locale ? 10 : 0) + quality +
      (v.localService ? 2 : 0) + (v.default ? 1 : 0);
  };
  return voices.filter(v => normalize(v).split('-')[0] === base)
    .map((voice, index) => ({ voice, index, score: score(voice) }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(item => item.voice);
}
