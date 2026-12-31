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

## Features requiring a build service
Cloud APK compilation and server-side GitHub repository diagnosis were removed with the backend. Local editing, browser preview, Gemini AI assistance, and the local SVG app-icon generator remain available.

## Tests and CI
Run `npm install`, `npm test` and `npm run build`. GitHub Actions checks the project tests and production frontend build.

## Android
The separate Android workflow may create a debug APK artifact for testing. Release signing and Play Store publishing are not configured.

## Local development
```sh
npm install
npm run start
```
