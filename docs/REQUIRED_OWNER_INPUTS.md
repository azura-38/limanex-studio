# Required Owner Inputs — LIMANEX Studio

**Status:** BLOCKED (manual owner input or external console verification required)  
**Last Updated:** 28 December 2026

None of the items below can be safely invented or inferred from source code. Do not publish unverified addresses, tax IDs, MERSİS numbers, KEP addresses, or unactivated domain email addresses.

## 1. Missing Legal & Identity Inputs

| # | Required Input | Current Repository State | Where It Applies | Action Required |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Official Written Notification Address** (Mahalle / Sokak / No / İlçe / İl / Posta Kodu) | Explicit placeholder (`[Official Written Notification Address — Pending Owner Confirmation]`) | `privacy/vitacase.html`, `terms/vitacase.html`, `kvkk/vitacase.html`, `gdpr/vitacase.html`, `kvkk/meowoirs.html`, `src/pages/WebsitePrivacyPage.tsx`, `src/pages/LegalNoticePage.tsx` | Provide exact address to publish (or confirm mailbox/office address with a lawyer for privacy). |
| 2 | **Legal Status** (Individual developer / sole proprietorship / company) | Individual Developer (**Hakkı Burak Özkan**; LIMANEX brand/studio only; no registered company) | All legal documents & `/legal-notice` | Confirm if still individual developer or if a company/sole proprietorship has been registered. |
| 3 | **Tax Number** (if applicable) | Omitted / placeholder | `/legal-notice`, KVKK/ETK notices | Provide only if registered and legally required. |
| 4 | **MERSİS Number** (if applicable) | Omitted / placeholder | `/legal-notice`, ETK notices | Provide only if registered as a commercial entity. |
| 5 | **KEP Address** (if applicable) | Omitted / placeholder | `/legal-notice`, KVKK Art. 13 formal application notice | Provide only if activated. |
| 6 | **Actual AdMob Publisher ID** | See Section 2 below | `public/app-ads.txt`, `public/ads.txt` | Verify exact 16-digit ID inside Google AdMob console. |
| 7 | **Domain-Based Email Mailboxes** (`support@limanexstudio.com`, `privacy@limanexstudio.com`) | **NOT activated**; active fallback stays `limanexsoftware@outlook.com` | `src/data/studioData.ts`, `.env.example` | After creating and testing mailboxes, set `VITE_CONTACT_EMAIL` / `VITE_PRIVACY_EMAIL` in Vercel and rebuild. |
| 8 | **KVKK m. 9 Standard Contractual Clause (SCC) Status** | Not executed / not notified | `privacy/vitacase.html`, `kvkk/vitacase.html`, `kvkk/meowoirs.html` | Track inside `docs/EXTERNAL_LEGAL_ACTION_CHECKLIST.md`. |
| 9 | **KVKK Board 5-Business-Day Notification Status** | Not completed | `docs/EXTERNAL_LEGAL_ACTION_CHECKLIST.md` | Must be filed within 5 business days of SCC signature with documentary receipt. |
| 10 | **Third-Party DPA Confirmation** | Not verified | Google LLC, Functional Software, Inc. (Sentry), RevenueCat Inc. | Confirm active DPA acceptance inside each vendor dashboard and archive copies. |

## 2. AdMob Publisher ID Discrepancy Verification Report

| Item | Value | Length | Occurrences |
| :--- | :--- | :---: | :--- |
| **Previous audit report (23 Nov 2026)** | `pub-587701117866406` | 15 digits | Referenced only in historical PDF audit report (`ca-app-pub-587701117866406~4355156867`). Not present in repository code. |
| **Current repository value (unchanged)** | `pub-5877011177866406` | 16 digits (double `7`) | `public/app-ads.txt:1` (`google.com, pub-5877011177866406, DIRECT, f08c47fec0942fa0`), `public/ads.txt:2` (`google.com, pub-5877011177866406, DIRECT, f08c47fec0942fa0`). Verified by `scripts/postbuild.mjs`. |

- **Verification Status:** `BLOCKED` (requires manual check inside Google AdMob → Settings → Account Information).
- **Note:** Standard Google AdMob publisher IDs are 16 digits, so `pub-5877011177866406` was intentionally left unchanged until confirmed. Do **not** guess.
- **Required Manual Action:** Copy the exact `pub-xxxxxxxxxxxxxxxx` ID from Google AdMob console and compare digit-by-digit against `public/app-ads.txt` and `public/ads.txt`.

## 3. Google Play Data Safety & Health Apps Verification Checklist (External Task)

This checklist **cannot be verified from this website repository**. Complete directly inside Google Play Console for VitaCase (`com.limanex.vitacase`) and Meowoirs (`com.limanex.meowoirs`):

| SDK / Component | Present in VitaCase? | Data Types to Verify in Play Console Data Safety | Code-Level Verification (Mobile Repo) |
| :--- | :---: | :--- | :--- |
| **Firebase Analytics** (Google LLC) | Check mobile repo | App interactions, device/app identifiers, diagnostics | Confirm native auto-collection OFF & opt-in gate; no free-text user/health fields in event params. |
| **Firebase Crashlytics** (Google LLC) | Check mobile repo | Crash logs, diagnostics, Firebase Installation ID | Confirm native auto-collection OFF & opt-in gate; revoke clears unsent reports. |
| **Sentry** (Functional Software, Inc.) | Check mobile repo | Error stack traces, device/OS metadata | Confirm `sendDefaultPii = false`, `beforeSend` scrubs file paths / PDF names / medicine / doctor names, and uninitialized while opted out. |
| **Google AdMob & UMP SDK** | Check mobile repo | Advertising ID (subject to consent), IP address, ad interaction metrics | Confirm fail-closed UMP gating, zero ad requests for active Premium entitlements, and `app-ads.txt` match. |
| **RevenueCat** (RevenueCat Inc.) | Check mobile repo | Purchase history, app-scoped customer ID / subscription entitlement | Confirm no payment card data touches app code; document entitlement sync only. |
| **Google Play Health Apps Declaration** | VitaCase only | Medication & health document organization scope (no diagnosis/medical device claims) | Confirm Play listing matches actual non-OCR encrypted Vault + reminder + saved doctors features. |

## 4. Vercel Environment Variables for `/api/contact`

Configure these in **Vercel Project Settings → Environment Variables** (never commit secrets):

- `RESEND_API_KEY` (Option A — Resend API secret)
- `CONTACT_FROM_EMAIL` (Option A — verified Resend sender address)
- `CONTACT_TO_EMAIL` (Optional — defaults to `limanexsoftware@outlook.com`)
- `CONTACT_WEBHOOK_URL` (Option B — HTTPS webhook URL if not using Resend)
- `ALLOWED_ORIGIN` (Optional — extra preview/staging origin)
- `VITE_CONTACT_EMAIL` / `VITE_PRIVACY_EMAIL` (Optional — set ONLY after domain mailboxes are live and verified)
