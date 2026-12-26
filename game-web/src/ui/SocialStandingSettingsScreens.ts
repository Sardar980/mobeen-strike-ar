// Mobeen Strike AR — Standing (6 Leaderboards), Squads, Friends, Profile & 5-Category Settings Screens
// Created & Developed by Sardar Mobeen

import { soundEngine } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { multiplayerSync } from '../backend/MultiplayerSync';
import { AVATARS, getWeaponById, PLAYER_BADGES, PLAYER_TITLES } from '../data/catalog';
import { nativeBridge } from '../native/NativeBridge';
import { assetManager } from '../three/AssetManager';
import type {
  CameraMode,
  CameraQuality,
  ColorblindMode,
  ControlFingerPreset,
  CrosshairStyle,
  FpsLimit,
  GameModeId,
  GameSettings,
  GraphicsPreset,
  HudLayoutPreset,
  LanguageCode,
  OrientationMode,
  PlayerProfile,
  SquadInfo,
} from '../types/game';
import {
  bindCommonNav,
  esc,
  getAvatarEmoji,
  renderBottomNav,
  renderBrandFooter,
  renderTopBar,
  showToast,
} from './helpers';
import type { AppActions } from './LobbyAndPlayScreens';

// ============================================================================
// 1. STANDING — WORLD, FRIENDS, COUNTRY, SQUAD, WEEKLY & SEASONAL LEADERBOARDS
// ============================================================================
export function renderStandingScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'world' | 'friends' | 'country' | 'squad' | 'weekly' | 'seasonal' = 'world';
  let live = false;
  let playerRows: Array<Record<string, unknown>> = [];
  let squadRows: SquadInfo[] = [];

  const load = async () => {
    const [w, sq] = await Promise.all([backend.fetchWorldLeaderboard(), backend.fetchPublicSquads()]);
    live = w.live;
    playerRows = w.rows;
    squadRows = sq;
    draw();
  };

  const draw = () => {
    const prof = backend.getProfile()!;
    const friendIds = new Set(backend.getState().friends.filter((f) => f.status === 'accepted').map((f) => f.user_id));

    const baseFiltered =
      tab === 'friends'
        ? playerRows.filter((r) => r.id === prof.id || friendIds.has(String(r.id)))
        : tab === 'country'
        ? playerRows.filter((r) => String(r.country_code || 'PK') === prof.country_code)
        : playerRows;

    const filtered =
      tab === 'friends'
        ? [...baseFiltered].sort((a, b) => {
            const aw = Number(a.wins || 0);
            const bw = Number(b.wins || 0);
            if (bw !== aw) return bw - aw;
            const am = Math.max(1, Number(a.matches_played || aw + Number(a.losses || 0)));
            const bm = Math.max(1, Number(b.matches_played || bw + Number(b.losses || 0)));
            const aWinPct = aw / am;
            const bWinPct = bw / bm;
            if (bWinPct !== aWinPct) return bWinPct - aWinPct;
            return Number(b.rank_points || 0) - Number(a.rank_points || 0);
          })
        : baseFiltered;

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Standing & Leaderboards')}
        <div class="scroll-body">
          <div class="card" style="padding:10px 12px;">
            <div class="row-between">
              <span class="pill ${live ? 'pill-emerald' : 'pill-gold'}">${live ? '☁️ Live Cloud Rankings' : '📱 Local Player Data (Sign in for Live World Rankings)'}</span>
              <span class="pill">${esc(prof.rank_tier)} • ${prof.rank_points} RP</span>
            </div>
            ${tab === 'friends' ? `<div style="font-size:11px;color:#34d399;margin-top:6px;">🏆 Friends Leaderboard ranked by <b>Most Matches Won</b> (completed matches only; cancelled matches excluded).</div>` : ''}
          </div>

          <div class="tabs">
            <button class="tab ${tab === 'world' ? 'active' : ''}" data-lt="world">World</button>
            <button class="tab ${tab === 'friends' ? 'active' : ''}" data-lt="friends">Friends (Most Wins)</button>
            <button class="tab ${tab === 'country' ? 'active' : ''}" data-lt="country">Country (${esc(prof.country_code)})</button>
            <button class="tab ${tab === 'squad' ? 'active' : ''}" data-lt="squad">Squads</button>
            <button class="tab ${tab === 'weekly' ? 'active' : ''}" data-lt="weekly">Weekly</button>
            <button class="tab ${tab === 'seasonal' ? 'active' : ''}" data-lt="seasonal">Season 1</button>
          </div>

          <div class="card">
            ${
              tab === 'squad'
                ? squadRows.length > 0
                  ? squadRows
                      .map(
                        (s, i) => `
                    <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                      <div><span class="pill pill-gold">#${i + 1}</span> <b style="margin-left:6px;">[${esc(s.tag)}] ${esc(s.name)}</b><div style="font-size:10px;color:#94a3b8;">Members: ${s.member_count} • Wins: ${s.total_wins}</div></div>
                      <b style="color:#00f0ff;">${s.total_xp} XP</b>
                    </div>
                  `
                      )
                      .join('')
                  : `<div class="empty-state">No squads ranked yet. Create a Squad in the Squads hub!</div>`
                : filtered.length > 0
                ? filtered
                    .map((r, i) => {
                      const wins = Number(r.wins || 0);
                      const losses = Number(r.losses || 0);
                      const totalM = Number(r.matches_played || wins + losses);
                      const winPct = totalM > 0 ? Math.round((wins / totalM) * 100) : 0;
                      return `
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row">
                      <span class="pill ${i === 0 ? 'pill-gold' : ''}">#${i + 1}</span>
                      <span style="font-size:18px;">${getAvatarEmoji(String(r.avatar_id || 'cyber_striker'))}</span>
                      <div>
                        <div style="font-weight:800;">${esc(r.display_name || r.username)} ${r.squad_tag ? `<span style="color:#facc15;font-size:11px;">[${esc(r.squad_tag)}]</span>` : ''}</div>
                        <div style="font-size:10px;color:#94a3b8;">${esc(r.rank_tier)} • ${wins}W-${losses}L (${winPct}% Win) • ${totalM} Matches • ${r.accuracy}% ACC</div>
                      </div>
                    </div>
                    <b style="color:${tab === 'friends' ? '#34d399' : '#00f0ff'};">${tab === 'friends' ? `${wins} WINS` : `${r.rank_points} RP`}</b>
                  </div>
                `;
                    })
                    .join('')
                : `<div class="empty-state">No players in this ranking filter yet.</div>`
            }
          </div>
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('lobby')}
      </div>
    `;
    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-lt]').forEach((b) => b.addEventListener('click', () => { tab = b.getAttribute('data-lt') as typeof tab; draw(); }));
  };

  draw();
  load();
}

// ============================================================================
// 2. SQUADS HUB (Create, Join, Leave, Roster, Squad Stats)
// ============================================================================
export function renderSquadsScreen(root: HTMLElement, actions: AppActions): void {
  let publicSquads: SquadInfo[] = [];
  const load = async () => { publicSquads = await backend.fetchPublicSquads(); draw(); };

  const draw = () => {
    const prof = backend.getProfile()!;
    const mySquad = backend.getState().mySquad;

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Squads & Clans')}
        <div class="scroll-body">
          ${
            mySquad
              ? `
              <div class="card card-neon">
                <div class="row-between">
                  <div>
                    <div style="font-size:18px;font-weight:900;color:#00f0ff;">[${esc(mySquad.tag)}] ${esc(mySquad.name)}</div>
                    <div style="font-size:11px;color:#94a3b8;">${esc(mySquad.description)}</div>
                  </div>
                  <button id="btn-leave-sq" class="btn btn-danger btn-sm">Leave</button>
                </div>
                <div class="grid-3" style="margin-top:10px;">
                  <div class="stat-box"><div class="stat-val">${mySquad.total_xp}</div><div class="stat-lbl">Squad XP</div></div>
                  <div class="stat-box"><div class="stat-val">${mySquad.total_wins}</div><div class="stat-lbl">Wins</div></div>
                  <div class="stat-box"><div class="stat-val">${mySquad.member_count}</div><div class="stat-lbl">Members</div></div>
                </div>
                <button class="btn btn-primary btn-block btn-sm" data-nav="play" style="margin-top:10px;">⚔️ Deploy Squad in 2v2 / 4v4 / 6v6</button>
              </div>
            `
              : `
              <div class="card card-neon">
                <div class="card-title">🛡️ Create New Squad</div>
                <form id="form-create-sq">
                  <div class="grid-2">
                    <div class="field"><label>Squad Name</label><input class="input" id="sq-name" required minlength="3" maxlength="24" placeholder="Cyber Falcons" /></div>
                    <div class="field"><label>Tag (2-5 chars)</label><input class="input" id="sq-tag" required minlength="2" maxlength="5" placeholder="FLCN" /></div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">Create Squad</button>
                </form>
              </div>
            `
          }

          <div class="card">
            <div class="card-title">🌐 Active Squads</div>
            ${
              publicSquads.length > 0
                ? publicSquads
                    .map(
                      (s) => `
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div><b>[${esc(s.tag)}] ${esc(s.name)}</b><div style="font-size:10px;color:#94a3b8;">${s.total_xp} XP • ${s.total_wins} Wins • ${s.member_count} Members</div></div>
                    ${prof.squad_id === s.id ? `<span class="pill pill-emerald">Joined</span>` : `<button class="btn btn-sm btn-emerald" data-join-sq="${s.id}">Join</button>`}
                  </div>
                `
                    )
                    .join('')
                : `<div class="empty-state">No public squads yet. Be the first to found one!</div>`
            }
          </div>
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('lobby')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);
    root.querySelector('#form-create-sq')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await backend.createSquad(
        (root.querySelector('#sq-name') as HTMLInputElement).value,
        (root.querySelector('#sq-tag') as HTMLInputElement).value,
        'shield_apex'
      );
      showToast(r.ok ? 'Squad created!' : r.error || 'Error');
      load();
    });
    root.querySelector('#btn-leave-sq')?.addEventListener('click', async () => { await backend.leaveSquad(); showToast('Left squad'); load(); });
    root.querySelectorAll<HTMLElement>('[data-join-sq]').forEach((b) =>
      b.addEventListener('click', async () => {
        const sq = publicSquads.find((x) => x.id === b.getAttribute('data-join-sq'));
        if (!sq) return;
        const r = await backend.joinSquad(sq);
        showToast(r.ok ? `Joined [${sq.tag}] ${sq.name}!` : r.error || 'Error');
        load();
      })
    );
  };

  draw();
  load();
}

// ============================================================================
// 3. FRIENDS & SOCIAL
// ============================================================================
export function renderFriendsScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'friends' | 'requests' | 'search' = 'friends';
  let searchResults: PlayerProfile[] = [];
  backend.loadFriends().catch(() => {});

  const draw = () => {
    const state = backend.getState();
    const accepted = state.friends.filter((f) => f.status === 'accepted');
    const incoming = state.friends.filter((f) => f.status === 'pending_incoming');

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Friends & Invites')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'friends' ? 'active' : ''}" data-ft="friends">Friends (${accepted.length})</button>
            <button class="tab ${tab === 'requests' ? 'active' : ''}" data-ft="requests">Requests (${incoming.length})</button>
            <button class="tab ${tab === 'search' ? 'active' : ''}" data-ft="search">Find Player</button>
          </div>
          ${
            tab === 'friends'
              ? accepted.length > 0
                ? accepted
                    .map(
                      (f) => `<div class="card">
                    <div class="row-between">
                      <div><span class="status-dot ${f.online_status === 'online' ? 'dot-online' : 'dot-offline'}"></span> <b>${esc(f.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${esc(f.player_code)})</span></div>
                      <span class="pill">${esc(f.online_status)}</span>
                    </div>
                    <div class="row wrap" style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-inv="${f.user_id}">⚔️ Invite Match</button>
                      <button class="btn btn-sm btn-ghost" data-rem="${f.friendship_id}">Remove</button>
                      <button class="btn btn-sm btn-danger" data-blk="${f.user_id}:${esc(f.username)}">Block & Report</button>
                    </div>
                  </div>`
                    )
                    .join('')
                : `<div class="card empty-state">No friends added yet. Search by username or Player ID (MS-XXXXXX).</div>`
              : tab === 'requests'
              ? incoming.length > 0
                ? incoming
                    .map(
                      (r) => `<div class="card row-between"><div><b>${esc(r.username)}</b> (${esc(r.player_code)})</div><div class="row"><button class="btn btn-sm btn-emerald" data-acc="${r.friendship_id}">Accept</button><button class="btn btn-sm btn-danger" data-rej="${r.friendship_id}">Reject</button></div></div>`
                    )
                    .join('')
                : `<div class="card empty-state">No incoming requests.</div>`
              : `<div class="card card-neon">
                  <form id="form-fsearch" class="row">
                    <input class="input" id="fq" placeholder="Username or MS-XXXXXX" style="flex:1;" required />
                    <button type="submit" class="btn btn-primary">Search</button>
                  </form>
                  ${!backend.isSignedInCloud ? `<div style="font-size:11px;color:#facc15;margin-top:8px;">Sign in with Google or Email to search & add online friends.</div>` : ''}
                </div>
                ${searchResults
                  .map(
                    (u) => `<div class="card row-between"><div><b>${esc(u.username)}</b> • ${esc(u.player_code)} • LV ${u.level}</div><button class="btn btn-sm btn-emerald" data-add="${u.id}">➕ Add</button></div>`
                  )
                  .join('')}`
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('lobby')}
      </div>
    `;
    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-ft]').forEach((b) => b.addEventListener('click', () => { tab = b.getAttribute('data-ft') as typeof tab; draw(); }));
    root.querySelector('#form-fsearch')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      searchResults = await backend.searchPlayers((root.querySelector('#fq') as HTMLInputElement).value);
      if (searchResults.length === 0) showToast('No players found.');
      draw();
    });
    root.querySelectorAll<HTMLElement>('[data-add]').forEach((b) => b.addEventListener('click', async () => { const r = await backend.sendFriendRequest(b.getAttribute('data-add') || ''); showToast(r.ok ? 'Request sent!' : r.error || ''); draw(); }));
    root.querySelectorAll<HTMLElement>('[data-acc]').forEach((b) => b.addEventListener('click', async () => { await backend.respondFriendRequest(b.getAttribute('data-acc') || '', true); draw(); }));
    root.querySelectorAll<HTMLElement>('[data-rej]').forEach((b) => b.addEventListener('click', async () => { await backend.respondFriendRequest(b.getAttribute('data-rej') || '', false); draw(); }));
    root.querySelectorAll<HTMLElement>('[data-rem]').forEach((b) => b.addEventListener('click', async () => { await backend.removeFriend(b.getAttribute('data-rem') || ''); draw(); }));
    root.querySelectorAll<HTMLElement>('[data-inv]').forEach((b) =>
      b.addEventListener('click', async () => {
        const room = multiplayerSync.getRoom();
        if (!room) { showToast('Create a FFA or Team room in PLAY first!'); actions.navigate('play'); return; }
        const r = await backend.sendRoomInvite(room.id, b.getAttribute('data-inv') || '');
        showToast(r.ok ? 'Match invite sent!' : r.error || '');
      })
    );
    root.querySelectorAll<HTMLElement>('[data-blk]').forEach((b) =>
      b.addEventListener('click', async () => {
        const [uid, name] = (b.getAttribute('data-blk') || '').split(':');
        await backend.blockPlayer(uid);
        await backend.reportPlayer(uid, 'unsportsmanlike', `Reported ${name}`);
        showToast(`${name} blocked & reported.`);
        draw();
      })
    );
  };
  draw();
}

// ============================================================================
// 4. PLAYER PROFILE, STATS, FAVOURITE WEAPONS & MATCH HISTORY
// ============================================================================
export function renderProfileScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'stats' | 'history' | 'edit' = 'stats';

  const draw = () => {
    const prof = backend.getProfile()!;
    const state = backend.getState();
    const lo = backend.getActiveLoadout();
    const acc = prof.shots_fired > 0 ? ((prof.shots_hit / prof.shots_fired) * 100).toFixed(1) : '0.0';
    const kd = (prof.kills / Math.max(1, prof.deaths)).toFixed(2);
    const totalMatches = Math.max(prof.matches_played, prof.wins + prof.losses + prof.draws);
    const winPct = totalMatches > 0 ? ((prof.wins / totalMatches) * 100).toFixed(1) : '0.0';

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Commander Profile')}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="row-between">
              <div class="row">
                <div style="width:52px;height:52px;border-radius:14px;border:2px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:26px;">${getAvatarEmoji(prof.avatar_id)}</div>
                <div>
                  <div style="font-weight:900;font-size:17px;">${esc(prof.display_name)}</div>
                  <div style="font-size:12px;color:#00f0ff;">${esc(prof.title)} • ${esc(prof.rank_tier)} (${prof.rank_points} RP)</div>
                  <div style="font-size:11px;color:#94a3b8;">ID: <b>${esc(prof.player_code)}</b> • Squad: <b>${esc(prof.squad_name || 'None')}</b></div>
                </div>
              </div>
              <span class="pill pill-gold">LV ${prof.level}</span>
            </div>
          </div>

          ${
            prof.is_guest
              ? `<div class="card" style="border-color:#facc15;">
                  <div class="card-title">🔗 Link Guest Progress to Permanent Cloud Account</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">All your earned Coins (${prof.coins}), XP (${prof.xp}), Weapons, and Mission Stars will transfer automatically!</div>
                  <div class="row">
                    <button id="btn-link-google" class="btn btn-google btn-sm" style="flex:1;">🔵 Link Google</button>
                    <button class="btn btn-gold btn-sm" data-nav="settings" style="flex:1;">📧 Link Email</button>
                  </div>
                </div>`
              : ''
          }

          <div class="tabs">
            <button class="tab ${tab === 'stats' ? 'active' : ''}" data-pt="stats">Stats & Gear</button>
            <button class="tab ${tab === 'history' ? 'active' : ''}" data-pt="history">Matches (${state.matches.length})</button>
            <button class="tab ${tab === 'edit' ? 'active' : ''}" data-pt="edit">Customize</button>
          </div>

          ${
            tab === 'stats'
              ? `
                <div class="grid-3" style="margin-bottom:10px;">
                  <div class="stat-box"><div class="stat-val">${totalMatches}</div><div class="stat-lbl">Total Matches</div></div>
                  <div class="stat-box"><div class="stat-val" style="color:#34d399;">${prof.wins}</div><div class="stat-lbl">Wins</div></div>
                  <div class="stat-box"><div class="stat-val" style="color:#fda4af;">${prof.losses}</div><div class="stat-lbl">Losses</div></div>
                  <div class="stat-box"><div class="stat-val" style="color:#facc15;">${winPct}%</div><div class="stat-lbl">Win Rate</div></div>
                  <div class="stat-box"><div class="stat-val">${prof.kills}</div><div class="stat-lbl">Kills</div></div>
                  <div class="stat-box"><div class="stat-val">${prof.deaths}</div><div class="stat-lbl">Deaths</div></div>
                  <div class="stat-box"><div class="stat-val">${kd}</div><div class="stat-lbl">K/D Ratio</div></div>
                  <div class="stat-box"><div class="stat-val">${acc}%</div><div class="stat-lbl">Accuracy</div></div>
                  <div class="stat-box"><div class="stat-val">🔥 ${prof.best_win_streak}</div><div class="stat-lbl">Best Streak</div></div>
                </div>
                <div class="card">
                  <div class="card-title">🔫 Favourite Active Weapons</div>
                  <div style="font-size:12px;color:#cbd5e1;">Primary: <b>${esc(getWeaponById(lo.primary).name)}</b> • Secondary: <b>${esc(getWeaponById(lo.secondary).name)}</b></div>
                </div>
                <div class="card">
                  <div class="row-between" style="margin-bottom:6px;">
                    <div class="card-title" style="margin:0;">📊 Recent Completed Matches</div>
                    <button class="btn btn-sm btn-ghost" data-nav="standing">🏆 Friends Leaderboard</button>
                  </div>
                  ${
                    state.matches.length > 0
                      ? state.matches
                          .slice(0, 3)
                          .map(
                            (m) => `<div class="row-between" style="padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:11px;">
                              <span><b style="color:${m.outcome === 'win' ? '#34d399' : m.outcome === 'loss' ? '#fda4af' : '#facc15'};">${m.outcome.toUpperCase()}</b> &bull; ${esc(m.game_mode.toUpperCase())} &bull; ${m.kills}K/${m.deaths}D</span>
                              <span style="color:#94a3b8;">${new Date(m.created_at).toLocaleDateString()}</span>
                            </div>`
                          )
                          .join('')
                      : `<div style="font-size:11px;color:#94a3b8;">Complete a Solo or Multiplayer match to track persistent statistics. Cancelled matches are excluded.</div>`
                  }
                </div>
              `
              : tab === 'history'
              ? state.matches.length > 0
                ? state.matches
                    .map((m) => {
                      const oppList =
                        m.opponents && m.opponents.length > 0
                          ? m.opponents
                              .slice(0, 4)
                              .map((o) => `${esc(o.username)} (${o.kills}K/${o.deaths}D)`)
                              .join(', ')
                          : m.is_multiplayer
                          ? 'Human Lobby Match'
                          : 'Solo Military Drone Ops';
                      return `<div class="card">
                    <div class="row-between"><b style="color:${m.outcome === 'win' ? '#10b981' : m.outcome === 'draw' ? '#facc15' : '#ff2e63'};">${m.outcome.toUpperCase()} • ${esc(m.game_mode.toUpperCase())}</b><span class="pill">${m.server_validated ? 'Verified' : 'Synced'}</span></div>
                    <div style="font-size:12px;color:#cbd5e1;margin:5px 0;">K/D: ${m.kills}/${m.deaths} • Acc: ${m.accuracy}% • +${m.xp_earned} XP • +${m.coins_earned}🪙</div>
                    <div style="font-size:11px;color:#94a3b8;margin-bottom:4px;">Opponents: <b style="color:#e2e8f0;">${oppList}</b></div>
                    <div class="row-between" style="font-size:10px;color:#94a3b8;"><span>${new Date(m.created_at).toLocaleString()}</span><button class="btn btn-sm btn-ghost" data-rep="${esc(m.game_mode)}">🔁 Rematch</button></div>
                  </div>`;
                    })
                    .join('')
                : `<div class="card empty-state">No completed matches recorded yet. Cancelled matches are not saved.</div>`
              : `<div class="card">
                  <form id="form-ep">
                    <div class="field"><label>Display Name</label><input class="input" id="ep-name" value="${esc(prof.display_name)}" maxlength="30" required /></div>
                    <div class="grid-2">
                      <div class="field"><label>Country Code</label><input class="input" id="ep-cc" value="${esc(prof.country_code)}" maxlength="3" /></div>
                      <div class="field"><label>Title</label><select class="select" id="ep-title">${PLAYER_TITLES.map((t) => `<option value="${esc(t)}" ${prof.title === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
                    </div>
                    <div class="field"><label>Badge</label><select class="select" id="ep-badge">${PLAYER_BADGES.map((b) => `<option value="${b.id}" ${prof.badge === b.id ? 'selected' : ''}>${b.icon} ${esc(b.label)}</option>`).join('')}</select></div>
                    <div class="field"><label>Avatar</label><div class="grid-3">${AVATARS.map((a) => `<button type="button" class="btn btn-sm ${prof.avatar_id === a.id ? 'btn-primary' : 'btn-ghost'}" data-av="${a.id}">${a.emoji} ${esc(a.label.split(' ')[0])}</button>`).join('')}</div></div>
                    <button type="submit" class="btn btn-primary btn-block">Save Profile</button>
                  </form>
                </div>`
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('lobby')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-pt]').forEach((b) => b.addEventListener('click', () => { tab = b.getAttribute('data-pt') as typeof tab; draw(); }));
    root.querySelector('#btn-link-google')?.addEventListener('click', async () => { const r = await backend.signInWithGoogle(); showToast(r.ok ? 'Linking Google...' : r.error || ''); });
    root.querySelectorAll<HTMLElement>('[data-av]').forEach((b) => b.addEventListener('click', async () => { await backend.updateProfile({ avatar_id: b.getAttribute('data-av') || 'cyber_striker' }); draw(); }));
    root.querySelector('#form-ep')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      await backend.updateProfile({
        display_name: (root.querySelector('#ep-name') as HTMLInputElement).value.trim(),
        country_code: (root.querySelector('#ep-cc') as HTMLInputElement).value.trim().toUpperCase() || 'PK',
        title: (root.querySelector('#ep-title') as HTMLSelectElement).value,
        badge: (root.querySelector('#ep-badge') as HTMLSelectElement).value,
      });
      showToast('Profile updated!');
      draw();
    });
    root.querySelectorAll<HTMLElement>('[data-rep]').forEach((b) => b.addEventListener('click', () => actions.launchMatch({ mode: (b.getAttribute('data-rep') || 'solo') as GameModeId, title: 'Rematch' })));
  };
  draw();
}

// ============================================================================
// 5. COMPLETE 5-CATEGORY SETTINGS (Account, Safety, Game, Alerts, Privacy)
// ============================================================================
export function renderSettingsScreen(root: HTMLElement, actions: AppActions): void {
  let cat: 'account' | 'safety' | 'game' | 'alerts' | 'privacy' = 'game';
  let diagResult: { cloudReachable: boolean; latencyMs: number; localIp: string; online: boolean } | null = null;

  const draw = () => {
    const s = backend.getSettings();
    const p = backend.getProfile()!;
    const blocked = backend.getState().blockedIds;

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Settings')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${cat === 'account' ? 'active' : ''}" data-sc="account">Account</button>
            <button class="tab ${cat === 'safety' ? 'active' : ''}" data-sc="safety">Safety</button>
            <button class="tab ${cat === 'game' ? 'active' : ''}" data-sc="game">Game &amp; AR</button>
            <button class="tab ${cat === 'alerts' ? 'active' : ''}" data-sc="alerts">Alerts</button>
            <button class="tab ${cat === 'privacy' ? 'active' : ''}" data-sc="privacy">Privacy</button>
          </div>

          ${
            cat === 'account'
              ? `
              <div class="card card-neon">
                <div class="card-title">👤 Account Identity &amp; Security</div>
                <div style="font-size:12px;color:#cbd5e1;line-height:1.7;margin-bottom:10px;">
                  Username: <b>@${esc(p.username)}</b> &bull; Player ID: <b>${esc(p.player_code)}</b><br/>
                  Email: <b>${esc(p.email || 'Not linked (Offline Guest)')}</b><br/>
                  Google Account: <b>${p.google_linked ? 'Linked ✓' : 'Not linked'}</b>
                </div>
                ${
                  p.is_guest
                    ? `<form id="form-link-email" style="margin-bottom:10px;">
                        <div class="grid-2"><input class="input" type="email" id="le-email" required placeholder="Email to link" /><input class="input" type="password" id="le-pass" required minlength="6" placeholder="Password" /></div>
                        <button type="submit" class="btn btn-gold btn-sm btn-block" style="margin-top:6px;">Link Guest Progress to Email Account</button>
                      </form>
                      <button id="btn-set-google" class="btn btn-google btn-sm btn-block" style="margin-bottom:10px;">Link Google Account</button>`
                    : `<form id="form-chpass" class="row" style="margin-bottom:8px;">
                        <input class="input" type="password" id="np-pass" minlength="6" placeholder="New password (6+ chars)" style="flex:1;" required />
                        <button type="submit" class="btn btn-primary btn-sm">Change Pass</button>
                      </form>
                      <form id="form-chemail" class="row" style="margin-bottom:10px;">
                        <input class="input" type="email" id="ne-email" placeholder="New email address" style="flex:1;" required />
                        <button type="submit" class="btn btn-ghost btn-sm">Change Email</button>
                      </form>
                      <button id="btn-revoke-all" class="btn btn-ghost btn-sm btn-block" style="margin-bottom:10px;">🔒 Revoke All Active Sessions</button>`
                }
                <div class="grid-2">
                  <button id="btn-s-logout" class="btn btn-gold btn-sm">🚪 Secure Logout</button>
                  <button id="btn-s-delete" class="btn btn-danger btn-sm">🗑️ Delete Account</button>
                </div>
              </div>
            `
              : cat === 'safety'
              ? `
              <div class="card">
                <div class="card-title">🛡️ Safety &amp; Parental Controls</div>
                <label class="row" style="font-size:12px;margin-bottom:10px;"><input type="checkbox" id="saf-parent" ${p.privacy_settings.safePlayParentalLock ? 'checked' : ''} /> Safe Play Mode (restrict public invites &amp; chat)</label>
                <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">Blocked Players: <b>${blocked.length}</b></div>
                <div style="font-size:11px;color:#cbd5e1;line-height:1.5;">No physical home address is collected or exposed. All weapons are 100% fictional energy laser-tag equipment.</div>
              </div>
            `
              : cat === 'game'
              ? `
              <div class="card card-neon">
                <div class="card-title">🎮 5-Tier Graphics, Refresh-Aware FPS &amp; Orientation</div>
                <div style="font-size:11px;color:#38bdf8;margin-bottom:8px;padding:6px 10px;border-radius:8px;background:rgba(15,23,42,0.82);border:1px solid rgba(56,189,248,0.28);">
                  📺 Detected Display Max Refresh Rate: <b id="g-detected-hz">${nativeBridge.getMaxRefreshRateHz()} Hz</b>
                  &bull; ${nativeBridge.getMaxRefreshRateHz() >= 120 ? 'Supports 30 / 60 / 90 / 120 FPS' : nativeBridge.getMaxRefreshRateHz() >= 90 ? 'Supports 30 / 60 / 90 FPS (120 FPS unsupported on this panel)' : 'Supports 30 / 60 FPS (90/120 FPS capped by 60 Hz display)'}
                </div>
                <div class="grid-2">
                  <div class="field"><label>Camera View Mode</label><select class="select" id="g-cam-mode"><option value="fp" ${(s.cameraMode || 'fp') === 'fp' ? 'selected' : ''}>First Person (FP — Hands &amp; Weapon)</option><option value="tp" ${s.cameraMode === 'tp' ? 'selected' : ''}>Third Person (TP — Full-Body Operator)</option></select></div>
                  <div class="field">
                    <label>Graphics Quality (5 Tiers)</label>
                    <select class="select" id="g-gfx">
                      <option value="auto" ${s.graphics === 'auto' ? 'selected' : ''}>Auto (Recommended)</option>
                      <option value="normal" ${s.graphics === 'normal' || s.graphics === 'low' ? 'selected' : ''}>Normal (Low-End Devices)</option>
                      <option value="medium" ${s.graphics === 'medium' ? 'selected' : ''}>Medium (Balanced)</option>
                      <option value="high" ${s.graphics === 'high' ? 'selected' : ''}>High (Crisp Shadows &amp; PBR)</option>
                      <option value="hd" ${s.graphics === 'hd' ? 'selected' : ''}>HD (1536 Shadows • 340m View)</option>
                      <option value="ultra_hd" ${s.graphics === 'ultra_hd' || s.graphics === 'ultra' ? 'selected' : ''}>Ultra HD (2048 Shadows • Max Detail)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Frame Rate Target</label>
                    <select class="select" id="g-fps">
                      <option value="auto" ${s.fpsLimit === 'auto' ? 'selected' : ''}>Auto (Match Display)</option>
                      <option value="30" ${s.fpsLimit === 30 ? 'selected' : ''}>30 FPS (Battery Saver)</option>
                      <option value="60" ${s.fpsLimit === 60 ? 'selected' : ''}>60 FPS (Standard Smooth)</option>
                      <option value="90" ${s.fpsLimit === 90 ? 'selected' : ''}>90 FPS ${nativeBridge.getMaxRefreshRateHz() < 90 ? '(Display Capped at 60 Hz)' : '(High Refresh ✓)'}</option>
                      <option value="120" ${s.fpsLimit === 120 ? 'selected' : ''}>120 FPS ${nativeBridge.getMaxRefreshRateHz() < 120 ? '(Display Capped — May Not Reach 120)' : '(Pro Refresh ✓)'}</option>
                    </select>
                  </div>
                  <div class="field"><label>Texture Quality</label><select class="select" id="g-tex"><option value="low" ${s.textureQuality === 'low' ? 'selected' : ''}>Low</option><option value="medium" ${s.textureQuality === 'medium' ? 'selected' : ''}>Medium</option><option value="high" ${s.textureQuality === 'high' ? 'selected' : ''}>High</option></select></div>
                  <div class="field"><label>Shadow Quality</label><select class="select" id="g-shd"><option value="off" ${s.shadowQuality === 'off' ? 'selected' : ''}>Off</option><option value="low" ${s.shadowQuality === 'low' ? 'selected' : ''}>Low</option><option value="high" ${s.shadowQuality === 'high' ? 'selected' : ''}>High</option></select></div>
                  <div class="field"><label>Effects Quality</label><select class="select" id="g-fx"><option value="low" ${s.effectsQuality === 'low' ? 'selected' : ''}>Low</option><option value="medium" ${s.effectsQuality === 'medium' ? 'selected' : ''}>Medium</option><option value="high" ${s.effectsQuality === 'high' ? 'selected' : ''}>High</option></select></div>
                  <div class="field"><label>Camera Quality</label><select class="select" id="g-cam"><option value="low" ${s.cameraQuality === 'low' ? 'selected' : ''}>Low (540p Sharp)</option><option value="medium" ${s.cameraQuality === 'medium' ? 'selected' : ''}>Medium (720p HD)</option><option value="high" ${s.cameraQuality === 'high' ? 'selected' : ''}>High (1080p Full HD)</option></select></div>
                  <div class="field"><label>Orientation Mode</label><select class="select" id="g-orient"><option value="auto_rotate" ${s.orientationMode === 'auto_rotate' ? 'selected' : ''}>Auto Rotate</option><option value="landscape_lock" ${s.orientationMode === 'landscape_lock' ? 'selected' : ''}>Landscape Lock</option><option value="portrait_menu" ${s.orientationMode === 'portrait_menu' ? 'selected' : ''}>Portrait Menu</option></select></div>
                  <div class="field"><label>Finger Control Preset</label><select class="select" id="g-ctrl-preset"><option value="two_finger" ${(s.controlPreset || 'two_finger') === 'two_finger' ? 'selected' : ''}>2-Finger Standard</option><option value="three_finger" ${s.controlPreset === 'three_finger' ? 'selected' : ''}>3-Finger Tactical (Top-Left Fire)</option><option value="four_finger" ${s.controlPreset === 'four_finger' ? 'selected' : ''}>4-Finger Pro Claw (Top-Left Fire + Top-Right ADS/Jump)</option></select></div>
                  <div class="field"><label>HUD Layout Density</label><select class="select" id="g-hudl"><option value="standard" ${s.hudLayout === 'standard' ? 'selected' : ''}>Standard</option><option value="compact" ${s.hudLayout === 'compact' ? 'selected' : ''}>Compact</option><option value="claw" ${s.hudLayout === 'claw' ? 'selected' : ''}>Pro Claw</option></select></div>
                  <div class="field"><label>Crosshair</label><select class="select" id="g-xh"><option value="tactical_cross" ${s.crosshairStyle === 'tactical_cross' ? 'selected' : ''}>Tactical Cross</option><option value="cyber_dot" ${s.crosshairStyle === 'cyber_dot' ? 'selected' : ''}>Cyber Dot</option><option value="ring_pulse" ${s.crosshairStyle === 'ring_pulse' ? 'selected' : ''}>Ring Pulse</option><option value="chevron" ${s.crosshairStyle === 'chevron' ? 'selected' : ''}>Chevron</option></select></div>
                  <div class="field"><label>Colorblind Mode</label><select class="select" id="g-cb"><option value="default" ${s.colorblindMode === 'default' ? 'selected' : ''}>Default</option><option value="protanopia" ${s.colorblindMode === 'protanopia' ? 'selected' : ''}>Protanopia</option><option value="deuteranopia" ${s.colorblindMode === 'deuteranopia' ? 'selected' : ''}>Deuteranopia</option><option value="tritanopia" ${s.colorblindMode === 'tritanopia' ? 'selected' : ''}>Tritanopia</option></select></div>
                  <div class="field"><label>WebRTC Voice Chat</label><select class="select" id="g-vc"><option value="muted" ${s.voiceChatMode === 'muted' ? 'selected' : ''}>Muted (No Mic Needed)</option><option value="ptt" ${s.voiceChatMode === 'ptt' ? 'selected' : ''}>Push-to-Talk (Team/All)</option><option value="open" ${s.voiceChatMode === 'open' ? 'selected' : ''}>Open Mic (Squad)</option></select></div>
                  <div class="field"><label>Language</label><select class="select" id="g-lang"><option value="en" ${s.language === 'en' ? 'selected' : ''}>English</option><option value="ur" ${s.language === 'ur' ? 'selected' : ''}>اردو</option><option value="ar" ${s.language === 'ar' ? 'selected' : ''}>العربية</option><option value="es" ${s.language === 'es' ? 'selected' : ''}>Español</option></select></div>
                  <div class="field">
                    <label>Extra HUD Action Button 1</label>
                    <select class="select" id="g-extra-1">
                      <option value="drone" ${(s.extraAction1 || 'drone') === 'drone' ? 'selected' : ''}>🛸 Deploy / Recall Drone</option>
                      <option value="flashlight" ${s.extraAction1 === 'flashlight' ? 'selected' : ''}>🔦 Tactical Flashlight</option>
                      <option value="medkit" ${s.extraAction1 === 'medkit' ? 'selected' : ''}>🩹 Medkit / Repair</option>
                      <option value="grenade" ${s.extraAction1 === 'grenade' ? 'selected' : ''}>💣 Quick Grenade</option>
                      <option value="reload" ${s.extraAction1 === 'reload' ? 'selected' : ''}>🔋 Quick Reload</option>
                      <option value="crouch" ${s.extraAction1 === 'crouch' ? 'selected' : ''}>🧎 Crouch / Stand</option>
                      <option value="emote" ${s.extraAction1 === 'emote' ? 'selected' : ''}>🎭 Emote Wheel</option>
                      <option value="vehicle" ${s.extraAction1 === 'vehicle' ? 'selected' : ''}>🚗 Enter / Exit Vehicle</option>
                      <option value="melee_swap" ${s.extraAction1 === 'melee_swap' ? 'selected' : ''}>🔄 Quick Weapon Swap</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Extra HUD Action Button 2</label>
                    <select class="select" id="g-extra-2">
                      <option value="flashlight" ${(s.extraAction2 || 'flashlight') === 'flashlight' ? 'selected' : ''}>🔦 Tactical Flashlight</option>
                      <option value="drone" ${s.extraAction2 === 'drone' ? 'selected' : ''}>🛸 Deploy / Recall Drone</option>
                      <option value="medkit" ${s.extraAction2 === 'medkit' ? 'selected' : ''}>🩹 Medkit / Repair</option>
                      <option value="grenade" ${s.extraAction2 === 'grenade' ? 'selected' : ''}>💣 Quick Grenade</option>
                      <option value="reload" ${s.extraAction2 === 'reload' ? 'selected' : ''}>🔋 Quick Reload</option>
                      <option value="crouch" ${s.extraAction2 === 'crouch' ? 'selected' : ''}>🧎 Crouch / Stand</option>
                      <option value="emote" ${s.extraAction2 === 'emote' ? 'selected' : ''}>🎭 Emote Wheel</option>
                      <option value="vehicle" ${s.extraAction2 === 'vehicle' ? 'selected' : ''}>🚗 Enter / Exit Vehicle</option>
                      <option value="melee_swap" ${s.extraAction2 === 'melee_swap' ? 'selected' : ''}>🔄 Quick Weapon Swap</option>
                    </select>
                  </div>
                </div>
                ${
                  s.graphics === 'ultra_hd' || s.graphics === 'ultra'
                    ? `<div style="font-size:11px;color:#fbbf24;margin-bottom:8px;padding:6px 10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);">⚠️ Ultra HD uses 2048 shadow maps &amp; 2.0x DPR. Lower to Normal/Medium if your phone warms up or drops below 30 FPS.</div>`
                    : ''
                }
                <div class="card" style="background:rgba(6,11,24,0.82);margin:8px 0;border-color:rgba(212,166,74,0.35);">
                  <div class="row-between" style="margin-bottom:6px;">
                    <b style="font-size:12px;color:#facc15;">🎮 Interactive Mobile Controls Customizer (${esc(s.savedHudPresetName || 'Default Tactical')})</b>
                    <button type="button" id="btn-test-range" class="btn btn-sm btn-emerald" style="min-height:28px;">🎯 Test in Range</button>
                  </div>
                  <div style="font-size:10px;color:#94a3b8;margin-bottom:6px;">Drag <b>JOYSTICK</b>, <b>AIM</b>, <b>FIRE</b>, or <b>RELOAD</b> anywhere inside the safe-area preview below, then tap Save HUD Layout.</div>
                  <div id="hud-customizer-stage" class="customizer-stage">
                    <div id="drag-node-joy" class="customizer-node" data-drag-ctrl="joy" style="width:62px;height:62px;border:2px solid #38bdf8;background:rgba(14,116,144,0.55);left:${Math.max(10, Math.min(130, 22 + (s.joystickOffsetX || 0) * 0.6))}px;bottom:${Math.max(10, Math.min(130, 20 - (s.joystickOffsetY || 0) * 0.6))}px;">JOY</div>
                    <div id="drag-node-rel" class="customizer-node" data-drag-ctrl="rel" style="width:42px;height:42px;border:2px solid #facc15;background:rgba(161,98,7,0.72);left:128px;bottom:${Math.max(10, Math.min(150, 22 - (s.reloadButtonOffsetY || 0) * 0.6))}px;">🔋</div>
                    <div id="drag-node-aim" class="customizer-node" data-drag-ctrl="aim" style="width:52px;height:52px;border:2px solid #38bdf8;background:rgba(14,116,144,0.84);opacity:${s.aimButtonOpacity ?? 0.94};right:${Math.max(16, Math.min(170, 96 - (s.aimButtonOffsetX || 0) * 0.6))}px;bottom:${Math.max(12, Math.min(145, 58 - (s.adsButtonOffsetY || 0) * 0.6))}px;">🎯 AIM</div>
                    <div id="drag-node-fire" class="customizer-node" data-drag-ctrl="fire" style="width:64px;height:64px;border:2px solid #facc15;background:rgba(220,38,38,0.88);opacity:${s.fireButtonOpacity ?? 0.94};right:${Math.max(14, Math.min(150, 20 - (s.fireButtonOffsetX || 0) * 0.6))}px;bottom:${Math.max(12, Math.min(135, 18 - (s.fireButtonOffsetY || 0) * 0.6))}px;">FIRE</div>
                  </div>
                  <div class="grid-2">
                    <div class="field"><label>Touch Button Size (${Math.round((s.buttonSize || 1) * 100)}%)</label><input type="range" id="g-btnsz" min="0.8" max="1.35" step="0.05" value="${s.buttonSize || 1}" style="width:100%;" /></div>
                    <div class="field"><label>Crosshair Reticle Size (${Math.round((s.crosshairSize || 1.15) * 100)}%)</label><input type="range" id="g-xhsz" min="0.8" max="1.6" step="0.05" value="${s.crosshairSize || 1.15}" style="width:100%;" /></div>
                    <div class="field"><label>Fire Opacity (${Math.round((s.fireButtonOpacity ?? 0.94) * 100)}%)</label><input type="range" id="g-fire-op" min="0.35" max="1" step="0.05" value="${s.fireButtonOpacity ?? 0.94}" style="width:100%;" /></div>
                    <div class="field"><label>Aim Opacity (${Math.round((s.aimButtonOpacity ?? 0.94) * 100)}%)</label><input type="range" id="g-aim-op" min="0.35" max="1" step="0.05" value="${s.aimButtonOpacity ?? 0.94}" style="width:100%;" /></div>
                    <div class="field"><label>Fire Offset X (${s.fireButtonOffsetX || 0}px)</label><input type="range" id="g-fire-x" min="-80" max="30" step="4" value="${s.fireButtonOffsetX || 0}" style="width:100%;" /></div>
                    <div class="field"><label>Fire Offset Y (${s.fireButtonOffsetY || 0}px)</label><input type="range" id="g-fire-y" min="-80" max="24" step="4" value="${s.fireButtonOffsetY || 0}" style="width:100%;" /></div>
                    <div class="field"><label>Aim Offset X (${s.aimButtonOffsetX || 0}px)</label><input type="range" id="g-aim-x" min="-80" max="40" step="4" value="${s.aimButtonOffsetX || 0}" style="width:100%;" /></div>
                    <div class="field"><label>Aim Offset Y (${s.adsButtonOffsetY || 0}px)</label><input type="range" id="g-ads-y" min="-80" max="24" step="4" value="${s.adsButtonOffsetY || 0}" style="width:100%;" /></div>
                  </div>
                  <div class="row" style="gap:6px;">
                    <button type="button" id="btn-save-hud" class="btn btn-sm btn-gold" style="flex:1;">💾 Save HUD Layout</button>
                    <button type="button" id="btn-reset-hud" class="btn btn-sm btn-ghost">↺ Reset to Default</button>
                  </div>
                </div>
                <div class="field"><label>Resolution Scale (${Math.round(s.resolutionScale * 100)}%)</label><input type="range" id="g-res" min="0.6" max="1" step="0.05" value="${s.resolutionScale}" style="width:100%;" /></div>
                <div class="field"><label>Camera Sensitivity (${s.cameraSensitivity.toFixed(1)}x)</label><input type="range" id="g-csens" min="0.4" max="2.5" step="0.1" value="${s.cameraSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>Aim Sensitivity (${s.aimSensitivity.toFixed(1)}x)</label><input type="range" id="g-asens" min="0.4" max="2.5" step="0.1" value="${s.aimSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>ADS Sensitivity (${s.adsSensitivity.toFixed(1)}x)</label><input type="range" id="g-adssens" min="0.3" max="2.0" step="0.1" value="${s.adsSensitivity}" style="width:100%;" /></div>
                <div class="field"><label>Field of View — FOV (${Math.round(s.fovDeg || 68)}°)</label><input type="range" id="g-fov" min="60" max="95" step="1" value="${Math.round(s.fovDeg || 68)}" style="width:100%;" /></div>
                <div class="field"><label>HUD Opacity (${Math.round(s.hudOpacity * 100)}%)</label><input type="range" id="g-hud" min="0.4" max="1" step="0.05" value="${s.hudOpacity}" style="width:100%;" /></div>
                <div class="card" style="background:rgba(6,11,24,0.75);margin:8px 0;">
                  <div class="row-between" style="margin-bottom:6px;">
                    <b style="font-size:12px;color:#00f0ff;">🔊 Audio Mixer (Weapon-Specific SFX • Independent Music)</b>
                    <button type="button" id="btn-mute-all" class="btn btn-sm ${s.masterVolume === 0 ? 'btn-danger' : 'btn-ghost'}" style="min-height:28px;">${s.masterVolume === 0 ? '🔇 Unmute All' : '🔊 Mute All'}</button>
                  </div>
                  <div class="field"><label>Master Volume (${Math.round(s.masterVolume * 100)}%)</label><input type="range" id="g-vol" min="0" max="1" step="0.05" value="${s.masterVolume}" style="width:100%;" /></div>
                  <div class="field"><label>Sound Effects Volume (${Math.round(s.sfxVolume * 100)}%)</label><input type="range" id="g-sfx" min="0" max="1" step="0.05" value="${s.sfxVolume}" style="width:100%;" /></div>
                  <div class="field"><label>Weapon Sound Volume (${Math.round((s.weaponVolume ?? 0.92) * 100)}%)</label><input type="range" id="g-wvol" min="0" max="1" step="0.05" value="${s.weaponVolume ?? 0.92}" style="width:100%;" /></div>
                  <div class="field"><label>Ambient Sound Volume (${Math.round((s.ambientVolume ?? 0.65) * 100)}%)</label><input type="range" id="g-amb" min="0" max="1" step="0.05" value="${s.ambientVolume ?? 0.65}" style="width:100%;" /></div>
                  <div class="field"><label>Music Volume (${Math.round(s.musicVolume * 100)}%)</label><input type="range" id="g-mus" min="0" max="1" step="0.05" value="${s.musicVolume}" style="width:100%;" /></div>
                  <div class="field" style="margin-bottom:0;"><label>Voice Chat Volume (${Math.round((s.voiceVolume ?? 0.85) * 100)}%)</label><input type="range" id="g-vvol" min="0" max="1" step="0.05" value="${s.voiceVolume ?? 0.85}" style="width:100%;" /></div>
                </div>
                <div class="card" style="background:rgba(6,11,24,0.75);margin:8px 0;">
                  <div class="row-between" style="margin-bottom:6px;">
                    <b style="font-size:12px;color:#34d399;">📳 Real Phone Vibration &amp; Haptics (${nativeBridge.hasHapticsHardware() ? 'Hardware Ready ✓' : 'Web / Device Fallback'})</b>
                    <button type="button" id="btn-test-vib" class="btn btn-sm btn-emerald" style="min-height:28px;">📳 Test Haptic</button>
                  </div>
                  <div class="grid-2" style="align-items:center;">
                    <label class="row" style="font-size:12px;"><input type="checkbox" id="g-vib" ${s.hapticsEnabled ? 'checked' : ''} /> Enable Combat Vibration</label>
                    <div class="field" style="margin-bottom:0;">
                      <label>Haptic Intensity</label>
                      <select class="select" id="g-vib-int">
                        <option value="low" ${(s.hapticsIntensity || 'medium') === 'low' ? 'selected' : ''}>Low (Subtle Feedback)</option>
                        <option value="medium" ${(s.hapticsIntensity || 'medium') === 'medium' ? 'selected' : ''}>Medium (Tactical Standard)</option>
                        <option value="strong" ${(s.hapticsIntensity || 'medium') === 'strong' ? 'selected' : ''}>Strong (Heavy Recoil &amp; Blasts)</option>
                      </select>
                    </div>
                  </div>
                  <div style="font-size:10px;color:#94a3b8;margin-top:6px;">Distinct waveforms for weapon fire, incoming hits, nearby explosions, heavy damage &amp; elimination. Rate-limited to prevent continuous buzzing.</div>
                </div>
                <div class="row wrap" style="font-size:12px;gap:10px;">
                  <label class="row"><input type="checkbox" id="g-autopick" ${s.autoPickup !== false ? 'checked' : ''} /> Auto-Pickup Supply Caches</label>
                  <label class="row"><input type="checkbox" id="g-autorel" ${s.autoReload !== false ? 'checked' : ''} /> Auto-Reload Empty Mag</label>
                  <label class="row"><input type="checkbox" id="g-invy" ${s.invertY ? 'checked' : ''} /> Invert Y-Axis Aim</label>
                  <label class="row"><input type="checkbox" id="g-gyro" ${s.gyroEnabled ? 'checked' : ''} /> Gyroscope Aim</label>
                  <label class="row"><input type="checkbox" id="g-dynres" ${s.dynamicResolution ? 'checked' : ''} /> Dynamic Res</label>
                  <label class="row"><input type="checkbox" id="g-rot" ${s.autoRotation ? 'checked' : ''} /> Auto-Rotation</label>
                  <label class="row"><input type="checkbox" id="g-lh" ${s.leftHanded ? 'checked' : ''} /> Left-Handed</label>
                  <label class="row"><input type="checkbox" id="g-batt" ${s.batterySaver ? 'checked' : ''} /> Battery Saver</label>
                </div>

                <!-- Strictly On-Demand Android Runtime Permissions Status -->
                <div class="card" style="background:rgba(6,11,24,0.82);margin-top:10px;">
                  <div class="card-title" style="font-size:12px;">🔐 On-Demand Android Permissions (Never Requested at Startup)</div>
                  <div style="font-size:11px;color:#cbd5e1;line-height:1.7;margin-bottom:8px;">
                    📷 <b>Camera (AR Mode Only):</b> ${nativeBridge.hasCameraPermission() ? '<span style="color:#34d399;">Granted ✓</span>' : '<span style="color:#fbbf24;">Not Granted (Asked when entering AR)</span>'}<br/>
                    🎤 <b>Microphone (Voice Chat Only):</b> ${nativeBridge.hasMicrophonePermission() ? '<span style="color:#34d399;">Granted ✓</span>' : '<span style="color:#94a3b8;">Not Granted (Asked when enabling Voice)</span>'}<br/>
                    📍 <b>Coarse Location (Optional Location-AR):</b> ${nativeBridge.hasLocationPermission() ? '<span style="color:#34d399;">Granted ✓</span>' : '<span style="color:#94a3b8;">Optional / Disabled</span>'}
                  </div>
                  <div class="row wrap" style="gap:6px;">
                    <button type="button" id="btn-perm-cam" class="btn btn-sm btn-ghost">📷 Request Camera</button>
                    <button type="button" id="btn-perm-mic" class="btn btn-sm btn-ghost">🎤 Request Mic</button>
                    <button type="button" id="btn-perm-loc" class="btn btn-sm btn-ghost">📍 Optional Location</button>
                    <button type="button" id="btn-perm-sys" class="btn btn-sm btn-gold">⚙️ Android App Settings</button>
                  </div>
                </div>

                <div class="grid-2" style="margin-top:10px;">
                  <button class="btn btn-ghost btn-sm" data-nav="compatibility">📱 AR Calibration</button>
                  <button id="btn-net-diag" class="btn btn-primary btn-sm">📡 Network Test</button>
                </div>
                ${
                  diagResult
                    ? `<div class="card" style="margin-top:10px;background:rgba(6,11,24,0.85);font-size:11px;">
                        <b>Live Network Diagnostics:</b><br/>
                        Cloud Server: <b style="color:${diagResult.cloudReachable ? '#10b981' : '#ff2e63'};">${diagResult.cloudReachable ? 'REACHABLE ✓' : 'OFFLINE / UNREACHABLE'}</b> &bull; RTT: <b>${diagResult.latencyMs} ms</b><br/>
                        Local Wi-Fi IP: <b>${esc(diagResult.localIp)}</b> &bull; Device Online: <b>${diagResult.online ? 'Yes' : 'No'}</b>
                      </div>`
                    : ''
                }
              </div>
            `
              : cat === 'alerts'
              ? `
              <div class="card">
                <div class="card-title">🔔 Notification Alerts</div>
                <div style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
                  <label class="row"><input type="checkbox" id="al-inv" ${p.alert_settings.matchInvites ? 'checked' : ''} /> Match Invitations</label>
                  <label class="row"><input type="checkbox" id="al-fr" ${p.alert_settings.friendRequests ? 'checked' : ''} /> Friend Requests</label>
                  <label class="row"><input type="checkbox" id="al-day" ${p.alert_settings.dailyRewards ? 'checked' : ''} /> Daily Rewards</label>
                  <label class="row"><input type="checkbox" id="al-mis" ${p.alert_settings.missionReminders ? 'checked' : ''} /> Mission Reminders</label>
                  <label class="row"><input type="checkbox" id="al-sq" ${p.alert_settings.squadAlerts ? 'checked' : ''} /> Squad Notifications</label>
                  <label class="row"><input type="checkbox" id="al-ev" ${p.alert_settings.events ? 'checked' : ''} /> Special Events</label>
                </div>
              </div>
            `
              : `
              <div class="card">
                <div class="card-title">🔒 Privacy, Session &amp; Data Controls</div>
                <div class="field">
                  <label>Profile Visibility</label>
                  <select class="select" id="pr-vis">
                    <option value="public" ${p.privacy_settings.profileVisibility === 'public' ? 'selected' : ''}>Public</option>
                    <option value="friends" ${p.privacy_settings.profileVisibility === 'friends' ? 'selected' : ''}>Friends Only</option>
                    <option value="private" ${p.privacy_settings.profileVisibility === 'private' ? 'selected' : ''}>Private</option>
                  </select>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;margin-bottom:12px;">
                  <label class="row"><input type="checkbox" id="pr-rem" ${s.rememberMe !== false ? 'checked' : ''} /> Remember Me / Keep Login Session Saved</label>
                  <label class="row"><input type="checkbox" id="pr-onl" ${p.privacy_settings.showOnline ? 'checked' : ''} /> Show Online Status</label>
                  <label class="row"><input type="checkbox" id="pr-fr" ${p.privacy_settings.allowFriendRequests ? 'checked' : ''} /> Allow Friend Requests</label>
                  <label class="row"><input type="checkbox" id="pr-mh" ${p.privacy_settings.showMatchHistory ? 'checked' : ''} /> Show Match History</label>
                </div>
                <button id="btn-clr-cache" class="btn btn-ghost btn-sm btn-block">🧹 Clear Local Cache</button>
              </div>
            `
          }

          <div class="card" style="text-align:center;background:rgba(8,12,20,0.92);border-color:rgba(212,166,74,0.38);">
            <div style="font-size:11px;font-weight:900;color:#38bdf8;letter-spacing:1.6px;">MOBEEN STRIKE AR • v8.1.3</div>
            <div class="aaa-credit-gold" style="font-size:12px;margin-top:4px;letter-spacing:1.8px;">CREATED BY SARDAR MOBEEN</div>
            <div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;letter-spacing:1.6px;">MOBEEN DIGITAL SOLUTIONS</div>
          </div>
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('lobby')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-sc]').forEach((b) => b.addEventListener('click', () => { cat = b.getAttribute('data-sc') as typeof cat; draw(); }));

    // Interactive Drag-to-Customize Mobile Control Nodes
    const stageEl = root.querySelector('#hud-customizer-stage') as HTMLElement | null;
    if (stageEl) {
      let dragTarget: { el: HTMLElement; kind: string; startX: number; startY: number; origX: number; origY: number } | null = null;
      stageEl.querySelectorAll<HTMLElement>('[data-drag-ctrl]').forEach((node) => {
        node.addEventListener('pointerdown', (ev) => {
          ev.preventDefault();
          node.setPointerCapture?.(ev.pointerId);
          const cur = backend.getSettings();
          const kind = node.getAttribute('data-drag-ctrl') || '';
          const origX = kind === 'fire' ? (cur.fireButtonOffsetX || 0) : kind === 'aim' ? (cur.aimButtonOffsetX || 0) : (cur.joystickOffsetX || 0);
          const origY = kind === 'fire' ? (cur.fireButtonOffsetY || 0) : kind === 'aim' ? (cur.adsButtonOffsetY || 0) : kind === 'rel' ? (cur.reloadButtonOffsetY || 0) : (cur.joystickOffsetY || 0);
          dragTarget = { el: node, kind, startX: ev.clientX, startY: ev.clientY, origX, origY };
        });
        node.addEventListener('pointermove', (ev) => {
          if (!dragTarget || dragTarget.el !== node) return;
          const dx = Math.round(ev.clientX - dragTarget.startX);
          const dy = Math.round(ev.clientY - dragTarget.startY);
          const nx = Math.max(-80, Math.min(40, dragTarget.origX + dx));
          const ny = Math.max(-80, Math.min(24, dragTarget.origY + dy));
          if (dragTarget.kind === 'fire') {
            node.style.right = `${Math.max(14, Math.min(150, 20 - nx * 0.6))}px`;
            node.style.bottom = `${Math.max(12, Math.min(135, 18 - ny * 0.6))}px`;
            backend.updateSettings({ fireButtonOffsetX: nx, fireButtonOffsetY: ny });
          } else if (dragTarget.kind === 'aim') {
            node.style.right = `${Math.max(16, Math.min(170, 96 - nx * 0.6))}px`;
            node.style.bottom = `${Math.max(12, Math.min(145, 58 - ny * 0.6))}px`;
            backend.updateSettings({ aimButtonOffsetX: nx, adsButtonOffsetY: ny });
          } else if (dragTarget.kind === 'rel') {
            node.style.bottom = `${Math.max(10, Math.min(150, 22 - ny * 0.6))}px`;
            backend.updateSettings({ reloadButtonOffsetY: ny });
          } else if (dragTarget.kind === 'joy') {
            node.style.left = `${Math.max(10, Math.min(130, 22 + nx * 0.6))}px`;
            node.style.bottom = `${Math.max(10, Math.min(130, 20 - ny * 0.6))}px`;
            backend.updateSettings({ joystickOffsetX: nx, joystickOffsetY: ny });
          }
        });
        const endDrag = () => {
          if (!dragTarget || dragTarget.el !== node) return;
          dragTarget = null;
          showToast('Button position updated! Tap Save HUD Layout to confirm.');
        };
        node.addEventListener('pointerup', endDrag);
        node.addEventListener('pointercancel', endDrag);
      });
    }

    // Account listeners
    root.querySelector('#form-link-email')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await backend.linkGuestWithEmail((root.querySelector('#le-email') as HTMLInputElement).value, (root.querySelector('#le-pass') as HTMLInputElement).value);
      showToast(r.ok ? r.message || 'Account linked!' : r.error || 'Error');
    });
    root.querySelector('#btn-set-google')?.addEventListener('click', async () => { const r = await backend.signInWithGoogle(); showToast(r.ok ? 'Opening Google...' : r.error || ''); });
    root.querySelector('#form-chpass')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await backend.updatePassword((root.querySelector('#np-pass') as HTMLInputElement).value);
      showToast(r.ok ? 'Password updated!' : r.error || 'Error');
    });
    root.querySelector('#form-chemail')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await backend.updateEmail((root.querySelector('#ne-email') as HTMLInputElement).value);
      showToast(r.ok ? r.message || 'Verification sent!' : r.error || 'Error');
    });
    root.querySelector('#btn-revoke-all')?.addEventListener('click', async () => {
      if (!window.confirm('Sign out of all active devices and revoke all cloud sessions?')) return;
      const r = await backend.revokeAllSessions();
      showToast(r.ok ? 'All sessions revoked.' : r.error || 'Error');
      actions.navigate('auth');
    });
    root.querySelector('#btn-s-logout')?.addEventListener('click', async () => { await backend.signOut(); showToast('Logged out.'); actions.navigate('auth'); });
    root.querySelector('#btn-s-delete')?.addEventListener('click', async () => {
      if (!window.confirm('Delete your Mobeen Strike AR profile & game data permanently?')) return;
      const r = await backend.deleteAccount();
      showToast(r.ok ? 'Profile deleted.' : r.error || 'Error');
      if (r.ok) actions.navigate('auth');
    });

    // On-Demand Android Permission controls
    root.querySelector('#btn-perm-cam')?.addEventListener('click', () => {
      nativeBridge.requestCameraPermission();
      showToast('Requested Camera permission for AR Mode.');
    });
    root.querySelector('#btn-perm-mic')?.addEventListener('click', () => {
      nativeBridge.requestMicrophonePermission();
      showToast('Requested Microphone permission for WebRTC Voice Chat.');
    });
    root.querySelector('#btn-perm-loc')?.addEventListener('click', () => {
      nativeBridge.requestLocationPermission();
      showToast('Requested optional Location permission for Location-AR.');
    });
    root.querySelector('#btn-perm-sys')?.addEventListener('click', () => {
      nativeBridge.openAppSettings();
      showToast('Opening Android App Settings...');
    });

    // Saved HUD Layout & Training Range Quick-Launch
    root.querySelector('#btn-test-range')?.addEventListener('click', () => {
      actions.launchMatch({ mode: 'training_ground', title: 'TRAINING RANGE — HUD & SENSITIVITY TEST', mapId: 'tdm_compound', practiceBots: true, forceNonAr: true });
    });
    root.querySelector('#btn-save-hud')?.addEventListener('click', () => {
      const preset = (root.querySelector('#g-ctrl-preset') as HTMLSelectElement)?.value as ControlFingerPreset;
      const label = preset === 'four_finger' ? 'Custom 4-Finger Claw' : preset === 'three_finger' ? 'Custom 3-Finger Tactical' : 'Custom 2-Finger Layout';
      backend.updateSettings({
        controlPreset: preset,
        savedHudPresetName: label,
        fireButtonOffsetX: Number((root.querySelector('#g-fire-x') as HTMLInputElement)?.value || 0),
        fireButtonOffsetY: Number((root.querySelector('#g-fire-y') as HTMLInputElement)?.value || 0),
        fireButtonOpacity: Number((root.querySelector('#g-fire-op') as HTMLInputElement)?.value || 0.94),
        aimButtonOffsetX: Number((root.querySelector('#g-aim-x') as HTMLInputElement)?.value || 0),
        adsButtonOffsetY: Number((root.querySelector('#g-ads-y') as HTMLInputElement)?.value || 0),
        aimButtonOpacity: Number((root.querySelector('#g-aim-op') as HTMLInputElement)?.value || 0.94),
        crosshairSize: Number((root.querySelector('#g-xhsz') as HTMLInputElement)?.value || 1.15),
        buttonSize: Number((root.querySelector('#g-btnsz') as HTMLInputElement)?.value || 1),
      });
      showToast(`Saved HUD Layout: ${label}`);
      draw();
    });
    root.querySelector('#btn-reset-hud')?.addEventListener('click', () => {
      backend.updateSettings({
        controlPreset: 'two_finger',
        savedHudPresetName: 'Default Tactical',
        fireButtonOffsetX: 0,
        fireButtonOffsetY: 0,
        fireButtonOpacity: 0.94,
        aimButtonOffsetX: 0,
        adsButtonOffsetY: 0,
        aimButtonOpacity: 0.94,
        joystickOffsetX: 0,
        joystickOffsetY: 0,
        reloadButtonOffsetY: 0,
        crosshairSize: 1.15,
        buttonSize: 1.0,
      });
      showToast('HUD Layout reset to default.');
      draw();
    });

    // Game listeners
    root.querySelector('#btn-test-vib')?.addEventListener('click', () => {
      const cur = backend.getSettings();
      if (!cur.hapticsEnabled) {
        showToast('Enable Combat Vibration first to test haptics.');
        return;
      }
      nativeBridge.triggerHaptic('explosion', true, cur.hapticsIntensity || 'medium');
      showToast(`Tested ${String(cur.hapticsIntensity || 'medium').toUpperCase()} haptic pulse!`);
    });
    root.querySelector('#btn-mute-all')?.addEventListener('click', () => {
      const cur = backend.getSettings();
      const nextVol = cur.masterVolume === 0 ? 0.85 : 0;
      const next = backend.updateSettings({ masterVolume: nextVol });
      soundEngine.configure(next.masterVolume, next.sfxVolume, next.musicVolume, next.voiceVolume);
      showToast(nextVol === 0 ? 'All Audio Muted' : 'Audio Unmuted');
      draw();
    });
    root.querySelectorAll('#g-cam-mode,#g-gfx,#g-fps,#g-tex,#g-shd,#g-fx,#g-cam,#g-orient,#g-ctrl-preset,#g-hudl,#g-xh,#g-xhsz,#g-cb,#g-vc,#g-lang,#g-extra-1,#g-extra-2,#g-res,#g-btnsz,#g-fire-x,#g-fire-y,#g-fire-op,#g-aim-x,#g-ads-y,#g-aim-op,#g-csens,#g-asens,#g-adssens,#g-fov,#g-hud,#g-vol,#g-sfx,#g-wvol,#g-amb,#g-mus,#g-vvol,#g-autopick,#g-autorel,#g-invy,#g-gyro,#g-dynres,#g-vib,#g-vib-int,#g-rot,#g-lh,#g-batt').forEach((el) =>
      el.addEventListener('change', () => {
        const rawFps = (root.querySelector('#g-fps') as HTMLSelectElement).value;
        const parsedFps: FpsLimit = rawFps === 'auto' ? 'auto' : (Number(rawFps) as FpsLimit);
        const next = backend.updateSettings({
          cameraMode: (root.querySelector('#g-cam-mode') as HTMLSelectElement).value as CameraMode,
          graphics: (root.querySelector('#g-gfx') as HTMLSelectElement).value as GraphicsPreset,
          fpsLimit: parsedFps,
          textureQuality: (root.querySelector('#g-tex') as HTMLSelectElement).value as 'low' | 'medium' | 'high',
          shadowQuality: (root.querySelector('#g-shd') as HTMLSelectElement).value as 'off' | 'low' | 'high',
          effectsQuality: (root.querySelector('#g-fx') as HTMLSelectElement).value as 'low' | 'medium' | 'high',
          cameraQuality: (root.querySelector('#g-cam') as HTMLSelectElement).value as CameraQuality,
          orientationMode: (root.querySelector('#g-orient') as HTMLSelectElement).value as OrientationMode,
          controlPreset: (root.querySelector('#g-ctrl-preset') as HTMLSelectElement).value as ControlFingerPreset,
          hudLayout: (root.querySelector('#g-hudl') as HTMLSelectElement).value as HudLayoutPreset,
          crosshairStyle: (root.querySelector('#g-xh') as HTMLSelectElement).value as CrosshairStyle,
          crosshairSize: Number((root.querySelector('#g-xhsz') as HTMLInputElement)?.value ?? 1.15),
          colorblindMode: (root.querySelector('#g-cb') as HTMLSelectElement).value as ColorblindMode,
          voiceChatMode: (root.querySelector('#g-vc') as HTMLSelectElement).value as 'muted' | 'ptt' | 'open',
          language: (root.querySelector('#g-lang') as HTMLSelectElement).value as LanguageCode,
          extraAction1: ((root.querySelector('#g-extra-1') as HTMLSelectElement)?.value || 'drone') as GameSettings['extraAction1'],
          extraAction2: ((root.querySelector('#g-extra-2') as HTMLSelectElement)?.value || 'flashlight') as GameSettings['extraAction2'],
          resolutionScale: Number((root.querySelector('#g-res') as HTMLInputElement).value),
          buttonSize: Number((root.querySelector('#g-btnsz') as HTMLInputElement).value),
          fireButtonOffsetX: Number((root.querySelector('#g-fire-x') as HTMLInputElement)?.value ?? 0),
          fireButtonOffsetY: Number((root.querySelector('#g-fire-y') as HTMLInputElement).value),
          fireButtonOpacity: Number((root.querySelector('#g-fire-op') as HTMLInputElement)?.value ?? 0.94),
          aimButtonOffsetX: Number((root.querySelector('#g-aim-x') as HTMLInputElement)?.value ?? 0),
          adsButtonOffsetY: Number((root.querySelector('#g-ads-y') as HTMLInputElement).value),
          aimButtonOpacity: Number((root.querySelector('#g-aim-op') as HTMLInputElement)?.value ?? 0.94),
          cameraSensitivity: Number((root.querySelector('#g-csens') as HTMLInputElement).value),
          aimSensitivity: Number((root.querySelector('#g-asens') as HTMLInputElement).value),
          adsSensitivity: Number((root.querySelector('#g-adssens') as HTMLInputElement).value),
          fovDeg: Number((root.querySelector('#g-fov') as HTMLInputElement)?.value ?? 68),
          hudOpacity: Number((root.querySelector('#g-hud') as HTMLInputElement).value),
          masterVolume: Number((root.querySelector('#g-vol') as HTMLInputElement).value),
          sfxVolume: Number((root.querySelector('#g-sfx') as HTMLInputElement).value),
          weaponVolume: Number((root.querySelector('#g-wvol') as HTMLInputElement)?.value ?? 0.92),
          ambientVolume: Number((root.querySelector('#g-amb') as HTMLInputElement)?.value ?? 0.65),
          musicVolume: Number((root.querySelector('#g-mus') as HTMLInputElement).value),
          voiceVolume: Number((root.querySelector('#g-vvol') as HTMLInputElement).value),
          autoPickup: (root.querySelector('#g-autopick') as HTMLInputElement).checked,
          autoReload: (root.querySelector('#g-autorel') as HTMLInputElement)?.checked ?? true,
          invertY: (root.querySelector('#g-invy') as HTMLInputElement)?.checked ?? false,
          gyroEnabled: (root.querySelector('#g-gyro') as HTMLInputElement).checked,
          dynamicResolution: (root.querySelector('#g-dynres') as HTMLInputElement).checked,
          hapticsEnabled: (root.querySelector('#g-vib') as HTMLInputElement).checked,
          hapticsIntensity: ((root.querySelector('#g-vib-int') as HTMLSelectElement)?.value || 'medium') as 'low' | 'medium' | 'strong',
          autoRotation: (root.querySelector('#g-rot') as HTMLInputElement).checked,
          leftHanded: (root.querySelector('#g-lh') as HTMLInputElement).checked,
          batterySaver: (root.querySelector('#g-batt') as HTMLInputElement).checked,
        });
        assetManager.setTextureQuality(next.textureQuality);
        soundEngine.configure(next.masterVolume, next.sfxVolume, next.musicVolume, next.voiceVolume);
        nativeBridge.setCameraQuality(next.cameraQuality);
        nativeBridge.setOrientationMode(next.orientationMode);
        showToast('Game settings saved!');
        draw();
      })
    );

    root.querySelector('#btn-net-diag')?.addEventListener('click', async () => {
      showToast('Testing cloud & LAN connectivity...');
      diagResult = await backend.runNetworkDiagnostics();
      draw();
    });

    // Alerts listeners
    root.querySelectorAll('#al-inv,#al-fr,#al-day,#al-mis,#al-sq,#al-ev').forEach((el) =>
      el.addEventListener('change', async () => {
        await backend.updateProfile({
          alert_settings: {
            matchInvites: (root.querySelector('#al-inv') as HTMLInputElement).checked,
            friendRequests: (root.querySelector('#al-fr') as HTMLInputElement).checked,
            dailyRewards: (root.querySelector('#al-day') as HTMLInputElement).checked,
            missionReminders: (root.querySelector('#al-mis') as HTMLInputElement).checked,
            squadAlerts: (root.querySelector('#al-sq') as HTMLInputElement).checked,
            events: (root.querySelector('#al-ev') as HTMLInputElement).checked,
          },
        });
        showToast('Alert preferences saved!');
      })
    );

    // Safety & Privacy listeners
    root.querySelector('#saf-parent')?.addEventListener('change', async (e) => {
      await backend.updateProfile({ privacy_settings: { ...p.privacy_settings, safePlayParentalLock: (e.target as HTMLInputElement).checked } });
      showToast('Safety control updated!');
    });
    root.querySelector('#pr-rem')?.addEventListener('change', (e) => {
      const rem = (e.target as HTMLInputElement).checked;
      backend.setRememberMe(rem);
      showToast(rem ? 'Login sessions will be saved across restarts.' : 'Session-only mode enabled.');
    });
    root.querySelectorAll('#pr-vis,#pr-onl,#pr-fr,#pr-mh').forEach((el) =>
      el.addEventListener('change', async () => {
        await backend.updateProfile({
          privacy_settings: {
            ...p.privacy_settings,
            profileVisibility: (root.querySelector('#pr-vis') as HTMLSelectElement).value as 'public' | 'friends' | 'private',
            showOnline: (root.querySelector('#pr-onl') as HTMLInputElement).checked,
            allowFriendRequests: (root.querySelector('#pr-fr') as HTMLInputElement).checked,
            showMatchHistory: (root.querySelector('#pr-mh') as HTMLInputElement).checked,
          },
        });
        showToast('Privacy settings saved!');
      })
    );
    root.querySelector('#btn-clr-cache')?.addEventListener('click', () => { backend.clearAllCache(); showToast('Cache cleared.'); draw(); });
  };
  draw();
}
