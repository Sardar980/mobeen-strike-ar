# Backend, Live Deployment & Google OAuth Configuration — Mobeen Strike AR v2.0

**Created & Developed by Sardar Mobeen**

---

## Live Supabase Backend Status (Deployed on Existing Free-Tier Project)

- **Supabase Project:** `Sardar980's Project` (`https://ecuzkxkprmjhkesczccp.supabase.co`)
- **Zero-Collision Namespace:** All Mobeen Strike AR tables use the `msar_*` prefix (`msar_profiles`, `msar_squads`, `msar_squad_members`, `msar_squad_messages`, `msar_inventory`, `msar_transactions`, `msar_friendships`, `msar_blocked_players`, `msar_reports`, `msar_notifications`, `msar_rooms`, `msar_room_participants`, `msar_room_invites`, `msar_lobby_messages`, `msar_matches`, `msar_match_participants`, `msar_mission_progress`, `msar_battle_pass_claims`, `msar_reward_history`, `msar_world_leaderboard`, `msar_squad_leaderboard`). Pre-existing project tables (`profiles`, `favorites`, `search_history`) remain completely untouched.
- **Live Edge Functions Deployed (`ACTIVE`):**
  1. `msar-validate-match` — Server-authoritative match validation, anti-cheat rate/damage checks, duplicate-reward `client_match_nonce` rejection, Battle Pass & Squad XP crediting.
  2. `msar-room-action` — Private room code lookup, SHA-256 room password check, spectator & player capacity enforcement, rematch voting.
  3. `msar-delete-account` — Scoped deletion of the authenticated user's `msar_*` profile & cascaded records.
- **Security:** Only the public Supabase URL and Publishable Key (`sb_publishable_...`) are referenced in the client. Zero `service_role` or OAuth secrets exist in the APK or repository.

---

## Google / Gmail OAuth & Android Signing Fingerprint Setup

The existing Supabase project already has **Google OAuth enabled** (`client_id: 247860939881-dinag8qno82qdpbstvvtkfu9on756tf7.apps.googleusercontent.com`) and **Email/Password Auth enabled**.

To ensure Android deep-link return works cleanly on every Android 12–16 device, verify these entries in **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**:
```text
com.sardarmobeen.mobeenstrikear://auth/callback
https://mobeen-strike-ar.vercel.app
https://mobeen-strike-ar.vercel.app/**
```

### Preserved Android Release Signing Identity (`com.sardarmobeen.mobeenstrikear`)
If you add an Android OAuth client in Google Cloud Console, use the preserved release keystore fingerprints:
- **Package Name:** `com.sardarmobeen.mobeenstrikear`
- **SHA-1:** `0C:15:E4:90:6A:E8:FF:FA:31:70:10:7D:3F:2E:05:23:F6:68:6C:38`
- **SHA-256:** `85:E6:9A:0C:39:9B:E5:89:90:31:EC:A5:AD:E9:FA:D8:17:9F:0D:47:C5:BE:93:54:1D:1A:57:9F:50:C1:39:87`

---

## Offline Guest Mode & Automatic Progress Merge
- Guest Mode operates **100% offline** with zero network calls (Solo 3D AR, Drone Survival, Boss Hunt, Army, Factory, Store, Battle Pass, and Local Squads all work offline).
- When a Guest player later signs in with **Google/Gmail** or **Email/Password**, `GameBackend.hydrateFromCloudUser()` automatically merges their offline Guest Coins, XP, Weapons, and Missions into their cloud `msar_profiles` & `msar_inventory` records without losing progress.
