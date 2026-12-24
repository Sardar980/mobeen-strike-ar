# Testing & Verification Report — Mobeen Strike AR

**Created & Developed by Sardar Mobeen**
**Report Date:** 2026-12-24

> Every item below strictly separates **actually executed & verified checks** from **device/cloud-dependent tests not yet executed in this headless Linux VM**.

---

## 1. Executed & Passed Verification Tests

| # | Test / Verification | Command / Tool | Result |
|---|---|---|---|
| 1 | TypeScript strict type-checking (`tsc --noEmit`) | `npm run build` in `game-web/` | **PASSED** (0 errors) |
| 2 | Core Game Catalog, Progression, Chat Sanitization, Guest Auth, Weapon Upgrades, Match Persistence & Secret Guard | `npm test` (`vitest run`) | **PASSED** (`5 / 5` tests passed) |
| 3 | Vite Production Bundle into Android WebView Assets | `npm run build` | **PASSED** (`assets/www/index.html`, `292 KB` JS, `9.2 KB` CSS — ~82 KB gzipped) |
| 4 | Bundle Integrity Assertions (Creator branding, 7 weapons, 7 abilities, 3 bosses, OAuth deep link, zero hardcoded secrets, transparent camera pass-through, `validate-match` wiring) | Node verification suite | **PASSED** (`8 / 8` assertions passed) |
| 5 | Native Android Kotlin Compilation (`debug` + `release`) | `gradle --no-daemon testDebugUnitTest assembleRelease` | **PASSED** (`BUILD SUCCESSFUL`) |
| 6 | Android JUnit Unit Tests (`BuildConfigVerificationTest`) | `:app:testDebugUnitTest` | **PASSED** |
| 7 | Android Lint Vital Release Check | `:app:lintVitalRelease` | **PASSED** |
| 8 | Signed Release APK Generation | `release/mobeen-strike-ar-v1.0.0-signed.apk` (`13 MB`) | **PASSED** (`SHA-256: 731365f021f98518993af661327bfebbad0c3bd2c0963ed310b7f9b921f93612`) |
| 9 | APK Cryptographic Signature Verification | `apksigner verify --verbose --print-certs` | **PASSED** (APK Signature Scheme v2 verified; RSA 2048-bit; `CN=Sardar Mobeen`) |
| 10 | APK Manifest, SDK, Label, Permissions & Native Libs Audit | `aapt2 dump badging` & `unzip -l` | **PASSED** (`com.sardarmobeen.mobeenstrikear`, `Mobeen Strike AR`, `targetSdk=35`, minimal 5 permissions, `camera`/`ar`/`gyroscope` optional, `libarcore_sdk_jni.so` across `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`) |

---

## 2. Known Limitations & Unexecuted Hardware / External Cloud Tests

The following tests require physical Android hardware (or a GPU-accelerated Android emulator with camera) and/or a dedicated user-configured Supabase + Google OAuth project, and therefore **were NOT executed in this headless Linux VM**:

1. **Physical Android Device / Emulator APK Install & Launch (`adb devices` returned 0 attached devices):**
   - Live installation and launch testing on Android 12, 13, 14, 15, and 16 hardware (including Infinix Smart 9 low-RAM runtime profiling).
2. **Real Hardware CameraX Preview & Runtime Camera Permission Dialog:**
   - Verified at compile time and via manifest/asset inspection, but requires a physical phone camera to visually verify CameraX live preview, orientation rotation, pause/resume rebinding, and live YUV cover-zone thresholds.
3. **Google ARCore Live Session & Depth Occlusion on ARCore-Certified Phones:**
   - Google ARCore native `.so` libraries (`1.45.0`) and runtime `ArCoreApk`/`Session` probe are compiled into the APK; live Depth API verification requires an ARCore-certified device.
4. **Live Two-Device Multiplayer (Online Supabase Realtime & Local Wi-Fi/Hotspot LAN):**
   - Both transports are implemented end-to-end (`MultiplayerSync.ts` + `LocalLanManager.kt`), but two-phone latency, NSD discovery, and reconnection testing require two physical Android devices.
5. **Live Google OAuth Sign-In, Email Verification & Edge Function Deployment:**
   - The user's `Mobeen Digital Solutions` Supabase org is on Free Tier with both active project slots already used by existing projects (`Pak Wattan LMS` and `Sardar980's Project`). No existing project was modified and no paid project was created. Follow [`docs/BACKEND_SETUP.md`](BACKEND_SETUP.md) to deploy the SQL migration and Edge Functions to a dedicated Supabase project and configure Google OAuth credentials.
6. **Unity Editor Build Note:**
   - Unity Editor and Unity Android Build Support modules are not installed in this Linux VM. Instead, per the Final Additional Requirements specifying an HTML5/CSS3/TypeScript interface over real native Android CameraX/ARCore, the full native Android Kotlin + CameraX + ARCore + HTML5/TS game was built and compiled into a real signed Android APK.
