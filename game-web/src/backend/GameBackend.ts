// Mobeen Strike AR — Unified Supabase Cloud Backend + Persistent Local Fallback
// Created & Developed by Sardar Mobeen
// Never embeds service_role secrets. Connects to user's Supabase project via public URL + anon/publishable key.

import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import { DEFAULT_CHALLENGES, WEAPONS } from '../data/catalog';
import { nativeBridge } from '../native/NativeBridge';
import type {
  AbilityId,
  ArModeType,
  ChallengeRecord,
  CompanionId,
  FriendEntry,
  GameSettings,
  InventoryItemState,
  MatchRecord,
  MissionProgressRecord,
  PlayerProfile,
  RewardHistoryEntry,
  WeaponId,
} from '../types/game';

const STORAGE_KEYS = {
  cloudConfig: 'msar_cloud_config_v1',
  localState: 'msar_local_state_v1',
  settings: 'msar_settings_v1',
};

export interface CloudConfig {
  url: string;
  anonKey: string;
}

export interface LocalGameState {
  profile: PlayerProfile | null;
  inventory: InventoryItemState[];
  missions: Record<string, MissionProgressRecord>;
  matches: MatchRecord[];
  rewards: RewardHistoryEntry[];
  challenges: ChallengeRecord[];
  friends: FriendEntry[];
  blockedIds: string[];
  equippedPrimary: WeaponId;
  equippedSecondary: WeaponId;
  equippedAbilities: [AbilityId, AbilityId, AbilityId];
}

export const DEFAULT_SETTINGS: GameSettings = {
  graphics: 'medium',
  fpsLimit: 60,
  batterySaver: false,
  cameraQuality: 'medium',
  masterVolume: 0.85,
  sfxVolume: 0.9,
  musicVolume: 0.35,
  hapticsEnabled: true,
  crosshairStyle: 'tactical_cross',
  crosshairColor: '#00f0ff',
  crosshairSize: 1.0,
  cameraSensitivity: 1.0,
  leftHanded: false,
  colorblindMode: 'default',
  language: 'en',
  showCoverOverlay: true,
  safePlayAcknowledged: false,
};

function randomCode(prefix: string, len: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = prefix;
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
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
    { item_type: 'weapon', item_id: 'energy_pistol', upgrade_level: 1, attachments: {}, equipped_slot: 'secondary' },
    { item_type: 'weapon', item_id: 'plasma_rifle', upgrade_level: 1, attachments: {}, equipped_slot: 'primary' },
    { item_type: 'ability', item_id: 'energy_grenade', upgrade_level: 1, attachments: {}, equipped_slot: 'ability_1' },
    { item_type: 'ability', item_id: 'temp_shield', upgrade_level: 1, attachments: {}, equipped_slot: 'ability_2' },
    { item_type: 'skin', item_id: 'obsidian_neon', upgrade_level: 1, attachments: {}, equipped_slot: 'armor_skin' },
    { item_type: 'companion', item_id: 'scout_orb', upgrade_level: 1, attachments: {}, equipped_slot: 'companion' },
  ];
}

function createDefaultGuestProfile(username?: string, id?: string, isGuest = true): PlayerProfile {
  const uid = id || `local_${crypto.randomUUID?.() || Math.random().toString(36).slice(2, 12)}`;
  const uname = username || `Striker_${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id: uid,
    player_code: randomCode('MS-', 6),
    username: uname,
    display_name: uname,
    avatar_id: 'cyber_striker',
    armor_skin: 'obsidian_neon',
    title: 'Rookie Striker',
    badge: 'starter_bolt',
    is_guest: isGuest,
    email: null,
    email_verified: false,
    level: 1,
    xp: 0,
    coins: 650,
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
    privacy_allow_invites: true,
    privacy_show_online: true,
  };
}

export class GameBackend {
  private supabase: SupabaseClient | null = null;
  private cloudConfig: CloudConfig = { url: '', anonKey: '' };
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

  getCloudConfig(): CloudConfig {
    return { ...this.cloudConfig };
  }

  setCloudConfig(url: string, anonKey: string): { ok: boolean; error?: string } {
    const cleanUrl = url.trim().replace(/\/+$/, '');
    const cleanKey = anonKey.trim();
    if (!cleanUrl || !cleanKey) {
      localStorage.removeItem(STORAGE_KEYS.cloudConfig);
      this.cloudConfig = { url: '', anonKey: '' };
      this.supabase = null;
      this.emit();
      return { ok: true };
    }
    if (!cleanUrl.startsWith('https://')) {
      return { ok: false, error: 'Supabase URL must start with https://' };
    }
    if (cleanKey.includes('service_role')) {
      return { ok: false, error: 'Never enter a service_role key in the client app. Use the publishable/anon key.' };
    }
    this.cloudConfig = { url: cleanUrl, anonKey: cleanKey };
    localStorage.setItem(STORAGE_KEYS.cloudConfig, JSON.stringify(this.cloudConfig));
    this.initCloudClient();
    this.emit();
    return { ok: true };
  }

  private initCloudClient(): void {
    const buildCfg = nativeBridge.getBuildSupabaseConfig();
    let savedCfg: CloudConfig = { url: '', anonKey: '' };
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cloudConfig);
      if (raw) savedCfg = JSON.parse(raw);
    } catch {
      // ignore
    }
    const url = savedCfg.url || buildCfg.url || '';
    const anonKey = savedCfg.anonKey || buildCfg.anonKey || '';
    this.cloudConfig = { url, anonKey };

    if (url && anonKey) {
      this.supabase = createClient(url, anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: 'pkce',
        },
        realtime: {
          params: { eventsPerSecond: 20 },
        },
      });
    } else {
      this.supabase = null;
    }
  }

  private bindOAuthDeepLink(): void {
    nativeBridge.onOAuthCallback(async (callbackUrl) => {
      if (!this.supabase) return;
      try {
        const parsed = new URL(callbackUrl);
        const code = parsed.searchParams.get('code');
        if (code) {
          const { data, error } = await this.supabase.auth.exchangeCodeForSession(code);
          if (!error && data.user) {
            await this.hydrateFromCloudUser(data.user);
            this.emit();
          }
        }
      } catch {
        // handled via toast in UI
      }
    });
  }

  async restoreSession(): Promise<PlayerProfile | null> {
    if (this.supabase) {
      try {
        const { data } = await this.supabase.auth.getUser();
        if (data.user) {
          await this.hydrateFromCloudUser(data.user);
          this.emit();
          return this.state.profile;
        }
      } catch {
        // fall through to cached local session if offline
      }
    }
    return this.state.profile;
  }

  private async hydrateFromCloudUser(user: User): Promise<void> {
    if (!this.supabase) return;
    const { data: prof } = await this.supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (prof) {
      this.state.profile = {
        ...prof,
        email: user.email || null,
        email_verified: Boolean(user.email_confirmed_at),
        is_guest: Boolean(prof.is_guest || user.is_anonymous),
      };
    } else {
      const fallback = createDefaultGuestProfile(
        (user.user_metadata?.username as string) || user.email?.split('@')[0],
        user.id,
        Boolean(user.is_anonymous)
      );
      fallback.email = user.email || null;
      fallback.email_verified = Boolean(user.email_confirmed_at);
      this.state.profile = fallback;
    }

    // Hydrate inventory, missions, recent matches, rewards
    const [invRes, misRes, matRes, rewRes] = await Promise.all([
      this.supabase.from('player_inventory').select('*').eq('user_id', user.id),
      this.supabase.from('mission_progress').select('*').eq('user_id', user.id),
      this.supabase
        .from('match_participants')
        .select('*, matches(game_mode, is_multiplayer, ar_mode, duration_seconds, server_validated, metadata)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(25),
      this.supabase
        .from('reward_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(30),
    ]);

    if (invRes.data && invRes.data.length > 0) {
      this.state.inventory = invRes.data as InventoryItemState[];
    }
    if (misRes.data) {
      const map: Record<string, MissionProgressRecord> = {};
      for (const m of misRes.data) {
        map[m.mission_id] = m as MissionProgressRecord;
      }
      this.state.missions = map;
    }
    if (matRes.data) {
      this.state.matches = matRes.data.map((row: Record<string, unknown>) => {
        const matchMeta = (row.matches || {}) as Record<string, unknown>;
        const extra = (matchMeta.metadata || {}) as Record<string, unknown>;
        return {
          id: String(row.match_id || row.id),
          game_mode: String(matchMeta.game_mode || 'battle'),
          is_multiplayer: Boolean(matchMeta.is_multiplayer),
          ar_mode: (matchMeta.ar_mode as ArModeType) || 'estimated_vision',
          duration_seconds: Number(matchMeta.duration_seconds || 0),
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
          server_validated: Boolean(matchMeta.server_validated),
          mission_id: (extra.mission_id as string) || null,
          waves_cleared: Number(extra.waves_cleared || 0),
          boss_defeated: Boolean(extra.boss_defeated),
          opponents: Array.isArray(row.opponents) ? (row.opponents as MatchRecord['opponents']) : [],
          created_at: String(row.created_at || new Date().toISOString()),
        };
      });
    }
    if (rewRes.data) {
      this.state.rewards = rewRes.data as RewardHistoryEntry[];
    }

    // Mark user online
    await this.supabase
      .from('profiles')
      .update({ online_status: 'online', last_seen_at: new Date().toISOString() })
      .eq('id', user.id);
  }

  // -------------------- AUTHENTICATION --------------------

  async signInWithGoogle(): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) {
      return {
        ok: false,
        error: 'Cloud backend not connected yet. Open "Cloud Backend Setup" below and enter your Supabase Project URL & Anon Key (with Google OAuth enabled).',
      };
    }
    const redirectTo = nativeBridge.isAndroid
      ? 'com.sardarmobeen.mobeenstrikear://auth/callback'
      : window.location.origin + window.location.pathname;

    const { data, error } = await this.supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        skipBrowserRedirect: nativeBridge.isAndroid,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) return { ok: false, error: error.message };
    if (data?.url && nativeBridge.isAndroid) {
      nativeBridge.openExternalAuthUrl(data.url);
    }
    return { ok: true, message: 'Opening Google Sign-In...' };
  }

  async signInEmail(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    if (!this.supabase) {
      return {
        ok: false,
        error: 'Supabase Cloud Backend is not configured. Configure your Supabase URL + Anon Key or continue in Guest Mode.',
      };
    }
    const { data, error } = await this.supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return { ok: false, error: error.message };
    if (data.user) {
      await this.hydrateFromCloudUser(data.user);
      this.emit();
    }
    return { ok: true };
  }

  async signUpEmail(email: string, password: string, username: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) {
      return {
        ok: false,
        error: 'Supabase Cloud Backend is not configured. Configure your Supabase URL + Anon Key first.',
      };
    }
    const cleanUser = username.trim().replace(/[^a-zA-Z0-9_]/g, '').slice(0, 20);
    if (cleanUser.length < 3) {
      return { ok: false, error: 'Username must be at least 3 alphanumeric characters.' };
    }
    const { data, error } = await this.supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: cleanUser, full_name: cleanUser },
      },
    });
    if (error) return { ok: false, error: error.message };
    if (data.user && data.session) {
      await this.hydrateFromCloudUser(data.user);
      this.emit();
      return { ok: true, message: 'Account created and signed in!' };
    }
    return { ok: true, message: 'Account created! Please check your email to verify your address.' };
  }

  async signInGuest(nickname?: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (this.supabase) {
      const { data, error } = await this.supabase.auth.signInAnonymously({
        options: { data: { username: nickname || 'GuestStriker' } },
      });
      if (!error && data.user) {
        await this.hydrateFromCloudUser(data.user);
        this.emit();
        return { ok: true, message: 'Signed in as Cloud Guest (upgradeable to full account anytime).' };
      }
    }
    // Offline-capable local guest fallback when Supabase is not yet connected
    if (!this.state.profile) {
      this.state.profile = createDefaultGuestProfile(nickname?.trim() || undefined, undefined, true);
    }
    this.emit();
    return {
      ok: true,
      message: this.supabase
        ? 'Entered Local Guest Mode.'
        : 'Entered Local Guest Mode (connect Supabase Cloud in Settings for online multiplayer & cloud save).',
    };
  }

  async upgradeGuestToEmail(email: string, password: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) {
      return { ok: false, error: 'Connect Supabase Cloud Backend first to upgrade a guest account.' };
    }
    const { data, error } = await this.supabase.auth.updateUser({
      email: email.trim(),
      password,
    });
    if (error) return { ok: false, error: error.message };
    if (data.user && this.state.profile) {
      this.state.profile.is_guest = false;
      this.state.profile.email = email.trim();
      await this.supabase.from('profiles').update({ is_guest: false }).eq('id', data.user.id);
      this.emit();
    }
    return { ok: true, message: 'Guest progress linked! Confirm your email to finalize permanent access.' };
  }

  async resetPassword(email: string): Promise<{ ok: boolean; message?: string; error?: string }> {
    if (!this.supabase) {
      return { ok: false, error: 'Supabase Cloud Backend is not configured.' };
    }
    const { error } = await this.supabase.auth.resetPasswordForEmail(email.trim());
    if (error) return { ok: false, error: error.message };
    return { ok: true, message: 'Password reset link sent to your email.' };
  }

  async signOut(): Promise<void> {
    if (this.supabase && this.state.profile) {
      await this.supabase
        .from('profiles')
        .update({ online_status: 'offline', last_seen_at: new Date().toISOString() })
        .eq('id', this.state.profile.id);
      await this.supabase.auth.signOut();
    }
    this.state.profile = null;
    this.emit();
  }

  async deleteAccount(): Promise<{ ok: boolean; error?: string }> {
    if (this.supabase && this.state.profile) {
      const { error } = await this.supabase.functions.invoke('delete-account', { body: {} });
      if (error) return { ok: false, error: error.message };
      await this.supabase.auth.signOut();
    }
    localStorage.removeItem(STORAGE_KEYS.localState);
    this.state = this.createEmptyState();
    this.emit();
    return { ok: true };
  }

  // -------------------- PROFILE, INVENTORY & SETTINGS --------------------

  getState(): LocalGameState {
    return this.state;
  }

  getProfile(): PlayerProfile | null {
    return this.state.profile;
  }

  getSettings(): GameSettings {
    return { ...this.settings };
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
    if (this.supabase) {
      const { error } = await this.supabase
        .from('profiles')
        .update({
          username: this.state.profile.username,
          display_name: this.state.profile.display_name,
          avatar_id: this.state.profile.avatar_id,
          armor_skin: this.state.profile.armor_skin,
          title: this.state.profile.title,
          badge: this.state.profile.badge,
          armor_level: this.state.profile.armor_level,
          shield_level: this.state.profile.shield_level,
          active_companion: this.state.profile.active_companion,
          privacy_allow_invites: this.state.profile.privacy_allow_invites,
          privacy_show_online: this.state.profile.privacy_show_online,
          updated_at: new Date().toISOString(),
        })
        .eq('id', this.state.profile.id);
      if (error) return { ok: false, error: error.message };
    }
    this.emit();
    return { ok: true };
  }

  isItemUnlocked(type: InventoryItemState['item_type'], id: string): boolean {
    return this.state.inventory.some((i) => i.item_type === type && i.item_id === id);
  }

  getWeaponState(id: WeaponId): InventoryItemState | undefined {
    return this.state.inventory.find((i) => i.item_type === 'weapon' && i.item_id === id);
  }

  async unlockItem(
    type: InventoryItemState['item_type'],
    id: string,
    cost: number,
    requiredLevel = 1
  ): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Sign in required' };
    if (this.isItemUnlocked(type, id)) return { ok: true };
    if (p.level < requiredLevel) return { ok: false, error: `Requires Level ${requiredLevel}` };
    if (p.coins < cost) return { ok: false, error: `Need ${cost} coins (you have ${p.coins})` };

    p.coins -= cost;
    const item: InventoryItemState = {
      item_type: type,
      item_id: id,
      upgrade_level: 1,
      attachments: {},
      equipped_slot: null,
    };
    this.state.inventory.push(item);

    if (this.supabase) {
      await Promise.all([
        this.supabase.from('profiles').update({ coins: p.coins }).eq('id', p.id),
        this.supabase.from('player_inventory').upsert(
          { user_id: p.id, ...item },
          { onConflict: 'user_id,item_type,item_id' }
        ),
      ]);
    }
    this.emit();
    return { ok: true };
  }

  async upgradeWeapon(id: WeaponId): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    const item = this.getWeaponState(id);
    if (!p || !item) return { ok: false, error: 'Weapon not unlocked' };
    if (item.upgrade_level >= 5) return { ok: false, error: 'Already at Max Level (5)' };
    const cost = item.upgrade_level * 220;
    if (p.coins < cost) return { ok: false, error: `Need ${cost} coins` };

    p.coins -= cost;
    item.upgrade_level += 1;
    if (this.supabase) {
      await Promise.all([
        this.supabase.from('profiles').update({ coins: p.coins }).eq('id', p.id),
        this.supabase
          .from('player_inventory')
          .update({ upgrade_level: item.upgrade_level })
          .eq('user_id', p.id)
          .eq('item_type', 'weapon')
          .eq('item_id', id),
      ]);
    }
    this.emit();
    return { ok: true };
  }

  async toggleWeaponAttachment(
    id: WeaponId,
    attachment: 'optics' | 'energyCore' | 'coolingVent'
  ): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    const item = this.getWeaponState(id);
    if (!p || !item) return { ok: false, error: 'Weapon not unlocked' };
    if (!item.attachments[attachment]) {
      const cost = 180;
      if (p.coins < cost) return { ok: false, error: `Need ${cost} coins for attachment` };
      p.coins -= cost;
      item.attachments[attachment] = true;
    } else {
      item.attachments[attachment] = false;
    }
    if (this.supabase) {
      await Promise.all([
        this.supabase.from('profiles').update({ coins: p.coins }).eq('id', p.id),
        this.supabase
          .from('player_inventory')
          .update({ attachments: item.attachments })
          .eq('user_id', p.id)
          .eq('item_type', 'weapon')
          .eq('item_id', id),
      ]);
    }
    this.emit();
    return { ok: true };
  }

  async setWeaponSkin(id: WeaponId, skinId: string): Promise<void> {
    const p = this.state.profile;
    const item = this.getWeaponState(id);
    if (!p || !item) return;
    item.attachments.skin = skinId;
    if (this.supabase) {
      await this.supabase
        .from('player_inventory')
        .update({ attachments: item.attachments })
        .eq('user_id', p.id)
        .eq('item_type', 'weapon')
        .eq('item_id', id);
    }
    this.emit();
  }

  equipWeapon(slot: 'primary' | 'secondary', id: WeaponId): void {
    if (!this.isItemUnlocked('weapon', id)) return;
    if (slot === 'primary') this.state.equippedPrimary = id;
    else this.state.equippedSecondary = id;
    this.emit();
  }

  equipAbility(slotIndex: 0 | 1 | 2, id: AbilityId): void {
    if (!this.isItemUnlocked('ability', id)) return;
    this.state.equippedAbilities[slotIndex] = id;
    this.emit();
  }

  async upgradeSuit(kind: 'armor' | 'shield'): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!p) return { ok: false, error: 'Not signed in' };
    const current = kind === 'armor' ? p.armor_level : p.shield_level;
    if (current >= 10) return { ok: false, error: 'Already at Max Level (10)' };
    const cost = current * 200;
    if (p.coins < cost) return { ok: false, error: `Need ${cost} coins` };
    p.coins -= cost;
    if (kind === 'armor') p.armor_level += 1;
    else p.shield_level += 1;
    await this.updateProfile({ coins: p.coins, armor_level: p.armor_level, shield_level: p.shield_level });
    return { ok: true };
  }

  async equipCompanion(id: CompanionId): Promise<void> {
    if (!this.isItemUnlocked('companion', id)) return;
    await this.updateProfile({ active_companion: id });
  }

  // -------------------- MATCH SUBMISSION & SERVER VALIDATION --------------------

  async submitMatchResult(payload: {
    room_id?: string | null;
    game_mode: string;
    is_multiplayer: boolean;
    ar_mode: ArModeType;
    duration_seconds: number;
    outcome: 'win' | 'loss' | 'draw';
    kills: number;
    deaths: number;
    shots_fired: number;
    shots_hit: number;
    precision_hits: number;
    damage_dealt: number;
    mission_id?: string | null;
    mission_stars?: number;
    waves_cleared?: number;
    boss_defeated?: boolean;
    opponents?: Array<{ id: string; username: string; kills: number; deaths: number; team: string }>;
  }): Promise<MatchRecord> {
    const p = this.state.profile;
    const accuracy =
      payload.shots_fired > 0
        ? Number(((payload.shots_hit / payload.shots_fired) * 100).toFixed(1))
        : 0;

    let serverValidated = false;
    let xpEarned =
      (payload.outcome === 'win' ? 160 : payload.outcome === 'draw' ? 90 : 50) +
      payload.kills * 22 +
      payload.precision_hits * 10 +
      (payload.waves_cleared || 0) * 35 +
      (payload.boss_defeated ? 150 : 0);
    let coinsEarned =
      (payload.outcome === 'win' ? 80 : payload.outcome === 'draw' ? 45 : 25) +
      payload.kills * 8 +
      (payload.waves_cleared || 0) * 18 +
      (payload.boss_defeated ? 120 : 0);
    let rankDelta = payload.is_multiplayer
      ? payload.outcome === 'win'
        ? 28
        : payload.outcome === 'draw'
        ? 5
        : -16
      : payload.outcome === 'win'
      ? 10
      : 0;
    let matchId = `m_${Date.now()}`;

    // Attempt server-authoritative validation via Supabase Edge Function
    if (this.supabase && p) {
      try {
        const { data, error } = await this.supabase.functions.invoke('validate-match', {
          body: payload,
        });
        if (!error && data) {
          serverValidated = Boolean(data.validated);
          xpEarned = Number(data.xp_earned ?? xpEarned);
          coinsEarned = Number(data.coins_earned ?? coinsEarned);
          rankDelta = Number(data.rank_delta ?? rankDelta);
          matchId = String(data.match_id || matchId);
        }
      } catch {
        // Offline / Edge Function unreachable: persist locally and mark server_validated = false
      }
    }

    const record: MatchRecord = {
      id: matchId,
      game_mode: payload.game_mode,
      is_multiplayer: payload.is_multiplayer,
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
      rank_delta: rankDelta,
      server_validated: serverValidated,
      mission_id: payload.mission_id || null,
      waves_cleared: payload.waves_cleared || 0,
      boss_defeated: payload.boss_defeated || false,
      opponents: payload.opponents || [],
      created_at: new Date().toISOString(),
    };

    // Update local profile state immediately
    if (p) {
      p.xp += xpEarned;
      p.coins += coinsEarned;
      p.level = computeLevelFromXp(p.xp);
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
    }

    // Update mission progress
    if (payload.mission_id) {
      const prev = this.state.missions[payload.mission_id];
      const stars = payload.mission_stars || (payload.outcome === 'win' ? 1 : 0);
      this.state.missions[payload.mission_id] = {
        mission_id: payload.mission_id,
        completed: Boolean(prev?.completed || payload.outcome === 'win'),
        stars: Math.max(prev?.stars || 0, stars),
        best_score: Math.max(prev?.best_score || 0, payload.damage_dealt + payload.kills * 100),
        best_time_seconds:
          payload.outcome === 'win'
            ? prev?.best_time_seconds
              ? Math.min(prev.best_time_seconds, payload.duration_seconds)
              : payload.duration_seconds
            : prev?.best_time_seconds || null,
        attempts: (prev?.attempts || 0) + 1,
      };
    }

    // Update daily/weekly/event/achievement challenges
    this.advanceChallenges(payload);

    // Append match and reward logs
    this.state.matches = [record, ...this.state.matches].slice(0, 50);
    this.state.rewards = [
      {
        id: `rew_${Date.now()}`,
        source: payload.mission_id ? `Mission ${payload.mission_id}` : payload.game_mode,
        title: `${payload.game_mode.toUpperCase()} — ${payload.outcome.toUpperCase()}`,
        xp_delta: xpEarned,
        coins_delta: coinsEarned,
        created_at: new Date().toISOString(),
      },
      ...this.state.rewards,
    ].slice(0, 50);

    this.emit();
    return record;
  }

  private advanceChallenges(payload: {
    outcome: 'win' | 'loss' | 'draw';
    kills: number;
    precision_hits: number;
    mission_id?: string | null;
    boss_defeated?: boolean;
  }): void {
    for (const ch of this.state.challenges) {
      if (ch.id === 'daily_elim_15' || ch.id === 'weekly_kills_60') {
        ch.progress = Math.min(ch.target, ch.progress + payload.kills);
      } else if (ch.id === 'daily_precision_5' || ch.id === 'ach_sharpshooter') {
        ch.progress = Math.min(ch.target, ch.progress + payload.precision_hits);
      } else if (ch.id === 'daily_mission_1' && payload.outcome === 'win') {
        ch.progress = Math.min(ch.target, ch.progress + 1);
      } else if (ch.id === 'weekly_wins_5' && payload.outcome === 'win') {
        ch.progress = Math.min(ch.target, ch.progress + 1);
      } else if ((ch.id === 'event_neon_surge' || ch.id === 'ach_boss_slayer') && payload.boss_defeated) {
        ch.progress = Math.min(ch.target, ch.progress + 1);
      } else if (ch.id === 'ach_first_blood') {
        ch.progress = Math.min(ch.target, ch.progress + 1);
      }
    }
  }

  claimChallenge(challengeId: string): { ok: boolean; error?: string } {
    const ch = this.state.challenges.find((c) => c.id === challengeId);
    const p = this.state.profile;
    if (!ch || !p) return { ok: false, error: 'Challenge unavailable' };
    if (ch.claimed) return { ok: false, error: 'Already claimed' };
    if (ch.progress < ch.target) return { ok: false, error: 'Not completed yet' };

    ch.claimed = true;
    p.xp += ch.xpReward;
    p.coins += ch.coinReward;
    p.level = computeLevelFromXp(p.xp);
    this.state.rewards = [
      {
        id: `ch_${Date.now()}`,
        source: ch.type,
        title: `Claimed: ${ch.title}`,
        xp_delta: ch.xpReward,
        coins_delta: ch.coinReward,
        created_at: new Date().toISOString(),
      },
      ...this.state.rewards,
    ].slice(0, 50);

    if (this.supabase) {
      this.supabase.from('profiles').update({ xp: p.xp, coins: p.coins, level: p.level }).eq('id', p.id);
    }
    this.emit();
    return { ok: true };
  }

  // -------------------- FRIENDS, SEARCH, BLOCK, REPORT & LEADERBOARDS --------------------

  async searchPlayers(query: string): Promise<PlayerProfile[]> {
    const q = query.trim();
    if (!q || !this.supabase) return [];
    const { data } = await this.supabase
      .from('profiles')
      .select('*')
      .or(`username.ilike.%${q}%,player_code.ilike.%${q}%`)
      .limit(15);
    const myId = this.state.profile?.id;
    return ((data || []) as PlayerProfile[]).filter((u) => u.id !== myId && !this.state.blockedIds.includes(u.id));
  }

  async loadFriends(): Promise<FriendEntry[]> {
    const p = this.state.profile;
    if (!this.supabase || !p) return this.state.friends;

    const { data } = await this.supabase
      .from('friendships')
      .select('id, requester_id, addressee_id, status')
      .or(`requester_id.eq.${p.id},addressee_id.eq.${p.id}`)
      .in('status', ['pending', 'accepted']);

    if (!data || data.length === 0) {
      this.state.friends = [];
      this.emit();
      return [];
    }

    const otherIds = data.map((f) => (f.requester_id === p.id ? f.addressee_id : f.requester_id));
    const { data: profiles } = await this.supabase
      .from('profiles')
      .select('id, username, display_name, player_code, level, rank_tier, online_status')
      .in('id', otherIds);

    const map = new Map((profiles || []).map((pr) => [pr.id, pr]));
    this.state.friends = data
      .map((row) => {
        const otherId = row.requester_id === p.id ? row.addressee_id : row.requester_id;
        const prof = map.get(otherId);
        if (!prof) return null;
        const status: FriendEntry['status'] =
          row.status === 'accepted'
            ? 'accepted'
            : row.addressee_id === p.id
            ? 'pending_incoming'
            : 'pending_outgoing';
        return {
          friendship_id: String(row.id),
          user_id: otherId,
          username: prof.username,
          display_name: prof.display_name,
          player_code: prof.player_code,
          level: prof.level,
          rank_tier: prof.rank_tier,
          online_status: prof.online_status,
          status,
        } as FriendEntry;
      })
      .filter((x): x is FriendEntry => x !== null);

    this.emit();
    return this.state.friends;
  }

  async sendFriendRequest(targetUserId: string): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!this.supabase || !p) return { ok: false, error: 'Connect Supabase Cloud to add online friends.' };
    const { error } = await this.supabase.from('friendships').insert({
      requester_id: p.id,
      addressee_id: targetUserId,
      status: 'pending',
    });
    if (error) return { ok: false, error: error.message };
    await this.loadFriends();
    return { ok: true };
  }

  async respondFriendRequest(friendshipId: string, accept: boolean): Promise<{ ok: boolean; error?: string }> {
    if (!this.supabase) return { ok: false, error: 'Offline' };
    const { error } = await this.supabase
      .from('friendships')
      .update({ status: accept ? 'accepted' : 'rejected', updated_at: new Date().toISOString() })
      .eq('id', Number(friendshipId));
    if (error) return { ok: false, error: error.message };
    await this.loadFriends();
    return { ok: true };
  }

  async removeFriend(friendshipId: string): Promise<void> {
    if (this.supabase) {
      await this.supabase.from('friendships').delete().eq('id', Number(friendshipId));
      await this.loadFriends();
    } else {
      this.state.friends = this.state.friends.filter((f) => f.friendship_id !== friendshipId);
      this.emit();
    }
  }

  async blockPlayer(targetUserId: string): Promise<void> {
    if (!this.state.blockedIds.includes(targetUserId)) {
      this.state.blockedIds.push(targetUserId);
    }
    const p = this.state.profile;
    if (this.supabase && p) {
      await this.supabase.from('blocked_players').upsert(
        { blocker_id: p.id, blocked_id: targetUserId },
        { onConflict: 'blocker_id,blocked_id' }
      );
    }
    this.emit();
  }

  async reportPlayer(
    targetUserId: string,
    reason: 'cheating' | 'abusive_chat' | 'unsportsmanlike' | 'impersonation' | 'other',
    details: string
  ): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!this.supabase || !p) {
      return { ok: true };
    }
    const { error } = await this.supabase.from('player_reports').insert({
      reporter_id: p.id,
      reported_id: targetUserId,
      reason,
      details: details.slice(0, 480),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async sendRoomInvite(roomId: string, recipientId: string): Promise<{ ok: boolean; error?: string }> {
    const p = this.state.profile;
    if (!this.supabase || !p) return { ok: false, error: 'Cloud backend required for online friend invites' };
    const { error } = await this.supabase.from('room_invites').insert({
      room_id: roomId,
      sender_id: p.id,
      recipient_id: recipientId,
      status: 'pending',
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async fetchGlobalLeaderboard(): Promise<Array<Record<string, unknown>>> {
    if (this.supabase) {
      const { data } = await this.supabase.from('global_leaderboard').select('*').limit(50);
      if (data && data.length > 0) return data;
    }
    // Honest empty/self-only state when offline (no fake leaderboard entries!)
    const p = this.state.profile;
    if (!p) return [];
    const acc = p.shots_fired > 0 ? Number(((p.shots_hit / p.shots_fired) * 100).toFixed(1)) : 0;
    return [
      {
        id: p.id,
        player_code: p.player_code,
        username: p.username,
        display_name: p.display_name,
        level: p.level,
        rank_points: p.rank_points,
        rank_tier: p.rank_tier,
        wins: p.wins,
        kills: p.kills,
        accuracy: acc,
      },
    ];
  }

  // -------------------- LOCAL STORAGE HELPERS --------------------

  private createEmptyState(): LocalGameState {
    return {
      profile: null,
      inventory: createStarterInventory(),
      missions: {},
      matches: [],
      rewards: [],
      challenges: DEFAULT_CHALLENGES.map((c) => ({ ...c })),
      friends: [],
      blockedIds: [],
      equippedPrimary: 'plasma_rifle',
      equippedSecondary: 'energy_pistol',
      equippedAbilities: ['energy_grenade', 'temp_shield', 'healing_pulse'],
    };
  }

  private loadLocalState(): LocalGameState {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.localState);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LocalGameState>;
        return {
          ...this.createEmptyState(),
          ...parsed,
          challenges:
            parsed.challenges && parsed.challenges.length > 0
              ? parsed.challenges
              : DEFAULT_CHALLENGES.map((c) => ({ ...c })),
        };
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
      // ignore quota errors
    }
  }

  private loadSettings(): GameSettings {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.settings);
      if (raw) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      }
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

  clearAllCache(): void {
    nativeBridge.clearCache();
    localStorage.removeItem(STORAGE_KEYS.settings);
    this.settings = this.loadSettings();
    this.emit();
  }

  getWeaponDamageWithUpgrades(weaponId: WeaponId): {
    damage: number;
    fireRateMs: number;
    ammoCapacity: number;
    reloadMs: number;
    precisionMultiplier: number;
  } {
    const base = WEAPONS.find((w) => w.id === weaponId) || WEAPONS[1];
    const st = this.getWeaponState(weaponId);
    const lvl = st?.upgrade_level || 1;
    const att = st?.attachments || {};
    return {
      damage: Math.round(base.damage * (1 + (lvl - 1) * 0.12) * (att.energyCore ? 1.15 : 1)),
      fireRateMs: Math.round(base.fireRateMs * (att.coolingVent ? 0.88 : 1)),
      ammoCapacity: base.ammoCapacity + (lvl - 1) * 2,
      reloadMs: Math.round(base.reloadMs * (att.coolingVent ? 0.85 : 1)),
      precisionMultiplier: Number((base.precisionMultiplier + (att.optics ? 0.25 : 0)).toFixed(2)),
    };
  }
}

export const backend = new GameBackend();
