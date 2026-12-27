export const BACKUP_KEYS = ['english-studio-progress-v1','english-studio-review-v1','english-studio-weak-words-v1'];
export function makeBackup(storage) {
 const data = {};
 for (const key of BACKUP_KEYS) {
  const raw = storage.getItem(key);
  if (raw !== null) { try { const v = JSON.parse(raw); if (v && typeof v === 'object' && !Array.isArray(v)) data[key] = v; } catch {} }
 }
 return {format:'english-studio-learning',version:1,data};
}
export function validateBackup(v) {
 if (!v || v.format !== 'english-studio-learning' || v.version !== 1 || !v.data || typeof v.data !== 'object' || Array.isArray(v.data)) throw Error('Copia no válida');
 const entries = Object.entries(v.data);
 if (!entries.length || entries.some(([k,x]) => !BACKUP_KEYS.includes(k) || !x || typeof x !== 'object' || Array.isArray(x))) throw Error('Datos no válidos');
 return entries;
}
export function restoreBackup(storage,v) {
 const entries=validateBackup(v), old=entries.map(([k])=>[k,storage.getItem(k)]);
 try { for(const [k,x] of entries) storage.setItem(k,JSON.stringify(x)); }
 catch(e) { for(const [k,x] of old) { try { if(x===null) storage.removeItem(k); else storage.setItem(k,x); } catch {} } throw e; }
}
