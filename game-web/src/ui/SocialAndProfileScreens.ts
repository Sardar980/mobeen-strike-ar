// Mobeen Strike AR — Multiplayer Rooms, Friends, Profile/History, Leaderboards & Settings Screens
// Created & Developed by Sardar Mobeen

import { soundEngine } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { multiplayerSync } from '../backend/MultiplayerSync';
import { AVATARS, PLAYER_BADGES, PLAYER_TITLES } from '../data/catalog';
import { nativeBridge } from '../native/NativeBridge';
import type {
  CameraQuality,
  ColorblindMode,
  CrosshairStyle,
  FpsLimit,
  GameModeId,
  GraphicsPreset,
  LanguageCode,
  PlayerProfile,
} from '../types/game';
import type { AppActions } from './AuthAndMenuScreens';
import {
  bindCommonNav,
  esc,
  getAvatarEmoji,
  renderBottomNav,
  renderBrandFooter,
  renderTopBar,
  showToast,
} from './helpers';

// ============================================================================
// 1. MULTIPLAYER LOBBY & ROOM CREATION / JOIN (Online Supabase Realtime + LAN Wi-Fi + Bots)
// ============================================================================
export function renderMultiplayerScreen(root: HTMLElement, actions: AppActions): void {
  let lanRooms: Array<{ serviceName: string; ip: string; port: number }> = [];
  let countdown: number | null = null;
  const unsubLan = nativeBridge.onLanRooms((rooms) => {
    lanRooms = rooms;
    draw();
  });

  const draw = () => {
    const room = multiplayerSync.getRoom();
    const prof = backend.getProfile();
    const chat = multiplayerSync.getChat();
    const friends = backend.getState().friends.filter((f) => f.status === 'accepted');

    if (room) {
      const me = room.participants.find((p) => p.user_id === prof?.id);
      const isHost = room.host_id === prof?.id || room.transport === 'local_bots';

      root.innerHTML = `
        <div class="screen">
          ${renderTopBar(`Room ${room.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:17px;color:#00f0ff;">${esc(room.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">Mode: <b>${esc(room.game_mode.toUpperCase())}</b> • ${esc(room.transport.replace(/_/g, ' '))}</div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${esc(room.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping: ${multiplayerSync.getPingMs()}ms • ${esc(multiplayerSync.getConnectionState())}</div>
                </div>
              </div>
              ${
                room.lan_ip
                  ? `<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi / Hotspot Host IP: <b>${esc(room.lan_ip)}:${room.lan_port}</b></div>`
                  : ''
              }
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-ready" class="btn btn-sm ${me?.is_ready ? 'btn-emerald' : 'btn-gold'}">${me?.is_ready ? '✓ READY' : 'Mark Ready'}</button>
                <button class="btn btn-sm btn-ghost" data-team="alpha">Team Alpha</button>
                <button class="btn btn-sm btn-ghost" data-team="omega">Team Omega</button>
                ${room.allow_spectators ? `<button class="btn btn-sm btn-ghost" data-team="spectator">👁️ Spectate</button>` : ''}
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
            </div>

            <div class="card">
              <div class="card-title">Squad Roster (${room.participants.length} / ${room.max_players})</div>
              ${room.participants
                .map(
                  (p) => `
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <span class="status-dot ${p.is_connected ? 'dot-online' : 'dot-offline'}"></span>
                      <b style="margin-left:6px;">${esc(p.username)}</b>
                      <span style="font-size:11px;color:#94a3b8;">(${esc(p.player_code)})</span>
                    </div>
                    <div class="row">
                      <span class="pill ${p.team === 'alpha' ? 'pill-emerald' : p.team === 'omega' ? 'pill-magenta' : 'pill-gold'}">${esc(p.team.toUpperCase())}</span>
                      <span class="pill">${p.is_ready ? 'READY' : 'WAIT'}</span>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>

            ${
              friends.length > 0
                ? `
              <div class="card">
                <div class="card-title">Invite Friends to Room</div>
                <div class="row wrap">
                  ${friends
                    .map(
                      (f) => `<button class="btn btn-sm btn-ghost" data-invite-f="${f.user_id}">➕ Invite ${esc(f.username)}</button>`
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }

            <div class="card">
              <div class="card-title">💬 Safe Text-Only Lobby Chat</div>
              <div class="chat-box" id="lobby-chat-box">
                ${chat.map((m) => `<div style="margin-bottom:4px;"><b style="color:#00f0ff;">${esc(m.sender_name)}:</b> ${esc(m.body)}</div>`).join('')}
              </div>
              <form id="form-chat" class="row">
                <input class="input" id="chat-input" maxlength="180" placeholder="Type safe message..." style="flex:1;min-height:38px;" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${
              countdown !== null
                ? `<div class="hero-card" style="text-align:center;font-size:24px;font-weight:900;color:#facc15;">LAUNCHING IN ${countdown}...</div>`
                : isHost
                ? `<button id="btn-launch-room" class="btn btn-primary btn-block">⚡ Start AR Multiplayer Match</button>`
                : `<div class="card" style="text-align:center;color:#94a3b8;">Waiting for host to launch match...</div>`
            }
            ${renderBrandFooter()}
          </div>
          ${renderBottomNav('multiplayer')}
        </div>
      `;

      bindCommonNav(root, (s) => {
        unsubLan();
        actions.navigate(s);
      });

      root.querySelector('#btn-ready')?.addEventListener('click', () => {
        multiplayerSync.toggleReady();
        draw();
      });

      root.querySelectorAll<HTMLElement>('[data-team]').forEach((b) => {
        b.addEventListener('click', () => {
          multiplayerSync.switchTeam(b.getAttribute('data-team') as 'alpha' | 'omega' | 'spectator');
          draw();
        });
      });

      root.querySelectorAll<HTMLElement>('[data-invite-f]').forEach((b) => {
        b.addEventListener('click', async () => {
          const res = await backend.sendRoomInvite(room.id, b.getAttribute('data-invite-f') || '');
          showToast(res.ok ? 'Match invite sent!' : res.error || 'Invite failed');
        });
      });

      root.querySelector('#form-chat')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = root.querySelector('#chat-input') as HTMLInputElement;
        if (inp.value.trim()) {
          multiplayerSync.sendChatMessage(inp.value);
          inp.value = '';
          draw();
        }
      });

      root.querySelector('#btn-leave-room')?.addEventListener('click', async () => {
        await multiplayerSync.leaveRoom();
        draw();
      });

      root.querySelector('#btn-launch-room')?.addEventListener('click', () => {
        countdown = 3;
        draw();
        const timer = window.setInterval(() => {
          if (countdown === null) return clearInterval(timer);
          countdown -= 1;
          if (countdown <= 0) {
            clearInterval(timer);
            countdown = null;
            unsubLan();
            actions.launchMatch({
              mode: room.game_mode,
              title: `${room.room_name} (${room.room_code})`,
              room,
              spectator: me?.team === 'spectator',
              customRules: room.custom_rules,
            });
          } else {
            draw();
          }
        }, 800);
      });
      return;
    }

    // Room browser / Create / Join view
    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Multiplayer Arena')}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="card-title">➕ Create Multiplayer Room</div>
            <form id="form-create-room">
              <div class="field"><label>Room Name</label><input class="input" id="rm-name" value="${esc(prof?.username || 'Striker')}'s AR Arena" /></div>
              <div class="grid-2">
                <div class="field">
                  <label>Game Mode</label>
                  <select class="select" id="rm-mode">
                    <option value="tdm">Team Deathmatch</option>
                    <option value="ffa">Free For All</option>
                    <option value="private_friends">Private Friends Battle</option>
                    <option value="2v2">2v2 Arena</option>
                    <option value="3v3">3v3 Arena</option>
                    <option value="4v4">4v4 Arena</option>
                  </select>
                </div>
                <div class="field">
                  <label>Connection Type</label>
                  <select class="select" id="rm-transport">
                    <option value="local_bots">Instant AR Skirmish (Bots)</option>
                    <option value="supabase_realtime" ${backend.isCloudConnected ? '' : ''}>Online Cloud (Supabase Realtime)</option>
                    <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                  </select>
                </div>
              </div>
              <div class="grid-2">
                <div class="field"><label>Score Limit</label><input class="input" type="number" id="rm-score" value="15" min="5" max="50" /></div>
                <div class="field"><label>Time Limit (sec)</label><input class="input" type="number" id="rm-time" value="180" min="60" max="600" /></div>
              </div>
              <div class="field"><label>Optional Room Password</label><input class="input" type="password" id="rm-pass" placeholder="Leave blank for open code" /></div>
              <div class="row wrap" style="margin-bottom:10px;font-size:12px;">
                <label class="row"><input type="checkbox" id="rm-abilities" checked /> Abilities On</label>
                <label class="row"><input type="checkbox" id="rm-spectators" checked /> Allow Spectators</label>
                <label class="row"><input type="checkbox" id="rm-private" checked /> Private Room</label>
              </div>
              <button type="submit" class="btn btn-primary btn-block">🚀 Create Room & Get Code</button>
            </form>
          </div>

          <div class="card">
            <div class="card-title">🔑 Join Online Room by Code</div>
            <form id="form-join-code">
              <div class="grid-2">
                <div class="field"><label>Room Code</label><input class="input" id="join-code" placeholder="e.g. A7K9P2" maxlength="10" required /></div>
                <div class="field"><label>Password (if set)</label><input class="input" type="password" id="join-pass" placeholder="Optional" /></div>
              </div>
              <div class="row-between">
                <label class="row" style="font-size:12px;"><input type="checkbox" id="join-spec" /> Join as Spectator</label>
                <button type="submit" class="btn btn-emerald btn-sm">Join Room</button>
              </div>
            </form>
          </div>

          <div class="card">
            <div class="card-title">
              <span>📶 Local Wi-Fi / Hotspot LAN</span>
              <button id="btn-scan-lan" class="btn btn-sm btn-ghost">🔍 Scan Wi-Fi</button>
            </div>
            <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;">
              Your Local IP: <b>${esc(nativeBridge.getLocalIp())}</b>. Connect two phones to the same Wi-Fi or hotspot to battle offline!
            </div>
            ${
              lanRooms.length > 0
                ? lanRooms
                    .map(
                      (lr) => `
                  <div class="row-between" style="padding:6px 0;">
                    <span>📡 ${esc(lr.serviceName)} (${esc(lr.ip)}:${lr.port})</span>
                    <button class="btn btn-sm btn-emerald" data-join-lan="${lr.ip}:${lr.port}:${lr.serviceName}">Join</button>
                  </div>
                `
                    )
                    .join('')
                : ''
            }
            <form id="form-join-lan" class="row" style="margin-top:8px;">
              <input class="input" id="lan-ip" placeholder="Host IP (192.168.x.x)" style="flex:2;min-height:38px;" />
              <input class="input" id="lan-port" type="number" placeholder="Port" style="flex:1;min-height:38px;" />
              <button type="submit" class="btn btn-gold btn-sm">Connect</button>
            </form>
          </div>

          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('multiplayer')}
      </div>
    `;

    bindCommonNav(root, (s) => {
      unsubLan();
      actions.navigate(s);
    });

    root.querySelector('#form-create-room')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const mode = (root.querySelector('#rm-mode') as HTMLSelectElement).value as GameModeId;
      const transport = (root.querySelector('#rm-transport') as HTMLSelectElement).value as
        | 'supabase_realtime'
        | 'lan_wifi'
        | 'local_bots';
      const maxPlayers = mode === '4v4' ? 8 : mode === '3v3' ? 6 : mode === '2v2' ? 4 : 6;
      const res = await multiplayerSync.createRoom({
        roomName: (root.querySelector('#rm-name') as HTMLInputElement).value,
        gameMode: mode,
        isPrivate: (root.querySelector('#rm-private') as HTMLInputElement).checked,
        password: (root.querySelector('#rm-pass') as HTMLInputElement).value,
        maxPlayers,
        allowSpectators: (root.querySelector('#rm-spectators') as HTMLInputElement).checked,
        transport,
        customRules: {
          scoreLimit: Number((root.querySelector('#rm-score') as HTMLInputElement).value) || 15,
          timeLimitSec: Number((root.querySelector('#rm-time') as HTMLInputElement).value) || 180,
          friendlyFire: false,
          abilitiesEnabled: (root.querySelector('#rm-abilities') as HTMLInputElement).checked,
        },
      });
      if (!res.ok) showToast(res.error || 'Could not create room');
      else showToast(`Room ${res.room?.room_code} ready!`);
      draw();
    });

    root.querySelector('#form-join-code')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const code = (root.querySelector('#join-code') as HTMLInputElement).value;
      const pass = (root.querySelector('#join-pass') as HTMLInputElement).value;
      const spec = (root.querySelector('#join-spec') as HTMLInputElement).checked;
      const res = await multiplayerSync.joinRoomByCode(code, pass, spec);
      showToast(res.ok ? `Joined room ${code.toUpperCase()}!` : res.error || 'Join failed');
      draw();
    });

    root.querySelector('#btn-scan-lan')?.addEventListener('click', () => {
      nativeBridge.startLanDiscovery();
      showToast('Scanning local Wi-Fi for Mobeen Strike AR hosts...');
    });

    root.querySelectorAll<HTMLElement>('[data-join-lan]').forEach((b) => {
      b.addEventListener('click', () => {
        const [ip, port, name] = (b.getAttribute('data-join-lan') || '').split(':');
        const res = multiplayerSync.joinLanRoom(ip, Number(port), name);
        showToast(res.ok ? 'Connected to LAN host!' : res.error || 'LAN connect failed');
        draw();
      });
    });

    root.querySelector('#form-join-lan')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const ip = (root.querySelector('#lan-ip') as HTMLInputElement).value.trim();
      const port = Number((root.querySelector('#lan-port') as HTMLInputElement).value);
      if (!ip || !port) return showToast('Enter valid LAN IP and port');
      const res = multiplayerSync.joinLanRoom(ip, port, 'LAN');
      showToast(res.ok ? 'Connected to LAN host!' : res.error || 'LAN connect failed');
      draw();
    });
  };

  draw();
}

// ============================================================================
// 2. FRIENDS & SOCIAL SCREEN (Search, Requests, Online Status, Invite, Recent Players, Block/Report)
// ============================================================================
export function renderFriendsScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'friends' | 'requests' | 'search' | 'recent' = 'friends';
  let searchResults: PlayerProfile[] = [];

  backend.loadFriends().catch(() => {});

  const draw = () => {
    const state = backend.getState();
    const accepted = state.friends.filter((f) => f.status === 'accepted');
    const incoming = state.friends.filter((f) => f.status === 'pending_incoming');
    const outgoing = state.friends.filter((f) => f.status === 'pending_outgoing');

    const recentOpponents = new Map<string, { id: string; username: string; lastMode: string }>();
    for (const m of state.matches) {
      for (const op of m.opponents || []) {
        if (!recentOpponents.has(op.id)) {
          recentOpponents.set(op.id, { id: op.id, username: op.username, lastMode: m.game_mode });
        }
      }
    }

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Friends & Social Hub')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'friends' ? 'active' : ''}" data-ftab="friends">Friends (${accepted.length})</button>
            <button class="tab ${tab === 'requests' ? 'active' : ''}" data-ftab="requests">Requests (${incoming.length})</button>
            <button class="tab ${tab === 'search' ? 'active' : ''}" data-ftab="search">Find Player</button>
            <button class="tab ${tab === 'recent' ? 'active' : ''}" data-ftab="recent">Recent</button>
          </div>

          ${
            tab === 'friends'
              ? accepted.length > 0
                ? accepted
                    .map(
                      (f) => `
                  <div class="card">
                    <div class="row-between">
                      <div>
                        <span class="status-dot ${f.online_status === 'online' ? 'dot-online' : f.online_status === 'in_match' ? 'dot-match' : 'dot-offline'}"></span>
                        <b style="margin-left:6px;">${esc(f.username)}</b>
                        <span style="font-size:11px;color:#94a3b8;">• ${esc(f.player_code)} • LV ${f.level}</span>
                      </div>
                      <span class="pill">${esc(f.online_status)}</span>
                    </div>
                    <div class="row wrap" style="margin-top:8px;">
                      <button class="btn btn-sm btn-primary" data-inv-match="${f.user_id}">⚔️ Invite Match</button>
                      <button class="btn btn-sm btn-ghost" data-rem-friend="${f.friendship_id}">Remove</button>
                      <button class="btn btn-sm btn-danger" data-report-u="${f.user_id}:${esc(f.username)}">Report / Block</button>
                    </div>
                  </div>
                `
                    )
                    .join('')
                : `<div class="card empty-state">No friends added yet. Use <b>Find Player</b> to search by username or Player ID (e.g. MS-XXXXXX).</div>`
              : tab === 'requests'
              ? `
              <div class="card">
                <div class="card-title">Incoming Friend Requests (${incoming.length})</div>
                ${
                  incoming.length > 0
                    ? incoming
                        .map(
                          (r) => `
                      <div class="row-between" style="padding:6px 0;">
                        <div><b>${esc(r.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${esc(r.player_code)})</span></div>
                        <div class="row">
                          <button class="btn btn-sm btn-emerald" data-acc-req="${r.friendship_id}">Accept</button>
                          <button class="btn btn-sm btn-danger" data-rej-req="${r.friendship_id}">Reject</button>
                        </div>
                      </div>
                    `
                        )
                        .join('')
                    : `<div class="empty-state">No pending incoming requests.</div>`
                }
              </div>
              <div class="card">
                <div class="card-title">Sent Requests (${outgoing.length})</div>
                ${
                  outgoing.length > 0
                    ? outgoing.map((r) => `<div style="padding:4px 0;">⏳ ${esc(r.username)} (${esc(r.player_code)})</div>`).join('')
                    : `<div class="empty-state">No outgoing requests.</div>`
                }
              </div>
            `
              : tab === 'search'
              ? `
              <div class="card card-neon">
                <div class="card-title">Search by Username or Player ID</div>
                <form id="form-search-player" class="row">
                  <input class="input" id="search-q" placeholder="Username or MS-XXXXXX" style="flex:1;" required />
                  <button type="submit" class="btn btn-primary">Search</button>
                </form>
                ${!backend.isCloudConnected ? `<div style="font-size:11px;color:#facc15;margin-top:8px;">Connect Supabase Cloud in Settings to search online players.</div>` : ''}
              </div>
              ${searchResults
                .map(
                  (u) => `
                <div class="card row-between">
                  <div><b>${esc(u.username)}</b> <span style="font-size:11px;color:#94a3b8;">• ${esc(u.player_code)} • LV ${u.level}</span></div>
                  <button class="btn btn-sm btn-emerald" data-add-friend="${u.id}">➕ Add Friend</button>
                </div>
              `
                )
                .join('')}
            `
              : `
              <div class="card">
                <div class="card-title">Recent Opponents</div>
                ${
                  recentOpponents.size > 0
                    ? Array.from(recentOpponents.values())
                        .map(
                          (op) => `
                      <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                        <div><b>${esc(op.username)}</b> <span style="font-size:11px;color:#94a3b8;">• ${esc(op.lastMode)}</span></div>
                        <div class="row">
                          <button class="btn btn-sm btn-primary" data-rematch-op="${esc(op.username)}">🔁 Rematch</button>
                          <button class="btn btn-sm btn-danger" data-report-u="${op.id}:${esc(op.username)}">Block</button>
                        </div>
                      </div>
                    `
                        )
                        .join('')
                    : `<div class="empty-state">Complete multiplayer matches to see recent opponents here.</div>`
                }
              </div>
            `
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('friends')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);

    root.querySelectorAll<HTMLElement>('[data-ftab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-ftab') as typeof tab;
        draw();
      });
    });

    root.querySelector('#form-search-player')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = (root.querySelector('#search-q') as HTMLInputElement).value;
      searchResults = await backend.searchPlayers(q);
      if (searchResults.length === 0) showToast('No matching players found.');
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-add-friend]').forEach((b) => {
      b.addEventListener('click', async () => {
        const res = await backend.sendFriendRequest(b.getAttribute('data-add-friend') || '');
        showToast(res.ok ? 'Friend request sent!' : res.error || 'Request failed');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-acc-req]').forEach((b) => {
      b.addEventListener('click', async () => {
        await backend.respondFriendRequest(b.getAttribute('data-acc-req') || '', true);
        showToast('Friend request accepted!');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-rej-req]').forEach((b) => {
      b.addEventListener('click', async () => {
        await backend.respondFriendRequest(b.getAttribute('data-rej-req') || '', false);
        showToast('Friend request rejected.');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-rem-friend]').forEach((b) => {
      b.addEventListener('click', async () => {
        await backend.removeFriend(b.getAttribute('data-rem-friend') || '');
        showToast('Friend removed.');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-inv-match]').forEach((b) => {
      b.addEventListener('click', async () => {
        const room = multiplayerSync.getRoom();
        if (!room) {
          showToast('Create a Multiplayer Room first, then invite friends!');
          actions.navigate('multiplayer');
          return;
        }
        const res = await backend.sendRoomInvite(room.id, b.getAttribute('data-inv-match') || '');
        showToast(res.ok ? 'Friend invited to your room!' : res.error || 'Invite failed');
      });
    });

    root.querySelectorAll<HTMLElement>('[data-rematch-op]').forEach((b) => {
      b.addEventListener('click', () => {
        actions.launchMatch({ mode: 'private_friends', title: `Rematch vs ${b.getAttribute('data-rematch-op')}` });
      });
    });

    root.querySelectorAll<HTMLElement>('[data-report-u]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [uid, uname] = (b.getAttribute('data-report-u') || '').split(':');
        await backend.blockPlayer(uid);
        await backend.reportPlayer(uid, 'unsportsmanlike', `Reported & blocked ${uname}`);
        showToast(`${uname} blocked & reported.`);
        draw();
      });
    });
  };

  draw();
}

// ============================================================================
// 3. PROFILE, STATS DASHBOARD, MATCH HISTORY & GUEST UPGRADE
// ============================================================================
export function renderProfileScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'stats' | 'history' | 'customize' | 'rewards' = 'stats';

  const draw = () => {
    const prof = backend.getProfile();
    const state = backend.getState();
    if (!prof) {
      actions.navigate('auth');
      return;
    }
    const accuracy = prof.shots_fired > 0 ? ((prof.shots_hit / prof.shots_fired) * 100).toFixed(1) : '0.0';
    const kd = (prof.kills / Math.max(1, prof.deaths)).toFixed(2);

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Player Profile')}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="row-between">
              <div class="row">
                <div style="width:54px;height:54px;border-radius:14px;background:rgba(0,240,255,0.16);border:2px solid #00f0ff;display:flex;align-items:center;justify-content:center;font-size:28px;">
                  ${getAvatarEmoji(prof.avatar_id)}
                </div>
                <div>
                  <div style="font-weight:900;font-size:17px;">${esc(prof.display_name)}</div>
                  <div style="font-size:12px;color:#00f0ff;">${esc(prof.title)} • ${esc(prof.rank_tier)} (${prof.rank_points} RP)</div>
                  <div style="font-size:11px;color:#94a3b8;">Player ID: <b>${esc(prof.player_code)}</b> • @${esc(prof.username)}</div>
                </div>
              </div>
              <span class="pill pill-gold">LV ${prof.level}</span>
            </div>
          </div>

          ${
            prof.is_guest
              ? `
            <div class="card" style="border-color:#facc15;">
              <div class="card-title">🔐 Upgrade Guest Account (Keep All Progress)</div>
              <form id="form-upgrade-guest">
                <div class="grid-2">
                  <input class="input" type="email" id="ug-email" placeholder="Permanent Email" required />
                  <input class="input" type="password" id="ug-pass" placeholder="New Password" minlength="6" required />
                </div>
                <button type="submit" class="btn btn-gold btn-sm btn-block" style="margin-top:8px;">Link & Save Account Permanently</button>
              </form>
            </div>
          `
              : ''
          }

          <div class="tabs">
            <button class="tab ${tab === 'stats' ? 'active' : ''}" data-ptab="stats">Stats</button>
            <button class="tab ${tab === 'history' ? 'active' : ''}" data-ptab="history">Matches (${state.matches.length})</button>
            <button class="tab ${tab === 'customize' ? 'active' : ''}" data-ptab="customize">Edit Profile</button>
            <button class="tab ${tab === 'rewards' ? 'active' : ''}" data-ptab="rewards">Rewards</button>
          </div>

          ${
            tab === 'stats'
              ? `
              <div class="grid-3">
                <div class="stat-box"><div class="stat-val">${prof.wins}</div><div class="stat-lbl">Wins</div></div>
                <div class="stat-box"><div class="stat-val">${prof.losses}</div><div class="stat-lbl">Losses</div></div>
                <div class="stat-box"><div class="stat-val">${prof.draws}</div><div class="stat-lbl">Draws</div></div>
                <div class="stat-box"><div class="stat-val">${prof.kills}</div><div class="stat-lbl">Kills</div></div>
                <div class="stat-box"><div class="stat-val">${kd}</div><div class="stat-lbl">K/D Ratio</div></div>
                <div class="stat-box"><div class="stat-val">${accuracy}%</div><div class="stat-lbl">Accuracy</div></div>
                <div class="stat-box"><div class="stat-val">${prof.precision_hits}</div><div class="stat-lbl">Core Crits</div></div>
                <div class="stat-box"><div class="stat-val">🔥 ${prof.best_win_streak}</div><div class="stat-lbl">Best Streak</div></div>
                <div class="stat-box"><div class="stat-val">${Math.round(prof.total_play_seconds / 60)}m</div><div class="stat-lbl">Play Time</div></div>
              </div>
            `
              : tab === 'history'
              ? state.matches.length > 0
                ? state.matches
                    .map(
                      (m) => `
                  <div class="card">
                    <div class="row-between">
                      <div>
                        <b style="color:${m.outcome === 'win' ? '#10b981' : m.outcome === 'draw' ? '#facc15' : '#ff2e63'};">${m.outcome.toUpperCase()}</b>
                        • ${esc(m.game_mode.toUpperCase())}
                      </div>
                      <span class="pill ${m.server_validated ? 'pill-emerald' : ''}">${m.server_validated ? 'Verified' : 'Local'}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">
                      K/D: ${m.kills}/${m.deaths} • Acc: ${m.accuracy}% • Crits: ${m.precision_hits} • +${m.xp_earned} XP • +${m.coins_earned}🪙 • ${m.duration_seconds}s
                    </div>
                    <div class="row-between" style="font-size:10px;color:#94a3b8;">
                      <span>${new Date(m.created_at).toLocaleString()}</span>
                      <button class="btn btn-sm btn-ghost" data-replay-mode="${esc(m.game_mode)}">🔁 Repeat Match</button>
                    </div>
                  </div>
                `
                    )
                    .join('')
                : `<div class="card empty-state">No matches recorded yet. Play a Mission, Survival, or Multiplayer match!</div>`
              : tab === 'customize'
              ? `
              <div class="card">
                <form id="form-edit-profile">
                  <div class="field"><label>Display Name</label><input class="input" id="ep-name" value="${esc(prof.display_name)}" maxlength="30" required /></div>
                  <div class="field">
                    <label>Player Title</label>
                    <select class="select" id="ep-title">
                      ${PLAYER_TITLES.map((ti) => `<option value="${esc(ti)}" ${prof.title === ti ? 'selected' : ''}>${esc(ti)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label>Badge</label>
                    <select class="select" id="ep-badge">
                      ${PLAYER_BADGES.map((bg) => `<option value="${bg.id}" ${prof.badge === bg.id ? 'selected' : ''}>${bg.icon} ${esc(bg.label)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label>Avatar</label>
                    <div class="grid-3">
                      ${AVATARS.map(
                        (av) => `<button type="button" class="btn btn-sm ${prof.avatar_id === av.id ? 'btn-primary' : 'btn-ghost'}" data-pick-av="${av.id}">${av.emoji} ${esc(av.label.split(' ')[0])}</button>`
                      ).join('')}
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">Save Profile Changes</button>
                </form>
              </div>
            `
              : `
              <div class="card">
                <div class="card-title">Reward History</div>
                ${
                  state.rewards.length > 0
                    ? state.rewards
                        .map(
                          (r) => `
                      <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                        <div><b>${esc(r.title)}</b><div style="font-size:10px;color:#94a3b8;">${new Date(r.created_at).toLocaleString()}</div></div>
                        <span class="pill pill-gold">+${r.xp_delta} XP • +${r.coins_delta}🪙</span>
                      </div>
                    `
                        )
                        .join('')
                    : `<div class="empty-state">Complete matches and challenges to earn rewards.</div>`
                }
              </div>
            `
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('profile')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);

    root.querySelectorAll<HTMLElement>('[data-ptab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-ptab') as typeof tab;
        draw();
      });
    });

    root.querySelector('#form-upgrade-guest')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (root.querySelector('#ug-email') as HTMLInputElement).value;
      const pass = (root.querySelector('#ug-pass') as HTMLInputElement).value;
      const res = await backend.upgradeGuestToEmail(email, pass);
      showToast(res.ok ? res.message || 'Guest upgraded!' : res.error || 'Upgrade failed');
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-pick-av]').forEach((b) => {
      b.addEventListener('click', async () => {
        await backend.updateProfile({ avatar_id: b.getAttribute('data-pick-av') || 'cyber_striker' });
        draw();
      });
    });

    root.querySelector('#form-edit-profile')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.updateProfile({
        display_name: (root.querySelector('#ep-name') as HTMLInputElement).value.trim(),
        title: (root.querySelector('#ep-title') as HTMLSelectElement).value,
        badge: (root.querySelector('#ep-badge') as HTMLSelectElement).value,
      });
      showToast(res.ok ? 'Profile saved!' : res.error || 'Save failed');
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-replay-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        const m = (b.getAttribute('data-replay-mode') || 'drone_survival') as GameModeId;
        actions.launchMatch({ mode: m, title: `Repeat ${m.toUpperCase()}` });
      });
    });
  };

  draw();
}

// ============================================================================
// 4. LEADERBOARDS (Global, Friends, Seasonal)
// ============================================================================
export function renderLeaderboardScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'global' | 'friends' | 'seasonal' = 'global';
  let rows: Array<Record<string, unknown>> = [];

  const load = async () => {
    rows = await backend.fetchGlobalLeaderboard();
    draw();
  };

  const draw = () => {
    const friendsIds = new Set(backend.getState().friends.filter((f) => f.status === 'accepted').map((f) => f.user_id));
    const myId = backend.getProfile()?.id;
    const filtered =
      tab === 'friends' ? rows.filter((r) => r.id === myId || friendsIds.has(String(r.id))) : rows;

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Leaderboards')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'global' ? 'active' : ''}" data-ltab="global">🌍 Global</button>
            <button class="tab ${tab === 'friends' ? 'active' : ''}" data-ltab="friends">👥 Friends</button>
            <button class="tab ${tab === 'seasonal' ? 'active' : ''}" data-ltab="seasonal">🏆 Season 1</button>
          </div>

          ${
            !backend.isCloudConnected
              ? `<div class="card" style="font-size:12px;color:#facc15;">Showing local profile stats. Connect Supabase Cloud in Settings to sync live global & seasonal rankings.</div>`
              : ''
          }

          <div class="card">
            ${
              filtered.length > 0
                ? filtered
                    .map(
                      (r, i) => `
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row">
                      <span class="pill ${i === 0 ? 'pill-gold' : ''}">#${i + 1}</span>
                      <div>
                        <div style="font-weight:800;">${esc(r.display_name || r.username)} ${r.id === myId ? '(You)' : ''}</div>
                        <div style="font-size:10px;color:#94a3b8;">${esc(r.rank_tier)} • LV ${r.level} • ${r.wins}W • ${r.accuracy}% ACC</div>
                      </div>
                    </div>
                    <b style="color:#00f0ff;">${r.rank_points} RP</b>
                  </div>
                `
                    )
                    .join('')
                : `<div class="empty-state">No entries yet.</div>`
            }
          </div>
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('menu')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-ltab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-ltab') as typeof tab;
        draw();
      });
    });
  };

  draw();
  load();
}

// ============================================================================
// 5. SETTINGS, ACCESSIBILITY, PRIVACY, CLOUD CONFIG & ACCOUNT SECURITY
// ============================================================================
export function renderSettingsScreen(root: HTMLElement, actions: AppActions): void {
  const draw = () => {
    const s = backend.getSettings();
    const cloud = backend.getCloudConfig();
    const prof = backend.getProfile();

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Settings & Accessibility')}
        <div class="scroll-body">
          <div class="card card-neon">
            <div class="card-title">🎮 Performance & Graphics (Low-End Ready)</div>
            <div class="grid-2">
              <div class="field">
                <label>Graphics Quality</label>
                <select class="select" id="set-gfx">
                  <option value="low" ${s.graphics === 'low' ? 'selected' : ''}>Low (Infinix Smart 9 / Budget)</option>
                  <option value="medium" ${s.graphics === 'medium' ? 'selected' : ''}>Medium (Balanced)</option>
                  <option value="high" ${s.graphics === 'high' ? 'selected' : ''}>High (Flagship)</option>
                </select>
              </div>
              <div class="field">
                <label>FPS Target</label>
                <select class="select" id="set-fps">
                  <option value="30" ${s.fpsLimit === 30 ? 'selected' : ''}>30 FPS (Battery & Low-End)</option>
                  <option value="60" ${s.fpsLimit === 60 ? 'selected' : ''}>60 FPS (Smooth)</option>
                </select>
              </div>
              <div class="field">
                <label>Camera Quality</label>
                <select class="select" id="set-camq">
                  <option value="low" ${s.cameraQuality === 'low' ? 'selected' : ''}>Low (480p Fast)</option>
                  <option value="medium" ${s.cameraQuality === 'medium' ? 'selected' : ''}>Medium (540p)</option>
                  <option value="high" ${s.cameraQuality === 'high' ? 'selected' : ''}>High (720p HD)</option>
                </select>
              </div>
              <div class="field">
                <label>Language</label>
                <select class="select" id="set-lang">
                  <option value="en" ${s.language === 'en' ? 'selected' : ''}>English</option>
                  <option value="ur" ${s.language === 'ur' ? 'selected' : ''}>اردو (Urdu)</option>
                  <option value="ar" ${s.language === 'ar' ? 'selected' : ''}>العربية (Arabic)</option>
                  <option value="es" ${s.language === 'es' ? 'selected' : ''}>Español</option>
                </select>
              </div>
            </div>
            <div class="row wrap" style="font-size:12px;">
              <label class="row"><input type="checkbox" id="set-batt" ${s.batterySaver ? 'checked' : ''} /> Battery-Saving Mode</label>
              <label class="row"><input type="checkbox" id="set-cover" ${s.showCoverOverlay ? 'checked' : ''} /> Show Cover Detection Zones</label>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🎯 Controls, Crosshair & Accessibility</div>
            <div class="grid-2">
              <div class="field">
                <label>Crosshair Style</label>
                <select class="select" id="set-xhair">
                  <option value="tactical_cross" ${s.crosshairStyle === 'tactical_cross' ? 'selected' : ''}>Tactical Cross</option>
                  <option value="cyber_dot" ${s.crosshairStyle === 'cyber_dot' ? 'selected' : ''}>Cyber Dot</option>
                  <option value="ring_pulse" ${s.crosshairStyle === 'ring_pulse' ? 'selected' : ''}>Ring Pulse</option>
                  <option value="chevron" ${s.crosshairStyle === 'chevron' ? 'selected' : ''}>Chevron</option>
                </select>
              </div>
              <div class="field">
                <label>Colorblind Hit Indicators</label>
                <select class="select" id="set-cb">
                  <option value="default" ${s.colorblindMode === 'default' ? 'selected' : ''}>Default Neon</option>
                  <option value="protanopia" ${s.colorblindMode === 'protanopia' ? 'selected' : ''}>Protanopia Friendly</option>
                  <option value="deuteranopia" ${s.colorblindMode === 'deuteranopia' ? 'selected' : ''}>Deuteranopia Friendly</option>
                  <option value="tritanopia" ${s.colorblindMode === 'tritanopia' ? 'selected' : ''}>Tritanopia Friendly</option>
                </select>
              </div>
            </div>
            <div class="field"><label>Camera Aim Sensitivity (${s.cameraSensitivity.toFixed(1)}x)</label><input type="range" id="set-sens" min="0.4" max="2.5" step="0.1" value="${s.cameraSensitivity}" style="width:100%;" /></div>
            <div class="field"><label>Crosshair Color</label><input type="color" id="set-xcol" value="${s.crosshairColor}" style="width:60px;height:34px;border:none;background:none;" /></div>
            <div class="row wrap" style="font-size:12px;">
              <label class="row"><input type="checkbox" id="set-lh" ${s.leftHanded ? 'checked' : ''} /> Left-Handed Controls</label>
              <label class="row"><input type="checkbox" id="set-hap" ${s.hapticsEnabled ? 'checked' : ''} /> Haptic Vibration</label>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🔊 Audio Controls</div>
            <div class="field"><label>Master Volume (${Math.round(s.masterVolume * 100)}%)</label><input type="range" id="set-mvol" min="0" max="1" step="0.05" value="${s.masterVolume}" style="width:100%;" /></div>
            <div class="field"><label>Weapon & SFX Volume (${Math.round(s.sfxVolume * 100)}%)</label><input type="range" id="set-svol" min="0" max="1" step="0.05" value="${s.sfxVolume}" style="width:100%;" /></div>
            <div class="field"><label>Ambient Music (${Math.round(s.musicVolume * 100)}%)</label><input type="range" id="set-muvol" min="0" max="1" step="0.05" value="${s.musicVolume}" style="width:100%;" /></div>
          </div>

          <div class="card">
            <div class="card-title">☁️ Supabase Cloud Backend Configuration</div>
            <form id="form-set-cloud">
              <div class="field"><label>Supabase URL</label><input class="input" id="sc-url" value="${esc(cloud.url)}" placeholder="https://your-project.supabase.co" /></div>
              <div class="field"><label>Supabase Publishable / Anon Key</label><input class="input" id="sc-key" value="${esc(cloud.anonKey)}" placeholder="sb_publishable_... or anon key" /></div>
              <button type="submit" class="btn btn-primary btn-sm btn-block">Save Cloud Connection</button>
            </form>
          </div>

          <div class="card">
            <div class="card-title">🔒 Privacy, Cache & Account Security</div>
            <div class="row wrap" style="font-size:12px;margin-bottom:10px;">
              <label class="row"><input type="checkbox" id="priv-inv" ${prof?.privacy_allow_invites !== false ? 'checked' : ''} /> Allow Match Invites</label>
              <label class="row"><input type="checkbox" id="priv-onl" ${prof?.privacy_show_online !== false ? 'checked' : ''} /> Show Online Status</label>
            </div>
            <div class="grid-2" style="margin-bottom:8px;">
              <button id="btn-clear-cache" class="btn btn-ghost btn-sm">🧹 Clear Cache</button>
              <button class="btn btn-ghost btn-sm" data-nav="compatibility">📱 Compatibility Check</button>
            </div>
            <div class="grid-2">
              <button id="btn-logout" class="btn btn-gold btn-sm">🚪 Secure Logout</button>
              <button id="btn-del-acc" class="btn btn-danger btn-sm">🗑️ Delete Account</button>
            </div>
          </div>

          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('menu')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);

    const saveControlSettings = () => {
      const next = backend.updateSettings({
        graphics: (root.querySelector('#set-gfx') as HTMLSelectElement).value as GraphicsPreset,
        fpsLimit: Number((root.querySelector('#set-fps') as HTMLSelectElement).value) as FpsLimit,
        cameraQuality: (root.querySelector('#set-camq') as HTMLSelectElement).value as CameraQuality,
        language: (root.querySelector('#set-lang') as HTMLSelectElement).value as LanguageCode,
        batterySaver: (root.querySelector('#set-batt') as HTMLInputElement).checked,
        showCoverOverlay: (root.querySelector('#set-cover') as HTMLInputElement).checked,
        crosshairStyle: (root.querySelector('#set-xhair') as HTMLSelectElement).value as CrosshairStyle,
        colorblindMode: (root.querySelector('#set-cb') as HTMLSelectElement).value as ColorblindMode,
        cameraSensitivity: Number((root.querySelector('#set-sens') as HTMLInputElement).value),
        crosshairColor: (root.querySelector('#set-xcol') as HTMLInputElement).value,
        leftHanded: (root.querySelector('#set-lh') as HTMLInputElement).checked,
        hapticsEnabled: (root.querySelector('#set-hap') as HTMLInputElement).checked,
        masterVolume: Number((root.querySelector('#set-mvol') as HTMLInputElement).value),
        sfxVolume: Number((root.querySelector('#set-svol') as HTMLInputElement).value),
        musicVolume: Number((root.querySelector('#set-muvol') as HTMLInputElement).value),
      });
      soundEngine.configure(next.masterVolume, next.sfxVolume, next.musicVolume);
      nativeBridge.setCameraQuality(next.cameraQuality);
    };

    root.querySelectorAll('#set-gfx,#set-fps,#set-camq,#set-lang,#set-batt,#set-cover,#set-xhair,#set-cb,#set-sens,#set-xcol,#set-lh,#set-hap,#set-mvol,#set-svol,#set-muvol').forEach((el) => {
      el.addEventListener('change', () => {
        saveControlSettings();
        showToast('Settings saved!');
        draw();
      });
    });

    root.querySelectorAll('#priv-inv,#priv-onl').forEach((el) => {
      el.addEventListener('change', async () => {
        await backend.updateProfile({
          privacy_allow_invites: (root.querySelector('#priv-inv') as HTMLInputElement).checked,
          privacy_show_online: (root.querySelector('#priv-onl') as HTMLInputElement).checked,
        });
        showToast('Privacy settings updated.');
      });
    });

    root.querySelector('#form-set-cloud')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = backend.setCloudConfig(
        (root.querySelector('#sc-url') as HTMLInputElement).value,
        (root.querySelector('#sc-key') as HTMLInputElement).value
      );
      showToast(res.ok ? 'Cloud connection updated!' : res.error || 'Invalid config');
      draw();
    });

    root.querySelector('#btn-clear-cache')?.addEventListener('click', () => {
      backend.clearAllCache();
      showToast('App cache cleared.');
      draw();
    });

    root.querySelector('#btn-logout')?.addEventListener('click', async () => {
      await backend.signOut();
      showToast('Logged out safely.');
      actions.navigate('auth');
    });

    root.querySelector('#btn-del-acc')?.addEventListener('click', async () => {
      if (!window.confirm('Permanently delete your account and all progress? This cannot be undone.')) return;
      const res = await backend.deleteAccount();
      showToast(res.ok ? 'Account deleted.' : res.error || 'Deletion failed');
      if (res.ok) actions.navigate('auth');
    });
  };

  draw();
}
