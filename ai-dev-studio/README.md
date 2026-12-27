# AI Dev Studio
Panel inicial para controlar OpenCode desde el navegador del teléfono. ECC se instala como configuración de habilidades de OpenCode (compatibilidad según versión); OmniRoute se configura como proveedor de modelos en OpenCode. No incluye las herramientas ni claves, ni acceso automático a GitHub.

## Inicio local
Requiere Node.js 20+ y OpenCode instalado. En una terminal, inicia OpenCode en el directorio del proyecto que quieres editar:
`opencode serve --hostname 127.0.0.1 --port 4096`
En otra terminal, dentro de ai-dev-studio:
`node server.mjs`
Abre http://127.0.0.1:8080 en la computadora. El servidor escucha solo en localhost. Para el teléfono, usa una conexión privada autenticada (por ejemplo, una VPN privada con proxy HTTPS) configurada por ti. No expongas OpenCode ni este panel directamente a Internet: permiten ejecutar código. Mantén las credenciales en el servidor, nunca en el navegador ni en GitHub.

## Estado
Prototipo: envía mensajes a OpenCode y muestra su respuesta. ECC y OmniRoute requieren instalación y configuración por separado; no se han probado aquí. No hay terminal remota ni publicación automática. Los modelos gratuitos tienen cuotas.