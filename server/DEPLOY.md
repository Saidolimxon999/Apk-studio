# Deploy the DevStudio AI backend

1. Create/sign in to a Render account (ask a parent/guardian to help with account or billing settings if needed).
2. In Render, choose **New → Blueprint** and connect this GitHub repository.
3. Render reads the root `render.yaml` and creates the Docker web service.
4. Add the secret values marked as required in Render's environment screen:
   - `DEVSTUDIO_ACCESS_CODE`: generate a long random value and keep it private.
   - At least one provider key: Gemini, Groq or OpenRouter. Provider keys are optional until that provider is selected.
   - Optional OpenAI-compatible gateway: set `GATEWAY_BASE_URL`, `GATEWAY_API_KEY`, and `GATEWAY_MODEL` (for example FreeLLMAPI `http://HOST:3001/v1`, Magpie `http://HOST:3425/v1`, or a public HTTPS gateway). Set `AI_PROVIDER_ORDER=gateway,gemini,groq,openrouter` to try it first.
   - The gateway URL must be reachable **from the Render backend**, not just from your phone/PC. `localhost`/`127.0.0.1` only points to the backend's own machine. FreeLLMAPI/Magpie running locally needs a secure public tunnel or a backend running on the same computer; do not expose it openly without authentication.
5. Deploy and wait until the service is healthy. Copy the HTTPS service URL.
6. Open the public DevStudio AI site → AI settings. Enter `https://YOUR-SERVICE.onrender.com/api/chat` and the same access code. Save and use **Ulanishni tekshirish**.
7. The health endpoint is `https://YOUR-SERVICE.onrender.com/health`. It reports provider names and whether a key is configured, never the key itself.

Important:
- Never put provider API keys in the frontend, GitHub files, APK, screenshots or this chat.
- The free hosting tier may sleep when idle; the first request can take time. Check the provider's current plan and billing details before selecting a paid option.
- This Render blueprint is a deployment template, not proof that a live backend has been deployed. A GitHub account owner must authorize the hosting connection and enter secrets privately.
- The current repository is public, so backend source files are visible. Only the server-side environment values remain private. For confidential backend source code, move it to a separate private repository and configure the hosting service to deploy from that repository.
