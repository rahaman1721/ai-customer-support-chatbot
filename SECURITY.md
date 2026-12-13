# Security Policy — Moon Bot AI Support Proxy

- **Server-Side Key Isolation:** `GROQ_API_KEY` runs exclusively inside the Node.js proxy service (`POST /api/chat`) and never ships in the Vite client bundle.
- **CORS & SSE Controls:** Origin checks, request size validation, and streaming abort handling protect backend endpoints from token exhaustion and cross-origin abuse.
- **Reporting:** Report issues responsibly to `rahaman171920@gmail.com`.
