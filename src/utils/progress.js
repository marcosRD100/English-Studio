const KEY = 'english-studio-progress-v1';

const empty = { completed: [], learnedWords: [], streak: 0, lastStudyDate: null, minutesGoal: 15, level: 'A1' };

export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    return saved && typeof saved === 'object' ? { ...empty, ...saved } : empty;
  } catch {
    return empty;
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function recordStudy(progress) {
  const today = new Date().toISOString().slice(0, 10);
  if (progress.lastStudyDate === today) return progress;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return { ...progress, streak: progress.lastStudyDate === yesterday ? progress.streak + 1 : 1, lastStudyDate: today };
}

export function clearProgress() {
  try { localStorage.removeItem(KEY); return true; } catch { return false; }
}