# English Studio — hoja de ruta verificable

## Estado actual

### Disponible en el código
- Catálogo de 65 perfiles especializados de enseñanza, con selección automática de hasta tres perfiles por consulta y fallback al tutor general. Se coordinan dentro de una sola llamada al motor IA; no son 65 agentes autónomos ejecutándose a la vez.
- Interfaz React/Vite adaptable a móvil y escritorio.
- Vocabulario inicial, expresiones cotidianas, ejercicios de opción múltiple y práctica de gaming English.
- Conversaciones guiadas y tutor de texto conectado a Puter AI desde el navegador.
- Lectura de texto con las voces instaladas en el dispositivo y dictado cuando el navegador lo admite.
- Selector de acento, velocidad y tono; voces inglesas agrupadas por etiquetas femeninas, masculinas y no clasificadas; muestra de reproducción de la voz elegida y comandos de voz para cambiar opciones. La clasificación por género es orientativa y depende del nombre de cada voz del sistema.
- Comparación de palabras reconocidas en ejercicios de pronunciación. No es una medición fonética.
- Diccionario básico sin conexión con búsqueda inglés-español y español-inglés.
- Historial del tutor y progreso guardados localmente en el navegador.
- Manifiesto PWA, icono y service worker para una instalación básica y caché de la estructura.

### Comprobaciones automatizadas
- `npm test` se ejecuta dos veces en cada flujo CI.
- `npm run build` se ejecuta dos veces en cada flujo CI.
- CodeQL realiza dos análisis independientes en cada ejecución del workflow.
- Pruebas unitarias para voz, historial, progreso, pronunciación, Gaming English y diccionario.
- Una compilación o un análisis estático aprobado no demuestra que el micrófono, el audio o la instalación funcionen en cada teléfono o PC.

## Pendiente, por prioridad

### Prioridad 1 — Aprendizaje completo
- Construir una ruta curricular real A1, A2, B1, B2, C1 y C2, con unidades, objetivos, explicaciones, ejercicios y evaluación.
- Añadir diagnóstico inicial para recomendar un nivel; permitir cambiarlo manualmente.
- Crear repasos espaciados, tarjetas con progreso, lista personal de palabras y estadísticas.
- Añadir gramática estructurada, listening con audios graduados, comprensión lectora y escritura corregida.
- Ampliar vocabulario y expresiones con contexto, registro, región y ejemplos revisados.

### Prioridad 2 — Conversación y voz
- Conversación de voz de ida y vuelta con streaming, detección de turnos e interrupción natural.
- Evaluación fonética real de pronunciación, ritmo y entonación; no confundirla con coincidencia de texto.
- Integrar un paquete real de voces neuronales de calidad (no solo las voces instaladas por el sistema), con selección de género/acento y proveedor claramente identificado.
- Fallback claro si el navegador no soporta SpeechRecognition o no tiene una voz compatible.
- Probar permisos, cancelación, reproducción larga y cambio de voz en Android y Windows.

### Prioridad 3 — IA y privacidad
- Crear backend seguro para enrutar modelos; OmniRoute fue evaluado como opción autoalojada, pero no está instalado ni conectado en producción.
- OpenCode y SuperClaude fueron revisados como herramientas de desarrollo local; no son dependencias de la aplicación web.
- Sustituir la llamada de IA desde el navegador por un backend seguro o sesiones efímeras.
- No guardar claves secretas en el frontend ni en GitHub.
- Mostrar límites, disponibilidad y posibles costes de cada proveedor; no prometer IA o voz ilimitadas.
- Añadir controles para borrar historial y progreso, y explicar qué datos se envían al proveedor.
- Diseñar sincronización entre dispositivos con cuenta y almacenamiento remoto seguro, si se habilita.

### Prioridad 4 — Publicación y calidad
- Desplegar con HTTPS y comprobar instalación PWA real.
- Añadir pruebas de componentes e interacción, accesibilidad y tamaños de pantalla.
- Verificar funcionamiento offline del shell, y mostrar claramente qué funciones necesitan internet.
- Revisar dependencias, permisos, errores de red, estados de carga y mensajes para el usuario.
- Hacer pruebas manuales de aceptación en Android y Windows antes de anunciar la app como lista.

## Criterio de finalización

Una función se marca como terminada solo después de:
1. Tener implementación visible y manejo de errores.
2. Tener pruebas automatizadas relevantes que pasen dos veces.
3. Pasar dos compilaciones de producción.
4. Pasar dos análisis CodeQL cuando el cambio afecte al código.
5. Pasar pruebas manuales en los dispositivos compatibles cuando dependa de navegador, audio, micrófono o instalación.

## Límites importantes

- El traductor integrado actual es un diccionario pequeño, no un traductor completo de frases.
- El tutor IA depende de un proveedor externo y de internet.
- El historial y el progreso actuales se guardan en el dispositivo; todavía no se sincronizan entre PC y teléfono.
- La voz y el reconocimiento dependen del navegador y del sistema operativo.
- El modo de conversación todavía funciona por turnos; no es una llamada de voz en tiempo real.
- El proyecto todavía no debe anunciarse como producto terminado.
