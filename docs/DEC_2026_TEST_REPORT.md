# LIMANEX Studio — December 2026 Test & Verification Report

- **Date:** 28 December 2026
- **Branch:** `fix/dec-2026-compliance-remediation`
- **Base Commit:** `7a9d12e`

## 1. Automated Commands & Results

| Check | Command | Result | Key Evidence |
| :--- | :--- | :---: | :--- |
| **TypeScript Strict Check** | `npm run typecheck` (`tsc --noEmit`) | **PASS** | 0 errors across `src/`, `themes/`, and `api/`. |
| **Production Build & Postbuild** | `npm run build` (`vite build && node scripts/postbuild.mjs`) | **PASS** | Built in ~15s; 58 required outputs verified; 18 valid binary `wOF2` self-hosted fonts; 10 `%PDF-` legal PDFs; 0 Google Fonts CDN refs across `dist/`; Meowoirs banned-pattern & cross-link checks passed; responsive `.legal-table` `data-label` verified on VitaCase & Meowoirs KVKK/GDPR pages. |
| **Contact API Unit Tests** | `node scripts/test-contact-api.mjs` | **PASS** | 8/8 assertions passed: `GET` → `405`, cross-origin `POST` → `403`, oversized payload → `413`, invalid email → `400`, short message → `400`, honeypot → `400`, unconfigured provider → honest `503 PROVIDER_NOT_CONFIGURED`, rate limiter → `429` on 6th request. |
| **Full Site & Link Verification** | `node scripts/verify-site.mjs` | **PASS** | 27/27 routes resolve cleanly; `/terms` does not rewrite to Meowoirs; CSP excludes Google Fonts; `sitemap.xml` includes all indexable routes & excludes `404`; canonical + OG verified on 28 HTML files; **877 internal `href` links checked with 0 broken links**; 0 hardcoded secrets found. |

## 2. Visual Asset & PDF Inspections

- Visually inspected via `read_file`:
  - `assets/logo-x-mark.png` (512×512 transparent RGBA blue gradient interwoven X) — **PASS**
  - `assets/logo-wordmark-light.png` (1200×209 transparent RGBA dark letters + blue gradient X) — **PASS**
  - `assets/logo-wordmark-dark.png` (1200×209 transparent RGBA `#F2F4F8` letters + original blue gradient X) — **PASS**
  - `public/og-image.png` (1200×630 studio dark Open Graph card with new wordmark) — **PASS**
  - `public/legal-pdfs/VitaCase-KVKK-Aydinlatma-Metni-TR-v1.2.1.pdf` — First render pushed footer onto page 2; tightened `@page` margins & body spacing and regenerated so it fits cleanly on 1 page.
  - `public/legal-pdfs/Meowoirs-GDPR-Privacy-Notice-EN-v1.2.pdf` — Crisp verbatim layout, tables, and logo header — **PASS**.

## 3. Root-Level Public Files Verified

- `robots.txt` — present in `dist/`
- `sitemap.xml` — present, updated with `/about`, `/website-privacy`, `/terms`, `/legal-notice`, VitaCase v1.2.1 routes, excludes `404`
- `404.html` — present, `noindex`, self-hosted fonts
- `manifest.webmanifest` — present
- `app-ads.txt` & `ads.txt` — present (value `pub-5877011177866406` unchanged pending AdMob console confirmation)
- `llms.txt` — present
- `.well-known/security.txt` — present

## 4. Known Non-Blocking Notes

- Vite emits a standard bundle-size warning for `vendor-astryx` (`706.18 kB` min / `232.32 kB` gzip) because Astryx UI primitives are bundled together in `manualChunks`. This is pre-existing and non-fatal.
- Live email delivery for `/api/contact` was **not** tested against Resend/webhook because no provider credentials exist in this environment. It is honestly documented as `PARTIAL` pending Vercel env var setup.
- Nothing was pushed to GitHub or deployed to Vercel production.
