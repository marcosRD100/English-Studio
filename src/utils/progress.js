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

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function recordStudy(progress, now = new Date()) {
  const today = localDateKey(now);
  if (progress.lastStudyDate === today) return progress;
  const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterday = localDateKey(yesterdayDate);
  return { ...progress, streak: progress.lastStudyDate === yesterday ? progress.streak + 1 : 1, lastStudyDate: today };
}

export function clearProgress() {
  try { localStorage.removeItem(KEY); return true; } catch { return false; }
}