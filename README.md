# Mobeen Strike AR — Advanced Multiplayer Augmented Reality Game

**Created & Developed by Sardar Mobeen**

A real, installable, signed Android AR laser-tag & drone combat game combining **native Android Kotlin + CameraX + Google ARCore SDK + Android NSD Local Wi-Fi LAN** with a **premium responsive HTML5/CSS3/TypeScript 3D AR engine and HUD**.

---

## Key Features

### 1. Real Native Camera & Transparent AR Modes
- **Native Android CameraX live camera preview** layered physically behind a hardware-accelerated transparent AR HUD and 3D perspective combat renderer.
- **Runtime Device Capability Detection** (no fake ARCore or depth claims):
  - **Confirmed ARCore + Depth API** on supported hardware.
  - **CameraX Compatibility + Estimated Vision Cover** on low-end devices (Infinix Smart 9, Tecno, Redmi, Samsung A-series) with real-time YUV luminance & edge-gradient foreground cover estimation (walls, furniture edges, near cloth silhouettes) transparently labeled as estimated.
  - **Non-AR Practice Arena Fallback** when camera permission is denied or unavailable.
- **Low-End Performance Engineering**: Automatic Low/Medium/High preset detection, 30/60 FPS limiter, Battery-Saving mode, Camera Quality profiles (480p / 540p / 720p), zero-asset procedural WebAudio synthesizer.

### 2. All 8 Playable Game Modes & 14 Campaign Missions
1. **Team Deathmatch (TDM)**
2. **Free For All (FFA)**
3. **Private Friends Battle** (Room Codes + Optional Password)
4. **Drone Survival** (Escalating waves of Scout, Striker, Heavy Shield, EMP Disruptor & Stealth Assassin drones + Boss every 5th wave)
5. **Boss Drone Battles** (3 multi-phase bosses: *Omega Sentinel Mk-IV*, *Plasma Leviathan*, *Cyber Valkyrie Apex*)
6. **Mission Campaign** (14 progressive missions: Beginner Training, Aim, Accuracy, Tactical Reload, Elimination, Relay Core Defense, Timed Blitz, Survival, Stealth Ambush & Boss Raids with 3-star scoring)
7. **Practice Range** (Holographic targets & optional practice bots)
8. **Training Tutorial** (Interactive step-by-step AR safe play tutorial)

### 3. Fictional Energy Arsenal, Abilities & Companions
- **7 Fictional Energy Weapons**: Pulse-9 Energy Pistol, Vanguard Plasma Rifle, Hyperion Laser SMG, Nova Scatter Blaster, Spectre Precision Blaster, Titan Ion Cannon, Gemini Dual Blasters.
- **Primary & Secondary slots**, 5 upgrade levels per weapon, 3 attachments (*Optics*, *Energy Core*, *Cooling Vent*), weapon skins, and Exosuit Armor/Shield upgrades (LV 1–10) + Armor Skins.
- **7 Tactical Abilities**: Energy Grenade, EMP Disruptor, Aegis Holo-Shield, Nano-Repair Pulse, Overclock Surge, AR Drone Scanner, Hologram Decoy.
- **3 Orbiting Companion Drones**: Scout Orb Mk-I, Aegis Guardian, Striker Wasp X.

### 4. Online & Local Wi-Fi Multiplayer + Social System
- **Online Multiplayer**: Supabase Realtime (Broadcast + Presence) with 2v2, 3v3, 4v4, TDM, FFA, Custom Rules, Spectator Mode, Ready/Unready, Team Selection, Safe Text-Only Lobby Chat, Match Countdown, Ping RTT, Auto-Reconnection, and Rematch Voting.
- **Local Wi-Fi / Mobile Hotspot LAN**: Native Android `NsdManager` discovery + embedded Kotlin TCP relay server for zero-internet two-device battles.
- **Server-Authoritative Anti-Cheat Validation**: Supabase Edge Function (`validate-match`) bounds-checks kill rate, fire rate, damage-per-hit, calculates XP/Coins/Rank, and persists match history atomically.
- **Complete Friends & Account System**: Google OAuth (Android Custom Tabs + PKCE deep link), Email/Password login & registration, Forgot Password, Guest Mode with Guest-to-Permanent upgrade, Player ID (`MS-XXXXXX`), Friends Search/Requests/Invites/Online Status, Recent Players, Block & Report, Global/Friends/Seasonal Leaderboards.

### 5. Accessibility, Safety & Minimal Permissions
- Left-handed / Right-handed HUD flip, Colorblind-friendly hit indicators (Default, Protanopia, Deuteranopia, Tritanopia), Custom Crosshair (style, color, size), Camera Aim Sensitivity, Haptics toggle, Languages (English, Urdu, Arabic, Spanish).
- **Minimal Permissions**: Only `CAMERA`, `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`, and `VIBRATE`. **No microphone or location permissions requested.**

---

## Repository Structure

```text
mobeen-strike-ar/
├── android/                  # Native Kotlin Android Gradle project (CameraX, ARCore, NSD LAN, WebViewAssetLoader)
├── game-web/                 # TypeScript + Vite + HTML5/CSS3 Game Engine, Audio & 13 UI Screens
├── supabase/
│   ├── config.toml           # Supabase Auth (Google OAuth, Anonymous Guest, Android deep-link)
│   ├── migrations/           # Complete PostgreSQL schema, RLS policies, triggers, views, indexes
│   └── functions/            # validate-match, room-action, delete-account Edge Functions
├── release/                  # Signed Android Release APK (verified with apksigner + aapt2)
└── docs/                     # Backend Setup, Compatibility Report, Build Guide, Testing Report, Safety & Privacy
```

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK
Transfer [`release/mobeen-strike-ar-v1.0.0-signed.apk`](release/mobeen-strike-ar-v1.0.0-signed.apk) to any Android 12–16 device (or `minSdk 28+`) and install it, or run:
```bash
adb install -r release/mobeen-strike-ar-v1.0.0-signed.apk
```

### Build From Source
```bash
# 1. Build HTML5/TypeScript engine & UI into Android assets
cd game-web
npm install
npm test
npm run build

# 2. Build signed Android APK
cd ../android
echo "sdk.dir=$ANDROID_HOME" > local.properties
gradle assembleRelease
```

See [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md) for connecting your Supabase project & Google OAuth, [`docs/ANDROID_COMPATIBILITY.md`](docs/ANDROID_COMPATIBILITY.md) for device support details, and [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md) for verified build & test results.
