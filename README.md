# DevStudio AI v1.2

DevStudio AI is a static frontend hosted on GitHub Pages. It includes an HTML/CSS/JavaScript editor, sandboxed live preview, local project storage, and direct Gemini API integration.

## Gemini API
1. Open **Profil → API kalitlarim**.
2. Create a key in Google AI Studio and paste it into the API key field.
3. Select a Gemini model and save. The app checks the key directly with Google's API.
4. The AI assistant sends requests directly to the Gemini API. No DevStudio backend, Render service, server URL, or access code is required.

**Security note:** Gemini keys are stored in this browser's local storage and sent directly from the browser to Google. Anyone with access to the same browser profile may be able to access the key. Use a dedicated key, restrict it in Google AI Studio where possible, and do not share the device profile.

## AI roles and edits
The app presents 30 specialist roles coordinated through the selected Gemini model. These are task roles, not 30 separately hosted AI models. The AI can propose complete HTML, CSS and JS file replacements; review and apply the proposed changes in the editor.

## Preview limits
The preview runs HTML/CSS/JS in a sandboxed iframe. Phone/desktop selection changes the preview viewport; it is not a full Android or Windows emulator. Python, Java, Kotlin, C++, SQL, PHP, C# and TypeScript do not yet have dedicated compiler/runtime integrations.

## Backend services
The Render backend in `server/` provides authenticated GitHub repository diagnosis, safe AI Auto-Fix through a Pull Request, AI icon generation, and Android APK build dispatch. Configure `DEVSTUDIO_ACCESS_CODE`, `GITHUB_TOKEN`, and at least one server-side AI provider key in Render Environment. Never put these secrets in the frontend or chat. The frontend uses the Render URL and access code configured under Profile → Cloud Backend.

The GitHub Auto-Fix endpoint only creates a separate branch and Pull Request; it does not write directly to `main`. Review the diff and CI result before merging.

## Tests and CI
Run `npm install`, `npm test` and `npm run build`. GitHub Actions checks the project tests and production frontend build.

## Android
The APK builder sends the current HTML/CSS/JS project to the authenticated backend, which dispatches `.github/workflows/build-apk.yml` and returns the generated debug APK. Release signing and Play Store publishing are not configured.

## Local development
```sh
npm install
npm run start
```

## Claude + Blender 3D Studio (Android-controlled cloud worker)

The **3D Studio · Blender** page lets an Android browser/PWA ask the existing Anthropic Claude provider to produce a constrained scene description. An isolated Blender worker builds a .blend project, exports .glb, renders a PNG preview, and packages the outputs into a ZIP. The worker accepts declarative scene data only; it does not execute Python supplied by the model.

### Deploy
1. Create/update the Render services from render.yaml. The Blender Docker worker uses a paid Starter service because Blender rendering needs more memory and CPU than the free backend tier.
2. Copy the worker service's public HTTPS URL into BLENDER_WORKER_URL on the devstudio-ai-backend service.
3. Set the same long random secret as BLENDER_WORKER_TOKEN on both services. Keep it in Render Environment only; never put it in the frontend or GitHub source.
4. Redeploy both services. Keep the existing backend URL configured in APK Studio.
5. In APK Studio, save a working Anthropic API key in Profil → API provayderlar. Open 3D Studio · Blender, check the connection, describe a model, and generate it.

The Render Blueprint marks the URL and shared token as manual secrets because the worker URL is assigned after Render creates the service. Until both environment variables are configured and the worker is deployed, the 3D page correctly reports that cloud rendering is not ready.

### Output and limits
The ZIP contains scene.glb for game-engine import, scene.blend for Blender editing, preview.png, and manifest.json. This first integration builds scenes from validated Blender primitives and materials; it does not yet download third-party models or run arbitrary scripts.
