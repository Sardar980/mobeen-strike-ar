# Mobeen Strike AR — Tactical Combat • Next Generation (v2.1.0)

**CREATED & DESIGNED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v2.1.0):** [`release/mobeen-strike-ar-v2.1.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-v2.1.0-signed.apk)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=3`, `versionName=2.1.0`, `minSdk=28`, `targetSdk=35`)

A real, installable, signed Android 3D AR multiplayer laser-tag game combining **native Android Kotlin + CameraX + Google ARCore SDK (`1.45.0`) + Android NSD Local Wi-Fi LAN + Native Automatic Landscape Rotation & WhatsApp Share Bridge** with a **hardware-accelerated Three.js WebGL2 3D + HTML5/CSS3/TypeScript engine and AAA UI**.

---

## Key Features (v2.1.0)

### 1. AAA Startup Branding, Real Native Camera & Automatic Landscape Gameplay
- **AAA Startup / Splash Screen**: Metallic gold & silver military typography, live 3D atmospheric background, progress sequence, procedural startup chord, and zero third-party logos.
- **Native Android CameraX live camera preview** layered behind the transparent Three.js 3D combat canvas and HUD.
- **Automatic Landscape Rotation**: Automatically switches to bidirectional fullscreen landscape (`SCREEN_ORIENTATION_SENSOR_LANDSCAPE`) on match start, recalculating WebGL canvas, Three.js projection matrix, safe-area insets, and HUD without resetting match state, and restores user preference (`Auto Rotate`, `Landscape Lock`, or `Portrait Menu`) on exit.
- **Honest Runtime AR Detection**: Confirmed ARCore + Depth API where supported; CameraX + real-time YUV estimated cover on low-end devices (Infinix Smart 9, Tecno, Redmi, Samsung A-series); Non-AR 3D Practice Arena fallback if camera is unavailable.

### 2. Complete Playable Combat Modes & 3-Slot Weapon HUD
- **Solo & Special Operations**: Solo 3D AR, Drone Survival, Boss Hunt (3 multi-phase bosses), Training Ground, Capture the Core, Domination, Extraction, Cyber War, Alien Machine Invasion, Mech Battles, Co-op Boss Raid, Squad Missions, Daily Challenge, Special Event, and 11+ progressive Campaign Missions.
- **Multiplayer Modes & Capacities**: Free For All, Team Deathmatch, Ranked, Casual, Private Friends, and squad scales from **1v1 up to 12v12 (24 concurrent players benchmarked live on Supabase Realtime)** plus zero-internet Local Wi-Fi / Hotspot LAN.
- **In-Match Tactical HUD**: Clickable 3-weapon-slot switcher (Primary / Secondary / Special), live 2D Tactical Radar Mini-Map, Dynamic Combat Event banners (`OVERCHARGE SURGE`, `ION STORM`, `SCOUT DROP`), enemy damage state indicators, tactical/grenade cooldowns, and Pause Menu with Resume & Quit Confirmation.

### 3. 3D Arsenal, Factory Workshop, Store & Free Battle Pass
- **13 3D Energy Weapons** including **Viper Pistol** → **Gaper** → **Onyx** secondary progression, 7+ primary energy rifles/SMGs/shotguns/cannons, 8 tactical/grenade devices, 6 rarity tiers (Common → Mythic), 4 3D military operators, and 3 orbiting companion drones.
- **Factory Workshop**: Real-time 360° Three.js 3D weapon inspector, animated cosmetic finishes, custom colors, 3D visual attachments, Drone/Armor skins, Tactical Helmets, Combat Gloves, Commander Emblems, and Lobby Banners.
- **Armory Store & Free 15-Tier Season 1 Battle Pass**: 100% earnable via gameplay Coins and Daily Login rewards with full transaction history.

### 4. Private Rooms, Explicit WhatsApp Invites & Host Approval
- Create a private room with optional password and **Host Approval** enabled, share via explicit user-triggered **WhatsApp / Android Share Sheet** (`com.sardarmobeen.mobeenstrikear://room/CODE` and `https://mobeen-strike-ar.vercel.app/?join=CODE`), approve/reject join requests in the room lobby, handle room expiry and automatic host transfer/closure on leave, and validate match results server-side via Supabase Edge Functions (`msar-validate-match`, `msar-room-action`, `msar-delete-account`).

### 5. Complete Auth, Password Recovery & Offline Guest Mode
- **Google/Gmail OAuth** (PKCE + Android Custom Tabs deep link), **Email Login & Signup** (with Confirm Password & duplicate detection), **Forgot Password** (60s resend rate limit), **Dedicated Password Reset Recovery Screen** (validates recovery session, handles expired/invalid tokens, saves new password to Supabase), **Account Security** (change password, change email, revoke all sessions, delete account), and **100% Offline Guest Mode** with duplicate-protected cloud migration.

### 6. Advanced Settings & Minimal Permissions
- Graphics (`Low`/`Medium`/`High`/`Ultra`), FPS (`30`/`60`), Texture/Shadow/Effects quality, Resolution Scale, Dynamic Resolution, Battery Saver, Camera/Aim/ADS sensitivity, Gyroscope toggle, Orientation Mode, HUD Layout (`Standard`/`Compact`/`4-Finger Claw`), Left/Right-Handed toggle, Colorblind palettes, Voice Chat preference, Languages (`EN`/`UR`/`AR`/`ES`), and **Live Network Diagnostics**.
- **Minimal Permissions**: Only `CAMERA`, `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`, and `VIBRATE`. **No microphone or location permissions requested.**

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK (v2.1.0)
Download [`release/mobeen-strike-ar-v2.1.0-signed.apk`](release/mobeen-strike-ar-v2.1.0-signed.apk) (or `release/mobeen-strike-ar-latest-signed.apk`) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over v1.0.0/v2.0.0:
```bash
adb install -r release/mobeen-strike-ar-v2.1.0-signed.apk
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

See [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md), [`docs/ANDROID_COMPATIBILITY.md`](docs/ANDROID_COMPATIBILITY.md), and [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md) for full setup and verified live test/benchmark reports.
