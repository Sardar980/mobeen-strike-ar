# Mobeen Strike AR — Complete Premium 3D FPS + AR Game (v4.0.0)

**CREATED & DESIGNED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v4.0.0):** [`release/mobeen-strike-ar-v4.0.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-v4.0.0-signed.apk)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=6`, `versionName=4.0.0`, `minSdk=28`, `targetSdk=35`)

A real, installable, signed Android 3D Tactical FPS & AR multiplayer laser-tag game combining **native Android Kotlin + Sharp HD CameraX (`960×540` / `1280×720` / `1920×1080` + continuous center AF/AE) + Google ARCore SDK (`1.45.0`) + Verified Android HTTPS App Links (`assetlinks.json`) + Android NSD Local Wi-Fi LAN + Automatic Landscape Rotation & WhatsApp Share Bridge** with a **hardware-accelerated Three.js WebGL2 PBR 3D engine (6 playable tactical maps, realistic multi-rotor quadcopter/hexacopter UAVs, male/female customizable operators, bottom-left segmented FPS HUD, and realistic spatial gunfire audio)**.

---

## Key Upgrades in v4.0.0

### 1. Absolute WeatherWise Isolation & Dedicated Authentication Routes
- **Zero Cross-App Links:** Audited 100% of repository code, manifests, callbacks, and routes — zero WeatherWise URLs, package IDs, or callbacks exist anywhere.
- **Dedicated Game Auth & Invite URLs (`vercel.json` + `/.well-known/assetlinks.json` + `AndroidManifest.xml`):**
  - `https://mobeen-strike-ar.vercel.app/auth/callback` (Google OAuth Web)
  - `https://mobeen-strike-ar.vercel.app/auth/confirm` (Branded Email Confirmation screen with **"Open Mobeen Strike AR"**)
  - `https://mobeen-strike-ar.vercel.app/auth/reset-password` (Dedicated Password Recovery screen)
  - `https://mobeen-strike-ar.vercel.app/?join=ROOM_CODE` (Verified Android HTTPS App Link — opens Mobeen Strike AR directly when installed, or shows a branded Mobeen Strike AR APK install & join card)
  - `com.sardarmobeen.mobeenstrikear://auth/callback` (Android Custom Tabs callback + automatic `native:appResumed` auth refresh)
- **Email Rate-Limit Protection:** 60-second resend cooldown on signup verification & password reset + clear Gmail built-in mailer rate-limit messaging.

### 2. Fixed FPS Health HUD, Compass, Jump & Realistic Combat Audio
- **Zero Center Health Line:** Removed the obstructing center-bottom health bar completely.
- **Bottom-Left Segmented Health Pod:** Compact left-edge pod with `❤️` heart icon, numerical health percentage, **10 discrete segmented health pips**, and **6 shield pips**.
- **Target-Locked Floating Enemy Nameplate:** Enemy HP bar floats cleanly *above* the targeted hostile only — never crossing the center crosshair.
- **Top Tactical Compass & Full Mobile Controls:** Cardinal compass (`N/NE/E/SE/S/SW/W/NW • 000°`), indoor/outdoor acoustics tag, Jump (`⬆` / Space), Sprint, Crouch, ADS, Left Joystick, and 3-slot weapon switcher.
- **Zero "Ding Ding" Audio:** Replaced beeping SFX with distinct realistic gunfire per weapon class, mechanical reload/weapon-switch audio, footsteps, landing thuds, indoor echo vs. outdoor acoustics, subtle quadcopter rotor hum, and independent Master / Effects / Music / Voice + Mute All controls.

### 3. 6 Genuinely Playable 3D Maps, Realistic Multi-Rotor Drones & Customizable Operators
- **6 Playable Maps (`TacticalArenaBuilder.ts`):** Urban Outpost, Industrial Facility, Desert Military Outpost, Forest Tactical, Indoor CQB Complex, and Night Operations — each with real AABB collision, cover, indoor acoustic zones, and spawn points (strictly separated from live CameraX rear-camera AR).
- **Realistic Multi-Rotor UAVs (`ThreeAssetFactory.ts`):** Carbon-fiber 4-rotor Recon/Surveillance quadcopters and 6-rotor Heavy/Boss hexacopters with spinning propellers, brushless motors, landing skids, navigation LEDs, and 3-axis camera gimbals.
- **Male/Female Operators & Separate Outfits:** Select Male or Female operator models with separately selectable **Tactical Jackets**, **Combat Uniforms**, **Protective Masks**, and **Backpacks**.

### 4. Flexible Free Private Rooms (2–24 Players, 2–4 Teams) & Fair Economy
- **100% Free Private Rooms:** Pure FFA (`2, 3, 4, 5, 6, 7, 8..24` individual players — never forced into 2 teams) and Multi-Team Battles (`1v1`, `2v2`, `2v3`, `3v3`, **`2v2v2`**, `4v4`, **`3v3v2`**, and Custom 2–4 Teams: Alpha / Omega / Delta / Bravo), map selector, bot difficulty, and verified WhatsApp invites.
- **Diamond (`💎`), Blue/Platinum (`P`), and Tactical Points (`⚡ PT`) Economy:** Replaced childish yellow coins with authentic completed-match reward tiers (`20 / 30 / 50 / 100 PT` + Diamonds & Platinum), Store (`Jackets & Outfits`, Weapons, Equipment, Skins), Factory 3D Workshop, and Free 15-Tier Season 1 Battle Pass.
- **Minimal Permissions:** Only `CAMERA`, `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`, and `VIBRATE`. **No microphone or location permissions requested.**

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK (v4.0.0)
Download [`release/mobeen-strike-ar-v4.0.0-signed.apk`](release/mobeen-strike-ar-v4.0.0-signed.apk) (or `release/mobeen-strike-ar-latest-signed.apk`) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over previous versions:
```bash
adb install -r release/mobeen-strike-ar-v4.0.0-signed.apk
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

See [`docs/UNITY_AR_FOUNDATION_MIGRATION.md`](docs/UNITY_AR_FOUNDATION_MIGRATION.md), [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md), [`docs/ANDROID_COMPATIBILITY.md`](docs/ANDROID_COMPATIBILITY.md), and [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md) for the Unity URP/AR Foundation migration plan, Supabase Auth Dashboard setup checklist, and verified test report.
