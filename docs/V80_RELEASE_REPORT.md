# Mobeen Strike AR v8.0.0 — Final Definitive Master Build Release Report

**Branding:** `CREATED BY SARDAR MOBEEN` • `MOBEEN DIGITAL SOLUTIONS`  
**Release Version:** `8.0.0` (`versionCode = 13`, `minSdk = 28`, `targetSdk = 35`)  
**Android Package:** `com.sardarmobeen.mobeenstrikear` (preserved)  
**Production Website:** https://mobeen-strike-ar.vercel.app  
**GitHub Repository:** https://github.com/Sardar980/mobeen-strike-ar  
**Dedicated Supabase Project:** `https://zescjawpvuxahinvwpcr.supabase.co` (preserved)  
**Preserved Backup Checkpoint:** Git tag `v7.1.1-backup` (`8049d8664821f957c9fc85376c8cc20a7691156a`) & GitHub Release `v7.1.1` untouched  

---

## 1. Signed Android APK Verification

| Artifact Field | Verified Value |
|---|---|
| APK File | `release/mobeen-strike-ar-v8.0.0-signed.apk` |
| Exact Size | `191,035,037` bytes (`182.18 MiB`) |
| APK SHA-256 | `240df3aedda9d3ebba7c8f945cd1095d7ac21c4de06930b5484d5ecbf70e20ea` |
| Signing Keystore | Preserved `android/keystore/mobeen-strike-release.jks` |
| Signer Certificate DN | `CN=Sardar Mobeen, OU=Mobeen Digital Solutions, O=Mobeen Strike AR, L=Islamabad, ST=ICT, C=PK` |
| Signer Cert SHA-256 | `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87` |
| Bundled Asset Inventory | `310` genuine files · `179.66 MiB` uncompressed · `0` unused / `0` padding files |

---

## 2. Major v8.0.0 Upgrades Delivered

1. **Complete Realistic Graphics & PBR Reliability Overhaul:**
   - Permanently removed robotic `exo_specialist.glb` (verified absent from `public/` and Android `assets/www/`) and removed the stale `Aegis Exo` Armory selector.
   - Added 4 photorealistic 16:9 military command artworks (`v8_loading_command_bg.jpg`, `v8_lobby_command_bg.jpg`, `v8_campaign_igi_bg.jpg`, `v8_tdm_showroom_bg.jpg`).
   - Hardened `AssetManager.getPbrMaterial` so textures attach on `onLoad` while preserving realistic base PBR fallback tints (eliminating pitch-black surfaces while loading or offline).
2. **PUBG-Style Startup Loading Screen & Military Command Lobby Redesign:**
   - Fullscreen military launch screen (`0% -> 100%` genuine sequential asset loader) with `MOBEEN STRIKE AR`, `CREATED BY SARDAR MOBEEN`, and `MOBEEN DIGITAL SOLUTIONS`.
   - Redesigned Military Command Lobby with 360° skeletal-rigged human operator, zoom controls, Live Lobby Emote Bar (`Salute`, `Wave`, `Point`, `All Clear`, `Inspect`, `Celebrate`), uniform command rail, and high-contrast action dock.
3. **Expanded 24 Realistic Human Operators & 12 Live Emotes:**
   - **16 Male + 8 Female** distinct realistic military operators (`All (24) / Male (16) / Female (8)` filters in Armory), each with dedicated 1024×1024 PBR textures (48 PNGs total), skin tones, facial hair/headgear accents, and human skeletal rigs (`soldier_male.glb`, `operator_female.glb`, `recon_agent.glb`).
   - **12 Emotes** playable in Lobby, Armory Showroom, and live Gameplay (temporary 3rd-person camera switch, instant combat-safe cancel on movement/aim/fire/damage, and multiplayer squad sync broadcast).
4. **Rebuilt 520m Realistic Open World & 2 New Symmetrical TDM Arenas:**
   - Continuous displaced heightfield terrain (`computeOpenWorldTerrainHeight`) with northern alpine mountains, rolling hills, central plaza, winding river & reinforced steel bridge, southern harbor lake, multi-storey glass-bay architectural buildings, watchtowers, 42 terrain-seated pine trees, and 10 cockpit vehicles — **zero** floating overhead coins or beacon cones.
   - Added 2 dedicated symmetrical 3-lane TDM maps: `tdm_compound` (Tactical Compound) and `tdm_warehouse` (Cargo Warehouse) — bringing total playable maps to **12**.
5. **Camera-Ray Ballistics Engine, Weapon-Specific Audio & Realistic UAVs:**
   - Rebuilt shooting architecture in `BallisticsEngine.ts`: center-camera aim ray -> wall/obstacle AABB occlusion -> forward-only anatomical hitboxes (`Head x2.0`, `Torso x1.0`, `Limb x0.75`; `Drone Core x1.85`) -> exact muzzle-to-target tracer convergence + realistic weapon recoil/spread.
   - Expanded studio WAV audio library from 43 to **52 WAVs** with distinct rifle/SMG/suppressed/dry-fire/shotgun-reload/coin-pickup sound signatures (`M4A1`, `AK-47`, `SCAR-L`, `UZI`, `MP5`, `P90`, suppressed, dry-fire).
   - Added Large Predator Military UAV GLB (`drone_uav_large.glb`) with realistic patrol/hover/attack logic, strictly separated from human-only multiplayer (`autoBots=false`, `autoDrones=false`, `autoNpcEnemies=false`).
6. **IGI-Style 20-Mission Co-op Military Campaign (1–4 Players) & TDM 1v1–4v4:**
   - Missions 01–20 upgraded to full IGI-style Co-op military operations (1–4P shared objectives, tactical checkpoints, ally revive interaction, and `🤝 2–4P CO-OP ROOM` creation directly from briefing) + Missions 21–30 veteran operations.
   - Competitive TDM (1v1, 2v2, 3v3, 4v4) with automatic safe-distance respawn (anti-spawn-camp scoring), spawn protection window, and server-validated shootable bonus coin targets in multiplayer rooms.
7. **Balanced Economy, 5-Tier Graphics, Refresh-Aware FPS & Interactive Mobile Controls Customizer:**
   - Rebalanced match rewards to realistic `15–45 SC` per normal completed match (no inflated payouts), rare `0–3 💎` milestone diamonds, plus validated multiplayer bonus coin pickups.
   - 5-Tier Graphics presets (`Auto`, `Normal`, `Medium`, `High`, `HD`, `Ultra HD`) and native Android + Web Refresh-Aware FPS selector (`Auto`, `30`, `60`, `90`, `120` via `Display.supportedModes` `getMaxRefreshRateHz()`).
   - Dedicated separated circular `AIM` button + safe-area `FIRE` button (per-`pointerId` multi-touch isolation), adjustable crosshair, and interactive drag-to-customize HUD stage in Settings (`JOY`, `AIM`, `FIRE`, `RELOAD` + Reset to Default).

---

## 3. Honest Verification Matrix (`PASS / FAIL / BLOCKED / NOT TESTED`)

| # | Verification Item | Status | Evidence / Notes |
|---|---|---|---|
| 1 | TypeScript Static Check (`npx tsc --noEmit`) | **PASS** | 0 errors across entire `game-web` codebase |
| 2 | Automated Unit & Integration Tests (`vitest run`) | **PASS** | 11/11 test suites passed (incl. BallisticsEngine, 24 operators, 12 emotes, 52 WAVs, heightfield terrain, IGI Co-op, economy, 310-file disk manifest) |
| 3 | Vite Production Web & Android Asset Build | **PASS** | Built cleanly into `android/app/src/main/assets/www` (`exo_specialist.glb` verified absent) |
| 4 | Android Kotlin Unit Tests (`testDebugUnitTest`) & Lint Vital | **PASS** | `BUILD SUCCESSFUL` — `BuildConfigVerificationTest` verified `versionName=8.0.0`, `versionCode=13` |
| 5 | Signed Android Release APK (`assembleRelease` + `apksigner` + `aapt2`) | **PASS** | `191,035,037` bytes, verified v2/v3 signature with preserved cert `85:E6:9A...39:87` |
| 6 | Live Browser Visual QA (Loading, Lobby, Armory 24 Ops, Settings, Play Hub, Open World) | **PASS** | Verified at `1280x720` with 0 uncaught JS exceptions; terrain black-multiply & stale Exo button caught and fixed in-loop and re-verified on `final_step_44.png` |
| 7 | Physical Android Hardware: CameraX Rear Camera + ARCore 6DoF Surface Tracking | **NOT TESTED** | No physical Android handset attached to remote build VM |
| 8 | Physical Android Hardware: `sensorLandscape` Rotation & 90/120 Hz Display Mode | **NOT TESTED** | Native `getMaxRefreshRateHz()` & `sensorLandscape` compiled and unit-checked; requires physical Android 12–16 phone |
| 9 | Physical Android Hardware: Multi-Touch Aim+Fire & `VibrationEffect` Haptics | **NOT TESTED** | Per-`pointerId` isolation verified in code/desktop drag; physical multi-finger touch & motor feel require physical device |
| 10 | Two-Phone Live Internet Multiplayer & WebRTC Voice Chat | **NOT TESTED** | Signaling, room sync, and anti-cheat logic unit-tested; live two-phone field session requires two physical devices |
| 11 | Physical APK Install & Upgrade Over v7.1.1 (`adb install -r`) | **NOT TESTED** | Same package ID + same signing certificate + incremented `versionCode=13` verified via `apksigner` & `aapt2`; on-device install awaits user handset |

---

## 4. Manual Physical-Device Test Checklist (Android 12–16)

1. Install `mobeen-strike-ar-v8.0.0-signed.apk` directly over v7.1.1 (no uninstall needed — preserved signing certificate & `versionCode=13`).
2. Verify PUBG-style startup progress screen -> Google Sign-In / Email Login / Guest Mode -> Military Command Lobby.
3. Test 24 Operators (`All / Male / Female`) and trigger Lobby & Gameplay Emotes.
4. Launch **Open World** and **TDM 1v1–4v4**; verify sunlit terrain, camera-ray aiming accuracy, weapon-specific gunshot SFX, and simultaneous thumbstick + `AIM` + `FIRE` multi-touch.
5. Open **Settings -> Game & AR** to test 5-Tier Graphics, native 90/120 Hz detection (on supported screens), Drag-to-Customize HUD, and **Test Haptic** motor vibration.
6. Test **Real Home AR** camera permission flow and **2–4P IGI Co-op / Private Room** WhatsApp invite link on two physical phones.
