# Honest Verification & QA Report — Mobeen Strike AR v5.0.0

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**  
**Report Date:** 2026-12-25  
**Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=7`, `versionName=5.0.0`, `minSdk=28`, `targetSdk=35`)  
**Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co`  
**Live Website:** https://mobeen-strike-ar.vercel.app  
**GitHub Repository:** https://github.com/Sardar980/mobeen-strike-ar

---

## 1. Signed Release APK Verification (`PASS`)
- **APK File:** `release/mobeen-strike-ar-v5.0.0-signed.apk` (also copied to `release/mobeen-strike-ar-latest-signed.apk`)
- **Size:** `14,488,845 bytes` (`13.82 MiB`)
- **SHA-256:** `29bfb96052ff3bcc3b1c7bd80b60733d5a1cdac5d71cd1e80204be8b536597b8`
- **APK Signature (`apksigner verify --print-certs`):** **PASS** — Preserved release keystore (`CN=Sardar Mobeen`, cert SHA-256 `85e69a0c399be5899031eca5ade9fad8179f0d47c5be93541d1a579f50c13987`), supports seamless in-place upgrade over v1–v4.
- **Manifest & Optional Hardware Audit (`aapt2 dump badging`):** **PASS** — `camera`, `camera.ar`, `camera.autofocus`, `location`, `microphone`, and `sensor.gyroscope` are all `uses-feature-not-required`. Permissions are requested strictly on-demand (never at startup).

---

## 2. Complete QA Matrix (`PASS` / `FAIL` / `NOT TESTED` / `BLOCKED`)

| Area | Check | Status | Verified Details |
|---|---|---|---|
| **TypeScript & Web Build** | `npx tsc --noEmit && vite build` | **PASS** | 0 errors; bundled into `android/app/src/main/assets/www` (`index-EyEd0Q8N.js` 1,032.70 kB / 268.71 kB gzip) + `art/startup_hero_bg.jpg` (722 KB) & `art/lobby_hangar_bg.jpg` (696 KB) |
| **Automated Unit Suite** | Vitest (`npm test`) | **PASS** | **7 / 7 tests passed** — exact 3-slot arsenal (10 realistic pistols + legacy in Slot 1; 18 main guns in Slot 2; 11 Tertiary grenades/gear in Slot 3), 3D mesh + revolver animation + articulated limb pivots, 260m Open World (7 vehicles, 4 doors, 8 caches), dual currency strict balance check, 6/8/10-char room codes, WeatherWise isolation, dedicated `zescjawpvuxahinvwpcr` URL |
| **Android Unit Tests & Lint** | `gradle testDebugUnitTest lintVitalRelease assembleRelease` | **PASS** | `BuildConfigVerificationTest` verified `com.sardarmobeen.mobeenstrikear`, `versionName=5.0.0`, `versionCode=7`; `lintVitalRelease` clean; `BUILD SUCCESSFUL` |
| **Live Supabase Auth (`zescjawpvuxahinvwpcr`)** | Auth settings + Google OAuth Web & Android 302 + Wrong password | **PASS** | `external.google=true`, `external.email=true`; Web & Android OAuth both redirect `302 → https://accounts.google.com` with zero WeatherWise strings; invalid password rejected `400` |
| **Live 8-Player Realtime & WebRTC Signaling** | 8 concurrent live clients on `zescjawpvuxahinvwpcr` | **PASS** | Room `V5LIVE7749`: 8/8 subscribed, combat fanout `7/7` (100%), WebRTC `voice_offer`/`voice_ice` signaling fanout `14/14` (100%), **`11 ms` average latency** |
| **SQL Schema Migration Push (`zescjawpvuxahinvwpcr`)** | Applying `202612250001_v5_complete_schema.sql` via Management API | **BLOCKED** | Session Supabase Management API / MCP token returned `403` on new project `zescjawpvuxahinvwpcr` (scoped to prior org). Complete idempotent 15-table RLS SQL is committed at `supabase/migrations/202612250001_v5_complete_schema.sql` for 1-click run in Supabase Dashboard → SQL Editor; live Auth & Realtime rooms already work resiliently without waiting. |
| **Physical Android Device / Infinix Smart 9 Hardware** | Live CameraX rear feed, ARCore 6DoF pose/planes, WebRTC real microphone audio, on-device GPS/rotation, WhatsApp tap & FPS | **NOT TESTED** | `adb devices` returned 0 connected physical devices in this remote build VM. Requires testing on a physical Android 12–16 phone. |
| **Interactive Gmail Inbox Verification & OAuth Click** | Real human Gmail account selection & inbox email link tap | **NOT TESTED** | Requires an interactive human browser/Android sign-in session (OAuth redirect endpoints verified via HTTP `302`). |
