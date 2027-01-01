# Deploy the DevStudio AI backend

1. Create/sign in to a Render account (ask a parent/guardian to help with account or billing settings if needed).
2. In Render, choose **New → Blueprint** and connect this GitHub repository.
3. Render reads the root `render.yaml` and creates the Node web service. It generates `DEVICE_TOKEN_SECRET` and `API_KEYS_ENCRYPTION_KEY` automatically.
4. Add the secret values marked as required in Render's environment screen:
   - Create a PostgreSQL database in Render and set its internal connection string as `DATABASE_URL` on the web service. The encrypted API vault requires this database.
   - At least one provider key: Gemini, Groq or OpenRouter. Provider keys are optional until that provider is selected.
5. Deploy and wait until the service is healthy. Copy the HTTPS service URL. The API key vault now issues a signed per-device token automatically; users do not type an access code or backend URL.
6. Set the deployed backend URL in the frontend build configuration as `window.DEVSTUDIO_BACKEND_URL` (or update the fallback URL in `src/app.js`) before publishing the frontend. The existing fallback is only a placeholder until the Render service is deployed.
7. The health endpoint is `https://YOUR-SERVICE.onrender.com/health`. It reports provider names and whether a key is configured, never the key itself.

Important:
- Never put provider API keys in the frontend, GitHub files, APK, screenshots or this chat.
- The free hosting tier may sleep when idle; the first request can take time. Check the provider's current plan and billing details before selecting a paid option.
- This Render blueprint is a deployment template, not proof that a live backend has been deployed. A GitHub account owner must authorize the hosting connection and enter secrets privately.
- The current repository is public, so backend source files are visible. Only the server-side environment values remain private. Device tokens are signed by the server and scoped to a browser-generated device ID; clearing browser storage creates a new vault identity. For confidential backend source code, move it to a separate private repository and configure the hosting service to deploy from that repository.
