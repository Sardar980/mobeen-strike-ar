# Mobeen Strike AR — Complete AAA 3D Open-World + Tactical FPS + AR Game (v5.1.0)

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v5.1.0):** [`release/mobeen-strike-ar-v5.1.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-v5.1.0-signed.apk) (**43.63 MiB** compressed / **44.86 MiB** uncompressed content, **93 genuine loaded assets**, **0 unused files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=8`, `versionName=5.1.0`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `9488c6d881df0ac632d9087037e60445c3f7e3c8841164b3100166c18c7fe775`
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR — zero WeatherWise URLs, callbacks, or shared tables)

A real, installable, signed Android 3D Open-World, Tactical FPS, and Real-World AR multiplayer game combining **native Android Kotlin + Sharp HD CameraX (`960×540` / `1280×720` / `1920×1080` + continuous center AF/AE) + Google ARCore 6DoF Pose/Recenter Bridge (`1.45.0`) + Strictly On-Demand Runtime Permissions (Camera, Microphone, Optional Location) + Verified Android HTTPS App Links (`assetlinks.json`) + Automatic Landscape Rotation & WhatsApp Share Bridge** with a **hardware-accelerated Three.js WebGL2 PBR 3D engine (520m × 520m 8-District Open World Frontier with 10 drivable cockpit vehicles, 9 Playable Maps, 31+ distinct 3D weapons & grenades, 27 character outfits/gear styles, 6-Chapter 30-Mission Story Campaign with cinematic briefings & checkpoints, 2/3/4-finger customizable HUD presets, and real WebRTC team voice chat)**.

---

## Key Upgrades in v5.1.0

### 1. Genuine 31.44 MiB Original Bundled Asset Library (93 Files — 100% Loaded, 0 Unused)
See [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) and [`game-web/public/asset_inventory.json`](game-web/public/asset_inventory.json) for the complete file-by-file verification table:
- **14 Original AAA Artworks (`art/*.jpg` — 10.67 MiB):** Startup hero, hangar lobby, all 9 map previews, Boss Reckoning campaign art, and Male/Female Operator showcases.
- **12 Complete 512×512 Multi-Channel PBR Material Sets (`textures/pbr/*.png` — 39 Albedo/Normal/Roughness/Metallic maps, 8.85 MiB):** Loaded through `AssetManager.ts` with Android `Low` / `Medium` / `High` Texture Quality scaling.
- **24 Original Studio WAV Audio Tracks & Spatial SFX (`audio/*.wav` — 11.53 MiB):** 4 looping stereo soundtracks (Menu, Stealth, Combat, Boss Reckoning), 8 distinct weapon audio classes, reload Foley, footsteps, 4 vehicle engine/rotor loops, drone rotors, rain/wind weather ambience, and victory stinger with distance attenuation & indoor acoustics.
- **16 Binary GLTF 2.0 `.glb` 3D Models (`models/*.glb` — 398.9 KiB):** Watchtowers, radar domes, hangar arches, shipping containers, bunkers, interior command desks, server racks, supply crates, pine trees, alpine boulders, street lamps, barricades, helipad beacons, armored APC hull, patrol boat hull, and recon drone chassis.

### 2. 6-Chapter 30-Mission Story Campaign & Cinematic Briefings
- **30 Playable Story Missions (`campaignMissions.ts`):** 6 chapters × 5 missions each with multi-stage objectives, mid-mission checkpoint restoration (+HP/Shield/Ammo), **Recruit (`0.8x`) / Veteran (`1.0x`) / Elite (`1.35x`)** difficulty selector, boss battles, star ratings, replayability, and Strike Coins + Elite Diamonds rewards.
- **Cinematic 2.2s Tactical Intro Camera Fly-In** on Story Missions and Open World deployment.

### 3. Expanded 520m × 520m 8-District Open World Frontier & 9 Playable Maps
- **8 Connected Open World Districts:** Modern City Plaza, Military Airbase, Industrial Complex, Desert FOB, Pine Forest Village, **Alpine Mountain Ridge**, **Waterfront Harbor & Lake**, and **Hidden Canyon Bunker**.
- **10 Drivable Vehicles with Cockpits, Steering Wheels, Dashboards & Damage Smoke:** Military Jeep, Armored SUV, Sports Car, Combat Motorcycle, Cargo Truck, Patrol Speedboat, Recon Helicopter, **Armored APC**, **Dune Buggy**, and **Amphibious Coastal Hovercraft** (glides across both land and water), supporting **First-Person Cockpit View** and **Third-Person Chase View**.
- **6 Enterable Furnished Buildings, 12 Supply Caches & 3 Hidden Discoverable Locations** awarding bonus Strike Coins & Elite Diamonds.
- **9 Playable Standalone Tactical Maps:** Added **Alpine Mountain Ridge** and **Waterfront Naval Harbor** alongside Open World, Urban Outpost, Industrial Complex, Desert FOB, Forest Tactical, Indoor CQB, and Night Ops.

### 4. Upgraded 3D Character Animations, 2/3/4-Finger Control Presets & Live Synced Multiplayer
- **Full 3D Character Animation State Machine:** Idle breathing, walk/sprint stride, jump tuck, crouch, ADS brace, firing recoil, 3-stage reload, weapon-switch dip, grenade throw swing, and hit flinch.
- **2-Finger, 3-Finger & 4-Finger Customizable Control Presets:** Top-left index Fire trigger (`3-Finger` & `4-Finger`) + top-right index ADS/Jump claw cluster (`4-Finger`), custom vertical offset sliders, saved HUD layouts, and instant **Training Range** test launch from Settings.
- **Live Synchronized Multiplayer Verified:** Tested live across 4 concurrent clients on `zescjawpvuxahinvwpcr` covering presence, movement, weapon firing, hit/damage & HP reduction, eliminations, match results, automatic host ownership transfer on disconnect, and clean reconnect restoration (~9 ms avg event latency).

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK (v5.1.0)
Download [`release/mobeen-strike-ar-v5.1.0-signed.apk`](release/mobeen-strike-ar-v5.1.0-signed.apk) (or `release/mobeen-strike-ar-latest-signed.apk`) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over `v5.0.0` (identical release keystore certificate):
```bash
adb install -r release/mobeen-strike-ar-v5.1.0-signed.apk
```

### Build From Source
```bash
# 1. Regenerate asset inventory, test & build TypeScript/Three.js engine into Android assets
node scripts/generate_asset_inventory.mjs
cd game-web
npm install
npm test
npm run build

# 2. Run Android Kotlin unit tests & build signed release APK
cd ../android
echo "sdk.dir=$ANDROID_HOME" > local.properties
gradle --no-daemon testDebugUnitTest assembleRelease
```

See [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md) for the honest `PASS / FAIL / NOT TESTED / BLOCKED` verification report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 93-file asset inventory.
