# Mobeen Strike AR v7.0.0 — Final Release & Verification Report

**Production:** A MOBEEN DIGITAL STUDIOS PRODUCTION  
**Created & Designed by:** Sardar Mobeen  
**Release Version:** `v7.0.0` (`versionCode = 10`)  
**Android Package:** `com.sardarmobeen.mobeenstrikear` (`minSdk = 28`, `targetSdk = 35`)  
**GitHub Repository:** https://github.com/Sardar980/mobeen-strike-ar  
**Signed APK Release URL:** https://github.com/Sardar980/mobeen-strike-ar/releases/download/v7.0.0/mobeen-strike-ar-v7.0.0-signed.apk  
**Production Website:** https://mobeen-strike-ar.vercel.app  
**Backup Checkpoint:** Tag `v6.0.0-backup` (`e08af749decc16a87ec3a1c189ffd4119d9221a7`)

---

## 1. Signed Android APK & Genuine Asset Measurements

| Metric | Verified Value |
|---|---|
| APK Filename | `mobeen-strike-ar-v7.0.0-signed.apk` |
| APK Compressed Size | **187.02 MiB** (`196,107,239` bytes / `196.11 MB`) — exceeds `>120 MB` target |
| APK Installed Uncompressed Size | **199.62 MiB** (`209,312,537` bytes, `1,186` entries) |
| Bundled Genuine Game Assets (`game-web/public/`) | **262 files** (`186.01 MiB` uncompressed) |
| Unused / Artificial Padding Files | **0** (`unusedFilesCount: 0` verified by `scripts/generate_asset_inventory.mjs`) |
| APK SHA-256 | `fb5f638408f4de465bd1943dc97e6d625b8c00d96c5eba8cebd7ed5e4e0bbb1e` |
| Release Keystore Cert SHA-256 | `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` |

---

## 2. Honest Verification Matrix (`PASS / FAIL / BLOCKED / NOT TESTED`)

| Category / Test Case | Status | Evidence & Notes |
|---|---|---|
| TypeScript Strict Compile (`npx tsc --noEmit`) | **PASS** | 0 errors across all v7.0 domain, 3D engine, audio, backend, and UI modules. |
| Vitest Automated Test Suite (`npm test`) | **PASS** | 9/9 test suites passed covering 24 weapons, 8-slot 23-attachment Gunsmith + compatibility + optic `zoomFov`, 14 HD PBR skins, 10 throwables, 6 armor/helmet models, Holster swap-only rule, 16 operators, 11 radio voice callouts, 12P 6-team rooms, and 262-file manifest. |
| Production Web Bundle (`npm run build`) | **PASS** | Clean Vite 6 build directly into `android/app/src/main/assets/www` (`188 MiB`). |
| Android Kotlin Unit Tests (`gradle testDebugUnitTest`) | **PASS** | `BuildConfigVerificationTest` verified `versionName = "7.0.0"`, `versionCode >= 10`, and package identity. |
| Signed Android Release APK (`assembleRelease` + `apksigner` + `aapt2`) | **PASS** | Valid v1/v2/v3 APK signature matching preserved keystore `85:E6:9A:0C...39:87`; `minSdk=28`, `targetSdk=35`. Built & verified at `release/mobeen-strike-ar-v7.0.0-signed.apk` (`187.02 MiB`). |
| Live Vercel Production Deployment (`https://mobeen-strike-ar.vercel.app`) | **PASS** | HTTP `200` verified on `/` (`index-CXyOH98U.js`), `/auth/callback?code=test_check`, `/asset_inventory.json`, `/art/v7_startup_soldier_bg.jpg`, `/models/weapons/aa12_autoshotgun.glb`, `/models/gear/vest_heavy.glb`, `/models/throwables/incendiary_grenade.glb`, `/textures/characters/apex_commander_albedo.png`, and `/audio/voice_enemy_spotted.wav`. |
| GitHub Source Push & Release Tag (`v7.0.0`) | **PASS** | Source + 262 HD assets pushed to `origin main` and Release `v7.0.0` published at `https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v7.0.0`. |
| GitHub Release Binary Asset Upload (`uploads.github.com` 187.02 MiB APK) | **BLOCKED** | Git blocks blobs >100 MiB, the VM GitHub OAuth proxy does not cover `uploads.github.com` (`401`), and the saved `$RELEASE_GH_PAT` returned `403 Resource not accessible by personal access token` on `Sardar980/mobeen-strike-ar`. Providing a fine-grained PAT with `Contents: Read and write` on `Sardar980/mobeen-strike-ar` unblocks immediate upload of `release/mobeen-strike-ar-v7.0.0-signed.apk` to Release `v7.0.0`. |
| Live 12-Player 6-Team Supabase Realtime Stress Test (`scripts/verify_live_multiplayer_v7.mjs`) | **PASS** | 12/12 real concurrent clients converged across 6 teams (`alpha..foxtrot`), `auto-bots=false`, movement sync, AA-12/SVD firing sync, persistent HP `100 -> 62 -> 0 -> spectator=true`, match result sync, host transfer `p01 -> p02` across 11 surviving peers, clean 12/12 reconnect, 143 events at **7 ms min / 9 ms avg / 10 ms p95** latency. |
| Visual Browser QA (`1280×720` Landscape) | **PASS** | Verified Cinematic 3D Soldier Startup Screen (`0% -> 100%`), Auth screen (`v7.0`), Guest Login, 3D Hangar Lobby, Armory (47 catalog weapons / 24 GLBs, 16 operators, functional Armor/Helmet/Backpack/Holster cards), 8-Slot Gunsmith with pistol/rifle compatibility gating & 14 PBR skins, and Solo 3D Tactical Residence gameplay: **0 giant brown polygons, 0 black z-fighting lines, properly oriented first-person Glock 17, bottom-left HP + Vest/Helmet durability pod, top-left All-Connected-Players panel, top-right Minimap + N-Up/ROT toggle + Expandable Full Map Modal, Quick Radio Callouts**. Note: Vite 6 local `vite preview` emitted 403 on some out-of-root `../android/...` static files during local preview; live production serving verified separately on Vercel/Android WebViewAssetLoader. |
| Supabase DDL SQL Migration Push via Management API | **BLOCKED** | `$SUPABASE_ACCESS_TOKEN` does not belong to the organization owning `zescjawpvuxahinvwpcr` (HTTP `403 Forbidden`). Live Supabase Auth & Realtime Broadcast/Presence on `zescjawpvuxahinvwpcr` remain fully operational (`PASS`). |
| Physical Android Device Verification (CameraX rear preview, ARCore 6DoF plane tracking & surface lock, sensor landscape rotation, real-device touch/claw HUD, physical phone FPS & thermal behavior, WhatsApp App Link tap-to-open) | **NOT TESTED** | No physical Android device or emulator (`adb devices` = 0) is attached to this remote Linux build VM. Must be validated on target Android 12–16 hardware after installing the signed v7.0.0 APK. |

---

## 3. Summary of Key Fixes & Features Delivered in v7.0.0

1. **Screenshot Rendering Fixes:** Removed `fps_arms_rig.glb`, set `camera.near = 0.04`, fixed weapon GLB orientation (`rotation.y = 0`), enabled full-screen Android edge-to-edge `PreviewView.ScaleType.FILL_CENTER`, and separated Real Home AR (surface placement ring only) from Normal 3D Solo (`tactical_residence` home map).
2. **24 Weapons, 8-Slot Gunsmith & 14 Full-HD PBR Skins:** Unique beveled `.glb` models, 23 modular attachment `.glb`s with live ADS scope zoom (`50° → 14°`) and pistol/rifle compatibility checks, plus 14 `1024×1024` PBR skins.
3. **10 Throwables, Functional Armor/Gear & 16 Operators:** Distinct throwable `.glb`s and 3D effects (including Incendiary fire DoT, Smoke volumetric puffs, Sensor Beacon radar), functional Armor Vests/Helmets with durability, Backpacks with extra charges, Holsters affecting swap speed only, and 16 selectable rigged operators with `1024×1024` PBR uniform sets.
4. **Combat HUD, Spectator Mode, Minimap, Voice & 12-Player Rooms:** Persistent 100 HP per round, Spectator switcher, All-Connected-Players status panel, N-Up/Rotating + Expandable Minimap, 11 spoken radio voice callouts, and 2–12 player / 6-team rooms with Host Auto-Balance and zero auto-bots.
