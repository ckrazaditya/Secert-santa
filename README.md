# AIONOS Secret Santa — Static Website

## What's included
- `index.html`, `style.css`, `app.js`
- 14 participants and a fixed Secret Santa draw
- Scratch-to-reveal card, name selector, and back button
- Gift budget shown as ₹300

## Deploy free on Vercel
1. Extract this ZIP on your computer.
2. Sign in to https://vercel.com/
3. Choose **Add New → Project**.
4. Import a GitHub repository containing these three files, or use Vercel's supported deployment flow.
5. Framework preset: **Other**; Build Command: leave empty; Output Directory: `.`.
6. Deploy. Share the generated `*.vercel.app` URL with the team.

You can also use Netlify Drop or GitHub Pages for static hosting.

## Important privacy limitation
This is a database-free static site. The draw is fixed and everyone sees the same assignment for their selected name, but the mapping is stored in `app.js`. A technically curious visitor can inspect the source and see all assignments. The scratch effect is for presentation only; it is not a secure private reveal. For genuinely private, one-time reveals, use a backend/database with server-side access controls.

## Editing
Open `app.js` and update the `assignments` object only if you intentionally want to change the draw. Keep every recipient unique and ensure nobody is assigned themselves.
