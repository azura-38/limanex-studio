# LIMANEX Studio — December 2026 Remaining Limitations

**Date:** 28 December 2026  
**Branch:** `fix/dec-2026-compliance-remediation`

This report clearly separates completed repository engineering from external, legal, and credential-gated tasks that remain outside this codebase.

## 1. Completed in Code & Verified Locally

- Self-hosted all 5 font families (`Bricolage Grotesque`, `Figtree`, `JetBrains Mono`, `Instrument Sans`, `IBM Plex Mono`) in `assets/fonts/` with full Turkish `latin-ext` support; removed every Google Fonts CDN reference and tightened `vercel.json` CSP.
- Generated and integrated the new official LIMANEX wordmark (light & dark variants), standalone blue gradient interwoven X emblem, favicons, app icons, and Open Graph image.
- Corrected VitaCase v1.2.1 and Meowoirs v1.2 legal documents (consistent individual developer identity, conditional iOS wording, KVKK Art. 12/5, updated 2024 KVKK Art. 9 naming Google LLC / Sentry / RevenueCat without false compliance claims, GDPR Art. 33–34 72-hour + high-risk distinction).
- Added `/website-privacy` (TR KVKK m. 10 + EN), `/terms` (site-wide Terms of Use), `/legal-notice` (EN/TR Imprint & Künye), and `/about`, fixing `/terms` routing so it no longer serves Meowoirs terms.
- Corrected `/cookies` accuracy and added accessible privacy/KVKK links immediately before Submit on `/contact`.
- Synchronized `<head>`, `<header>`, mobile menu, and 3-column `<footer>` (incl. Google Play trademark notice) across all 11 standalone legal HTML documents.
- Replaced the web contact form and removed `/api/contact` in favor of direct email contact (`limanexsoftware@outlook.com`) with on-page EN/TR legal notices and warnings on `/contact`.
- Generated 10 verbatim official legal PDFs under `public/legal-pdfs/` and linked them from Legal Center, VitaCase, and Meowoirs pages.

## 2. Remaining External / Blocked Items

| Item | Status | Reason | Required Action |
| :--- | :---: | :--- | :--- |
| **Contact method (`/contact`)** | **CLOSED** | Web contact form and `/api/contact` serverless endpoint intentionally removed; replaced with direct email contact and on-page EN/TR legal notices & warnings. | None required for email delivery. |
| **Official written notification address & tax/MERSİS/KEP** | **BLOCKED** | Cannot be invented safely; not present in repository | Owner must supply confirmed values (or confirm individual status with lawyer). See `docs/REQUIRED_OWNER_INPUTS.md`. |
| **AdMob publisher ID verification** | **BLOCKED** | Discrepancy between 23 Nov report (`pub-587701117866406`) and repo (`pub-5877011177866406`) | Owner must verify exact 16-digit ID inside Google AdMob console. |
| **KVKK m. 9 Standard Contractual Clauses & 5-business-day Board filing** | **BLOCKED** | Requires legal signatures and regulatory filing with KVKK Board | Complete externally for Google LLC, Functional Software, Inc. (Sentry), and RevenueCat Inc. Track in `docs/EXTERNAL_LEGAL_ACTION_CHECKLIST.md`. |
| **Domain-based email mailboxes** (`support@limanexstudio.com`, `privacy@limanexstudio.com`) | **BLOCKED** | Mailboxes not verified as created | Create & verify DNS/MX mailboxes before setting `VITE_CONTACT_EMAIL` / `VITE_PRIVACY_EMAIL`. |
| **Google Play Data Safety & VitaCase mobile Sentry/Firebase audit** | **BLOCKED** | Outside website repository | Verify `sendDefaultPii = false`, `beforeSend`, and Play Console declarations inside the mobile app repositories. |
| **Production deployment** | **READY** | Merged & pushed to `main` for Vercel auto-deployment | Verify live deployment at `https://limanexstudio.com/`. |
