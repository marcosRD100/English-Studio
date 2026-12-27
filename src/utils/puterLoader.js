// Load the external tutor SDK once; failed or stalled loads can be retried.
let pending;
export function ensurePuter() {
  if (globalThis.window?.puter?.ai?.chat) return Promise.resolve();
  if (pending) return pending;
  if (typeof document === 'undefined') return Promise.reject(new Error('El motor de IA necesita un navegador.'));
  pending = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.puter.com/v2/';
    script.async = true;
    script.dataset.englishStudioPuter = 'true';
    let finished = false;
    const finish = (error) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      script.onload = null;
      script.onerror = null;
      if (error) { script.remove(); reject(error); }
      else resolve();
    };
    const timer = setTimeout(() => finish(new Error('El motor de IA tardó demasiado. Revisa internet e inténtalo de nuevo.')), 20000);
    script.onload = () => finish(globalThis.window?.puter?.ai?.chat ? null : new Error('El motor de IA no está disponible. Inténtalo de nuevo.'));
    script.onerror = () => finish(new Error('No se pudo cargar el motor de IA. Revisa internet.'));
    document.head.appendChild(script);
  }).finally(() => { pending = undefined; });
  return pending;
}
