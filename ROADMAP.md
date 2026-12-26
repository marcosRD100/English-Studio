# English Studio roadmap

## Included in the starter
- Responsive React/Vite app shell.
- Spanish-language learning guidance.
- Starter vocabulary deck with audio playback.
- Guided speaking prompts and browser speech recognition where supported.
- Multiple-choice review quiz with immediate feedback.

## Next development stages
1. Persist learner progress and preferences locally.
2. Add structured lessons by CEFR level (A1 through C1).
3. Add a larger reviewed vocabulary database, including informal expressions with context labels.
4. Add translation with clear source attribution and fallback behavior.
5. Add pronunciation scoring only when a reliable speech-evaluation service is configured.
6. Add AI conversation through a secure backend proxy; keep provider keys server-side.
7. Add accounts, sync, accessibility checks, automated tests, and deployment.

## No false unlimited promises
Free tiers and browser capabilities have quotas and availability limits. The app should clearly show those limits instead of promising unlimited access or silently failing.


## Próxima etapa de calidad
- Integrar una ruta de lecciones estructuradas por CEFR con objetivos, ejemplos, ejercicios y repasos espaciados.
- Añadir un modo de conversación por voz de ida y vuelta, condicionado a un servicio compatible y sus límites.
- Probar la experiencia de micrófono y voces en Android y Windows; la automatización de CI no puede validar hardware ni permisos reales.
- Incorporar pruebas de interfaz y accesibilidad antes de ampliar dependencias.
