# Mobeen Strike AR v7.1.1 — Final Release & Honest Verification Report

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

## Release Identifiers & Verification
- **Version:** `v7.1.1` (`versionCode = 12`, `versionName = 7.1.1`)
- **Android Package ID:** `com.sardarmobeen.mobeenstrikear` (`minSdk = 28`, `targetSdk = 35`)
- **Backup Checkpoint Preserved:** Tag `v7.1.0-backup` (`cbfaffb99fb063e7290ef9564bf1e838ca5301ba`), `release/mobeen-strike-ar-v7.1.0-signed.apk`, and GitHub Release `v7.1.0` preserved intact.
- **Signed APK File:** `release/mobeen-strike-ar-v7.1.1-signed.apk`
- **APK Compressed Size:** `187,918,441` bytes (**179.21 MiB**)
- **Installed Uncompressed Size:** `201,373,954` bytes (**192.04 MiB**, `1,205` entries, **281 genuine bundled assets**, **0 unused / 0 padding files**)
- **APK SHA-256:** `6971e8036555980cccb64c2599c21b0366417f3875fde9599134704bc2090ce6`
- **Release Signing Certificate:** `CN=Sardar Mobeen, OU=Mobeen Digital Solutions, O=Mobeen Strike AR, L=Islamabad, ST=ICT, C=PK`
- **Signing Certificate SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (`apksigner verify` PASSED, identical to v7.1.0)
- **Production Website:** https://mobeen-strike-ar.vercel.app
- **GitHub Release:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v7.1.1
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co`

---

## Implemented v7.1.1 Changes

1. **Solo Mode — Separate Environments & Playable Military UAV Drone Camera:**
   - Added a live onboard **Military UAV Recon Drone Camera** (`ThreeAREngine.toggleDroneCamera()`, `toggleDroneCameraZoom()`) available strictly in Solo modes (`!this.config.room`), keeping human-only multiplayer (`autoBots=false`, `autoDrones=false`, `autoNpcEnemies=false`) completely separate.
   - Joystick/WASD flies the airborne quadcopter around the selected 3D environment (Residential, Military, Forest, Urban, Industrial, Mountain, Waterfront, Indoor CQB) with safe ceiling clamping, `1x / 2x` optical zoom (`62° ↔ 34°` FOV), live altitude readout (`ALT X.Xm`), and automatic `+25%` target tagging.
2. **Clear Separation of Custom 3D Private Room vs Real Home AR:**
   - Added explicit side-by-side mode distinction in `PLAY → FREE ROOMS / FFA` separating **A. Custom 3D Private Room** (selectable 3D maps/houses, free room code & WhatsApp share link, zero camera or GPS required) from **B. Real Home AR** (phone rear camera + ARCore surface scanning + transparent unsupported-device fallback to Normal 3D FPS).
3. **Real Android Vibration / Haptics API & Intensity Settings:**
   - Upgraded `MainActivity.kt` (`triggerNativeHaptic(pattern, intensity)`, `hasHapticsHardware()`) and `AndroidBridge.kt` (`triggerHapticWithIntensity`, `hasHapticsHardware`) using Android `VibrationEffect` with `vibrator.hasVibrator()` and `vibrator.hasAmplitudeControl()` checks plus a 48ms anti-buzz rate limiter (bypassed for high-priority `death`, `explosion`, `heavy_damage`).
   - Added distinct tactile patterns for `fire`, `heavy_fire`, `hit`, `bullet_hit`/`damage`, `heavy_damage`, `explosion`, `death`, `kill`, and `ui`.
   - Added **Real Phone Vibration & Haptics** card in Settings (`Game & AR`) with ON/OFF toggle, **Low / Medium / Strong** intensity selector, hardware readiness indicator, and **Test Haptic** button.
4. **Persistent Player Statistics, Cancelled-Match Guard & Friends Leaderboard:**
   - Added `match_id` deduplication and `cancelled` match guard in `GameBackend.submitMatchResult()` and `ThreeAREngine.finishEarly()` / `finishMatch()` so aborted/cancelled matches never increment `matches_played`, `wins`, `losses`, `kills`, `deaths`, or coins, and duplicate submissions for the same `match_id` return the existing record without double-counting.
   - Upgraded **Commander Profile** to show **Total Matches, Wins, Losses, Win Rate %, Kills, Deaths, K/D, Accuracy, Recent Completed Matches**, and full **Match History with dates and opponents**.
   - Sorted **Standing → Friends (Most Wins)** strictly by most matches won (`wins DESC`, win rate tiebreaker) with `W-L (Win%)` and match count per row.
5. **Clean Full-Screen Gameplay HUD:**
   - Hid redundant AR/cover status pills in normal non-AR 3D FPS, capped killfeed to 2 lines, hid the top-center compass pill while the Military UAV Recon Camera banner is active (eliminating overlap spotted in visual QA), and restricted quick team radio callout buttons to multiplayer rooms so Solo gameplay stays 100% unobstructed.

---

## Honest Verification Matrix (PASS / FAIL / BLOCKED / NOT TESTED)

| # | Requirement / Test Item | Status | Verification Evidence |
|---|---|---|---|
| 1 | TypeScript static type-check (`npx tsc --noEmit`) | **PASS** | 0 errors across entire `game-web` codebase |
| 2 | Vitest automated suite (`npm test`) | **PASS** | 10/10 tests passed (including v7.1.1 cancelled-match exclusion, duplicate `match_id` dedup, haptic intensity persistence, 281-file `7.1.1` asset manifest) |
| 3 | Vite production bundle (`npm run build`) | **PASS** | Built `index-NU-Zuui2.js` cleanly into `android/app/src/main/assets/www/` |
| 4 | Android Kotlin unit tests (`gradle testDebugUnitTest`) | **PASS** | `BuildConfigVerificationTest` verified `versionCode >= 12` & `versionName == "7.1.1"` |
| 5 | Signed Release APK build (`gradle assembleRelease`) | **PASS** | `179.21 MiB` (`187,918,441` bytes), `apksigner` & `aapt2` verified, preserved keystore (`85:E6:9A...39:87`) |
| 6 | Solo 3D environments + playable Military UAV Drone Camera (browser visual QA) | **PASS** | Verified in headless Chromium at `1280×720`: 10 maps selectable, `#hud-drone-cam` activates elevated 3D drone view, `#hud-drone-overlay` displays live altitude + `1x/2x ZOOM` toggle; compass overlap spotted during QA and fixed in final build |
| 7 | Custom 3D Private Room vs Real Home AR separation | **PASS** | Verified both side-by-side cards in `PLAY → FREE ROOMS / FFA` and `SOLO & OPS`; zero camera/GPS required for 3D modes |
| 8 | Haptics ON/OFF, Intensity (`Low`/`Medium`/`Strong`) & Test Haptic UI | **PASS** | Verified in Settings → Game & AR and Vitest persistence test (`MainActivity.kt` compiled cleanly with Android `VibrationEffect` APIs) |
| 9 | Persistent Stats, Cancelled-Match Exclusion, Dedup & Friends Leaderboard (`Most Wins`) | **PASS** | Verified via Vitest unit tests + Profile & Standing UI inspection |
| 10 | Live Production Website (`https://mobeen-strike-ar.vercel.app`) | **PASS** | Verified HTTP 200 on `/`, `/auth/callback`, `/asset_inventory.json` (`7.1.1`), and new bundle hash |
| 11 | GitHub `v7.1.1` Release & Source Push | **PASS** | Pushed to `main` and created official GitHub Release `v7.1.1` (preserving `v7.1.0`) |
| 12 | GitHub Release Binary APK Attachment (`uploads.github.com`) | **BLOCKED** | VM outbound proxy does not permit binary uploads to `uploads.github.com` and `$RELEASE_GH_PAT` returns `403` for this repo; Git rejects blobs `>100 MiB`. Safe manual alternatives provided below. |
| 13 | Supabase SQL DDL Migration Push (`zescjawpvuxahinvwpcr`) | **BLOCKED** | `$SUPABASE_ACCESS_TOKEN` returns `403 Forbidden` for `zescjawpvuxahinvwpcr` management API. Live Supabase Auth & Realtime remain operational (`PASS`). Manual SQL Editor steps provided below. |
| 14 | Physical Android CameraX + ARCore Room Scanning & Placement | **NOT TESTED** | `adb devices` = 0 (remote Linux VM; no physical Android phone attached) |
| 15 | Physical Android Landscape Sensor Rotation & Multi-Touch Controls | **NOT TESTED** | Requires physical Android handset |
| 16 | Physical Android Phone Vibration Motor (`VibrationEffect`) | **NOT TESTED** | Compiled & verified via Kotlin/Bridge; physical motor feel requires Android handset |
| 17 | Physical Two-Phone WebRTC Voice Audio & Real-Device Multiplayer Join | **NOT TESTED** | Signaling & 16-player Realtime verified on server; physical handset audio/network test requires two Android devices |
| 18 | Physical `adb install` & Cold Launch on Android 12–16 Handset | **NOT TESTED** | Requires physical Android handset |

---

## Remaining Limitations & Required Manual Steps

### 1. Attach Signed `v7.1.1` APK to GitHub Release (Safe Alternatives — No Tokens Needed in Chat)
- **Option A (Build locally & upload via GitHub Web UI):**
  1. Pull `main`, run `cd game-web && npm ci && npm run build`, then `cd ../android && gradle assembleRelease`.
  2. Open https://github.com/Sardar980/mobeen-strike-ar/releases/edit/v7.1.1 in your browser and drag-and-drop `mobeen-strike-ar-v7.1.1-signed.apk` onto the release assets box, then click **Update release**.
- **Option B (Pre-built signed APK on this workspace):** `release/mobeen-strike-ar-v7.1.1-signed.apk` (SHA-256: `6971e8036555980cccb64c2599c21b0366417f3875fde9599134704bc2090ce6`).

### 2. Apply Pending Supabase SQL Migrations Manually
1. Open Supabase Dashboard for project `zescjawpvuxahinvwpcr` → **SQL Editor**.
2. Run the SQL migration files under `supabase/migrations/` in chronological order.
3. Verify all `msar_*` tables, RLS policies, and `msar-validate-match` Edge Function are active.

### 3. Physical Android Device Verification Checklist
1. Install `mobeen-strike-ar-v7.1.1-signed.apk` over `v7.1.0` (`adb install -r mobeen-strike-ar-v7.1.1-signed.apk`) — confirms preserved keystore upgrade compatibility.
2. Launch app: verify **zero** permission prompts at startup (no Camera, Mic, or GPS requested on launch).
3. Go to **Settings → Game & AR → Real Phone Vibration & Haptics**: switch between **Low / Medium / Strong** and tap **Test Haptic** to confirm real motor feedback; toggle OFF to verify silence.
4. Go to **PLAY → SOLO & OPS**: select **Tactical Residence** → tap **Deploy 3D Solo + Drone Cam** → verify clean full-screen 3D room, test multi-touch move/aim/shoot/reload, feel hit/recoil vibration, then tap **🛸 DRONE CAM** → fly UAV and toggle **1x/2x ZOOM**.
5. Go to **PLAY → SOLO & OPS → Deploy Real Home AR**: grant Camera permission on demand, scan room surfaces with ARCore, tap **📍 Set AR Surface**, and rotate device 180° in landscape to confirm bidirectional `sensorLandscape` alignment.
6. Test **Custom 3D Private Room** across two physical Android phones: host creates a room, shares code/WhatsApp link, second phone joins, verify movement/damage/WebRTC voice, complete a match, then verify **Profile** and **Standing → Friends (Most Wins)** update accurately (and verify quitting early from Pause does **not** add a win or loss).
