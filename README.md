# English Studio V5 — integración en curso

La versión V4 entregada por el usuario (english-studio-cross-device-v3-index.html) se toma como base prevista para la siguiente integración, conservando la implementación React anterior como referencia.

## Funciones de la versión V4
- Interfaz adaptable a móvil y escritorio.
- Tutor de conversación con proveedor de IA opcional.
- Síntesis de voz local y dictado si el navegador lo soporta.
- Traductor online MyMemory, sujeto a disponibilidad y límites.
- Práctica guiada, frases, historial, examen, tarjetas, gramática, plan de estudio y comprensión auditiva.
- Preferencias y memoria local opcional.
- Preparación para instalación PWA.

## Antes de publicar
El HTML V4 referencia manifest.webmanifest y sw.js; esos archivos deben estar presentes en la raíz para completar PWA y caché offline. El micrófono requiere HTTPS y permiso del navegador.

## Motores de IA y límites
Puter puede solicitar cuenta y está sujeto a sus condiciones y cuotas. Ollama solo funciona si el servidor local está instalado y accesible desde el mismo dispositivo; 127.0.0.1 en un teléfono no apunta al PC. No se promete IA ilimitada ni gratuita para siempre. Nunca colocar claves secretas en el navegador o en el repositorio.

## ECC / Claude Code
Las herramientas de desarrollo como Claude Code o un kit ECC son herramientas externas para construir y revisar código; no son un motor que pueda incrustarse automáticamente en la aplicación web. Su uso requiere instalación y acceso autorizados por el propietario. No se deben compartir contraseñas ni tokens.

## Desarrollo anterior
La carpeta src/ conserva la primera implementación React con vocabulario, ejercicios, conversación guiada y diccionario inicial. La siguiente tarea técnica es integrar y probar la versión V4 como interfaz principal, sin perder esas funciones, y añadir los archivos PWA faltantes.

## Ejecución de la versión React anterior
npm install y npm run dev.

## Mejora prioritaria de voz (26-12-2026)
- Nuevo motor compartido en `src/utils/voice.js`: divide respuestas largas en fragmentos para evitar cortes habituales en móviles, espera la carga de voces del navegador y selecciona una voz compatible con el acento elegido.
- Ajustes disponibles en Conversación: inglés estadounidense, británico, australiano, canadiense e indio, además de velocidad de lectura.
- Reconocimiento de voz con resultados parciales y alternativas, detección de errores del micrófono y aviso cuando la transcripción parece poco fiable.
- Preferencias de voz guardadas localmente en este dispositivo.
- Importante: la síntesis y el reconocimiento dependen del navegador, las voces instaladas, el idioma admitido y los permisos. Elegir un acento no instala una voz nueva ni garantiza una voz premium.
- El tutor libre con IA está integrado en la pestaña Conversación; la comprensión de variantes depende del modelo y no es infalible.

- Tutor de preguntas libres integrado con Puter AI: diseñado para interpretar variantes regionales, jerga, abreviaturas, inglés formal y mensajes mezclados con español. El resultado depende del modelo y del servicio; no se garantiza comprensión perfecta ni uso ilimitado.

- Voz elegible: lista las voces inglesas instaladas en el dispositivo para seleccionar una concreta; también permite elegir lectura automática de las respuestas y dictar preguntas al tutor desde el micrófono.
- Las voces del dispositivo se pueden seleccionar por nombre. Si el tutor responde en español a una pregunta escrita en español, el lector intenta usar una voz española instalada; para respuestas en inglés usa el acento seleccionado.

## Revisión de proyectos open source (26-12-2026)
Se revisaron proyectos públicos para aprender de sus enfoques, sin copiar repositorios completos ni incorporar dependencias pesadas sin pruebas:

- **Cadence** (MIT): referencia para práctica guiada, conversación y evaluación de pronunciación por fonemas. Su arquitectura requiere Next.js, servicios Python, modelos de audio y Firebase; no se trasplanta completa a esta aplicación Vite ni se activa un backend pesado por defecto. https://github.com/pstepanovum/Cadence
- **CEFR English Practice Partner**: referencia para niveles A1–C2, corrección adaptada al nivel y conversaciones con transcripción literal. Su pila usa backend, MySQL y servicios/modelos de voz; se toman ideas de producto, no su infraestructura. https://github.com/omaressa123/cefr
- **iSpeakerReact** (Apache-2.0): referencia para sonidos, palabras, dictados, ejercicios y conversaciones temáticas. Se revisó su licencia; no se copiaron sus archivos ni materiales. https://github.com/learnercraft/ispeakerreact
- **Speaking Practice** (GPL-3.0): referencia para comparar frases reconocidas, revisar palabras y guardar intentos. No se copia su código; English Studio implementa una utilidad original y ligera. https://github.com/clloret/speaking-practice

### Función incorporada a partir de esta revisión
La pestaña **Pronunciación** ofrece frases graduadas, audio de referencia, dictado por micrófono y comparación de palabras reconocidas. El porcentaje mostrado es coincidencia de transcripción, NO una evaluación fonética ni una nota real de pronunciación. El reconocimiento del navegador puede corregir o interpretar mal lo que oye. Para puntuación por fonemas se necesitaría un servicio especializado, con sus requisitos, privacidad y posibles costes.

### Criterio de integración
Solo se incorporarán módulos cuando sean compatibles con React/Vite, tengan licencia clara, no exijan servicios caros o modelos demasiado pesados para el equipo de desarrollo, protejan los datos y pasen compilación y pruebas. No se importarán proyectos completos ni se afirmará que una función está probada hasta que el flujo de CI lo confirme.

## Mejoras añadidas en esta continuación (26-12-2026)
- El tutor conserva hasta 40 mensajes recientes en el almacenamiento local del navegador y usa los últimos 12 turnos como contexto para responder con continuidad. El historial se puede borrar desde la propia página. Si continúas una charla, ese contexto se envía al proveedor de IA elegido; evita escribir información privada.
- Selector de nivel A1–C2 para adaptar la dificultad del tutor. Este selector es independiente del número de nivel de Open English: no se asume una equivalencia automática.
- Base PWA para instalar la aplicación desde un navegador compatible: manifiesto, icono SVG y registro del service worker en producción.
- Caché de la estructura básica para facilitar la apertura de la página cuando se pierde la conexión. El tutor IA y los servicios de traducción siguen necesitando internet; no se promete funcionamiento completo sin conexión.
- El flujo de GitHub Actions ejecutó correctamente `npm install` y `npm run build` para el commit de historial del tutor. Los cambios PWA posteriores tienen ejecuciones de CI en curso; deben confirmarse antes de dar por terminada la validación.

## Pendiente de integración
El archivo HTML V4 compartido en la conversación contiene módulos adicionales (conversación continua por turnos, traductor, examen, tarjetas, gramática y comprensión auditiva). La versión React actual todavía no integra todos esos módulos; se deben incorporar y probar por partes para no romper la experiencia móvil ni duplicar funciones.

## Calidad y seguridad añadidas (26-12-2026)
- Se añadió `npm test` con Node.js Test Runner, sin instalar un framework adicional.
- Pruebas automatizadas para comparación de transcripciones, historial local y rachas de estudio.
- Se corrigió el cálculo de rachas para usar la fecha local del dispositivo, evitando cambios de día por UTC.
- El micrófono ahora tiene limpieza al salir de la página, control para detener la escucha y estado visual de grabación.
- GitHub Actions ejecuta pruebas antes de construir la aplicación.
- Dependabot revisa semanalmente dependencias npm y acciones de GitHub.
- CodeQL realiza análisis estático de seguridad para JavaScript en pushes, pull requests y ejecución semanal.

## Uso de ECC
Se revisó el proyecto oficial [Everything Claude Code (ECC)](https://github.com/affaan-m/ECC). ECC es un sistema de trabajo para agentes de programación (planificación, pruebas, revisión, memoria y análisis de seguridad); no es el motor de IA que se ejecuta dentro de English Studio. La sesión actual puede trabajar con GitHub y aplicar ese ciclo de ingeniería, pero no dispone de una sesión local de Claude Code donde activar el plugin ECC. No se afirma que ECC esté instalado ni que sus agentes hayan sido ejecutados. La instalación oficial debe hacerse en el entorno de desarrollo del propietario y no requiere meter sus archivos de agente dentro de la web publicada.

## Límites de validación
La compilación y pruebas de GitHub Actions se deben considerar aprobadas solo cuando la ejecución más reciente termine en verde. El micrófono, PWA, voces y diseño adaptable también requieren una prueba real en Android y Windows; una compilación verde no sustituye esas pruebas.


## Continuación de experiencia y voz (26-12-2026)
- Nuevo módulo **Gaming English** con frases breves de equipo, chat de voz, coordinación general y expresiones comunes de partidas. Incluye audio, micrófono y comparación de transcripción.
- Ajuste de tono de voz y botón para probar/detener la lectura desde los ajustes de conversación.
- Selección de voz mejorada: primero intenta una voz del idioma y región exactos; si el dispositivo no tiene una, busca una voz del mismo idioma como alternativa.
- El porcentaje de Gaming English, igual que el laboratorio de pronunciación, mide coincidencia de transcripción y no calidad fonética.
- Se mantiene el criterio de no prometer voces premium, evaluación fonética o uso ilimitado cuando dependen del dispositivo o del proveedor.


## Control de voz mediante instrucciones (26-12-2026)
- El tutor interpreta solicitudes sencillas para cambiar entre voces femeninas y masculinas, probar una alternativa del mismo tipo y ajustar la velocidad de habla.
- La selección usa las voces que el navegador/dispositivo ya ofrece; no descarga ni crea voces nuevas.
- La clasificación de género se basa en nombres de voz conocidos y puede ser desconocida o incorrecta en algunos sistemas. Si no hay una alternativa compatible, English Studio lo comunica en lugar de fingir el cambio.
- Este control de voz es una mejora local sobre SpeechSynthesis. Todavía no equivale a una conversación de audio en tiempo real ni a un motor neural premium; la siguiente fase es integrar un proveedor de voz conversacional mediante un backend seguro y configurable.

## Herramientas de desarrollo y red de especialistas

English Studio incorpora 65 perfiles de enseñanza coordinados y documenta la evaluación de SuperClaude (SC), OmniRoute y OpenCode. Consulta [docs/DEVELOPMENT-TOOLS.md](docs/DEVELOPMENT-TOOLS.md) para conocer qué se integró, qué requiere instalación externa y sus límites.
