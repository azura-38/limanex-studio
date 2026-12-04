# Limanex Studio Website

Multi-page React 19 + TypeScript + Vite website for **Limanex Studio** (`limanexstudio.com`), built on **Astryx (`@astryxdesign/core`)** with a custom `limanex` daylight/dark theme.

## Architecture

- **Framework:** React 19 + TypeScript + Vite Multi-Page App (`vite.config.ts`)
- **Design System:** `@astryxdesign/core@0.7.17` + custom `limanex` theme (`themes/limanex/`, `src/astryx-themes.ts`)
- **Pages (`src/pages/`):** Home (`/`), Apps (`/apps`), VitaCase (`/apps/vitacase`), Meowoirs (`/apps/meowoirs`), Games (`/games`), AI Initiative (`/ai`), Support (`/support`), Press Kit (`/press`), Contact (`/contact`), Cookie Notice (`/cookies`), Data Deletion (`/delete-account`), Legal Center (`/privacy`), and `404` (`/404.html`).
- **Verbatim Legal Pages:** `privacy/vitacase.html`, `privacy/meowoirs.html`, `terms/vitacase.html`, `terms/meowoirs.html`, `disclaimer/vitacase.html`, and `disclaimer/meowoirs.html` are copied verbatim into `dist/` by `scripts/postbuild.mjs` and styled via `dist/styles.css` + `dist/main.js` (`src/legal/`).
- **Static Assets & Root Files:** Self-hosted media under `assets/` and root SEO/compliance files under `public/` (`app-ads.txt`, `ads.txt`, `robots.txt`, `sitemap.xml`, `llms.txt`, `.well-known/security.txt`, favicons).

## Commands

```bash
npm run dev        # Start local Vite dev server
npm run typecheck  # Type-check TypeScript
npm run build      # Build Vite MPA + copy media & verbatim legal pages into dist/
npm run preview    # Preview production dist/ locally
```
