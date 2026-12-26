# Mobeen Strike AR — Critical Realism, Gameplay & Quality Recovery (v8.1.3)

**CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS**

- **Live Web Portal:** https://mobeen-strike-ar.vercel.app
- **GitHub Release (v8.1.3):** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.3
- **Direct Signed Android APK (Google Drive):** https://drive.google.com/file/d/1tJQxNMMzMy2ZjEqvtSGAepQQDHxKkuwR/view?usp=sharing
- **Signed Android APK (v8.1.3):** `mobeen-strike-ar-v8.1.3-signed.apk` (**253.31 MiB / 265,615,605 bytes** compressed · **425 genuine bundled assets / 250.75 MiB** · **0 unused / 0 padding files**)
- **Android Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=17`, `versionName=8.1.3`, `minSdk=28`, `targetSdk=35`)
- **APK SHA-256:** `ce477da240dee9da9f1d38473ca8c60361ba5ada0ac7e8b677c61b49b59ba569`
- **Release Signing Cert SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` (preserved across `v1.0.0 → v7.1.1 → v8.0.0 → v8.0.1 → v8.1.1 → v8.1.2 → v8.1.3` seamless in-place upgrade)
- **Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (100% isolated for Mobeen Strike AR)

A real, installable, signed Android landscape-first 3D tactical military FPS and Room-Scale AR game built on **native Android Kotlin + Edge-to-Edge Fullscreen CameraX (`FILL_CENTER`) + Google ARCore 6DoF (`1.45.0`) + Refresh-Aware Display Detection (`60/90/120 Hz`) + Bidirectional `sensorLandscape` Rotation + Real Android `VibrationEffect` Haptics + Verified HTTPS App Links + WhatsApp Private Room Invite Bridge** paired with a **Three.js WebGL2 Full-HD PBR 3D engine**.

---

## What's Repaired & Upgraded in v8.1.3 — Critical Quality Recovery

1. **Multiplayer Fairness, Phantom Damage Elimination & Strict Human-Only PvP Isolation (`ThreeAREngine.ts`):**
   - **Root cause eliminated:** Disabled autonomous `companionMesh` visibility and auto-firing in Multiplayer rooms and Solo Open World (previously auto-firing at connected human opponents and causing phantom health drain!).
   - **Authoritative hit validation:** Added unique `eventId` deduplication (`processedHitEventIds`), timestamp freshness validation (`<= 4.5s`), `roomId` and active participant membership checks, strict `friendlyFire` enforcement, and weapon max-damage/range validation on every remote `hit` event.
   - **Zero unwanted AI leaks:** Suppressed random `scout_drone` drops in Multiplayer and Solo Open World, and enforced strict `bots_enabled === true && transport === 'local_bots'` gating in private friend rooms.
   - Added fair distance/evasion-based AI accuracy in Solo/Campaign so strafing/sprinting shots can miss naturally instead of 100% instant laser hits.
2. **Mobile Landscape HUD Overhaul — Unclipped FIRE, Separated AIM & Unobstructed Crosshair (`main.css`, `ArsenalFactoryStoreScreens.ts`):**
   - Added `100dvh` + `env(safe-area-inset-*)` layout padding and responsive mobile landscape breakpoints (`max-height: 540px` & `410px`).
   - Clamped custom HUD button offsets so `AIM` (`48×48`) and `FIRE` (`64×64`) maintain a clean **18px gap** and remain 100% inside even short `844×390` Android landscape viewports with zero bottom-edge clipping.
   - Moved the `🎭` Emotes trigger into the top HUD bar so the center aiming reticle stays 100% clear.
3. **Realistic Dark Leather-Gloved First-Person Hands, Multi-Touch Aiming & Grounded FP/TP Camera (`ThreeAREngine.ts`):**
   - Replaced bright untextured cylinder forearm tubes with dark micro-grained leather & Kevlar gloved hands featuring brushed titanium knuckle/thumb armor plates, sculpted 2-segment curled grip fingers, and dark textured low-profile sleeves.
   - Fixed multi-touch aiming with dedicated `lookPointerId` pointer capture, full 360° touch yaw, dynamic weapon turn-sway lag, and PUBG/CODM-style **drag-to-aim while holding FIRE**.
   - Grounded Third-Person (`TP`) operator boots accurately on `getTerrainHeight` with upper-torso aim-pitch tracking.
4. **Realistic Imposing Combat Drones (`ThreeAssetFactory.ts`, `ThreeAREngine.ts`):**
   - Increased drone scale (`1.32×–2.15×`), upgraded armored quad/hex chassis, added a prominent glowing front optical targeting eye, rotor shrouds, and a floating red targeting chevron, and brought AR/Arena combat distances closer (`5.2m–9.2m` in AR) so drones read clearly instead of tiny distant specks.
5. **Bulletproof Audio Engine (`SoundEngine.ts`, `main.ts`):**
   - Added global first-gesture `soundEngine.unlock()` (1-sample WebAudio hardware unlock for Android WebView), expanded `preloadCoreSfx()` to preload all 29 core weapon/reload/dry-fire/drone SFX, added retry-on-failed-decode, fixed suspended `AudioContext` shot drops, added surface `playBulletImpact('wall' | 'armor' | 'body')`, and added spatial remote gunshot audio in multiplayer.
6. **Human Operator Anatomy, Lobby Headroom & Pakistan Metro Architecture (`RealisticOperatorBuilder.ts`, `ThreeLobbyScene.ts`, `OpenWorldBuilder.ts`):**
   - Refined sculpted human faces across all 54 operators (tapered nose bridge, contoured cheekbones), increased Lobby camera headroom (`z=3.88`) so the operator's helmet clears the top XP bar cleanly, and upgraded Islamabad Civic Boulevard buildings with glazed windows, dark mullions, shopfront awnings, rooftop HVAC, curbs, yellow dashed road markings, and streetlamps.

---

## Preserved Releases
- **v8.1.2:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.2 (Drive APK: `1NVBXda78e8L36_dwJeA2J9RNOAHmIo-F`, tag `v8.1.2-backup`)
- **v8.1.1:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.1 (Drive APK: `1HNfuyYZF9BD3P5S62T9Lc2cM6PSam7rd`, tag `v8.1.1-backup`)
- **v8.0.1:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.0.1 (Drive APK: `1nhvQiGMi0cyhy2BUeTKZGEZ8vVYItLLU`, tag `v8.0.1-backup`)
- **v8.0.0:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.0.0 (tag `v8.0.0-backup`)
- **v7.1.1:** https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v7.1.1 (tag `v7.1.1-backup`)

---

## Build From Source
```bash
node scripts/generate_asset_inventory.mjs
cd game-web && npm install && npm test && npm run build
cd ../android && gradle --no-daemon testDebugUnitTest assembleRelease
```

See [`docs/V813_RELEASE_REPORT.md`](docs/V813_RELEASE_REPORT.md) for the full honest `PASS / FAIL / PARTIALLY TESTED / NOT TESTED` QA report and remaining limitations.
