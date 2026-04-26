# My Tasks

A mobile-first todo PWA with Work and Personal tabs, deadlines, and offline support. No backend or database required — data lives in the browser's `localStorage`.

## Features

- **Work / Personal tabs** — separate task lists per context
- **Deadlines** — color-coded: overdue (red), due soon (yellow), upcoming (normal)
- **Add / complete / delete** tasks
- **Installable PWA** — works offline, can be added to home screen on iOS and Android
- **Responsive** — bottom nav + FAB on mobile, top tabs + inline form on desktop

---

## Run locally

This is a pure static site — no build step, no server required.

**Option 1 — open directly in browser**

```bash
open index.html
```

> Note: the service worker (offline support) only activates over `https://` or `localhost`. Opening via `file://` skips it but everything else works fine.

**Option 2 — local dev server (enables service worker)**

Any static server works. Examples:

```bash
# Python
python3 -m http.server 3000

# Node (npx)
npx serve .

# VS Code: use Live Server extension
```

Then open `http://localhost:3000` in your browser.

---

## Project structure

```
index.html          Entry point — markup only, no logic or inline styles
todo.css            All styles — mobile-first, desktop via @media (min-width: 640px)
js/
  store.js          Data layer — CRUD + localStorage persistence
  render.js         Pure DOM builders — list, badges, stats
  app.js            Controller — event binding, sheet/FAB, coordinates store ↔ renderer
manifest.json       PWA manifest — name, theme, icons
sw.js               Service worker — cache-first offline strategy
icon.svg            App icon
```

---

## Install on mobile (PWA)

**iOS (Safari)**
1. Open the deployed URL in Safari
2. Tap the Share button → **Add to Home Screen**

**Android (Chrome)**
1. Open the deployed URL in Chrome
2. Tap the menu → **Add to Home Screen** (or the install banner if it appears)

---

## Deploy

The app is deployed on Vercel. To redeploy after changes:

```bash
git add .
git commit -m "your message"
git push
```

Vercel auto-deploys on every push to `main` if the GitHub repo is connected.

**GitHub:** https://github.com/firstnapat/ai-for-dev

---

## Engineering notes

Code follows the conventions in `claude.md`:

- **SOLID** — each file has one responsibility (store / render / controller)
- **DRY** — lookup tables for deadline status, icons, and sort order; no repeated logic
- **No code smells** — no magic strings, no inline handlers, event delegation throughout
- **Separation of concerns** — HTML is markup only, CSS handles all presentation including tab accent colors via `data-tab` attribute selectors
