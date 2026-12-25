# Mobeen Strike AR — AAA 3D Mobile Shooter & Room-Scale AR Game (v6.0.0)

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v6.0.0):** [`release/mobeen-strike-ar-v6.0.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-v6.0.0-signed.apk) (**66.43 MiB** compressed / **78.73 MiB** uncompressed installed size, **171 genuine bundled assets**, **0 unused files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=9`, `versionName=6.0.0`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `3ccc0ef115e16498efa9dcfacf39fb8d39ab7dd56ddeb0c2aa274656322bb319`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across upgrades)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first AAA 3D shooter, Open-World tactical sandbox, and Room-Scale AR game built on **native Android Kotlin + Sharp HD CameraX + Google ARCore 6DoF (`1.45.0`) + Bidirectional `sensorLandscape` Fullscreen Rotation + Strictly On-Demand Runtime Permissions + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 PBR 3D engine**.

---

## Major Transformations in v6.0.0

### 1. Fixed Google OAuth `/auth/callback?code=...` Blank White Screen & PKCE Race
- Added nested-route asset rewrites in [`vercel.json`](vercel.json) (`/auth/assets/*`, `/auth/art/*`, `/auth/models/*`, `/auth/audio/*`, `/auth/textures/*`, `/room/*`) so `/auth/callback?code=...` never 404s on relative ES module bundles.
- Disabled duplicate auto-exchange (`detectSessionInUrl: false`) in [`GameBackend.ts`](game-web/src/backend/GameBackend.ts) so [`handleOAuthCallbackUrl`](game-web/src/backend/GameBackend.ts) runs a single clean PKCE `exchangeCodeForSession(code)` with `getSession()` fallback, dark handoff UI (`"COMPLETING GOOGLE SIGN-IN..."`), URL cleanup, and clear error banners on cancel/expiry.

### 2. Replaced Blocky Primitives with Genuine 65.22 MiB AAA 3D Asset Library (171 Files — 0 Unused)
See [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) and [`game-web/public/asset_inventory.json`](game-web/public/asset_inventory.json) for full per-file sizes, licenses/origins, and runtime loaders:
- **4 MIT Skeletal-Rigged Human 3D Operators (`models/characters/*.glb`):** `soldier_male.glb` (Three.js Soldier), `operator_female.glb` (Three.js Michelle), `exo_specialist.glb` (Three.js Xbot), and `recon_agent.glb` (ReadyPlayerMe), animated with `THREE.AnimationMixer` in the Lobby, Operator 3D Showcase, and Open World HQ.
- **18 Unique CAD-Beveled 3D Weapons (`models/weapons/*.glb`):** Individual beveled receiver/slide/barrel/magazine silhouettes for Glock 17, Desert Eagle, M1911, Beretta M9, USP, .357 Revolver, AK-47, M4A1, SCAR-L, AUG, FAMAS, MP5, P90, Vector, M870 Shotgun, AWM Sniper, MK14 DMR, and M249 LMG.
- **14 Modular 3D Gunsmith Attachments across 6 Slots (`models/attachments/*.glb`):** Optics (`Red-Dot`, `Holo`, `ACOG 4x`, `Sniper 8x`), Muzzle (`Suppressor`, `Muzzle Brake`), Barrel (`Extended Match`, `CQB Short`), Handguard (`Quad-Rail`, `Carbon M-LOK`), Magazine (`Extended`, `Drum`), and Stock (`Tactical`, `Skeleton`), modifying live weapon stats (`Damage`, `Accuracy`, `Magazine`, `Reload Speed`) and supporting live 3D Preview Before Purchase.
- **10 Multi-Channel 512×512 PBR Weapon Skin Texture Sets (`textures/skins/*.png` — 30 maps):** Standard Gunmetal, Military Olive, Desert Tan, Woodland Camo, Urban Hex, Arctic Frost, Carbon Fiber, Brushed Chrome, Cyber Plasma Pulse, and 24K Engraved Gold applied directly to 3D weapon geometry.
- **8 Showcase & Tactical Drone `.glb` Models (`models/showcase/*.glb`):** `fps_arms_rig.glb` (MIT), `boss_ion_drone.glb` (MIT), `tactical_helmet.glb` (CC-BY 4.0), `sports_vehicle.glb` (MIT Ferrari), plus 4 sculpted quadcopter/hexacopter drones (`drone_scout`, `drone_striker`, `drone_heavy`, `drone_stealth`).
- **18 Original AAA Artworks (`art/*.jpg`), 16 Environment GLBs (`models/*.glb`), 12 Environment PBR Sets (`textures/pbr/*.png`), and 24 Studio WAV Soundtracks & Spatial SFX (`audio/*.wav`).**

### 3. Landscape-First AAA UI, Real Asset Loading Progress, Pickups & Strict Room-Scale AR vs Normal 3D FPS Separation
- **Android Bidirectional Landscape (`sensorLandscape`):** Configured across [`AndroidManifest.xml`](android/app/src/main/AndroidManifest.xml), [`MainActivity.kt`](android/app/src/main/java/com/sardarmobeen/mobeenstrikear/MainActivity.kt), and responsive widescreen CSS split layouts (zero portrait-only cramping, safe-area insets).
- **Real Startup Asset Loading:** [`renderSplashScreen`](game-web/src/ui/LobbyAndPlayScreens.ts) tracks genuine GLB/PBR preloading progress via `assetManager.preloadCoreAssetsWithProgress()` (zero fake timers).
- **Real In-World 3D Pickups:** Dropped spinning 3D crates (`Ammo`, `Health`, `Shield`, `Strike Coins`, `Tactical`) refill ammo/HP/shield/charges or save `+25 Strike Coins` on proximity walk-over or shoot-to-collect.
- **Strict Mode Separation:** **Room-Scale AR Mode** (`forceNonAr: false`) drives camera motion from ARCore 6DoF physical movement and hides the virtual joystick; **Normal 3D FPS Mode** (`forceNonAr: true`) deploys full 3D tactical maps with on-screen joystick, 2/3/4-finger claw HUD, and bottom-left segmented health pod (zero center health line).

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK (v6.0.0)
Download [`release/mobeen-strike-ar-v6.0.0-signed.apk`](release/mobeen-strike-ar-v6.0.0-signed.apk) (or `release/mobeen-strike-ar-latest-signed.apk`) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over `v5.1.0`:
```bash
adb install -r release/mobeen-strike-ar-v6.0.0-signed.apk
```

### Build From Source
```bash
# 1. Regenerate asset inventory, run Vitest & build TypeScript/Three.js bundle
node scripts/generate_asset_inventory.mjs
cd game-web && npm install && npm test && npm run build

# 2. Run Android Kotlin unit tests & build signed release APK
cd ../android
echo "sdk.dir=$ANDROID_HOME" > local.properties
gradle --no-daemon testDebugUnitTest assembleRelease
```

See [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md) for the honest `PASS / FAIL / BLOCKED / NOT TESTED` report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 171-file asset inventory.
