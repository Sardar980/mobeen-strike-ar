# Mobeen Strike AR — Final Definitive Master Build (v8.0.0)

**CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **GitHub Release (v8.0.0):** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.0.0
- **Signed Android APK (v8.0.0):** `mobeen-strike-ar-v8.0.0-signed.apk` (**182.18 MiB / 191,035,037 bytes** compressed · **310 genuine bundled assets / 179.66 MiB** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=13`, `versionName=8.0.0`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `240df3aedda9d3ebba7c8f945cd1095d7ac21c4de06930b5484d5ecbf70e20ea`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across v7.1.1 → v8.0.0 seamless upgrade)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical military FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Refresh-Aware Display Detection (`60/90/120 Hz`) + Bidirectional `sensorLandscape` Rotation + Real Android `VibrationEffect` Haptics + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## What's New in v8.0.0 — Final Definitive Master Build

1. **PUBG-Style Startup & Military Command Lobby Overhaul:**
   - Fullscreen photorealistic military startup loading screen (`0% → 100%` genuine asset loader) and redesigned Military Command Lobby with 360° skeletal-rigged human operator, zoom controls, Live Lobby Emote Bar, and uniform high-contrast command layout.
   - Robotic `exo_specialist.glb` permanently removed; 100% realistic human operator roster.
2. **24 Realistic Human Operators (16 Male, 8 Female) & 12 Live Emotes:**
   - Expanded Armory with `All (24) / Male (16) / Female (8)` filters, 48 dedicated 1024×1024 PBR character textures, varied skin tones/facial hair/headgear, and **12 live Emotes** usable in Lobby, Armory, and Gameplay (temporary 3rd-person view, combat-safe auto-cancel, and multiplayer squad sync).
3. **Rebuilt 520m Realistic Open World & 2 New Symmetrical TDM Arenas:**
   - Displaced heightfield terrain (`computeOpenWorldTerrainHeight`) with northern alpine mountains, valleys, winding river & reinforced steel bridge, southern harbor lake, multi-storey glass-bay buildings, 42 terrain-seated pine trees, and 10 cockpit vehicles — zero floating overhead coins or beacon cones.
   - Added symmetrical 3-lane TDM maps (`Tactical Compound` & `Cargo Warehouse`) for competitive 1v1–4v4 TDM with anti-spawn-camp safe respawn and spawn protection.
4. **Camera-Ray Ballistics Engine, 52 Studio WAVs & Military UAVs:**
   - Accurate center-camera aim ray → wall occlusion → forward-only anatomical hitboxes (`Head x2.0`, `Torso x1.0`, `Limb x0.75`; `Drone Core x1.85`) → exact muzzle-to-target tracer convergence.
   - Distinct weapon-specific audio signatures (`M4A1`, `AK-47`, `SCAR-L`, `UZI`, `MP5`, `P90`, suppressed, dry-fire, shotgun reload, coin pickup) across **52 bundled WAVs** plus Large Predator Military UAV (`drone_uav_large.glb`) in Solo/Campaign only (`autoBots=false`, `autoDrones=false` in multiplayer).
5. **IGI-Style 20-Mission Co-op Military Campaign (1–4 Players):**
   - Missions 01–20 upgraded to IGI-style Co-op operations (1–4P shared objectives, tactical checkpoints, ally revive, and direct `🤝 2–4P CO-OP ROOM` launch from briefing) + Missions 21–30 veteran operations.
6. **Balanced Economy, 5-Tier Graphics, Refresh-Aware FPS & Interactive Controls Customizer:**
   - Balanced `15–45 SC` normal match payouts + rare `0–3 💎` milestones + validated multiplayer shootable bonus coin targets.
   - 5-Tier Graphics (`Auto / Normal / Medium / High / HD / Ultra HD`), native Android `getMaxRefreshRateHz()` FPS selector (`Auto / 30 / 60 / 90 / 120`), separated circular `AIM` + safe-area `FIRE` multi-touch controls, and interactive Drag-to-Customize HUD layout in Settings.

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

See [`docs/V80_RELEASE_REPORT.md`](docs/V80_RELEASE_REPORT.md) for the complete honest `PASS / FAIL / BLOCKED / NOT TESTED` report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 310-file asset inventory.
