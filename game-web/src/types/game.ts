// Mobeen Strike AR — Complete 3D AR Game Domain Types
// Created & Developed by Sardar Mobeen

export type GraphicsPreset = 'auto' | 'normal' | 'medium' | 'high' | 'hd' | 'ultra_hd' | 'low' | 'ultra';
export type FpsLimit = 'auto' | 30 | 60 | 90 | 120;
export type CameraQuality = 'low' | 'medium' | 'high';
export type OrientationMode = 'auto_rotate' | 'landscape_lock' | 'portrait_menu';
export type HudLayoutPreset = 'standard' | 'compact' | 'claw' | 'two_finger' | 'three_finger' | 'four_finger';
export type ControlFingerPreset = 'two_finger' | 'three_finger' | 'four_finger';
export type MissionDifficultyTier = 'recruit' | 'veteran' | 'elite';
export type ColorblindMode = 'default' | 'protanopia' | 'deuteranopia' | 'tritanopia';
export type LanguageCode = 'en' | 'ur' | 'ar' | 'es';
export type CrosshairStyle = 'cyber_dot' | 'tactical_cross' | 'ring_pulse' | 'chevron';
export type RarityTier = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type EmoteId =
  | 'wave'
  | 'salute'
  | 'celebrate'
  | 'laugh'
  | 'tactical_point'
  | 'sit_rest'
  | 'victory_dance'
  | 'squad_rally'
  | 'weapon_check'
  | 'thumbs_up'
  | 'battle_cry'
  | 'group_salute';

export interface EmoteDefinition {
  id: EmoteId;
  name: string;
  icon: string;
  category: 'tactical' | 'social' | 'victory' | 'group';
  durationSec: number;
  supportsGroupSync: boolean;
  description: string;
  rarity: RarityTier;
}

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
  maxRefreshRateHz?: number;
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

export type WeaponSlotCategory = 'primary' | 'secondary';
export type CameraMode = 'fp' | 'tp';
export type CurrencyType = 'strike_coins' | 'elite_diamonds';
export type RoomCodeLength = 6 | 8 | 10;
export type VehicleType =
  | 'military_jeep'
  | 'armored_suv'
  | 'sports_car'
  | 'combat_moto'
  | 'cargo_truck'
  | 'patrol_boat'
  | 'recon_heli'
  | 'armored_apc'
  | 'dune_buggy'
  | 'coastal_hovercraft';

export type WeaponId =
  // 1. Primary Slot — 12+ Distinct Pistols & Sidearms (plus legacy aliases)
  | 'glock_17'
  | 'glock_18'
  | 'desert_eagle'
  | 'm1911'
  | 'beretta_m9'
  | 'usp'
  | 'p226'
  | 'p226_tactical'
  | 'five_seven'
  | 'p250'
  | 'compact_p250'
  | 'revolver_357'
  | 'viper_pistol'
  | 'gaper'
  | 'onyx'
  | 'phantom_9'
  | 'solaris_sidearm'
  | 'mythic_eclipse'
  // 2. Secondary Slot — 22+ Distinct Main Guns: Rifles, SMGs, Shotguns, Snipers, DMR, LMG
  | 'ak_47'
  | 'ak_74'
  | 'm4a1'
  | 'm16_tactical'
  | 'scar_l'
  | 'aug'
  | 'famas'
  | 'g36'
  | 'mp5'
  | 'uzi'
  | 'mp7'
  | 'mp7_suppressed'
  | 'p90'
  | 'vector'
  | 'ump45'
  | 'm870_shotgun'
  | 'spas_12'
  | 'aa12_autoshotgun'
  | 'awm_sniper'
  | 'svd_semi_sniper'
  | 'mk14_dmr'
  | 'm249_lmg'
  | 'rpg_7'
  | 'mgl_40'
  | 'at4_launcher'
  | 'vanguard_plasma'
  | 'hyperion_smg'
  | 'nova_scatter'
  | 'spectre_precision'
  | 'titan_cannon'
  | 'gemini_dual'
  | 'helios_carbine'
  // 3. Melee Weapons (v8.1.1 Functional 3D CAD Melee Arsenal)
  | 'combat_knife'
  | 'karambit_tactical'
  | 'tactical_tomahawk'
  | 'carbon_katana';

export type TacticalId =
  | 'shield_device'
  | 'decoy_device'
  | 'repair_module'
  | 'tactical_scanner'
  | 'drone_disruptor'
  | 'sensor_beacon'
  | 'distraction_device';

export type GrenadeId =
  | 'frag_grenade'
  | 'smoke_grenade'
  | 'flashbang'
  | 'stun_grenade'
  | 'incendiary_grenade'
  | 'training_grenade'
  | 'energy_grenade'
  | 'emp_pulse';

export type AbilityId = TacticalId | GrenadeId;

export type ArmorVestId = 'light_vest' | 'medium_vest' | 'heavy_vest';
export type HelmetLevelId = 'helmet_lv1' | 'helmet_lv2' | 'helmet_lv3';
export type BackpackTierId = 'pack_small' | 'pack_tactical' | 'pack_heavy';
export type HolsterTypeId = 'standard_holster' | 'quickdraw_holster';

export type CompanionId = 'scout_orb' | 'aegis_drone' | 'striker_wasp';
export type CharacterId =
  | 'vanguard_ops'
  | 'valkyrie_prime'
  | 'aegis_titan'
  | 'ghost_recon'
  | 'ranger_khalid'
  | 'sniper_elena'
  | 'breacher_tariq'
  | 'medic_hana'
  | 'desert_hawk'
  | 'arctic_wolf'
  | 'shadow_kestrel'
  | 'urban_viper'
  | 'cyber_sarge'
  | 'coastal_marine'
  | 'mountain_ranger'
  | 'apex_commander'
  | 'captain_farooq'
  | 'major_vikram'
  | 'sgt_marcus'
  | 'lt_yusuf'
  | 'cpl_diego'
  | 'capt_amara'
  | 'spec_nadia'
  | 'sgt_zara'
  // v8.0.1 + v8.1.1 Expanded Human Roster (20 Male + 20 Female = 40 Human Operators)
  | 'col_hassan'
  | 'lt_kenji'
  | 'maj_bilal'
  | 'capt_tariq'
  | 'maj_fatima'
  | 'sgt_chloe'
  | 'lt_priya'
  | 'cpl_sofia'
  | 'capt_ayesha'
  | 'lt_hina'
  | 'sgt_meilin'
  | 'cpl_freya'
  | 'spec_zainab'
  | 'lt_camila'
  | 'sgt_nora'
  | 'capt_sana'
  // v8.1.2 Normal Clothing / Civilian Human Roster (5 Male + 5 Female = 10 Civilian Operators -> 54 Total)
  | 'civ_tariq'
  | 'civ_omar'
  | 'civ_daniel'
  | 'civ_bilal'
  | 'civ_hamza'
  | 'civ_zoya'
  | 'civ_elena'
  | 'civ_amina'
  | 'civ_sophia'
  | 'civ_maya'
  // Special Gorilla-Themed Tactical Suit Operators (4 — Separate Special Roster)
  | 'gorilla_alpha'
  | 'gorilla_silverback'
  | 'gorilla_jungle'
  | 'gorilla_gold';

export interface WeaponDefinition {
  id: WeaponId;
  name: string;
  slot: WeaponSlotCategory;
  category: string;
  rarity: RarityTier;
  description: string;
  damage: number;
  accuracyStat: number; // 0..100 display stat
  fireRateMs: number;
  ammoCapacity: number;
  reloadMs: number;
  rangeMeters: number;
  pellets: number;
  spread: number;
  precisionMultiplier: number;
  beamColor: string;
  bodyColor: string;
  accentColor: string;
  unlockLevel: number;
  unlockCost: number;
  currency?: CurrencyType;
  soundType: 'pistol' | 'rifle' | 'smg' | 'shotgun' | 'sniper' | 'cannon' | 'dual' | 'rpg' | 'melee';
  modelShape:
    | 'pistol'
    | 'heavy_pistol'
    | 'revolver'
    | 'suppressed_pistol'
    | 'rifle'
    | 'ak_rifle'
    | 'bullpup'
    | 'smg'
    | 'uzi'
    | 'p90'
    | 'vector'
    | 'shotgun'
    | 'sniper'
    | 'lmg'
    | 'cannon'
    | 'dual'
    | 'rpg'
    | 'melee';
}

export interface EquipmentDefinition {
  id: AbilityId;
  name: string;
  kind: 'tactical' | 'grenade';
  rarity: RarityTier;
  icon: string;
  description: string;
  cooldownSec: number;
  durationSec: number;
  maxChargesPerMatch: number;
  unlockCost: number;
  currency?: CurrencyType;
  color: string;
  glbId?: string;
}

export interface CompanionDefinition {
  id: CompanionId;
  name: string;
  role: string;
  rarity: RarityTier;
  description: string;
  damagePerShot: number;
  fireIntervalMs: number;
  shieldRegenBonus: number;
  unlockCost: number;
  currency?: CurrencyType;
  color: string;
}

export interface CharacterDefinition {
  id: CharacterId;
  name: string;
  callsign: string;
  gender: 'male' | 'female';
  category?: 'human' | 'special';
  outfitCategory?: 'military' | 'civilian' | 'gorilla';
  rigModel?: 'soldier_vanguard' | 'soldier_valkyrie' | 'soldier_heavy' | 'soldier_specops';
  outfitStyle?:
    | 'plate_carrier'
    | 'bomber_jacket'
    | 'officer_coat'
    | 'swat_rig'
    | 'desert_rig'
    | 'arctic_parka'
    | 'recon_vest'
    | 'gorilla_heavy'
    | 'civilian_suit'
    | 'civilian_hoodie'
    | 'civilian_trench'
    | 'civilian_casual'
    | 'civilian_blazer';
  rarity: RarityTier;
  description: string;
  primaryColor: string;
  secondaryColor?: string;
  visorColor: string;
  unlockLevel?: number;
  unlockCost: number;
  currency?: CurrencyType;
  bonusText: string;
  facialHair?: 'full_beard' | 'trimmed_beard' | 'goatee' | 'stubble' | 'moustache' | 'handlebar' | 'clean_shaven';
  skinTone?: string;
  eyeColor?: string;
  ageLook?: 'young' | 'prime' | 'veteran';
  hairStyle?: 'buzz' | 'short_tactical' | 'swept' | 'long_wavy' | 'ponytail' | 'bun' | 'bob' | 'braid' | 'mohawk' | 'parted_officer';
  hairColor?: string;
  headgear?: 'fast_helmet' | 'nvg_helmet' | 'boonie_hat' | 'beret' | 'headset' | 'tactical_cap' | 'balaclava' | 'gorilla_helm' | 'none';
  buildScale?: [number, number, number];
  signatureEmote?: EmoteId;
  roleTag?: string;
}

export interface LoadoutPreset {
  name: string;
  primary: WeaponId;
  secondary: WeaponId;
  special: WeaponId;
  tactical: TacticalId;
  grenade: GrenadeId;
  character: CharacterId;
}

export type GunsmithSlot =
  | 'optic'
  | 'muzzle'
  | 'barrel'
  | 'handguard'
  | 'underbarrel'
  | 'magazine'
  | 'stock'
  | 'rail';

export type GunsmithAttachmentId =
  | 'optic_red_dot'
  | 'optic_holo'
  | 'optic_2x'
  | 'optic_3x'
  | 'optic_acog_4x'
  | 'optic_6x'
  | 'optic_sniper_8x'
  | 'muzzle_suppressor'
  | 'muzzle_brake'
  | 'muzzle_compensator'
  | 'barrel_extended'
  | 'barrel_cqb'
  | 'handguard_quadrail'
  | 'handguard_carbon'
  | 'grip_foregrip'
  | 'grip_tactical'
  | 'mag_extended'
  | 'mag_quick'
  | 'mag_drum'
  | 'stock_tactical'
  | 'stock_skeleton'
  | 'rail_laser'
  | 'rail_flashlight';

export interface GunsmithAttachmentDef {
  id: GunsmithAttachmentId;
  slot: GunsmithSlot;
  name: string;
  description: string;
  cost: number;
  damageDelta: number;
  accuracyDelta: number;
  ammoDelta: number;
  reloadDeltaMs: number;
  zoomFov?: number;
  compatibleSlots?: WeaponSlotCategory[];
}

export interface WeaponCustomization {
  skinId: string;
  primaryColor: string;
  energyColor: string;
  animatedFinish: 'none' | 'plasma_pulse' | 'holo_grid' | 'solar_flux' | 'camo_woodland' | 'camo_arctic' | 'camo_desert' | 'carbon_weave' | 'gold_metallic';
  optics?: boolean;
  energyCore?: boolean;
  coolingVent?: boolean;
  optic?: GunsmithAttachmentId | null;
  muzzle?: GunsmithAttachmentId | null;
  barrel?: GunsmithAttachmentId | null;
  handguard?: GunsmithAttachmentId | null;
  underbarrel?: GunsmithAttachmentId | null;
  magazine?: GunsmithAttachmentId | null;
  stock?: GunsmithAttachmentId | null;
  rail?: GunsmithAttachmentId | null;
}

export type OpenWorldMapId =
  | 'ow_mountain_valley'
  | 'ow_river_forest'
  | 'ow_urban_industrial'
  | 'ow_desert_outpost'
  | 'ow_pakistan_metro'
  | 'ow_istanbul_coast';

export type MapId =
  | 'tactical_residence'
  | 'open_world'
  | OpenWorldMapId
  | 'urban_outpost'
  | 'industrial_facility'
  | 'desert_outpost'
  | 'forest_tactical'
  | 'mountain_ridge'
  | 'waterfront_harbor'
  | 'indoor_cqb'
  | 'night_ops'
  | 'tdm_compound'
  | 'tdm_warehouse';

export type TeamId = 'alpha' | 'omega' | 'delta' | 'bravo' | 'echo' | 'foxtrot' | 'ffa' | 'spectator';
export type BotDifficulty = 'easy' | 'normal' | 'hard';

export type GameModeId =
  | 'open_world'
  | 'solo'
  | 'ffa'
  | 'tdm'
  | '1v1'
  | '2v2'
  | '3v3'
  | '4v4'
  | '2v2v2'
  | '2v3'
  | '3v3v2'
  | 'custom_teams'
  | '5v5'
  | '6v6'
  | '8v8'
  | '10v10'
  | '12v12'
  | 'private_friends'
  | 'ranked'
  | 'casual'
  | 'drone_survival'
  | 'boss_hunt'
  | 'elimination'
  | 'objective_defense'
  | 'coop_missions'
  | 'capture_core'
  | 'domination'
  | 'coop_boss_raid'
  | 'extraction'
  | 'cyber_war'
  | 'alien_invasion'
  | 'mech_battles'
  | 'squad_missions'
  | 'mission'
  | 'training_ground'
  | 'daily_challenge'
  | 'special_event';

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

export type EnemyType =
  | 'scout_drone'
  | 'striker_drone'
  | 'heavy_shield_drone'
  | 'uav_large'
  | 'emp_disruptor'
  | 'stealth_assassin'
  | 'practice_target'
  | 'virtual_opponent'
  | 'boss_omega'
  | 'boss_leviathan'
  | 'boss_valkyrie';

export interface MissionStage {
  label: string;
  targetKills: number;
  checkpointReward?: string;
}

export interface MissionDefinition {
  id: string;
  order: number;
  chapter?: number;
  chapterTitle?: string;
  location?: string;
  storyBrief?: string;
  artwork?: string;
  stages?: MissionStage[];
  mapId?: MapId;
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
  diamondReward?: number;
  coopSupported?: boolean;
  maxCoopPlayers?: number;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  showOnline: boolean;
  allowFriendRequests: boolean;
  allowInvites: boolean;
  showMatchHistory: boolean;
  safePlayParentalLock: boolean;
}

export interface AlertSettings {
  matchInvites: boolean;
  friendRequests: boolean;
  dailyRewards: boolean;
  missionReminders: boolean;
  squadAlerts: boolean;
  events: boolean;
}

export interface PlayerProfile {
  id: string;
  player_code: string;
  full_name?: string;
  username: string;
  display_name: string;
  country_code: string;
  avatar_id: string;
  avatar_url?: string | null;
  character_id: CharacterId;
  operator_gender?: 'male' | 'female';
  skin_tone?: string;
  hairstyle?: string;
  armor_skin: string;
  jacket_skin?: string;
  outfit_skin?: string;
  helmet_skin?: string;
  mask_skin?: string;
  backpack_skin?: string;
  gloves_skin?: string;
  boots_skin?: string;
  knee_pads_skin?: string;
  shoulder_gear_skin?: string;
  belt_skin?: string;
  armor_vest?: ArmorVestId;
  helmet_tier?: HelmetLevelId;
  backpack_tier?: BackpackTierId;
  holster_type?: HolsterTypeId;
  vehicle_skin?: string;
  emblem?: string;
  banner?: string;
  drone_skin: string;
  title: string;
  badge: string;
  squad_id?: string | null;
  squad_name?: string | null;
  squad_tag?: string | null;
  is_guest: boolean;
  email?: string | null;
  email_verified?: boolean;
  google_linked?: boolean;
  level: number;
  xp: number;
  coins: number;
  diamonds?: number;
  platinum?: number;
  battle_pass_xp: number;
  battle_pass_tier: number;
  daily_login_streak: number;
  last_daily_claim_date?: string | null;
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
  privacy_settings: PrivacySettings;
  alert_settings: AlertSettings;
}

export interface InventoryItemState {
  item_type:
    | 'primary'
    | 'secondary'
    | 'tactical'
    | 'grenade'
    | 'skin'
    | 'weapon_skin'
    | 'drone_skin'
    | 'vehicle_skin'
    | 'character'
    | 'companion'
    | 'title'
    | 'badge'
    | 'attachment'
    | 'jacket'
    | 'outfit'
    | 'mask'
    | 'backpack'
    | 'armor_vest'
    | 'helmet_tier'
    | 'backpack_tier'
    | 'holster_type';
  item_id: string;
  rarity: RarityTier;
  upgrade_level: number;
  mastery_xp: number;
  custom_config: Partial<WeaponCustomization>;
  equipped_slot?: string | null;
}

export interface StoreTransaction {
  id: string;
  item_id: string;
  item_name: string;
  category: string;
  currency?: CurrencyType;
  coins_spent: number;
  coins_earned: number;
  diamonds_spent?: number;
  diamonds_earned?: number;
  balance_after: number;
  created_at: string;
}

export interface BattlePassReward {
  tier: number;
  title: string;
  type: 'coins' | 'skin' | 'weapon' | 'title' | 'badge' | 'drone_skin';
  value: string | number;
  rarity: RarityTier;
  icon: string;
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
  is_ranked?: boolean;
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
  diamonds_earned?: number;
  platinum_earned?: number;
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
  type: 'daily' | 'weekly' | 'event' | 'achievement' | 'collection';
  title: string;
  description: string;
  progress: number;
  target: number;
  xpReward: number;
  coinReward: number;
  claimed: boolean;
}

export interface NotificationItem {
  id: string;
  category: 'match_invite' | 'friend_request' | 'squad_invite' | 'daily_reward' | 'event' | 'system';
  title: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface SquadInfo {
  id: string;
  name: string;
  tag: string;
  badge: string;
  description: string;
  leader_id: string;
  total_xp: number;
  total_wins: number;
  total_matches: number;
  member_count: number;
  members?: Array<{ user_id: string; username: string; role: 'leader' | 'officer' | 'member'; level: number }>;
}

export interface GameSettings {
  graphics: GraphicsPreset;
  fpsLimit: FpsLimit;
  textureQuality: 'low' | 'medium' | 'high';
  shadowQuality: 'off' | 'low' | 'high';
  effectsQuality: 'low' | 'medium' | 'high';
  resolutionScale: number;
  dynamicResolution: boolean;
  batterySaver: boolean;
  cameraQuality: CameraQuality;
  cameraMode?: CameraMode;
  buttonSize?: number;
  autoPickup?: boolean;
  rememberMe?: boolean;
  masterVolume: number;
  sfxVolume: number;
  weaponVolume?: number;
  ambientVolume?: number;
  musicVolume: number;
  voiceVolume?: number;
  voiceChatMode: 'muted' | 'ptt' | 'open';
  hapticsEnabled: boolean;
  hapticsIntensity?: 'low' | 'medium' | 'strong';
  crosshairStyle: CrosshairStyle;
  crosshairColor: string;
  crosshairSize: number;
  cameraSensitivity: number;
  aimSensitivity: number;
  adsSensitivity: number;
  invertY?: boolean;
  fovDeg?: number;
  autoReload?: boolean;
  gyroEnabled: boolean;
  orientationMode: OrientationMode;
  hudLayout: HudLayoutPreset;
  controlPreset?: ControlFingerPreset;
  savedHudPresetName?: string;
  fireButtonOffsetX?: number;
  fireButtonOffsetY?: number;
  fireButtonOpacity?: number;
  aimButtonOffsetX?: number;
  adsButtonOffsetY?: number;
  aimButtonOpacity?: number;
  joystickOffsetX?: number;
  joystickOffsetY?: number;
  reloadButtonOffsetY?: number;
  displayRefreshRateHz?: number;
  equippedEmotes?: EmoteId[];
  extraAction1?: 'flashlight' | 'drone' | 'medkit' | 'grenade' | 'reload' | 'crouch' | 'emote' | 'vehicle' | 'melee_swap';
  extraAction2?: 'flashlight' | 'drone' | 'medkit' | 'grenade' | 'reload' | 'crouch' | 'emote' | 'vehicle' | 'melee_swap';
  leftHanded: boolean;
  autoRotation: boolean;
  hudOpacity: number;
  colorblindMode: ColorblindMode;
  language: LanguageCode;
  showCoverOverlay: boolean;
  minimapNorthUp?: boolean;
  safePlayAcknowledged: boolean;
}

export interface RoomJoinRequest {
  id: number;
  room_id: string;
  requester_id: string;
  requester_name: string;
  requester_code: string;
  requested_team: TeamId;
  status: 'pending' | 'approved' | 'rejected';
}

export interface RoomRules {
  scoreLimit: number;
  timeLimitSec: number;
  friendlyFire: boolean;
  abilitiesEnabled: boolean;
  mapId?: MapId;
  teamCount?: number;
  teamSizes?: string;
  botDifficulty?: BotDifficulty;
}

export interface RoomParticipant {
  user_id: string;
  username: string;
  player_code: string;
  avatar_id?: string;
  online_status?: 'online' | 'reconnecting' | 'offline';
  team: TeamId;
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
  map_id?: MapId;
  team_count?: number;
  team_sizes?: string;
  is_private: boolean;
  has_password: boolean;
  require_host_approval?: boolean;
  bots_enabled?: boolean;
  autoBots?: boolean;
  autoDrones?: boolean;
  autoNpcEnemies?: boolean;
  bot_difficulty?: BotDifficulty;
  expires_at?: string;
  max_players: number;
  allow_spectators: boolean;
  custom_rules: RoomRules;
  status: 'waiting' | 'countdown' | 'in_progress' | 'completed';
  transport: 'supabase_realtime' | 'lan_wifi' | 'local_bots';
  lan_ip?: string;
  lan_port?: number;
  match_id?: string;
  match_started_at?: number;
  participants: RoomParticipant[];
  pending_requests?: RoomJoinRequest[];
  rematch_votes: string[];
}

export interface MatchLaunchConfig {
  mode: GameModeId;
  title: string;
  mapId?: MapId;
  botDifficulty?: BotDifficulty;
  missionDifficulty?: MissionDifficultyTier;
  isRanked?: boolean;
  mission?: MissionDefinition;
  bossId?: 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie';
  room?: MultiplayerRoom;
  matchId?: string;
  matchStartedAt?: number;
  spectator?: boolean;
  customRules?: RoomRules;
  practiceBots?: boolean;
  forceNonAr?: boolean;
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
