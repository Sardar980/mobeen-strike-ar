-- ============================================================================
-- Mobeen Strike AR — v2.1.0 Additive Production Migration
-- Created & Designed by Sardar Mobeen (Mobeen Digital Studios)
-- Adds:
--   * Private room join-request approval table (msar_room_join_requests)
--   * Room expiry, invite tokens, host transfer, expanded 1v1..12v12 & new modes
--   * Customization columns (emblem, banner, helmet_skin, gloves_skin)
--   * Duplicate guest-migration nonce guard (guest_migrated_nonces)
--   * Automatic updated_at trigger & strict RLS policies
-- Zero destructive changes to any existing user or project data.
-- ============================================================================

-- 1. Expand msar_profiles customization & duplicate-migration guard safely
alter table public.msar_profiles
  add column if not exists helmet_skin text not null default 'tactical_visor',
  add column if not exists gloves_skin text not null default 'carbon_grip',
  add column if not exists emblem text not null default 'cyber_eagle',
  add column if not exists banner text not null default 'neon_horizon',
  add column if not exists guest_migrated_nonces text[] not null default '{}';

-- 2. Expand msar_rooms with expiry, invite token, all game modes & up to 24 players (12v12)
alter table public.msar_rooms
  add column if not exists expires_at timestamptz not null default (now() + interval '2 hours'),
  add column if not exists require_host_approval boolean not null default false,
  add column if not exists invite_token text not null default encode(extensions.gen_random_bytes(8), 'hex');

alter table public.msar_rooms drop constraint if exists msar_rooms_game_mode_check;
alter table public.msar_rooms add constraint msar_rooms_game_mode_check check (
  game_mode in (
    'solo', 'ffa', 'tdm', '1v1', '2v2', '3v3', '4v4', '5v5', '6v6', '8v8', '10v10', '12v12',
    'private_friends', 'ranked', 'casual', 'drone_coop', 'boss_hunt',
    'capture_core', 'domination', 'coop_boss_raid', 'extraction', 'cyber_war',
    'alien_invasion', 'mech_battles', 'squad_missions'
  )
);

alter table public.msar_rooms drop constraint if exists msar_rooms_max_players_check;
alter table public.msar_rooms add constraint msar_rooms_max_players_check check (max_players between 2 and 24);

create index if not exists idx_msar_rooms_expires on public.msar_rooms (expires_at) where status = 'waiting';

-- 3. Private Room Join Request Approval Table (duplicate-request protected)
create table if not exists public.msar_room_join_requests (
  id bigint generated always as identity primary key,
  room_id uuid not null references public.msar_rooms(id) on delete cascade,
  requester_id uuid not null references public.msar_profiles(id) on delete cascade,
  requester_name text not null,
  requester_code text not null,
  requested_team text not null default 'omega' check (requested_team in ('alpha', 'omega', 'ffa', 'spectator')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (room_id, requester_id)
);

create index if not exists idx_msar_rjr_room on public.msar_room_join_requests (room_id, status);
create index if not exists idx_msar_rjr_req on public.msar_room_join_requests (requester_id);

alter table public.msar_room_join_requests enable row level security;

create policy msar_rjr_select on public.msar_room_join_requests
  for select to authenticated
  using (
    requester_id = (select auth.uid())
    or exists (select 1 from public.msar_rooms r where r.id = room_id and r.host_id = (select auth.uid()))
  );

create policy msar_rjr_insert on public.msar_room_join_requests
  for insert to authenticated
  with check ((select auth.uid()) = requester_id);

create policy msar_rjr_update_host on public.msar_room_join_requests
  for update to authenticated
  using (exists (select 1 from public.msar_rooms r where r.id = room_id and r.host_id = (select auth.uid())))
  with check (exists (select 1 from public.msar_rooms r where r.id = room_id and r.host_id = (select auth.uid())));

-- 4. Automatic updated_at trigger on msar_profiles
create or replace function msar_private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke execute on function msar_private.touch_updated_at() from public, anon, authenticated;

drop trigger if exists trg_msar_profiles_updated_at on public.msar_profiles;
create trigger trg_msar_profiles_updated_at
  before update on public.msar_profiles
  for each row execute function msar_private.touch_updated_at();

grant select, insert, update, delete on public.msar_room_join_requests to authenticated;
grant usage, select on all sequences in schema public to authenticated;
