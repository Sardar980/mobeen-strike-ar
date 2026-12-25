# Mobeen Strike AR — Ultimate AAA 3D Mobile Shooter & Room-Scale AR Game (v7.1.1)

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **GitHub Release (v7.1.1):** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v7.1.1
- **Signed Android APK (v7.1.1):** `mobeen-strike-ar-v7.1.1-signed.apk` (**179.21 MiB** compressed · **192.04 MiB** uncompressed installed size · **281 genuine bundled assets** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=12`, `versionName=7.1.1`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `6971e8036555980cccb64c2599c21b0366417f3875fde9599134704bc2090ce6`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across upgrades)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Bidirectional `sensorLandscape` Rotation + Real Android `VibrationEffect` Haptics + Strictly On-Demand Runtime Permissions + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## What's New in v7.1.1

1. **Solo Mode — Separate 3D Environments & Playable Military UAV Drone Camera:**
   - Dedicated Solo map selector covering Residential (`Tactical Residence`), Military (`Military Airbase`, `Desert Military Zone`), Forest (`Alpine Forest Village`), Urban (`Modern City Plaza`, `Urban Outpost`), Industrial, Mountain, Waterfront, and Indoor CQB.
   - Live onboard **Military UAV Recon Drone Camera (`🛸 DRONE CAM`)** in Solo mode with joystick/WASD aerial flight, altitude control, `1x / 2x` optical zoom toggle, and `+25%` recon target tagging — strictly separated from human-only multiplayer (`autoBots=false`, `autoDrones=false`, `autoNpcEnemies=false`).
2. **Clear Separation: Custom 3D Private Room vs Real Home AR:**
   - **A. Custom 3D Private Room** lets players select virtual rooms, houses, or tactical environments, generate a free 6/8/10-character room code & WhatsApp invitation link, and play together with zero camera or GPS permissions required.
   - **B. Real Home AR** uses the real rear phone camera + ARCore surface scanning with transparent permission handling and automatic fallback to Normal 3D FPS on unsupported phones.
3. **Real Android Phone Vibration / Haptics Engine:**
   - Native Android `VibrationEffect` amplitude-scaled waveforms (`hasVibrator` + `hasAmplitudeControl` hardware checks, 48ms anti-buzz debounce) for weapon firing, incoming bullet hits, heavy damage, nearby explosions, eliminations, and death.
   - Settings include ON/OFF toggle, **Haptic Intensity** (`Low` / `Medium` / `Strong`), hardware readiness indicator, and a **Test Haptic** button.
4. **Persistent Player Statistics & Friends Leaderboard (Most Wins):**
   - Commander Profile displays **Total Matches, Wins, Losses, Win Rate %, Kills, Deaths, K/D, Accuracy, Recent Completed Matches**, and full **Match History with dates & opponents**.
   - **Cancelled matches are never counted** as wins, losses, or kills; **duplicate `match_id` submissions** are safely deduplicated.
   - **Friends Leaderboard** ranks players by **Most Matches Won** (`wins DESC`, win rate tiebreaker).
5. **Clean Unobstructed Full-Screen Gameplay HUD:**
   - Hides redundant AR/cover badges in normal 3D FPS, hides top-center compass while Drone Camera overlay is active, caps killfeed to 2 crisp lines, and displays multiplayer team radio buttons only inside multiplayer rooms.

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

See [`docs/V711_RELEASE_REPORT.md`](docs/V711_RELEASE_REPORT.md) for the complete honest `PASS / FAIL / BLOCKED / NOT TESTED` report and [`docs/ASSET_INVENTORY.md`](docs/ASSET_INVENTORY.md) for the full 281-file asset inventory.
