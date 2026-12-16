# DevStudio AI — public frontend / protected backend

## Deployment topology
- Public frontend: GitHub Pages at `https://saidolimxon999.github.io/Apk-studio/`.
- Protected Node API: separately hosted HTTPS service, with a ready-to-use Render Docker blueprint.
- Provider credentials and the backend access code: hosting environment secrets only.

## Request flow
1. Browser loads the static frontend.
2. User enters the backend HTTPS `/api/chat` URL and its access code.
3. Frontend sends the project source and task to the Node API.
4. Backend checks exact allowed origins, access code, body size and per-process request rate.
5. The configured provider adapters are tried in order.
6. The backend returns AI text and proposed HTML/CSS/JS changes. The user reviews and applies proposals.

## Deployment files
- `server/Dockerfile`: minimal Node 22 container.
- `render.yaml`: Render Blueprint with secret fields marked `sync: false`.
- `server/DEPLOY.md`: deployment steps and frontend connection instructions.
- `.env.example`: local variable names and safe placeholders only.

## Required server environment
- `DEVSTUDIO_ACCESS_CODE`: long random access code.
- `ALLOWED_ORIGINS`: comma-separated exact HTTPS origins.
- At least one provider key: `GEMINI_API_KEY`, `GROQ_API_KEY`, or `OPENROUTER_API_KEY`.
- Optional backup keys, model names, `AI_PROVIDER_ORDER`, `PORT`, and `APP_PUBLIC_URL`.

## Security controls
- Exact Origin allowlist and CORS response headers.
- Constant-time comparison for the shared access code.
- JSON body size limit and malformed JSON handling.
- Bounded per-IP in-memory rate limiting; it is per process and is not suitable for multi-instance scaling.
- Does not trust arbitrary client-supplied `X-Forwarded-For`.
- Generic provider/server errors; provider errors and secrets are not returned to the browser.
- AI file edits are proposals and require manual user approval.

## Verification
Run `npm install`, `npm test` and `npm run build`. GitHub Actions runs the backend smoke tests and production frontend build. The Android workflow separately creates a debug APK artifact.

## Remaining production work
- Deploy the Render service and enter secrets privately; this requires the repository owner to authorize Render.
- Replace in-memory throttling with a shared store before scaling.
- Add persistent, privacy-conscious audit logging, stronger user/session authentication and dependency/secret scanning.
- Audit all historical commits for accidentally committed credentials.
- Keep the backend source in a private repository if source confidentiality is required. This repository is public.
- Obtain an external security review before public production use.

## Important limits
A public frontend cannot hide HTML/CSS/JS shipped to browsers. The preview is a sandboxed web preview, not a native Android or Windows emulator. The 20 specialist roles are logical reviewers coordinated by one AI request, not 20 separate independent agents.
