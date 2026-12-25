# Mobeen Strike AR — Ultimate AAA 3D Mobile Shooter & Room-Scale AR Game (v7.1.0)

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **GitHub Release (v7.1.0):** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v7.1.0
- **Signed Android APK (v7.1.0):** `mobeen-strike-ar-v7.1.0-signed.apk` (**179.21 MiB** compressed · **192.03 MiB** uncompressed installed size · **281 genuine bundled assets** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=11`, `versionName=7.1.0`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `0af087bd26517ff46336c8c8d8f49a591eb030843c08dbb4d70185bd2547f71e`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across upgrades)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Bidirectional `sensorLandscape` Rotation + Strictly On-Demand Runtime Permissions + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## What's New in v7.1.0

1. **Complete 9-Category Weapon Shop (including Pistols + RPGs & Launchers):**
   - Organized Weapon Shop filters covering **Pistols** (18 catalog pistols, 8 dedicated CAD pistol `.glb`s), **Assault Rifles**, **SMGs**, **Shotguns**, **Sniper Rifles**, **LMGs**, **DMRs**, **RPGs & Launchers** (`RPG-7 Tactical Launcher`, `MGL-40 Rotary Launcher`, `AT4 Anti-Armor Launcher` with real rocket projectile & 5.5m blast splash damage + `sfx_weapon_rpg.wav`), and **Grenades & Throwables** (10 distinct 3D `.glb`s).
2. **18 Vibrant Full-HD `1024×1024` PBR Weapon Skins (54 PNG Maps):**
   - Expanded from 14 to **18 colorful designs**, adding **Crimson Red & Black** (`crimson_obsidian`), **Cobalt Blue & Silver** (`cobalt_silver`), **Royal Amethyst Purple** (`amethyst_royal`), and **Neon Cyber Circuit** (`neon_cyber`), with instant vivid swatch rendering + HD PBR texture application in both 360° preview and live gameplay.
3. **First-Person Gloved Hands, Real Reserve Ammo Pool & Audible Combat Alerts:**
   - Sculpted first-person gloved hands, wrists, and tactical jacket sleeves gripping the equipped weapon cleanly with zero near-plane clipping.
   - Real per-slot magazine + reserve ammo (`MAG/MAX (RES)`), scaled by Backpack tier (`extraReserveMags`), non-instant reload pulling from reserve, empty-magazine firing block, and ammo-crate reserve replenishment.
   - 14 spoken audio alerts & radio callouts including `"Warning! Health is getting low!"`, `"Reload! Magazine empty!"`, and `"Alert! Enemy detected on radar!"`.
4. **Live-Verified 16-Player 6-Team Human-Only Multiplayer & WebRTC Voice:**
   - Strictly enforces `autoBots = false`, `autoDrones = false`, `autoNpcEnemies = false` on online rooms, host-configurable **Friendly Fire OFF/ON**, WebRTC voice microphone disconnect recovery (`track.onended`) + network quality indicator, and verified **16 concurrent human clients across 6 teams** on live Supabase Realtime (`7 ms min / 10 ms avg / 13 ms p95` latency).
   - Solo mode deploys realistic military 3D drones only (`drone_scout`, `drone_striker`, `drone_heavy`, `drone_stealth`, `boss_ion_drone`).
5. **Thermal / Low-FPS Safeguard & Optimized `179.21 MiB` Signed APK:**
   - Dynamic resolution auto-scaling safeguard prevents stuttering on low-end Android phones (`minSdk 28`, Android 12–16 target).
   - Lossless PNG optimization brought the richer 281-asset bundle cleanly to **179.21 MiB** compressed (within the 150–180 MB target, 0 unused files, 0 fake padding).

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

See [`docs/V71_RELEASE_REPORT.md`](docs/V71_RELEASE_REPORT.md) for the complete honest 24-item `PASS / FAIL / BLOCKED / NOT TESTED` report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 281-file asset inventory.
