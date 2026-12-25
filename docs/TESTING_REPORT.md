# Mobeen Strike AR v5.1.0 — Honest Verification & Testing Report

**Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production**  
**Date:** 2026-12-25 | **Android Package:** `com.sardarmobeen.mobeenstrikear` | **Version:** `5.1.0` (`versionCode = 8`)

---

## 1. Signed APK & Asset Footprint Breakdown

| Metric | Verified Value |
|---|---|
| **Signed Release APK Path** | `release/mobeen-strike-ar-v5.1.0-signed.apk` (also copied to `release/mobeen-strike-ar-latest-signed.apk`) |
| **Compressed APK Size** | **45,744,977 bytes (43.63 MiB)** (upgraded from 13.82 MiB via 100% genuine loaded assets) |
| **Uncompressed Packaged Content (Installed App Footprint)** | **47,041,530 bytes (44.86 MiB)** across 1,017 APK entries (+ Android ART dex cache on device) |
| **Downloadable External Asset Pack Size** | **0 MiB** (all 93 original assets are bundled offline-ready in the APK — no external asset server dependency) |
| **Total Bundled Genuine Game Assets** | **93 files (31.44 MiB uncompressed)** — **0 unused/padded files** (see `docs/ASSET_INVENTORY.md`) |
| **APK SHA-256** | `9488c6d881df0ac632d9087037e60445c3f7e3c8841164b3100166c18c7fe775` |
| **Release Signing Certificate SHA-256** | `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (identical to v5.0.0 for seamless in-place upgrade) |
| **SDK Compatibility** | `minSdkVersion=28`, `targetSdkVersion=35`, `compileSdkVersion=35` |

---

## 2. Complete Honest Test Matrix (`PASS / FAIL / NOT TESTED / BLOCKED`)

| Category / Test Case | Status | Verified Evidence |
|---|---|---|
| TypeScript Strict Typecheck (`tsc --noEmit`) | **PASS** | 0 errors across entire `game-web` codebase |
| Automated Web Unit & Integration Suite (`npm test` / Vitest) | **PASS** | 8/8 suites passed: 31+ 3-slot weapons, 6-chapter 30-mission campaign with stages & artworks, 9 playable maps, 520m Open World with 10 cockpit vehicles & 3 hidden sites, 27 character outfits/gear items, 2/3/4-finger HUD presets, WeatherWise isolation, and 93/93 bundled asset files verified on disk |
| Production Vite Bundle (`npm run build`) | **PASS** | Built cleanly into `android/app/src/main/assets/www/` in 5.06s with all 93 genuine assets |
| Android Kotlin Unit Tests (`gradle testDebugUnitTest`) | **PASS** | `BuildConfigVerificationTest` verified `com.sardarmobeen.mobeenstrikear`, `versionName = "5.1.0"`, `versionCode = 8` |
| Signed Android Release Build (`gradle assembleRelease`) | **PASS** | `apksigner verify` & `aapt2 dump badging` verified clean v5.1.0 signature & manifest |
| Live Multi-Client Synchronized Multiplayer (`scripts/verify_live_multiplayer_v51.mjs`) | **PASS** | Live 4-client room on `https://zescjawpvuxahinvwpcr.supabase.co`: (1) 4-peer presence sync, (2) movement x/y/z/yaw sync, (3) AK-47 firing broadcast, (4) hit/damage HP `100 -> 58 -> 0`, (5) elimination & Alpha 15–11 Omega match end sync, (6) automatic host ownership transfer `p1 -> p2` on host disconnect, (7) clean disconnect & reconnect state restoration (~9 ms avg event latency) |
| Supabase SQL Migration Push (`supabase/migrations/202612250001_v5_complete_schema.sql`) | **BLOCKED** | Both Supabase MCP (`MCP error -32600: You do not have permission`) and `$SUPABASE_ACCESS_TOKEN` (`Missing required permission(s): projects_read`) lack Management API write permissions on project `zescjawpvuxahinvwpcr`. Migration SQL is complete, verified, and ready for 1-click paste in Supabase Dashboard SQL Editor. |
| Physical Android Device Verification (Infinix Smart 9 / Android 12–16): Live CameraX Rear Preview, ARCore 6DoF Plane Tracking, Mic/Location Runtime Dialogs, Landscape Auto-Rotation, Touch/4-Finger Claw Ergonomics & On-Device FPS | **NOT TESTED** | `adb devices` reported `0` physical Android devices or emulators attached to this remote Linux build VM. Hardware verification must be performed on an actual Android device after installing `release/mobeen-strike-ar-v5.1.0-signed.apk`. |

---

## 3. Exact Remaining Manual Setup (Supabase SQL Migration Only)

To enable persistent cloud tables & RLS on `https://zescjawpvuxahinvwpcr.supabase.co` (currently blocked here solely by Management API token permissions):
1. Open **Supabase Dashboard → Project `zescjawpvuxahinvwpcr` → SQL Editor**.
2. Paste and execute [`supabase/migrations/202612250001_v5_complete_schema.sql`](../supabase/migrations/202612250001_v5_complete_schema.sql).
3. Verify all 15 `msar_*` tables and RLS policies appear under **Table Editor** and **Authentication → Policies**.
