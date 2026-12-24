-- ============================================================================
-- Mobeen Strike AR — Epic 3D Complete Game Schema (Zero-Collision msar_* Namespace)
-- Created & Developed by Sardar Mobeen
-- Coexists cleanly alongside any existing project tables; preserves all user data.
-- ============================================================================

create extension if not exists pgcrypto with schema extensions;
create schema if not exists msar_private;

-- ----------------------------------------------------------------------------
-- 1. SQUADS (created before msar_profiles FK)
-- ----------------------------------------------------------------------------
create table if not exists public.msar_squads (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 3 and 28),
  tag text not null unique check (char_length(tag) between 2 and 6),
  badge text not null default 'shield_apex',
  description text not null default 'Elite AR Laser-Tag Squad',
  leader_id uuid not null references auth.users(id) on delete cascade,
  total_xp bigint not null default 0 check (total_xp >= 0),
  total_wins integer not null default 0 check (total_wins >= 0),
  total_matches integer not null default 0 check (total_matches >= 0),
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_squads_leader on public.msar_squads (leader_id);
create index if not exists idx_msar_squads_xp on public.msar_squads (total_xp desc, total_wins desc);

-- ----------------------------------------------------------------------------
-- 2. PLAYER PROFILES & PROGRESSION
-- ----------------------------------------------------------------------------
create table if not exists public.msar_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  player_code text not null unique,
  username text not null unique check (char_length(username) between 3 and 24),
  display_name text not null check (char_length(display_name) between 1 and 32),
  country_code text not null default 'PK',
  avatar_id text not null default 'cyber_striker',
  avatar_url text,
  character_id text not null default 'vanguard_ops',
  armor_skin text not null default 'obsidian_neon',
  title text not null default 'Rookie Striker',
  badge text not null default 'starter_bolt',
  squad_id uuid references public.msar_squads(id) on delete set null,
  is_guest boolean not null default false,
  level integer not null default 1 check (level >= 1),
  xp bigint not null default 0 check (xp >= 0),
  coins bigint not null default 800 check (coins >= 0),
  battle_pass_xp bigint not null default 0 check (battle_pass_xp >= 0),
  battle_pass_tier integer not null default 1 check (battle_pass_tier between 1 and 30),
  daily_login_streak integer not null default 1 check (daily_login_streak >= 0),
  last_daily_claim_date date,
  rank_points integer not null default 1000 check (rank_points >= 0),
  rank_tier text not null default 'Bronze I',
  wins integer not null default 0 check (wins >= 0),
  losses integer not null default 0 check (losses >= 0),
  draws integer not null default 0 check (draws >= 0),
  matches_played integer not null default 0 check (matches_played >= 0),
  kills integer not null default 0 check (kills >= 0),
  deaths integer not null default 0 check (deaths >= 0),
  shots_fired bigint not null default 0 check (shots_fired >= 0),
  shots_hit bigint not null default 0 check (shots_hit >= 0),
  precision_hits integer not null default 0 check (precision_hits >= 0),
  win_streak integer not null default 0 check (win_streak >= 0),
  best_win_streak integer not null default 0 check (best_win_streak >= 0),
  total_play_seconds bigint not null default 0 check (total_play_seconds >= 0),
  armor_level integer not null default 1 check (armor_level between 1 and 10),
  shield_level integer not null default 1 check (shield_level between 1 and 10),
  active_companion text not null default 'scout_orb',
  loadouts jsonb not null default '[{"name":"Assault Alpha","primary":"vanguard_plasma","secondary":"viper_pistol","tactical":"shield_device","grenade":"energy_grenade"},{"name":"Recon Ghost","primary":"hyperion_smg","secondary":"viper_pistol","tactical":"tactical_scanner","grenade":"emp_pulse"}]'::jsonb,
  active_loadout_index integer not null default 0,
  online_status text not null default 'offline' check (online_status in ('online', 'in_match', 'in_lobby', 'offline')),
  privacy_settings jsonb not null default '{"profileVisibility":"public","showOnline":true,"allowFriendRequests":true,"allowInvites":true,"showMatchHistory":true}'::jsonb,
  alert_settings jsonb not null default '{"matchInvites":true,"friendRequests":true,"dailyRewards":true,"missionReminders":true,"squadAlerts":true,"events":true}'::jsonb,
  last_seen_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_msar_profiles_code on public.msar_profiles (player_code);
create index if not exists idx_msar_profiles_user_lower on public.msar_profiles (lower(username));
create index if not exists idx_msar_profiles_rank on public.msar_profiles (rank_points desc, wins desc);
create index if not exists idx_msar_profiles_country on public.msar_profiles (country_code, rank_points desc);
create index if not exists idx_msar_profiles_squad on public.msar_profiles (squad_id);

-- ----------------------------------------------------------------------------
-- 3. SQUAD MEMBERS & CHAT
-- ----------------------------------------------------------------------------
create table if not exists public.msar_squad_members (
  id bigint generated always as identity primary key,
  squad_id uuid not null references public.msar_squads(id) on delete cascade,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('leader', 'officer', 'member')),
  joined_at timestamptz not null default now(),
  unique (squad_id, user_id),
  unique (user_id)
);

create index if not exists idx_msar_squad_members_squad on public.msar_squad_members (squad_id);
create index if not exists idx_msar_squad_members_user on public.msar_squad_members (user_id);

create table if not exists public.msar_squad_messages (
  id bigint generated always as identity primary key,
  squad_id uuid not null references public.msar_squads(id) on delete cascade,
  sender_id uuid not null references public.msar_profiles(id) on delete cascade,
  sender_name text not null,
  body text not null check (char_length(body) between 1 and 200),
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_squad_messages_squad on public.msar_squad_messages (squad_id, created_at desc);
create index if not exists idx_msar_squad_messages_sender on public.msar_squad_messages (sender_id);

-- ----------------------------------------------------------------------------
-- 4. INVENTORY, RARITY, SKINS, MASTERY & STORE TRANSACTIONS
-- ----------------------------------------------------------------------------
create table if not exists public.msar_inventory (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  item_type text not null check (item_type in ('primary', 'secondary', 'tactical', 'grenade', 'skin', 'weapon_skin', 'drone_skin', 'character', 'companion', 'title', 'badge', 'attachment')),
  item_id text not null,
  rarity text not null default 'common' check (rarity in ('common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic')),
  upgrade_level integer not null default 1 check (upgrade_level between 1 and 10),
  mastery_xp integer not null default 0 check (mastery_xp >= 0),
  custom_config jsonb not null default '{}'::jsonb,
  equipped_slot text,
  unlocked_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create index if not exists idx_msar_inventory_user on public.msar_inventory (user_id);

create table if not exists public.msar_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  item_id text not null,
  item_name text not null,
  category text not null,
  coins_spent integer not null default 0 check (coins_spent >= 0),
  coins_earned integer not null default 0 check (coins_earned >= 0),
  balance_after bigint not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_transactions_user on public.msar_transactions (user_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 5. FRIENDS, BLOCKS, REPORTS & NOTIFICATIONS
-- ----------------------------------------------------------------------------
create table if not exists public.msar_friendships (
  id bigint generated always as identity primary key,
  requester_id uuid not null references public.msar_profiles(id) on delete cascade,
  addressee_id uuid not null references public.msar_profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint msar_friend_no_self check (requester_id <> addressee_id),
  unique (requester_id, addressee_id)
);

create index if not exists idx_msar_friend_req on public.msar_friendships (requester_id, status);
create index if not exists idx_msar_friend_addr on public.msar_friendships (addressee_id, status);

create table if not exists public.msar_blocked_players (
  id bigint generated always as identity primary key,
  blocker_id uuid not null references public.msar_profiles(id) on delete cascade,
  blocked_id uuid not null references public.msar_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint msar_block_no_self check (blocker_id <> blocked_id),
  unique (blocker_id, blocked_id)
);

create index if not exists idx_msar_blocked_blocker on public.msar_blocked_players (blocker_id);
create index if not exists idx_msar_blocked_blocked on public.msar_blocked_players (blocked_id);

create table if not exists public.msar_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references public.msar_profiles(id) on delete cascade,
  reported_id uuid not null references public.msar_profiles(id) on delete cascade,
  reason text not null check (reason in ('cheating', 'abusive_chat', 'unsportsmanlike', 'impersonation', 'other')),
  details text check (char_length(details) <= 500),
  created_at timestamptz not null default now(),
  constraint msar_report_no_self check (reporter_id <> reported_id)
);

create index if not exists idx_msar_reports_reporter on public.msar_reports (reporter_id);
create index if not exists idx_msar_reports_reported on public.msar_reports (reported_id);

create table if not exists public.msar_notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  category text not null check (category in ('match_invite', 'friend_request', 'squad_invite', 'daily_reward', 'event', 'system')),
  title text not null,
  body text not null,
  payload jsonb not null default '{}'::jsonb,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_notifications_user on public.msar_notifications (user_id, is_read, created_at desc);

-- ----------------------------------------------------------------------------
-- 6. MULTIPLAYER ROOMS (FFA, 2v2, 4v4, 6v6, RANKED, CASUAL, PRIVATE)
-- ----------------------------------------------------------------------------
create table if not exists public.msar_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique check (char_length(room_code) between 4 and 10),
  host_id uuid not null references public.msar_profiles(id) on delete cascade,
  room_name text not null default 'AR Command Arena',
  game_mode text not null check (game_mode in ('ffa', 'tdm', '2v2', '4v4', '6v6', 'private_friends', 'ranked', 'casual', 'drone_coop', 'boss_hunt')),
  is_private boolean not null default true,
  password_hash text,
  max_players integer not null default 4 check (max_players between 2 and 12),
  allow_spectators boolean not null default true,
  custom_rules jsonb not null default '{"scoreLimit":15,"timeLimitSec":180,"friendlyFire":false,"abilitiesEnabled":true}'::jsonb,
  status text not null default 'waiting' check (status in ('waiting', 'countdown', 'in_progress', 'completed', 'closed')),
  rematch_votes uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_rooms_code on public.msar_rooms (room_code);
create index if not exists idx_msar_rooms_host on public.msar_rooms (host_id);
create index if not exists idx_msar_rooms_open on public.msar_rooms (status, is_private) where status = 'waiting';

create table if not exists public.msar_room_participants (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.msar_rooms(id) on delete cascade,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  team text not null default 'alpha' check (team in ('alpha', 'omega', 'ffa', 'spectator')),
  is_ready boolean not null default false,
  is_connected boolean not null default true,
  ping_ms integer not null default 0 check (ping_ms >= 0),
  joined_at timestamptz not null default now(),
  unique (room_id, user_id)
);

create index if not exists idx_msar_room_part_room on public.msar_room_participants (room_id);
create index if not exists idx_msar_room_part_user on public.msar_room_participants (user_id);

create table if not exists public.msar_room_invites (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.msar_rooms(id) on delete cascade,
  sender_id uuid not null references public.msar_profiles(id) on delete cascade,
  recipient_id uuid not null references public.msar_profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'expired')),
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_room_invites_rec on public.msar_room_invites (recipient_id, status);
create index if not exists idx_msar_room_invites_room on public.msar_room_invites (room_id);
create index if not exists idx_msar_room_invites_sender on public.msar_room_invites (sender_id);

create table if not exists public.msar_lobby_messages (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.msar_rooms(id) on delete cascade,
  sender_id uuid not null references public.msar_profiles(id) on delete cascade,
  sender_name text not null,
  body text not null check (char_length(body) between 1 and 200),
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_lobby_msg_room on public.msar_lobby_messages (room_id, created_at desc);
create index if not exists idx_msar_lobby_msg_sender on public.msar_lobby_messages (sender_id);

-- ----------------------------------------------------------------------------
-- 7. MATCHES (WITH DUPLICATE-REWARD NONCE GUARD), MISSIONS & BATTLE PASS
-- ----------------------------------------------------------------------------
create table if not exists public.msar_matches (
  id uuid primary key default gen_random_uuid(),
  client_match_nonce text unique,
  room_id uuid references public.msar_rooms(id) on delete set null,
  game_mode text not null,
  is_multiplayer boolean not null default false,
  is_ranked boolean not null default false,
  ar_mode text not null default 'estimated_vision',
  duration_seconds integer not null check (duration_seconds >= 0 and duration_seconds <= 7200),
  winner_user_id uuid references public.msar_profiles(id) on delete set null,
  server_validated boolean not null default false,
  validation_notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_matches_room on public.msar_matches (room_id);
create index if not exists idx_msar_matches_winner on public.msar_matches (winner_user_id);
create index if not exists idx_msar_matches_created on public.msar_matches (created_at desc);

create table if not exists public.msar_match_participants (
  id bigint generated always as identity primary key,
  match_id uuid not null references public.msar_matches(id) on delete cascade,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  team text not null default 'alpha',
  outcome text not null check (outcome in ('win', 'loss', 'draw')),
  kills integer not null default 0 check (kills >= 0),
  deaths integer not null default 0 check (deaths >= 0),
  shots_fired integer not null default 0 check (shots_fired >= 0),
  shots_hit integer not null default 0 check (shots_hit >= 0),
  precision_hits integer not null default 0 check (precision_hits >= 0),
  accuracy numeric(5,2) not null default 0 check (accuracy between 0 and 100),
  damage_dealt integer not null default 0 check (damage_dealt >= 0),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  coins_earned integer not null default 0 check (coins_earned >= 0),
  rank_delta integer not null default 0,
  opponents jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (match_id, user_id)
);

create index if not exists idx_msar_mp_user on public.msar_match_participants (user_id, created_at desc);
create index if not exists idx_msar_mp_match on public.msar_match_participants (match_id);

create table if not exists public.msar_mission_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  mission_id text not null,
  completed boolean not null default false,
  stars integer not null default 0 check (stars between 0 and 3),
  best_score integer not null default 0 check (best_score >= 0),
  best_time_seconds integer,
  attempts integer not null default 0 check (attempts >= 0),
  last_played_at timestamptz not null default now(),
  unique (user_id, mission_id)
);

create index if not exists idx_msar_mission_user on public.msar_mission_progress (user_id);

create table if not exists public.msar_battle_pass_claims (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  season_id text not null default 'S1_CYBER_VANGUARD',
  tier integer not null check (tier between 1 and 30),
  claimed_at timestamptz not null default now(),
  unique (user_id, season_id, tier)
);

create index if not exists idx_msar_bp_user on public.msar_battle_pass_claims (user_id);

create table if not exists public.msar_reward_history (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.msar_profiles(id) on delete cascade,
  source text not null,
  title text not null,
  xp_delta integer not null default 0,
  coins_delta integer not null default 0,
  item_unlocked text,
  created_at timestamptz not null default now()
);

create index if not exists idx_msar_rewards_user on public.msar_reward_history (user_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 8. VIEWS (SECURITY INVOKER)
-- ----------------------------------------------------------------------------
create or replace view public.msar_world_leaderboard
with (security_invoker = true) as
select
  p.id,
  p.player_code,
  p.username,
  p.display_name,
  p.country_code,
  p.avatar_id,
  p.title,
  p.badge,
  p.level,
  p.xp,
  p.rank_points,
  p.rank_tier,
  p.wins,
  p.losses,
  p.draws,
  p.kills,
  p.deaths,
  p.win_streak,
  s.name as squad_name,
  s.tag as squad_tag,
  case when p.shots_fired > 0 then round((p.shots_hit::numeric / p.shots_fired::numeric) * 100, 1) else 0 end as accuracy
from public.msar_profiles p
left join public.msar_squads s on s.id = p.squad_id
order by p.rank_points desc, p.wins desc, p.xp desc;

create or replace view public.msar_squad_leaderboard
with (security_invoker = true) as
select
  s.id,
  s.name,
  s.tag,
  s.badge,
  s.total_xp,
  s.total_wins,
  s.total_matches,
  (select count(*) from public.msar_squad_members m where m.squad_id = s.id) as member_count
from public.msar_squads s
order by s.total_xp desc, s.total_wins desc;

-- ----------------------------------------------------------------------------
-- 9. SECURITY HELPER FUNCTIONS (PRIVATE SCHEMA)
-- ----------------------------------------------------------------------------
create or replace function msar_private.is_room_member(p_room_id uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.msar_room_participants
    where room_id = p_room_id and user_id = (select auth.uid())
  );
$$;

create or replace function msar_private.is_squad_member(p_squad_id uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.msar_squad_members
    where squad_id = p_squad_id and user_id = (select auth.uid())
  );
$$;

revoke execute on function msar_private.is_room_member(uuid) from public, anon, authenticated;
revoke execute on function msar_private.is_squad_member(uuid) from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- 10. STRICT ROW-LEVEL SECURITY (RLS) ON EVERY msar_* TABLE
-- ----------------------------------------------------------------------------
alter table public.msar_squads enable row level security;
alter table public.msar_profiles enable row level security;
alter table public.msar_squad_members enable row level security;
alter table public.msar_squad_messages enable row level security;
alter table public.msar_inventory enable row level security;
alter table public.msar_transactions enable row level security;
alter table public.msar_friendships enable row level security;
alter table public.msar_blocked_players enable row level security;
alter table public.msar_reports enable row level security;
alter table public.msar_notifications enable row level security;
alter table public.msar_rooms enable row level security;
alter table public.msar_room_participants enable row level security;
alter table public.msar_room_invites enable row level security;
alter table public.msar_lobby_messages enable row level security;
alter table public.msar_matches enable row level security;
alter table public.msar_match_participants enable row level security;
alter table public.msar_mission_progress enable row level security;
alter table public.msar_battle_pass_claims enable row level security;
alter table public.msar_reward_history enable row level security;

-- Profiles (public readable by authenticated players for standings/friends; strictly own writes)
create policy msar_profiles_select on public.msar_profiles for select to authenticated using (true);
create policy msar_profiles_insert on public.msar_profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy msar_profiles_update on public.msar_profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Squads
create policy msar_squads_select on public.msar_squads for select to authenticated using (true);
create policy msar_squads_insert on public.msar_squads for insert to authenticated with check ((select auth.uid()) = leader_id);
create policy msar_squads_update on public.msar_squads for update to authenticated using ((select auth.uid()) = leader_id) with check ((select auth.uid()) = leader_id);
create policy msar_squads_delete on public.msar_squads for delete to authenticated using ((select auth.uid()) = leader_id);

-- Squad members & chat
create policy msar_sm_select on public.msar_squad_members for select to authenticated using (true);
create policy msar_sm_insert on public.msar_squad_members for insert to authenticated with check ((select auth.uid()) = user_id);
create policy msar_sm_delete on public.msar_squad_members for delete to authenticated using ((select auth.uid()) = user_id);

create policy msar_smsg_select on public.msar_squad_messages for select to authenticated using ((select msar_private.is_squad_member(squad_id)));
create policy msar_smsg_insert on public.msar_squad_messages for insert to authenticated with check ((select auth.uid()) = sender_id and (select msar_private.is_squad_member(squad_id)));

-- Inventory & Transactions
create policy msar_inv_select on public.msar_inventory for select to authenticated using ((select auth.uid()) = user_id);
create policy msar_inv_insert on public.msar_inventory for insert to authenticated with check ((select auth.uid()) = user_id);
create policy msar_inv_update on public.msar_inventory for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy msar_tx_select on public.msar_transactions for select to authenticated using ((select auth.uid()) = user_id);
create policy msar_tx_insert on public.msar_transactions for insert to authenticated with check ((select auth.uid()) = user_id);

-- Friends, Blocks, Reports, Notifications
create policy msar_fr_select on public.msar_friendships for select to authenticated using ((select auth.uid()) in (requester_id, addressee_id));
create policy msar_fr_insert on public.msar_friendships for insert to authenticated with check ((select auth.uid()) = requester_id);
create policy msar_fr_update on public.msar_friendships for update to authenticated using ((select auth.uid()) in (requester_id, addressee_id)) with check ((select auth.uid()) in (requester_id, addressee_id));
create policy msar_fr_delete on public.msar_friendships for delete to authenticated using ((select auth.uid()) in (requester_id, addressee_id));

create policy msar_blk_select on public.msar_blocked_players for select to authenticated using ((select auth.uid()) = blocker_id);
create policy msar_blk_insert on public.msar_blocked_players for insert to authenticated with check ((select auth.uid()) = blocker_id);
create policy msar_blk_delete on public.msar_blocked_players for delete to authenticated using ((select auth.uid()) = blocker_id);

create policy msar_rep_select on public.msar_reports for select to authenticated using ((select auth.uid()) = reporter_id);
create policy msar_rep_insert on public.msar_reports for insert to authenticated with check ((select auth.uid()) = reporter_id);

create policy msar_notif_select on public.msar_notifications for select to authenticated using ((select auth.uid()) = user_id);
create policy msar_notif_update on public.msar_notifications for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Rooms & Lobby Chat
create policy msar_rooms_select on public.msar_rooms for select to authenticated using (
  (not is_private and status = 'waiting')
  or host_id = (select auth.uid())
  or (select msar_private.is_room_member(id))
  or exists (select 1 from public.msar_room_invites ri where ri.room_id = msar_rooms.id and ri.recipient_id = (select auth.uid()))
);
create policy msar_rooms_insert on public.msar_rooms for insert to authenticated with check ((select auth.uid()) = host_id);
create policy msar_rooms_update on public.msar_rooms for update to authenticated using ((select auth.uid()) = host_id) with check ((select auth.uid()) = host_id);

create policy msar_rp_select on public.msar_room_participants for select to authenticated using (
  user_id = (select auth.uid())
  or (select msar_private.is_room_member(room_id))
  or exists (select 1 from public.msar_rooms r where r.id = room_id and not r.is_private)
);
create policy msar_rp_insert on public.msar_room_participants for insert to authenticated with check ((select auth.uid()) = user_id);
create policy msar_rp_update on public.msar_room_participants for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy msar_rp_delete on public.msar_room_participants for delete to authenticated using ((select auth.uid()) = user_id);

create policy msar_ri_select on public.msar_room_invites for select to authenticated using ((select auth.uid()) in (sender_id, recipient_id));
create policy msar_ri_insert on public.msar_room_invites for insert to authenticated with check ((select auth.uid()) = sender_id);
create policy msar_ri_update on public.msar_room_invites for update to authenticated using ((select auth.uid()) in (sender_id, recipient_id)) with check ((select auth.uid()) in (sender_id, recipient_id));

create policy msar_lmsg_select on public.msar_lobby_messages for select to authenticated using ((select msar_private.is_room_member(room_id)));
create policy msar_lmsg_insert on public.msar_lobby_messages for insert to authenticated with check ((select auth.uid()) = sender_id and (select msar_private.is_room_member(room_id)));

-- Matches, Missions, Battle Pass & Rewards
create policy msar_matches_select on public.msar_matches for select to authenticated using (
  exists (select 1 from public.msar_match_participants mp where mp.match_id = msar_matches.id and mp.user_id = (select auth.uid()))
);
create policy msar_mp_select on public.msar_match_participants for select to authenticated using (
  user_id = (select auth.uid())
  or exists (select 1 from public.msar_match_participants mp2 where mp2.match_id = msar_match_participants.match_id and mp2.user_id = (select auth.uid()))
);

create policy msar_mis_select on public.msar_mission_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy msar_mis_insert on public.msar_mission_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy msar_mis_update on public.msar_mission_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy msar_bp_select on public.msar_battle_pass_claims for select to authenticated using ((select auth.uid()) = user_id);
create policy msar_bp_insert on public.msar_battle_pass_claims for insert to authenticated with check ((select auth.uid()) = user_id);

create policy msar_rew_select on public.msar_reward_history for select to authenticated using ((select auth.uid()) = user_id);

-- Data API explicit grants
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on
  public.msar_squads,
  public.msar_profiles,
  public.msar_squad_members,
  public.msar_squad_messages,
  public.msar_inventory,
  public.msar_transactions,
  public.msar_friendships,
  public.msar_blocked_players,
  public.msar_reports,
  public.msar_notifications,
  public.msar_rooms,
  public.msar_room_participants,
  public.msar_room_invites,
  public.msar_lobby_messages,
  public.msar_matches,
  public.msar_match_participants,
  public.msar_mission_progress,
  public.msar_battle_pass_claims,
  public.msar_reward_history
to authenticated;
grant select on public.msar_world_leaderboard, public.msar_squad_leaderboard to authenticated;
grant usage, select on all sequences in schema public to authenticated;
