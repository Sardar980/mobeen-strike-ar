# Mobeen Strike AR — Technical Engine Audit & Unreal Engine 5 Migration Proposal

**CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS**  
**Document Version:** v8.1.1 Technical Review (`2026-12-25`)

---

## 1. Honest Audit of the Existing Engine Stack (`v8.0.1 → v8.1.1`)

| Layer | Current Production Implementation | Strengths | Honest Technical Limits |
|---|---|---|---|
| **Rendering Engine** | **Three.js r173 (WebGL2)** inside hardware-accelerated Android WebView + desktop browser | Single codebase powers both **live web portal (`mobeen-strike-ar.vercel.app`)** and **signed Android APK**; instant iteration; 1024×1024 PBR Albedo/Normal/Roughness; PMREM IBL reflections; shadows; heightfield terrain; 3D GLB weapon & UAV loaders; works on low-end Android GPUs (`minSdk=28`). | Browser WebGL2 cannot run Unreal Engine 5's native C++/Vulkan **Nanite virtualized geometry**, **Lumen hardware/software GI**, or **MetaHuman DNA/groom rigs**. Draw-call budgets on mobile WebView (~150–350 draw calls/frame) limit photorealistic subsurface skin/foliage compared to native C++ Vulkan engines. |
| **Native Android Shell** | **Kotlin (`compileSdk=35`, `targetSdk=35`)** with CameraX `FILL_CENTER`, ARCore 1.45.0 6DoF, `VibrationEffect`, `sensorLandscape`, Verified App Links | Preserves package ID `com.sardarmobeen.mobeenstrikear`, release signing certificate (`85:E6:9A...39:87`), seamless in-place APK upgrades, real rear camera, ARCore tracking, and WhatsApp room sharing. | WebView adds ~1–2 frame latency compared to native SurfaceView/Vulkan swapchain. |
| **Backend & Multiplayer** | **Supabase** (`zescjawpvuxahinvwpcr.supabase.co`): Auth (Google OAuth + Email + Guest), Postgres RLS (`msar_*`), Realtime WebSockets + WebRTC voice | Production-proven, free-tier conscious, zero user-data migration risk, existing accounts/coins/diamonds/loadouts/friends/leaderboards preserved. | Realtime broadcast is relay-based (suitable for 2–16 players); 60Hz competitive dedicated tick servers would require a dedicated authoritative server (e.g., Colyseus / Nakama / Unreal Dedicated Server). |

---

## 2. Evaluation of Unreal Engine 5, MetaHuman, Fab & Unity

- **Unreal Engine Version Reality Check:** **Unreal Engine 7 does NOT exist.** The current Epic Games production engine family is **Unreal Engine 5 (UE 5.4 / 5.5)**.
- **Why UE5 / MetaHuman / Fab Cannot Be Dropped Into Three.js:**
  - **MetaHuman** assets export as Unreal `.uasset` skeletal meshes with RigLogic DNA facial solvers and strand-based hair grooms designed for UE5's C++/DirectX12/Vulkan renderer. They cannot be loaded directly into browser Three.js without heavy third-party decimation and losing RigLogic facial animation.
  - **Lumen & Nanite** require native UE5 desktop/console GPUs (or high-end Vulkan SM6 Android flagships — **Nanite/Lumen are NOT supported on mid/low-end Android devices** like Infinix Smart 7/9 or Redmi A-series).
  - **Fab / Mixamo Assets:** Commercial Fab listings (e.g., realistic military character packs and firearms) require authenticated Epic/Fab accounts and license acceptance, which cannot be performed automatically inside an unauthenticated headless Linux build container.
- **Engine Decision for v8.1.1:**
  1. **Upgrade the existing Three.js + Native Android Kotlin engine in place** for `v8.1.1` (smooth anatomical contoured 44-operator builder with 5-finger hands & facial detail maps, 4 CAD Melee GLBs + complete 7-category Armory redesign, hardened firing & hit-registration pipeline, 4 Northern Pakistan open-world landscapes with waterfalls/bridges/villages/outposts, 8 coherent multi-stage story missions, Day/Night + working Tactical Flashlight, and ~235 MiB of genuine bundled assets) — preserving 100% of user accounts, live Vercel portal, Android package ID, and release signing key.
  2. **Provide a phased native migration path below** if Mobeen Digital Solutions later invests in a dedicated workstation/studio build pipeline for a native Vulkan mobile/PC sequel.

---

## 3. Phased Native UE 5.5 / Unity URP Migration Blueprint (Optional Future v9.0)

| Phase | Target Architecture | Requirements & Preservation Strategy |
|---|---|---|
| **Option A: Unity 6 LTS + URP + AR Foundation** *(Best for Android 12–16 including budget Infinix/Redmi devices)* | Native C# + Vulkan/GLES3 Android APK (`com.sardarmobeen.mobeenstrikear`) signed with the exact same `mobeen-strike-release.jks` keystore. | Connects to the **exact same Supabase REST/Realtime API (`zescjawpvuxahinvwpcr`)** via `supabase-csharp` so 100% of existing player accounts, Strike Coins, Elite Diamonds, friends, and leaderboards carry over seamlessly. Supports Mixamo/Fab FBX/GLTF skinned military rigs + native ARCore depth occlusion at 60 FPS on mid-range phones. |
| **Option B: Unreal Engine 5.5 Mobile Vulkan + MetaHuman LOD3–4** *(Best for flagship Android + PC)* | UE 5.5 Forward Shading / Mobile Deferred Vulkan + LOD3–4 baked MetaHumans (using mobile skeletal morph targets instead of heavy strand grooms) + Fab military weapon packs. | Requires Windows/Linux workstation (64 GB RAM, RTX GPU, 150+ GB disk), Epic Games + Fab commercial licenses, Android NDK r25b, and custom Supabase HTTP/WebSocket plugin preserving `msar_*` schemas. Note: Lumen & Nanite remain desktop/flagship-only; budget Android phones must use baked lightmaps + LOD meshes. |
