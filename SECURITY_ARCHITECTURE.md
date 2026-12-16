# DevStudio AI — private backend / public frontend architecture

## Target layout
- Public frontend: GitHub Pages (HTML/CSS/JS only; no provider secrets).
- Private backend: a separately deployed Node.js service on HTTPS.
- Provider credentials: hosting platform environment secrets only.
- Repository: frontend can remain public; backend source may remain in the repo, but never commit live secrets. For stronger source confidentiality, move server/ to a private repository.

## Request flow
1. Browser loads the public static frontend.
2. User enters the backend HTTPS URL and a backend access code.
3. Frontend sends project source and task to POST /api/chat.
4. Backend checks the Origin allowlist, access code, payload size and request rate.
5. Backend calls configured AI providers in the chosen order. A provider failure falls through to the next configured provider/key.
6. Backend returns proposed HTML/CSS/JS changes. The user reviews and applies them manually.

## Required server environment
- GEMINI_API_KEY / GEMINI_API_KEY_2
- GROQ_API_KEY / GROQ_API_KEY_2
- OPENROUTER_API_KEY / OPENROUTER_API_KEY_2
- DEVSTUDIO_ACCESS_CODE (long random value; store only in hosting secrets)
- ALLOWED_ORIGINS (comma-separated exact HTTPS origins, e.g. https://saidolimxon999.github.io)
- AI_PROVIDER_ORDER, PORT and optional model variables

Do not put provider keys, access codes, service-account credentials or hosting secrets in GitHub Pages files, localStorage, APK assets, screenshots or commits. Configure secrets in the backend host dashboard. Never paste secrets into chat.

## Deployment separation
GitHub Pages is static hosting and cannot run this Node server. Deploy the server folder to a Node-compatible host with HTTPS, set the environment secrets there, then enter its /api/chat URL in DevStudio AI settings. Keep the public site on GitHub Pages.

## Security controls in this revision
- Exact Origin allowlist and CORS response headers.
- Access code comparison using timingSafeEqual.
- Request-size limit and JSON validation.
- Per-source-IP in-memory rate limit with bounded map cleanup.
- Does not trust X-Forwarded-For supplied by clients.
- Generic provider/server errors; no provider error text returned to browser.
- No-store and basic response security headers.
- AI changes are still proposals and require user approval.

## Remaining production requirements
- Put the backend behind a trusted reverse proxy or managed platform; if using a proxy, configure trusted client IP handling at the platform layer rather than trusting arbitrary X-Forwarded-For.
- Replace in-memory rate limiting with a shared Redis/database limiter before horizontal scaling.
- Add persistent audit logs without logging credentials or full source code.
- Add automated dependency/security scanning, tests, secret scanning and a production build pipeline.
- Add user identity/session management if multiple users will access the backend. A shared access code is a basic gate, not full user authentication.
- Review provider terms and quotas; backup keys must belong to the same authorized owner/project as permitted by provider policy.
- Run an external security review before public production use.

## Important limits
A public frontend cannot hide its shipped JavaScript or HTML from visitors. The goal is to keep provider credentials and privileged server operations off the public client. A responsive preview is not a real Android/Windows emulator.
