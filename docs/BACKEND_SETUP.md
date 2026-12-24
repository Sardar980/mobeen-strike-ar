# Backend & Authentication Setup Guide — Mobeen Strike AR

**Created & Developed by Sardar Mobeen**

Mobeen Strike AR uses a **free-tier-conscious Supabase architecture** (PostgreSQL + Row Level Security + Auth + Realtime + Edge Functions).

> **Important Security Rule:** Never embed `service_role` keys or private OAuth client secrets inside the Android APK or `game-web/` code. Only the public **Project URL** and **Publishable / Anon Key** belong in the client app.

---

## Why No Paid Subscription Was Created Automatically
The existing `Mobeen Digital Solutions` Supabase organization is on the Free Tier (maximum 2 active projects), and both slots are already in use by existing projects (`Pak Wattan LMS` and `Sardar980's Project`). To protect your existing projects and avoid creating paid subscriptions, all database migrations and Edge Functions are provided cleanly in [`supabase/`](../supabase/) ready to deploy to any free-tier Supabase project.

---

## Step 1: Create or Select a Free-Tier Supabase Project
1. Open [Supabase Dashboard](https://supabase.com/dashboard) and create a project (e.g., `mobeen-strike-ar`).
2. Copy your **Project URL** (`https://<project-ref>.supabase.co`) and **Publishable / Anon Key** from **Project Settings → API**.

---

## Step 2: Apply the Database Schema & RLS Migration
Using Supabase CLI (or by pasting the file into the Supabase SQL Editor):
```bash
supabase link --project-ref <your-project-ref>
supabase db push
```
Migration file: [`supabase/migrations/202612240001_initial_schema.sql`](../supabase/migrations/202612240001_initial_schema.sql)

This creates:
- `profiles`, `player_inventory`, `friendships`, `blocked_players`, `player_reports`
- `multiplayer_rooms`, `room_participants`, `room_invites`, `lobby_messages`
- `matches`, `match_participants`, `mission_progress`, `challenge_progress`, `reward_history`
- `global_leaderboard` view (`security_invoker = true`)
- Strict Row-Level Security (RLS) policies on every table using `(select auth.uid())` and explicit `TO authenticated` grants
- Auto-profile creation trigger assigning unique `MS-XXXXXX` Player IDs and starter weapons

---

## Step 3: Deploy the 3 Server-Authoritative Edge Functions
```bash
supabase functions deploy validate-match
supabase functions deploy room-action
supabase functions deploy delete-account
```
- `validate-match`: Validates kill rate, fire rate, damage-per-hit anti-cheat bounds, calculates authoritative XP/coins/rank, updates profile stats, mission stars, and reward history.
- `room-action`: Verifies private room codes & SHA-256 room passwords, enforces max player/spectator limits, and coordinates rematch voting.
- `delete-account`: Permanently deletes the authenticated user and cascades all personal data.

---

## Step 4: Configure Google OAuth & Anonymous Guest Auth
1. In **Google Cloud Console → APIs & Services → Credentials**, create an **OAuth 2.0 Web Client ID**.
2. Add your Supabase callback URI as an **Authorized Redirect URI**:
   ```text
   https://<your-project-ref>.supabase.co/auth/v1/callback
   ```
3. In **Supabase Dashboard → Authentication → Providers → Google**:
   - Enable Google provider.
   - Paste your Google **Client ID** and **Client Secret**.
4. In **Supabase Dashboard → Authentication → URL Configuration**:
   - Add **Redirect URL**:
     ```text
     com.sardarmobeen.mobeenstrikear://auth/callback
     ```
5. In **Supabase Dashboard → Authentication → Providers**:
   - Enable **Email** sign-up/sign-in.
   - Enable **Anonymous Sign-Ins** (allows Guest Mode players to sync online and later upgrade to permanent Email/Google accounts without losing progress).

---

## Step 5: Connect the Android App (Two Options)

### Option A — Runtime Setup (No Rebuild Needed)
Open **Mobeen Strike AR → Auth Screen → Cloud Setup** (or **Settings → Supabase Cloud Backend**) and enter:
- **Supabase Project URL**: `https://<your-project-ref>.supabase.co`
- **Supabase Publishable / Anon Key**: `sb_publishable_...` (or legacy `anon` JWT)

### Option B — Bake Public Config at APK Build Time
Add to `android/local.properties` (never committed to Git):
```properties
sdk.dir=/path/to/android-sdk
SUPABASE_URL=https://<your-project-ref>.supabase.co
SUPABASE_ANON_KEY=your_publishable_or_anon_key
```
Then rebuild with `gradle assembleRelease`.
