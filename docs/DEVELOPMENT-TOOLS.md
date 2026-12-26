# Herramientas de desarrollo revisadas

Esta guía documenta herramientas externas evaluadas para desarrollar English Studio. No significa que estén instaladas o ejecutándose en GitHub Actions, ni que la aplicación dependa de ellas en producción.

## SuperClaude Framework (SC)

Repositorio revisado: https://github.com/SuperClaude-Org/SuperClaude_Framework

SuperClaude es un marco de instrucciones y flujos de trabajo para asistentes de programación compatibles, con comandos, modos y perfiles de agentes para investigar, planificar, implementar y probar. Su documentación consultada describe 30 comandos y 20 agentes. Es útil como metodología para el ciclo de desarrollo, pero no se debe copiar entero dentro de la app de aprendizaje ni asumir que funciona como una API de tutoría. English Studio adopta prácticas compatibles: planificar, cambios pequeños, pruebas automatizadas, revisión de seguridad y documentación verificable. No se importó código de SuperClaude.

## OmniRoute

Repositorio revisado: https://github.com/cheaper-inference/OmniRoute

OmniRoute es una pasarela autoalojada compatible con APIs de modelos que puede enrutar solicitudes a proveedores configurados y ofrecer estrategias de fallback, métricas y compresión. Es una herramienta de infraestructura para desarrollo/servidor, no una librería de navegador. Requiere ejecutar su servicio y conectar cuentas o credenciales de proveedores; los niveles gratuitos dependen de terceros y pueden tener límites, cambios o condiciones. Por seguridad, English Studio no debe enviar claves de proveedor desde React ni exponer una pasarela local del desarrollador a usuarios finales.

Integración futura recomendada: un backend propio con un endpoint limitado POST /api/chat que use una base URL compatible configurable del lado servidor, valide entradas, aplique límites, timeout, registro mínimo y nunca devuelva secretos. OmniRoute puede ser una opción de backend si se instala y configura por separado. No se añadió una URL local por defecto ni credenciales.

## OpenCode

Repositorio revisado: https://github.com/anomalyco/opencode

OpenCode es un agente de programación de código abierto que se ejecuta en el entorno del desarrollador y puede trabajar con repositorios y modelos configurados. Puede utilizarse localmente para revisar tareas y proponer cambios; no se ejecuta dentro de una simple edición de archivos mediante la conexión de GitHub de esta sesión. OmniRoute documenta integración con OpenCode, pero ambos deben instalarse/configurarse en el equipo o servidor del operador.

## Qué se ha aplicado en English Studio

- Catálogo de 65 perfiles especializados de enseñanza y enrutador por intención.
- El coordinador selecciona hasta tres perfiles por consulta y combina sus instrucciones en una sola petición al motor IA actual. No son 65 modelos independientes ni 65 llamadas paralelas.
- Pruebas unitarias del número de perfiles, unicidad de IDs, selección por tema y fallback general.
- La interfaz explica esta arquitectura para no confundir perfiles especializados con agentes autónomos.

## Límites y seguridad

- No se promete uso ilimitado ni inferencia gratuita permanente.
- No se almacenan claves en el frontend o en el repositorio.
- No se afirma que SuperClaude, OmniRoute u OpenCode estén instalados en el dispositivo del usuario.
- El motor de tutor actual sigue dependiendo del proveedor de IA configurado en el navegador; la migración a backend seguro continúa pendiente.
