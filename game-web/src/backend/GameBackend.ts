// Mobeen Strike AR — Unified Live Supabase (msar_*) + 100% Offline Guest Backend
// Created & Developed by Sardar Mobeen
// Uses ONLY public URL + publishable key (never embeds service_role or OAuth secrets).

import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import {
  BATTLE_PASS_REWARDS,
  DEFAULT_CHALLENGES,
  EQUIPMENT,
  STORE_BUNDLES,
  WEAPONS,
} from '../data/catalog';
import { getAttachmentById } from '../data/gunsmithCatalog';
import { nativeBridge } from '../native/NativeBridge';
import type {
  AbilityId,
  ArModeType,
  ChallengeRecord,
  CharacterId,
  CompanionId,
  FriendEntry,
  GameSettings,
  GrenadeId,
  InventoryItemState,
  LoadoutPreset,
  MatchRecord,
  MissionProgressRecord,
  NotificationItem,
  PlayerProfile,
  RarityTier,
  RewardHistoryEntry,
  SquadInfo,
  StoreTransaction,
  TacticalId,
  WeaponCustomization,
  WeaponId,
} from '../types/game';

// Dedicated Mobeen Strike AR v6.0.0 public Supabase & Web Auth endpoints (100% isolated from any other app)
export const DEFAULT_PUBLIC_SUPABASE_URL = 'https://zescjawpvuxahinvwpcr.supabase.co';
export const DEFAULT_PUBLIC_SUPABASE_KEY = 'sb_publishable_Gr80T4PPHqUb91jUnb1uyQ_kFyl72gF';
export const APP_WEB_ORIGIN = 'https://mobeen-strike-ar.vercel.app';
export const APP_AUTH_URLS = {
  androidCallback: 'com.sardarmobeen.mobeenstrikear://auth/callback',
  webCallback: `${APP_WEB_ORIGIN}/auth/callback`,
  emailConfirm: `${APP_WEB_ORIGIN}/auth/confirm`,
  passwordReset: `${APP_WEB_ORIGIN}/auth/reset-password`,
};

const STORAGE_KEYS = {
  cloudConfig: 'msar_cloud_config_v5',
  localState: 'msar_local_state_v2',
  settings: 'msar_settings_v2',
};

export interface CloudConfig {
  url: string;
  anonKey: string;
}

export interface LocalGameState {
  profile: PlayerProfile | null;
  inventory: InventoryItemState[];
  loadouts: LoadoutPreset[];
  activeLoadoutIndex: number;
  missions: Record<string, MissionProgressRecord>;
  matches: MatchRecord[];
  rewards: RewardHistoryEntry[];
  transactions: StoreTransaction[];
  claimedBattlePassTiers: number[];
  challenges: ChallengeRecord[];
  notifications: NotificationItem[];
  friends: FriendEntry[];
  blockedIds: string[];
  mySquad: SquadInfo | null;
}

export const DEFAULT_SETTINGS: GameSettings = {
  graphics: 'auto',
  fpsLimit: 'auto',
  textureQuality: 'medium',
  shadowQuality: 'low',
  effectsQuality: 'medium',
  resolutionScale: 1.0,
  dynamicResolution: true,
  batterySaver: false,
  cameraQuality: 'high',
  cameraMode: 'fp',
  masterVolume: 0.85,
  sfxVolume: 0.9,
  weaponVolume: 0.92,
  ambientVolume: 0.65,
  musicVolume: 0.25,
  voiceVolume: 0.8,
  voiceChatMode: 'muted',
  hapticsEnabled: true,
  hapticsIntensity: 'medium',
  crosshairStyle: 'tactical_cross',
  crosshairColor: '#00f0ff',
  crosshairSize: 1.15,
  cameraSensitivity: 1.0,
  aimSensitivity: 1.0,
  adsSensitivity: 0.72,
  invertY: false,
  autoReload: true,
  gyroEnabled: true,
  orientationMode: 'auto_rotate',
  hudLayout: 'standard',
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
  buttonSize: 1.0,
  leftHanded: false,
  autoRotation: true,
  autoPickup: true,
  rememberMe: true,
  hudOpacity: 0.92,
  colorblindMode: 'default',
  language: 'en',
  showCoverOverlay: true,
  minimapNorthUp: false,
  safePlayAcknowledged: false,
  displayRefreshRateHz: 60,
  equippedEmotes: ['salute', 'wave', 'tactical_point', 'celebrate', 'weapon_check', 'group_salute'],
};

function randomCode(prefix: string, len: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = prefix;
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export function computeLevelFromXp(xp: number): number {
  return Math.max(1, Math.floor(Math.sqrt(Math.max(0, xp) / 180)) + 1);
}

export function computeRankTier(points: number): string {
  if (points >= 3200) return 'Apex Legend';
  if (points >= 2600) return 'Cyber Master';
  if (points >= 2100) return 'Diamond I';
  if (points >= 1750) return 'Platinum I';
  if (points >= 1450) return 'Gold I';
  if (points >= 1200) return 'Silver I';
  return 'Bronze I';
}

function createStarterInventory(): InventoryItemState[] {
  return [
    // Slot 1 — Primary (Pistols)
    { item_type: 'primary', item_id: 'glock_17', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'primary' },
    { item_type: 'primary', item_id: 'viper_pistol', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    // Slot 2 — Secondary (Main Guns: Rifles, SMGs, Shotguns, Snipers)
    { item_type: 'secondary', item_id: 'm4a1', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'secondary' },
    { item_type: 'secondary', item_id: 'vanguard_plasma', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    // Slot 3 — Tertiary (Grenades & Tactical Equipment)
    { item_type: 'tactical', item_id: 'shield_device', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'tactical' },
    { item_type: 'grenade', item_id: 'frag_grenade', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'grenade' },
    { item_type: 'grenade', item_id: 'smoke_grenade', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    { item_type: 'grenade', item_id: 'training_grenade', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    { item_type: 'grenade', item_id: 'energy_grenade', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    // Functional Armor, Helmet, Backpack & Holster starters
    { item_type: 'armor_vest', item_id: 'light_vest', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'armor_vest' },
    { item_type: 'helmet_tier', item_id: 'helmet_lv1', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'helmet_tier' },
    { item_type: 'backpack_tier', item_id: 'pack_small', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'backpack_tier' },
    { item_type: 'holster_type', item_id: 'standard_holster', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'holster_type' },
    // Character, Skins, Vehicle & Companion
    { item_type: 'character', item_id: 'vanguard_ops', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'character' },
    { item_type: 'skin', item_id: 'obsidian_neon', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'armor_skin' },
    { item_type: 'jacket', item_id: 'field_olive', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'jacket' },
    { item_type: 'outfit', item_id: 'ranger_bdu', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'outfit' },
    { item_type: 'mask', item_id: 'balaclava_black', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'mask' },
    { item_type: 'backpack', item_id: 'assault_pack', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'backpack' },
    { item_type: 'weapon_skin', item_id: 'black_tactical', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    { item_type: 'weapon_skin', item_id: 'matte_black', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    { item_type: 'weapon_skin', item_id: 'tactical_alloy', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    { item_type: 'drone_skin', item_id: 'factory_steel', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {} },
    { item_type: 'vehicle_skin', item_id: 'nato_olive', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'vehicle_skin' },
    { item_type: 'companion', item_id: 'scout_orb', rarity: 'common', upgrade_level: 1, mastery_xp: 0, custom_config: {}, equipped_slot: 'companion' },
  ];
}

function createStarterLoadouts(): LoadoutPreset[] {
  return [
    { name: 'Alpha Tactical', primary: 'glock_17', secondary: 'm4a1', special: 'm4a1', tactical: 'shield_device', grenade: 'frag_grenade', character: 'vanguard_ops' },
    { name: 'Spec-Ops Recon', primary: 'viper_pistol', secondary: 'vanguard_plasma', special: 'm4a1', tactical: 'shield_device', grenade: 'smoke_grenade', character: 'vanguard_ops' },
    { name: 'Open-World Siege', primary: 'glock_17', secondary: 'm4a1', special: 'vanguard_plasma', tactical: 'shield_device', grenade: 'frag_grenade', character: 'vanguard_ops' },
  ];
}

function createDefaultProfile(username?: string, id?: string, isGuest = true): PlayerProfile {
  const uid = id || `guest_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const uname = (username || `Striker_${Math.floor(1000 + Math.random() * 9000)}`).replace(/[^a-zA-Z0-9_]/g, '').slice(0, 20) || 'Striker01';
  return {
    id: uid,
    player_code: randomCode('MS-', 6),
    username: uname,
    full_name: uname,
    display_name: uname,
    country_code: 'PK',
    avatar_id: 'cyber_striker',
    character_id: 'vanguard_ops',
    operator_gender: 'male',
    skin_tone: 'tan',
    hairstyle: 'tactical_fade',
    armor_skin: 'obsidian_neon',
    jacket_skin: 'field_olive',
    outfit_skin: 'ranger_bdu',
    helmet_skin: 'vanguard_visor',
    mask_skin: 'balaclava_black',
    backpack_skin: 'assault_pack',
    gloves_skin: 'carbon_grip',
    boots_skin: 'combat_black',
    knee_pads_skin: 'tactical_hard',
    shoulder_gear_skin: 'molle_pads',
    belt_skin: 'duty_rig',
    armor_vest: 'light_vest',
    helmet_tier: 'helmet_lv1',
    backpack_tier: 'pack_small',
    holster_type: 'standard_holster',
    drone_skin: 'factory_steel',
    vehicle_skin: 'nato_olive',
    title: 'Rookie Striker',
    badge: 'starter_bolt',
    squad_id: null,
    squad_name: null,
    squad_tag: null,
    is_guest: isGuest,
    email: null,
    email_verified: false,
    google_linked: false,
    level: 1,
    xp: 0,
    coins: 900,
    diamonds: 50,
    platinum: 25,
    battle_pass_xp: 0,
    battle_pass_tier: 1,
    daily_login_streak: 1,
    last_daily_claim_date: null,
    rank_points: 1000,
    rank_tier: 'Bronze I',
    wins: 0,
    losses: 0,
    draws: 0,
    matches_played: 0,
    kills: 0,
    deaths: 0,
    shots_fired: 0,
    shots_hit: 0,
    precision_hits: 0,
    win_streak: 0,
    best_win_streak: 0,
    total_play_seconds: 0,
    armor_level: 1,
    shield_level: 1,
    active_companion: 'scout_orb',
    online_status: 'online',
    privacy_settings: {
      profileVisibility: 'public',
      showOnline: true,
      allowFriendRequests: true,
      allowInvites: true,
      showMatchHistory: true,
      safePlayParentalLock: false,
    },
    alert_settings: {
      matchInvites: true,
      friendRequests: true,
      dailyRewards: true,
      missionReminders: true,
      squadAlerts: true,
      events: true,
    },
  };
}

export class GameBackend {
  private supabase: SupabaseClient | null = null;
  private cloudConfig: CloudConfig = { url: DEFAULT_PUBLIC_SUPABASE_URL, anonKey: DEFAULT_PUBLIC_SUPABASE_KEY };
  private state: LocalGameState;
  private settings: GameSettings;
  private listeners = new Set<() => void>();

  constructor() {
    this.settings = this.loadSettings();
    this.state = this.loadLocalState();
    this.initCloudClient();
    this.bindOAuthDeepLink();
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    this.saveLocalState();
    this.listeners.forEach((fn) => fn());
  }

  get client(): SupabaseClient | null {
    return this.supabase;
  }

  get isCloudConnected(): boolean {
    return this.supabase !== null;
  }

  get isSignedInCloud(): boolean {
    return this.supabase !== null && Boolean(this.state.profile && !this.state.profile.is_guest);
  }

  getCloudConfig(): CloudConfig {
    return { ...this.cloudConfig };
  }

  setCloudConfig(url: string, anonKey: string): { ok: boolean; error?: string } {
    const cleanUrl = url.trim().replace(/\/+$/, '');
    const cleanKey = anonKey.trim();
    if (!cleanUrl || !cleanKey) {
      localStorage.removeItem(STORAGE_KEYS.cloudConfig);
      this.cloudConfig = { url: DEFAULT_PUBLIC_SUPABASE_URL, anonKey: DEFAULT_PUBLIC_SUPABASE_KEY };
      this.initCloudClient();
      this.emit();
      return { ok: true };
    }
    if (!cleanUrl.startsWith('https://')) return { ok: false, error: 'Supabase URL must start with https://' };
    if (cleanKey.includes('service_role') || cleanKey.startsWith('sb_secret_')) {
      return { ok: false, error: 'Security block: never enter a service_role or secret key in the client app.' };
    }
    this.cloudConfig = { url: cleanUrl, anonKey: cleanKey };
    localStorage.setItem(STORAGE_KEYS.cloudConfig, JSON.stringify(this.cloudConfig));
    this.initCloudClient();
    this.emit();
    return { ok: true };
  }

  private initCloudClient(): void {
    const buildCfg = nativeBridge.getBuildSupabaseConfig();
    let savedCfg: Partial<CloudConfig> = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cloudConfig);
      if (raw) savedCfg = JSON.parse(raw);
    } catch {
      // ignore
    }
    const url = savedCfg.url || buildCfg.url || DEFAULT_PUBLIC_SUPABASE_URL;
    const anonKey = savedCfg.anonKey || buildCfg.anonKey || DEFAULT_PUBLIC_SUPABASE_KEY;
    this.cloudConfig = { url, anonKey };

    if (url && anonKey) {
      const usePersist = this.settings.rememberMe !== false;
      const authStorage =
        typeof window !== 'undefined'
          ? usePersist
            ? window.localStorage
            : window.sessionStorage
          : undefined;
      this.supabase = createClient(url, anonKey, {
        auth: {
          persistSession: true,
          storage: authStorage,
          autoRefreshToken: true,
          detectSessionInUrl: false,
          flowType: 'pkce',
        },
        realtime: { params: { eventsPerSecond: 20 } },
      });
    } else {
      this.supabase = null;
    }
  }

  setRememberMe(enabled: boolean): void {
    this.settings.rememberMe = enabled;
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(this.settings));
    this.initCloudClient();
    this.emit();
  }

  private bindOAuthDeepLink(): void {
    nativeBridge.onOAuthCallback(async (callbackUrl) => {
      await this.handleOAuthCallbackUrl(callbackUrl);
    });
    // Auto-refresh Supabase Auth session whenever returning to Mobeen Strike AR from Chrome/Gmail
    nativeBridge.onAppResumed(async () => {
      if (!this.supabase) return;
      try {
        await this.supabase.auth.refreshSession();
        const { data } = await this.supabase.auth.getUser();
        if (data.user) {
          await this.hydrateFromCloudUser(data.user);
          this.emit();
        }
      } catch {
        // Offline or guest mode — ignore silently
      }
    });
  }

  private passwordRecoveryMode = false;
  private passwordRecoveryError: string | null = null;
  private emailConfirmState: { active: boolean; ok: boolean; message: string } = { active: false, ok: false, message: '' };
  private lastOAuthError: string | null = null;
  private lastResetSentMs = 0;
  private lastSignupSentMs = 0;

  get isPasswordRecoveryActive(): boolean {
    return this.passwordRecoveryMode;
  }

  get recoveryError(): string | null {
    return this.passwordRecoveryError;
  }

  get emailConfirmationStatus(): { active: boolean; ok: boolean; message: string } {
    return this.emailConfirmState;
  }

  get oauthError(): string | null {
    return this.lastOAuthError;
  }

  clearOAuthError(): void {
    this.lastOAuthError = null;
  }

  clearEmailConfirmation(): void {
    this.emailConfirmState = { active: false, ok: false, message: '' };
    this.emit();
  }

  clearPasswordRecovery(): void {
    this.passwordRecoveryMode = false;
    this.passwordRecoveryError = null;
    this.emit();
  }

  async handleOAuthCallbackUrl(callbackUrl: string): Promise<{ ok: boolean; recovery?: boolean; confirmed?: boolean; isNewAccount?: boolean; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Cloud client unavailable' };
    this.lastOAuthError = null;
    try {
      const parsed = new URL(callbackUrl);
      const code = parsed.searchParams.get('code');
      const tokenHash = parsed.searchParams.get('token_hash');
      const otpType = parsed.searchParams.get('type') as 'signup' | 'email' | 'recovery' | 'magiclink' | null;
      const errDesc = parsed.searchParams.get('error_description') || parsed.searchParams.get('error');
      const isRecovery =
        otpType === 'recovery' ||
        parsed.hash.includes('type=recovery') ||
        parsed.pathname.includes('reset');
      const isEmailConfirm =
        parsed.pathname.includes('/auth/confirm') ||
        otpType === 'signup' ||
        otpType === 'email' ||
        parsed.hash.includes('type=signup');

      if (errDesc) {
        const cleanErr = decodeURIComponent(errDesc.replace(/\+/g, ' '));
        this.lastOAuthError = cleanErr;
        if (isRecovery || cleanErr.toLowerCase().includes('expired') || cleanErr.toLowerCase().includes('otp')) {
          if (isEmailConfirm) {
            this.emailConfirmState = { active: true, ok: false, message: cleanErr };
          } else {
            this.passwordRecoveryMode = true;
            this.passwordRecoveryError = cleanErr;
          }
          this.emit();
        }
        return { ok: false, recovery: isRecovery, confirmed: false, error: cleanErr };
      }

      if (tokenHash && otpType) {
        const { data, error } = await this.supabase.auth.verifyOtp({ token_hash: tokenHash, type: otpType });
        if (error) {
          this.lastOAuthError = error.message;
          if (isRecovery) {
            this.passwordRecoveryMode = true;
            this.passwordRecoveryError = error.message;
          } else {
            this.emailConfirmState = { active: true, ok: false, message: error.message };
          }
          this.emit();
          return { ok: false, recovery: isRecovery, error: error.message };
        }
        if (isRecovery) {
          this.passwordRecoveryMode = true;
          this.passwordRecoveryError = null;
          this.emit();
          return { ok: true, recovery: true };
        }
        if (data.user) await this.hydrateFromCloudUser(data.user);
        this.emailConfirmState = {
          active: true,
          ok: true,
          message: 'Your Mobeen Strike AR account email has been verified! Return to the app to deploy.',
        };
        this.emit();
        return { ok: true, confirmed: true };
      }

      if (code) {
        const { data, error } = await this.supabase.auth.exchangeCodeForSession(code);
        let authUser = data?.user || null;
        if (error) {
          // If PKCE code was already exchanged in a prior tick, check existing valid session before failing
          const { data: sessData } = await this.supabase.auth.getSession();
          if (sessData?.session?.user) {
            authUser = sessData.session.user;
          } else {
            this.lastOAuthError = error.message;
            if (isRecovery) {
              this.passwordRecoveryMode = true;
              this.passwordRecoveryError = error.message;
            } else if (isEmailConfirm) {
              this.emailConfirmState = { active: true, ok: false, message: error.message };
            }
            this.emit();
            return { ok: false, recovery: isRecovery, error: error.message };
          }
        }
        if (isRecovery) {
          this.passwordRecoveryMode = true;
          this.passwordRecoveryError = null;
          this.emit();
          return { ok: true, recovery: true };
        }
        if (authUser) {
          const existedBefore = this.state.profile?.id === authUser.id && !this.state.profile.is_guest;
          await this.hydrateFromCloudUser(authUser);
          if (isEmailConfirm) {
            this.emailConfirmState = {
              active: true,
              ok: true,
              message: `Account verified for ${authUser.email || 'Commander'}! Tap Open Mobeen Strike AR below.`,
            };
          }
          this.emit();
          return { ok: true, confirmed: isEmailConfirm, isNewAccount: !existedBefore };
        }
      }

      if (parsed.hash && parsed.hash.includes('access_token=')) {
        const hashParams = new URLSearchParams(parsed.hash.slice(1));
        const access_token = hashParams.get('access_token');
        const refresh_token = hashParams.get('refresh_token');
        if (access_token && refresh_token) {
          const { data, error } = await this.supabase.auth.setSession({ access_token, refresh_token });
          if (error) return { ok: false, error: error.message };
          if (isRecovery) {
            this.passwordRecoveryMode = true;
            this.passwordRecoveryError = null;
            this.emit();
            return { ok: true, recovery: true };
          }
          if (data.user) {
            await this.hydrateFromCloudUser(data.user);
            if (isEmailConfirm) {
              this.emailConfirmState = {
                active: true,
                ok: true,
                message: `Email verified for ${data.user.email || 'Commander'}! You can now open Mobeen Strike AR.`,
              };
            }
            this.emit();
            return { ok: true, confirmed: isEmailConfirm };
          }
        }
      }
      if (isEmailConfirm) {
        this.emailConfirmState = {
          active: true,
          ok: true,
          message: 'Email verification link opened. Sign in inside Mobeen Strike AR using your registered email and password.',
        };
        this.emit();
        return { ok: true, confirmed: true };
      }
      return { ok: false, error: 'Callback contained no authorization code' };
    } catch (e) {
      return { ok: false, error: (e as Error).message };
    }
  }

  async restoreSession(): Promise<PlayerProfile | null> {
    if (this.supabase) {
      this.supabase.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') {
          this.passwordRecoveryMode = true;
          this.passwordRecoveryError = null;
          this.emit();
        }
      });

      try {
        if (
          typeof window !== 'undefined' &&
          (window.location.search.includes('code=') ||
            window.location.hash.includes('access_token=') ||
            window.location.search.includes('error=') ||
            window.location.hash.includes('type=recovery'))
        ) {
          await this.handleOAuthCallbackUrl(window.location.href);
          if (this.passwordRecoveryMode) return null;
        }
        const { data } = await this.supabase.auth.getUser();
        if (data.user) {
          await this.hydrateFromCloudUser(data.user);
          this.emit();
          return this.state.profile;
        }
      } catch {
        // Offline — preserve local guest session cleanly
      }
    }
    return this.state.profile;
  }

  private async hydrateFromCloudUser(user: User): Promise<void> {
    if (!this.supabase) return;
    const prevGuest = this.state.profile?.is_guest ? { ...this.state.profile } : null;
    const prevGuestInv = prevGuest ? [...this.state.inventory] : [];
    const isGoogle = Boolean(user.app_metadata?.provider === 'google' || user.identities?.some((i) => i.provider === 'google'));

    let existing: Record<string, unknown> | null = null;
    let dbSchemaReady = true;
    try {
      const res = await this.supabase
        .from('msar_profiles')
        .select('*, msar_squads(name, tag)')
        .eq('id', user.id)
        .maybeSingle();
      if (res.error) {
        dbSchemaReady = false;
      } else {
        existing = res.data as Record<string, unknown> | null;
      }
    } catch {
      dbSchemaReady = false;
    }

    if (existing) {
      const sq = existing.msar_squads as { name?: string; tag?: string } | null;
      const migratedNonces: string[] = Array.isArray(existing.guest_migrated_nonces) ? (existing.guest_migrated_nonces as string[]) : [];
      const canMigrateGuest = Boolean(prevGuest && prevGuest.id && !migratedNonces.includes(prevGuest.id) && (prevGuest.xp > 0 || prevGuest.coins > 900));

      const mergedCoins = canMigrateGuest ? Number(existing.coins) + Math.max(0, prevGuest!.coins - 900) : Number(existing.coins);
      const mergedXp = canMigrateGuest ? Number(existing.xp) + prevGuest!.xp : Number(existing.xp);

      this.state.profile = {
        ...createDefaultProfile(String(existing.username || 'Striker'), user.id, false),
        ...(existing as unknown as Partial<PlayerProfile>),
        coins: mergedCoins,
        diamonds: Number(existing.diamonds ?? 50),
        xp: mergedXp,
        level: computeLevelFromXp(mergedXp),
        squad_name: sq?.name || null,
        squad_tag: sq?.tag || null,
        email: user.email || null,
        email_verified: Boolean(user.email_confirmed_at),
        google_linked: isGoogle,
        is_guest: false,
      };

      if (canMigrateGuest) {
        await this.supabase
          .from('msar_profiles')
          .update({
            xp: mergedXp,
            coins: mergedCoins,
            level: computeLevelFromXp(mergedXp),
            guest_migrated_nonces: [...migratedNonces, prevGuest!.id],
            updated_at: new Date().toISOString(),
          })
          .eq('id', user.id);
      }
    } else {
      const baseName = (
        prevGuest?.username ||
        (user.user_metadata?.username as string) ||
        (user.user_metadata?.full_name as string) ||
        user.email?.split('@')[0] ||
        'Striker'
      )
        .replace(/[^a-zA-Z0-9_]/g, '')
        .slice(0, 15);
      const uniqueUsername = `${baseName.length >= 3 ? baseName : 'Striker'}_${user.id.slice(0, 5)}`;
      const fresh = createDefaultProfile(uniqueUsername, user.id, false);
      fresh.full_name = (user.user_metadata?.full_name as string) || prevGuest?.full_name || uniqueUsername;
      fresh.display_name = (user.user_metadata?.full_name as string) || prevGuest?.display_name || uniqueUsername;
      fresh.avatar_url = (user.user_metadata?.avatar_url as string) || null;
      fresh.email = user.email || null;
      fresh.email_verified = Boolean(user.email_confirmed_at);
      fresh.google_linked = isGoogle;
      if (prevGuest) {
        fresh.xp = prevGuest.xp;
        fresh.level = computeLevelFromXp(prevGuest.xp);
        fresh.coins = Math.max(fresh.coins, prevGuest.coins);
        fresh.wins = prevGuest.wins;
        fresh.kills = prevGuest.kills;
        fresh.matches_played = prevGuest.matches_played;
      }

      if (dbSchemaReady) {
        try {
          await this.supabase.from('msar_profiles').upsert({
            id: user.id,
            player_code: fresh.player_code,
            username: fresh.username,
            full_name: fresh.full_name,
            display_name: fresh.display_name,
            avatar_url: fresh.avatar_url,
            country_code: fresh.country_code,
            level: fresh.level,
            xp: fresh.xp,
            coins: fresh.coins,
            diamonds: fresh.diamonds,
            wins: fresh.wins,
            kills: fresh.kills,
            matches_played: fresh.matches_played,
            guest_migrated_nonces: prevGuest ? [prevGuest.id] : [],
            is_guest: false,
            online_status: 'online',
          });
          const starterAndGuest = prevGuestInv.length > 0 ? prevGuestInv : createStarterInventory();
          for (const item of starterAndGuest) {
            await this.supabase.from('msar_inventory').upsert(
              { user_id: user.id, ...item },
              { onConflict: 'user_id,item_type,item_id' }
            );
          }
        } catch {
          // Schema migration not yet applied on fresh Supabase project — continue with Auth session + local cache
        }
      }
      this.state.profile = fresh;
    }

    if (dbSchemaReady) {
      try {
        const [invRes, misRes, bpRes, matRes, txRes] = await Promise.all([
          this.supabase.from('msar_inventory').select('*').eq('user_id', user.id),
          this.supabase.from('msar_mission_progress').select('*').eq('user_id', user.id),
          this.supabase.from('msar_battle_pass_claims').select('tier').eq('user_id', user.id),
          this.supabase
            .from('msar_match_participants')
            .select('*, msar_matches(game_mode, is_multiplayer, is_ranked, ar_mode, duration_seconds, server_validated, metadata)')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(25),
          this.supabase.from('msar_transactions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(30),
        ]);

        if (invRes.data && invRes.data.length > 0) this.state.inventory = invRes.data as InventoryItemState[];
        if (misRes.data) {
          const mMap: Record<string, MissionProgressRecord> = {};
          for (const row of misRes.data) mMap[row.mission_id] = row as MissionProgressRecord;
          this.state.missions = mMap;
        }
        if (bpRes.data) this.state.claimedBattlePassTiers = bpRes.data.map((r) => Number(r.tier));
        if (txRes.data) this.state.transactions = txRes.data as StoreTransaction[];
        if (matRes.data) {
          this.state.matches = matRes.data.map((row: Record<string, unknown>) => {
            const m = (row.msar_matches || {}) as Record<string, unknown>;
            const extra = (m.metadata || {}) as Record<string, unknown>;
            return {
              id: String(row.match_id || row.id),
              game_mode: String(m.game_mode || 'solo'),
              is_multiplayer: Boolean(m.is_multiplayer),
              is_ranked: Boolean(m.is_ranked),
              ar_mode: (m.ar_mode as ArModeType) || 'estimated_vision',
              duration_seconds: Number(m.duration_seconds || 0),
              outcome: (row.outcome as 'win' | 'loss' | 'draw') || 'win',
              kills: Number(row.kills || 0),
              deaths: Number(row.deaths || 0),
              shots_fired: Number(row.shots_fired || 0),
              shots_hit: Number(row.shots_hit || 0),
              precision_hits: Number(row.precision_hits || 0),
              accuracy: Number(row.accuracy || 0),
              damage_dealt: Number(row.damage_dealt || 0),
              xp_earned: Number(row.xp_earned || 0),
              coins_earned: Number(row.coins_earned || 0),
              rank_delta: Number(row.rank_delta || 0),
              server_validated: Boolean(m.server_validated),
              mission_id: (extra.mission_id as string) || null,
              waves_cleared: Number(extra.waves_cleared || 0),
              boss_defeated: Boolean(extra.boss_defeated),
              opponents: Array.isArray(row.opponents) ? (row.opponents as MatchRecord['opponents']) : [],
              created_at: String(row.created_at || new Date().toISOString()),
            };
          });
        }
        await this.supabase.from('msar_profiles').update({ online_status: 'online', last_seen_at: new Date().toISOString() }).eq('id', user.id);
      } catch {
        // Resilient fallback if tables are pending SQL execution
      }
    }

    this.ensureStarterInventoryPresent();
    this.pushLocalNotification('system', 'Cloud Account Synced', `Welcome back, ${this.state.profile?.display_name}!`);
  }

  // -------------------- AUTHENTICATION --------------------

  async signInWithGoogle(): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Cloud backend not configured.' };
    const redirectTo = nativeBridge.isAndroid ? APP_AUTH_URLS.androidCallback : APP_AUTH_URLS.webCallback;

    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        skipBrowserRedirect: nativeBridge.isAndroid,
        queryParams: { prompt: 'select_account', access_type: 'offline' },
      },
    });
    if (error) return { ok: false, error: error.message };
    if (data?.url && nativeBridge.isAndroid) nativeBridge.openExternalAuthUrl(data.url);
    return { ok: true, message: 'Opening Google Sign-In for Mobeen Strike AR...' };
  }

  async signInEmail(email: string, password: string, rememberMe?: boolean): Promise<{ ok: boolean; error?: string }> {
    if (typeof rememberMe === 'boolean' && rememberMe !== this.settings.rememberMe) {
      this.setRememberMe(rememberMe);
    }
    if (!this.supabase) return { ok: false, error: 'Cloud backend not configured.' };
    const { data, error } = await this.supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return { ok: false, error: error.message };
    if (data.user) {
      await this.hydrateFromCloudUser(data.user);
      this.emit();
    }
    return { ok: true };
  }

  private formatAuthEmailError(rawMsg: string): string {
    const low = rawMsg.toLowerCase();
    if (low.includes('rate limit') || low.includes('too many') || low.includes('429')) {
      return 'Email rate limit reached on Supabase built-in mailer (max 2–4 emails/hr). Wait a few minutes or configure Custom SMTP in Supabase Dashboard → Authentication → SMTP Settings. Google Sign-In works without email rate limits.';
    }
    return rawMsg;
  }

  async signUpEmail(
    email: string,
    password: string,
    username: string,
    fullName?: string
  ): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Cloud backend not configured.' };
    const clean = username.trim().replace(/[^a-zA-Z0-9_]/g, '').slice(0, 20);
    if (clean.length < 3) return { ok: false, error: 'Username must be at least 3 letters/numbers.' };
    const cleanFullName = (fullName || clean).trim().slice(0, 48);

    // Duplicate username check when msar_profiles table is active
    try {
      const { data: taken } = await this.supabase
        .from('msar_profiles')
        .select('id')
        .ilike('username', clean)
        .maybeSingle();
      if (taken) {
        return { ok: false, error: `Username "${clean}" is already taken. Choose another callsign.` };
      }
    } catch {
      // Table not migrated yet — Supabase Auth will still prevent duplicate emails
    }

    const now = Date.now();
    const waitMs = 60_000 - (now - this.lastSignupSentMs);
    if (waitMs > 0) {
      return { ok: false, error: `Please wait ${Math.ceil(waitMs / 1000)}s before sending another verification email.` };
    }

    const { data, error } = await this.supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: clean, full_name: cleanFullName, app_name: 'Mobeen Strike AR' },
        emailRedirectTo: APP_AUTH_URLS.emailConfirm,
      },
    });
    if (error) return { ok: false, error: this.formatAuthEmailError(error.message) };
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      return { ok: false, error: 'An account with this email already exists. Try signing in or using Forgot Password.' };
    }
    this.lastSignupSentMs = now;
    if (data.user && data.session) {
      await this.hydrateFromCloudUser(data.user);
      this.emit();
      return { ok: true, message: 'Account created & signed in!' };
    }
    return { ok: true, message: 'Verification email sent! Open the link in your inbox, then tap Open Mobeen Strike AR.' };
  }

  async resendVerificationEmail(email: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Cloud backend not configured.' };
    const now = Date.now();
    const waitMs = 60_000 - (now - this.lastSignupSentMs);
    if (waitMs > 0) {
      return { ok: false, error: `Please wait ${Math.ceil(waitMs / 1000)}s before resending confirmation.` };
    }
    const { error } = await this.supabase.auth.resend({
      type: 'signup',
      email: email.trim(),
      options: { emailRedirectTo: APP_AUTH_URLS.emailConfirm },
    });
    if (error) return { ok: false, error: this.formatAuthEmailError(error.message) };
    this.lastSignupSentMs = now;
    return { ok: true, message: 'Verification email re-sent! Check Inbox & Spam.' };
  }

  async signInGuest(nickname?: string): Promise<{ ok: boolean; message?: string }> {
    if (!this.state.profile || !this.state.profile.is_guest) {
      this.state.profile = createDefaultProfile(nickname?.trim() || undefined, undefined, true);
    }
    this.emit();
    return {
      ok: true,
      message: 'Offline Guest Mode active — full Solo 3D AR, Army, Factory & Tactical Points work offline and safely merge once when linked.',
    };
  }

  async linkGuestWithEmail(email: string, password: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    const uname = this.state.profile?.username || 'Striker';
    return this.signUpEmail(email, password, uname);
  }

  async resetPassword(email: string): Promise<{ ok: boolean; message?: string; error?: string; cooldownSec?: number }> {
    if (!this.supabase) return { ok: false, error: 'Cloud backend not configured.' };
    const now = Date.now();
    const waitMs = 60_000 - (now - this.lastResetSentMs);
    if (waitMs > 0) {
      return { ok: false, error: `Please wait ${Math.ceil(waitMs / 1000)}s before resending a reset link.`, cooldownSec: Math.ceil(waitMs / 1000) };
    }
    const redirectTo = APP_AUTH_URLS.passwordReset;

    const { error } = await this.supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
    if (error) return { ok: false, error: this.formatAuthEmailError(error.message) };
    this.lastResetSentMs = now;
    return { ok: true, message: 'Password reset email sent! Open the link in your inbox to set a new password.' };
  }

  async updatePassword(newPassword: string): Promise<{ ok: boolean; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Cloud account required.' };
    if (newPassword.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    const { error } = await this.supabase.auth.updateUser({ password: newPassword });
    if (error) return { ok: false, error: error.message };
    this.passwordRecoveryMode = false;
    this.passwordRecoveryError = null;
    this.emit();
    return { ok: true };
  }

  async updateEmail(newEmail: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Cloud account required.' };
    const { error } = await this.supabase.auth.updateUser({ email: newEmail.trim() });
    if (error) return { ok: false, error: error.message };
    return { ok: true, message: 'Confirmation links sent to verify your new email address.' };
  }

  async revokeAllSessions(): Promise<{ ok: boolean; error?: string }> {
    if (!this.supabase) return { ok: true };
    const { error } = await this.supabase.auth.signOut({ scope: 'global' });
    this.state.profile = null;
    this.emit();
    return error ? { ok: false, error: error.message } : { ok: true };
  }

  async runNetworkDiagnostics(): Promise<{ cloudReachable: boolean; latencyMs: number; localIp: string; online: boolean }> {
    const start = performance.now();
    let cloudReachable = false;
    try {
      const res = await fetch(`${this.cloudConfig.url}/auth/v1/health`, {
        headers: { apikey: this.cloudConfig.anonKey },
      });
      cloudReachable = res.ok;
    } catch {
      cloudReachable = false;
    }
    return {
      cloudReachable,
      latencyMs: Math.round(performance.now() - start),
      localIp: nativeBridge.getLocalIp(),
      online: typeof navigator !== 'undefined' ? navigator.onLine : true,
    };
  }

  async signOut(): Promise<void> {
    if (this.supabase && this.state.profile && !this.state.profile.is_guest) {
      await this.supabase.from('msar_profiles').update({ online_status: 'offline', last_seen_at: new Date().toISOString() }).eq('id', this.state.profile.id);
      await this.supabase.auth.signOut();
    }
    this.state.profile = null;
    this.emit();
  }

  async deleteAccount(): Promise<{ ok: boolean; error?: string }> {
    if (this.supabase && this.state.profile && !this.state.profile.is_guest) {
      const { error } = await this.supabase.functions.invoke('msar-delete-account', { body: {} });
      if (error) return { ok: false, error: error.message };
      await this.supabase.auth.signOut({ scope: 'global' });
    }
    localStorage.removeItem(STORAGE_KEYS.localState);
    this.state = this.createEmptyState();
    this.emit();
    return { ok: true };
  }

  // -------------------- STATE, LOADOUTS, FACTORY & STORE --------------------

  getState(): LocalGameState { return this.state; }
  getProfile(): PlayerProfile | null { return this.state.profile; }
  getSettings(): GameSettings { return { ...this.settings }; }

  getActiveLoadout(): LoadoutPreset {
    return this.state.loadouts[this.state.activeLoadoutIndex] || this.state.loadouts[0];
  }

  selectLoadout(idx: number): void {
    if (idx >= 0 && idx < this.state.loadouts.length) {
      this.state.activeLoadoutIndex = idx;
      this.emit();
    }
  }

  updateActiveLoadout(patch: Partial<LoadoutPreset>): void {
    const lo = this.getActiveLoadout();
    this.state.loadouts[this.state.activeLoadoutIndex] = { ...lo, ...patch };
    if (patch.character && this.state.profile) {
      this.state.profile.character_id = patch.character;
    }
    if (this.isSignedInCloud && this.state.profile) {
      this.supabase!.from('msar_profiles').update({
        loadouts: this.state.loadouts,
        active_loadout_index: this.state.activeLoadoutIndex,
        character_id: this.state.profile.character_id,
      }).eq('id', this.state.profile.id);
    }
    this.emit();
  }

  updateSettings(patch: Partial<GameSettings>): GameSettings {
    this.settings = { ...this.settings, ...patch };
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(this.settings));
    this.emit();
    return this.settings;
  }

  async updateProfile(patch: Partial<PlayerProfile>): Promise<{ ok: boolean; error?: string }> {
    if (!this.state.profile) return { ok: false, error: 'Not signed in' };
    this.state.profile = { ...this.state.profile, ...patch };
    if (this.isSignedInCloud) {
      const p = this.state.profile;
      const { error } = await this.supabase!.from('msar_profiles').update({
        display_name: p.display_name,
        country_code: p.country_code,
        avatar_id: p.avatar_id,
        character_id: p.character_id,
        armor_skin: p.armor_skin,
        title: p.title,
        badge: p.badge,
        armor_level: p.armor_level,
        shield_level: p.shield_level,
        active_companion: p.active_companion,
        privacy_settings: p.privacy_settings,
        alert_settings: p.alert_settings,
        updated_at: new Date().toISOString(),
      }).eq('id', p.id);
      if (error) return { ok: false, error: error.message };
    }
    this.emit();
    return { ok: true };
  }

  isItemUnlocked(type: InventoryItemState['item_type'], id: string): boolean {
    return this.state.inventory.some((i) => i.item_type === type && i.item_id === id);
  }

  getInventoryItem(type: InventoryItemState['item_type'], id: string): InventoryItemState | undefined {
    return this.state.inventory.find((i) => i.item_type === type && i.item_id === id);
  }

  getWeaponCustomization(weaponId: WeaponId): WeaponCustomization {
    const def = WEAPONS.find((w) => w.id === weaponId) || WEAPONS[0];
    const item = this.getInventoryItem(def.slot, weaponId);
    const c = item?.custom_config || {};
    return {
      skinId: c.skinId || 'matte_black',
      primaryColor: c.primaryColor || def.bodyColor,
      energyColor: c.energyColor || def.beamColor,
      animatedFinish: c.animatedFinish || 'none',
      optics: Boolean(c.optics || c.optic),
      energyCore: Boolean(c.energyCore),
      coolingVent: Boolean(c.coolingVent),
      optic: c.optic || null,
      muzzle: c.muzzle || null,
      barrel: c.barrel || null,
      handguard: c.handguard || null,
      underbarrel: c.underbarrel || null,
      magazine: c.magazine || null,
      stock: c.stock || null,
      rail: c.rail || null,
    };
  }

  async saveWeaponCustomization(weaponId: WeaponId, patch: Partial<WeaponCustomization>): Promise<void> {
    const def = WEAPONS.find((w) => w.id === weaponId);
    if (!def) return;
    const item = this.getInventoryItem(def.slot, weaponId);
    if (!item) return;
    item.custom_config = { ...item.custom_config, ...patch };
    if (this.isSignedInCloud && this.state.profile) {
      await this.supabase!.from('msar_inventory').update({ custom_config: item.custom_config }).eq('user_id', this.state.profile.id).eq('item_type', def.slot).eq('item_id', weaponId);
    }
    this.emit();
  }

  async purchaseItem(opts: {
    type: InventoryItemState['item_type'];
    id: string;
    name: string;
    rarity: RarityTier;
    cost: number;
    currency?: 'strike_coins' | 'elite_diamonds';
    requiredLevel?: number;
  }): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Sign in required' };
    if (this.isItemUnlocked(opts.type, opts.id)) return { ok: true };
    if (opts.requiredLevel && p.level < opts.requiredLevel) return { ok: false, error: `Requires Level ${opts.requiredLevel}` };
    const curr = opts.currency || 'strike_coins';
    if (curr === 'elite_diamonds') {
      if ((p.diamonds || 0) < opts.cost) {
        return { ok: false, error: `Insufficient Elite Diamonds (need ${opts.cost} 💎, have ${p.diamonds || 0})` };
      }
      p.diamonds = (p.diamonds || 0) - opts.cost;
    } else {
      if (p.coins < opts.cost) {
        return { ok: false, error: `Insufficient Strike Coins (need ${opts.cost} 🪙, have ${p.coins})` };
      }
      p.coins -= opts.cost;
    }

    const inv: InventoryItemState = {
      item_type: opts.type,
      item_id: opts.id,
      rarity: opts.rarity,
      upgrade_level: 1,
      mastery_xp: 0,
      custom_config: {},
    };
    this.state.inventory.push(inv);

    const tx: StoreTransaction = {
      id: `tx_${Date.now()}`,
      item_id: opts.id,
      item_name: opts.name,
      category: opts.type,
      currency: curr,
      coins_spent: curr === 'strike_coins' ? opts.cost : 0,
      diamonds_spent: curr === 'elite_diamonds' ? opts.cost : 0,
      coins_earned: 0,
      balance_after: curr === 'elite_diamonds' ? (p.diamonds || 0) : p.coins,
      created_at: new Date().toISOString(),
    };
    this.state.transactions = [tx, ...this.state.transactions].slice(0, 40);

    // Advance Arsenal Collector challenge
    const col = this.state.challenges.find((c) => c.id === 'col_weapons_4');
    if (col && (opts.type === 'primary' || opts.type === 'secondary')) {
      const totalOwned = this.state.inventory.filter((i) => i.item_type === 'primary' || i.item_type === 'secondary').length;
      col.progress = Math.min(col.target, totalOwned);
    }

    if (this.isSignedInCloud) {
      try {
        await Promise.all([
          this.supabase!.from('msar_profiles').update({ coins: p.coins, diamonds: p.diamonds }).eq('id', p.id),
          this.supabase!.from('msar_inventory').upsert({ user_id: p.id, ...inv }, { onConflict: 'user_id,item_type,item_id' }),
          this.supabase!.from('msar_transactions').insert({
            user_id: p.id,
            item_id: opts.id,
            item_name: opts.name,
            category: opts.type,
            currency: curr,
            coins_spent: tx.coins_spent,
            diamonds_spent: tx.diamonds_spent || 0,
            balance_after: tx.balance_after,
          }),
        ]);
      } catch {
        // Local persistence preserved if DB schema migration is pending
      }
    }
    this.emit();
    return { ok: true };
  }

  async purchaseBundle(bundleId: string): Promise<{ ok: boolean; error?: string }> {
    const b = STORE_BUNDLES.find((x) => x.id === bundleId);
    const p = this.state.profile;
    if (!b || !p) return { ok: false, error: 'Bundle unavailable' };
    const curr = b.currency || 'strike_coins';
    if (curr === 'elite_diamonds') {
      if ((p.diamonds || 0) < b.cost) return { ok: false, error: `Need ${b.cost} Elite Diamonds 💎` };
      p.diamonds = (p.diamonds || 0) - b.cost;
    } else {
      if (p.coins < b.cost) return { ok: false, error: `Need ${b.cost} Strike Coins 🪙` };
      p.coins -= b.cost;
    }

    const grantMap: Record<string, { type: InventoryItemState['item_type']; rarity: RarityTier }> = {
      usp: { type: 'primary', rarity: 'rare' },
      desert_eagle: { type: 'primary', rarity: 'legendary' },
      ak_47: { type: 'secondary', rarity: 'uncommon' },
      scar_l: { type: 'secondary', rarity: 'epic' },
      carbon_fiber: { type: 'weapon_skin', rarity: 'epic' },
      desert_sand: { type: 'weapon_skin', rarity: 'uncommon' },
      gold_24k: { type: 'weapon_skin', rarity: 'legendary' },
      gold_vip: { type: 'vehicle_skin', rarity: 'legendary' },
      apex_platinum: { type: 'jacket', rarity: 'legendary' },
      gaper: { type: 'primary', rarity: 'uncommon' },
      onyx: { type: 'primary', rarity: 'rare' },
      cyber_magenta: { type: 'weapon_skin', rarity: 'rare' },
      emp_pulse: { type: 'grenade', rarity: 'rare' },
      ghost_recon: { type: 'character', rarity: 'rare' },
      tactical_scanner: { type: 'tactical', rarity: 'rare' },
    };

    for (const id of b.items) {
      const g = grantMap[id];
      if (g && !this.isItemUnlocked(g.type, id)) {
        this.state.inventory.push({ item_type: g.type, item_id: id, rarity: g.rarity, upgrade_level: 1, mastery_xp: 0, custom_config: {} });
      }
    }
    this.state.transactions = [
      {
        id: `tx_${Date.now()}`,
        item_id: b.id,
        item_name: b.name,
        category: 'bundle',
        currency: curr,
        coins_spent: curr === 'strike_coins' ? b.cost : 0,
        diamonds_spent: curr === 'elite_diamonds' ? b.cost : 0,
        coins_earned: 0,
        balance_after: curr === 'elite_diamonds' ? (p.diamonds || 0) : p.coins,
        created_at: new Date().toISOString(),
      },
      ...this.state.transactions,
    ].slice(0, 40);

    if (this.isSignedInCloud) {
      try {
        await this.supabase!.from('msar_profiles').update({ coins: p.coins, diamonds: p.diamonds }).eq('id', p.id);
      } catch {
        // ignore if pending migration
      }
    }
    this.emit();
    return { ok: true };
  }

  async upgradeWeapon(weaponId: WeaponId): Promise<{ ok: boolean; error?: string }> {
    const def = WEAPONS.find((w) => w.id === weaponId);
    const p = this.state.profile;
    if (!def || !p) return { ok: false, error: 'Weapon not found' };
    const item = this.getInventoryItem(def.slot, weaponId);
    if (!item) return { ok: false, error: 'Unlock weapon first' };
    if (item.upgrade_level >= 5) return { ok: false, error: 'Max upgrade level (5)' };
    const cost = item.upgrade_level * 220;
    if (p.coins < cost) return { ok: false, error: `Need ${cost} coins` };
    p.coins -= cost;
    item.upgrade_level += 1;
    if (this.isSignedInCloud) {
      await Promise.all([
        this.supabase!.from('msar_profiles').update({ coins: p.coins }).eq('id', p.id),
        this.supabase!.from('msar_inventory').update({ upgrade_level: item.upgrade_level }).eq('user_id', p.id).eq('item_type', def.slot).eq('item_id', weaponId),
      ]);
    }
    this.emit();
    return { ok: true };
  }

  async claimDailyLoginReward(): Promise<{ ok: boolean; coins?: number; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Sign in required' };
    const today = new Date().toISOString().slice(0, 10);
    if (p.last_daily_claim_date === today) return { ok: false, error: 'Already claimed today! Come back tomorrow.' };

    const rewardCoins = 150 + Math.min(6, p.daily_login_streak) * 50;
    p.coins += rewardCoins;
    p.daily_login_streak += 1;
    p.last_daily_claim_date = today;
    this.state.transactions = [
      { id: `daily_${Date.now()}`, item_id: 'daily_login', item_name: `Day ${p.daily_login_streak} Login Bonus`, category: 'daily_reward', coins_spent: 0, coins_earned: rewardCoins, balance_after: p.coins, created_at: new Date().toISOString() },
      ...this.state.transactions,
    ].slice(0, 40);

    if (this.isSignedInCloud) {
      await this.supabase!.from('msar_profiles').update({ coins: p.coins, daily_login_streak: p.daily_login_streak, last_daily_claim_date: today }).eq('id', p.id);
    }
    this.emit();
    return { ok: true, coins: rewardCoins };
  }

  async claimBattlePassTier(tier: number): Promise<{ ok: boolean; message?: string; error?: string }> {
    const p = this.state.profile;
    const reward = BATTLE_PASS_REWARDS.find((r) => r.tier === tier);
    if (!p || !reward) return { ok: false, error: 'Reward unavailable' };
    if (p.battle_pass_tier < tier) return { ok: false, error: `Reach Battle Pass Tier ${tier} first` };
    if (this.state.claimedBattlePassTiers.includes(tier)) return { ok: false, error: 'Already claimed' };

    this.state.claimedBattlePassTiers.push(tier);
    if (reward.type === 'coins') {
      p.coins += Number(reward.value);
    } else if (reward.type === 'skin') {
      if (!this.isItemUnlocked('weapon_skin', String(reward.value))) {
        this.state.inventory.push({ item_type: 'weapon_skin', item_id: String(reward.value), rarity: reward.rarity, upgrade_level: 1, mastery_xp: 0, custom_config: {} });
      }
    } else if (reward.type === 'drone_skin') {
      if (!this.isItemUnlocked('drone_skin', String(reward.value))) {
        this.state.inventory.push({ item_type: 'drone_skin', item_id: String(reward.value), rarity: reward.rarity, upgrade_level: 1, mastery_xp: 0, custom_config: {} });
      }
    } else if (reward.type === 'weapon') {
      const w = WEAPONS.find((x) => x.id === reward.value);
      if (w && !this.isItemUnlocked(w.slot, w.id)) {
        this.state.inventory.push({ item_type: w.slot, item_id: w.id, rarity: w.rarity, upgrade_level: 1, mastery_xp: 0, custom_config: {} });
      }
    } else if (reward.type === 'title') {
      p.title = String(reward.value);
    } else if (reward.type === 'badge') {
      p.badge = String(reward.value);
    }

    if (this.isSignedInCloud) {
      await Promise.all([
        this.supabase!.from('msar_battle_pass_claims').upsert({ user_id: p.id, season_id: 'S1_CYBER_VANGUARD', tier }, { onConflict: 'user_id,season_id,tier' }),
        this.supabase!.from('msar_profiles').update({ coins: p.coins, title: p.title, badge: p.badge }).eq('id', p.id),
      ]);
    }
    this.emit();
    return { ok: true, message: `Claimed Tier ${tier}: ${reward.title}!` };
  }

  getWeaponStats(weaponId: WeaponId) {
    const base = WEAPONS.find((w) => w.id === weaponId) || WEAPONS[0];
    const item = this.getInventoryItem(base.slot, weaponId);
    const lvl = item?.upgrade_level || 1;
    const c = item?.custom_config || {};
    const slotIds = [c.optic, c.muzzle, c.barrel, c.handguard, c.underbarrel, c.magazine, c.stock, c.rail].filter(Boolean);
    let attDmg = 0;
    let attAcc = 0;
    let attMag = 0;
    let attReload = 0;
    let hasOpticZoom = Boolean(c.optics);
    let adsZoomFov = 54;
    let opticName = 'Iron Sights';
    for (const id of slotIds) {
      const att = getAttachmentById(id);
      if (!att) continue;
      attDmg += att.damageDelta;
      attAcc += att.accuracyDelta;
      attMag += att.ammoDelta;
      attReload += att.reloadDeltaMs;
      if (att.slot === 'optic') {
        hasOpticZoom = true;
        if (att.zoomFov) adsZoomFov = att.zoomFov;
        opticName = att.name;
      }
    }
    return {
      damage: Math.max(8, Math.round(base.damage * (1 + (lvl - 1) * 0.12) * (c.energyCore ? 1.15 : 1) + attDmg)),
      accuracyStat: Math.max(25, Math.min(99, base.accuracyStat + (lvl - 1) * 2 + (c.optics ? 6 : 0) + attAcc)),
      fireRateMs: Math.max(55, Math.round(base.fireRateMs * (c.coolingVent ? 0.88 : 1))),
      ammoCapacity: Math.max(4, base.ammoCapacity + (lvl - 1) * 2 + attMag),
      reloadMs: Math.max(650, Math.round(base.reloadMs * (c.coolingVent ? 0.85 : 1) + attReload)),
      precisionMultiplier: Number((base.precisionMultiplier + (hasOpticZoom ? 0.25 : 0)).toFixed(2)),
      adsZoomFov,
      opticName,
    };
  }

  // -------------------- MATCH SUBMISSION (LIVE EDGE FUNCTION + DUPLICATE NONCE GUARD) --------------------

  async submitMatchResult(payload: {
    room_id?: string | null;
    game_mode: string;
    is_multiplayer: boolean;
    is_ranked?: boolean;
    ar_mode: ArModeType;
    duration_seconds: number;
    outcome: 'win' | 'loss' | 'draw';
    kills: number;
    deaths: number;
    shots_fired: number;
    shots_hit: number;
    precision_hits: number;
    damage_dealt: number;
    match_id?: string | null;
    cancelled?: boolean;
    mission_id?: string | null;
    mission_stars?: number;
    waves_cleared?: number;
    boss_defeated?: boolean;
    mp_coins_collected?: number;
    mp_diamonds_collected?: number;
    opponents?: Array<{ id: string; username: string; kills: number; deaths: number; team: string }>;
  }): Promise<MatchRecord> {
    const p = this.state.profile;
    const accuracy = payload.shots_fired > 0 ? Number(((payload.shots_hit / payload.shots_fired) * 100).toFixed(1)) : 0;
    const nonce = payload.match_id?.trim() || `msar_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

    // v7.1.1/v8.0.0 Rule: Never count cancelled/aborted matches as wins, losses, kills, or MP coin rewards!
    if (payload.cancelled) {
      return {
        id: `cancelled_${nonce}`,
        game_mode: payload.game_mode,
        is_multiplayer: payload.is_multiplayer,
        is_ranked: payload.is_ranked,
        ar_mode: payload.ar_mode,
        duration_seconds: payload.duration_seconds,
        outcome: 'draw',
        kills: 0,
        deaths: 0,
        shots_fired: payload.shots_fired,
        shots_hit: payload.shots_hit,
        precision_hits: 0,
        accuracy,
        damage_dealt: 0,
        xp_earned: 0,
        coins_earned: 0,
        diamonds_earned: 0,
        rank_delta: 0,
        server_validated: false,
        opponents: [],
        created_at: new Date().toISOString(),
      };
    }

    // Prevent duplicate match-result submissions for the same match_id
    if (payload.match_id) {
      const existing = this.state.matches.find((m) => m.id === payload.match_id);
      if (existing) return existing;
    }

    let serverValidated = false;
    // v8.0.0 Balanced Economy: Normal completed matches award 15-45 Strike Coins (never 500-700!)
    // Elite Diamonds are rare (0 on ordinary matches; 1-3 on boss/campaign/high-performance milestones)
    const perfScore = payload.kills * 10 + payload.precision_hits * 6 + (payload.waves_cleared || 0) * 12 + (payload.boss_defeated ? 45 : 0);
    const baseMatchCoins =
      payload.duration_seconds < 5 && payload.kills === 0
        ? 0
        : payload.boss_defeated || (payload.outcome === 'win' && perfScore >= 85)
        ? 45
        : payload.outcome === 'win'
        ? 35
        : payload.outcome === 'draw' || perfScore >= 30
        ? 25
        : 15;
    const mpBonusCoins = payload.is_multiplayer
      ? Math.min(250, Math.max(0, Math.round(payload.mp_coins_collected || 0)))
      : 0;
    const mpBonusDiamonds = payload.is_multiplayer
      ? Math.min(4, Math.max(0, Math.round(payload.mp_diamonds_collected || 0)))
      : 0;
    const milestoneDiamonds = payload.boss_defeated
      ? 3
      : payload.mission_id && payload.outcome === 'win' && (payload.mission_stars || 0) >= 3
      ? 2
      : payload.outcome === 'win' && payload.is_ranked && perfScore >= 90
      ? 1
      : 0;

    let xpEarned = (payload.outcome === 'win' ? 160 : payload.outcome === 'draw' ? 90 : 50) + payload.kills * 20 + payload.precision_hits * 10 + (payload.waves_cleared || 0) * 35 + (payload.boss_defeated ? 150 : 0);
    let coinsEarned = baseMatchCoins + mpBonusCoins;
    const diamondsEarned = milestoneDiamonds + mpBonusDiamonds;
    const platinumEarned = payload.boss_defeated ? 3 : payload.outcome === 'win' && (payload.is_ranked || payload.is_multiplayer) ? 2 : payload.outcome === 'win' ? 1 : 0;
    let bpXp = Math.round(xpEarned * 0.65);
    let rankDelta = payload.is_ranked || payload.is_multiplayer ? (payload.outcome === 'win' ? 30 : payload.outcome === 'draw' ? 6 : -16) : payload.outcome === 'win' ? 10 : 0;
    let matchId = nonce;

    if (this.isSignedInCloud && p) {
      try {
        const { data, error } = await this.supabase!.functions.invoke('msar-validate-match', {
          body: { ...payload, client_match_nonce: nonce },
        });
        if (!error && data && !data.duplicate) {
          serverValidated = Boolean(data.validated);
          xpEarned = Number(data.xp_earned ?? xpEarned);
          coinsEarned = Number(data.coins_earned ?? coinsEarned);
          bpXp = Number(data.bp_xp_earned ?? bpXp);
          rankDelta = Number(data.rank_delta ?? rankDelta);
          matchId = String(data.match_id || matchId);
        }
      } catch {
        // Offline — saved locally
      }
    }

    const record: MatchRecord = {
      id: matchId,
      game_mode: payload.game_mode,
      is_multiplayer: payload.is_multiplayer,
      is_ranked: payload.is_ranked,
      ar_mode: payload.ar_mode,
      duration_seconds: payload.duration_seconds,
      outcome: payload.outcome,
      kills: payload.kills,
      deaths: payload.deaths,
      shots_fired: payload.shots_fired,
      shots_hit: payload.shots_hit,
      precision_hits: payload.precision_hits,
      accuracy,
      damage_dealt: payload.damage_dealt,
      xp_earned: xpEarned,
      coins_earned: coinsEarned,
      diamonds_earned: diamondsEarned,
      platinum_earned: platinumEarned,
      rank_delta: rankDelta,
      server_validated: serverValidated,
      mission_id: payload.mission_id || null,
      waves_cleared: payload.waves_cleared || 0,
      boss_defeated: payload.boss_defeated || false,
      opponents: payload.opponents || [],
      created_at: new Date().toISOString(),
    };

    if (p) {
      p.xp += xpEarned;
      p.level = computeLevelFromXp(p.xp);
      p.coins += coinsEarned;
      p.diamonds = (p.diamonds ?? 120) + diamondsEarned;
      p.platinum = (p.platinum ?? 25) + platinumEarned;
      p.battle_pass_xp += bpXp;
      p.battle_pass_tier = Math.min(15, Math.floor(p.battle_pass_xp / 450) + 1);
      p.rank_points = Math.max(0, p.rank_points + rankDelta);
      p.rank_tier = computeRankTier(p.rank_points);
      p.matches_played += 1;
      if (payload.outcome === 'win') {
        p.wins += 1;
        p.win_streak += 1;
        p.best_win_streak = Math.max(p.best_win_streak, p.win_streak);
      } else if (payload.outcome === 'loss') {
        p.losses += 1;
        p.win_streak = 0;
      } else {
        p.draws += 1;
      }
      p.kills += payload.kills;
      p.deaths += payload.deaths;
      p.shots_fired += payload.shots_fired;
      p.shots_hit += payload.shots_hit;
      p.precision_hits += payload.precision_hits;
      p.total_play_seconds += payload.duration_seconds;

      // Weapon mastery XP for equipped primary
      const lo = this.getActiveLoadout();
      const primInv = this.getInventoryItem('primary', lo.primary);
      if (primInv) primInv.mastery_xp = (primInv.mastery_xp || 0) + payload.kills * 15 + 25;
    }

    if (payload.mission_id) {
      const prev = this.state.missions[payload.mission_id];
      const stars = payload.mission_stars || (payload.outcome === 'win' ? 1 : 0);
      this.state.missions[payload.mission_id] = {
        mission_id: payload.mission_id,
        completed: Boolean(prev?.completed || payload.outcome === 'win'),
        stars: Math.max(prev?.stars || 0, stars),
        best_score: Math.max(prev?.best_score || 0, payload.damage_dealt + payload.kills * 100),
        best_time_seconds: payload.outcome === 'win' ? (prev?.best_time_seconds ? Math.min(prev.best_time_seconds, payload.duration_seconds) : payload.duration_seconds) : prev?.best_time_seconds || null,
        attempts: (prev?.attempts || 0) + 1,
      };
    }

    for (const ch of this.state.challenges) {
      if (ch.id === 'daily_elim_15' || ch.id === 'weekly_kills_60') ch.progress = Math.min(ch.target, ch.progress + payload.kills);
      else if (ch.id === 'daily_precision_5') ch.progress = Math.min(ch.target, ch.progress + payload.precision_hits);
      else if (ch.id === 'daily_mission_1' && payload.outcome === 'win') ch.progress = Math.min(ch.target, ch.progress + 1);
      else if (ch.id === 'weekly_wins_5' && payload.outcome === 'win') ch.progress = Math.min(ch.target, ch.progress + 1);
      else if ((ch.id === 'event_neon_surge' || ch.id === 'ach_boss_slayer') && payload.boss_defeated) ch.progress = Math.min(ch.target, ch.progress + 1);
      else if (ch.id === 'ach_first_blood') ch.progress = Math.min(ch.target, ch.progress + 1);
    }

    this.state.matches = [record, ...this.state.matches].slice(0, 50);
    this.state.rewards = [
      { id: `rew_${Date.now()}`, source: payload.game_mode, title: `${payload.game_mode.toUpperCase()} (${payload.outcome.toUpperCase()})`, xp_delta: xpEarned, coins_delta: coinsEarned, created_at: new Date().toISOString() },
      ...this.state.rewards,
    ].slice(0, 50);

    this.emit();
    return record;
  }

  claimChallenge(id: string): { ok: boolean; error?: string } {
    const ch = this.state.challenges.find((c) => c.id === id);
    const p = this.state.profile;
    if (!ch || !p) return { ok: false, error: 'Challenge not found' };
    if (ch.claimed) return { ok: false, error: 'Already claimed' };
    if (ch.progress < ch.target) return { ok: false, error: 'Complete objective first' };
    ch.claimed = true;
    p.xp += ch.xpReward;
    p.coins += ch.coinReward;
    p.level = computeLevelFromXp(p.xp);
    if (this.isSignedInCloud) {
      this.supabase!.from('msar_profiles').update({ xp: p.xp, coins: p.coins, level: p.level }).eq('id', p.id);
    }
    this.emit();
    return { ok: true };
  }

  // -------------------- SQUADS, FRIENDS, STANDINGS & NOTIFICATIONS --------------------

  async createSquad(name: string, tag: string, badge: string): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Sign in required' };
    const cleanName = name.trim().slice(0, 28);
    const cleanTag = tag.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    if (cleanName.length < 3 || cleanTag.length < 2) return { ok: false, error: 'Squad name (3+ chars) and tag (2-5 chars) required.' };

    let squadId = `sq_${Date.now()}`;
    if (this.isSignedInCloud) {
      const { data, error } = await this.supabase!.from('msar_squads').insert({ name: cleanName, tag: cleanTag, badge, leader_id: p.id }).select('id').single();
      if (error || !data) return { ok: false, error: error?.message || 'Could not create squad' };
      squadId = data.id;
      await Promise.all([
        this.supabase!.from('msar_squad_members').upsert({ squad_id: squadId, user_id: p.id, role: 'leader' }),
        this.supabase!.from('msar_profiles').update({ squad_id: squadId }).eq('id', p.id),
      ]);
    }
    p.squad_id = squadId;
    p.squad_name = cleanName;
    p.squad_tag = cleanTag;
    this.state.mySquad = {
      id: squadId, name: cleanName, tag: cleanTag, badge, description: 'Elite AR Strike Squad', leader_id: p.id,
      total_xp: p.xp, total_wins: p.wins, total_matches: p.matches_played, member_count: 1,
      members: [{ user_id: p.id, username: p.username, role: 'leader', level: p.level }],
    };
    this.emit();
    return { ok: true };
  }

  async fetchPublicSquads(): Promise<SquadInfo[]> {
    if (this.isSignedInCloud) {
      const { data } = await this.supabase!.from('msar_squad_leaderboard').select('*').limit(30);
      if (data && data.length > 0) return data as SquadInfo[];
    }
    return this.state.mySquad ? [this.state.mySquad] : [];
  }

  async joinSquad(squad: SquadInfo): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Sign in required' };
    if (this.isSignedInCloud) {
      const { error } = await this.supabase!.from('msar_squad_members').upsert({ squad_id: squad.id, user_id: p.id, role: 'member' }, { onConflict: 'user_id' });
      if (error) return { ok: false, error: error.message };
      await this.supabase!.from('msar_profiles').update({ squad_id: squad.id }).eq('id', p.id);
    }
    p.squad_id = squad.id;
    p.squad_name = squad.name;
    p.squad_tag = squad.tag;
    this.state.mySquad = squad;
    this.emit();
    return { ok: true };
  }

  async leaveSquad(): Promise<void> {
    const p = this.state.profile;
    if (!p) return;
    if (this.isSignedInCloud && p.squad_id) {
      await Promise.all([
        this.supabase!.from('msar_squad_members').delete().eq('user_id', p.id),
        this.supabase!.from('msar_profiles').update({ squad_id: null }).eq('id', p.id),
      ]);
    }
    p.squad_id = null;
    p.squad_name = null;
    p.squad_tag = null;
    this.state.mySquad = null;
    this.emit();
  }

  async searchPlayers(query: string): Promise<PlayerProfile[]> {
    if (!this.isSignedInCloud || !query.trim()) return [];
    const q = query.trim();
    const { data } = await this.supabase!.from('msar_profiles').select('*').or(`username.ilike.%${q}%,player_code.ilike.%${q}%`).limit(15);
    const myId = this.state.profile?.id;
    return ((data || []) as PlayerProfile[]).filter((u) => u.id !== myId && !this.state.blockedIds.includes(u.id));
  }

  async loadFriends(): Promise<FriendEntry[]> {
    const p = this.state.profile;
    if (!this.isSignedInCloud || !p) return this.state.friends;
    const { data } = await this.supabase!.from('msar_friendships').select('id, requester_id, addressee_id, status').or(`requester_id.eq.${p.id},addressee_id.eq.${p.id}`).in('status', ['pending', 'accepted']);
    if (!data || data.length === 0) { this.state.friends = []; this.emit(); return []; }
    const otherIds = data.map((f) => (f.requester_id === p.id ? f.addressee_id : f.requester_id));
    const { data: profs } = await this.supabase!.from('msar_profiles').select('id, username, display_name, player_code, level, rank_tier, online_status').in('id', otherIds);
    const map = new Map((profs || []).map((pr) => [pr.id, pr]));
    this.state.friends = data.map((row) => {
      const otherId = row.requester_id === p.id ? row.addressee_id : row.requester_id;
      const pr = map.get(otherId);
      if (!pr) return null;
      return {
        friendship_id: String(row.id),
        user_id: otherId,
        username: pr.username,
        display_name: pr.display_name,
        player_code: pr.player_code,
        level: pr.level,
        rank_tier: pr.rank_tier,
        online_status: pr.online_status,
        status: row.status === 'accepted' ? 'accepted' : row.addressee_id === p.id ? 'pending_incoming' : 'pending_outgoing',
      } as FriendEntry;
    }).filter((x): x is FriendEntry => x !== null);
    this.emit();
    return this.state.friends;
  }

  async sendFriendRequest(targetId: string): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!this.isSignedInCloud || !p) return { ok: false, error: 'Sign in with Google or Email to add online friends.' };
    const { error } = await this.supabase!.from('msar_friendships').insert({ requester_id: p.id, addressee_id: targetId, status: 'pending' });
    if (error) return { ok: false, error: error.message };
    await this.loadFriends();
    return { ok: true };
  }

  async respondFriendRequest(fid: string, accept: boolean): Promise<void> {
    if (!this.isSignedInCloud) return;
    await this.supabase!.from('msar_friendships').update({ status: accept ? 'accepted' : 'rejected' }).eq('id', Number(fid));
    await this.loadFriends();
  }

  async removeFriend(fid: string): Promise<void> {
    if (this.isSignedInCloud) {
      await this.supabase!.from('msar_friendships').delete().eq('id', Number(fid));
      await this.loadFriends();
    } else {
      this.state.friends = this.state.friends.filter((f) => f.friendship_id !== fid);
      this.emit();
    }
  }

  async blockPlayer(targetId: string): Promise<void> {
    if (!this.state.blockedIds.includes(targetId)) this.state.blockedIds.push(targetId);
    if (this.isSignedInCloud && this.state.profile) {
      await this.supabase!.from('msar_blocked_players').upsert({ blocker_id: this.state.profile.id, blocked_id: targetId }, { onConflict: 'blocker_id,blocked_id' });
    }
    this.emit();
  }

  async reportPlayer(targetId: string, reason: 'cheating' | 'abusive_chat' | 'unsportsmanlike' | 'impersonation' | 'other', details: string): Promise<void> {
    if (this.isSignedInCloud && this.state.profile) {
      await this.supabase!.from('msar_reports').insert({ reporter_id: this.state.profile.id, reported_id: targetId, reason, details: details.slice(0, 480) });
    }
  }

  async sendRoomInvite(roomId: string, recipientId: string): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!this.isSignedInCloud || !p) return { ok: false, error: 'Online account required for cloud invites.' };
    const { error } = await this.supabase!.from('msar_room_invites').insert({ room_id: roomId, sender_id: p.id, recipient_id: recipientId });
    return error ? { ok: false, error: error.message } : { ok: true };
  }

  async fetchWorldLeaderboard(): Promise<{ live: boolean; rows: Array<Record<string, unknown>> }> {
    if (this.isSignedInCloud) {
      const { data } = await this.supabase!.from('msar_world_leaderboard').select('*').limit(50);
      if (data && data.length > 0) return { live: true, rows: data };
    }
    const p = this.state.profile;
    if (!p) return { live: false, rows: [] };
    const acc = p.shots_fired > 0 ? Number(((p.shots_hit / p.shots_fired) * 100).toFixed(1)) : 0;
    return {
      live: false,
      rows: [{
        id: p.id, player_code: p.player_code, username: p.username, display_name: p.display_name,
        country_code: p.country_code, avatar_id: p.avatar_id, level: p.level, xp: p.xp,
        rank_points: p.rank_points, rank_tier: p.rank_tier, wins: p.wins, kills: p.kills,
        squad_name: p.squad_name, accuracy: acc,
      }],
    };
  }

  pushLocalNotification(category: NotificationItem['category'], title: string, body: string): void {
    this.state.notifications = [
      { id: `n_${Date.now()}_${Math.random()}`, category, title, body, is_read: false, created_at: new Date().toISOString() },
      ...this.state.notifications,
    ].slice(0, 25);
    this.emit();
  }

  markAllNotificationsRead(): void {
    this.state.notifications.forEach((n) => (n.is_read = true));
    this.emit();
  }

  async upgradeSuit(kind: 'armor' | 'shield'): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Sign in required' };
    const cur = kind === 'armor' ? p.armor_level : p.shield_level;
    if (cur >= 10) return { ok: false, error: 'Already Max Level (10)' };
    const cost = cur * 200;
    if (p.coins < cost) return { ok: false, error: `Need ${cost} coins` };
    p.coins -= cost;
    if (kind === 'armor') p.armor_level += 1;
    else p.shield_level += 1;
    await this.updateProfile({ coins: p.coins, armor_level: p.armor_level, shield_level: p.shield_level });
    return { ok: true };
  }

  clearAllCache(): void {
    nativeBridge.clearCache();
    localStorage.removeItem(STORAGE_KEYS.settings);
    this.settings = this.loadSettings();
    this.emit();
  }

  private createEmptyState(): LocalGameState {
    return {
      profile: null,
      inventory: createStarterInventory(),
      loadouts: createStarterLoadouts(),
      activeLoadoutIndex: 0,
      missions: {},
      matches: [],
      rewards: [],
      transactions: [],
      claimedBattlePassTiers: [],
      challenges: DEFAULT_CHALLENGES.map((c) => ({ ...c })),
      notifications: [
        { id: 'welcome_1', category: 'daily_reward', title: 'Daily Login Bonus Ready!', body: 'Claim your free Arena Coins in the Store.', is_read: false, created_at: new Date().toISOString() },
        { id: 'welcome_2', category: 'event', title: 'Season 1: Cyber Vanguard Live', body: 'Earn free Battle Pass rewards including Onyx Pistol & Crimson Overdrive skin.', is_read: false, created_at: new Date().toISOString() },
      ],
      friends: [],
      blockedIds: [],
      mySquad: null,
    };
  }

  private ensureStarterInventoryPresent(): void {
    const starter = createStarterInventory();
    for (const req of starter) {
      const exists = this.state.inventory.some((i) => i.item_type === req.item_type && i.item_id === req.item_id);
      if (!exists) {
        this.state.inventory.push(req);
      }
    }
    // Normalize older v4 loadouts where rifle was in primary & pistol in secondary -> exact v5 3-slot design
    if (this.state.loadouts && this.state.loadouts.length > 0) {
      this.state.loadouts = this.state.loadouts.map((lo) => {
        const pDef = WEAPONS.find((w) => w.id === lo.primary);
        const sDef = WEAPONS.find((w) => w.id === lo.secondary);
        if (pDef && pDef.slot === 'secondary' && sDef && sDef.slot === 'primary') {
          return { ...lo, primary: sDef.id, secondary: pDef.id };
        }
        return {
          ...lo,
          primary: pDef?.slot === 'primary' ? lo.primary : 'glock_17',
          secondary: sDef?.slot === 'secondary' ? lo.secondary : 'm4a1',
        };
      });
    }
  }

  private loadLocalState(): LocalGameState {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.localState);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LocalGameState>;
        const merged: LocalGameState = {
          ...this.createEmptyState(),
          ...parsed,
          loadouts: parsed.loadouts && parsed.loadouts.length > 0 ? parsed.loadouts : createStarterLoadouts(),
          challenges: parsed.challenges && parsed.challenges.length > 0 ? parsed.challenges : DEFAULT_CHALLENGES.map((c) => ({ ...c })),
        };
        this.state = merged;
        this.ensureStarterInventoryPresent();
        return this.state;
      }
    } catch {
      // ignore
    }
    return this.createEmptyState();
  }

  private saveLocalState(): void {
    try {
      localStorage.setItem(STORAGE_KEYS.localState, JSON.stringify(this.state));
    } catch {
      // ignore
    }
  }

  private loadSettings(): GameSettings {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.settings);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    const caps = nativeBridge.getDeviceCapabilities();
    return {
      ...DEFAULT_SETTINGS,
      graphics: caps.recommendedGraphics,
      fpsLimit: caps.recommendedFps,
      cameraQuality: caps.isLowRamDevice ? 'low' : 'medium',
      batterySaver: caps.isLowRamDevice,
    };
  }
}

export const backend = new GameBackend();
