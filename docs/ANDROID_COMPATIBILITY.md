# Android Compatibility & Low-End Optimization Report

**Created & Developed by Sardar Mobeen**

---

## Target Android Compatibility
| Property | Configured Value | Notes |
|---|---|---|
| Package Name | `com.sardarmobeen.mobeenstrikear` | Verified via `aapt2` |
| Application Label | `Mobeen Strike AR` | Verified via `aapt2` |
| `minSdk` | **28** (Android 9) | Broad compatibility for older budget devices |
| `compileSdk` / `targetSdk` | **35** (Android 15) | Fully compatible with Android 12, 13, 14, 15, and 16 |
| ARCore Declaration | `com.google.ar.core = optional` | Installs on ALL devices, including non-ARCore phones |
| Architecture | Universal APK (Kotlin + WebViewAssetLoader) | Works on ARM64-v8a, ARMv7a, x86_64 |

---

## Runtime AR & Occlusion Capability Matrix

The game probes hardware at startup in [`DeviceCapabilityChecker.kt`](../android/app/src/main/java/com/sardarmobeen/mobeenstrikear/DeviceCapabilityChecker.kt) and [`ArCoreController.kt`](../android/app/src/main/java/com/sardarmobeen/mobeenstrikear/ArCoreController.kt). It **never** claims unsupported ARCore or depth occlusion capabilities.

| Device Tier | Example Devices | Detected AR Mode | Real-World Cover Behavior | Default Preset |
|---|---|---|---|---|
| **Flagship / Mid-Range with Depth** | Pixel 7–10, Galaxy S22–S25, Redmi Note Pro (ARCore Depth supported) | `arcore_depth` (**Confirmed ARCore Depth**) | Confirmed ARCore + Depth API capability reported; full plane + depth support | High / 60 FPS / 720p Camera |
| **Mid-Range ARCore (No Depth)** | Samsung A34/A54, Redmi Note 12/13 (ARCore without Depth) | `arcore_planes` (**ARCore Planes + Est. Cover**) | Plane tracking supported; cover labeled transparently as **Estimated Vision Cover** | Medium / 60 FPS / 540p Camera |
| **Low-End / Non-ARCore Phones** | **Infinix Smart 9**, Tecno Spark, Redmi A-series, Samsung A04/A05 | `estimated_vision` (**CameraX Compat Mode**) | Live CameraX preview + 3DoF/Accel/Touch aiming + real-time YUV luminance/edge **Estimated Vision Cover** (walls, furniture edges, near cloth silhouettes) | **Low / 30 FPS / 480p Camera + Battery Saver** |
| **No Camera / Permission Denied** | Emulators without camera, privacy opt-out | `practice_fallback` (**Non-AR Practice Arena**) | Futuristic 3D holographic perspective grid arena — 100% playable without camera | Auto-matched to RAM |

---

## Low-End Device Optimizations (Infinix Smart 9 & Comparable Hardware)
1. **Memory-Conscious Rendering**: Procedural Canvas 2D/3D-perspective rendering + procedural WebAudio synthesis means **zero heavy 3D texture atlases or multi-MB audio files** — total bundled game payload is under 310 KB uncompressed (~80 KB gzipped).
2. **Adaptive Resolution & Frame Rate**: Devices with `<= 4.2 GB RAM` or `<= 4 CPU cores` automatically default to `Low` graphics (`DPR = 1`, reduced particle counts, no expensive shadow blurs), `30 FPS` cap, `480p` CameraX preview, and throttled `ImageAnalysis` cover scanning (~4.5 Hz).
3. **Graceful Sensor Fallbacks**: Uses `TYPE_GAME_ROTATION_VECTOR` → `TYPE_ROTATION_VECTOR` → `TYPE_ACCELEROMETER` → smooth touch-drag aiming so phones lacking a hardware gyroscope still aim smoothly.
4. **Lifecycle Safety**: `MainActivity.onPause()` immediately unbinds CameraX and stops sensors to prevent overheating and camera locks when backgrounded, rebinding cleanly in `onResume()`.
