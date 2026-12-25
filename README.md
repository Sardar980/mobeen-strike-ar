# Mobeen Strike AR — Quality Maintenance Release (v8.0.1)

**CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **GitHub Release (v8.0.1):** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.0.1
- **Direct Signed Android APK (Google Drive):** https://drive.google.com/file/d/1nhvQiGMi0cyhy2BUeTKZGEZ8vVYItLLU/view?usp=sharing
- **Signed Android APK (v8.0.1):** `mobeen-strike-ar-v8.0.1-signed.apk` (**182.20 MiB / 191,046,617 bytes** compressed · **310 genuine bundled assets / 179.66 MiB** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=14`, `versionName=8.0.1`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `1a458b9b9378ab5b91920f17f9ad4ba4d40f8b8dcc7e3a10734a85666833ba45`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across `v1.0.0 → v7.1.1 → v8.0.0 → v8.0.1` seamless in-place upgrade)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical military FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Refresh-Aware Display Detection (`60/90/120 Hz`) + Bidirectional `sensorLandscape` Rotation + Real Android `VibrationEffect` Haptics + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## What's New in v8.0.1 — Quality Maintenance & Visual Overhaul

1. **34 Distinct Articulated 3D Operators (Zero Robotic Visored Models):**
   - **18 Male Human Operators** with uncovered sculpted faces (eyes, nose, mouth, brows, blinking eyelids), varied beards/moustaches/hairstyles/skin tones/ages/builds, and 8 modular military uniforms.
   - **12 Female Human Operators** with distinct female facial anatomy, torso/waist/hips proportions, varied hairstyles (ponytail, bun, braid, bob, wavy), uncovered faces, fully selectable and playable across Lobby, Showroom, First-Person hands/sleeves, and Third-Person gameplay.
   - **4 Special Gorilla-Themed Tactical Suit Operators** (`Titan Kong-01`, `Silverback Prime`, `Jungle Apex`, `Obsidian Gold Kong`) in their own separate `🦍 Special Gorilla (4)` tab with matte-obsidian/titanium/gold heavy ballistic armor — never cartoon mascots.
   - Dynamic height-scaled Lobby & Showroom camera framing so ALL 34 operators (including 1.24x tall Gorilla Tactical Suits) frame cleanly head-to-boots with zero top-bar clipping, plus active quick-switch highlights and 12 live Emotes.
2. **Centered 3D Armory Showroom, Vivid Colorful PBR Skins & Realistic FP Pistol/Hands:**
   - Rebuilt centered full-width 3D weapon turntable (`Primary Pistols`, `Secondary Rifles/SMGs/Snipers/Shotguns/LMGs`, `🎨 Skins (18)`, `🔧 Accessories`, `💣 Field Kit`, `🪖 Operators (34)`).
   - Fixed `applyWeaponPbrSkin` so vivid PBR colors (`24K Gold`, `Crimson Red`, `Cobalt Blue`, `Royal Amethyst`, `Woodland`, `Desert`, `Arctic`, `Cyber Plasma`, etc.) apply immediately on frame 1 without black unloaded texture frames across both GLB and procedural fallback meshes.
   - Lifted first-person pistol/rifle and operator-matched articulated hands/gloves/sleeves cleanly into 16:9 viewport framing, and removed duplicate slot-3 HUD pills.
3. **4 Genuinely Distinct Selectable Solo Open World Maps + Military UAVs ONLY:**
   - **Map A — Mountain Valley (`ow_mountain_valley`)**: Snow-capped mountain pass, pitched-roof alpine outposts, conifer forests, watchtowers.
   - **Map B — River & Forest (`ow_river_forest`)**: Shimmering river & multi-span steel truss bridge directly ahead of spawn, timber ranger station, patrol boat, pine & oak forest.
   - **Map C — Urban / Industrial Zone (`ow_urban_industrial`)**: Asphalt city streets, glass-balcony urban blocks, steel gantry warehouses, shipping yards.
   - **Map D — Desert Military Outpost (`ow_desert_outpost`)**: Sunlit sand dunes, HESCO fortified FOB, curved aviation hangars, radar dishes, sandstone mesas.
   - **Strict UAV-Only Solo Open World Enforcement:** Purged all hostile human bots and T-posed NPCs from Solo Open World — spawns exclusively **Large Predator, Medium Tactical, and Small Recon Military UAVs** with brightened sunlit slate/titanium materials, safe aerial patrol radii, 6-second match-start spawn protection, and balanced difficulty scaling.
4. **Exact 3-Line Creator Branding & Preserved Releases:**
   - Startup and Lobby display `CREATED BY` / `SARDAR MOBEEN` / `MOBEEN DIGITAL SOLUTIONS`.
   - Preserves `v7.1.1-backup`, `v8.0.0-backup`, all prior GitHub releases (`v7.1.1`, `v8.0.0`), signing keystore, package ID, and Supabase user data.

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

See [`docs/V801_RELEASE_REPORT.md`](docs/V801_RELEASE_REPORT.md) for the complete honest 18-point `PASS / FAIL / BLOCKED / NOT TESTED` report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 310-file asset inventory.
