-- Mobeen Strike AR v5.0.0 — Complete Dedicated Schema for Supabase Project zescjawpvuxahinvwpcr
-- DESIGNED & DEVELOPED BY SARDAR MOBEEN — A MOBEEN DIGITAL STUDIOS PRODUCTION
-- Safe, idempotent, RLS-hardened migration (Postgres 17 / Supabase Data API compliant).
-- Run once in Supabase SQL Editor (Project zescjawpvuxahinvwpcr) or via `supabase db push`.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. PLAYER PROFILES & DUAL-CURRENCY WALLETS (Strike Coins + Elite Diamonds)
CREATE TABLE IF NOT EXISTS public.msar_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  username text NOT NULL,
  display_name text NOT NULL,
  player_code text NOT NULL UNIQUE,
  avatar_id text NOT NULL DEFAULT 'cyber_striker',
  country_code text NOT NULL DEFAULT 'PK',
  title text NOT NULL DEFAULT 'Tactical Recruit',
  badge text NOT NULL DEFAULT 'vanguard_star',
  level integer NOT NULL DEFAULT 1 CHECK (level >= 1),
  xp integer NOT NULL DEFAULT 0 CHECK (xp >= 0),
  coins integer NOT NULL DEFAULT 500 CHECK (coins >= 0),           -- Strike Coins (standard earned currency)
  diamonds integer NOT NULL DEFAULT 100 CHECK (diamonds >= 0),    -- Elite Diamonds (premium currency)
  platinum integer NOT NULL DEFAULT 25 CHECK (platinum >= 0),
  rank_points integer NOT NULL DEFAULT 1000 CHECK (rank_points >= 0),
  rank_tier text NOT NULL DEFAULT 'Silver I',
  battle_pass_xp integer NOT NULL DEFAULT 0 CHECK (battle_pass_xp >= 0),
  battle_pass_tier integer NOT NULL DEFAULT 1 CHECK (battle_pass_tier BETWEEN 1 AND 50),
  wins integer NOT NULL DEFAULT 0 CHECK (wins >= 0),
  losses integer NOT NULL DEFAULT 0 CHECK (losses >= 0),
  draws integer NOT NULL DEFAULT 0 CHECK (draws >= 0),
  matches_played integer NOT NULL DEFAULT 0 CHECK (matches_played >= 0),
  kills integer NOT NULL DEFAULT 0 CHECK (kills >= 0),
  deaths integer NOT NULL DEFAULT 0 CHECK (deaths >= 0),
  shots_fired integer NOT NULL DEFAULT 0 CHECK (shots_fired >= 0),
  shots_hit integer NOT NULL DEFAULT 0 CHECK (shots_hit >= 0),
  precision_hits integer NOT NULL DEFAULT 0 CHECK (precision_hits >= 0),
  win_streak integer NOT NULL DEFAULT 0 CHECK (win_streak >= 0),
  best_win_streak integer NOT NULL DEFAULT 0 CHECK (best_win_streak >= 0),
  total_play_seconds integer NOT NULL DEFAULT 0 CHECK (total_play_seconds >= 0),
  character_id text NOT NULL DEFAULT 'vanguard_ops',
  operator_gender text NOT NULL DEFAULT 'male' CHECK (operator_gender IN ('male', 'female')),
  skin_tone text NOT NULL DEFAULT 'medium',
  hairstyle text NOT NULL DEFAULT 'tactical_fade',
  armor_skin text NOT NULL DEFAULT 'obsidian_ops',
  jacket_skin text NOT NULL DEFAULT 'field_parka',
  outfit_skin text NOT NULL DEFAULT 'urban_bdu',
  mask_skin text NOT NULL DEFAULT 'ballistic_half',
  backpack_skin text NOT NULL DEFAULT 'assault_pack',
  helmet_skin text NOT NULL DEFAULT 'vanguard_visor',
  gloves_skin text NOT NULL DEFAULT 'carbon_grip',
  drone_skin text NOT NULL DEFAULT 'carbon_stealth',
  vehicle_skin text NOT NULL DEFAULT 'matte_olive',
  emblem text NOT NULL DEFAULT 'strike_crest',
  banner text NOT NULL DEFAULT 'neon_vanguard',
  armor_level integer NOT NULL DEFAULT 1 CHECK (armor_level BETWEEN 1 AND 10),
  shield_level integer NOT NULL DEFAULT 1 CHECK (shield_level BETWEEN 1 AND 10),
  active_companion text NOT NULL DEFAULT 'scout_orb',
  daily_login_streak integer NOT NULL DEFAULT 1 CHECK (daily_login_streak >= 1),
  last_daily_claim_date date,
  online_status text NOT NULL DEFAULT 'online' CHECK (online_status IN ('online', 'in_match', 'offline')),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  privacy_settings jsonb NOT NULL DEFAULT '{"profileVisibility":"public","showOnline":true,"allowFriendRequests":true,"showMatchHistory":true,"safePlayParentalLock":false}'::jsonb,
  alert_settings jsonb NOT NULL DEFAULT '{"matchInvites":true,"friendRequests":true,"dailyRewards":true,"missionReminders":true,"squadAlerts":true,"events":true}'::jsonb,
  game_settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_msar_profiles_username_lower ON public.msar_profiles (lower(username));
CREATE INDEX IF NOT EXISTS idx_msar_profiles_rank_xp ON public.msar_profiles (rank_points DESC, xp DESC);

-- 2. PLAYER INVENTORY (Weapons, Skins, Outfits, Vehicles, Equipment)
CREATE TABLE IF NOT EXISTS public.msar_inventory (
  id bigserial PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  item_type text NOT NULL,
  item_id text NOT NULL,
  rarity text NOT NULL DEFAULT 'common',
  upgrade_level integer NOT NULL DEFAULT 1 CHECK (upgrade_level BETWEEN 1 AND 10),
  mastery_xp integer NOT NULL DEFAULT 0 CHECK (mastery_xp >= 0),
  custom_config jsonb NOT NULL DEFAULT '{}'::jsonb,
  unlocked_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, item_type, item_id)
);
CREATE INDEX IF NOT EXISTS idx_msar_inventory_user ON public.msar_inventory (user_id);

-- 3. WALLET & CURRENCY TRANSACTION LEDGER (Server-validated Strike Coins & Elite Diamonds)
CREATE TABLE IF NOT EXISTS public.msar_transactions (
  id bigserial PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  tx_type text NOT NULL,
  currency text NOT NULL DEFAULT 'strike_coins' CHECK (currency IN ('strike_coins', 'elite_diamonds')),
  item_id text NOT NULL,
  item_name text NOT NULL,
  coins_spent integer NOT NULL DEFAULT 0 CHECK (coins_spent >= 0),
  coins_earned integer NOT NULL DEFAULT 0 CHECK (coins_earned >= 0),
  diamonds_spent integer NOT NULL DEFAULT 0 CHECK (diamonds_spent >= 0),
  diamonds_earned integer NOT NULL DEFAULT 0 CHECK (diamonds_earned >= 0),
  idempotency_key text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_msar_transactions_user_created ON public.msar_transactions (user_id, created_at DESC);

-- 4. MULTIPLAYER ROOMS, PARTICIPANTS & HOST APPROVAL REQUESTS (100% Free Private Rooms)
CREATE TABLE IF NOT EXISTS public.msar_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_code text NOT NULL UNIQUE CHECK (char_length(room_code) IN (6, 8, 10)),
  host_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  room_name text NOT NULL,
  game_mode text NOT NULL DEFAULT 'ffa',
  is_private boolean NOT NULL DEFAULT true,
  require_host_approval boolean NOT NULL DEFAULT false,
  password_hash text,
  max_players integer NOT NULL DEFAULT 8 CHECK (max_players BETWEEN 2 AND 24),
  allow_spectators boolean NOT NULL DEFAULT true,
  custom_rules jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'in_progress', 'completed', 'closed')),
  rematch_votes uuid[] NOT NULL DEFAULT '{}'::uuid[],
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '2 hours'),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_msar_rooms_code ON public.msar_rooms (room_code);
CREATE INDEX IF NOT EXISTS idx_msar_rooms_host ON public.msar_rooms (host_id);

CREATE TABLE IF NOT EXISTS public.msar_room_participants (
  id bigserial PRIMARY KEY,
  room_id uuid NOT NULL REFERENCES public.msar_rooms(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  team text NOT NULL DEFAULT 'ffa' CHECK (team IN ('alpha', 'omega', 'delta', 'bravo', 'ffa', 'spectator')),
  is_ready boolean NOT NULL DEFAULT false,
  is_connected boolean NOT NULL DEFAULT true,
  joined_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (room_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_msar_room_part_room ON public.msar_room_participants (room_id);
CREATE INDEX IF NOT EXISTS idx_msar_room_part_user ON public.msar_room_participants (user_id);

CREATE TABLE IF NOT EXISTS public.msar_room_join_requests (
  id bigserial PRIMARY KEY,
  room_id uuid NOT NULL REFERENCES public.msar_rooms(id) ON DELETE CASCADE,
  requester_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (room_id, requester_id)
);
CREATE INDEX IF NOT EXISTS idx_msar_room_req_room ON public.msar_room_join_requests (room_id, status);

-- 5. SERVER-VALIDATED MATCH HISTORY & DUPLICATE-REWARD NONCE GUARD
CREATE TABLE IF NOT EXISTS public.msar_matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid REFERENCES public.msar_rooms(id) ON DELETE SET NULL,
  game_mode text NOT NULL,
  is_multiplayer boolean NOT NULL DEFAULT false,
  is_ranked boolean NOT NULL DEFAULT false,
  ar_mode text NOT NULL DEFAULT 'practice_fallback',
  duration_seconds integer NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  server_validated boolean NOT NULL DEFAULT true,
  client_match_nonce text UNIQUE,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.msar_match_participants (
  id bigserial PRIMARY KEY,
  match_id uuid NOT NULL REFERENCES public.msar_matches(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  outcome text NOT NULL CHECK (outcome IN ('win', 'loss', 'draw')),
  kills integer NOT NULL DEFAULT 0 CHECK (kills >= 0),
  deaths integer NOT NULL DEFAULT 0 CHECK (deaths >= 0),
  shots_fired integer NOT NULL DEFAULT 0 CHECK (shots_fired >= 0),
  shots_hit integer NOT NULL DEFAULT 0 CHECK (shots_hit >= 0),
  precision_hits integer NOT NULL DEFAULT 0 CHECK (precision_hits >= 0),
  accuracy numeric(5,1) NOT NULL DEFAULT 0,
  damage_dealt integer NOT NULL DEFAULT 0 CHECK (damage_dealt >= 0),
  xp_earned integer NOT NULL DEFAULT 0 CHECK (xp_earned >= 0),
  coins_earned integer NOT NULL DEFAULT 0 CHECK (coins_earned >= 0),
  diamonds_earned integer NOT NULL DEFAULT 0 CHECK (diamonds_earned >= 0),
  rank_delta integer NOT NULL DEFAULT 0,
  opponents jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_msar_mpart_user_created ON public.msar_match_participants (user_id, created_at DESC);

-- 6. STORY CAMPAIGN, MISSIONS & BATTLE PASS CLAIMS
CREATE TABLE IF NOT EXISTS public.msar_mission_progress (
  id bigserial PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  mission_id text NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  stars integer NOT NULL DEFAULT 0 CHECK (stars BETWEEN 0 AND 3),
  best_score integer NOT NULL DEFAULT 0,
  best_time_seconds integer,
  attempts integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, mission_id)
);

CREATE TABLE IF NOT EXISTS public.msar_battle_pass_claims (
  id bigserial PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  season_id text NOT NULL DEFAULT 'S1_CYBER_VANGUARD',
  tier integer NOT NULL CHECK (tier BETWEEN 1 AND 50),
  claimed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, season_id, tier)
);

-- 7. SOCIAL: FRIENDS, SQUADS, INVITATIONS, BLOCKS & REPORTS
CREATE TABLE IF NOT EXISTS public.msar_friends (
  id bigserial PRIMARY KEY,
  requester_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  addressee_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'blocked')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (requester_id, addressee_id),
  CHECK (requester_id <> addressee_id)
);
CREATE INDEX IF NOT EXISTS idx_msar_friends_req ON public.msar_friends (requester_id);
CREATE INDEX IF NOT EXISTS idx_msar_friends_addr ON public.msar_friends (addressee_id);

CREATE TABLE IF NOT EXISTS public.msar_squads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  tag text NOT NULL UNIQUE CHECK (char_length(tag) BETWEEN 2 AND 5),
  badge text NOT NULL DEFAULT 'shield_apex',
  description text NOT NULL DEFAULT '',
  leader_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  total_xp integer NOT NULL DEFAULT 0,
  total_wins integer NOT NULL DEFAULT 0,
  total_matches integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.msar_squad_members (
  squad_id uuid NOT NULL REFERENCES public.msar_squads(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'member' CHECK (role IN ('leader', 'officer', 'member')),
  joined_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (squad_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.msar_room_invites (
  id bigserial PRIMARY KEY,
  room_id uuid NOT NULL REFERENCES public.msar_rooms(id) ON DELETE CASCADE,
  sender_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  recipient_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'expired')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_msar_invites_recipient ON public.msar_room_invites (recipient_id, status);

CREATE TABLE IF NOT EXISTS public.msar_reports (
  id bigserial PRIMARY KEY,
  reporter_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  reported_user_id uuid NOT NULL REFERENCES public.msar_profiles(id) ON DELETE CASCADE,
  reason text NOT NULL,
  details text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 8. ROW LEVEL SECURITY (RLS) & DATA API GRANTS
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT SELECT ON public.msar_profiles, public.msar_squads TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

ALTER TABLE public.msar_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_room_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_room_join_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_match_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_mission_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_battle_pass_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_friends ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_squads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_squad_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_room_invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.msar_reports ENABLE ROW LEVEL SECURITY;

-- Profiles: public leaderboard read, strictly self-owned insert/update/delete
DROP POLICY IF EXISTS "msar_profiles_select" ON public.msar_profiles;
CREATE POLICY "msar_profiles_select" ON public.msar_profiles FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "msar_profiles_insert" ON public.msar_profiles;
CREATE POLICY "msar_profiles_insert" ON public.msar_profiles FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = id);
DROP POLICY IF EXISTS "msar_profiles_update" ON public.msar_profiles;
CREATE POLICY "msar_profiles_update" ON public.msar_profiles FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = id) WITH CHECK ((SELECT auth.uid()) = id);
DROP POLICY IF EXISTS "msar_profiles_delete" ON public.msar_profiles;
CREATE POLICY "msar_profiles_delete" ON public.msar_profiles FOR DELETE TO authenticated USING ((SELECT auth.uid()) = id);

-- Inventory: strictly self-owned
DROP POLICY IF EXISTS "msar_inventory_own" ON public.msar_inventory;
CREATE POLICY "msar_inventory_own" ON public.msar_inventory FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

-- Transactions: read own, insert own (server Edge Function handles authoritative awards)
DROP POLICY IF EXISTS "msar_tx_select" ON public.msar_transactions;
CREATE POLICY "msar_tx_select" ON public.msar_transactions FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS "msar_tx_insert" ON public.msar_transactions;
CREATE POLICY "msar_tx_insert" ON public.msar_transactions FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);

-- Rooms: authenticated lookup by code/active status, host controls update/delete
DROP POLICY IF EXISTS "msar_rooms_select" ON public.msar_rooms;
CREATE POLICY "msar_rooms_select" ON public.msar_rooms FOR SELECT TO authenticated USING (status <> 'closed');
DROP POLICY IF EXISTS "msar_rooms_insert" ON public.msar_rooms;
CREATE POLICY "msar_rooms_insert" ON public.msar_rooms FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = host_id);
DROP POLICY IF EXISTS "msar_rooms_update" ON public.msar_rooms;
CREATE POLICY "msar_rooms_update" ON public.msar_rooms FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = host_id) WITH CHECK ((SELECT auth.uid()) = host_id);

DROP POLICY IF EXISTS "msar_room_part_select" ON public.msar_room_participants;
CREATE POLICY "msar_room_part_select" ON public.msar_room_participants FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "msar_room_part_own" ON public.msar_room_participants;
CREATE POLICY "msar_room_part_own" ON public.msar_room_participants FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "msar_room_req_access" ON public.msar_room_join_requests;
CREATE POLICY "msar_room_req_access" ON public.msar_room_join_requests FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = requester_id OR EXISTS (SELECT 1 FROM public.msar_rooms r WHERE r.id = room_id AND r.host_id = (SELECT auth.uid())))
  WITH CHECK ((SELECT auth.uid()) = requester_id OR EXISTS (SELECT 1 FROM public.msar_rooms r WHERE r.id = room_id AND r.host_id = (SELECT auth.uid())));

-- Matches & Mission Progress & Battle Pass
DROP POLICY IF EXISTS "msar_matches_read" ON public.msar_matches;
CREATE POLICY "msar_matches_read" ON public.msar_matches FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "msar_mpart_own" ON public.msar_match_participants;
CREATE POLICY "msar_mpart_own" ON public.msar_match_participants FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS "msar_mission_own" ON public.msar_mission_progress;
CREATE POLICY "msar_mission_own" ON public.msar_mission_progress FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS "msar_bp_own" ON public.msar_battle_pass_claims;
CREATE POLICY "msar_bp_own" ON public.msar_battle_pass_claims FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

-- Friends, Squads, Invites & Reports
DROP POLICY IF EXISTS "msar_friends_own" ON public.msar_friends;
CREATE POLICY "msar_friends_own" ON public.msar_friends FOR ALL TO authenticated
  USING ((SELECT auth.uid()) IN (requester_id, addressee_id))
  WITH CHECK ((SELECT auth.uid()) IN (requester_id, addressee_id));

DROP POLICY IF EXISTS "msar_squads_select" ON public.msar_squads;
CREATE POLICY "msar_squads_select" ON public.msar_squads FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "msar_squads_insert" ON public.msar_squads;
CREATE POLICY "msar_squads_insert" ON public.msar_squads FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = leader_id);
DROP POLICY IF EXISTS "msar_squads_update" ON public.msar_squads;
CREATE POLICY "msar_squads_update" ON public.msar_squads FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = leader_id) WITH CHECK ((SELECT auth.uid()) = leader_id);

DROP POLICY IF EXISTS "msar_squad_mem_select" ON public.msar_squad_members;
CREATE POLICY "msar_squad_mem_select" ON public.msar_squad_members FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "msar_squad_mem_own" ON public.msar_squad_members;
CREATE POLICY "msar_squad_mem_own" ON public.msar_squad_members FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "msar_invites_own" ON public.msar_room_invites;
CREATE POLICY "msar_invites_own" ON public.msar_room_invites FOR ALL TO authenticated
  USING ((SELECT auth.uid()) IN (sender_id, recipient_id))
  WITH CHECK ((SELECT auth.uid()) IN (sender_id, recipient_id));

DROP POLICY IF EXISTS "msar_reports_insert" ON public.msar_reports;
CREATE POLICY "msar_reports_insert" ON public.msar_reports FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = reporter_id);
DROP POLICY IF EXISTS "msar_reports_select" ON public.msar_reports;
CREATE POLICY "msar_reports_select" ON public.msar_reports FOR SELECT TO authenticated USING ((SELECT auth.uid()) = reporter_id);
