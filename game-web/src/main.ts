// Mobeen Strike AR — Main Application Router & 3D WebGL Lifecycle Manager
// Created & Developed by Sardar Mobeen

import './styles/main.css';
import { soundEngine } from './audio/SoundEngine';
import { backend } from './backend/GameBackend';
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
  renderLobbyScreen,
  renderNotificationsScreen,
  renderPlayModeScreen,
  renderResultsScreen,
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
let currentScreen: ScreenId = 'auth';
let activeEngine: ThreeAREngine | null = null;
let activeCleanup: (() => void) | null = null;
let lastSummary: MatchSummaryPayload3D | null = null;
let lastSaved: MatchRecord | null = null;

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

function renderCurrent(): void {
  cleanupActiveViews();
  if (currentScreen !== 'auth' && !backend.getProfile()) {
    currentScreen = 'auth';
  }

  switch (currentScreen) {
    case 'auth':
      renderAuthScreen(appRoot, actions);
      break;
    case 'lobby':
      activeCleanup = renderLobbyScreen(appRoot, actions);
      break;
    case 'play':
      renderPlayModeScreen(appRoot, actions);
      break;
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
  const restored = await backend.restoreSession();
  currentScreen = restored ? 'lobby' : 'auth';
  renderCurrent();

  backend.subscribe(() => {
    if (currentScreen === 'auth' && backend.getProfile()) {
      showToast('Signed in successfully!');
      currentScreen = 'lobby';
      renderCurrent();
    }
  });
}

bootstrap();
