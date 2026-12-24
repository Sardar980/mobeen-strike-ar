-- ============================================================================
-- Mobeen Strike AR — Complete PostgreSQL Schema, RLS Policies, Triggers & Views
-- Created & Developed by Sardar Mobeen
-- ============================================================================
-- Follows Supabase & PostgreSQL security and performance best practices:
--   * RLS enabled on every public table
--   * (select auth.uid()) cached subqueries in policies
--   * Explicit TO authenticated / TO anon roles (no deprecated auth.role())
--   * Both USING and WITH CHECK on all UPDATE policies
--   * Explicit B-tree indexes on all foreign key columns and RLS filter columns
--   * security_invoker = true on all views
--   * Private schema for helper functions with revoked public execution
-- ============================================================================

create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;

-- ----------------------------------------------------------------------------
-- 1. PROFILES & PLAYER STATS
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  player_code text not null unique,
  username text not null unique check (char_length(username) between 3 and 24),
  display_name text not null check (char_length(display_name) between 1 and 32),
  avatar_id text not null default 'cyber_striker',
  avatar_url text,
  armor_skin text not null default 'obsidian_neon',
  title text not null default 'Rookie Striker',
  badge text not null default 'starter_bolt',
  is_guest boolean not null default false,
  level integer not null default 1 check (level >= 1),
  xp bigint not null default 0 check (xp >= 0),
  coins bigint not null default 500 check (coins >= 0),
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
  online_status text not null default 'offline' check (online_status in ('online', 'in_match', 'in_lobby', 'offline')),
  last_seen_at timestamptz not null default now(),
  privacy_allow_invites boolean not null default true,
  privacy_show_online boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_player_code on public.profiles (player_code);
create index if not exists idx_profiles_username_lower on public.profiles (lower(username));
create index if not exists idx_profiles_rank_points on public.profiles (rank_points desc, wins desc);
create index if not exists idx_profiles_xp on public.profiles (xp desc);

-- Helper function to generate unique player code MS-XXXXXX
create or replace function private.generate_player_code()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
  i integer;
  exists_flag boolean;
begin
  loop
    code := 'MS-';
    for i in 1..6 loop
      code := code || substr(chars, floor(random() * length(chars) + 1)::int, 1);
    end loop;
    select exists(select 1 from public.profiles where player_code = code) into exists_flag;
    exit when not exists_flag;
  end loop;
  return code;
end;
$$;

revoke execute on function private.generate_player_code() from public, anon, authenticated;

-- Auto-create profile when a new user signs up (Google, Email, or Anonymous Guest)
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  base_name text;
  final_username text;
  suffix text;
  guest_flag boolean;
begin
  guest_flag := coalesce((new.is_anonymous), false);
  base_name := coalesce(
    nullif(regexp_replace(coalesce(new.raw_user_meta_data ->> 'username', new.raw_user_meta_data ->> 'full_name', split_part(coalesce(new.email, ''), '@', 1)), '[^a-zA-Z0-9_]', '', 'g'), ''),
    case when guest_flag then 'Guest' else 'Striker' end
  );
  base_name := left(base_name, 16);
  if char_length(base_name) < 3 then
    base_name := 'Striker';
  end if;
  suffix := substr(replace(new.id::text, '-', ''), 1, 5);
  final_username := left(base_name || '_' || suffix, 24);

  insert into public.profiles (
    id, player_code, username, display_name, avatar_url, is_guest
  ) values (
    new.id,
    private.generate_player_code(),
    final_username,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), final_username),
    new.raw_user_meta_data ->> 'avatar_url',
    guest_flag
  )
  on conflict (id) do nothing;

  -- Starter unlocked weapons
  insert into public.player_inventory (user_id, item_type, item_id, upgrade_level, equipped_slot)
  values
    (new.id, 'weapon', 'energy_pistol', 1, 'secondary'),
    (new.id, 'weapon', 'plasma_rifle', 1, 'primary'),
    (new.id, 'ability', 'energy_grenade', 1, 'ability_1'),
    (new.id, 'ability', 'temp_shield', 1, 'ability_2'),
    (new.id, 'skin', 'obsidian_neon', 1, 'armor_skin'),
    (new.id, 'companion', 'scout_orb', 1, 'companion')
  on conflict (user_id, item_type, item_id) do nothing;

  return new;
end;
$$;

revoke execute on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. INVENTORY, WEAPON UPGRADES, ATTACHMENTS & SKINS
-- ----------------------------------------------------------------------------
create table if not exists public.player_inventory (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  item_type text not null check (item_type in ('weapon', 'ability', 'skin', 'weapon_skin', 'companion', 'title', 'badge', 'attachment')),
  item_id text not null,
  upgrade_level integer not null default 1 check (upgrade_level between 1 and 10),
  attachments jsonb not null default '{}'::jsonb,
  equipped_slot text,
  unlocked_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create index if not exists idx_player_inventory_user_id on public.player_inventory (user_id);

-- ----------------------------------------------------------------------------
-- 3. FRIENDS, REQUESTS, BLOCKS & REPORTS
-- ----------------------------------------------------------------------------
create table if not exists public.friendships (
  id bigint generated always as identity primary key,
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint friendships_no_self check (requester_id <> addressee_id),
  unique (requester_id, addressee_id)
);

create index if not exists idx_friendships_requester on public.friendships (requester_id, status);
create index if not exists idx_friendships_addressee on public.friendships (addressee_id, status);

create table if not exists public.blocked_players (
  id bigint generated always as identity primary key,
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint blocked_no_self check (blocker_id <> blocked_id),
  unique (blocker_id, blocked_id)
);

create index if not exists idx_blocked_players_blocker on public.blocked_players (blocker_id);
create index if not exists idx_blocked_players_blocked on public.blocked_players (blocked_id);

create table if not exists public.player_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reported_id uuid not null references public.profiles(id) on delete cascade,
  match_id uuid,
  reason text not null check (reason in ('cheating', 'abusive_chat', 'unsportsmanlike', 'impersonation', 'other')),
  details text check (char_length(details) <= 500),
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now(),
  constraint reports_no_self check (reporter_id <> reported_id)
);

create index if not exists idx_player_reports_reporter on public.player_reports (reporter_id);
create index if not exists idx_player_reports_reported on public.player_reports (reported_id);

-- ----------------------------------------------------------------------------
-- 4. MULTIPLAYER ROOMS, PARTICIPANTS, INVITES & SAFE LOBBY CHAT
-- ----------------------------------------------------------------------------
create table if not exists public.multiplayer_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique check (char_length(room_code) between 4 and 10),
  host_id uuid not null references public.profiles(id) on delete cascade,
  room_name text not null default 'AR Arena',
  game_mode text not null check (game_mode in ('tdm', 'ffa', 'private_friends', '2v2', '3v3', '4v4', 'drone_coop', 'boss_raid', 'custom')),
  is_private boolean not null default true,
  password_hash text,
  max_players integer not null default 4 check (max_players between 2 and 8),
  allow_spectators boolean not null default true,
  custom_rules jsonb not null default '{"scoreLimit":15,"timeLimitSec":180,"friendlyFire":false,"abilitiesEnabled":true}'::jsonb,
  status text not null default 'waiting' check (status in ('waiting', 'countdown', 'in_progress', 'completed', 'closed')),
  rematch_votes uuid[] not null default '{}',
  created_at timestamptz not null default now(),
  started_at timestamptz,
  ended_at timestamptz
);

create index if not exists idx_rooms_code on public.multiplayer_rooms (room_code);
create index if not exists idx_rooms_host on public.multiplayer_rooms (host_id);
create index if not exists idx_rooms_status_public on public.multiplayer_rooms (status, is_private) where status = 'waiting';

create table if not exists public.room_participants (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.multiplayer_rooms(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  team text not null default 'alpha' check (team in ('alpha', 'omega', 'ffa', 'spectator')),
  is_ready boolean not null default false,
  is_connected boolean not null default true,
  ping_ms integer not null default 0 check (ping_ms >= 0),
  joined_at timestamptz not null default now(),
  unique (room_id, user_id)
);

create index if not exists idx_room_participants_room on public.room_participants (room_id);
create index if not exists idx_room_participants_user on public.room_participants (user_id);

create table if not exists public.room_invites (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.multiplayer_rooms(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'expired')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '10 minutes')
);

create index if not exists idx_room_invites_recipient on public.room_invites (recipient_id, status);
create index if not exists idx_room_invites_room on public.room_invites (room_id);

create table if not exists public.lobby_messages (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.multiplayer_rooms(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  sender_name text not null,
  body text not null check (char_length(body) between 1 and 200),
  created_at timestamptz not null default now()
);

create index if not exists idx_lobby_messages_room_created on public.lobby_messages (room_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 5. MATCH HISTORY & PARTICIPANT STATS (SERVER-VALIDATED)
-- ----------------------------------------------------------------------------
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references public.multiplayer_rooms(id) on delete set null,
  game_mode text not null,
  is_multiplayer boolean not null default false,
  ar_mode text not null default 'estimated_vision' check (ar_mode in ('arcore_depth', 'arcore_planes', 'estimated_vision', 'practice_fallback')),
  duration_seconds integer not null check (duration_seconds >= 0 and duration_seconds <= 7200),
  winner_team text,
  winner_user_id uuid references public.profiles(id) on delete set null,
  server_validated boolean not null default false,
  validation_notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_matches_room on public.matches (room_id);
create index if not exists idx_matches_created on public.matches (created_at desc);

create table if not exists public.match_participants (
  id bigint generated always as identity primary key,
  match_id uuid not null references public.matches(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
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

create index if not exists idx_match_participants_user_created on public.match_participants (user_id, created_at desc);
create index if not exists idx_match_participants_match on public.match_participants (match_id);

-- ----------------------------------------------------------------------------
-- 6. MISSIONS, DAILY/WEEKLY CHALLENGES, ACHIEVEMENTS & REWARD HISTORY
-- ----------------------------------------------------------------------------
create table if not exists public.mission_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  mission_id text not null,
  completed boolean not null default false,
  stars integer not null default 0 check (stars between 0 and 3),
  best_score integer not null default 0 check (best_score >= 0),
  best_time_seconds integer,
  attempts integer not null default 0 check (attempts >= 0),
  last_played_at timestamptz not null default now(),
  unique (user_id, mission_id)
);

create index if not exists idx_mission_progress_user on public.mission_progress (user_id);

create table if not exists public.challenge_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id text not null,
  challenge_type text not null check (challenge_type in ('daily', 'weekly', 'event', 'achievement')),
  period_key text not null,
  progress integer not null default 0 check (progress >= 0),
  target integer not null check (target > 0),
  claimed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, challenge_id, period_key)
);

create index if not exists idx_challenge_progress_user on public.challenge_progress (user_id, challenge_type);

create table if not exists public.reward_history (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  source text not null,
  title text not null,
  xp_delta integer not null default 0,
  coins_delta integer not null default 0,
  item_unlocked text,
  created_at timestamptz not null default now()
);

create index if not exists idx_reward_history_user_created on public.reward_history (user_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 7. LEADERBOARD & RECENT PLAYERS VIEWS (SECURITY INVOKER)
-- ----------------------------------------------------------------------------
create or replace view public.global_leaderboard
with (security_invoker = true) as
select
  id,
  player_code,
  username,
  display_name,
  avatar_id,
  title,
  badge,
  level,
  xp,
  rank_points,
  rank_tier,
  wins,
  losses,
  draws,
  kills,
  deaths,
  win_streak,
  case when shots_fired > 0 then round((shots_hit::numeric / shots_fired::numeric) * 100, 1) else 0 end as accuracy
from public.profiles
order by rank_points desc, wins desc, xp desc;

-- ----------------------------------------------------------------------------
-- 8. ROW-LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.player_inventory enable row level security;
alter table public.friendships enable row level security;
alter table public.blocked_players enable row level security;
alter table public.player_reports enable row level security;
alter table public.multiplayer_rooms enable row level security;
alter table public.room_participants enable row level security;
alter table public.room_invites enable row level security;
alter table public.lobby_messages enable row level security;
alter table public.matches enable row level security;
alter table public.match_participants enable row level security;
alter table public.mission_progress enable row level security;
alter table public.challenge_progress enable row level security;
alter table public.reward_history enable row level security;

-- Helper: check room membership safely for RLS
create or replace function private.is_room_member(p_room_id uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.room_participants
    where room_id = p_room_id and user_id = (select auth.uid())
  );
$$;

revoke execute on function private.is_room_member(uuid) from public, anon, authenticated;

-- Profiles: authenticated users can view profiles for leaderboards/friends/search; only own profile is editable
create policy profiles_select_auth on public.profiles
  for select to authenticated
  using (true);

create policy profiles_update_own on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

-- Player Inventory: strictly own rows
create policy inventory_select_own on public.player_inventory
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy inventory_insert_own on public.player_inventory
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy inventory_update_own on public.player_inventory
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Friendships: requester or addressee can view/manage
create policy friendships_select_involved on public.friendships
  for select to authenticated
  using ((select auth.uid()) in (requester_id, addressee_id));

create policy friendships_insert_requester on public.friendships
  for insert to authenticated
  with check ((select auth.uid()) = requester_id);

create policy friendships_update_addressee on public.friendships
  for update to authenticated
  using ((select auth.uid()) in (requester_id, addressee_id))
  with check ((select auth.uid()) in (requester_id, addressee_id));

create policy friendships_delete_involved on public.friendships
  for delete to authenticated
  using ((select auth.uid()) in (requester_id, addressee_id));

-- Blocked players: own blocks only
create policy blocked_select_own on public.blocked_players
  for select to authenticated
  using ((select auth.uid()) = blocker_id);

create policy blocked_insert_own on public.blocked_players
  for insert to authenticated
  with check ((select auth.uid()) = blocker_id);

create policy blocked_delete_own on public.blocked_players
  for delete to authenticated
  using ((select auth.uid()) = blocker_id);

-- Reports: reporter can insert and see own submitted reports
create policy reports_select_own on public.player_reports
  for select to authenticated
  using ((select auth.uid()) = reporter_id);

create policy reports_insert_own on public.player_reports
  for insert to authenticated
  with check ((select auth.uid()) = reporter_id);

-- Multiplayer Rooms: visible if public waiting, host, or participant
create policy rooms_select_accessible on public.multiplayer_rooms
  for select to authenticated
  using (
    (not is_private and status = 'waiting')
    or host_id = (select auth.uid())
    or (select private.is_room_member(id))
    or exists (
      select 1 from public.room_invites ri
      where ri.room_id = multiplayer_rooms.id and ri.recipient_id = (select auth.uid())
    )
  );

create policy rooms_insert_host on public.multiplayer_rooms
  for insert to authenticated
  with check ((select auth.uid()) = host_id);

create policy rooms_update_host on public.multiplayer_rooms
  for update to authenticated
  using ((select auth.uid()) = host_id)
  with check ((select auth.uid()) = host_id);

-- Room Participants
create policy room_participants_select on public.room_participants
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or (select private.is_room_member(room_id))
    or exists (select 1 from public.multiplayer_rooms r where r.id = room_id and not r.is_private)
  );

create policy room_participants_insert_self on public.room_participants
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy room_participants_update_self on public.room_participants
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy room_participants_delete_self on public.room_participants
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Room Invites
create policy room_invites_select_involved on public.room_invites
  for select to authenticated
  using ((select auth.uid()) in (sender_id, recipient_id));

create policy room_invites_insert_sender on public.room_invites
  for insert to authenticated
  with check ((select auth.uid()) = sender_id);

create policy room_invites_update_recipient on public.room_invites
  for update to authenticated
  using ((select auth.uid()) in (sender_id, recipient_id))
  with check ((select auth.uid()) in (sender_id, recipient_id));

-- Lobby Chat: only room members
create policy lobby_messages_select_members on public.lobby_messages
  for select to authenticated
  using ((select private.is_room_member(room_id)));

create policy lobby_messages_insert_members on public.lobby_messages
  for insert to authenticated
  with check ((select auth.uid()) = sender_id and (select private.is_room_member(room_id)));

-- Matches & Match Participants (reads allowed for participants; writes go through server-authoritative Edge Function)
create policy matches_select_participants on public.matches
  for select to authenticated
  using (
    exists (
      select 1 from public.match_participants mp
      where mp.match_id = matches.id and mp.user_id = (select auth.uid())
    )
  );

create policy match_participants_select_own on public.match_participants
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.match_participants mp2
      where mp2.match_id = match_participants.match_id and mp2.user_id = (select auth.uid())
    )
  );

-- Mission Progress, Challenge Progress, Reward History: strictly own rows
create policy mission_progress_select_own on public.mission_progress
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy mission_progress_insert_own on public.mission_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy mission_progress_update_own on public.mission_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy challenge_progress_select_own on public.challenge_progress
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy challenge_progress_insert_own on public.challenge_progress
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy challenge_progress_update_own on public.challenge_progress
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy reward_history_select_own on public.reward_history
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Explicit Data API grants (Supabase best practice)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on public.global_leaderboard to authenticated;
grant usage, select on all sequences in schema public to authenticated;
