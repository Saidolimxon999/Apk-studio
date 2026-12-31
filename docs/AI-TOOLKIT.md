# APK Studio — AI Toolkit additions

This repository's website now includes an AI Toolkit page for a user-configured OpenAI-compatible gateway and a UZCODE code sample panel.

## AI model routing
- FreeLLMAPI and Magpie are separate gateway applications/services; this static website cannot host their native services itself.
- Enter a reachable gateway URL and optional model identifier in AI Toolkit. The URL/model are saved in this browser only.
- Do not paste provider API keys into the website. Configure secrets in the gateway/backend environment.
- Gateway health probe uses `/api/hello`; cross-origin access depends on gateway CORS configuration.
- Image/file attachments already exist in the main AI chat. Actual image/video generation or vision analysis depends on backend and selected model support.

## UZCODE
UZCODE source/interpreter requires its Python or C++ runtime. The website page lets users edit a sample and send it to the AI chat for explanation, correction, or code generation. It is not a browser interpreter yet; a WebAssembly/JavaScript runtime integration is a separate engineering task.

## Preserved features
The APK Studio intro animation, chat, existing project editor, browser preview, simulator and APK build workflow remain in the app.