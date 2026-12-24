// Mobeen Strike AR — Core Domain Types
// Created & Developed by Sardar Mobeen

export type GraphicsPreset = 'low' | 'medium' | 'high';
export type FpsLimit = 30 | 60;
export type CameraQuality = 'low' | 'medium' | 'high';
export type ColorblindMode = 'default' | 'protanopia' | 'deuteranopia' | 'tritanopia';
export type LanguageCode = 'en' | 'ur' | 'ar' | 'es';
export type CrosshairStyle = 'cyber_dot' | 'tactical_cross' | 'ring_pulse' | 'chevron';

export type ArModeType =
  | 'arcore_depth'
  | 'arcore_planes'
  | 'estimated_vision'
  | 'practice_fallback';

export interface DeviceCapabilities {
  manufacturer: string;
  model: string;
  device: string;
  androidVersion: string;
  sdkInt: number;
  totalRamMb: number;
  availableRamMb: number;
  isLowRamDevice: boolean;
  cpuCores: number;
  hasCamera: boolean;
  hasBackCamera: boolean;
  cameraHardwareLevel: string;
  hasGyroscope: boolean;
  hasRotationVector: boolean;
  hasAccelerometer: boolean;
  arCoreSupported: boolean;
  arCoreStatus: string;
  depthSupported: boolean;
  recommendedArMode: ArModeType;
  modeExplanation: string;
  recommendedGraphics: GraphicsPreset;
  recommendedFps: FpsLimit;
  android12Plus: boolean;
}

export interface CoverZone {
  col: number;
  row: number;
  type: 'wall_or_large_surface' | 'furniture_edge' | 'soft_cloth_or_near_object' | 'clear';
  confidence: number;
}

export interface CoverFrame {
  mode: 'CONFIRMED_ARCORE_DEPTH' | 'ESTIMATED_VISION_COVER' | 'NON_AR_PRACTICE_FALLBACK';
  ambientBrightness: number;
  centerCoverType: string;
  centerCoverStrength: number;
  zones: CoverZone[];
}

export type WeaponId =
  | 'energy_pistol'
  | 'plasma_rifle'
  | 'laser_smg'
  | 'energy_shotgun'
  | 'precision_blaster'
  | 'heavy_cannon'
  | 'dual_blasters';

export type AbilityId =
  | 'energy_grenade'
  | 'emp_device'
  | 'temp_shield'
  | 'healing_pulse'
  | 'speed_boost'
  | 'drone_scanner'
  | 'hologram_decoy';

export type CompanionId = 'scout_orb' | 'aegis_drone' | 'striker_wasp';

export interface WeaponDefinition {
  id: WeaponId;
  name: string;
  category: 'Sidearm' | 'Assault' | 'SMG' | 'Close Quarters' | 'Marksman' | 'Heavy' | 'Akimbo';
  description: string;
  damage: number;
  fireRateMs: number;
  ammoCapacity: number;
  reloadMs: number;
  rangeMeters: number;
  pellets: number;
  spread: number;
  precisionMultiplier: number;
  beamColor: string;
  accentColor: string;
  unlockLevel: number;
  unlockCost: number;
  soundType: 'pistol' | 'rifle' | 'smg' | 'shotgun' | 'sniper' | 'cannon' | 'dual';
}

export interface AbilityDefinition {
  id: AbilityId;
  name: string;
  icon: string;
  description: string;
  cooldownSec: number;
  durationSec: number;
  unlockCost: number;
  color: string;
}

export interface CompanionDefinition {
  id: CompanionId;
  name: string;
  role: string;
  description: string;
  damagePerShot: number;
  fireIntervalMs: number;
  shieldRegenBonus: number;
  unlockCost: number;
  color: string;
}

export type GameModeId =
  | 'tdm'
  | 'ffa'
  | 'private_friends'
  | '2v2'
  | '3v3'
  | '4v4'
  | 'drone_survival'
  | 'boss_battle'
  | 'mission'
  | 'practice_range'
  | 'tutorial';

export type MissionCategory =
  | 'training'
  | 'aim'
  | 'accuracy'
  | 'reload'
  | 'elimination'
  | 'defense'
  | 'survival'
  | 'timed'
  | 'boss';

export interface MissionDefinition {
  id: string;
  order: number;
  title: string;
  category: MissionCategory;
  difficulty: 'Beginner' | 'Standard' | 'Hard' | 'Elite' | 'Boss';
  description: string;
  objectiveText: string;
  requiredLevel: number;
  targetKills: number;
  timeLimitSec: number;
  minAccuracy?: number;
  requiredReloads?: number;
  defenseCoreHp?: number;
  bossId?: 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie';
  enemyTypes: EnemyType[];
  xpReward: number;
  coinReward: number;
}

export type EnemyType =
  | 'scout_drone'
  | 'striker_drone'
  | 'heavy_shield_drone'
  | 'emp_disruptor'
  | 'stealth_assassin'
  | 'practice_target'
  | 'virtual_opponent'
  | 'boss_omega'
  | 'boss_leviathan'
  | 'boss_valkyrie';

export interface PlayerProfile {
  id: string;
  player_code: string;
  username: string;
  display_name: string;
  avatar_id: string;
  avatar_url?: string | null;
  armor_skin: string;
  title: string;
  badge: string;
  is_guest: boolean;
  email?: string | null;
  email_verified?: boolean;
  level: number;
  xp: number;
  coins: number;
  rank_points: number;
  rank_tier: string;
  wins: number;
  losses: number;
  draws: number;
  matches_played: number;
  kills: number;
  deaths: number;
  shots_fired: number;
  shots_hit: number;
  precision_hits: number;
  win_streak: number;
  best_win_streak: number;
  total_play_seconds: number;
  armor_level: number;
  shield_level: number;
  active_companion: CompanionId;
  online_status: 'online' | 'in_match' | 'in_lobby' | 'offline';
  privacy_allow_invites: boolean;
  privacy_show_online: boolean;
}

export interface InventoryItemState {
  item_type: 'weapon' | 'ability' | 'skin' | 'weapon_skin' | 'companion' | 'title' | 'badge' | 'attachment';
  item_id: string;
  upgrade_level: number;
  attachments: {
    optics?: boolean;
    energyCore?: boolean;
    coolingVent?: boolean;
    skin?: string;
  };
  equipped_slot?: string | null;
}

export interface MissionProgressRecord {
  mission_id: string;
  completed: boolean;
  stars: number;
  best_score: number;
  best_time_seconds?: number | null;
  attempts: number;
}

export interface MatchRecord {
  id: string;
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
  accuracy: number;
  damage_dealt: number;
  xp_earned: number;
  coins_earned: number;
  rank_delta: number;
  server_validated: boolean;
  mission_id?: string | null;
  waves_cleared?: number;
  boss_defeated?: boolean;
  opponents: Array<{ id: string; username: string; kills: number; deaths: number; team: string }>;
  created_at: string;
}

export interface RewardHistoryEntry {
  id: string;
  source: string;
  title: string;
  xp_delta: number;
  coins_delta: number;
  item_unlocked?: string | null;
  created_at: string;
}

export interface ChallengeRecord {
  id: string;
  type: 'daily' | 'weekly' | 'event' | 'achievement';
  title: string;
  description: string;
  progress: number;
  target: number;
  xpReward: number;
  coinReward: number;
  claimed: boolean;
}

export interface GameSettings {
  graphics: GraphicsPreset;
  fpsLimit: FpsLimit;
  batterySaver: boolean;
  cameraQuality: CameraQuality;
  masterVolume: number;
  sfxVolume: number;
  musicVolume: number;
  hapticsEnabled: boolean;
  crosshairStyle: CrosshairStyle;
  crosshairColor: string;
  crosshairSize: number;
  cameraSensitivity: number;
  leftHanded: boolean;
  colorblindMode: ColorblindMode;
  language: LanguageCode;
  showCoverOverlay: boolean;
  safePlayAcknowledged: boolean;
}

export interface RoomRules {
  scoreLimit: number;
  timeLimitSec: number;
  friendlyFire: boolean;
  abilitiesEnabled: boolean;
}

export interface RoomParticipant {
  user_id: string;
  username: string;
  player_code: string;
  team: 'alpha' | 'omega' | 'ffa' | 'spectator';
  is_ready: boolean;
  is_connected: boolean;
  ping_ms: number;
  is_bot?: boolean;
}

export interface MultiplayerRoom {
  id: string;
  room_code: string;
  host_id: string;
  room_name: string;
  game_mode: GameModeId;
  is_private: boolean;
  has_password: boolean;
  max_players: number;
  allow_spectators: boolean;
  custom_rules: RoomRules;
  status: 'waiting' | 'countdown' | 'in_progress' | 'completed';
  transport: 'supabase_realtime' | 'lan_wifi' | 'local_bots';
  lan_ip?: string;
  lan_port?: number;
  participants: RoomParticipant[];
  rematch_votes: string[];
}

export interface MatchLaunchConfig {
  mode: GameModeId;
  title: string;
  mission?: MissionDefinition;
  bossId?: 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie';
  room?: MultiplayerRoom;
  spectator?: boolean;
  customRules?: RoomRules;
  practiceBots?: boolean;
}

export interface FriendEntry {
  friendship_id: string;
  user_id: string;
  username: string;
  display_name: string;
  player_code: string;
  level: number;
  rank_tier: string;
  online_status: 'online' | 'in_match' | 'in_lobby' | 'offline';
  status: 'accepted' | 'pending_incoming' | 'pending_outgoing';
}

export interface LobbyChatMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  body: string;
  created_at: string;
}
