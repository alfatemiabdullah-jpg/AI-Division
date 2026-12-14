# Speak English with AI

A voice-first English speaking practice app by **ABDULLAH TECHNOLOGIES**.

## Current build

- Character selection: Maya, Lina, and Abdullah.
- A dedicated **Start call** button.
- Browser microphone capture and AI audio playback using WebRTC.
- Short-lived Realtime client credentials created by `api/realtime-token.js`.
- The API key field is cleared after the token request; the app does not save the key in local storage.

## Hosting

This project requires a Node.js serverless runtime for the `/api/realtime-token` endpoint. **GitHub Pages alone cannot run this API route.**

Deploy the repository/branch to a serverless host that supports Node.js functions (for example, Vercel). After deployment, open the deployed app over HTTPS and test microphone permission and Realtime API access.

## API key and safety

- Never commit an API key to GitHub or put it in source code.
- Do not paste API keys into chat or screenshots.
- The visitor-provided key is sent to this app's server only to create a short-lived Realtime client secret. The server must not log or store it.
- API usage may incur charges. A parent or guardian must manage the API account, billing, and secret key for a developer under 18.
- Do not publish this as an unlimited public service. Add authentication, rate limits, abuse prevention, privacy terms, and usage controls before public release.

## Important status

The interface and browser WebRTC flow are committed on the `rebuild/speak-english-ai` branch. A successful GitHub commit does **not** mean the hosted app or a real voice call has been tested. Deployment and end-to-end testing are still required.
