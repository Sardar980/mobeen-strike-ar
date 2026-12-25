# Mobeen Strike AR — Complete AAA 3D Open-World + Tactical FPS + AR Game (v5.0.0)

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v5.0.0):** [`release/mobeen-strike-ar-v5.0.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/raw/main/release/mobeen-strike-ar-v5.0.0-signed.apk)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=7`, `versionName=5.0.0`, `minSdk=28`, `targetSdk=35`)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR — zero WeatherWise URLs, callbacks, or shared tables)

A real, installable, signed Android 3D Open-World, Tactical FPS, and Real-World AR multiplayer game combining **native Android Kotlin + Sharp HD CameraX (`960×540` / `1280×720` / `1920×1080` + continuous center AF/AE) + Google ARCore 6DoF Pose/Recenter Bridge (`1.45.0`) + Strictly On-Demand Runtime Permissions (Camera, Microphone, Optional Location) + Verified Android HTTPS App Links (`assetlinks.json`) + Automatic Landscape Rotation & WhatsApp Share Bridge** with a **hardware-accelerated Three.js WebGL2 PBR 3D engine (260m × 260m 6-biome Open World Frontier with 7 drivable vehicles, 6 Tactical Maps, 31+ distinct 3D weapons & grenades, full-body articulated male/female operators, FP/TP camera switching, 4-chapter 12-mission Story Campaign, and real WebRTC team voice chat)**.

---

## Key Upgrades in v5.0.0

### 1. Dedicated Supabase Project (`zescjawpvuxahinvwpcr`) & Complete Auth
- **100% Isolated Backend:** Migrated client defaults and `android/local.properties` to dedicated project `https://zescjawpvuxahinvwpcr.supabase.co` with publishable key only (zero `service_role` keys or database passwords in code or APK).
- **Consolidated RLS Schema Ready:** [`supabase/migrations/202612250001_v5_complete_schema.sql`](supabase/migrations/202612250001_v5_complete_schema.sql) defines all 15 `msar_*` tables with Row Level Security, indexes, leaderboard views, and dual-currency wallet columns.
- **Complete Auth Flow:** Google OAuth (Web + Android Custom Tabs), Email Registration (Full Name, Username with duplicate check, Email, Password, Confirm Password, Accept Terms), Email Login, **Remember Me / Save Login** (`localStorage` vs `sessionStorage`), Password Reset, and **100% Offline Guest Mode** with automatic progress merge.

### 2. Exact 3-Slot 3D Arsenal, 8 Visible 3D Weapon Skins & Dual Currency
- **Slot 1 — Primary (Pistols):** 10 realistic 3D pistols (`Glock 17`, `Glock 18C`, `Desert Eagle`, `M1911 Tactical`, `Beretta M9`, `USP .45`, `P226`, `Five-seveN`, `P250`, `Revolver .357`) + preserved legacy `Viper Pistol`, `Gaper`, and `Onyx`.
- **Slot 2 — Secondary (Main Guns):** 18 realistic 3D rifles, SMGs, shotguns, snipers, DMR & LMG (`AK-47`, `AK-74`, `M4A1`, `SCAR-L`, `AUG A3`, `FAMAS F1`, `G36C`, `MP5`, `UZI`, `MP7`, `P90`, `KRISS Vector`, `UMP45`, `M870 Combat Shotgun`, `AWM Precision Sniper`, `MK14 EBR DMR`, `M249 SAW LMG`) + legacy progression.
- **Slot 3 — Tertiary (Grenades & Tactical Equipment):** 11 items (`M67 Frag Grenade`, `M18 Smoke Grenade`, `Flashbang`, `Concussion Stun Grenade`, `Energy Grenade`, `EMP Pulse`, `Drone Disruptor`, `Shield Device`, `Decoy Device`, `Repair Module`, `Tactical Scanner`) — all with rotatable 360° 3D models in the Army Inspector.
- **Dual Currency Economy:** **Strike Coins (`🪙 SC`)** earned through gameplay/missions/Open World caches, and **Elite Diamonds (`💎 ED`)** premium currency with strict wallet enforcement and dual-currency transaction ledger.

### 3. Full-Body 3D Operator, First-Person / Third-Person Camera & AAA Lobby
- **Original AAA Background Artwork:** Custom-generated `art/startup_hero_bg.jpg` and `art/lobby_hangar_bg.jpg` with full-body head-to-toe 3D operator standing on a metallic command pedestal in the Lobby.
- **Operator Customization:** Male/Female models, 5 Skin Tones, 6 Hairstyles (or full FAST ballistic helmet), separately selectable Tactical Jackets, Combat Uniforms, Masks, Backpacks, and Open World Vehicle Livery Skins.
- **Real FP ↔ TP Camera Toggle:** Switch cleanly between **First-Person (animated hands + weapon)** and **Third-Person (full-body articulated operator stride + over-the-shoulder chase camera)** in Settings, Battle HUD (`👁️ FP/TP` or `V` key), or Pause Menu.

### 4. Seamless 260m × 260m 3D Open World Frontier & 4-Chapter Story Campaign
- **6 Biomes:** Central City Plaza, Military Airbase (runway + control tower), Industrial Warehouses, Desert FOB, Pine Forest Village, and Swimmable Azure Lake + Pier.
- **7 Drivable 3D Vehicles:** Military Jeep, Armored SUV, Sports Car, Combat Motorcycle, Cargo Truck, Patrol Speedboat (watercraft), and Recon Helicopter (vertical takeoff & flight physics).
- **World Interaction & Weather:** 4 enterable buildings with interactive swinging doors, 8 collectible supply caches (with auto-pickup toggle), Mission Command NPC, Day / Dusk / Night / Rain dynamic weather cycle, and **4-Chapter 12-Mission Story Campaign**.

### 5. Real WebRTC Team Voice Chat & Strictly On-Demand Android Permissions
- **WebRTC Voice Chat (`VoiceChatManager.ts`):** Real `RTCPeerConnection` peer mesh signaled over Supabase Realtime with Push-to-Talk, Mute/Unmute, Team vs All routing, and live speaking indicators.
- **Zero Startup Permission Prompts:** Camera is requested **only** when entering AR mode, Microphone **only** when enabling Voice Chat, and Coarse Location **only** if enabling optional Location-AR. Includes Settings permission status panel + Android App Settings recovery button.
- **100% Free Private Rooms:** Configurable **6, 8, or 10-character** collision-safe room codes, WhatsApp / Android Share links (`https://mobeen-strike-ar.vercel.app/?join=ROOM_CODE`), FFA (`2–24P`), Team Battles (`1v1`, `2v2`, `3v3`, `4v4`, `2v2v2`, `3v3v2`, Custom 2–4 Teams), Elimination, Objective Defense, and Co-op Missions.

---

## Quick Install & Build

### Install the Pre-Built Signed Android APK (v5.0.0)
Download [`release/mobeen-strike-ar-v5.0.0-signed.apk`](release/mobeen-strike-ar-v5.0.0-signed.apk) (or `release/mobeen-strike-ar-latest-signed.apk`) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over previous versions:
```bash
adb install -r release/mobeen-strike-ar-v5.0.0-signed.apk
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

See [`docs/BACKEND_SETUP.md`](docs/BACKEND_SETUP.md), [`docs/TESTING_REPORT.md`](docs/TESTING_REPORT.md), [`docs/ANDROID_COMPATIBILITY.md`](docs/ANDROID_COMPATIBILITY.md), and [`docs/UNITY_AR_FOUNDATION_MIGRATION.md`](docs/UNITY_AR_FOUNDATION_MIGRATION.md) for full backend setup, verification results, and architecture details.
