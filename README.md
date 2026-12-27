# DevStudio AI v1.2

Glass-style public frontend, HTML/CSS/JS editor, isolated live preview, AI code proposals, Node backend adapters and Android debug APK workflow.

## AI backend deployment
GitHub Pages serves only the public frontend. The Node backend must be deployed separately to a Node.js host with HTTPS. Configure these values in that host's private environment/secrets panel; never commit live credentials:
- `GEMINI_API_KEY` and optional `GEMINI_API_KEY_2`
- `GROQ_API_KEY` and optional `GROQ_API_KEY_2`
- `OPENROUTER_API_KEY` and optional `OPENROUTER_API_KEY_2`
- `DEVSTUDIO_ACCESS_CODE` (long random secret)
- `ALLOWED_ORIGINS=https://saidolimxon999.github.io`
- `AI_PROVIDER_ORDER=gemini,groq,openrouter`
- Optional provider model variables and `PORT`

The frontend AI settings need the backend `/api/chat` URL and the separate access code. Provider keys must never be entered in the website or packaged APK. Do not share the access code publicly. Health check: `GET /health`.

## AI roles and edits
The backend includes 30 specialist roles. The orchestrator scores the request and runs up to 8 relevant roles as parallel model calls through the configured provider(s); users still work in one chat. These are role-specialized tasks using your configured model provider, not 30 separately hosted AI models. Image/video/audio roles can only perform real analysis or generation when the selected provider/model and request payload support those modalities. The AI can propose complete HTML, CSS and JS file replacements. Review proposals and click “Takliflarni qo‘llash” to apply them.

## Current preview limits
The preview runs HTML/CSS/JS in a sandboxed iframe. The phone/desktop selector changes the preview viewport; it is not a full Android or Windows emulator. Python, Java, Kotlin, C++, SQL, PHP, C# and TypeScript do not yet have dedicated compiler/runtime integrations.

## Tests and CI
Run `npm install`, `npm test` and `npm run build`. The DevStudio CI workflow runs backend security tests and the production frontend build on pushes and pull requests.

## Android
The Build DevStudio Android APK workflow creates a debug APK artifact. A successful debug build is for testing; release signing, Play Store publishing and a production signing key are not configured.

## Security notes
The backend includes origin checks, a shared access-code gate, bounded request bodies, basic per-IP throttling and generic provider errors. The current in-memory limiter is per-process only; use a shared limiter before scaling. A shared access code is not full user authentication. The backend source currently remains in this public repository; move `server/` to a private repository if source confidentiality is required. Public frontend source is necessarily visible.

## Local development
`npm install`
`npm run start`
`npm run backend`
