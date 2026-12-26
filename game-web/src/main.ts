// Mobeen Strike AR — Main Application Router & 3D WebGL Lifecycle Manager
// Created & Developed by Sardar Mobeen

import './styles/main.css';
import { soundEngine } from './audio/SoundEngine';
import { backend } from './backend/GameBackend';
import { nativeBridge } from './native/NativeBridge';
import type { MatchSummaryPayload3D, ThreeAREngine } from './three/ThreeAREngine';
import type { MatchLaunchConfig, MatchRecord } from './types/game';
import {
  mountBattleScreen3D,
  renderArmyScreen,
  renderBattlePassScreen,
  renderFactoryScreen,
  renderStoreScreen,
} from './ui/ArsenalFactoryStoreScreens';
import { type ScreenId, showToast } from './ui/helpers';
import {
  renderAuthScreen,
  renderCompatibilityScreen,
  renderEmailConfirmScreen,
  renderLobbyScreen,
  renderNotificationsScreen,
  renderPlayModeScreen,
  renderResetPasswordScreen,
  renderResultsScreen,
  renderSplashScreen,
  type AppActions,
} from './ui/LobbyAndPlayScreens';
import {
  renderFriendsScreen,
  renderProfileScreen,
  renderSettingsScreen,
  renderSquadsScreen,
  renderStandingScreen,
} from './ui/SocialStandingSettingsScreens';

const appRoot = document.getElementById('app')!;
let audioUnlockedOnce = false;
const unlockAudioGesture = () => {
  if (audioUnlockedOnce) return;
  audioUnlockedOnce = true;
  soundEngine.unlock();
};
window.addEventListener('pointerdown', unlockAudioGesture, { passive: true });
window.addEventListener('touchstart', unlockAudioGesture, { passive: true });
window.addEventListener('keydown', unlockAudioGesture, { passive: true });

let currentScreen: ScreenId = 'splash';
let activeEngine: ThreeAREngine | null = null;
let activeCleanup: (() => void) | null = null;
let lastSummary: MatchSummaryPayload3D | null = null;
let lastSaved: MatchRecord | null = null;
let pendingRoomJoinCode = '';
let sessionReady = false;

function cleanupActiveViews(): void {
  if (activeEngine) {
    activeEngine.stop(true);
    activeEngine = null;
  }
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

const actions: AppActions = {
  navigate(screen: ScreenId) {
    cleanupActiveViews();
    currentScreen = screen;
    renderCurrent();
  },

  launchMatch(config: MatchLaunchConfig) {
    cleanupActiveViews();
    currentScreen = 'battle';
    activeEngine = mountBattleScreen3D(appRoot, config, async (summary) => {
      activeEngine = null;
      lastSummary = summary;
      lastSaved = await backend.submitMatchResult({
        match_id: summary.match_id,
        cancelled: summary.cancelled,
        room_id: summary.config.room?.id || null,
        game_mode: summary.config.mode,
        is_multiplayer: Boolean(summary.config.room),
        is_ranked: Boolean(summary.config.isRanked),
        ar_mode: summary.ar_mode,
        duration_seconds: summary.duration_seconds,
        outcome: summary.outcome,
        kills: summary.kills,
        deaths: summary.deaths,
        shots_fired: summary.shots_fired,
        shots_hit: summary.shots_hit,
        precision_hits: summary.precision_hits,
        damage_dealt: summary.damage_dealt,
        mission_id: summary.config.mission?.id || null,
        mission_stars: summary.mission_stars,
        waves_cleared: summary.waves_cleared,
        boss_defeated: summary.boss_defeated,
        mp_coins_collected: summary.mp_coins_collected,
        mp_diamonds_collected: summary.mp_diamonds_collected,
        opponents: summary.opponents,
      });
      currentScreen = 'results';
      renderCurrent();
    });
  },

  refresh() {
    renderCurrent();
  },
};

function proceedAfterSplash(): void {
  if (backend.isPasswordRecoveryActive) {
    currentScreen = 'reset_password';
  } else if (backend.emailConfirmationStatus.active) {
    currentScreen = 'email_confirm';
  } else if (backend.getProfile()) {
    currentScreen = pendingRoomJoinCode ? 'play' : 'lobby';
  } else {
    currentScreen = 'auth';
  }
  renderCurrent();
}

function renderCurrent(): void {
  cleanupActiveViews();

  if (
    currentScreen !== 'splash' &&
    currentScreen !== 'auth' &&
    currentScreen !== 'email_confirm' &&
    currentScreen !== 'reset_password' &&
    !backend.getProfile()
  ) {
    currentScreen = 'auth';
  }

  switch (currentScreen) {
    case 'splash':
      activeCleanup = renderSplashScreen(appRoot, () => proceedAfterSplash());
      break;
    case 'auth':
      renderAuthScreen(appRoot, actions, pendingRoomJoinCode);
      break;
    case 'email_confirm':
      renderEmailConfirmScreen(appRoot, actions);
      break;
    case 'reset_password':
      renderResetPasswordScreen(appRoot, actions);
      break;
    case 'lobby':
      activeCleanup = renderLobbyScreen(appRoot, actions);
      break;
    case 'play': {
      const code = pendingRoomJoinCode;
      pendingRoomJoinCode = '';
      activeCleanup = renderPlayModeScreen(appRoot, actions, code);
      break;
    }
    case 'army':
      activeCleanup = renderArmyScreen(appRoot, actions);
      break;
    case 'factory':
      activeCleanup = renderFactoryScreen(appRoot, actions);
      break;
    case 'store':
      renderStoreScreen(appRoot, actions);
      break;
    case 'battlepass':
      renderBattlePassScreen(appRoot, actions);
      break;
    case 'standing':
      renderStandingScreen(appRoot, actions);
      break;
    case 'squads':
      renderSquadsScreen(appRoot, actions);
      break;
    case 'friends':
      renderFriendsScreen(appRoot, actions);
      break;
    case 'profile':
      renderProfileScreen(appRoot, actions);
      break;
    case 'settings':
      renderSettingsScreen(appRoot, actions);
      break;
    case 'compatibility':
      renderCompatibilityScreen(appRoot, actions);
      break;
    case 'notifications':
      renderNotificationsScreen(appRoot, actions);
      break;
    case 'results':
      if (lastSummary && lastSaved) {
        renderResultsScreen(appRoot, lastSummary, lastSaved, actions);
      } else {
        currentScreen = 'lobby';
        activeCleanup = renderLobbyScreen(appRoot, actions);
      }
      break;
    case 'battle':
      break;
  }
}

async function bootstrap(): Promise<void> {
  const settings = backend.getSettings();
  soundEngine.configure(settings.masterVolume, settings.sfxVolume, settings.musicVolume);
  nativeBridge.setOrientationMode(settings.orientationMode || 'auto_rotate');

  // Parse dedicated Mobeen Strike AR routes: /auth/confirm, /auth/callback, /auth/reset-password, /room/:code, ?join=CODE
  let cameFromOAuthCallback = false;
  let oauthCallbackRes: { ok: boolean; recovery?: boolean; confirmed?: boolean; error?: string } | null = null;
  try {
    const pathname = window.location.pathname || '/';
    const params = new URLSearchParams(window.location.search);
    const joinParam = params.get('join') || (pathname.startsWith('/room/') ? pathname.split('/')[2] : null);
    if (joinParam && joinParam.trim().length >= 4) {
      pendingRoomJoinCode = joinParam.trim().toUpperCase();
    }
    if (
      pathname.startsWith('/auth/') ||
      params.get('type') === 'recovery' ||
      params.get('type') === 'signup' ||
      params.get('token_hash') ||
      params.get('code') ||
      window.location.hash.includes('type=recovery') ||
      window.location.hash.includes('access_token=') ||
      params.get('error_description') ||
      params.get('error')
    ) {
      cameFromOAuthCallback = true;
      appRoot.innerHTML = `
        <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 35%,#10203d 0%,#060913 78%);padding:20px;">
          <div style="max-width:420px;width:100%;text-align:center;padding:24px;border-radius:16px;border:1px solid rgba(212,166,74,0.45);background:rgba(8,14,26,0.92);">
            <div style="font-size:10px;letter-spacing:2.4px;color:#d4a64a;font-weight:900;">MOBEEN STRIKE AR &bull; AUTHENTICATION</div>
            <div style="font-size:20px;font-weight:900;color:#f8fafc;margin:8px 0;">COMPLETING GOOGLE SIGN-IN...</div>
            <div style="font-size:12px;color:#94a3b8;">Exchanging secure PKCE session token &amp; loading commander profile...</div>
          </div>
        </div>
      `;
      oauthCallbackRes = await backend.handleOAuthCallbackUrl(window.location.href);
      // Clean sensitive ?code= / /auth/callback path from address bar immediately so refresh works cleanly!
      if (window.location.protocol.startsWith('http')) {
        const cleanUrl = pendingRoomJoinCode ? `/?join=${encodeURIComponent(pendingRoomJoinCode)}` : '/';
        window.history.replaceState({}, '', cleanUrl);
      }
    }
  } catch {
    // ignore URL parse errors
  }

  // Listen for Android WhatsApp / App Link room invitations
  nativeBridge.onRoomInvite((roomCode) => {
    pendingRoomJoinCode = roomCode.trim().toUpperCase();
    showToast(`Room Invite received: ${pendingRoomJoinCode}`);
    if (backend.getProfile()) {
      currentScreen = 'play';
      renderCurrent();
    } else if (currentScreen === 'auth') {
      renderCurrent();
    }
  });

  if (cameFromOAuthCallback) {
    await backend.restoreSession();
    sessionReady = true;
    if (backend.isPasswordRecoveryActive) {
      currentScreen = 'reset_password';
    } else if (backend.emailConfirmationStatus.active) {
      currentScreen = 'email_confirm';
    } else if (backend.getProfile()) {
      showToast(`Welcome, ${backend.getProfile()!.display_name}! Signed in successfully.`);
      currentScreen = pendingRoomJoinCode ? 'play' : 'lobby';
    } else {
      if (oauthCallbackRes?.error) {
        showToast(`Sign-in could not complete: ${oauthCallbackRes.error}`);
      }
      currentScreen = 'auth';
    }
    renderCurrent();
  } else {
    currentScreen = backend.isPasswordRecoveryActive
      ? 'reset_password'
      : backend.emailConfirmationStatus.active
      ? 'email_confirm'
      : 'splash';
    renderCurrent();

    await backend.restoreSession();
    sessionReady = true;

    if (backend.isPasswordRecoveryActive && currentScreen !== 'reset_password') {
      currentScreen = 'reset_password';
      renderCurrent();
    } else if (backend.emailConfirmationStatus.active && currentScreen !== 'email_confirm') {
      currentScreen = 'email_confirm';
      renderCurrent();
    }
  }

  backend.subscribe(() => {
    if (backend.isPasswordRecoveryActive && currentScreen !== 'reset_password') {
      currentScreen = 'reset_password';
      renderCurrent();
      return;
    }
    if (backend.emailConfirmationStatus.active && currentScreen !== 'email_confirm') {
      currentScreen = 'email_confirm';
      renderCurrent();
      return;
    }
    if (sessionReady && (currentScreen === 'auth' || currentScreen === 'splash') && backend.getProfile() && !backend.getProfile()!.is_guest) {
      showToast(`Signed in as ${backend.getProfile()!.display_name}!`);
      currentScreen = pendingRoomJoinCode ? 'play' : 'lobby';
      renderCurrent();
    }
  });
}

bootstrap();
