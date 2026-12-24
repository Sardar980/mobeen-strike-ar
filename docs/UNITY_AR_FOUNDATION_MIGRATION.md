# Mobeen Strike AR — Unity + URP + AR Foundation Migration Blueprint

**Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production**  
**Current Production Release:** `v3.0.0` (Android Kotlin + CameraX + ARCore + Three.js WebGL2 PBR Engine)  
**Target Future Engine:** Unity 6 (or Unity 2022.3 LTS) + Universal Render Pipeline (URP) + AR Foundation 5.x (ARCore XR Plugin)

---

## 1. Honest Technical Assessment of Current v3.0.0 Architecture vs. Unity URP

### What v3.0.0 (WebGL2 + Three.js PBR + Kotlin CameraX/ARCore) Delivers Today
- Procedural PBR materials (256×256 brushed gunmetal, diamond-stippled polymer, ripstop fabric, concrete, asphalt, steel plate) with `PMREMGenerator` IBL reflections and `PCFSoftShadowMap` shadows.
- Articulated multi-part 3D weapons (Picatinny rails, M-LOK handguard, animated recoiling bolt/slide, detachable reload magazines, optics, gloved first-person hands) and realistic tactical 3D operators.
- Walkable Urban Outpost 3D battle map with buildings, framed doorways, armored APC, Jersey barriers, supply crates, trees, weather particles, and AABB collision detection.
- 100% live Supabase Auth (Google OAuth + Email/Password + Recovery + Offline Guest), `msar_*` database, 3 active Edge Functions, and live 2–24 player Realtime rooms (verified up to 8 concurrent clients).
- Small, fast-downloading signed Android APK (~12 MB) that runs smoothly on budget phones like Infinix Smart 9.

### Where a Native Unity + URP + AR Foundation Build Surpasses WebGL2
WebGL2 procedural geometry cannot match hand-sculpted AAA FBX/glTF meshes with skeletal IK rigging, 2K normal/ORM textures, baked lightmaps, native hardware ARCore Depth API shader occlusion, or FMOD/Wwise spatial occlusion. Because this remote Linux build VM does not include a Unity Editor license or Unity Android Build Support modules (`unity-editor`, `il2cpp`, `NDK`), we **preserve the working v3.0.0 release intact** and provide this drop-in Unity migration plan that reuses 100% of our existing live backend, user accounts, database, and Android signing identity.

---

## 2. Preserving 100% of Existing Identity, Signing & Live Backend

| Component | Exact Value to Preserve in Unity |
|---|---|
| **Android Package Name** | `com.sardarmobeen.mobeenstrikear` |
| **Release Signing Keystore** | `android/keystore/mobeen-strike-release.jks` (`SHA-1: 0C:15:E4:90:6A:E8:FF:FA:31:70:10:7D:3F:2E:05:23:F6:68:6C:38`) |
| **Next Version Code** | `>= 6` (must exceed v3.0.0 `versionCode = 5` for seamless Android upgrade) |
| **Min / Target SDK** | `minSdk = 26` (Android 8.0+), `targetSdk = 35` (Android 15/16 compatible) |
| **ABI Targets** | `arm64-v8a` (required by Google Play) + optional `armeabi-v7a` for budget devices |
| **Supabase Project URL** | `https://ecuzkxkprmjhkesczccp.supabase.co` |
| **Supabase Publishable Key** | `sb_publishable_Z7cA3CldyWWrf5qNMHt-pw_r1LhIQQi` (client-safe; NEVER embed `service_role`) |
| **Android OAuth Deep Link** | `com.sardarmobeen.mobeenstrikear://auth/callback` (and `?type=recovery`) |
| **Database Namespace** | Existing `msar_*` tables (`msar_profiles`, `msar_rooms`, `msar_room_participants`, `msar_matches`, `msar_inventory`, `msar_friendships`, `msar_squads`, etc.) |
| **Edge Functions** | `msar-validate-match` (v2), `msar-room-action` (v3), `msar-delete-account` (v1) |

---

## 3. Recommended Unity Package & Asset Architecture

1. **Unity Version:** Unity 6 LTS (6000.0.x) or Unity 2022.3 LTS with **Android Build Support** (OpenJDK, Android SDK/NDK, IL2CPP).
2. **Core Packages (`Packages/manifest.json`):**
   - `com.unity.render-pipelines.universal` (URP Mobile Forward+ / Deferred with Baked + Realtime Shadows, Adaptive Performance)
   - `com.unity.xr.arfoundation` (`5.1+`) + `com.unity.xr.arcore` (`5.1+`) for native ARCore planes, anchors, raycasts, and `AROcclusionManager` (Depth API)
   - `com.unity.inputsystem` (New Input System for mobile touch joystick, gyro, and controller support)
   - `com.unity.addressables` + **Google Play Asset Delivery (PAD)** so base APK stays < 50 MB while high-res 3D weapon packs, operators, and tactical urban maps (250–400 MB) stream cleanly with offline caching.
3. **Supabase C# Integration (Zero Backend Rewrite Needed):**
   - Install `supabase-csharp` (NuGetForUnity) or lightweight `UnityWebRequest` + native WebSocket client speaking Phoenix Realtime v2 protocol directly to:
     - **Auth:** `GET /auth/v1/authorize?provider=google&redirect_to=com.sardarmobeen.mobeenstrikear://auth/callback` opened via Android Custom Tabs (`androidx.browser.customtabs`), exchanging PKCE code via `POST /auth/v1/token?grant_type=pkce`.
     - **Rooms & Match Validation:** `POST /functions/v1/msar-room-action` and `POST /functions/v1/msar-validate-match` with the user's Supabase JWT `Authorization: Bearer <access_token>`.
     - **Realtime Combat Sync:** Join existing topic `realtime:msar_room_<ROOM_CODE>` with Presence + Broadcast events (`state`, `shot`, `hit`, `kill`, `match_end`, `start`, `chat`) so Unity and Web/v3.0.0 clients even share the exact same multiplayer wire protocol!

---

## 4. Phased Migration Roadmap (Zero Downtime)

1. **Phase A — Unity Core Project & Auth Bridge:** Create `unity-client/` with `com.sardarmobeen.mobeenstrikear`, Custom Tabs Google/Email Supabase Auth, offline Guest Mode (`PlayerPrefs`/SQLite), and `msar_profiles` sync.
2. **Phase B — AR Foundation + Fallback Dual Renderer:** Configure `ARSession` + `ARCameraManager` + `ARPlaneManager` + `AROcclusionManager` for ARCore-supported devices, and automatic runtime fallback to `CameraX`/Non-AR URP Tactical Urban Outpost on non-ARCore devices (e.g., Infinix Smart 9).
3. **Phase C — AAA Sculpted 3D Weapons, Operators & Tactical Maps:** Import rigged FBX weapons (Viper Pistol, Gaper, Onyx, tactical rifles/SMGs/snipers) with Animator Controllers (fire, recoil, mag-out/mag-in, bolt-rack, ADS), rigged humanoid tactical operators with IK, and ProBuilder/modular Urban Outpost maps with NavMesh + Box/Mesh Colliders.
4. **Phase D — Multiplayer & Release Verification:** Connect Phoenix Realtime channels + `msar-room-action` / `msar-validate-match`, configure Low/Medium/High/Ultra URP Quality Levels (30 FPS floor on 3 GB RAM Android 12–16 devices), sign with `mobeen-strike-release.jks` (`versionCode >= 6`), and verify upgrade-in-place over v3.0.0 on physical Android devices.
