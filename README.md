# Dynamic Scrapbook Birthday Website
Change `BIRTH_DATE` in `src/config.js` — nothing else. Photos: `assets/photos/` + `src/data/photos.js`.
Preview any moment: `index.html?now=2026-12-25T09:00:00` (shows the birthday celebration).
Run locally: `npx serve .` (ES modules need http). Deploy: push to GitHub → Vercel (static, no build).
Tests: `node tests/dateEngine.test.mjs`
