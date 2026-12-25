# Mobeen Strike AR — Ultimate AAA 3D Mobile Shooter & Room-Scale AR Game (v7.0.0)

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **Direct Signed Android APK (v7.0.0 — GitHub Release):** [`mobeen-strike-ar-v7.0.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/releases/download/v7.0.0/mobeen-strike-ar-v7.0.0-signed.apk) (**187.02 MiB / 196.11 MB** compressed · **199.62 MiB** uncompressed installed size · **262 genuine bundled assets** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=10`, `versionName=7.0.0`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `fb5f638408f4de465bd1943dc97e6d625b8c00d96c5eba8cebd7ed5e4e0bbb1e`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across upgrades)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Bidirectional `sensorLandscape` Rotation + Strictly On-Demand Runtime Permissions + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## Major Upgrades in v7.0.0

### 1. Full-Screen Rendering & CameraX Fixes
- Removed the near-plane clipping `fps_arms_rig.glb` mesh and adjusted camera near plane (`0.04`) and weapon GLB orientation (`rotation.y = 0`), permanently eliminating the giant brown foreground polygon, black z-fighting lines, and sideways weapon bug.
- Configured Android edge-to-edge full-screen rendering (`LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES`, zero root padding, `PreviewView.ScaleType.FILL_CENTER`) so live CameraX preview and Three.js WebGL viewport fill 100% of the screen in landscape with proper safe-area insets.
- Strict environment separation: **Real Home AR Mode** renders only the rear camera + ARCore surface placement ring (zero random injected furniture), while **Normal 3D Solo** deploys the original architectural **Tactical Residence** interior map plus 9 additional maps (10 total).

### 2. Genuine 186.01 MiB Full-HD Asset Library (262 Files — 0 Unused / 0 Padding)
See [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) and [`game-web/public/asset_inventory.json`](game-web/public/asset_inventory.json):
- **24 CAD-Beveled 3D Weapon Models (`models/weapons/*.glb`):** Unique beveled silhouettes covering Pistols, Revolvers, Assault Rifles, Carbines, Bullpups, SMGs, Pump & Auto Shotguns (`AA-12`), Bolt & Semi-Auto Snipers (`SVD`), DMRs, and LMGs, with 360° Armory inspection.
- **8-Slot / 23-Attachment Modular 3D Gunsmith (`models/attachments/*.glb`):** Optics (`Red-Dot`, `Holo`, `2x`, `3x`, `4x ACOG`, `6x`, `8x Sniper` with live ADS `zoomFov` scaling from `50°` down to `14°`), Muzzles, Barrels, Handguards, Underbarrel Grips, Magazines, Stocks, and Rail Lasers/Flashlights with per-weapon compatibility gating.
- **14 Full-HD `1024×1024` PBR Weapon Skins (`textures/skins/*.png` — 42 maps):** Standard Gunmetal, Matte Black, Tactical Black Hex, Military Olive, Desert Coyote, Woodland Recon, Arctic Frost, Digital Camo, Urban Hex, Carbon Fiber, Brushed Steel Metallic, Polished Silver, Cyber Plasma Pulse, and 24K Engraved Gold.
- **10 Distinct 3D Throwables & Tactical Devices (`models/throwables/*.glb`):** Frag, Smoke (volumetric puffs + hiss), Flash, Stun, Incendiary (3D fire DoT), Decoy, EMP, Sensor Beacon (radar pulse), Distraction Charge, and Training Chalk Grenade.
- **Functional Armor Vests, Ballistic Helmets, Carry Backpacks & Holsters (`models/gear/*.glb`):** Armor Vests (20%/35%/50% body damage reduction with real durability), Ballistic Helmets (20%/35%/50% headshot protection with durability), Backpacks (+2/+4 throwable charges & reserve magazines), and Holsters (faster weapon swap speed ONLY — zero fake bullet protection).
- **16 Distinct Selectable 3D Operators (`models/characters/*.glb` + `textures/characters/*.png` — 32 HD maps):** 4 MIT skeletal human rigs paired with 16 unique `1024×1024` uniform/armor PBR texture sets and progression unlocks.
- **39 Studio WAV Audio Tracks (`audio/*.wav`):** 24 soundtracks & weapon/vehicle SFX + 4 equipment foley WAVs + **11 original spoken tactical radio voice callouts** (`Enemy spotted`, `Taking fire`, `Reloading`, `Cover me`, `Need backup`, `Moving`, `Enemy down`, `Player eliminated`, `Team move`, `Victory`, `Defeat`).

### 3. Combat Realism, Spectator Mode, Minimap & 12-Player 6-Team Multiplayer
- **Persistent 100 HP & Spectator Mode:** Players start at 100 HP with zero mid-round HP resets; reaching 0 HP transitions into live Spectator Mode cycling through surviving players.
- **Tactical HUD Upgrade:** Bottom-left Player Health + Vest/Helmet Durability pod (no central health line), top-left All-Connected-Players live status panel, top-right Synchronized Minimap with North-Up / Rotating toggle and tap-to-expand Full Map Modal, and Quick Radio Callout strip.
- **2–12 Player Free Private Rooms & 6 Teams (`alpha`..`foxtrot`):** Verified live on Supabase Realtime across 12 concurrent clients and 6 teams with Host Auto-Balance, WhatsApp room invites, clean host transfer, reconnect restoration, and **zero auto-bots** unless explicitly enabled by the host.
- **Cinematic 3D Soldier Startup Screen:** Real 8-stage asset preloading progress (`0% → 100%`) with retry recovery.

---

## Quick Install & Build

### Install the Signed Android APK (v7.0.0)
Download [`mobeen-strike-ar-v7.0.0-signed.apk`](https://github.com/Sardar980/mobeen-strike-ar/releases/download/v7.0.0/mobeen-strike-ar-v7.0.0-signed.apk) to any Android 12–16 device (`minSdk 28+`) and install or upgrade in-place over `v6.0.0`:
```bash
adb install -r mobeen-strike-ar-v7.0.0-signed.apk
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

See [`docs/V7_RELEASE_REPORT.md`](docs/V7_RELEASE_REPORT.md) for the complete honest `PASS / FAIL / BLOCKED / NOT TESTED` verification report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 262-file asset inventory.
