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