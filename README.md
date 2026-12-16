# DevStudio AI v1.1

Glass UI, HTML/CSS/JS editor, live preview, multi-provider AI fallback, AI file-edit proposals and Android debug APK workflow.

## AI providers
Server secrets (never frontend):
- GEMINI_API_KEY
- GROQ_API_KEY
- OPENROUTER_API_KEY
- AI_PROVIDER_ORDER=gemini,groq,openrouter
- Optional model variables: GEMINI_MODEL, GROQ_MODEL, OPENROUTER_MODEL
- DEVSTUDIO_ACCESS_CODE
- ALLOWED_ORIGIN=https://saidolimxon999.github.io

Each provider has a separate adapter under server/providers/. If one fails, the backend tries the next configured provider. Free access, model availability and rate limits depend on each provider/account. GitHub Pages hosts only the frontend; deploy the Node server separately and set secrets in its private environment settings. Frontend endpoint must end in /api/chat.

## AI file editing
AI can suggest complete replacements for index.html, styles.css and script.js. The user must click “Takliflarni qo‘llash” before changes are written to the editor and live preview.

## Web testing
HTML/CSS/JS can be previewed in the isolated iframe. Other language compile/test runners are not yet included.

## Android APK
GitHub Actions workflow: Actions → Build DevStudio Android APK → Run workflow. After a successful run, download the devstudio-ai-debug-apk artifact. This is a debug APK for testing; release signing is not configured.

## Security
Never put provider API keys in HTML, JS, APK or GitHub. Keep them only in backend environment secrets. Check AI code proposals before applying. Free plans have quotas and can change; do not enable paid billing without a parent/guardian's help.

## Local
npm install; npm run start. Backend: npm run backend.
