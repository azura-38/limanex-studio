# External Legal Action Checklist — KVKK Article 9 & International Transfers

**Last Updated:** 28 December 2026  
**Scope:** External regulatory, contractual, and legal-counsel actions that **cannot** be completed by editing website source code.

> **Important:** Do not mark any provider as *Signed and awaiting notification* or *Notification completed and evidenced* without dated, signed contracts and official KVKK Board submission receipts archived securely.

## Allowed Lifecycle States

- `Not verified`
- `Documentation prepared`
- `Awaiting signature`
- `Signed and awaiting notification`
- `Notification completed and evidenced`

## Provider Tracking Matrix (KVKK m. 9 — Law No. 7499 2024 Regime)

| Provider | Role & Data Relationship | Transfer Mechanism | Required Contractual Docs | Signature Process | KVKK Board Notification (5 Business Days) | Current Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **Google LLC** (Firebase Analytics, Firebase Crashlytics, Google AdMob / UMP) | Processor / independent controller depending on product (technical diagnostics, consent status, free-tier ad identifiers — zero Vault/journal content) | KVKK m. 9 Appropriate Safeguards (Standard Contractual Clauses) or EU-US DPF / SCC for GDPR | Google Data Processing Amendment / Firebase & Ads Terms + KVKK Standard Contract (Module matching Controller→Processor or Controller→Controller role per Turkish lawyer) | Verify Google vendor DPA acceptance in console; prepare & sign official KVKK Standard Contract template published by KVKK Board | File signed KVKK Standard Contract with KVKK Board within **5 business days** of signature (KVKK m. 9/5; penalty risk under m. 18/1-ç) | **Not verified** |
| **Functional Software, Inc. (Sentry)** | Processor (opt-in error telemetry & sanitized stack traces in VitaCase — zero health records when filtered) | KVKK m. 9 Appropriate Safeguards (Standard Contractual Clauses) | Sentry DPA + official KVKK Standard Contract template (verify US entity signatory) | Download/accept Sentry DPA in organization settings; execute KVKK Standard Contract with authorized signatory | File signed KVKK Standard Contract within **5 business days** of signature | **Not verified** |
| **RevenueCat Inc.** | Processor (subscription entitlement sync, app-scoped customer ID, receipt verification — zero card details, zero Vault/journal content) | KVKK m. 9 Appropriate Safeguards (Standard Contractual Clauses) | RevenueCat DPA + official KVKK Standard Contract template | Accept RevenueCat DPA; confirm counter-signature process for KVKK Standard Contract | File signed KVKK Standard Contract within **5 business days** of signature | **Not verified** |
| **Vercel Inc.** (Website hosting `limanexstudio.com`) | Processor (short-lived edge HTTP access logs, serverless `/api/contact` invocation) | KVKK m. 9 assessment for hosting infrastructure | Vercel DPA | Accept Vercel DPA in team/account settings; confirm with Turkish counsel whether SCC filing is triggered | File within **5 business days** if SCC is executed | **Not verified** |
| **Resend (Optional — only if `/api/contact` uses Resend)** | Processor (transient relay of contact form inquiries) | KVKK m. 9 assessment prior to enabling live email relay | Resend DPA | Accept Resend DPA before setting `RESEND_API_KEY` in Vercel | File within **5 business days** if SCC is executed | **Not verified** |

## Additional External Legal Actions (Require Qualified Counsel)

1. **Attorney review of final legal texts:** Have a bar-registered Turkish KVKK/IT lawyer review `privacy/vitacase.html`, `kvkk/vitacase.html`, `gdpr/vitacase.html`, `terms/vitacase.html`, `kvkk/meowoirs.html`, `gdpr/meowoirs.html`, `website-privacy.html`, `terms.html`, and `legal-notice.html`.
2. **VERBİS obligation assessment:** Confirm whether annual employee/balance-sheet or sensitive-data thresholds apply under Turkish KVKK.
3. **GDPR Art. 27 EU/UK Representative & Art. 37 DPO assessment:** Confirm whether current scale/targeting requires appointing a representative in the EU/EEA or UK.
4. **Mobile repository verification (outside this repo):** Verify `sendDefaultPii = false` and `beforeSend` scrubbing in VitaCase Sentry configuration, and verify native Firebase auto-collection flags stay OFF until opt-in.
5. **Documentary evidence archive:** Store signed DPAs, SCC PDFs, signatures/timestamps, and KVKK Board submission receipts outside the public website repository.
