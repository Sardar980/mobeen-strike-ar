// Mobeen Strike AR — Application Bootstrap & Router
// Created & Developed by Sardar Mobeen

import './styles/main.css';
import { soundEngine } from './audio/SoundEngine';
import { backend } from './backend/GameBackend';
import type { ARCombatEngine, MatchSummaryPayload } from './engine/ARCombatEngine';
import type { MatchLaunchConfig, MatchRecord } from './types/game';
import {
  renderAuthScreen,
  renderCompatibilityScreen,
  renderMainMenuScreen,
  renderResultsScreen,
  type AppActions,
} from './ui/AuthAndMenuScreens';
import {
  mountBattleScreen,
  renderArsenalScreen,
  renderMissionsScreen,
  renderSurvivalScreen,
} from './ui/GameplayScreens';
import { type ScreenId, showToast } from './ui/helpers';
import {
  renderFriendsScreen,
  renderLeaderboardScreen,
  renderMultiplayerScreen,
  renderProfileScreen,
  renderSettingsScreen,
} from './ui/SocialAndProfileScreens';

const appRoot = document.getElementById('app')!;
let currentScreen: ScreenId = 'auth';
let activeEngine: ARCombatEngine | null = null;
let lastSummary: MatchSummaryPayload | null = null;
let lastSavedMatch: MatchRecord | null = null;

function stopBattleIfActive(): void {
  if (activeEngine) {
    activeEngine.stop(true);
    activeEngine = null;
  }
}

const actions: AppActions = {
  navigate(screen: ScreenId) {
    stopBattleIfActive();
    currentScreen = screen;
    renderCurrent();
  },

  launchMatch(config: MatchLaunchConfig) {
    stopBattleIfActive();
    currentScreen = 'battle';
    activeEngine = mountBattleScreen(
      appRoot,
      config,
      async (summary) => {
        activeEngine = null;
        lastSummary = summary;
        const saved = await backend.submitMatchResult({
          room_id: summary.config.room?.id || null,
          game_mode: summary.config.mode,
          is_multiplayer: Boolean(summary.config.room),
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
        lastSavedMatch = saved;
        currentScreen = 'results';
        renderCurrent();
      },
      () => {
        // handled by finishEarly -> onComplete
      }
    );
  },

  refresh() {
    renderCurrent();
  },
};

function renderCurrent(): void {
  if (currentScreen !== 'auth' && !backend.getProfile()) {
    currentScreen = 'auth';
  }

  switch (currentScreen) {
    case 'auth':
      renderAuthScreen(appRoot, actions);
      break;
    case 'menu':
      renderMainMenuScreen(appRoot, actions);
      break;
    case 'arsenal':
      renderArsenalScreen(appRoot, actions);
      break;
    case 'missions':
      renderMissionsScreen(appRoot, actions);
      break;
    case 'survival':
      renderSurvivalScreen(appRoot, actions);
      break;
    case 'multiplayer':
      renderMultiplayerScreen(appRoot, actions);
      break;
    case 'friends':
      renderFriendsScreen(appRoot, actions);
      break;
    case 'profile':
      renderProfileScreen(appRoot, actions);
      break;
    case 'leaderboards':
      renderLeaderboardScreen(appRoot, actions);
      break;
    case 'settings':
      renderSettingsScreen(appRoot, actions);
      break;
    case 'compatibility':
      renderCompatibilityScreen(appRoot, actions);
      break;
    case 'results':
      if (lastSummary && lastSavedMatch) {
        renderResultsScreen(appRoot, lastSummary, lastSavedMatch, actions);
      } else {
        currentScreen = 'menu';
        renderMainMenuScreen(appRoot, actions);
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
  currentScreen = restored ? 'menu' : 'auth';
  renderCurrent();

  // Auto-navigate to menu if OAuth deep-link signs the user in while on Auth screen
  backend.subscribe(() => {
    if (currentScreen === 'auth' && backend.getProfile()) {
      showToast('Signed in via Google OAuth!');
      currentScreen = 'menu';
      renderCurrent();
    }
  });
}

bootstrap();
