# Limanex Studio — Product Context

- **Studio:** Limanex Studio (`https://limanexstudio.com`)
- **Publisher / Contact:** LIMANEX (`limanexsoftware@outlook.com`)
- **Platform Status:** Android apps live on Google Play; iOS planned.

## Products

1. **VitaCase** (`com.limanex.vitacase`)
   - Personal encrypted medical vault for Android 8.0+.
   - Stores blood test PDFs, lab reports, imaging summaries, and prescriptions locally as original files using hardware-backed Android Keystore `AES-256-GCM` encryption (no OCR parsing, no automated medical diagnosis, no remote cloud account).
   - Includes offline daily medication reminders & stock counts, a dedicated saved doctors directory, optional 6-digit PIN + biometric lock (`local_auth`), and emergency/blood type details.
2. **Meowoirs** (`com.limanex.meowoirs`)
   - Offline-first cat memory journal and relationship diary for Android 8.0+.
   - Separate profiles for indoor companion cats and neighborhood street cats, photo journaling via Android Photo Picker, and dual mood reflections (cat + human) stored locally in Room SQLite.
3. **Block Dimension**
   - Spatial 3D puzzle game currently in development, targeting steady 60 fps native mobile performance and calibrated tactile interaction.
4. **AI Initiative (Phase 1)**
   - Internal R&D focused on local, on-device, opt-in assistive workflows. Current shipped apps (VitaCase and Meowoirs) remain manual, local, and free of background AI processing.

## Legal Integrity

The six legal document HTML files (`privacy/vitacase.html`, `privacy/meowoirs.html`, `terms/vitacase.html`, `terms/meowoirs.html`, `disclaimer/vitacase.html`, `disclaimer/meowoirs.html`) are canonical legal records whose prose and DOM structure must remain verbatim across design updates.
