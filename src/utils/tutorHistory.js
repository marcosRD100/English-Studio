const KEY = 'english-studio-tutor-history-v1';
const MAX_MESSAGES = 40;

export function loadTutorHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string').slice(-MAX_MESSAGES);
  } catch {
    return [];
  }
}

export function saveTutorHistory(messages) {
  try {
    const safe = (Array.isArray(messages) ? messages : []).filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.content === 'string').slice(-MAX_MESSAGES);
    localStorage.setItem(KEY, JSON.stringify(safe));
    return true;
  } catch {
    return false;
  }
}

export function clearTutorHistory() {
  try { localStorage.removeItem(KEY); return true; } catch { return false; }
}
