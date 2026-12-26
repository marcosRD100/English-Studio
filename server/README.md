# Secure AI backend integration (next stage)

The browser app must never contain provider API keys. When an AI provider is selected:
1. Create a separate server deployment and store keys as server environment secrets.
2. Expose a narrow endpoint such as POST /api/chat.
3. Validate input length, allowed model, and message structure on the server.
4. Add per-user/IP rate limits, request timeouts, and abuse monitoring.
5. Never return secrets or raw provider errors to the browser.
6. Add parental/privacy safeguards before collecting accounts or voice recordings.

No AI provider is configured in this repository yet. Do not commit .env files or API keys.
