// Mobeen Strike AR — Auth, Animated 3D Military Lobby, Play Mode Hub, Notifications, Compatibility & Results
// Created & Developed by Sardar Mobeen

import { backend } from '../backend/GameBackend';
import { multiplayerSync } from '../backend/MultiplayerSync';
import {
  ARMOR_SKINS,
  BOSS_DEFINITIONS,
  CREATOR_BRANDING,
  MISSIONS,
} from '../data/catalog';
import { nativeBridge } from '../native/NativeBridge';
import type { MatchSummaryPayload3D } from '../three/ThreeAREngine';
import { ThreeLobbyScene } from '../three/ThreeLobbyScene';
import type { GameModeId, MatchLaunchConfig, MatchRecord } from '../types/game';
import {
  bindCommonNav,
  esc,
  getAvatarEmoji,
  renderBottomNav,
  renderBrandFooter,
  renderTopBar,
  type ScreenId,
  showToast,
} from './helpers';

export interface AppActions {
  navigate: (screen: ScreenId) => void;
  launchMatch: (config: MatchLaunchConfig) => void;
  refresh: () => void;
}

// ============================================================================
// 1. AUTHENTICATION SCREEN (Google/Gmail, Email/Password, Reset, Offline Guest)
// ============================================================================
export function renderAuthScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'login' | 'signup' | 'forgot' = 'login';

  const draw = () => {
    root.innerHTML = `
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;">
            <div style="font-size:38px;margin-bottom:4px;">⚡🛸🎯</div>
            <h1 style="margin:0;font-size:24px;letter-spacing:1.4px;color:#00f0ff;">MOBEEN STRIKE AR</h1>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">3D Augmented Reality Military Laser-Tag Arena</div>
            <div style="margin-top:8px;">
              <span class="pill pill-emerald">☁️ Cloud Auth Live (Google + Email)</span>
            </div>
            <div class="brand-footer" style="padding-bottom:0;margin-top:6px;">${CREATOR_BRANDING}</div>
          </div>

          <div class="card card-neon">
            <button id="btn-google" class="btn btn-google btn-block" style="margin-bottom:10px;">
              <span>🔵</span> Continue with Google / Gmail
            </button>
            <button id="btn-guest" class="btn btn-emerald btn-block" style="margin-bottom:12px;">
              <span>🕶️</span> Play Offline Guest Mode (Zero Internet Needed)
            </button>
            <div style="font-size:11px;color:#94a3b8;text-align:center;margin-bottom:12px;">
              Offline Guest progress (Coins, XP, Viper/Gaper/Onyx unlocks & Missions) automatically merges when you link Google or Email later.
            </div>

            <div class="tabs">
              <button class="tab ${tab === 'login' ? 'active' : ''}" data-at="login">Email Login</button>
              <button class="tab ${tab === 'signup' ? 'active' : ''}" data-at="signup">Create Account</button>
              <button class="tab ${tab === 'forgot' ? 'active' : ''}" data-at="forgot">Password Reset</button>
            </div>

            ${
              tab === 'login'
                ? `<form id="form-login">
                    <div class="field"><label>Email</label><input class="input" type="email" id="l-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password</label><input class="input" type="password" id="l-pass" required placeholder="••••••••" /></div>
                    <button type="submit" class="btn btn-primary btn-block">Sign In</button>
                  </form>`
                : tab === 'signup'
                ? `<form id="form-signup">
                    <div class="field"><label>Callsign / Username</label><input class="input" id="s-user" required minlength="3" maxlength="20" placeholder="SardarMobeen" /></div>
                    <div class="field"><label>Email</label><input class="input" type="email" id="s-email" required placeholder="commander@gmail.com" /></div>
                    <div class="field"><label>Password (6+ chars)</label><input class="input" type="password" id="s-pass" required minlength="6" placeholder="••••••••" /></div>
                    <button type="submit" class="btn btn-primary btn-block">Create Permanent Account</button>
                  </form>`
                : `<form id="form-forgot">
                    <div class="field"><label>Registered Email</label><input class="input" type="email" id="f-email" required placeholder="commander@gmail.com" /></div>
                    <button type="submit" class="btn btn-gold btn-block">Send Reset Email</button>
                  </form>`
            }
          </div>

          <div class="card">
            <div class="card-title">🛡️ Safe Play & Privacy</div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              Stand comfortably in a clear room. Your rear camera feed remains 100% on-device for 3D AR gameplay and is never recorded or uploaded.
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLElement>('[data-at]').forEach((b) => {
      b.addEventListener('click', () => { tab = b.getAttribute('data-at') as typeof tab; draw(); });
    });

    root.querySelector('#btn-google')?.addEventListener('click', async () => {
      const res = await backend.signInWithGoogle();
      showToast(res.ok ? res.message || 'Launching Google Sign-In...' : res.error || 'Google sign-in error');
    });

    root.querySelector('#btn-guest')?.addEventListener('click', async () => {
      const res = await backend.signInGuest();
      showToast(res.message || 'Entered Offline Guest Mode!');
      actions.navigate('lobby');
    });

    root.querySelector('#form-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.signInEmail(
        (root.querySelector('#l-email') as HTMLInputElement).value,
        (root.querySelector('#l-pass') as HTMLInputElement).value
      );
      if (res.ok) { showToast('Signed in successfully!'); actions.navigate('lobby'); }
      else showToast(res.error || 'Invalid email or password');
    });

    root.querySelector('#form-signup')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.signUpEmail(
        (root.querySelector('#s-email') as HTMLInputElement).value,
        (root.querySelector('#s-pass') as HTMLInputElement).value,
        (root.querySelector('#s-user') as HTMLInputElement).value
      );
      showToast(res.ok ? res.message || 'Account created!' : res.error || 'Sign up failed');
      if (res.ok && backend.getProfile()) actions.navigate('lobby');
    });

    root.querySelector('#form-forgot')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.resetPassword((root.querySelector('#f-email') as HTMLInputElement).value);
      showToast(res.ok ? res.message || 'Reset email sent!' : res.error || 'Reset failed');
    });
  };
  draw();
}

// ============================================================================
// 2. COMPLETE ANIMATED 3D MILITARY SCI-FI HOME LOBBY
// ============================================================================
export function renderLobbyScreen(root: HTMLElement, actions: AppActions): () => void {
  const prof = backend.getProfile()!;
  const state = backend.getState();
  const settings = backend.getSettings();
  const loadout = backend.getActiveLoadout();
  const armorSkin = ARMOR_SKINS.find((s) => s.id === prof.armor_skin) || ARMOR_SKINS[0];

  const nextLevelXp = Math.pow(prof.level, 2) * 180;
  const xpPct = Math.min(100, Math.round((prof.xp / Math.max(1, nextLevelXp)) * 100));
  const unreadNotifs = state.notifications.filter((n) => !n.is_read).length;
  const onlineFriends = state.friends.filter((f) => f.status === 'accepted' && f.online_status === 'online').length;
  const today = new Date().toISOString().slice(0, 10);
  const dailyReady = prof.last_daily_claim_date !== today;

  root.innerHTML = `
    <div class="screen" style="position:relative;">
      <!-- Fullscreen Live Animated Three.js 3D Military Base + Drones + Character -->
      <canvas id="lobby-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;"></canvas>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;height:100%;pointer-events:none;">
        <!-- Top Military Command HUD Bar -->
        <div class="top-bar" style="pointer-events:auto;background:rgba(5,10,24,0.82);">
          <div class="row" data-nav="profile" style="cursor:pointer;">
            <div style="width:40px;height:40px;border-radius:10px;border:1.5px solid #00f0ff;background:rgba(0,240,255,0.14);display:flex;align-items:center;justify-content:center;font-size:20px;">
              ${getAvatarEmoji(prof.avatar_id)}
            </div>
            <div>
              <div style="font-weight:900;font-size:13px;letter-spacing:0.4px;">
                ${prof.squad_tag ? `<span style="color:#facc15;">[${esc(prof.squad_tag)}]</span> ` : ''}${esc(prof.display_name)}
              </div>
              <div style="font-size:10px;color:#00f0ff;">${esc(prof.rank_tier)} • LV ${prof.level} • ${esc(prof.player_code)}</div>
            </div>
          </div>

          <div class="row" style="gap:6px;">
            <span class="pill pill-gold" data-nav="store" style="cursor:pointer;">🪙 ${prof.coins}</span>
            <button class="btn btn-sm btn-ghost" data-nav="notifications" style="position:relative;min-height:34px;padding:4px 8px;">
              🔔${unreadNotifs > 0 ? `<span style="position:absolute;top:-4px;right:-4px;background:#ff2e63;color:#fff;font-size:9px;border-radius:99px;padding:1px 5px;">${unreadNotifs}</span>` : ''}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="settings" style="min-height:34px;padding:4px 8px;">⚙️</button>
          </div>
        </div>

        <!-- XP & Status Strip -->
        <div style="padding:6px 12px;pointer-events:auto;background:linear-gradient(180deg,rgba(5,10,24,0.75),transparent);">
          <div class="bar-track" style="height:5px;margin-bottom:4px;"><div class="bar-fill" style="width:${xpPct}%"></div></div>
          <div class="row-between" style="font-size:10px;color:#cbd5e1;">
            <span>XP ${prof.xp}/${nextLevelXp} • Season Pass Tier ${prof.battle_pass_tier}/15</span>
            <span style="color:#00f0ff;font-weight:700;">${CREATOR_BRANDING}</span>
          </div>
        </div>

        <!-- Center Interactive 3D Character Viewport (drag to spin 3D character!) -->
        <div style="flex:1;display:flex;justify-content:space-between;align-items:flex-start;padding:10px 12px;">
          <!-- Left Quick Action Rail -->
          <div style="display:flex;flex-direction:column;gap:8px;pointer-events:auto;">
            <button class="btn btn-sm btn-ghost" data-nav="battlepass" style="justify-content:flex-start;">
              🎖️ Pass T${prof.battle_pass_tier}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="standing" style="justify-content:flex-start;">
              🏆 Standing
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="squads" style="justify-content:flex-start;">
              🛡️ Squads
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="friends" style="justify-content:flex-start;">
              👥 Friends (${onlineFriends})
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="compatibility" style="justify-content:flex-start;">
              📱 AR Check
            </button>
          </div>

          <!-- Right Status Pills -->
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;pointer-events:auto;">
            <span class="pill ${prof.is_guest ? 'pill-gold' : 'pill-emerald'}">${prof.is_guest ? '🕶️ Offline Guest' : '☁️ Cloud Linked'}</span>
            ${dailyReady ? `<button id="btn-lobby-daily" class="btn btn-gold btn-sm">🎁 Daily Bonus</button>` : ''}
            <span class="pill" style="font-size:10px;">↔ Drag 3D Operator</span>
          </div>
        </div>

        <!-- Bottom Action Dock above Nav -->
        <div style="padding:0 12px 74px;pointer-events:auto;">
          <div class="row" style="gap:10px;margin-bottom:6px;">
            <button id="btn-instant-solo" class="btn btn-emerald" style="flex:1;min-height:50px;">📷 SOLO 3D AR</button>
            <button class="btn btn-primary" data-nav="play" style="flex:1.35;min-height:50px;font-size:15px;">⚡ PLAY MODES</button>
          </div>
          <div class="grid-3">
            <button class="btn btn-sm btn-ghost" data-nav="army">🔫 Army</button>
            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Factory</button>
            <button class="btn btn-sm btn-gold" data-nav="store">🛒 Store</button>
          </div>
        </div>
      </div>

      ${renderBottomNav('lobby')}
    </div>
  `;

  bindCommonNav(root, actions.navigate);

  const canvas = root.querySelector('#lobby-3d-canvas') as HTMLCanvasElement;
  let scene: ThreeLobbyScene | null = null;
  try {
    scene = new ThreeLobbyScene(canvas, {
      characterId: prof.character_id,
      armorColor: armorSkin.color,
      weaponId: loadout.primary,
      graphics: settings.graphics,
    });
  } catch {
    // WebGL fallback handled gracefully
  }

  root.querySelector('#btn-instant-solo')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'solo', title: 'SOLO 3D AR DRONE BATTLE' });
  });

  root.querySelector('#btn-lobby-daily')?.addEventListener('click', async () => {
    const res = await backend.claimDailyLoginReward();
    showToast(res.ok ? `Claimed +${res.coins} Daily Login Coins!` : res.error || 'Already claimed');
    actions.refresh();
  });

  return () => scene?.dispose();
}

// ============================================================================
// 3. PLAY — COMPLETE GAME MODE SELECTION (SOLO, FFA, TEAMS, SURVIVAL, BOSS HUNT, RANKED, ETC.)
// ============================================================================
export function renderPlayModeScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'solo' | 'ffa' | 'teams' | 'missions' = 'solo';
  let lanRooms: Array<{ serviceName: string; ip: string; port: number }> = [];
  let countdown: number | null = null;

  const unsubLan = nativeBridge.onLanRooms((rooms) => {
    lanRooms = rooms;
    draw();
  });

  const draw = () => {
    const room = multiplayerSync.getRoom();
    const prof = backend.getProfile()!;
    const state = backend.getState();

    // If inside an active multiplayer room lobby, show the live squad/FFA room
    if (room) {
      const me = room.participants.find((p) => p.user_id === prof.id);
      const isHost = room.host_id === prof.id || room.transport === 'local_bots';
      const chat = multiplayerSync.getChat();
      const friends = state.friends.filter((f) => f.status === 'accepted');

      root.innerHTML = `
        <div class="screen">
          ${renderTopBar(`Match Lobby • ${room.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:16px;color:#00f0ff;">${esc(room.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">Mode: <b>${esc(room.game_mode.toUpperCase())}</b> • ${esc(room.transport.replace(/_/g, ' '))}</div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${esc(room.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping ${multiplayerSync.getPingMs()}ms • ${esc(multiplayerSync.getConnectionState())}</div>
                </div>
              </div>
              ${room.lan_ip ? `<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi/Hotspot IP: <b>${esc(room.lan_ip)}:${room.lan_port}</b></div>` : ''}
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-ready" class="btn btn-sm ${me?.is_ready ? 'btn-emerald' : 'btn-gold'}">${me?.is_ready ? '✓ READY' : 'Mark Ready'}</button>
                <button class="btn btn-sm btn-ghost" data-team="alpha">Team Alpha</button>
                <button class="btn btn-sm btn-ghost" data-team="omega">Team Omega</button>
                <button class="btn btn-sm btn-ghost" data-team="spectator">👁️ Spectate</button>
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
            </div>

            <div class="card">
              <div class="card-title">Connected Players (${room.participants.length} / ${room.max_players})</div>
              ${room.participants
                .map(
                  (p) => `
                  <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div><span class="status-dot dot-online"></span> <b style="margin-left:4px;">${esc(p.username)}</b> <span style="font-size:11px;color:#94a3b8;">(${esc(p.player_code)})</span></div>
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
                ? `<div class="card"><div class="card-title">Invite Friends</div><div class="row wrap">${friends
                    .map((f) => `<button class="btn btn-sm btn-ghost" data-inv="${f.user_id}">➕ ${esc(f.username)}</button>`)
                    .join('')}</div></div>`
                : ''
            }

            <div class="card">
              <div class="card-title">💬 Safe Match Lobby Chat</div>
              <div class="chat-box">${chat.map((m) => `<div><b style="color:#00f0ff;">${esc(m.sender_name)}:</b> ${esc(m.body)}</div>`).join('')}</div>
              <form id="form-lchat" class="row">
                <input class="input" id="lchat-in" placeholder="Type message..." style="flex:1;min-height:36px;" maxlength="180" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${
              countdown !== null
                ? `<div class="hero-card" style="text-align:center;font-size:26px;font-weight:900;color:#facc15;">DEPLOYING IN ${countdown}...</div>`
                : isHost
                ? `<button id="btn-start-mp" class="btn btn-primary btn-block">⚡ LAUNCH 3D AR MATCH</button>`
                : `<div class="card" style="text-align:center;color:#94a3b8;">Waiting for match host to deploy...</div>`
            }
          </div>
          ${renderBottomNav('play')}
        </div>
      `;

      bindCommonNav(root, (s) => { unsubLan(); actions.navigate(s); });
      root.querySelector('#btn-ready')?.addEventListener('click', () => { multiplayerSync.toggleReady(); draw(); });
      root.querySelectorAll<HTMLElement>('[data-team]').forEach((b) => b.addEventListener('click', () => { multiplayerSync.switchTeam(b.getAttribute('data-team') as 'alpha' | 'omega' | 'spectator'); draw(); }));
      root.querySelectorAll<HTMLElement>('[data-inv]').forEach((b) => b.addEventListener('click', async () => { const r = await backend.sendRoomInvite(room.id, b.getAttribute('data-inv') || ''); showToast(r.ok ? 'Invite sent!' : r.error || 'Error'); }));
      root.querySelector('#form-lchat')?.addEventListener('submit', (e) => { e.preventDefault(); const i = root.querySelector('#lchat-in') as HTMLInputElement; if (i.value.trim()) { multiplayerSync.sendChatMessage(i.value); i.value = ''; draw(); } });
      root.querySelector('#btn-leave-room')?.addEventListener('click', async () => { await multiplayerSync.leaveRoom(); draw(); });
      root.querySelector('#btn-start-mp')?.addEventListener('click', () => {
        countdown = 3;
        draw();
        const tm = window.setInterval(() => {
          if (countdown === null) return clearInterval(tm);
          countdown -= 1;
          if (countdown <= 0) {
            clearInterval(tm);
            countdown = null;
            unsubLan();
            actions.launchMatch({
              mode: room.game_mode,
              title: `${room.room_name} (${room.room_code})`,
              isRanked: room.game_mode === 'ranked',
              room,
              spectator: me?.team === 'spectator',
              customRules: room.custom_rules,
            });
          } else draw();
        }, 700);
      });
      return;
    }

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Select Combat Mode')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'solo' ? 'active' : ''}" data-pt="solo">SOLO AR</button>
            <button class="tab ${tab === 'ffa' ? 'active' : ''}" data-pt="ffa">FREE FOR ALL</button>
            <button class="tab ${tab === 'teams' ? 'active' : ''}" data-pt="teams">TEAMS</button>
            <button class="tab ${tab === 'missions' ? 'active' : ''}" data-pt="missions">MISSIONS & EVENTS</button>
          </div>

          ${
            tab === 'solo'
              ? `
              <div class="hero-card">
                <div class="row-between"><span class="pill pill-emerald">📷 Real Camera 3D AR</span><span class="pill pill-gold">Offline & Online</span></div>
                <h3 style="margin:8px 0 4px;">SOLO 3D AR OPERATION</h3>
                <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">
                  Activate your rear phone camera immediately. Battle realistic 3D Scout, Striker, Heavy Shield, EMP, Stealth & Boss drones right inside your real room.
                </div>
                <button id="btn-solo-go" class="btn btn-primary btn-block">⚡ LAUNCH SOLO 3D AR</button>
              </div>

              <div class="grid-2" style="margin-bottom:12px;">
                <button class="mode-tile" id="btn-survival-go">
                  <span class="mode-tile-icon">🛸</span>
                  <span class="mode-tile-title">Drone Survival</span>
                  <span class="mode-tile-sub">Endless 3D waves + Boss every 4th</span>
                </button>
                <button class="mode-tile" id="btn-training-go">
                  <span class="mode-tile-icon">🎯</span>
                  <span class="mode-tile-title">Training Ground</span>
                  <span class="mode-tile-sub">3D targets, bots & AR calibration</span>
                </button>
                <button class="mode-tile" id="btn-daily-go">
                  <span class="mode-tile-icon">📅</span>
                  <span class="mode-tile-title">Daily Challenge</span>
                  <span class="mode-tile-sub">Bonus XP & Coins objective</span>
                </button>
                <button class="mode-tile" id="btn-event-go">
                  <span class="mode-tile-icon">🌟</span>
                  <span class="mode-tile-title">Special Event</span>
                  <span class="mode-tile-sub">Season 1 Cyber Vanguard Raid</span>
                </button>
              </div>

              <div class="card">
                <div class="card-title">👑 BOSS HUNT — 3D Multi-Phase Encounters</div>
                ${Object.values(BOSS_DEFINITIONS)
                  .map(
                    (b) => `
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <div style="font-weight:800;color:${b.color};">${esc(b.name)}</div>
                      <div style="font-size:11px;color:#94a3b8;">${esc(b.subtitle)} • +${b.xpReward} XP • +${b.coinReward}🪙</div>
                    </div>
                    <button class="btn btn-danger btn-sm" data-boss="${b.id}">Hunt</button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
              : tab === 'ffa'
              ? `
              <div class="card card-neon">
                <div class="card-title">⚔️ Create Free For All Match (4–8 Players)</div>
                <form id="form-ffa">
                  <div class="field"><label>Match Name</label><input class="input" id="ffa-name" value="${esc(prof.username)}'s FFA Arena" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Network</label>
                      <select class="select" id="ffa-net">
                        <option value="supabase_realtime">Online Cloud (Match Code)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Instant Skirmish (AI Bots)</option>
                      </select>
                    </div>
                    <div class="field"><label>Max Players</label><select class="select" id="ffa-max"><option value="4">4 Players</option><option value="6">6 Players</option><option value="8">8 Players</option></select></div>
                  </div>
                  <div class="field"><label>Optional Password</label><input class="input" type="password" id="ffa-pass" placeholder="Leave empty for Match Code only" /></div>
                  <button type="submit" class="btn btn-primary btn-block">🚀 Create FFA & Generate Match Code</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title">🔑 Join Match by Code</div>
                <form id="form-join-code" class="row">
                  <input class="input" id="j-code" placeholder="Enter 6-char code" style="flex:1.4;" required />
                  <input class="input" id="j-pass" type="password" placeholder="Pass (opt)" style="flex:1;" />
                  <button type="submit" class="btn btn-emerald btn-sm">Join</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title"><span>📶 Wi-Fi / Hotspot LAN Discovery</span><button id="btn-lan-scan" class="btn btn-sm btn-ghost">Scan</button></div>
                <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Your IP: <b>${esc(nativeBridge.getLocalIp())}</b></div>
                ${lanRooms.map((lr) => `<div class="row-between" style="padding:5px 0;"><span>📡 ${esc(lr.serviceName)} (${esc(lr.ip)}:${lr.port})</span><button class="btn btn-sm btn-emerald" data-jlan="${lr.ip}:${lr.port}:${lr.serviceName}">Join</button></div>`).join('')}
                <form id="form-lan-join" class="row" style="margin-top:6px;">
                  <input class="input" id="lj-ip" placeholder="Host IP" style="flex:2;min-height:36px;" />
                  <input class="input" id="lj-port" type="number" placeholder="Port" style="flex:1;min-height:36px;" />
                  <button type="submit" class="btn btn-gold btn-sm">Connect</button>
                </form>
              </div>
            `
              : tab === 'teams'
              ? `
              <div class="card card-neon">
                <div class="card-title">🛡️ Create Team Battle (2v2 / 4v4 / 6v6 / Ranked / Casual)</div>
                <form id="form-teams">
                  <div class="field"><label>Match Name</label><input class="input" id="tm-name" value="${esc(prof.squad_name || prof.username + ' Squad')} Battle" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Team Size / Queue</label>
                      <select class="select" id="tm-mode">
                        <option value="2v2">2v2 Tactical</option>
                        <option value="4v4">4v4 Squad War</option>
                        <option value="6v6">6v6 Full Arena</option>
                        <option value="ranked">Ranked Competitive</option>
                        <option value="casual">Casual Team Match</option>
                        <option value="private_friends">Private Friends Match</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="tm-net">
                        <option value="supabase_realtime">Online Cloud (Supabase)</option>
                        <option value="lan_wifi">Local Wi-Fi / Hotspot LAN</option>
                        <option value="local_bots">Instant Team vs AI</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block">⚔️ Create Team Room</button>
                </form>
              </div>
              <div class="card">
                <div class="card-title">🤝 Manage Your Squad</div>
                <div class="row-between">
                  <div>Current Squad: <b>${esc(prof.squad_name || 'None')}</b></div>
                  <button class="btn btn-sm btn-ghost" data-nav="squads">Open Squads</button>
                </div>
              </div>
            `
              : `
              ${MISSIONS.map((m) => {
                const rec = state.missions[m.id];
                const unlocked = prof.level >= m.requiredLevel;
                const stars = rec?.stars || 0;
                return `
                  <div class="card ${rec?.completed ? 'card-neon' : ''}">
                    <div class="row-between">
                      <div style="font-weight:800;">${esc(m.title)}</div>
                      <span class="pill ${m.difficulty === 'Boss' ? 'pill-magenta' : ''}">${esc(m.difficulty)}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${esc(m.description)}</div>
                    <div class="row-between" style="margin-top:6px;">
                      <span>${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)} <span style="font-size:11px;color:#facc15;">+${m.xpReward} XP • +${m.coinReward}🪙</span></span>
                      <button class="btn btn-sm ${unlocked ? 'btn-primary' : 'btn-ghost'}" data-mis="${m.id}" ${unlocked ? '' : 'disabled'}>${unlocked ? '▶ Play' : `🔒 LV ${m.requiredLevel}`}</button>
                    </div>
                  </div>
                `;
              }).join('')}
            `
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('play')}
      </div>
    `;

    bindCommonNav(root, (s) => { unsubLan(); actions.navigate(s); });
    root.querySelectorAll<HTMLElement>('[data-pt]').forEach((b) => b.addEventListener('click', () => { tab = b.getAttribute('data-pt') as typeof tab; draw(); }));
    root.querySelector('#btn-solo-go')?.addEventListener('click', () => { unsubLan(); actions.launchMatch({ mode: 'solo', title: 'SOLO 3D AR DRONE BATTLE' }); });
    root.querySelector('#btn-survival-go')?.addEventListener('click', () => { unsubLan(); actions.launchMatch({ mode: 'drone_survival', title: '3D DRONE SURVIVAL' }); });
    root.querySelector('#btn-training-go')?.addEventListener('click', () => { unsubLan(); actions.launchMatch({ mode: 'training_ground', title: '3D AR TRAINING GROUND', practiceBots: true }); });
    root.querySelector('#btn-daily-go')?.addEventListener('click', () => { unsubLan(); actions.launchMatch({ mode: 'daily_challenge', title: 'DAILY AR CHALLENGE' }); });
    root.querySelector('#btn-event-go')?.addEventListener('click', () => { unsubLan(); actions.launchMatch({ mode: 'special_event', title: 'SEASON 1: CYBER VANGUARD EVENT', bossId: 'omega_sentinel' }); });

    root.querySelectorAll<HTMLElement>('[data-boss]').forEach((b) => b.addEventListener('click', () => {
      const bid = b.getAttribute('data-boss') as 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie';
      unsubLan();
      actions.launchMatch({ mode: 'boss_hunt', title: `BOSS HUNT: ${BOSS_DEFINITIONS[bid].name}`, bossId: bid });
    }));

    root.querySelectorAll<HTMLElement>('[data-mis]').forEach((b) => b.addEventListener('click', () => {
      const m = MISSIONS.find((x) => x.id === b.getAttribute('data-mis'));
      if (!m) return;
      unsubLan();
      actions.launchMatch({ mode: 'mission', title: m.title, mission: m, bossId: m.bossId });
    }));

    root.querySelector('#form-ffa')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await multiplayerSync.createRoom({
        roomName: (root.querySelector('#ffa-name') as HTMLInputElement).value,
        gameMode: 'ffa',
        isPrivate: true,
        password: (root.querySelector('#ffa-pass') as HTMLInputElement).value,
        maxPlayers: Number((root.querySelector('#ffa-max') as HTMLSelectElement).value) || 4,
        allowSpectators: true,
        transport: (root.querySelector('#ffa-net') as HTMLSelectElement).value as 'supabase_realtime' | 'lan_wifi' | 'local_bots',
        customRules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
      });
      showToast(res.ok ? `FFA Match Code ${res.room?.room_code} created!` : res.error || 'Error');
      draw();
    });

    root.querySelector('#form-teams')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const mode = (root.querySelector('#tm-mode') as HTMLSelectElement).value as GameModeId;
      const maxP = mode === '6v6' ? 12 : mode === '4v4' ? 8 : 4;
      const res = await multiplayerSync.createRoom({
        roomName: (root.querySelector('#tm-name') as HTMLInputElement).value,
        gameMode: mode,
        isPrivate: mode === 'private_friends',
        maxPlayers: maxP,
        allowSpectators: true,
        transport: (root.querySelector('#tm-net') as HTMLSelectElement).value as 'supabase_realtime' | 'lan_wifi' | 'local_bots',
        customRules: { scoreLimit: 20, timeLimitSec: 210, friendlyFire: false, abilitiesEnabled: true },
      });
      showToast(res.ok ? `Team Room ${res.room?.room_code} created!` : res.error || 'Error');
      draw();
    });

    root.querySelector('#form-join-code')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await multiplayerSync.joinRoomByCode(
        (root.querySelector('#j-code') as HTMLInputElement).value,
        (root.querySelector('#j-pass') as HTMLInputElement).value
      );
      showToast(res.ok ? 'Joined match!' : res.error || 'Join failed');
      draw();
    });

    root.querySelector('#btn-lan-scan')?.addEventListener('click', () => { nativeBridge.startLanDiscovery(); showToast('Scanning Wi-Fi LAN...'); });
    root.querySelectorAll<HTMLElement>('[data-jlan]').forEach((b) => b.addEventListener('click', () => {
      const [ip, port, name] = (b.getAttribute('data-jlan') || '').split(':');
      const r = multiplayerSync.joinLanRoom(ip, Number(port), name);
      showToast(r.ok ? 'Connected to LAN!' : r.error || 'Failed');
      draw();
    }));
    root.querySelector('#form-lan-join')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const r = multiplayerSync.joinLanRoom((root.querySelector('#lj-ip') as HTMLInputElement).value, Number((root.querySelector('#lj-port') as HTMLInputElement).value), 'LAN');
      showToast(r.ok ? 'Connected to LAN!' : r.error || 'Failed');
      draw();
    });
  };
  draw();
}

// ============================================================================
// 4. NOTIFICATIONS, COMPATIBILITY & RESULTS
// ============================================================================
export function renderNotificationsScreen(root: HTMLElement, actions: AppActions): void {
  const notifs = backend.getState().notifications;
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Command Notifications')}
      <div class="scroll-body">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12px;color:#94a3b8;">${notifs.length} notifications</span>
          <button id="btn-mark-read" class="btn btn-sm btn-ghost">Mark All Read</button>
        </div>
        ${notifs.map((n) => `
          <div class="card ${n.is_read ? '' : 'card-neon'}">
            <div class="row-between"><b>${esc(n.title)}</b><span class="pill">${esc(n.category.replace(/_/g, ' '))}</span></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${esc(n.body)}</div>
          </div>
        `).join('')}
        ${renderBrandFooter()}
      </div>
      ${renderBottomNav('lobby')}
    </div>
  `;
  bindCommonNav(root, actions.navigate);
  root.querySelector('#btn-mark-read')?.addEventListener('click', () => { backend.markAllNotificationsRead(); renderNotificationsScreen(root, actions); });
}

export function renderCompatibilityScreen(root: HTMLElement, actions: AppActions): void {
  const caps = nativeBridge.getDeviceCapabilities();
  const hasPerm = nativeBridge.hasCameraPermission();
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('AR & Device Compatibility')}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title"><span>📱 Hardware Diagnostic</span><span class="pill ${caps.arCoreSupported ? 'pill-emerald' : 'pill-gold'}">${esc(caps.recommendedArMode.toUpperCase())}</span></div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${esc(caps.modeExplanation)}</div>
          <div class="row wrap">
            <button id="btn-cam-perm" class="btn btn-primary btn-sm">📷 ${hasPerm ? 'Camera Ready' : 'Grant Camera Permission'}</button>
            <button id="btn-apply-opt" class="btn btn-emerald btn-sm">Apply Optimal (${caps.recommendedGraphics.toUpperCase()} / ${caps.recommendedFps} FPS)</button>
          </div>
        </div>
        <div class="card">
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${esc(caps.manufacturer)} ${esc(caps.model)}</div><div class="stat-lbl">Device</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">Android ${esc(caps.androidVersion)} (API ${caps.sdkInt})</div><div class="stat-lbl">OS (12–16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${caps.totalRamMb} MB</div><div class="stat-lbl">RAM</div></div>
            <div class="stat-box"><div class="stat-val">${caps.cpuCores} Cores</div><div class="stat-lbl">CPU</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${caps.arCoreSupported ? 'Supported' : 'Compat Mode'}</div><div class="stat-lbl">ARCore (${esc(caps.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${caps.depthSupported ? 'Confirmed' : 'Unavailable'}</div><div class="stat-lbl">Depth API</div></div>
          </div>
        </div>
        ${renderBrandFooter()}
      </div>
      ${renderBottomNav('lobby')}
    </div>
  `;
  bindCommonNav(root, actions.navigate);
  root.querySelector('#btn-cam-perm')?.addEventListener('click', async () => {
    const ok = await nativeBridge.requestCameraPermission();
    showToast(ok ? 'Camera granted!' : 'Camera declined — 3D Practice Arena fallback active.');
    renderCompatibilityScreen(root, actions);
  });
  root.querySelector('#btn-apply-opt')?.addEventListener('click', () => {
    backend.updateSettings({ graphics: caps.recommendedGraphics, fpsLimit: caps.recommendedFps, batterySaver: caps.isLowRamDevice, cameraQuality: caps.isLowRamDevice ? 'low' : 'medium' });
    showToast('Optimal hardware preset applied!');
  });
}

export function renderResultsScreen(root: HTMLElement, summary: MatchSummaryPayload3D, saved: MatchRecord, actions: AppActions): void {
  const color = summary.outcome === 'win' ? '#10b981' : summary.outcome === 'draw' ? '#facc15' : '#ff2e63';
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Match Debrief', false)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${color};">
          <div style="font-size:36px;">${summary.outcome === 'win' ? '🏆' : summary.outcome === 'draw' ? '🤝' : '💥'}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${color};">${summary.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${esc(summary.config.title)}</div>
          ${summary.config.mission ? `<div style="font-size:26px;margin-top:6px;">${'⭐'.repeat(summary.mission_stars)}${'☆'.repeat(3 - summary.mission_stars)}</div>` : ''}
          <div style="margin-top:8px;"><span class="pill ${saved.server_validated ? 'pill-emerald' : 'pill-gold'}">${saved.server_validated ? '✅ Server-Validated & Anti-Cheat Verified' : '💾 Saved Locally (Offline Mode)'}</span></div>
        </div>
        <div class="card">
          <div class="grid-3">
            <div class="stat-box"><div class="stat-val">${summary.kills}</div><div class="stat-lbl">Elims</div></div>
            <div class="stat-box"><div class="stat-val">${summary.deaths}</div><div class="stat-lbl">Deaths</div></div>
            <div class="stat-box"><div class="stat-val">${saved.accuracy}%</div><div class="stat-lbl">Accuracy</div></div>
            <div class="stat-box"><div class="stat-val">+${saved.xp_earned}</div><div class="stat-lbl">XP</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#facc15;">+${saved.coins_earned}</div><div class="stat-lbl">Coins</div></div>
            <div class="stat-box"><div class="stat-val">${saved.rank_delta >= 0 ? '+' : ''}${saved.rank_delta}</div><div class="stat-lbl">Rank RP</div></div>
          </div>
        </div>
        <div class="row" style="margin-bottom:10px;">
          <button id="btn-replay" class="btn btn-primary" style="flex:1;">🔁 Rematch</button>
          <button class="btn btn-ghost" data-nav="lobby" style="flex:1;">🏰 Return to Lobby</button>
        </div>
        ${renderBrandFooter()}
      </div>
    </div>
  `;
  bindCommonNav(root, actions.navigate);
  root.querySelector('#btn-replay')?.addEventListener('click', () => actions.launchMatch(summary.config));
}
