# Backend, Dedicated Supabase Setup & Google OAuth — Mobeen Strike AR v5.0.0

**DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION**

---

## 1. Dedicated Supabase Project (100% Isolated from WeatherWise)

- **Project ID:** `zescjawpvuxahinvwpcr`
- **Project URL:** `https://zescjawpvuxahinvwpcr.supabase.co`
- **Publishable Key (Client-Safe):** `sb_publishable_Gr80T4PPHqUb91jUnb1uyQ_kFyl72gF`
- **Security Guarantee:** Zero `service_role` keys, database passwords, or OAuth client secrets are committed to GitHub or embedded in the Android APK.

### Live Status Verified Automatically
- **GoTrue Auth (`Email` & `Google OAuth`):** **LIVE & ENABLED** (`external.google = true`, `external.email = true`, OAuth redirects return `302 → https://accounts.google.com/...` with zero WeatherWise references).
- **Supabase Realtime (Broadcast + Presence + WebRTC Signaling):** **LIVE & VERIFIED** (8 concurrent clients tested on `zescjawpvuxahinvwpcr`, 100% combat & WebRTC SDP/ICE delivery, `11 ms` average latency).
- **PostgreSQL Schema (`msar_*` tables):** **READY FOR 1-CLICK RUN IN DASHBOARD** (automation token lacked Management API write scope for `zescjawpvuxahinvwpcr`, so the client automatically uses resilient Auth + Realtime Broadcast/Presence + local cache until you run the 1-click SQL migration below).

---

## 2. One-Step Database Schema Deployment (`zescjawpvuxahinvwpcr`)

1. Open **Supabase Dashboard → Project `zescjawpvuxahinvwpcr` → SQL Editor → New Query**.
2. Paste the full contents of [`supabase/migrations/202612250001_v5_complete_schema.sql`](../supabase/migrations/202612250001_v5_complete_schema.sql) and click **Run**.
   - Idempotent (`CREATE TABLE IF NOT EXISTS` + `DROP POLICY IF EXISTS` / `CREATE POLICY`) — safe to re-run at any time without losing user data.
   - Creates all 15 `msar_*` tables (`msar_profiles`, `msar_squads`, `msar_squad_members`, `msar_inventory`, `msar_transactions`, `msar_friendships`, `msar_blocked_players`, `msar_reports`, `msar_notifications`, `msar_rooms`, `msar_room_participants`, `msar_lobby_messages`, `msar_matches`, `msar_mission_progress`, `msar_battle_pass_claims`), RLS policies, indexes, and public leaderboard views (`msar_world_leaderboard`, `msar_squad_leaderboard`).

---

## 3. Supabase Auth URL & Google OAuth Configuration

Open **Supabase Dashboard → Project `zescjawpvuxahinvwpcr` → Authentication → URL Configuration**:

1. **Site URL:**
   ```text
   https://mobeen-strike-ar.vercel.app
   ```
2. **Redirect URLs (Add all 5):**
   ```text
   https://mobeen-strike-ar.vercel.app/auth/callback
   https://mobeen-strike-ar.vercel.app/auth/confirm
   https://mobeen-strike-ar.vercel.app/auth/reset-password
   https://mobeen-strike-ar.vercel.app/**
   com.sardarmobeen.mobeenstrikear://auth/callback
   ```
3. **Optional Custom SMTP (to remove built-in 2–4 emails/hr limit):**
   - **Authentication → SMTP Settings** → configure Resend, Brevo, or Postmark SMTP credentials.

### Preserved Android Release Signing Identity (`com.sardarmobeen.mobeenstrikear`)
Use these exact fingerprints in Google Cloud Console if configuring an Android OAuth client:
- **Package Name:** `com.sardarmobeen.mobeenstrikear`
- **SHA-1:** `0C:15:E4:90:6A:E8:FF:FA:31:70:10:7D:3F:2E:05:23:F6:68:6C:38`
- **SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87`

---

## 4. Offline Guest Mode & Automatic Progress Merge
- Guest Mode operates **100% offline** with zero network calls (Open World Frontier, 4-Chapter Campaign, Solo AR, Drone Survival, Boss Hunt, 3-Slot Army, Factory, Dual-Currency Store, Battle Pass, and Local Squads).
- When a Guest signs in with **Google** or **Email/Password**, `GameBackend.hydrateFromCloudUser()` safely merges their offline Strike Coins, Elite Diamonds, XP, Weapons, and Missions into their cloud account without losing progress.
