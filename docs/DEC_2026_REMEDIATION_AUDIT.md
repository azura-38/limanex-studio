# LIMANEX Studio — December 2026 Compliance Remediation Baseline Audit

- **Repository:** `azura-38/limanex-studio`
- **Production branch:** `main` (untouched)
- **Feature branch:** `fix/dec-2026-compliance-remediation`
- **Base commit (HEAD):** `7a9d12e` (`feat(legal): align Meowoirs legal v1.2, GDPR notice, liability terms, and marketing copy`)
- **Audit PDF reference commit:** `8691515` (3 commits behind current `main`)
- **Framework & hosting:** Vite 6 + React 19 + TypeScript 5.7 + Astryx v0.7.17 + Vercel (`cleanUrls: true`)
- **Audit date:** 28 December 2026

## 1. Pre-Existing Uncommitted User Changes Preserved

The working tree contained in-progress **VitaCase v1.2.1-2026-12** updates when remediation started. All of these files were preserved untouched on the feature branch and built upon with targeted fixes only:

- Modified: `disclaimer/vitacase.html`, `privacy/vitacase.html`, `terms/vitacase.html`, `public/sitemap.xml`, `scripts/postbuild.mjs`, `src/pages/LegalCenterPage.tsx`, `vercel.json`, `vite.config.ts`
- Added (untracked): `legal/vitacase.html`, `gdpr/vitacase.html`, `kvkk/vitacase.html`
- Untracked workspace items explicitly left untouched and NOT committed: `website-reference/`, `Limanex-Studio-Guncel-Denetim-Raporu-2026-12-27.pdf`

## 2. Baseline Typecheck

- `npm run typecheck` (`tsc --noEmit`): **PASS** (0 errors)

## 3. Starting Status of Every Audit Finding

| Priority | Finding | Baseline Status | Notes |
| :---: | :--- | :---: | :--- |
| P1 | Google Fonts external CDN (19/21 HTML + `legal-styles.css`) | **OPEN** | 20 HTML files + `src/legal/legal-styles.css:1` referenced `fonts.googleapis.com` / `fonts.gstatic.com`. No `assets/fonts/` directory existed. |
| P2 | VitaCase identity, conditional iOS Keychain, KVKK m. 12/5, KVKK m. 9 | **PARTIAL** | v1.2.1 working-tree files updated SDK table & KVKK m. 9 notice, but lacked `Hakkı Burak Özkan` identity consistency, explicit conditional iOS wording, KVKK m. 12/5 breach section, RevenueCat/Sentry/Google Art. 9 full wording, GDPR Art. 33–34 72h rule, and complete `<head>`/`mobile-nav` metadata on 4 new VitaCase HTML pages. |
| P3 | Meowoirs KVKK m. 12/5 & GDPR Art. 33 (72-hour) | **OPEN** | `kvkk/meowoirs.html` lacked Art. 12/5 breach section; `gdpr/meowoirs.html` Section 8 lacked explicit 72-hour Art. 33 phrasing and Art. 34 high-risk distinction. |
| P4 | Website Privacy Notice (TR KVKK m. 10 + EN), `/contact` link, `/cookies` accuracy | **OPEN** | `/cookies` existed (EN) with inaccurate "Figtree self-hosted" statement; no `/website-privacy` page; no disclosure link above Submit on `/contact`. |
| P5 | Site-wide `/terms`, `/legal-notice`, `/about` & `/terms` routing | **OPEN** | `vercel.json` & `vite.config.ts` rewrote `/terms` → `/terms/meowoirs.html`. No site-wide Terms, Legal Notice/Künye, or `/about` page. |
| P6 | Legal HTML footer sync & Google Play trademark notice | **OPEN** | VitaCase & Meowoirs legal HTML footers differed and omitted `/cookies`, `/website-privacy`, `/terms`, `/legal-notice`, `/support`, and Google Play trademark notice. |
| P7 | Vercel serverless contact API (`/api/contact`) & `.env.example` | **OPEN** | `/contact` only built a `mailto:` draft; no `/api/contact` endpoint or `.env.example`. |
| P8 | AdMob ID discrepancy (`pub-587701117866406` vs `pub-5877011177866406`) & Play Data Safety checklist | **BLOCKED (external verification)** | Requires owner check in AdMob & Play Console. Repository value kept unchanged. |
| P9 | Legal Center downloadable PDF packages | **OPEN** | No `public/legal-pdfs/` files or download links in `LegalCenterPage.tsx`, `VitaCasePage.tsx`, or `MeowoirsPage.tsx`. |
| P10 | Domain email readiness (`limanexsoftware@outlook.com` fallback) | **OPEN** | Hardcoded email constant in `src/data/studioData.ts`. Needs env-configurable centralization without activating unverified domain mailboxes. |
| Brand | New official LIMANEX logo & blue interwoven X emblem integration | **OPEN** | User supplied transparent 2000×2000 PNGs for full wordmark and standalone blue interwoven X emblem. |
