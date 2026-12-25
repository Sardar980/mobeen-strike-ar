# Mobeen Strike AR v6.0.0 — Honest Verification & Testing Report

**Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production**  
**Date:** 2026-12-25 | **Version:** `6.0.0` (`versionCode = 9`) | **Package:** `com.sardarmobeen.mobeenstrikear`

> Every item below reflects actual test execution in this environment. Physical Android device checks (`adb devices` = 0) are explicitly marked **NOT TESTED**, and Supabase Management API DDL writes are explicitly marked **BLOCKED**.

---

## Summary Verification Matrix

| Category | Check | Status | Evidence / Notes |
|---|---|---|---|
| **Build & Type Safety** | TypeScript strict typecheck (`npx tsc --noEmit`) | **PASS** | 0 errors across entire `game-web/src/` codebase |
| **Unit & Logic Tests** | Vitest suite (`npm test`) | **PASS (9/9)** | Verifies 3-slot arsenal, 30 missions, 520m Open World, 4 MIT rigged character GLBs, 18 beveled weapon GLBs, 14 6-slot Gunsmith attachments & live stat deltas (`+10 DMG`, `+20 MAG`), 10 PBR skin sets, OAuth PKCE error handling, and all 171 asset inventory byte counts |
| **Production Web Bundle** | Vite production build (`npm run build`) | **PASS** | Output into `android/app/src/main/assets/www/` (`index-40cG0nXK.js`, `index-W6D8Xcks.css`) |
| **Android Kotlin Tests** | Gradle JVM tests (`gradle testDebugUnitTest`) | **PASS** | `BuildConfigVerificationTest` verified `com.sardarmobeen.mobeenstrikear`, `versionName = 6.0.0`, `versionCode = 9` |
| **Signed Release APK** | `gradle assembleRelease` + `apksigner verify` + `aapt2` | **PASS** | `69,656,697` bytes (`66.43 MiB` compressed / `78.73 MiB` uncompressed installed across 1,095 files); SHA-256 `3ccc0ef115e16498efa9dcfacf39fb8d39ab7dd56ddeb0c2aa274656322bb319`; preserved signing cert `85:E6:9A...` |
| **Genuine Asset Inventory** | `scripts/generate_asset_inventory.mjs` | **PASS** | `171` genuine files (`65.22 MiB` raw), `0` unused/padding files, full license/origin & runtime loader table in `docs/ASSET_INVENTORY.md` |
| **Live 4-Client Synced Multiplayer** | `scripts/verify_live_multiplayer_v51.mjs` against `zescjawpvuxahinvwpcr` | **PASS (7/7)** | Presence (4P 2v2), Movement, Weapon Firing, Damage/HP (`100 -> 58 -> 0`), Elimination & Match Result (`15-11`), Host Ownership Transfer (`p1 -> p2`), Disconnect & Reconnect (`~8 ms` avg event latency) |
| **Visual & Interactive Browser QA** | Landscape `1280x720` Chromium inspection on local preview | **PASS (with polish applied)** | Verified real startup progress (`25% -> 38% -> 100%`), 2-column Auth, smooth MIT skeletal-rigged Soldier & Valkyrie operators, Armory split-pane, 6-slot Gunsmith live stat deltas (`+3 DMG`, `+14% ACC`, `+40ms REL`), Room-Scale AR vs Normal 3D FPS cards, and live 3D FPS gameplay (segmented bottom-left health pod, 3D drones, 3D pickups, crosshair, joystick, 0 uncaught JS errors). Caught & fixed `#app` inline flex-centering width constraint, SVG favicon, and `ThreeWeaponInspector` procedural fallback. |
| **Google OAuth `/auth/callback` Fix** | Nested route rewrite + PKCE single-exchange + live HTTP verification | **PASS (Route/Code) / USER TEST NEEDED (Live Google Account Consent)** | Fixed `vercel.json` `/auth/assets/*` rewrites & removed PKCE double-exchange (`detectSessionInUrl: false`). Live Google account OAuth consent requires signing in with a real personal Google account in a browser/Android device. |
| **Supabase Database SQL Migration** | Applying `supabase/migrations/20260403_v5_complete_schema.sql` to `zescjawpvuxahinvwpcr` | **BLOCKED** | Management API token & MCP server do not have write privileges on project `zescjawpvuxahinvwpcr`. Migration SQL is ready in `supabase/migrations/20260403_v5_complete_schema.sql` for direct execution in the Supabase Dashboard SQL Editor. |
| **Physical Android Device Verification** | Installation, ARCore 6DoF tracking, live CameraX rear preview, physical sensor rotation, mic/location dialogs, real-device FPS | **NOT TESTED** | `adb devices` reported 0 attached physical Android devices in this remote VM. |
