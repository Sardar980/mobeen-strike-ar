# Testing, Auth, Multi-Client Benchmark & Release Verification Report — Mobeen Strike AR v2.1.0

**Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production**
**Report Date:** 2026-12-24
**Package:** `com.sardarmobeen.mobeenstrikear` (`versionCode=3`, `versionName=2.1.0`)
**Live Website:** https://mobeen-strike-ar.vercel.app
**GitHub Repository:** https://github.com/Sardar980/mobeen-strike-ar

---

## 1. Automated & Live Backend Tests Executed (PASSED)

| # | Test | Method / Command | Verified Result |
|---|---|---|---|
| 1 | Backup & Keystore Preservation | Tags `v1.0.0-backup`, `v2.0.0-backup`; preserved `mobeen-strike-release.jks` (`SHA-1: 0C:15:E4:90:6A:E8:FF:FA:31:70:10:7D:3F:2E:05:23:F6:68:6C:38`) | **PASSED** |
| 2 | Live Supabase Additive Migrations (`msar_*`) | `apply_migration`: `msar_epic_3d_schema` + `msar_final_release_rooms_approval_and_modes` on `ecuzkxkprmjhkesczccp` | **PASSED** (`0` security advisor warnings on all `msar_*` tables/functions; pre-existing tables untouched) |
| 3 | Live Edge Functions Deployment | `msar-validate-match` (v1), `msar-room-action` (v2 — host approval, expiry, transfer/close), `msar-delete-account` (v1) | **PASSED** (all 3 `ACTIVE`) |
| 4 | Live Auth — Health & Google OAuth Redirect | `GET /auth/v1/health` + `GET /auth/v1/authorize?provider=google&redirect_to=com.sardarmobeen.mobeenstrikear://auth/callback` | **PASSED** (`HTTP 200` health; `HTTP 302` → `https://accounts.google.com/...`) |
| 5 | Live Auth — Wrong Password & Invalid Recovery Token | `POST /auth/v1/token?grant_type=password` & `POST /auth/v1/verify` (invalid recovery hash) | **PASSED** (`HTTP 400` invalid credentials; `HTTP 403` invalid/expired recovery token rejected) |
| 6 | Live Security — Edge Function JWT & RLS Guards | Unauthenticated `POST` to all 3 Edge Functions + anon `POST /rest/v1/msar_room_join_requests` | **PASSED** (`HTTP 401` rejected across all 4 endpoints) |
| 7 | TypeScript Strict Compile & Production Bundle | `npm run build` (`tsc --noEmit && vite build`) | **PASSED** (`0` errors; `index-D40_5mOs.js` 860.42 kB / 220.65 kB gzip; `index-CVYazhui.css` 11.15 kB) |
| 8 | Frontend Unit Tests (v2.1.0) | `npm test` (`vitest run`) — Viper/Gaper/Onyx, 6 rarities, 3-slot loadouts, expired recovery deep link, advanced settings, WhatsApp invite builder, offline Guest, Store, Factory, Squads, secret block | **PASSED** (`5 / 5` tests passed) |
| 9 | Android Kotlin Compile, JUnit & Lint Vital Release | `gradle --no-daemon testDebugUnitTest assembleRelease` | **PASSED** (`BUILD SUCCESSFUL`) |
| 10 | Signed APK Verification & Manifest Audit | `apksigner verify --verbose --print-certs` + `aapt2 dump badging` | **PASSED** (APK Signature Scheme v2 verified; `versionCode=3`, `versionName=2.1.0`, `minSdk=28`, `targetSdk=35`, minimal 5 permissions, `fullSensor` + landscape gameplay rotation + `room` deep-link filter) |

---

## 2. Live Multi-Client Supabase Realtime Capacity Benchmark (2–24 Concurrent Clients)

Executed directly against live Supabase project `ecuzkxkprmjhkesczccp` using concurrent `@supabase/supabase-js` WebSocket clients on broadcast/presence channels (4 synchronized combat broadcast rounds per tier + disconnect/reconnect test):

| Tier (Mode Equivalent) | Clients Requested / Connected | Cold/Warm Connect Time | Broadcast Delivery | Avg RTT | p95 RTT | Reconnect Time | Runner RSS Memory |
|---|---|---|---|---|---|---|---|
| **2 Clients** (`1v1`) | 2 / 2 | 843 ms (cold) | **100%** (4/4) | **8 ms** | **8 ms** | 118 ms | 48.5 MB |
| **4 Clients** (`2v2`) | 4 / 4 | 96 ms | **100%** (12/12) | **8 ms** | **9 ms** | 82 ms | 49.9 MB |
| **8 Clients** (`4v4`) | 8 / 8 | 116 ms | **100%** (28/28) | **7 ms** | **8 ms** | 79 ms | 51.2 MB |
| **12 Clients** (`6v6`) | 12 / 12 | 154 ms | **100%** (44/44) | **8 ms** | **9 ms** | 100 ms | 52.5 MB |
| **24 Clients** (`12v12`) | 24 / 24 | 143 ms | **100%** (92/92) | **8 ms** | **9 ms** | 77 ms | 56.8 MB |

**Maximum Verified Live Realtime Capacity:** **24 simultaneous clients (`12v12`)** with 100% broadcast delivery and single-digit millisecond relay latency on the benchmark runner. Real-world mobile cellular latency will add carrier RTT on top of server relay time.

---

## 3. Signed Release APK Verification

- **APK File:** `release/mobeen-strike-ar-v2.1.0-signed.apk` (also copied to `release/mobeen-strike-ar-latest-signed.apk`)
- **Exact Size:** `12,989,005 bytes` (`12.39 MiB` / `12.99 MB`)
- **SHA-256:** `408b633f695ad3fe8c465970f4ee9ce3c953e92548daf37b56f11cfc7f60c4eb`
- **Signing Cert SHA-1:** `0C:15:E4:90:6A:E8:FF:FA:31:70:10:7D:3F:2E:05:23:F6:68:6C:38` (matches v1.0.0 & v2.0.0 for seamless in-place upgrade)
- **Asset Footprint Note:** All 3D weapons, drones, bosses, military base lobby, character models, textures, and procedural WebAudio SFX are bundled inside the APK with zero external asset server dependency (Unity Editor is not installed in this VM; no artificial bloat was added).

---

## 4. Physical-Device & External Dashboard Items NOT Executed in This Headless VM

No physical Android phone (`adb devices` = 0 attached devices) is connected to this remote Linux VM. The following items still require verification on your physical Android device (such as **Infinix Smart 9**):
1. Physical APK install/upgrade over v2.0.0 (`adb install -r release/mobeen-strike-ar-v2.1.0-signed.apk`).
2. On-device rear CameraX preview, automatic landscape rotation + HUD reflow during combat, ARCore/vision cover probe, and live FPS/thermal testing.
3. Interactive on-device Google Chrome Custom Tab OAuth login and clicking a live password-reset email link on-device.
   - **Required Supabase Dashboard Redirect URLs** (our Management API token returned HTTP 403 `auth_config_read`/`write`, so please verify these 3 entries exist under **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**):
     - `com.sardarmobeen.mobeenstrikear://auth/callback`
     - `com.sardarmobeen.mobeenstrikear://auth/callback?type=recovery`
     - `https://mobeen-strike-ar.vercel.app/**`
4. Interactive WhatsApp Share Sheet flow & multi-phone physical gameplay test across two Android phones.
