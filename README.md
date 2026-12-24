# Mobeen Strike AR — Tactical Combat • Next Generation (v3.0.0)

**CREATED & DESIGNED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v3.0.0):** [`release/mobeen-strike-ar-v3.0.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-v3.0.0-signed.apk)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=5`, `versionName=3.0.0`, `minSdk=28`, `targetSdk=35`)

A real, installable, signed Android 3D Tactical FPS & AR multiplayer laser-tag game combining **native Android Kotlin + CameraX + Google ARCore SDK (`1.45.0`) + Android NSD Local Wi-Fi LAN + Native Automatic Landscape Rotation & WhatsApp Share Bridge** with a **hardware-accelerated Three.js WebGL2 PBR 3D engine (PMREM IBL reflections, soft shadows, realistic articulated weapons & tactical operators, walkable Urban Outpost battle map) and AAA tactical UI**.

---

## Key Features (v3.0.0 — Premium Realistic 3D Tactical FPS + AR Overhaul)

### 1. Realistic PBR 3D Weapons, Tactical Operators & Military Command Hangar
- **Procedural PBR Materials & IBL Reflections (`PbrMaterials.ts`)**: Brushed gunmetal, diamond-stippled polymer, ripstop tactical fabric, weathered concrete, asphalt, steel armor plating, `PMREMGenerator` environment reflections, and `PCFSoftShadowMap` shadows (auto-scaled for Low/Medium/High/Ultra graphics).
- **Articulated 3D Weapons (`ThreeAssetFactory.ts`)**: Realistic proportions with upper/lower receivers, Picatinny rails, M-LOK handguards, muzzle brakes, holo/precision optics, gloved first-person hands, **animated recoiling bolt/slide**, and **3-stage magazine drop/insert/bolt-rack reload animations** (inspectable 360° in Army & Factory with Fire + Reload tests).
- **Realistic Tactical 3D Operators**: FAST ballistic helmets, ARC rails, NVG mounts, comms ear-cups, reflective visors, MOLLE plate carriers with rifle mag pouches, radios, knee pads, and combat boots inside a PBR military command hangar lobby.

### 2. Walkable 3D Urban Outpost + Full FPS Controls (Separate from Real CameraX AR)
- **Urban Tactical Outpost (`TacticalArenaBuilder.ts`)**: Modern two-story concrete command building with **walkable interior room and open framed doorway**, tactical watch-house, armored military APC/SUV, concrete Jersey barriers, steel supply crates, sandbags, lamp posts, compound vegetation, drifting weather dust, and **AABB wall-sliding collision detection + playable map boundaries**.
- **Full FPS Controls & Spatial Audio**: Virtual multi-touch Left Joystick + WASD movement, **Sprint**, **Crouch**, **ADS (Aim Down Sights)** zoom & spread tightening, 3-slot weapon switching, dynamic 2D Radar Mini-Map, and WebAudio stereo-panned gunfire, footsteps, and mechanical mag/bolt reload audio.
- **Strict Real AR Separation**: Native CameraX + ARCore rear-camera gameplay stays 100% transparent over your real surroundings — the Urban Outpost renders only in clearly labelled Non-AR Tactical Mode when camera is off.

### 3. 100% Free Private Friends Multiplayer (2–24 Players) & All Modes
- **Free Private Rooms**: Create & share private rooms with **0 coins / 0 pass required** via room code, deep link (`com.sardarmobeen.mobeenstrikear://room/CODE`), web link (`https://mobeen-strike-ar.vercel.app/?join=CODE`), or explicit WhatsApp / Android Share Sheet.
- **Flexible Formats**: Free-for-All (`2–24` players, including 3 & 5 friends competing individually without forced teams), Team Battles (`1v1`, `2v2`, `3v3`, `4v4`, up to `12v12`), Host Approval, synced match launch, reconnect recovery, rematch voting, and optional clearly labelled `[BOT]` fills.
- **Solo & Special Operations**: Solo 3D AR, Drone Survival, Boss Hunt (3 multi-phase bosses), Training Ground, Capture the Core, Domination, Extraction, Cyber War, Alien Machine Invasion, Mech Battles, Co-op Boss Raid, Squad Missions, Daily Challenge, Special Event, and 11+ progressive Campaign Missions.

### 4. Complete Auth, Password Recovery, Offline Guest Mode & Economy
- **Google/Gmail OAuth** (PKCE + Android Custom Tabs deep link), **Email Login & Signup**, **Forgot Password & Recovery Screen**, **Account Security / Deletion**, and **100% Offline Guest Mode** with duplicate-protected cloud migration.
- **13 Weapons** (preserving **Viper Pistol** → **Gaper** → **Onyx** progression), 8 tactical/grenade devices, 6 rarities, Armory Store, Factory Workshop, and Free 15-Tier Season 1 Battle Pass.
- **Minimal Permissions**: Only `CAMERA`, `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`, and `VIBRATE`. **No microphone or location permissions requested.**

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK (v3.0.0)
Download [`release/mobeen-strike-ar-v3.0.0-signed.apk`](release/mobeen-strike-ar-v3.0.0-signed.apk) (or `release/mobeen-strike-ar-latest-signed.apk`) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over v1.0.0–v2.2.0:
```bash
adb install -r release/mobeen-strike-ar-v3.0.0-signed.apk
```

### Build From Source
```bash
# 1. Test & build TypeScript/Three.js engine into Android assets
cd game-web
npm install
npm test
npm run build

# 2. Run Android Kotlin unit tests & build signed release APK
cd ../android
echo "sdk.dir=$ANDROID_HOME" > local.properties
gradle --no-daemon testDebugUnitTest assembleRelease
```

See [`docs/UNITY_AR_FOUNDATION_MIGRATION.md`](docs/UNITY_AR_FOUNDATION_MIGRATION.md), [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md), [`docs/ANDROID_COMPATIBILITY.md`](docs/ANDROID_COMPATIBILITY.md), and [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md) for the Unity URP/AR Foundation migration blueprint, setup guide, and verified test report.
