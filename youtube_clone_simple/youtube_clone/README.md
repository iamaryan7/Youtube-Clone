# YouTube UI Clone

A responsive, front-end-only YouTube-inspired demo built with **HTML, CSS and Vanilla JavaScript**.

## Features
- YouTube-inspired home page and responsive layout
- Search videos and filter by category
- Video thumbnails and embedded YouTube player
- Add/paste YouTube video or Shorts URLs
- Shorts section
- Subscriptions section
- Library, saved videos, watch history and liked videos
- Like, subscribe and save buttons
- Guest sign-in demo
- Optional Google sign-in integration point
- Local browser storage (`localStorage`)

## Run
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For best results, run with VS Code Live Server.

No backend, Firebase, Gemini API, database, or YouTube Data API key is used.

## Important limitations
- This is an independent UI demo, not the real YouTube service.
- Videos play through YouTube's official embedded player. Some videos may refuse playback if the owner has disabled embedding, or due to age/region/account restrictions.
- Like, Subscribe, Save, Library and History are local demo features stored only in this browser. They do not change your real YouTube account.
- Adding a URL does not fetch official video title/channel metadata. You can enter a title and channel yourself.
- The included sample video IDs are demo examples; availability may change.

## Google / Gmail sign-in
Real Google sign-in requires a Google OAuth **Web Client ID**. This is not a Gemini API key, but it must be created in Google Cloud Console:
1. Create/select a Google Cloud project.
2. Configure the OAuth consent screen.
3. Create an OAuth Client ID of type **Web application**.
4. Add your local development origin (for example `http://localhost:5500`) to Authorized JavaScript origins.
5. Copy the Client ID.
6. In `app.js`, replace `YOUR_GOOGLE_OAUTH_CLIENT_ID` with your Client ID.
7. Serve the folder from the authorized origin (VS Code Live Server is suitable), then reload.

This front-end-only demo reads the Google ID token to display the signed-in profile. It does **not** securely verify the token on a server, so do not use this as production authentication. Production apps should verify Google ID tokens on a trusted backend.

## Project files
- `index.html` — page structure
- `style.css` — responsive styling
- `app.js` — demo data and interactions
