# من كل محافظة حكاية — Governorates Project

React + Vite + Tailwind CSS website about Egyptian governorates, their landmarks, crafts and famous products (8 governorates, 48 products, 32 landmarks). Arabic (standard Arabic) / English.

## Requirements
- Node.js 18+ and npm

## Run locally
```bash
npm install
npm run dev
```
Then open the local URL Vite prints (usually http://localhost:5173/governorates-3d/).

## Build
```bash
npm run build
```
Output goes to `dist/` (includes `404.html` SPA fallback for GitHub Pages).

## Preview the build
```bash
npm run preview
```

## Deploy (GitHub Pages)
1. `vite.config.js` has `base: '/governorates-3d/'` — change it to your repository name if different (`'/<repo-name>/'`), or `'/'` for a custom domain / root site.
2. Run `npm run build`.
3. Upload the **contents of `dist/`** to the root of the GitHub Pages branch/repo (index.html, 404.html and the assets folder).
4. Enable GitHub Pages in repo Settings > Pages.

Note: card payment fields in the cart are a demo only — no real payment is processed and full card number / CVV are never saved.

## Structure
- `src/` — React source (pages, components, data.js pure data, helpers.js)
- `public/assets/` — all images and the hero video
- `index.html`, `vite.config.js`, `package.json`

> Light downloadable copy: unused old hero videos were removed, the hero video is 1080p instead of 4K, and large images were web-compressed so the whole project fits in one download link. The live site is unchanged.
