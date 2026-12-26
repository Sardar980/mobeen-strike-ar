# Mobeen Strike AR — Final Ultimate Master Overhaul (v8.1.2)

**CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **GitHub Release (v8.1.2):** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.2
- **Direct Signed Android APK (Google Drive):** https://drive.google.com/file/d/1NVBXda78e8L36_dwJeA2J9RNOAHmIo-F/view?usp=sharing
- **Signed Android APK (v8.1.2):** `mobeen-strike-ar-v8.1.2-signed.apk` (**253.31 MiB / 265,613,177 bytes** compressed · **425 genuine bundled assets / 250.75 MiB** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=16`, `versionName=8.1.2`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `2300135eb29fec8b3599a021fb7de5bf042a3506c1582e738d279a150ebd5caf`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across `v1.0.0 → v7.1.1 → v8.0.0 → v8.0.1 → v8.1.1 → v8.1.2` seamless in-place upgrade)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical military FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Refresh-Aware Display Detection (`60/90/120 Hz`) + Bidirectional `sensorLandscape` Rotation + Real Android `VibrationEffect` Haptics + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## What's New in v8.1.2 — Final Ultimate Master Overhaul

1. **Real 3D Cinematic Startup Sequence (`ThreeStartupIntro.ts`) & Distinct Studio Soundtracks:**
   - Full Three.js WebGL2 3D rotating metallic **`MOBEEN STRIKE AR`** logo plaque + 3D metallic **`CREATED BY SARDAR MOBEEN / MOBEEN DIGITAL SOLUTIONS`** credit plaque with sweeping studio spotlight, volumetric smoke, golden embers, genuine asset preload percentage, and `Skip Intro`.
   - Separate original 44.1kHz stereo studio soundtracks: `music_startup_cinematic.wav` (startup intro), `music_lobby_ambient.wav` (dedicated Lobby soundtrack), `music_campaign_briefing.wav` (mission briefings), plus 4 new tactical drone SFX (`sfx_drone_{deploy,lock,strike,recall}.wav`) — **67 original studio WAV tracks** total.
2. **Redesigned Military Command Lobby & Armory `◀ / ▶` Weapon Turntable Navigation:**
   - Full-body 3D operator lobby with functional navigation for Play, Solo Open World, Campaign, Multiplayer, Missions, Armory, Operators, Loadout, Shop, Inventory, Events, Achievements, Settings, and Friends, plus quick Civilian/Military/Gorilla deploy buttons.
   - Armory features Assault Rifles, SMGs, Pistols, Sniper Rifles, Shotguns, Melee (4 CAD blades), Special Equipment, Skins (18), Gunsmith, Operators (54), and Loadouts — plus working **`◀` / `▶` weapon-cycling arrows** (`#btn-weapon-prev`, `#btn-weapon-next`) flanking the centered 3D weapon turntable.
3. **54 Distinct Articulated 3D Operators Across 5 Explicit Categories:**
   - `All (54)` | `Male (25)` | `Female (25)` | **`👕 Normal Clothing (10)`** | **`🎖️ Military / Tactical (40)`** | **`🦍 Gorilla Operators (4)`**.
   - Added 10 Normal Clothing civilian operators (`Tariq Vance`, `Omar Sharif`, `Daniel Brooks`, `Bilal Qazi`, `Hamza Sheikh`, `Zoya Mirza`, `Elena Rostova`, `Amina Khan`, `Sophia Chen`, `Maya Patel`) with 5 sculpted 3D civilian/casual/formal outfits (`civilian_suit`, `civilian_blazer`, `civilian_trench`, `civilian_hoodie`, `civilian_casual`) and 20 new 1024×1024 PBR PNGs (`108` character PNGs total).
4. **Expanded Pakistan & International Open World Environments + Realistic Human Enemy Soldiers:**
   - **Islamabad, Lahore, Karachi & Peshawar District (`ow_pakistan_metro`)**: Walkable multi-storey sandstone civic & bazaar buildings with open doorways, timber balconies, IGI-inspired military checkpoint guardhouse, fuel storage silos, Margalla Hills, and photorealistic `map_pakistan_metro.jpg` + sandstone PBRs.
   - **Istanbul & Turkish Coastal Harbor (`ow_istanbul_coast`)**: Turquoise Bosphorus bay, concrete harbor pier, HESCO beach fortifications, terraced stone coastal villas, watchtower, patrol boat, and `map_istanbul_coast.jpg` + coastal stone PBRs.
   - Alongside **Kaghan Valley**, **Naran Alpine Terrain**, **Swat Valley**, and **Gilgit-Baltistan & Karakoram** (6 selectable Open World maps + Classic 520m Frontier + 11 tactical arenas = **18 playable maps**).
   - Solo Open World spawns **8 realistic articulated 3D human enemy soldiers** (zero cartoon robots or unwanted enemy AI drones) plus **4–5 drivable military vehicles** cleanly parked along road lanes.
5. **Complete Player-Controlled Military Drone System (Solo Open World & Permitted Multiplayer):**
   - Deploy (`🛸 DRONE`), 3D movement + altitude controls (`▲ ALT+` / `▼ ALT-`), `1x/2x` camera zoom, hostile-only target locking (`🎯 LOCK`), real guided combat strikes (`🚀 STRIKE`, dealing 68 HP damage + missile streak + explosion VFX + elimination credit), battery & 4-missile ordnance limits, and `↩ RECALL` with auto-recharge.
6. **Redesigned Battle HUD + Two Configurable Extra Action Buttons + Opt-In MP Friend Cam + 40 Playable IGI Missions:**
   - Two customizable extra action buttons (`#hud-extra-btn-1`, `#hud-extra-btn-2`) configurable in Settings (`#g-extra-1`, `#g-extra-2`) to any of 9 real gameplay actions, automatically disabled when unavailable.
   - Opt-in Multiplayer Friend Camera button (`#hud-friend-cam-btn`, strictly separate from Drone Cam, with clean MediaStream teardown on exit) + WebRTC Voice controls.
   - Expanded Story Campaign to **40 genuinely playable IGI-style missions across 8 chapters** (adding **Chapter VII: Operation Margalla & Indus** and **Chapter VIII: Operation Bosphorus**).

---

## Preserved Releases
- **v8.1.1:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.1 (Drive APK: `1HNfuyYZF9BD3P5S62T9Lc2cM6PSam7rd`, tag `v8.1.1-backup`)
- **v8.0.1:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.0.1 (Drive APK: `1nhvQiGMi0cyhy2BUeTKZGEZ8vVYItLLU`, tag `v8.0.1-backup`)
- **v8.0.0:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.0.0 (tag `v8.0.0-backup`)
- **v7.1.1:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v7.1.1 (tag `v7.1.1-backup`)

---

## Build From Source
```bash
# 1. Regenerate asset inventory, run Vitest & build TypeScript/Three.js bundle
node scripts/generate_asset_inventory.mjs
cd game-web && npm install && npm test && npm run build

# 2. Run Android Kotlin unit tests & build signed release APK
cd ../android
echo "sdk.dir=$ANDROID_HOME" > local.properties
gradle --no-daemon testDebugUnitTest assembleRelease
```

See [`docs/V812_RELEASE_REPORT.md`](docs/V812_RELEASE_REPORT.md) for the complete honest 20-point `PASS / FAIL / PARTIALLY TESTED / BLOCKED / NOT TESTED` report, [`docs/UE5_MIGRATION_PROPOSAL.md`](docs/UE5_MIGRATION_PROPOSAL.md) for the engine audit, and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 425-file asset inventory.
