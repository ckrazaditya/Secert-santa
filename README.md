# AIONOS Secret Santa — Updated Static Website

## Files
- `index.html` — page structure and participant interface
- `style.css` — responsive festive styling
- `app.js` — fixed 14-person draw, scratch-card reveal, and one-time-per-browser tracking

## Deploy on Vercel
Import the GitHub repository containing these files. Choose Framework Preset **Other**, leave Build Command empty, and set Output Directory to `.`.

## One-time reveal limitation
The reveal state is stored in the browser's `localStorage`. A participant's name is marked as already revealed in that browser after the scratch card is revealed. This does not synchronize across devices, browsers, or private browsing sessions, and users can clear local storage. A static site cannot enforce a secure one-time reveal across all devices; that requires a backend/database.

## Privacy limitation
The fixed assignment map is included in client-side `app.js` and can be inspected by visitors who know how to view source. The scratch card is a presentation effect, not secure secrecy.
