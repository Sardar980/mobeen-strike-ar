// Mobeen Strike AR — Auth, Main Menu, Compatibility Checker & Match Results Screens
// Created & Developed by Sardar Mobeen

import { backend } from '../backend/GameBackend';
import { multiplayerSync } from '../backend/MultiplayerSync';
import { CREATOR_BRANDING } from '../data/catalog';
import { t } from '../data/i18n';
import type { MatchSummaryPayload } from '../engine/ARCombatEngine';
import { nativeBridge } from '../native/NativeBridge';
import type { MatchLaunchConfig, MatchRecord } from '../types/game';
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
// 1. AUTHENTICATION SCREEN (Google OAuth, Email/Password, Sign Up, Forgot, Guest, Cloud Setup)
// ============================================================================
export function renderAuthScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'login' | 'signup' | 'forgot' | 'cloud' = 'login';

  const draw = () => {
    const cloud = backend.getCloudConfig();
    const isCloud = backend.isCloudConnected;

    root.innerHTML = `
      <div class="screen">
        <div class="scroll-body" style="padding-bottom: 24px;">
          <div class="hero-card" style="text-align:center;">
            <div style="font-size:38px;margin-bottom:4px;">⚡🎯</div>
            <h1 style="margin:0;font-size:24px;letter-spacing:1.4px;color:#00f0ff;">MOBEEN STRIKE AR</h1>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">Advanced Multiplayer Augmented Reality Energy Arena</div>
            <div style="margin-top:8px;">
              <span class="pill ${isCloud ? 'pill-emerald' : 'pill-gold'}">
                ${isCloud ? '☁️ Supabase Cloud Connected' : '📡 Cloud Optional (Guest Ready)'}
              </span>
            </div>
            <div class="brand-footer" style="padding-bottom:0;margin-top:6px;">${CREATOR_BRANDING}</div>
          </div>

          <div class="card card-neon">
            <button id="btn-google" class="btn btn-google btn-block" style="margin-bottom:10px;">
              <span>🔵</span> Continue with Google
            </button>
            <button id="btn-guest" class="btn btn-emerald btn-block" style="margin-bottom:12px;">
              <span>🕶️</span> Play Immediately as Guest (Upgradeable)
            </button>

            <div class="tabs">
              <button class="tab ${tab === 'login' ? 'active' : ''}" data-auth-tab="login">Email Login</button>
              <button class="tab ${tab === 'signup' ? 'active' : ''}" data-auth-tab="signup">Create Account</button>
              <button class="tab ${tab === 'forgot' ? 'active' : ''}" data-auth-tab="forgot">Reset</button>
              <button class="tab ${tab === 'cloud' ? 'active' : ''}" data-auth-tab="cloud">Cloud Setup</button>
            </div>

            ${
              tab === 'login'
                ? `
              <form id="form-login">
                <div class="field"><label>Email Address</label><input class="input" type="email" id="login-email" required placeholder="player@example.com" /></div>
                <div class="field"><label>Password</label><input class="input" type="password" id="login-pass" required placeholder="••••••••" /></div>
                <button type="submit" class="btn btn-primary btn-block">Sign In with Email</button>
              </form>
            `
                : tab === 'signup'
                ? `
              <form id="form-signup">
                <div class="field"><label>Striker Username</label><input class="input" type="text" id="su-user" required minlength="3" maxlength="20" placeholder="SardarStriker" /></div>
                <div class="field"><label>Email Address</label><input class="input" type="email" id="su-email" required placeholder="player@example.com" /></div>
                <div class="field"><label>Password (min 6 chars)</label><input class="input" type="password" id="su-pass" required minlength="6" placeholder="••••••••" /></div>
                <button type="submit" class="btn btn-primary btn-block">Create Permanent Account</button>
              </form>
            `
                : tab === 'forgot'
                ? `
              <form id="form-forgot">
                <div class="field"><label>Account Email</label><input class="input" type="email" id="fg-email" required placeholder="player@example.com" /></div>
                <button type="submit" class="btn btn-gold btn-block">Send Password Reset Email</button>
              </form>
            `
                : `
              <form id="form-cloud">
                <div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">
                  Connect your free-tier Supabase project for Google OAuth, Email Auth, Online Realtime Multiplayer, Cloud Save, Friends & Global Leaderboards. Never enter a <code>service_role</code> key here.
                </div>
                <div class="field"><label>Supabase Project URL</label><input class="input" type="url" id="cloud-url" value="${esc(cloud.url)}" placeholder="https://your-project.supabase.co" /></div>
                <div class="field"><label>Supabase Publishable / Anon Key</label><input class="input" type="text" id="cloud-key" value="${esc(cloud.anonKey)}" placeholder="sb_publishable_... or eyJhbGci..." /></div>
                <div class="row">
                  <button type="submit" class="btn btn-primary" style="flex:1;">Save Cloud Config</button>
                  <button type="button" id="btn-cloud-clear" class="btn btn-ghost">Disconnect</button>
                </div>
              </form>
            `
            }
          </div>

          <div class="card">
            <div class="card-title">🛡️ Safe Play & Privacy Notice</div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              Only Camera & Network permissions are used. Live camera video stays strictly on your phone and is never recorded or uploaded. Play stationary in a clear, obstacle-aware space.
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLElement>('[data-auth-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-auth-tab') as typeof tab;
        draw();
      });
    });

    root.querySelector('#btn-google')?.addEventListener('click', async () => {
      const res = await backend.signInWithGoogle();
      showToast(res.ok ? res.message || 'Opening Google Sign-In...' : res.error || 'Google Sign-In unavailable');
    });

    root.querySelector('#btn-guest')?.addEventListener('click', async () => {
      const res = await backend.signInGuest();
      if (res.ok) {
        showToast(res.message || 'Welcome to Mobeen Strike AR!');
        actions.navigate('menu');
      } else {
        showToast(res.error || 'Guest login failed');
      }
    });

    root.querySelector('#form-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (root.querySelector('#login-email') as HTMLInputElement).value;
      const pass = (root.querySelector('#login-pass') as HTMLInputElement).value;
      const res = await backend.signInEmail(email, pass);
      if (res.ok) {
        showToast('Signed in successfully!');
        actions.navigate('menu');
      } else {
        showToast(res.error || 'Login failed');
      }
    });

    root.querySelector('#form-signup')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const user = (root.querySelector('#su-user') as HTMLInputElement).value;
      const email = (root.querySelector('#su-email') as HTMLInputElement).value;
      const pass = (root.querySelector('#su-pass') as HTMLInputElement).value;
      const res = await backend.signUpEmail(email, pass, user);
      showToast(res.ok ? res.message || 'Account created!' : res.error || 'Sign up failed');
      if (res.ok && backend.getProfile()) actions.navigate('menu');
    });

    root.querySelector('#form-forgot')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (root.querySelector('#fg-email') as HTMLInputElement).value;
      const res = await backend.resetPassword(email);
      showToast(res.ok ? res.message || 'Reset link sent!' : res.error || 'Reset failed');
    });

    root.querySelector('#form-cloud')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = (root.querySelector('#cloud-url') as HTMLInputElement).value;
      const key = (root.querySelector('#cloud-key') as HTMLInputElement).value;
      const res = backend.setCloudConfig(url, key);
      showToast(res.ok ? 'Supabase Cloud configuration saved!' : res.error || 'Invalid config');
      draw();
    });

    root.querySelector('#btn-cloud-clear')?.addEventListener('click', () => {
      backend.setCloudConfig('', '');
      showToast('Cloud backend disconnected.');
      draw();
    });
  };

  draw();
}

// ============================================================================
// 2. MAIN MENU DASHBOARD
// ============================================================================
export function renderMainMenuScreen(root: HTMLElement, actions: AppActions): void {
  const prof = backend.getProfile();
  const settings = backend.getSettings();
  const lang = settings.language;
  const caps = nativeBridge.getDeviceCapabilities();
  const state = backend.getState();

  const nextLevelXp = prof ? Math.pow(prof.level, 2) * 180 : 180;
  const xpPct = prof ? Math.min(100, Math.round((prof.xp / Math.max(1, nextLevelXp)) * 100)) : 0;
  const claimableCount = state.challenges.filter((c) => !c.claimed && c.progress >= c.target).length;
  const incomingFriends = state.friends.filter((f) => f.status === 'pending_incoming').length;

  root.innerHTML = `
    <div class="screen">
      <div class="top-bar">
        <div>
          <div class="top-bar-title">MOBEEN STRIKE AR</div>
          <div style="font-size:10px;color:#00f0ff;font-weight:700;">${CREATOR_BRANDING}</div>
        </div>
        <div class="row">
          <button class="btn btn-sm btn-ghost" data-nav="compatibility" title="Device Check">📱</button>
          <button class="btn btn-sm btn-ghost" data-nav="settings" title="Settings">⚙️</button>
        </div>
      </div>

      <div class="scroll-body">
        ${
          prof
            ? `
          <div class="card card-neon" data-nav="profile" style="cursor:pointer;">
            <div class="row-between">
              <div class="row">
                <div style="width:46px;height:46px;border-radius:12px;background:rgba(0,240,255,0.16);border:1.5px solid #00f0ff;display:flex;align-items:center;justify-content:center;font-size:24px;">
                  ${getAvatarEmoji(prof.avatar_id)}
                </div>
                <div>
                  <div style="font-weight:800;font-size:15px;">${esc(prof.display_name)} <span class="pill" style="margin-left:4px;">${esc(prof.rank_tier)}</span></div>
                  <div style="font-size:11px;color:#94a3b8;">ID: <b>${esc(prof.player_code)}</b> • ${esc(prof.title)} ${prof.is_guest ? '• Guest' : ''}</div>
                </div>
              </div>
              <div style="text-align:right;">
                <div class="pill pill-gold">🪙 ${prof.coins}</div>
                <div style="font-size:11px;color:#34d399;margin-top:4px;">LV ${prof.level}</div>
              </div>
            </div>
            <div class="bar-track" style="margin-top:10px;"><div class="bar-fill" style="width:${xpPct}%"></div></div>
            <div class="row-between" style="font-size:10px;color:#94a3b8;margin-top:4px;">
              <span>XP: ${prof.xp} / ${nextLevelXp}</span>
              <span>Win Streak: 🔥 ${prof.win_streak} • K/D: ${prof.kills}/${prof.deaths}</span>
            </div>
          </div>
        `
            : ''
        }

        <div class="hero-card">
          <div class="row-between" style="margin-bottom:8px;">
            <span class="pill">${caps.arCoreSupported ? '✨ ARCore Ready' : '📷 CameraX Compat AR'}</span>
            <span class="pill ${backend.isCloudConnected ? 'pill-emerald' : 'pill-gold'}">${backend.isCloudConnected ? '☁️ Online Sync' : '📱 Local / LAN Ready'}</span>
          </div>
          <div style="font-size:17px;font-weight:900;margin-bottom:4px;">REAL-WORLD CAMERA LASER ARENA</div>
          <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">Point your camera into your room, deploy energy blasters, activate shields, and battle drones or friends live.</div>
          <div class="row">
            <button id="btn-quick-ar" class="btn btn-primary" style="flex:1;">⚡ ${t(lang, 'play_now')}</button>
            <button class="btn btn-danger" data-nav="multiplayer">🌐 ${t(lang, 'multiplayer')}</button>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:12px;">
          <button class="mode-tile" data-nav="missions">
            <span class="mode-tile-icon">🎯</span>
            <span class="mode-tile-title">${t(lang, 'missions')} ${claimableCount > 0 ? `<span class="pill pill-gold">${claimableCount}</span>` : ''}</span>
            <span class="mode-tile-sub">14 Campaign + Daily & Weekly</span>
          </button>
          <button class="mode-tile" data-nav="survival">
            <span class="mode-tile-icon">🛸</span>
            <span class="mode-tile-title">${t(lang, 'survival')}</span>
            <span class="mode-tile-sub">Waves, Boss Raids & Practice</span>
          </button>
          <button class="mode-tile" data-nav="arsenal">
            <span class="mode-tile-icon">⚡</span>
            <span class="mode-tile-title">${t(lang, 'arsenal')}</span>
            <span class="mode-tile-sub">7 Blasters, Upgrades & Armor</span>
          </button>
          <button class="mode-tile" data-nav="leaderboards">
            <span class="mode-tile-icon">🏆</span>
            <span class="mode-tile-title">${t(lang, 'leaderboards')}</span>
            <span class="mode-tile-sub">Global, Friends & Seasonal</span>
          </button>
          <button class="mode-tile" data-nav="friends">
            <span class="mode-tile-icon">👥</span>
            <span class="mode-tile-title">${t(lang, 'friends')} ${incomingFriends > 0 ? `<span class="pill pill-magenta">${incomingFriends}</span>` : ''}</span>
            <span class="mode-tile-sub">Search ID, Invites & Recent</span>
          </button>
          <button class="mode-tile" id="btn-tutorial">
            <span class="mode-tile-icon">📘</span>
            <span class="mode-tile-title">${t(lang, 'tutorial')}</span>
            <span class="mode-tile-sub">Interactive AR Safe Training</span>
          </button>
        </div>

        <div class="card">
          <div class="card-title">
            <span>🛡️ ${t(lang, 'safe_play_title')}</span>
            <button class="btn btn-sm btn-ghost" data-nav="compatibility">Check Hardware</button>
          </div>
          <div style="font-size:12px;color:#94a3b8;line-height:1.45;">${t(lang, 'safe_play_body')}</div>
        </div>

        ${renderBrandFooter()}
      </div>

      ${renderBottomNav('menu')}
    </div>
  `;

  bindCommonNav(root, actions.navigate);

  root.querySelector('#btn-quick-ar')?.addEventListener('click', () => {
    actions.launchMatch({
      mode: 'drone_survival',
      title: 'Quick AR Drone Survival',
    });
  });

  root.querySelector('#btn-tutorial')?.addEventListener('click', () => {
    actions.launchMatch({
      mode: 'tutorial',
      title: 'AR Training Tutorial',
    });
  });
}

// ============================================================================
// 3. DEVICE COMPATIBILITY & HARDWARE CHECKER
// ============================================================================
export function renderCompatibilityScreen(root: HTMLElement, actions: AppActions): void {
  const caps = nativeBridge.getDeviceCapabilities();
  const hasPerm = nativeBridge.hasCameraPermission();

  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Device Compatibility Checker')}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title">
            <span>📱 Runtime Hardware Assessment</span>
            <span class="pill ${caps.arCoreSupported ? 'pill-emerald' : 'pill-gold'}">${esc(caps.recommendedArMode.toUpperCase())}</span>
          </div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">
            ${esc(caps.modeExplanation)}
          </div>
          <div class="row wrap">
            <button id="btn-req-cam" class="btn btn-primary btn-sm">📷 ${hasPerm ? 'Camera Permission Granted' : 'Request Camera Permission'}</button>
            <button id="btn-test-practice" class="btn btn-ghost btn-sm">🎯 Launch Practice Range</button>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Hardware Telemetry</div>
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${esc(caps.manufacturer)} ${esc(caps.model)}</div><div class="stat-lbl">Device Model</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:14px;">Android ${esc(caps.androidVersion)} (API ${caps.sdkInt})</div><div class="stat-lbl">OS Version (12-16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${caps.totalRamMb} MB</div><div class="stat-lbl">Total RAM (${caps.isLowRamDevice ? 'Low-RAM Optimized' : 'Standard'})</div></div>
            <div class="stat-box"><div class="stat-val">${caps.cpuCores} Cores</div><div class="stat-lbl">CPU Threads</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${esc(caps.cameraHardwareLevel)}</div><div class="stat-lbl">Camera2 Level</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${caps.arCoreSupported ? 'Supported' : 'Not Supported'}</div><div class="stat-lbl">Google ARCore (${esc(caps.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${caps.depthSupported ? 'Confirmed' : 'Unavailable'}</div><div class="stat-lbl">ARCore Depth Occlusion</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${caps.hasRotationVector ? '3DoF Ready' : caps.hasAccelerometer ? 'Accel Fallback' : 'Touch Aim'}</div><div class="stat-lbl">Orientation Sensors</div></div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Transparent Occlusion & Cover Detection Modes</div>
          <ul style="margin:0;padding-left:18px;font-size:12px;color:#cbd5e1;line-height:1.6;">
            <li><b>Confirmed ARCore Depth:</b> Activates automatically only when Google ARCore + Depth API report hardware support.</li>
            <li><b>CameraX Compatibility + Estimated Vision Cover:</b> Used on low-end devices (e.g., Infinix Smart 9, Tecno, Redmi, Samsung A-series). Real-time YUV luminance/edge analysis detects likely foreground cover (walls, furniture edges, close cloth silhouettes) and explicitly labels it as estimated.</li>
            <li><b>Non-AR Practice Fallback:</b> Activates cleanly if camera permission is declined or camera hardware is absent.</li>
          </ul>
        </div>

        <div class="card">
          <div class="card-title">Recommended Performance Preset</div>
          <div class="row-between">
            <div>Graphics: <b>${caps.recommendedGraphics.toUpperCase()}</b> • Target FPS: <b>${caps.recommendedFps} FPS</b></div>
            <button id="btn-apply-rec" class="btn btn-emerald btn-sm">Apply Recommended</button>
          </div>
        </div>

        ${renderBrandFooter()}
      </div>
      ${renderBottomNav('menu')}
    </div>
  `;

  bindCommonNav(root, actions.navigate);

  root.querySelector('#btn-req-cam')?.addEventListener('click', async () => {
    const ok = await nativeBridge.requestCameraPermission();
    showToast(ok ? 'Camera permission granted!' : 'Camera permission denied — Non-AR Practice fallback will be used.');
    renderCompatibilityScreen(root, actions);
  });

  root.querySelector('#btn-test-practice')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'practice_range', title: 'AR Practice Range', practiceBots: true });
  });

  root.querySelector('#btn-apply-rec')?.addEventListener('click', () => {
    backend.updateSettings({
      graphics: caps.recommendedGraphics,
      fpsLimit: caps.recommendedFps,
      batterySaver: caps.isLowRamDevice,
      cameraQuality: caps.isLowRamDevice ? 'low' : 'medium',
    });
    showToast(`Applied ${caps.recommendedGraphics.toUpperCase()} / ${caps.recommendedFps} FPS preset!`);
  });
}

// ============================================================================
// 4. MATCH RESULTS SCREEN
// ============================================================================
export function renderResultsScreen(
  root: HTMLElement,
  summary: MatchSummaryPayload,
  savedRecord: MatchRecord,
  actions: AppActions
): void {
  const outcomeColor =
    summary.outcome === 'win' ? '#10b981' : summary.outcome === 'draw' ? '#facc15' : '#ff2e63';
  const starsHtml = summary.config.mission
    ? `<div style="font-size:28px;margin-top:6px;">${'⭐'.repeat(summary.mission_stars)}${'☆'.repeat(3 - summary.mission_stars)}</div>`
    : '';

  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Match Results', false)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${outcomeColor};">
          <div style="font-size:34px;">${summary.outcome === 'win' ? '🏆' : summary.outcome === 'draw' ? '🤝' : '💥'}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${outcomeColor};letter-spacing:1.2px;">${summary.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${esc(summary.config.title)}</div>
          ${starsHtml}
          <div style="margin-top:8px;">
            <span class="pill ${savedRecord.server_validated ? 'pill-emerald' : 'pill-gold'}">
              ${savedRecord.server_validated ? '✅ Server-Validated Match' : '💾 Saved Locally (Syncs when Online)'}
            </span>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Combat Performance</div>
          <div class="grid-3">
            <div class="stat-box"><div class="stat-val">${summary.kills}</div><div class="stat-lbl">Eliminations</div></div>
            <div class="stat-box"><div class="stat-val">${summary.deaths}</div><div class="stat-lbl">Deaths</div></div>
            <div class="stat-box"><div class="stat-val">${savedRecord.accuracy}%</div><div class="stat-lbl">Accuracy</div></div>
            <div class="stat-box"><div class="stat-val">${summary.precision_hits}</div><div class="stat-lbl">Core Crits</div></div>
            <div class="stat-box"><div class="stat-val">${summary.damage_dealt}</div><div class="stat-lbl">Damage</div></div>
            <div class="stat-box"><div class="stat-val">${summary.duration_seconds}s</div><div class="stat-lbl">Duration</div></div>
          </div>
        </div>

        <div class="card card-neon">
          <div class="card-title">Rewards Earned</div>
          <div class="grid-3">
            <div class="stat-box"><div class="stat-val" style="color:#00f0ff;">+${savedRecord.xp_earned}</div><div class="stat-lbl">XP Earned</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#facc15;">+${savedRecord.coins_earned}</div><div class="stat-lbl">Coins</div></div>
            <div class="stat-box"><div class="stat-val" style="color:${savedRecord.rank_delta >= 0 ? '#10b981' : '#ff2e63'};">${savedRecord.rank_delta >= 0 ? '+' : ''}${savedRecord.rank_delta}</div><div class="stat-lbl">Rank Pts</div></div>
          </div>
        </div>

        <div class="row" style="margin-bottom:10px;">
          <button id="btn-rematch" class="btn btn-primary" style="flex:1;">🔁 Rematch / Replay</button>
          <button class="btn btn-ghost" data-nav="menu" style="flex:1;">🏠 Main Menu</button>
        </div>

        ${
          summary.config.room
            ? `<button id="btn-vote-rematch" class="btn btn-gold btn-block" style="margin-bottom:10px;">🗳️ Vote Multiplayer Rematch</button>`
            : ''
        }

        ${renderBrandFooter()}
      </div>
    </div>
  `;

  bindCommonNav(root, actions.navigate);

  root.querySelector('#btn-rematch')?.addEventListener('click', () => {
    actions.launchMatch(summary.config);
  });

  root.querySelector('#btn-vote-rematch')?.addEventListener('click', () => {
    multiplayerSync.voteRematch();
    showToast('Rematch vote broadcast to room!');
    actions.navigate('multiplayer');
  });
}
