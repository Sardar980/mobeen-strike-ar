# MOBEEN STRIKE AR — v8.1.3 QUALITY RECOVERY & VERIFICATION REPORT

**Version:** `8.1.3` (`versionCode = 17`, incremented from verified `8.1.2` / `16`)  
**Creator & Studio:** `CREATED BY SARDAR MOBEEN` — `MOBEEN DIGITAL SOLUTIONS`  
**Android Package:** `com.sardarmobeen.mobeenstrikear` (`minSdk = 28`, `targetSdk = 35`, `compileSdk = 35`)  
**Release Signing Certificate SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87`  
**Signed APK File:** `release/mobeen-strike-ar-v8.1.3-signed.apk`  
**APK Exact Size:** `265,615,605` bytes (`253.31 MiB` — zero padding/inflation vs v8.1.2)  
**APK SHA-256:** `ce477da240dee9da9f1d38473ca8c60361ba5ada0ac7e8b677c61b49b59ba569`  
**Public Google Drive APK:** https://drive.google.com/file/d/1tJQxNMMzMy2ZjEqvtSGAepQQDHxKkuwR/view?usp=sharing  
**Preserved Backup Tag (v8.1.2):** `v8.1.2-backup` (`aa91b2eb23a94e9c5a826a30995a8db3aa6f1bec`)  
**Asset Inventory:** `425` genuine bundled files, `250.75 MiB`, `0` unused files (`game-web/public/asset_inventory.json`)

---

## Root Causes Diagnosed & Repaired in v8.1.3

1. **Phantom Health Loss & Autonomous Drone in Multiplayer (`ThreeAREngine.ts`):**
   - *Cause:* `this.companionMesh` was always rendered in front of the camera and auto-fired `this.damageEntity(target, comp.damagePerShot)` every ~2s even inside Multiplayer rooms (broadcasting remote `hit` events that drained the other human player's HP without anyone firing!). In addition, `onRemoteEvent('hit')` lacked `eventId` deduplication, timestamp staleness rejection, `roomId`/participant validation, friendly-fire enforcement, and weapon damage/range caps.
   - *Fix:* Strictly disabled companion visibility and auto-firing in Multiplayer rooms and Solo Open World; implemented full authoritative hit validation (`processedHitEventIds`, `<= 4.5s` freshness, `roomId` + participant lookup, friendly-fire rules, weapon damage/range cap); suppressed random `scout_drone` drops in Multiplayer/Open World.
2. **Clipped FIRE Button & Mobile Landscape HUD Layout (`main.css`, `ArsenalFactoryStoreScreens.ts`):**
   - *Cause:* Fixed bottom margins without `100dvh` / `env(safe-area-inset-*)` and unclamped custom button offsets allowed `FIRE` to clip at the bottom edge or overlap `AIM` on short Android landscape viewports (`360–410px` tall); `🎭 Emotes` sat over the center crosshair at `844×390`.
   - *Fix:* Rebuilt responsive landscape breakpoints (`max-height: 540px` and `410px`), clamped offsets with an enforced 18px `AIM`/`FIRE` gap, and moved `🎭` Emotes into the top HUD bar.
3. **Locked / Jumping Touch Aiming & Unnatural Cylinder FPS Arms (`ThreeAREngine.ts`, `ArsenalFactoryStoreScreens.ts`):**
   - *Cause:* Canvas `onDown`/`onMove`/`onUp` did not track a dedicated `lookPointerId`, so multi-touch joystick/FIRE gestures interfered with camera aiming; `rForearm`/`lForearm` used bright smooth untextured cylinders; TP operator used `Math.max(0, ...)` causing floating over low valleys.
   - *Fix:* Added dedicated `lookPointerId` + `setPointerCapture`, full 360° yaw, dynamic weapon turn-sway lag, drag-to-aim directly on the `FIRE` button, rebuilt dark micro-grained leather/Kevlar gloved FPS hands with brushed titanium knuckle/thumb armor, and grounded TP boots on `getTerrainHeight` with torso aim-pitch tracking.
4. **Tiny Distant Drones (`ThreeAssetFactory.ts`, `ThreeAREngine.ts`):**
   - *Fix:* Scaled combat drones up (`1.32×–2.15×`), added glowing optical targeting eyes, rotor shrouds, and floating red combat chevrons, and moved AR/Arena spawn distances closer (`5.2m–9.2m` in AR).
5. **Dropped / Silent Gunshot Audio on Android WebView (`SoundEngine.ts`, `main.ts`):**
   - *Cause:* `AudioContext` wasn't unlocked globally on first gesture, `preloadCoreSfx()` omitted several weapon/drone/dry-fire WAVs, failed decodes were cached permanently, and suspended-context playback dropped short gunshots.
   - *Fix:* Added global first-gesture `soundEngine.unlock()`, preloaded all 29 core weapon/reload/dry-fire/drone SFX, added retry-on-failed-decode, resumed suspended contexts before playback, added `playBulletImpact('wall' | 'armor' | 'body')`, and added spatial remote gunshot audio.
6. **Flat Building Boxes & Lobby Headroom (`OpenWorldBuilder.ts`, `ThreeLobbyScene.ts`, `RealisticOperatorBuilder.ts`):**
   - *Fix:* Added glazed windows, mullions, sills, shopfront awnings, rooftop HVAC, curbs, yellow dashed road markings, and streetlamps to Islamabad Civic Boulevard; refined sculpted human nose bridge & cheekbones across all 54 operators; pulled Lobby camera to `z=3.88` with lowered pedestal for clean helmet headroom.

---

## Honest Verification Matrix (`PASS / FAIL / PARTIALLY TESTED / NOT TESTED`)

| # | Check / Area | Status | Evidence & Honest Notes |
|---|---|---|---|
| 1 | `npx tsc --noEmit` | **PASS** | `0` TypeScript errors across entire `game-web/src` codebase. |
| 2 | `npm test` (Vitest) | **PASS** | **15/15** tests passed, including the dedicated `v8.1.3` test verifying 2-client PvP room isolation (`bots_enabled=false`, `autoBots=false`, `autoDrones=false`), hit deduplication/staleness validation, larger drone scale, and `SoundEngine` unlock/impact APIs. |
| 3 | `npm run build` (Vite) | **PASS** | Clean production build into `android/app/src/main/assets/www`. |
| 4 | Android Unit Tests (`testDebugUnitTest`) | **PASS** | `BuildConfigVerificationTest` verified `com.sardarmobeen.mobeenstrikear`, `versionCode=17`, `versionName="8.1.3"`. |
| 5 | Android Signed Release APK (`assembleRelease`) | **PASS** | `BUILD SUCCESSFUL` in 2m 4s; `release/mobeen-strike-ar-v8.1.3-signed.apk` (`265,615,605` bytes). |
| 6 | APK Signature & Manifest Verification | **PASS** | `apksigner` verified original keystore SHA-256 `85e69a0c...50c13987`; `aapt2` verified `versionCode='17'`, `versionName='8.1.3'`, `minSdk='28'`, `targetSdk='35'`. |
| 7 | Asset Inventory & Zero Unused Assets | **PASS** | `425` genuine bundled files (`250.75 MiB`), `0` unused files, `0` padding files. |
| 8 | Mobile Landscape HUD (`844×390`) — FIRE & AIM | **PASS** | Browser QA measured `#hud-fire` (`64×64`, `right=828 <= 844`, `bottom=376 <= 390`, zero clipping) and `#hud-ads` (`48×48`, `right=746 < fire.left=764`, clean 18px gap). `🎭` Emotes subsequently moved to top bar so center reticle is 100% clear. |
| 9 | First-Person Leather-Gloved Hands & Aiming | **PASS** | Live screenshot (`final_step_34.png`) verified dark leather/Kevlar gloved hands holding Glock 17 & M4A1 (no white cylinder pipes), 160px drag rotated view cleanly `N 000° → NE 042°`, weapon switching & ammo decrement verified (`17→16`, `30→29`), FP/TP grounded on asphalt. |
| 10 | Private PvP Room Isolation & Zero Phantom Damage | **PASS** | Live browser QA created Private FFA Room (`botsEnabled=false`), waited 3.5s untouched: confirmed `"Private Human PvP Room Active — Zero AI Bots/Drones"`, zero bots/drones spawned, and HP remained strictly `100%`. |
| 11 | Two-Client Live Real-Time Network PvP Combat | **PARTIALLY TESTED** | Automated Vitest verified two independent `MultiplayerSync` clients, room isolation, and hit deduplication/staleness logic; live two-phone/two-device Supabase Realtime combat requires physical testing (`NOT TESTED` on two physical phones). |
| 12 | Weapon & Environment Audio Playback | **PARTIALLY TESTED** | `SoundEngine.unlock()`, `preloadCoreSfx()`, `playWeaponFire()`, `playBulletImpact()`, and WAV integrity on disk verified by Vitest and live CDN HTTP 200; audible Android speaker/headphone focus requires physical device testing (`NOT TESTED` on hardware). |
| 13 | Campaign Missions (40 across 8 Chapters) & Open Worlds | **PASS** | All 40 missions across Chapters 1–8 and all 6 Open World maps preserved and verified; Islamabad Civic Boulevard upgraded with glazed windows, awnings, lane markings, curbs & streetlamps. |
| 14 | Visual Realism Ceiling (Honest Disclosure) | **PARTIALLY TESTED / ENGINE SCOPE** | Within the existing Three.js WebGL2 + Capacitor stack, characters, hands, weapons, drones, and buildings were upgraded substantially with sculpted geometry and 1024×1024 PBR maps. However, full AAA photorealistic skeletal human skinning (e.g., MetaHuman / Unreal Engine 5 / AAA photogrammetry GLBs) cannot be synthesized purely from procedural WebGL geometry and requires dedicated licensed human/weapon FBX/GLB art packs or an Unreal Engine 5 / Unity URP native port (see `docs/UE5_MIGRATION_PROPOSAL.md`). |
| 15 | Physical Android Device Testing | **NOT TESTED** | **PHYSICAL DEVICE TESTING: NOT TESTED** — No physical Android phone is attached to this cloud VM. Rear CameraX AR, ARCore 6DoF tracking, `sensorLandscape` rotation, real Android `VibrationEffect` haptics, audible WebView audio, Google OAuth deep-link return, and two-phone live multiplayer require manual verification on real Android devices. |
