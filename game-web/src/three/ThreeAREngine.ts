// Mobeen Strike AR — Hardware-Accelerated Three.js 3D AR Combat Engine
// Created & Developed by Sardar Mobeen
// Renders true 3D PBR drones, multi-phase 3D bosses, 3D first-person hands + customized weapons,
// 3D plasma projectiles, explosions, companion drones & tactical equipment over the live CameraX rear camera.

import * as THREE from 'three';
import { soundEngine, type VoiceCalloutId } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { multiplayerSync, type NetCombatEvent } from '../backend/MultiplayerSync';
import {
  BACKPACK_SKINS,
  BOSS_DEFINITIONS,
  CHARACTERS,
  COLORBLIND_PALETTES,
  COMPANIONS,
  EMOTES,
  EQUIPMENT,
  getWeaponById,
  JACKET_SKINS,
  MASK_SKINS,
  OUTFIT_SKINS,
  VEHICLE_SKINS,
} from '../data/catalog';
import {
  ARMOR_VESTS,
  BACKPACK_TIERS,
  HELMET_TIERS,
  HOLSTER_TYPES,
} from '../data/gunsmithCatalog';
import { nativeBridge } from '../native/NativeBridge';
import type {
  AbilityId,
  ArModeType,
  CameraMode,
  CoverFrame,
  EmoteId,
  EnemyType,
  GameSettings,
  GraphicsPreset,
  MatchLaunchConfig,
  WeaponId,
} from '../types/game';
import {
  applyTacticalEnvironment,
  getBrushedMetalBump,
  getPolymerGripBump,
  getTacticalFabricTexture,
} from './PbrMaterials';
import { assetManager } from './AssetManager';
import {
  computeMuzzleToTargetDir,
  hasLineOfSight,
  raycastAnatomicalHitbox,
  raycastColliders,
  selectAntiSpawnCampPoint,
} from './BallisticsEngine';
import { buildOpenWorldEnvironment, type BuiltOpenWorld, type DrivableVehicle } from './OpenWorldBuilder';
import { buildRealisticOperator3D, type RealisticOperatorRig } from './RealisticOperatorBuilder';
import {
  buildTacticalArena,
  isPointInsideZones,
  resolveArenaCollision,
  type ColliderBox,
  type TacticalArena,
} from './TacticalArenaBuilder';
import { buildDrone3D, buildWeapon3D } from './ThreeAssetFactory';
import type { TeamId } from '../types/game';

interface Entity3D {
  id: string;
  name: string;
  type: EnemyType;
  team: 'alpha' | 'omega' | 'delta' | 'bravo' | 'echo' | 'foxtrot' | 'enemy';
  mesh: THREE.Group;
  coreMesh: THREE.Mesh;
  shieldMesh?: THREE.Mesh;
  ringMesh?: THREE.Mesh;
  rotors?: THREE.Object3D[];
  anchorPos: THREE.Vector3;
  velocity: THREE.Vector3;
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  hitRadius: number;
  color: string;
  isBoss?: boolean;
  bossPhase?: number;
  stunUntil: number;
  slowUntil: number;
  nextShotAt: number;
  hitFlashUntil: number;
  isRemotePlayer?: boolean;
  targetPos?: THREE.Vector3;
  yaw?: number;
  magAmmo?: number;
  reloadUntil?: number;
  downed?: boolean;
}

interface Bolt3D {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  expiresAt: number;
}

interface Debris3D {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  expiresAt: number;
}

interface Pickup3D {
  id: string;
  kind: 'ammo' | 'health' | 'shield' | 'coins' | 'tactical';
  mesh: THREE.Group;
  position: THREE.Vector3;
  expiresAt: number;
}

interface MpCoinTarget3D {
  id: string;
  coins: number;
  diamonds: number;
  mesh: THREE.Group;
  position: THREE.Vector3;
  expiresAt: number;
  claimed?: boolean;
}

export interface ConnectedPlayerHudStatus {
  id: string;
  name: string;
  avatar: string;
  hp: number;
  maxHp: number;
  team: string;
  alive: boolean;
  isSelf?: boolean;
}

export interface HudSnapshot3D {
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  vestName: string;
  vestDurability: number;
  vestMaxDurability: number;
  helmetName: string;
  helmetDurability: number;
  helmetMaxDurability: number;
  ammo: number;
  maxAmmo: number;
  reserveAmmo: number;
  reloading: boolean;
  reloadProgress: number;
  weaponName: string;
  weaponId: WeaponId;
  activeOpticName: string;
  activeOpticZoomFov: number;
  activeSlot: 'primary' | 'secondary' | 'special';
  slotNames: { primary: string; secondary: string; special: string };
  kills: number;
  deaths: number;
  accuracy: number;
  timeRemainingSec: number;
  objectiveBanner: string;
  dynamicEventBanner?: string;
  wave: number;
  scoreAlpha: number;
  scoreOmega: number;
  defenseCoreHp?: number;
  defenseCoreMaxHp?: number;
  bossName?: string;
  bossHpPct?: number;
  bossShieldPct?: number;
  bossPhase?: number;
  abilityCooldowns: Record<AbilityId, number>;
  abilityCharges: Record<AbilityId, number>;
  activeEffects: string[];
  killFeed: string[];
  radarBlips: Array<{ x: number; z: number; color: string; isBoss?: boolean; label?: string }>;
  connectedPlayers: ConnectedPlayerHudStatus[];
  spectatingName?: string;
  arSurfaceLocked?: boolean;
  arModeLabel: string;
  coverStatus: string;
  cameraFailed: boolean;
  calibrated: boolean;
  paused: boolean;
  pingMs: number;
  fps: number;
  hitMarker: 'none' | 'normal' | 'precision';
  damageFlash: boolean;
  flashbangActive: boolean;
  spectator: boolean;
  crouching: boolean;
  sprinting: boolean;
  ads: boolean;
  isTacticalMap: boolean;
  isOpenWorld: boolean;
  isRoomScaleAr: boolean;
  pickupsCollected: number;
  cameraMode: CameraMode;
  droneCameraActive: boolean;
  droneAltitudeM: number;
  droneCameraZoom2x: boolean;
  droneBatteryPct: number;
  droneMissiles: number;
  droneLockedTarget?: string;
  canUseDroneCamera: boolean;
  zoneName?: string;
  weatherMode?: 'day' | 'dusk' | 'night' | 'rain';
  activeVehicleName?: string;
  activeVehicleHpPct?: number;
  activeVehicleSpeedKmh?: number;
  nearbyVehiclePrompt?: string;
  nearbyInteractPrompt?: string;
  swimming?: boolean;
  arTrackingState?: string;
  headingDeg: number;
  indoor: boolean;
  targetedEnemy?: {
    name: string;
    hpPct: number;
    shieldPct: number;
    screenX: number;
    screenY: number;
  };
  hitZoneLabel?: string;
  respawnSec?: number;
  spawnProtected?: boolean;
  activeEmoteName?: string;
  nearbyRevivePrompt?: string;
  mpCoinAlert?: string;
}

export interface MatchSummaryPayload3D {
  match_id: string;
  cancelled?: boolean;
  config: MatchLaunchConfig;
  outcome: 'win' | 'loss' | 'draw';
  duration_seconds: number;
  kills: number;
  deaths: number;
  shots_fired: number;
  shots_hit: number;
  precision_hits: number;
  damage_dealt: number;
  reloads_completed: number;
  waves_cleared: number;
  boss_defeated: boolean;
  mission_stars: number;
  ar_mode: ArModeType;
  mp_coins_collected?: number;
  mp_diamonds_collected?: number;
  opponents: Array<{ id: string; username: string; kills: number; deaths: number; team: string }>;
}

export class ThreeAREngine {
  private readonly matchSessionId = `msar_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private config: MatchLaunchConfig;
  private settings: GameSettings;
  private onHudUpdate: (hud: HudSnapshot3D) => void;
  private onMatchComplete: (summary: MatchSummaryPayload3D) => void;

  // 3D Weapon Rig, Full-Body TP Operator & Open World
  private weaponPivot = new THREE.Group();
  private weaponModelGroup: THREE.Group | null = null;
  private weaponBoltGroup: THREE.Group | null = null;
  private weaponMagGroup: THREE.Group | null = null;
  private weaponBoltRestZ = 0;
  private weaponMagRestY = 0;
  private weaponBasePos = new THREE.Vector3(0.27, -0.27, -0.58);
  private weaponMuzzleLocal = new THREE.Vector3(0.28, -0.22, -0.95);
  private muzzleLight = new THREE.PointLight(0xffb74d, 0, 5.5);
  private companionMesh = new THREE.Group();
  private companionRotors: THREE.Object3D[] = [];
  private decoyMesh: THREE.Group | null = null;
  private tacticalArena: TacticalArena | null = null;
  private openWorld: BuiltOpenWorld | null = null;
  private activeVehicle: DrivableVehicle | null = null;
  private weatherMode: 'day' | 'dusk' | 'night' | 'rain' = 'day';
  private swimming = false;
  private cameraMode: CameraMode = 'fp';
  private playerThirdPersonMesh: THREE.Group | null = null;
  private arTrackingState = 'CALIBRATED';
  private arPoseOffset = new THREE.Vector3();
  private unsubArPose: (() => void) | null = null;
  private npcTalkedOnce = false;

  // FPS/TPS Movement, Jump, Stance, ADS & Audio Timing
  private playerPos = new THREE.Vector3(0, 1.68, 9.5);
  private jumpOffsetY = 0;
  private jumpVelY = 0;
  private isGrounded = true;
  private isIndoor = false;
  private moveInput = { x: 0, y: 0 };
  private keysPressed = new Set<string>();
  private sprinting = false;
  private crouching = false;
  private adsActive = false;
  private adsBlend = 0;
  private baseFov = 62;
  private bobPhase = 0;
  private nextFootstepMs = 0;
  private reloadAudioStage = 0;

  private running = false;
  private rafId = 0;
  private lastFrameMs = 0;
  private startTimeMs = 0;
  private lastHudPushMs = 0;
  private fpsCounter = 60;

  // AR Tracking & Calibration
  private cameraActive = false;
  private arMode: ArModeType = 'estimated_vision';
  private coverFrame: CoverFrame | null = null;
  private calibrated = false;
  private baseYaw: number | null = null;
  private basePitch: number | null = null;
  private targetYaw = 0;
  private targetPitch = 0;
  private dragYaw = 0;
  private dragPitch = 0;
  private aimLagYaw = 0;
  private aimLagPitch = 0;
  private isDragging = false;
  private lookPointerId: number | null = null;
  private lastTouchX = 0;
  private lastTouchY = 0;
  private processedHitEventIds = new Set<string>();
  private processedHitOrder: string[] = [];
  private hitSeq = 0;

  // Player Combat State (Phase 8: 100 HP base + Functional Armor Vest & Helmet Durability + Backpack + Holster)
  private hp = 100;
  private maxHp = 100;
  private shield = 60;
  private maxShield = 60;
  private vestName = 'Light Tactical Vest';
  private vestReduction = 0.2;
  private vestDurability = 60;
  private vestMaxDurability = 60;
  private helmetName = 'Lv.1 Kevlar Helmet';
  private helmetReduction = 0.2;
  private helmetDurability = 45;
  private helmetMaxDurability = 45;
  private holsterSwapMs = 340;
  private eliminatedSpectator = false;
  private spectateIndex = 0;
  private lastEnemySpottedMs = 0;
  private arPlacementRing: THREE.Mesh | null = null;
  private arSurfaceAnchor = new THREE.Vector3(0, 0, -5);
  private arSurfaceLocked = false;
  private activeHazardZones: Array<{ kind: 'fire' | 'smoke' | 'sensor'; pos: THREE.Vector3; radius: number; expiresAt: number; mesh: THREE.Object3D; nextTickAt: number }> = [];
  private lastDamagedAt = 0;
  private damageFlashUntil = 0;
  private hitMarkerUntil = 0;
  private hitMarkerPrecision = false;
  private flashbangUntil = 0;
  private activeSlot: 'primary' | 'secondary' | 'special' = 'primary';
  private ammoMap: Record<'primary' | 'secondary' | 'special', number> = { primary: 30, secondary: 15, special: 20 };
  private reserveAmmoMap: Record<'primary' | 'secondary' | 'special', number> = { primary: 120, secondary: 60, special: 80 };
  private lowHealthWarned = false;
  private lastDetectedEnemyId = '';
  private thermalLowFpsSec = 0;
  private thermalDownscaled = false;
  private droneCameraActive = false;
  private droneCameraZoom2x = false;
  private reconDronePos = new THREE.Vector3(0, 3.4, 6.0);
  private droneBattery = 100;
  private droneMissiles = 4;
  private droneAltitudeInput: -1 | 0 | 1 = 0;
  private droneLockedEnemyId: string | null = null;
  private droneLastStrikeMs = 0;
  private reconDroneSavedPitch = 0;
  private paused = false;
  private pausedAccumMs = 0;
  private pauseStartedAt = 0;
  private dynamicEventBanner = '';
  private dynamicEventUntil = 0;
  private nextDynamicEventAt = 0;
  private overchargeEventUntil = 0;
  private empHazardUntil = 0;
  private extractionCores = 0;
  private unsubOrient: (() => void) | null = null;
  private reloading = false;
  private reloadStartMs = 0;
  private reloadDurationMs = 1400;
  private lastFireMs = 0;
  private recoil = 0;
  private isFiringHeld = false;

  // Equipment & Cooldowns
  private abilityReadyAt: Record<string, number> = {};
  private abilityCharges: Record<string, number> = {};
  private tempShieldUntil = 0;
  private scannerUntil = 0;
  private decoyUntil = 0;
  private companionNextShot = 0;

  // Match Progression & v5.1 Cinematic / Animation Timers
  private kills = 0;
  private deaths = 0;
  private shotsFired = 0;
  private shotsHit = 0;
  private precisionHits = 0;
  private damageDealt = 0;
  private reloadsCompleted = 0;
  private wave = 1;
  private scoreAlpha = 0;
  private scoreOmega = 0;
  private defenseCoreHp = 0;
  private defenseCoreMaxHp = 0;
  private bossDefeated = false;
  private timeLimitSec = 180;
  private killFeed: string[] = [];
  private introCinematicStartMs = 0;
  private introCinematicUntil = 0;
  private missionStageIndex = 0;
  private difficultyMult = 1.0;
  private switchAnimUntil = 0;
  private throwAnimUntil = 0;

  private myTeam: TeamId = 'alpha';
  private playerScores = new Map<string, { id: string; username: string; kills: number; deaths: number; team: string }>();
  private entities: Entity3D[] = [];
  private bolts: Bolt3D[] = [];
  private debris: Debris3D[] = [];
  private pickups: Pickup3D[] = [];
  private pickupsCollected = 0;
  private weaponLoadToken = 0;
  private nextNetSyncMs = 0;
  private raycaster = new THREE.Raycaster();

  private unsubSensor: (() => void) | null = null;
  private unsubCover: (() => void) | null = null;
  private unsubNet: (() => void) | null = null;

  // v8.0.0 Ballistics, TDM Respawn, Gameplay Emotes, Co-op Revive & Shootable MP Coin Pickups
  private spawnProtectionUntil = 0;
  private respawnAtMs = 0;
  private activeEmoteId: EmoteId | null = null;
  private emoteUntilMs = 0;
  private emotePrevCamMode: CameraMode = 'fp';
  private hitZoneLabel = '';
  private hitZoneUntil = 0;
  private activeMpCoin: MpCoinTarget3D | null = null;
  private claimedMpCoinIds = new Set<string>();
  private nextMpCoinSpawnMs = 0;
  private mpCoinsCollected = 0;
  private mpDiamondsCollected = 0;
  private mpCoinAlert = '';
  private mpCoinAlertUntil = 0;
  private nearbyReviveEntityId: string | null = null;

  private resolveEffectiveGraphics(preset: GraphicsPreset): 'normal' | 'medium' | 'high' | 'hd' | 'ultra_hd' {
    if (preset === 'low' || preset === 'normal') return 'normal';
    if (preset === 'medium') return 'medium';
    if (preset === 'high') return 'high';
    if (preset === 'hd') return 'hd';
    if (preset === 'ultra' || preset === 'ultra_hd') return 'ultra_hd';
    // 'auto' — detect actual device cores/memory cleanly
    const cores = navigator.hardwareConcurrency || 4;
    const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 4;
    if (cores >= 8 && mem >= 6) return 'hd';
    if (cores >= 6 && mem >= 4) return 'high';
    if (cores >= 4) return 'medium';
    return 'normal';
  }

  constructor(
    canvas: HTMLCanvasElement,
    config: MatchLaunchConfig,
    onHudUpdate: (hud: HudSnapshot3D) => void,
    onMatchComplete: (summary: MatchSummaryPayload3D) => void
  ) {
    this.canvas = canvas;
    this.config = config;
    this.settings = backend.getSettings();
    this.onHudUpdate = onHudUpdate;
    this.onMatchComplete = onMatchComplete;
    this.difficultyMult =
      config.missionDifficulty === 'recruit' ? 0.8 : config.missionDifficulty === 'elite' ? 1.35 : 1.0;
    assetManager.setTextureQuality(this.settings.textureQuality || 'medium');

    const gfxTier = this.resolveEffectiveGraphics(this.settings.graphics);
    const enableShadows = gfxTier !== 'normal' && !this.settings.batterySaver;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: gfxTier !== 'normal',
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    const dprByTier: Record<'normal' | 'medium' | 'high' | 'hd' | 'ultra_hd', number> = {
      normal: 1.0,
      medium: 1.25,
      high: 1.5,
      hd: 1.75,
      ultra_hd: 2.0,
    };
    const maxDpr = dprByTier[gfxTier];
    const scale = Math.max(0.6, Math.min(1.0, this.settings.resolutionScale || 1.0));
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr) * scale);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = gfxTier === 'ultra_hd' || gfxTier === 'hd' ? 1.22 : 1.16;
    if (enableShadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);
    const farClip = gfxTier === 'ultra_hd' ? 420 : gfxTier === 'hd' ? 340 : gfxTier === 'high' ? 280 : gfxTier === 'medium' ? 230 : 185;
    // Phase 1 Fix: near = 0.04 prevents weapon/arm near-plane clipping polygons!
    const baseFov = Math.max(60, Math.min(95, Math.round(this.settings.fovDeg || 68)));
    this.camera = new THREE.PerspectiveCamera(baseFov, 1, 0.04, farClip);
    this.scene.add(this.camera);

    // v8.1.1 Working Tactical Flashlight mounted directly to camera (auto-ON in Night Ops or via 🔦 / L key)
    const fl = new THREE.SpotLight(0xfff5e0, this.config.mapId === 'night_ops' ? 6.5 : 0, 56, Math.PI / 5.4, 0.48, 1.15);
    fl.position.set(0.14, -0.06, 0);
    fl.target.position.set(0, -0.04, -12);
    this.camera.add(fl);
    this.camera.add(fl.target);
    this.camera.userData.tacticalFlashlight = fl;
    this.camera.userData.flashlightOn = this.config.mapId === 'night_ops';

    this.hemiLight = new THREE.HemisphereLight(0xc8dcf5, 0x262d36, 0.92);
    this.scene.add(this.hemiLight);
    this.sunLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    this.sunLight.position.set(14, 22, 12);
    if (enableShadows) {
      this.sunLight.castShadow = true;
      const sSize = gfxTier === 'ultra_hd' ? 2048 : gfxTier === 'hd' ? 1536 : gfxTier === 'high' ? 1024 : 512;
      this.sunLight.shadow.mapSize.set(sSize, sSize);
      this.sunLight.shadow.camera.near = 2;
      this.sunLight.shadow.camera.far = 90;
      this.sunLight.shadow.camera.left = -36;
      this.sunLight.shadow.camera.right = 36;
      this.sunLight.shadow.camera.top = 36;
      this.sunLight.shadow.camera.bottom = -36;
    }
    this.scene.add(this.sunLight);
    const rim = new THREE.DirectionalLight(0x6bb7e8, 0.85);
    rim.position.set(-12, 8, -14);
    this.scene.add(rim);

    this.camera.add(this.weaponPivot);
    this.muzzleLight.position.set(0.25, -0.18, -1.1);
    this.camera.add(this.muzzleLight);

    // Phase 8 & 11: Every player starts at exactly 100 HP; functional Armor Vest & Helmet absorb damage with real durability!
    const prof = backend.getProfile();
    const vestDef = ARMOR_VESTS.find((v) => v.id === (prof?.armor_vest || 'light_vest')) || ARMOR_VESTS[0];
    const helmetDef = HELMET_TIERS.find((h) => h.id === (prof?.helmet_tier || 'helmet_lv1')) || HELMET_TIERS[0];
    const packDef = BACKPACK_TIERS.find((b) => b.id === (prof?.backpack_tier || 'pack_small')) || BACKPACK_TIERS[0];
    const holsterDef = HOLSTER_TYPES.find((h) => h.id === (prof?.holster_type || 'standard_holster')) || HOLSTER_TYPES[0];

    this.maxHp = 100;
    this.hp = 100;
    this.vestName = vestDef.name;
    this.vestReduction = vestDef.damageReductionPct / 100;
    this.vestMaxDurability = Math.round(vestDef.maxDurability * (prof?.character_id === 'aegis_titan' ? 1.1 : 1));
    this.vestDurability = this.vestMaxDurability;
    this.helmetName = helmetDef.name;
    this.helmetReduction = helmetDef.headReductionPct / 100;
    this.helmetMaxDurability = helmetDef.maxDurability;
    this.helmetDurability = helmetDef.maxDurability;
    this.holsterSwapMs = holsterDef.swapDurationMs;

    this.maxShield = 50 + ((prof?.shield_level || 1) - 1) * 10;
    this.shield = this.config.room ? 0 : this.maxShield; // Multiplayer uses real HP + Armor Vest/Helmet directly

    const loadout = backend.getActiveLoadout();
    const pCap = backend.getWeaponStats(loadout.primary).ammoCapacity;
    const sCap = backend.getWeaponStats(loadout.secondary).ammoCapacity;
    const spCap = backend.getWeaponStats(loadout.special || loadout.primary).ammoCapacity;
    const reserveMult = 4 + (packDef.extraReserveMags || 0);
    this.ammoMap.primary = pCap;
    this.ammoMap.secondary = sCap;
    this.ammoMap.special = spCap;
    this.reserveAmmoMap.primary = pCap * reserveMult;
    this.reserveAmmoMap.secondary = sCap * reserveMult;
    this.reserveAmmoMap.special = spCap * reserveMult;

    for (const eq of EQUIPMENT) {
      this.abilityCharges[eq.id] = eq.maxChargesPerMatch + packDef.extraGrenadeSlots;
    }

    if (config.mission) {
      this.timeLimitSec = config.mission.timeLimitSec;
      if (config.mission.defenseCoreHp) {
        this.defenseCoreHp = config.mission.defenseCoreHp;
        this.defenseCoreMaxHp = config.mission.defenseCoreHp;
      }
    } else if (config.customRules) {
      this.timeLimitSec = config.customRules.timeLimitSec;
    } else if (config.mode === 'drone_survival' || config.mode === 'solo' || config.mode === 'alien_invasion' || config.mode === 'cyber_war') {
      this.timeLimitSec = 600;
    } else if (config.mode === 'capture_core') {
      this.defenseCoreHp = 350;
      this.defenseCoreMaxHp = 350;
      this.timeLimitSec = 240;
    } else if (config.mode === 'open_world') {
      this.timeLimitSec = 900;
    } else if (config.mode === 'training_ground') {
      this.timeLimitSec = 300;
    }

    this.cameraMode = this.settings.cameraMode || 'fp';
    this.rebuildFirstPersonWeapon();
    this.buildThirdPersonOperator();
    this.buildCompanionDrone();
    this.unsubArPose = nativeBridge.onArPose((pose) => {
      this.arTrackingState = pose.trackingState || 'TRACKING';
      if (this.cameraActive && !this.tacticalArena && !this.openWorld) {
        this.arPoseOffset.set(pose.tx * 2.2, pose.ty * 1.4, pose.tz * 2.2);
      }
    });
  }

  private playerThirdPersonRig: RealisticOperatorRig | null = null;

  private buildThirdPersonOperator(): void {
    if (this.playerThirdPersonMesh) {
      this.scene.remove(this.playerThirdPersonMesh);
      this.playerThirdPersonMesh = null;
      this.playerThirdPersonRig = null;
    }
    if (this.config.spectator || this.eliminatedSpectator) return;
    const p = backend.getProfile();
    const charDef = CHARACTERS.find((c) => c.id === p?.character_id) || CHARACTERS[0];
    const rig = buildRealisticOperator3D(charDef, {
      shadows: this.resolveEffectiveGraphics(this.settings.graphics) !== 'normal',
    });
    const wId = this.getActiveWeaponId();
    const wDef = getWeaponById(wId);
    const custom = backend.getWeaponCustomization(wId);
    const wMesh = buildWeapon3D(wId, custom, false).group;
    assetManager.applyWeaponPbrSkin(wMesh, custom.skinId || 'matte_black', wDef.bodyColor);
    rig.setWeaponAttached(wMesh, wDef.slot === 'primary');

    this.playerThirdPersonRig = rig;
    this.playerThirdPersonMesh = rig.root;
    this.playerThirdPersonMesh.visible = this.cameraMode === 'tp' && !this.activeVehicle;
    this.scene.add(this.playerThirdPersonMesh);
  }

  toggleCameraMode(): CameraMode {
    this.cameraMode = this.cameraMode === 'fp' ? 'tp' : 'fp';
    backend.updateSettings({ cameraMode: this.cameraMode });
    this.weaponPivot.visible = this.cameraMode === 'fp' && !this.activeVehicle && !this.eliminatedSpectator;
    if (this.playerThirdPersonMesh) {
      this.playerThirdPersonMesh.visible = this.cameraMode === 'tp' && !this.activeVehicle && !this.eliminatedSpectator;
    }
    this.pushHud(performance.now());
    return this.cameraMode;
  }

  getCameraMode(): CameraMode {
    return this.cameraMode;
  }

  /** Phase 2A: Place/lock AR surface anchor directly in front of player in real CameraX/ARCore mode (NO fake furniture!) */
  placeArSurfaceAnchor(): void {
    if (!this.cameraActive) return;
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(0, 0, -1);
    dir.normalize();
    this.arSurfaceAnchor.copy(this.camera.position).addScaledVector(dir, 5.5);
    this.arSurfaceAnchor.y = -1.25;
    this.arSurfaceLocked = true;
    this.calibrated = true;
    if (this.arPlacementRing) {
      this.arPlacementRing.position.copy(this.arSurfaceAnchor);
      (this.arPlacementRing.material as THREE.MeshBasicMaterial).color.setHex(0x22c55e);
    }
    soundEngine.playUiClick();
    this.killFeed = ['📍 AR Surface Anchor locked — enemies positioned on your floor plane', ...this.killFeed].slice(0, 4);
    this.pushHud(performance.now());
  }

  /** Phase 11: Switch spectator camera target among surviving players */
  spectateCycle(delta: number): void {
    if (!this.eliminatedSpectator && !this.config.spectator) return;
    const aliveList = this.entities.filter((e) => e.hp > 0);
    if (aliveList.length === 0) return;
    this.spectateIndex = (this.spectateIndex + delta + aliveList.length) % aliveList.length;
    soundEngine.playUiClick();
    this.pushHud(performance.now());
  }

  /** Phase 18: Manual tactical radio voice callout (Cover Me, Need Backup, Moving, Team Move) */
  triggerRadioCallout(id: VoiceCalloutId): void {
    soundEngine.playVoiceCallout(id, true);
    const labelMap: Partial<Record<VoiceCalloutId, string>> = {
      voice_cover_me: '📻 RADIO: "Cover me!"',
      voice_need_backup: '📻 RADIO: "Need backup!"',
      voice_moving: '📻 RADIO: "Moving to position!"',
      voice_team_move: '📻 RADIO: "Squad, move up!"',
    };
    const msg = labelMap[id];
    if (msg) {
      this.killFeed = [msg, ...this.killFeed].slice(0, 4);
      const prof = backend.getProfile();
      if (this.config.room && prof) {
        multiplayerSync.broadcast({
          type: 'chat',
          senderId: prof.id,
          senderName: prof.username,
          payload: { text: msg },
          ts: Date.now(),
        });
      }
      this.pushHud(performance.now());
    }
  }

  /** v8.0.0 Gameplay Emotes (12 emotes, temporary 3rd-person view, combat-safe auto-cancel, group sync in MP) */
  triggerGameplayEmote(emoteId: EmoteId): void {
    if (this.config.spectator || this.eliminatedSpectator || this.paused || this.activeVehicle || this.droneCameraActive) return;
    const def = EMOTES.find((e) => e.id === emoteId);
    if (!def) return;
    const now = performance.now();
    this.isFiringHeld = false;
    this.adsActive = false;
    if (!this.activeEmoteId) {
      this.emotePrevCamMode = this.cameraMode;
    }
    this.activeEmoteId = emoteId;
    this.emoteUntilMs = now + def.durationSec * 1000;
    if (this.playerThirdPersonMesh && (this.tacticalArena || this.openWorld)) {
      this.cameraMode = 'tp';
      this.weaponPivot.visible = false;
      this.playerThirdPersonMesh.visible = true;
    }
    soundEngine.playUiClick();
    this.killFeed = [`${def.icon} Emote: ${def.name}${def.supportsGroupSync ? ' (Squad Sync)' : ''}`, ...this.killFeed].slice(0, 4);
    const prof = backend.getProfile();
    if (this.config.room && prof) {
      multiplayerSync.broadcast({
        type: 'emote',
        senderId: prof.id,
        senderName: prof.username,
        payload: { emoteId, groupSync: Boolean(def.supportsGroupSync) },
        ts: Date.now(),
      });
    }
    this.pushHud(now);
  }

  cancelGameplayEmote(): void {
    if (!this.activeEmoteId) return;
    this.activeEmoteId = null;
    this.emoteUntilMs = 0;
    this.cameraMode = this.emotePrevCamMode;
    this.weaponPivot.visible = this.cameraMode === 'fp' && !this.activeVehicle && !this.eliminatedSpectator;
    if (this.playerThirdPersonMesh) {
      this.playerThirdPersonMesh.visible = this.cameraMode === 'tp' && !this.activeVehicle && !this.eliminatedSpectator;
    }
  }

  /** v8.0.0 IGI Co-op Teammate Revive */
  reviveNearbyTeammate(): boolean {
    if (!this.nearbyReviveEntityId || this.paused || this.eliminatedSpectator) return false;
    const ally = this.entities.find((e) => e.id === this.nearbyReviveEntityId && e.downed);
    if (!ally) {
      this.nearbyReviveEntityId = null;
      return false;
    }
    ally.downed = false;
    ally.hp = Math.round(ally.maxHp * 0.65);
    ally.mesh.rotation.x = 0;
    soundEngine.playVictoryStinger();
    this.haptic('ui');
    this.killFeed = [`🩹 Revived teammate ${ally.name}!`, ...this.killFeed].slice(0, 4);
    const prof = backend.getProfile();
    if (this.config.room && prof) {
      multiplayerSync.broadcast({
        type: 'revive',
        senderId: prof.id,
        senderName: prof.username,
        payload: { targetId: ally.id, hp: ally.hp },
        ts: Date.now(),
      });
    }
    this.nearbyReviveEntityId = null;
    this.pushHud(performance.now());
    return true;
  }

  private getActiveColliders(): ColliderBox[] {
    if (this.openWorld) return this.openWorld.colliders;
    if (this.tacticalArena) return this.tacticalArena.colliders;
    return [];
  }

  private clearActiveMpCoin(): void {
    if (this.activeMpCoin) {
      this.scene.remove(this.activeMpCoin.mesh);
      this.activeMpCoin = null;
    }
  }

  /** v8.0.0 Occasional shootable golden coin target in Multiplayer (10 / 55 / 100 SC, rare 2 Diamonds) */
  private spawnMpCoinTarget(
    coinId: string,
    pos: THREE.Vector3,
    coins: 10 | 55 | 100,
    diamonds: 0 | 2,
    expiresAt: number
  ): void {
    if (this.claimedMpCoinIds.has(coinId)) return;
    this.clearActiveMpCoin();

    const group = new THREE.Group();
    const isDiamond = diamonds > 0;
    const discColor = isDiamond ? 0x38bdf8 : coins >= 100 ? 0xf59e0b : coins >= 55 ? 0xfacc15 : 0xeab308;
    const coinDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.1, 24),
      new THREE.MeshStandardMaterial({
        color: discColor,
        emissive: discColor,
        emissiveIntensity: 0.42,
        metalness: 0.88,
        roughness: 0.18,
      })
    );
    coinDisc.rotation.x = Math.PI / 2;
    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.035, 10, 28),
      new THREE.MeshBasicMaterial({ color: isDiamond ? 0x7dd3fc : 0xfef08a, transparent: true, opacity: 0.82 })
    );
    group.add(coinDisc, rimRing);
    group.position.copy(pos);
    this.scene.add(group);

    this.activeMpCoin = {
      id: coinId,
      coins,
      diamonds,
      mesh: group,
      position: pos.clone(),
      expiresAt,
      claimed: false,
    };
    this.mpCoinAlert = isDiamond
      ? `💎 RARE BONUS TARGET: +${coins} SC & +${diamonds} 💎 — SHOOT TO CLAIM!`
      : `🪙 BONUS COIN TARGET (+${coins} SC) SPAWNED — SHOOT TO CLAIM!`;
    this.mpCoinAlertUntil = performance.now() + 4500;
  }

  private claimMpCoinPickup(coinId: string, claimantId: string, claimantName: string, isLocal: boolean): void {
    if (this.claimedMpCoinIds.has(coinId)) return;
    this.claimedMpCoinIds.add(coinId);
    const target = this.activeMpCoin;
    if (!target || target.id !== coinId || target.claimed) return;
    target.claimed = true;
    const coinVal = target.coins;
    const diaVal = target.diamonds;
    this.spawnExplosion3D(target.position, diaVal > 0 ? 0x38bdf8 : 0xfacc15, 16);
    this.clearActiveMpCoin();

    if (isLocal) {
      this.mpCoinsCollected += coinVal;
      this.mpDiamondsCollected += diaVal;
      soundEngine.playCoinPickup();
      this.haptic('hit');
      this.mpCoinAlert =
        diaVal > 0
          ? `💎 CLAIMED +${coinVal} SC & +${diaVal} 💎 (Awarded on match completion)`
          : `🪙 CLAIMED +${coinVal} SC (Awarded on match completion)`;
      this.mpCoinAlertUntil = performance.now() + 4000;
      this.killFeed = [this.mpCoinAlert, ...this.killFeed].slice(0, 4);
      if (this.config.room) {
        multiplayerSync.broadcast({
          type: 'coin_pickup_claim',
          senderId: claimantId,
          senderName: claimantName,
          payload: { coinId, coins: coinVal, diamonds: diaVal },
          ts: Date.now(),
        });
      }
    } else {
      this.killFeed = [`🪙 ${claimantName} shot the +${coinVal} SC bonus coin!`, ...this.killFeed].slice(0, 4);
    }
  }

  recenterArOrigin(): void {
    nativeBridge.recenterAr();
    this.arPoseOffset.set(0, 0, 0);
    this.baseYaw = null;
    this.basePitch = null;
    this.dragYaw = 0;
    this.dragPitch = 0;
    this.calibrated = true;
    this.arTrackingState = 'RECENTERED';
    this.pushHud(performance.now());
  }

  cycleOpenWorldWeather(): void {
    if (!this.openWorld) return;
    const order: Array<'day' | 'dusk' | 'night' | 'rain'> = ['day', 'dusk', 'night', 'rain'];
    this.weatherMode = order[(order.indexOf(this.weatherMode) + 1) % order.length];
    this.applyOpenWorldWeather();
    this.pushHud(performance.now());
  }

  private applyOpenWorldWeather(): void {
    if (!this.openWorld) return;
    this.openWorld.rainPoints.visible = this.weatherMode === 'rain';
    if (this.weatherMode === 'day') {
      const sky = this.openWorld.skyHex ?? 0x7cb4e2;
      const fog = this.openWorld.fogHex ?? 0x89badc;
      const sun = this.openWorld.sunHex ?? 0xfff5e0;
      this.renderer.setClearColor(sky, 1);
      this.scene.fog = new THREE.FogExp2(fog, 0.0042);
      this.sunLight.color.setHex(sun);
      this.sunLight.intensity = 2.55;
      this.hemiLight.intensity = 1.1;
    } else if (this.weatherMode === 'dusk') {
      this.renderer.setClearColor(0x3a2c44, 1);
      this.scene.fog = new THREE.FogExp2(0x4a3548, 0.006);
      this.sunLight.color.setHex(0xf97316);
      this.sunLight.intensity = 1.8;
      this.hemiLight.intensity = 0.65;
    } else if (this.weatherMode === 'night') {
      this.renderer.setClearColor(0x070d19, 1);
      this.scene.fog = new THREE.FogExp2(0x091122, 0.008);
      this.sunLight.color.setHex(0x93c5fd);
      this.sunLight.intensity = 0.9;
      this.hemiLight.intensity = 0.42;
    } else {
      this.renderer.setClearColor(0x283644, 1);
      this.scene.fog = new THREE.FogExp2(0x2b3b4a, 0.01);
      this.sunLight.color.setHex(0x94a3b8);
      this.sunLight.intensity = 1.25;
      this.hemiLight.intensity = 0.6;
    }
    soundEngine.setWeatherAmbience(this.weatherMode === 'rain' ? 'rain' : 'wind');
  }

  private getVehicleSoundKind(v: DrivableVehicle): 'jeep' | 'sports' | 'boat' | 'heli' {
    if (v.isAircraft) return 'heli';
    if (v.isWatercraft || v.isAmphibious) return 'boat';
    if (v.type === 'sports_car' || v.type === 'combat_moto' || v.type === 'dune_buggy') return 'sports';
    return 'jeep';
  }

  toggleVehicle(): boolean {
    if (!this.openWorld || this.eliminatedSpectator) return false;
    if (this.activeVehicle) {
      const exitX = this.activeVehicle.position.x + Math.cos(this.activeVehicle.yaw) * 2.6;
      const exitZ = this.activeVehicle.position.z - Math.sin(this.activeVehicle.yaw) * 2.6;
      this.playerPos.set(exitX, 1.68, exitZ);
      this.activeVehicle.speed = 0;
      if (this.activeVehicle.isAircraft) this.activeVehicle.position.y = Math.max(0, this.activeVehicle.position.y);
      this.activeVehicle = null;
      soundEngine.setVehicleEngine('none');
      this.weaponPivot.visible = this.cameraMode === 'fp';
      if (this.playerThirdPersonMesh) this.playerThirdPersonMesh.visible = this.cameraMode === 'tp';
      this.killFeed = ['Exited vehicle — on foot', ...this.killFeed].slice(0, 4);
      this.pushHud(performance.now());
      return true;
    }

    let nearest: DrivableVehicle | null = null;
    let bestDist = 6.2;
    for (const v of this.openWorld.vehicles) {
      if (v.hp <= 0) continue;
      const d = Math.hypot(v.position.x - this.playerPos.x, v.position.z - this.playerPos.z);
      if (d < bestDist) {
        bestDist = d;
        nearest = v;
      }
    }
    if (!nearest) return false;
    this.activeVehicle = nearest;
    this.weaponPivot.visible = false;
    if (this.playerThirdPersonMesh) this.playerThirdPersonMesh.visible = false;
    soundEngine.setVehicleEngine(this.getVehicleSoundKind(nearest), 0.15);
    this.killFeed = [`Driving ${nearest.name} (${this.cameraMode === 'fp' ? 'Cockpit' : 'Chase'} View)`, ...this.killFeed].slice(0, 4);
    this.pushHud(performance.now());
    return true;
  }

  interactWorld(): boolean {
    if (!this.openWorld || this.eliminatedSpectator) return false;
    for (const door of this.openWorld.doors) {
      const d = Math.hypot(door.position.x - this.playerPos.x, door.position.z - this.playerPos.z);
      if (d < 4.8) {
        door.isOpen = !door.isOpen;
        this.killFeed = [`${door.isOpen ? 'Opened' : 'Closed'} ${door.label}`, ...this.killFeed].slice(0, 4);
        this.pushHud(performance.now());
        return true;
      }
    }
    const npcDist = Math.hypot(this.openWorld.missionNpcPos.x - this.playerPos.x, this.openWorld.missionNpcPos.z - this.playerPos.z);
    if (npcDist < 5.5) {
      const lo = backend.getActiveLoadout();
      this.ammoMap.primary = backend.getWeaponStats(lo.primary).ammoCapacity;
      this.ammoMap.secondary = backend.getWeaponStats(lo.secondary).ammoCapacity;
      this.hp = Math.min(this.maxHp, this.hp + 35);
      this.vestDurability = this.vestMaxDurability;
      this.shield = this.maxShield;
      const msg = this.npcTalkedOnce
        ? 'Commander Relay: Full ammo & armor resupplied! Clear Syndicate zones.'
        : 'Commander Relay: Welcome to Open World Frontier (520m)! Drive 10 vehicles, discover 3 hidden sites & neutralize hostiles.';
      this.npcTalkedOnce = true;
      this.killFeed = [msg, ...this.killFeed].slice(0, 4);
      this.pushHud(performance.now());
      return true;
    }
    return false;
  }

  private getActiveWeaponId(): WeaponId {
    const lo = backend.getActiveLoadout();
    if (this.activeSlot === 'primary') return lo.primary;
    if (this.activeSlot === 'secondary') return lo.secondary;
    return lo.special || lo.primary;
  }

  private rebuildFirstPersonWeapon(): void {
    while (this.weaponPivot.children.length > 0) {
      this.weaponPivot.remove(this.weaponPivot.children[0]);
    }
    this.weaponModelGroup = null;
    this.weaponBoltGroup = null;
    this.weaponMagGroup = null;
    if (this.config.spectator || this.eliminatedSpectator) return;

    const wId = this.getActiveWeaponId();
    const def = getWeaponById(wId);
    const isPistol = def.slot === 'primary';
    const isMelee = def.category === 'Melee';
    const custom = backend.getWeaponCustomization(wId);
    const built = buildWeapon3D(wId, custom, false);
    const leftSign = this.settings.leftHanded ? -1 : 1;
    built.group.scale.setScalar(0.56);
    this.weaponBasePos.set(leftSign * 0.25, -0.25, -0.58);
    built.group.position.copy(this.weaponBasePos);
    built.group.rotation.set(0.02, leftSign * 0.04, 0);
    this.weaponPivot.add(built.group);
    this.weaponPivot.visible = this.cameraMode === 'fp' && !this.activeVehicle;
    this.weaponModelGroup = built.group;
    this.weaponBoltGroup = built.boltGroup;
    this.weaponMagGroup = built.magazineGroup;
    this.weaponBoltRestZ = built.boltGroup.position.z;
    this.weaponMagRestY = built.magazineGroup.position.y;
    this.weaponMuzzleLocal.set(leftSign * 0.22, -0.19, -0.84 + built.muzzlePos.z * 0.35);
    this.muzzleLight.color = new THREE.Color(custom.energyColor || def.beamColor);

    // v8.1.3 Realistic Dark Leather & Kevlar First-Person Tactical Gloved Hands (NO giant untextured cylinder tubes!)
    const prof = backend.getProfile();
    const selOp = CHARACTERS.find((c) => c.id === prof?.character_id) || CHARACTERS[0];
    const isOpFemale = selOp.gender === 'female';
    const isOpGorilla = selOp.category === 'special' || selOp.outfitStyle === 'gorilla_heavy';
    const armMul = isOpGorilla ? 1.12 : isOpFemale ? 0.88 : 1.0;

    const leatherBump = getPolymerGripBump();
    const metalBump = getBrushedMetalBump();
    const fabricTex = getTacticalFabricTexture('#232933', '#151920');

    // Keep sleeves grounded, textured dark tactical fabric (toned down if civilian outfit is very bright so no glowing white tubes!)
    const sleeveCol = new THREE.Color(selOp.primaryColor || '#262e36');
    const sleeveLum = sleeveCol.r * 0.299 + sleeveCol.g * 0.587 + sleeveCol.b * 0.114;
    if (sleeveLum > 0.42) sleeveCol.multiplyScalar(0.38 / sleeveLum);
    const sleeveMat = new THREE.MeshStandardMaterial({
      map: fabricTex,
      bumpMap: leatherBump,
      bumpScale: 0.012,
      color: sleeveCol,
      roughness: isOpGorilla ? 0.36 : 0.86,
      metalness: isOpGorilla ? 0.56 : 0.08,
    });
    const cuffMat = new THREE.MeshStandardMaterial({
      bumpMap: leatherBump,
      bumpScale: 0.014,
      color: new THREE.Color(0x161a21),
      roughness: 0.62,
      metalness: 0.24,
    });
    const leatherGloveMat = new THREE.MeshStandardMaterial({
      bumpMap: leatherBump,
      bumpScale: 0.018,
      color: isOpGorilla ? new THREE.Color(selOp.secondaryColor || '#1a1e24') : new THREE.Color(0x20252d),
      roughness: isOpGorilla ? 0.38 : 0.54,
      metalness: isOpGorilla ? 0.48 : 0.14,
    });
    const titaniumArmorMat = new THREE.MeshStandardMaterial({
      bumpMap: metalBump,
      bumpScale: 0.008,
      color: isOpGorilla ? new THREE.Color(selOp.visorColor || '#d4a64a') : new THREE.Color(0x7c7463),
      roughness: 0.26,
      metalness: 0.82,
    });

    const fpHands = new THREE.Group();
    fpHands.name = 'v813_fp_leather_gloved_hands';
    fpHands.position.set(isPistol ? -0.01 : 0, isPistol ? 0.19 : 0.135, isPistol ? -0.085 : -0.045);

    // Helper: sculpted rounded leather palm + contoured multi-segment fingers
    const buildGlovedGripHand = (isRight: boolean) => {
      const h = new THREE.Group();
      const s = isRight ? 1 : -1;

      // Sculpted back-of-hand + palm (rounded scaled spheres + beveled wrist bridge instead of raw cubes)
      const palmCore = new THREE.Mesh(new THREE.SphereGeometry(0.056 * armMul, 14, 12), leatherGloveMat);
      palmCore.scale.set(0.82, 0.78, 1.24);
      h.add(palmCore);

      // Brushed titanium knuckle shield + reinforced leather stitch ridge
      const knuckleShield = new THREE.Mesh(new THREE.SphereGeometry(0.042 * armMul, 12, 10), titaniumArmorMat);
      knuckleShield.scale.set(1.05, 0.38, 0.65);
      knuckleShield.position.set(s * 0.006, 0.026 * armMul, -0.028);
      h.add(knuckleShield);

      // 4 articulated 2-segment curled gloved fingers wrapping around weapon grip/handguard
      for (let fi = 0; fi < 4; fi++) {
        const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.0095 * armMul, 0.011 * armMul, 0.042, 8), leatherGloveMat);
        seg1.rotation.set(0.15, 0, s * (Math.PI / 2 - 0.18));
        seg1.position.set(-s * 0.024, 0.014 - fi * 0.016, -0.044 + fi * 0.012);
        const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0085 * armMul, 0.0095 * armMul, 0.036, 8), leatherGloveMat);
        seg2.rotation.set(0.2, 0, s * (Math.PI / 2 + 0.35));
        seg2.position.set(-s * 0.044, 0.008 - fi * 0.016, -0.036 + fi * 0.012);
        h.add(seg1, seg2);
      }

      // Opposable gloved thumb + titanium thumb-knuckle guard (matches close-up reference!)
      const thumbBase = new THREE.Mesh(new THREE.SphereGeometry(0.024 * armMul, 10, 10), leatherGloveMat);
      thumbBase.scale.set(0.85, 0.85, 1.35);
      thumbBase.position.set(-s * 0.032, 0.022, -0.01);
      const thumbArmor = new THREE.Mesh(new THREE.SphereGeometry(0.017 * armMul, 10, 8), titaniumArmorMat);
      thumbArmor.scale.set(0.9, 0.55, 1.25);
      thumbArmor.position.set(-s * 0.036, 0.032, -0.018);
      const thumbTip = new THREE.Mesh(new THREE.CylinderGeometry(0.01 * armMul, 0.012 * armMul, 0.048, 8), leatherGloveMat);
      thumbTip.rotation.set(Math.PI / 2 - 0.16, 0, s * 0.22);
      thumbTip.position.set(-s * 0.038, 0.026, -0.044);
      h.add(thumbBase, thumbArmor, thumbTip);

      // Wrist Velcro cuff strap + sleek angled dark tactical forearm disappearing cleanly below viewport
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.038 * armMul, 0.043 * armMul, 0.068, 12), cuffMat);
      cuff.rotation.x = Math.PI / 2 - 0.24;
      cuff.position.set(s * 0.018, -0.026, 0.074);
      h.add(cuff);

      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.042 * armMul, 0.054 * armMul, 0.34, 14), sleeveMat);
      forearm.rotation.set(Math.PI / 2 - 0.32, -s * 0.18, -s * 0.24);
      forearm.position.set(s * 0.088, -0.105, 0.215);
      h.add(forearm);
      return h;
    };

    // Mount Right Trigger/Grip Hand cleanly onto pistol grip / rifle grip
    const rightHandGrp = buildGlovedGripHand(true);
    rightHandGrp.position.set(isPistol ? 0.026 : 0.032, isPistol ? -0.092 : -0.084, isPistol ? 0.105 : 0.155);
    rightHandGrp.rotation.set(0.14, -0.06, -0.06);
    fpHands.add(rightHandGrp);

    // Mount Left Support Hand (cupping pistol grip tightly OR supporting rifle handguard cleanly)
    if (!isMelee) {
      const leftHandGrp = buildGlovedGripHand(false);
      leftHandGrp.position.set(isPistol ? -0.038 : -0.032, isPistol ? -0.098 : -0.058, isPistol ? 0.082 : -0.145);
      leftHandGrp.rotation.set(0.12, isPistol ? 0.24 : 0.34, isPistol ? 0.18 : 0.28);
      // Matte tactical watch on left wrist
      const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.021 * armMul, 0.021 * armMul, 0.01, 12), titaniumArmorMat);
      watch.position.set(-0.016, 0.008, 0.068);
      watch.rotation.set(0.18, 0.2, 0.3);
      leftHandGrp.add(watch);
      fpHands.add(leftHandGrp);
    }
    this.weaponModelGroup.add(fpHands);

    // Phase 1 Fix: Load clean CAD-beveled weapon GLB facing straight down -Z (rotation.y = 0!),
    // remove fps_arms_rig (which caused giant brown clipping polygon), and hide fallback gun body to stop black z-fighting lines!
    const token = ++this.weaponLoadToken;
    assetManager.loadWeaponGlb(wId, false).then((weaponGlb) => {
      if (token !== this.weaponLoadToken || !this.weaponModelGroup || !weaponGlb) return;
      // Hide procedural fallback weapon parts while keeping tactical gloved hands clean
      for (const child of this.weaponModelGroup.children) {
        const nm = (child.name || '').toLowerCase();
        if (!nm.includes('hand') && !nm.includes('arm') && !nm.includes('glove')) {
          child.visible = false;
        }
      }

      assetManager.applyWeaponPbrSkin(weaponGlb, custom.skinId || 'matte_black', def.bodyColor);
      const box = new THREE.Box3().setFromObject(weaponGlb);
      const sz = new THREE.Vector3();
      box.getSize(sz);
      const maxDim = Math.max(sz.x, sz.y, sz.z, 0.1);
      const targetLen = isPistol ? 0.56 : 0.96;
      weaponGlb.scale.setScalar(targetLen / maxDim);
      const cBox = new THREE.Box3().setFromObject(weaponGlb);
      const ctr = new THREE.Vector3();
      cBox.getCenter(ctr);
      weaponGlb.position.sub(ctr);

      const holder = new THREE.Group();
      holder.name = 'v7_cad_weapon_holder';
      holder.position.set(isPistol ? -0.02 : 0, isPistol ? 0.135 : 0.095, isPistol ? -0.04 : -0.06);
      // Barrel points cleanly straight ahead along -Z (NEVER sideways Math.PI/2!)
      holder.rotation.set(0, 0, 0);
      holder.add(weaponGlb);

      // Mount all 8 Gunsmith slots onto the FP weapon cleanly aligned along -Z
      const slotOffsets: Array<[string | null | undefined, [number, number, number], number]> = [
        [custom.optic, [0, isPistol ? 0.105 : 0.125, isPistol ? -0.02 : -0.05], isPistol ? 0.9 : 0.8],
        [custom.muzzle, [0, isPistol ? 0.055 : 0.055, isPistol ? -0.36 : -0.58], 0.8],
        [custom.barrel, [0, isPistol ? 0.055 : 0.055, isPistol ? -0.25 : -0.42], 0.8],
        [custom.handguard && !isPistol ? custom.handguard : null, [0, 0.03, -0.20], 0.8],
        [custom.underbarrel && !isPistol ? custom.underbarrel : null, [0, -0.06, -0.22], 0.78],
        [custom.magazine, [0, -0.105, isPistol ? 0.09 : -0.06], 0.78],
        [custom.stock && !isPistol ? custom.stock : null, [0, 0.03, 0.32], 0.8],
        [custom.rail, [isPistol ? 0 : 0.05, isPistol ? 0.015 : 0.04, isPistol ? -0.20 : -0.29], 0.74],
      ];
      for (const [attId, pos, sc] of slotOffsets) {
        if (!attId) continue;
        assetManager.loadAttachmentGlb(attId as Parameters<typeof assetManager.loadAttachmentGlb>[0], false).then((attGlb) => {
          if (!attGlb || token !== this.weaponLoadToken) return;
          attGlb.scale.setScalar(sc);
          attGlb.position.set(pos[0], pos[1], pos[2]);
          holder.add(attGlb);
        }).catch(() => {});
      }
      this.weaponModelGroup.add(holder);
    }).catch(() => { /* keep procedural weapon fallback */ });
  }

  private buildCompanionDrone(): void {
    const prof = backend.getProfile();
    const comp = COMPANIONS.find((c) => c.id === (prof?.active_companion || 'scout_orb')) || COMPANIONS[0];
    const { group, rotors } = buildDrone3D('scout_drone', comp.color, false);
    group.scale.setScalar(0.32);
    this.companionMesh = group;
    this.companionRotors = rotors;
    this.scene.add(this.companionMesh);
  }

  private buildNonArFallbackRoom(): void {
    if (this.tacticalArena || this.openWorld) return;
    if (this.arPlacementRing) {
      this.scene.remove(this.arPlacementRing);
      this.arPlacementRing = null;
    }
    const mapId = this.config.mapId || this.config.room?.map_id || this.config.customRules?.mapId || (this.config.mode === 'open_world' ? 'ow_mountain_valley' : 'tactical_residence');
    const isOwMap =
      mapId === 'open_world' ||
      mapId === 'ow_mountain_valley' ||
      mapId === 'ow_river_forest' ||
      mapId === 'ow_urban_industrial' ||
      mapId === 'ow_desert_outpost' ||
      mapId === 'ow_pakistan_metro' ||
      mapId === 'ow_istanbul_coast' ||
      this.config.mode === 'open_world';
    if (isOwMap) {
      const p = backend.getProfile();
      const vSkin = VEHICLE_SKINS.find((v) => v.id === p?.vehicle_skin) || VEHICLE_SKINS[0];
      const gfxTier = this.resolveEffectiveGraphics(this.settings.graphics);
      const resolvedOwId = mapId.startsWith('ow_') || mapId === 'open_world' ? mapId : 'ow_mountain_valley';
      this.openWorld = buildOpenWorldEnvironment(resolvedOwId, vSkin.color, vSkin.accent, gfxTier !== 'normal');
      this.scene.add(this.openWorld.root);
      this.applyOpenWorldWeather();
      const spawnTerrainY = this.openWorld.getTerrainHeight(0, 4);
      this.playerPos.set(0, spawnTerrainY + 1.68, 4);
      this.camera.position.copy(this.playerPos);
      return;
    }
    this.tacticalArena = buildTacticalArena(this.settings.graphics, mapId);
    this.scene.add(this.tacticalArena.group);
    this.scene.fog = new THREE.FogExp2(this.tacticalArena.fogColor, this.tacticalArena.fogDensity);
    this.renderer.setClearColor(this.tacticalArena.skyColor, 1);
    this.sunLight.color.setHex(this.tacticalArena.sunColor);
    this.sunLight.intensity = this.tacticalArena.sunIntensity;
    this.hemiLight.intensity = this.tacticalArena.ambientIntensity;
    this.playerPos.set(0, 1.68, mapId === 'indoor_cqb' || mapId === 'tactical_residence' ? 10.5 : 9.5);
    this.camera.position.copy(this.playerPos);
  }

  private isFriendly(e: Entity3D): boolean {
    if (this.config.mode === 'ffa') return false;
    if (this.config.room?.custom_rules?.friendlyFire === true || this.config.customRules?.friendlyFire === true) {
      return false;
    }
    if (
      this.myTeam === 'alpha' ||
      this.myTeam === 'omega' ||
      this.myTeam === 'delta' ||
      this.myTeam === 'bravo' ||
      this.myTeam === 'echo' ||
      this.myTeam === 'foxtrot'
    ) {
      return e.team === this.myTeam;
    }
    return false;
  }

  private removeNonArFallbackRoom(): void {
    if (this.tacticalArena) {
      this.scene.remove(this.tacticalArena.group);
      this.tacticalArena = null;
    }
    if (this.openWorld) {
      this.scene.remove(this.openWorld.root);
      this.openWorld = null;
      this.activeVehicle = null;
    }
    this.scene.fog = null;
    this.renderer.setClearColor(0x000000, 0);
    this.camera.position.set(0, 0, 0);
    soundEngine.setIndoorAcoustics(false);
    soundEngine.setVehicleEngine('none');
    soundEngine.setWeatherAmbience('none');
  }

  async retryCamera(): Promise<boolean> {
    const granted = await nativeBridge.requestCameraPermission();
    if (!granted) return false;
    const ok = await nativeBridge.startCamera(this.settings.cameraQuality);
    if (ok) {
      const caps = nativeBridge.getDeviceCapabilities();
      this.cameraActive = true;
      this.arMode = caps.recommendedArMode === 'practice_fallback' ? 'estimated_vision' : caps.recommendedArMode;
      this.removeNonArFallbackRoom();
      this.pushHud(performance.now());
    }
    return ok;
  }

  async start(): Promise<void> {
    this.running = true;
    const nowPerf = performance.now();
    // Synchronize countdown timer across all room participants using shared matchStartedAt
    if (this.config.matchStartedAt) {
      const elapsedFromHost = Date.now() - this.config.matchStartedAt;
      const clampedOffset = Math.max(0, Math.min(15000, elapsedFromHost));
      this.startTimeMs = nowPerf - clampedOffset;
    } else {
      this.startTimeMs = nowPerf;
    }
    this.lastFrameMs = nowPerf;
    this.spawnProtectionUntil = nowPerf + 6000;
    this.nextDynamicEventAt = nowPerf + 24000;
    this.nextMpCoinSpawnMs = nowPerf + 18000;

    // Resolve actual player team in room (FFA = 'ffa', Team modes = alpha/omega/delta/bravo)
    const prof = backend.getProfile();
    if (this.config.room && prof) {
      const me = this.config.room.participants.find((p) => p.user_id === prof.id);
      this.myTeam = me?.team || (this.config.mode === 'ffa' ? 'ffa' : 'alpha');
      this.playerScores.clear();
      for (const p of this.config.room.participants) {
        if (p.team === 'spectator') continue;
        this.playerScores.set(p.user_id, {
          id: p.user_id,
          username: p.username,
          kills: 0,
          deaths: 0,
          team: p.team,
        });
      }
    } else {
      this.myTeam = 'alpha';
    }

    // Automatically rotate Android into bidirectional fullscreen landscape for combat!
    if (this.settings.orientationMode !== 'portrait_menu') {
      nativeBridge.setOrientationMode('gameplay_landscape');
    }

    this.resize();
    window.addEventListener('resize', this.resize);
    window.addEventListener('orientationchange', this.onOrientationResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.unsubOrient = nativeBridge.onOrientationChanged(() => this.onOrientationResize());
    this.bindTouchAiming();

    // Strict separation between Room-Scale AR Mode and Normal 3D FPS Mode
    const caps = nativeBridge.getDeviceCapabilities();
    const wantsNormalFps = Boolean(this.config.forceNonAr || this.config.mode === 'open_world');
    const camStarted = wantsNormalFps ? false : await nativeBridge.startCamera(this.settings.cameraQuality);
    this.cameraActive = camStarted;
    this.arMode = camStarted
      ? caps.recommendedArMode === 'practice_fallback'
        ? 'estimated_vision'
        : caps.recommendedArMode
      : 'practice_fallback';
    if (camStarted) {
      this.arTrackingState = 'ROOM-SCALE 6DOF ACTIVE';
      this.removeNonArFallbackRoom();
      // Phase 2A: Subtle translucent cyan floor placement ring ONLY in live CameraX/AR mode (ZERO opaque walls or fake furniture!)
      if (!this.arPlacementRing) {
        const ringGeo = new THREE.RingGeometry(0.45, 0.58, 36);
        ringGeo.rotateX(-Math.PI / 2);
        this.arPlacementRing = new THREE.Mesh(
          ringGeo,
          new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
        );
        this.arPlacementRing.position.copy(this.arSurfaceAnchor);
        this.scene.add(this.arPlacementRing);
      }
    } else {
      this.arTrackingState = 'NORMAL 3D FPS MODE';
      this.buildNonArFallbackRoom();
      // Trigger smooth 2.2s cinematic camera fly-in on Story Missions & Open World Frontier
      if (this.openWorld || this.config.mode === 'mission') {
        this.introCinematicStartMs = nowPerf;
        this.introCinematicUntil = nowPerf + 2200;
      }
    }
    // Spawn initial interactive 3D pickups (Ammo, Health, Strike Coins) in Solo & Training
    if (this.config.mode === 'solo' || this.config.mode === 'training_ground' || this.config.mode === 'drone_survival') {
      this.spawnPickup3D('ammo', new THREE.Vector3(-2.6, 1.0, 2.5));
      this.spawnPickup3D('shield', new THREE.Vector3(2.8, 1.0, 1.5));
      this.spawnPickup3D('coins', new THREE.Vector3(0, 1.1, -3.5));
    }

    this.unsubSensor = nativeBridge.onSensor((s) => {
      if (!this.settings.gyroEnabled || this.paused) return;
      if (this.baseYaw === null) {
        this.baseYaw = s.yaw;
        this.basePitch = s.pitch;
        this.calibrated = true;
      }
      const adsScale = this.adsActive ? Math.max(0.35, this.settings.adsSensitivity || 0.72) : 1;
      const sens = this.settings.cameraSensitivity * adsScale;
      const dyaw = -this.normalizeDeg(s.yaw - this.baseYaw) * (Math.PI / 180) * sens;
      const dpitch = (s.pitch - (this.basePitch || 0)) * (Math.PI / 180) * 0.75 * sens;
      this.targetYaw = dyaw + this.dragYaw;
      this.targetPitch = Math.max(-0.85, Math.min(0.85, dpitch + this.dragPitch));
    });

    this.unsubCover = nativeBridge.onCoverFrame((frame) => {
      this.coverFrame = frame;
    });

    this.unsubNet = multiplayerSync.onCombatEvent((ev) => this.handleNetEvent(ev));

    this.initializeEntities();
    soundEngine.preloadCoreSfx();
    const isBossMode =
      this.config.mode === 'boss_hunt' ||
      this.config.mode === 'coop_boss_raid' ||
      this.config.mode === 'mech_battles' ||
      Boolean(this.config.mission?.bossId);
    const isStealthMap = this.config.mapId === 'night_ops' || this.config.mapId === 'indoor_cqb';
    soundEngine.playMusicTrack(
      isBossMode ? 'music_boss_reckoning' : isStealthMap ? 'music_mission_stealth' : 'music_mission_combat'
    );
    if (!this.openWorld && (this.config.mapId === 'mountain_ridge' || this.config.mapId === 'waterfront_harbor')) {
      soundEngine.setWeatherAmbience('wind');
    }
    this.pushHud(performance.now());
    this.rafId = requestAnimationFrame(this.loop);
  }

  private onOrientationResize = (): void => {
    window.setTimeout(() => this.resize(), 60);
    window.setTimeout(() => this.resize(), 220);
  };

  setPaused(paused: boolean): void {
    if (this.paused === paused) return;
    this.paused = paused;
    const now = performance.now();
    if (paused) {
      this.pauseStartedAt = now;
      this.isFiringHeld = false;
      this.keysPressed.clear();
      this.moveInput = { x: 0, y: 0 };
    } else if (this.pauseStartedAt > 0) {
      this.pausedAccumMs += now - this.pauseStartedAt;
      this.pauseStartedAt = 0;
      this.lastFrameMs = now;
    }
    this.pushHud(now);
  }

  selectWeaponSlot(slot: 'primary' | 'secondary' | 'special'): void {
    if (this.config.spectator || this.eliminatedSpectator || this.paused || this.activeSlot === slot) return;
    this.reloading = false;
    this.adsActive = false;
    this.activeSlot = slot;
    // Phase 8: Quick-Draw Holster speeds secondary/primary weapon swap ONLY (never bullet damage!)
    this.switchAnimUntil = performance.now() + this.holsterSwapMs;
    this.rebuildFirstPersonWeapon();
    this.buildThirdPersonOperator();
    soundEngine.playWeaponSwitch();
    nativeBridge.triggerHaptic('ui', this.settings.hapticsEnabled);
    this.pushHud(performance.now());
  }

  stop(aborted = false): void {
    if (!this.running) return;
    this.running = false;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('orientationchange', this.onOrientationResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.unsubOrient?.();
    this.unbindTouchAiming();
    this.unsubSensor?.();
    this.unsubCover?.();
    this.unsubArPose?.();
    this.unsubNet?.();
    soundEngine.stopAmbientPulse();
    soundEngine.setVehicleEngine('none');
    soundEngine.setWeatherAmbience('none');
    soundEngine.setIndoorAcoustics(false);
    nativeBridge.stopCamera();
    // Restore menu orientation preference cleanly when leaving combat
    nativeBridge.setOrientationMode(this.settings.orientationMode || 'auto_rotate');
    this.renderer.dispose();
    if (aborted) return;
  }

  calibrateRoom(): void {
    this.baseYaw = null;
    this.basePitch = null;
    this.dragYaw = 0;
    this.dragPitch = 0;
    this.targetYaw = 0;
    this.targetPitch = 0;
    this.calibrated = true;
    soundEngine.playUiClick();
    nativeBridge.triggerHaptic('ui', this.settings.hapticsEnabled);
  }

  // Phase 1 Fix: Always use full physical window/viewport dimensions + setViewport(0, 0, w, h) so NO half-screen cutoff occurs!
  private resize = (): void => {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width || window.innerWidth));
    const h = Math.max(240, Math.round(rect.height || window.innerHeight));
    this.renderer.setSize(w, h, false);
    this.renderer.setViewport(0, 0, w, h);
    this.camera.aspect = w / h;
    this.baseFov = w > h ? 58 : 66;
    if (!this.adsActive) this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
  };

  private bindTouchAiming(): void {
    this.canvas.addEventListener('pointerdown', this.onDown);
    this.canvas.addEventListener('pointermove', this.onMove);
    this.canvas.addEventListener('pointerup', this.onUp);
    this.canvas.addEventListener('pointercancel', this.onUp);
  }

  private unbindTouchAiming(): void {
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('pointermove', this.onMove);
    this.canvas.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('pointercancel', this.onUp);
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.paused) return;
    const code = e.code;
    this.keysPressed.add(code);
    if (code === 'ShiftLeft' || code === 'ShiftRight') this.sprinting = true;
    if (code === 'KeyC') this.toggleCrouch();
    if (code === 'Space') this.triggerJump();
    if (code === 'KeyR') this.triggerReload();
    if (code === 'KeyV') this.toggleCameraMode();
    if (code === 'KeyL') this.toggleFlashlight();
    if (code === 'KeyE') {
      if (!this.interactWorld()) this.toggleVehicle();
    }
    if (code === 'Digit1') this.selectWeaponSlot('primary');
    if (code === 'Digit2') this.selectWeaponSlot('secondary');
    if (code === 'Digit3') this.selectWeaponSlot('special');
    if (code === 'KeyF') this.setFiringHeld(true);
  };

  /** Toggle camera-mounted tactical flashlight beam for Night Operations and dark interiors */
  public toggleFlashlight(): boolean {
    const fl = this.camera.userData.tacticalFlashlight as THREE.SpotLight | undefined;
    const next = !this.camera.userData.flashlightOn;
    this.camera.userData.flashlightOn = next;
    if (fl) fl.intensity = next ? 6.5 : 0;
    soundEngine.playFlashlightClick();
    return next;
  }

  private onKeyUp = (e: KeyboardEvent): void => {
    const code = e.code;
    this.keysPressed.delete(code);
    if (code === 'ShiftLeft' || code === 'ShiftRight') this.sprinting = false;
    if (code === 'KeyF') this.setFiringHeld(false);
  };

  private onDown = (e: PointerEvent): void => {
    if (this.paused) return;
    soundEngine.unlock();
    if (this.lookPointerId !== null && this.lookPointerId !== e.pointerId) return;
    this.isDragging = true;
    this.lookPointerId = e.pointerId;
    this.lastTouchX = e.clientX;
    this.lastTouchY = e.clientY;
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic events
    }
  };
  private onMove = (e: PointerEvent): void => {
    if (!this.isDragging || this.paused) return;
    if (this.lookPointerId !== null && e.pointerId !== this.lookPointerId) return;
    const dx = e.clientX - this.lastTouchX;
    const dy = e.clientY - this.lastTouchY;
    this.lastTouchX = e.clientX;
    this.lastTouchY = e.clientY;
    this.applyLookDelta(dx, dy);
  };
  private onUp = (e: PointerEvent): void => {
    if (this.lookPointerId !== null && e.pointerId !== this.lookPointerId) return;
    this.isDragging = false;
    this.lookPointerId = null;
    try {
      if (this.canvas.hasPointerCapture(e.pointerId)) this.canvas.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  /** Smooth 360-degree touch/drag look shared by canvas swipe and drag-while-firing on the FIRE button */
  public applyLookDelta(dx: number, dy: number): void {
    if (this.paused || !Number.isFinite(dx) || !Number.isFinite(dy)) return;
    const adsScale = this.adsActive ? Math.max(0.35, this.settings.adsSensitivity || 0.72) : 1;
    const sens = 0.0046 * (this.settings.aimSensitivity || 1) * adsScale;
    const ySign = this.settings.invertY ? -1 : 1;
    const dYaw = -dx * sens;
    const dPitch = -dy * sens * ySign;
    this.dragYaw += dYaw;
    this.dragPitch = Math.max(-1.12, Math.min(1.12, this.dragPitch + dPitch));
    this.targetYaw = this.dragYaw;
    this.targetPitch = this.dragPitch;
    // Dynamic responsive weapon turn-lag so the weapon visibly pivots into every aim direction
    this.aimLagYaw = THREE.MathUtils.clamp(this.aimLagYaw + dYaw * 0.45, -0.14, 0.14);
    this.aimLagPitch = THREE.MathUtils.clamp(this.aimLagPitch + dPitch * 0.45, -0.1, 0.1);
  }

  private normalizeDeg(a: number): number {
    let x = a;
    while (x > 180) x -= 360;
    while (x < -180) x += 360;
    return x;
  }

  // -------------------- PUBLIC HUD CONTROLS --------------------

  setMoveInput(x: number, y: number): void {
    this.moveInput.x = Math.max(-1, Math.min(1, x));
    this.moveInput.y = Math.max(-1, Math.min(1, y));
  }

  triggerJump(): void {
    if (this.paused || this.eliminatedSpectator || !this.isGrounded || (!this.tacticalArena && !this.openWorld)) return;
    this.crouching = false;
    this.isGrounded = false;
    this.jumpVelY = 6.2;
    soundEngine.playJump();
  }

  toggleSprint(): boolean {
    if (this.paused || this.eliminatedSpectator) return this.sprinting;
    this.sprinting = !this.sprinting;
    if (this.sprinting) {
      this.crouching = false;
      this.adsActive = false;
    }
    this.pushHud(performance.now());
    return this.sprinting;
  }

  toggleCrouch(): boolean {
    if (this.paused || this.eliminatedSpectator) return this.crouching;
    this.crouching = !this.crouching;
    if (this.crouching) this.sprinting = false;
    soundEngine.playUiClick();
    this.pushHud(performance.now());
    return this.crouching;
  }

  toggleAds(): boolean {
    if (this.config.spectator || this.eliminatedSpectator || this.paused) return this.adsActive;
    this.adsActive = !this.adsActive;
    if (this.adsActive) this.sprinting = false;
    soundEngine.playUiClick();
    this.pushHud(performance.now());
    return this.adsActive;
  }

  setFiringHeld(held: boolean): void {
    if (this.config.spectator || this.eliminatedSpectator || this.paused) return;
    this.isFiringHeld = held;
    if (held) {
      this.sprinting = false;
      this.tryFire(performance.now());
    }
  }

  private haptic(
    pattern: 'fire' | 'heavy_fire' | 'hit' | 'bullet_hit' | 'damage' | 'heavy_damage' | 'explosion' | 'kill' | 'death' | 'ui'
  ): void {
    nativeBridge.triggerHaptic(pattern, this.settings.hapticsEnabled, this.settings.hapticsIntensity || 'medium');
  }

  /** v8.1.2 Controllable Military Recon & Combat Drone (Solo Open World, Missions & Permitted Multiplayer) */
  toggleDroneCamera(): boolean {
    if (this.config.spectator || this.eliminatedSpectator || this.paused || this.activeVehicle) return false;
    if (!this.droneCameraActive && this.droneBattery < 15) {
      soundEngine.playUiClick();
      this.killFeed = ['🔋 DRONE BATTERY RECHARGING — Wait a moment before deploying', ...this.killFeed].slice(0, 3);
      return false;
    }
    this.droneCameraActive = !this.droneCameraActive;
    if (this.droneCameraActive) {
      this.droneCameraZoom2x = false;
      this.droneAltitudeInput = 0;
      this.adsActive = false;
      this.isFiringHeld = false;
      this.reconDroneSavedPitch = this.targetPitch;
      const maxAlt = this.config.mapId === 'tactical_residence' || this.config.mapId === 'indoor_cqb' ? 3.55 : 28.0;
      this.reconDronePos.set(this.playerPos.x, Math.min(maxAlt, this.playerPos.y + 3.2), this.playerPos.z - 1.5);
      this.targetPitch = -0.32;
      this.weaponPivot.visible = false;
      if (this.playerThirdPersonMesh) {
        this.playerThirdPersonMesh.visible = true;
        this.playerThirdPersonMesh.position.set(this.playerPos.x, Math.max(0, this.playerPos.y - 1.68), this.playerPos.z);
      }
      this.companionMesh.visible = true;
      this.scannerUntil = Math.max(this.scannerUntil, performance.now() + 10000);
      soundEngine.playDroneDeploy();
      this.haptic('ui');
      this.cycleDroneTarget(true);
      this.killFeed = ['🛸 MILITARY DRONE DEPLOYED — Fly, Lock Hostile Target & Strike!', ...this.killFeed].slice(0, 3);
    } else {
      this.recallDrone();
    }
    return this.droneCameraActive;
  }

  recallDrone(): void {
    this.droneCameraActive = false;
    this.droneCameraZoom2x = false;
    this.droneAltitudeInput = 0;
    this.droneLockedEnemyId = null;
    this.targetPitch = this.reconDroneSavedPitch;
    this.weaponPivot.visible = this.cameraMode === 'fp' && !this.activeVehicle;
    if (this.playerThirdPersonMesh && this.cameraMode === 'fp') this.playerThirdPersonMesh.visible = false;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();
    soundEngine.playDroneRecall();
    this.haptic('ui');
    this.killFeed = ['↩ DRONE RECALLED — Recharging battery & ordnance', ...this.killFeed].slice(0, 3);
  }

  setDroneAltitudeInput(dir: -1 | 0 | 1): void {
    this.droneAltitudeInput = dir;
  }

  /** Marks & cycles ONLY valid hostile enemy targets (never friendlies or teammates) */
  cycleDroneTarget(silentIfNone = false): string | null {
    const hostiles = this.entities.filter((e) => e.hp > 0 && !this.isFriendly(e));
    if (hostiles.length === 0) {
      this.droneLockedEnemyId = null;
      if (!silentIfNone) {
        this.killFeed = ['🎯 DRONE SCAN: No hostile targets in sector', ...this.killFeed].slice(0, 3);
      }
      return null;
    }
    const curIdx = this.droneLockedEnemyId ? hostiles.findIndex((e) => e.id === this.droneLockedEnemyId) : -1;
    const next = hostiles[(curIdx + 1) % hostiles.length];
    this.droneLockedEnemyId = next.id;
    this.scannerUntil = Math.max(this.scannerUntil, performance.now() + 9000);
    soundEngine.playDroneLock();
    this.haptic('ui');
    const dist = Math.round(this.reconDronePos.distanceTo(next.mesh.position));
    this.killFeed = [`🎯 DRONE LOCKED: ${next.name} (${dist}m • ${Math.round((next.hp / next.maxHp) * 100)}% HP)`, ...this.killFeed].slice(0, 3);
    return next.id;
  }

  /** Fires a real guided drone tactical strike dealing real gameplay HP damage to valid hostile target */
  fireDroneStrike(): boolean {
    if (!this.droneCameraActive || this.paused) return false;
    const now = performance.now();
    if (now - this.droneLastStrikeMs < 1400) return false;
    if (this.droneMissiles <= 0 || this.droneBattery < 12) {
      soundEngine.playUiClick();
      this.killFeed = ['⚠️ DRONE ORDNANCE DEPLETED — Recall drone to rearm!', ...this.killFeed].slice(0, 3);
      return false;
    }
    let target = this.entities.find((e) => e.id === this.droneLockedEnemyId && e.hp > 0 && !this.isFriendly(e));
    if (!target) {
      const hostiles = this.entities.filter((e) => e.hp > 0 && !this.isFriendly(e));
      if (hostiles.length > 0) {
        hostiles.sort((a, b) => this.reconDronePos.distanceTo(a.mesh.position) - this.reconDronePos.distanceTo(b.mesh.position));
        target = hostiles[0];
        this.droneLockedEnemyId = target.id;
      }
    }
    if (!target) {
      this.killFeed = ['🎯 NO VALID HOSTILE TARGET LOCKED', ...this.killFeed].slice(0, 3);
      return false;
    }
    this.droneLastStrikeMs = now;
    this.droneMissiles = Math.max(0, this.droneMissiles - 1);
    this.droneBattery = Math.max(0, this.droneBattery - 12);
    soundEngine.playDroneStrike();
    this.haptic('explosion');

    // Visual guided missile streak beam + explosion burst at target
    const start = this.reconDronePos.clone();
    const end = target.mesh.position.clone().add(new THREE.Vector3(0, 1.1, 0));
    const beamDir = new THREE.Vector3().subVectors(end, start);
    const beamLen = Math.max(0.5, beamDir.length());
    const beamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.09, beamLen, 6),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 })
    );
    beamMesh.position.copy(start).addScaledVector(beamDir, 0.5);
    beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), beamDir.normalize());
    this.scene.add(beamMesh);
    this.debris.push({ mesh: beamMesh, vel: new THREE.Vector3(0, 0, 0), expiresAt: now + 260 });
    this.spawnExplosion3D(end, 0xf97316, 22);

    // Deal REAL gameplay HP damage & alert hostile enemies!
    const strikeDmg = 68;
    this.damageEntity(target, strikeDmg, false, now);
    this.hitMarkerUntil = now + 260;
    this.hitMarkerPrecision = true;
    this.hitZoneLabel = '🛸 DRONE STRIKE HIT';
    this.hitZoneUntil = now + 900;
    if (target.hp <= 0) {
      this.droneLockedEnemyId = null;
      this.cycleDroneTarget(true);
    }
    if (this.droneBattery <= 5) {
      this.recallDrone();
    }
    return true;
  }

  toggleDroneCameraZoom(): void {
    if (!this.droneCameraActive) return;
    this.droneCameraZoom2x = !this.droneCameraZoom2x;
    this.haptic('ui');
  }

  triggerReload(): void {
    if (this.config.spectator || this.eliminatedSpectator || this.paused || this.reloading || this.droneCameraActive) return;
    const stats = backend.getWeaponStats(this.getActiveWeaponId());
    if (this.ammoMap[this.activeSlot] >= stats.ammoCapacity) return;
    if ((this.reserveAmmoMap[this.activeSlot] || 0) <= 0) {
      soundEngine.playUiClick();
      this.killFeed = ['⚠️ OUT OF RESERVE AMMO — Collect Ammo Crate or Switch Weapon', ...this.killFeed].slice(0, 2);
      return;
    }
    this.cancelGameplayEmote();
    this.reloading = true;
    this.adsActive = false;
    this.reloadAudioStage = 0;
    this.reloadStartMs = performance.now();
    this.reloadDurationMs = stats.reloadMs;
    const wDef = getWeaponById(this.getActiveWeaponId());
    if (wDef.soundType === 'shotgun') {
      soundEngine.playShotgunReload();
    } else {
      soundEngine.playMagOut();
    }
    soundEngine.playVoiceCallout('voice_reloading');
    this.haptic('ui');
  }

  swapWeapon(): void {
    if (this.config.spectator || this.eliminatedSpectator || this.paused) return;
    const order: Array<'primary' | 'secondary' | 'special'> = ['primary', 'secondary', 'special'];
    const next = order[(order.indexOf(this.activeSlot) + 1) % order.length];
    this.selectWeaponSlot(next);
  }

  triggerAbility(id: AbilityId): void {
    if (this.config.spectator || this.eliminatedSpectator) return;
    const now = performance.now();
    if ((this.abilityReadyAt[id] || 0) > now) return;
    if ((this.abilityCharges[id] || 0) <= 0) return;
    const def = EQUIPMENT.find((e) => e.id === id);
    if (!def) return;

    this.abilityReadyAt[id] = now + def.cooldownSec * 1000;
    this.abilityCharges[id] -= 1;
    this.throwAnimUntil = now + 420;
    soundEngine.playAbility();
    this.haptic(id === 'frag_grenade' || id === 'energy_grenade' || id === 'incendiary_grenade' ? 'explosion' : 'hit');

    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    if (forward.lengthSq() < 0.01) forward.set(0, 0, -1);
    forward.normalize();
    const throwPos = this.camera.position.clone().addScaledVector(forward, 6.2);
    throwPos.y = Math.max(0.15, this.camera.position.y - 1.35);

    switch (id) {
      case 'frag_grenade':
      case 'energy_grenade':
        this.killFeed = [id === 'frag_grenade' ? '💣 M67 Frag Grenade detonated!' : '💥 Tactical Energy Grenade detonated!', ...this.killFeed].slice(0, 2);
        for (const e of [...this.entities]) {
          if (this.isFriendly(e)) continue;
          this.spawnExplosion3D(e.mesh.position, id === 'frag_grenade' ? 0xf97316 : 0xff6b35, 16);
          this.damageEntity(e, id === 'frag_grenade' ? 135 : 120, false, now);
        }
        break;
      case 'incendiary_grenade': {
        soundEngine.playEquipmentFoley('sfx_incendiary');
        const fireGroup = new THREE.Group();
        const fireRing = new THREE.Mesh(
          new THREE.CircleGeometry(2.8, 24),
          new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.52, side: THREE.DoubleSide })
        );
        fireRing.rotation.x = -Math.PI / 2;
        fireGroup.add(fireRing);
        for (let i = 0; i < 6; i++) {
          const flame = new THREE.Mesh(
            new THREE.ConeGeometry(0.32, 1.15, 7),
            new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfb923c : 0xfacc15, transparent: true, opacity: 0.85 })
          );
          const ang = (i / 6) * Math.PI * 2;
          flame.position.set(Math.cos(ang) * 1.1, 0.55, Math.sin(ang) * 1.1);
          fireGroup.add(flame);
        }
        fireGroup.position.copy(throwPos);
        this.scene.add(fireGroup);
        this.activeHazardZones.push({ kind: 'fire', pos: throwPos, radius: 3.4, expiresAt: now + def.durationSec * 1000, mesh: fireGroup, nextTickAt: now + 300 });
        this.killFeed = ['🔥 Thermite Incendiary ignited burning area denial zone!', ...this.killFeed].slice(0, 4);
        break;
      }
      case 'smoke_grenade': {
        soundEngine.playEquipmentFoley('sfx_smoke_hiss');
        this.tempShieldUntil = now + def.durationSec * 1000;
        const smokeGroup = new THREE.Group();
        for (let i = 0; i < 5; i++) {
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(1.15 + (i % 2) * 0.4, 12, 10),
            new THREE.MeshStandardMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.62, roughness: 1 })
          );
          puff.position.set((Math.random() - 0.5) * 2.2, 0.9 + (i % 2) * 0.5, (Math.random() - 0.5) * 2.2);
          smokeGroup.add(puff);
        }
        smokeGroup.position.copy(throwPos);
        this.scene.add(smokeGroup);
        this.activeHazardZones.push({ kind: 'smoke', pos: throwPos, radius: 3.6, expiresAt: now + def.durationSec * 1000, mesh: smokeGroup, nextTickAt: now + 99999 });
        this.killFeed = ['💨 M18 Tactical Smoke deployed — enemy accuracy disrupted!', ...this.killFeed].slice(0, 4);
        for (const e of this.entities) {
          if (!this.isFriendly(e)) e.slowUntil = now + def.durationSec * 1000;
        }
        break;
      }
      case 'training_grenade':
        this.spawnExplosion3D(throwPos, 0x3b82f6, 12);
        this.killFeed = ['🔵 Blue Training Grenade chalk-marked target zone (non-lethal)', ...this.killFeed].slice(0, 4);
        break;
      case 'stun_grenade':
      case 'flashbang':
        this.flashbangUntil = now + 240;
        this.killFeed = [id === 'stun_grenade' ? '⚡ Concussion Stun Grenade disoriented hostiles!' : '✨ Flashbang blinded hostiles!', ...this.killFeed].slice(0, 4);
        for (const e of this.entities) {
          if (!this.isFriendly(e)) {
            e.stunUntil = now + def.durationSec * 1000;
            if (id === 'stun_grenade') this.damageEntity(e, 35, false, now);
          }
        }
        break;
      case 'emp_pulse':
        this.killFeed = ['⚡ EMP Pulse stripped all shields!', ...this.killFeed].slice(0, 4);
        for (const e of this.entities) {
          if (!this.isFriendly(e)) {
            e.shield = 0;
            if (e.shieldMesh) e.shieldMesh.visible = false;
            e.stunUntil = now + def.durationSec * 1000;
          }
        }
        break;
      case 'sensor_beacon': {
        soundEngine.playEquipmentFoley('sfx_beacon_ping');
        this.scannerUntil = now + def.durationSec * 1000;
        const beaconMesh = new THREE.Mesh(
          new THREE.RingGeometry(0.3, 0.55, 24),
          new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
        );
        beaconMesh.rotation.x = -Math.PI / 2;
        beaconMesh.position.copy(throwPos);
        this.scene.add(beaconMesh);
        this.activeHazardZones.push({ kind: 'sensor', pos: throwPos, radius: 12, expiresAt: now + def.durationSec * 1000, mesh: beaconMesh, nextTickAt: now + 1500 });
        this.killFeed = ['📡 Sensor Beacon deployed — enemies pinged on Minimap!', ...this.killFeed].slice(0, 4);
        break;
      }
      case 'distraction_device':
        soundEngine.playEquipmentFoley('sfx_beacon_ping');
        this.decoyUntil = now + def.durationSec * 1000;
        this.spawnExplosion3D(throwPos, 0xeab308, 10);
        this.killFeed = ['🔊 Acoustic Distraction Charge deployed — baiting hostiles!', ...this.killFeed].slice(0, 4);
        break;
      case 'shield_device':
        this.tempShieldUntil = now + def.durationSec * 1000;
        this.shield = Math.min(this.maxShield, this.shield + 45);
        this.killFeed = ['🛡️ Aegis Shield Device activated', ...this.killFeed].slice(0, 4);
        break;
      case 'repair_module':
        this.hp = Math.min(this.maxHp, this.hp + 48);
        this.vestDurability = Math.min(this.vestMaxDurability, this.vestDurability + 30);
        this.killFeed = ['💚 Combat Medkit restored +48 HP & repaired Vest', ...this.killFeed].slice(0, 4);
        break;
      case 'tactical_scanner':
        soundEngine.playEquipmentFoley('sfx_beacon_ping');
        this.scannerUntil = now + def.durationSec * 1000;
        this.killFeed = ['🔍 Tactical Recon Scanner active (+25% DMG)', ...this.killFeed].slice(0, 4);
        break;
      case 'drone_disruptor':
        this.killFeed = ['🧲 Drone Disruptor slowed targets by 65%', ...this.killFeed].slice(0, 4);
        for (const e of this.entities) {
          if (!this.isFriendly(e)) e.slowUntil = now + def.durationSec * 1000;
        }
        break;
      case 'decoy_device':
        this.decoyUntil = now + def.durationSec * 1000;
        if (this.decoyMesh) this.scene.remove(this.decoyMesh);
        this.decoyMesh = buildDrone3D('virtual_opponent', '#ec4899', false).group;
        this.decoyMesh.position.copy(throwPos);
        this.scene.add(this.decoyMesh);
        this.killFeed = ['👤 Tactical Decoy deployed', ...this.killFeed].slice(0, 4);
        break;
    }
  }

  finishEarly(): void {
    this.finishMatch('draw', true);
  }

  // -------------------- SPAWNING & MODE LOGIC --------------------

  private initializeEntities(): void {
    if (this.config.mode === 'open_world' && this.openWorld) {
      // v8.1.2 SOLO OPEN WORLD RULE: Realistic articulated 3D HUMAN SOLDIERS + functional vehicles + player-controlled drone (ZERO cartoon robots or unwanted AI drone enemies!)
      const soldierRoles = [
        'Checkpoint Rifleman',
        'Outpost Patrol Sentry',
        'Perimeter Scout',
        'Compound Assault Trooper',
        'Watchtower Marksman',
        'Convoy Guard',
        'Sector Squad Leader',
        'Flank Recon Trooper',
      ];
      for (const role of soldierRoles) {
        this.spawnEnemy('virtual_opponent', { name: role, team: 'enemy', isRemote: false });
      }
      return;
    }
    if (this.config.mode === 'boss_hunt' || this.config.mode === 'coop_boss_raid' || this.config.mode === 'mech_battles' || this.config.mission?.bossId) {
      const bossKey =
        this.config.bossId ||
        this.config.mission?.bossId ||
        (this.config.mode === 'mech_battles' ? 'plasma_leviathan' : 'omega_sentinel');
      this.spawnBoss(bossKey);
      this.spawnEnemy('heavy_shield_drone');
      this.spawnEnemy('uav_large');
      return;
    }
    if (this.config.mode === 'training_ground') {
      for (let i = 0; i < 4; i++) this.spawnEnemy('practice_target');
      if (this.config.practiceBots) this.spawnEnemy('striker_drone');
      return;
    }
    if (this.config.mode === 'mission' && this.config.mission) {
      // IGI Co-op Support: spawn connected human co-op allies if playing in a private room!
      const room = this.config.room;
      const myId = backend.getProfile()?.id;
      if (room) {
        const allies = room.participants.filter((p) => p.user_id !== myId && p.team !== 'spectator');
        for (const al of allies) {
          this.spawnEnemy('virtual_opponent', {
            id: al.user_id,
            name: al.username,
            team: this.myTeam === 'ffa' || this.myTeam === 'spectator' ? 'alpha' : this.myTeam,
            isRemote: !al.is_bot,
          });
        }
      }
      const n = Math.min(4, this.config.mission.targetKills);
      for (let i = 0; i < n; i++) {
        this.spawnEnemy(this.config.mission.enemyTypes[i % this.config.mission.enemyTypes.length]);
      }
      return;
    }
    if (
      this.config.mode === 'solo' ||
      this.config.mode === 'drone_survival' ||
      this.config.mode === 'daily_challenge' ||
      this.config.mode === 'special_event' ||
      this.config.mode === 'capture_core' ||
      this.config.mode === 'domination' ||
      this.config.mode === 'extraction' ||
      this.config.mode === 'cyber_war' ||
      this.config.mode === 'alien_invasion' ||
      this.config.mode === 'squad_missions'
    ) {
      this.spawnWave(1);
      return;
    }

    // Multiplayer modes (FFA 2-12+, 2..6 Teams, Private Rooms — ZERO auto-bots unless host enabled bots!)
    const room = this.config.room;
    const myId = backend.getProfile()?.id;
    const ops = room?.participants.filter((p) => p.user_id !== myId && p.team !== 'spectator') || [];
    if (ops.length > 0) {
      for (const op of ops) {
        const entityTeam: Entity3D['team'] =
          this.config.mode === 'ffa'
            ? 'enemy'
            : op.team === 'alpha' || op.team === 'omega' || op.team === 'delta' || op.team === 'bravo' || op.team === 'echo' || op.team === 'foxtrot'
            ? op.team
            : 'omega';
        this.spawnEnemy('virtual_opponent', {
          id: op.user_id,
          name: op.is_bot && !op.username.includes('[BOT]') ? `[BOT] ${op.username}` : op.username,
          team: entityTeam,
          isRemote: !op.is_bot,
        });
      }
    } else if (!room || (room.bots_enabled === true && room.transport === 'local_bots')) {
      for (let i = 0; i < 3; i++) {
        this.spawnEnemy('virtual_opponent', {
          id: `bot_${i + 1}`,
          name: `[BOT] Striker ${i + 1}`,
          team: this.myTeam === 'alpha' ? 'omega' : 'alpha',
          isRemote: false,
        });
      }
    } else {
      this.killFeed = ['📡 Private Human PvP Room Active — Zero AI Bots/Drones', ...this.killFeed].slice(0, 4);
    }
  }

  private spawnWave(waveNum: number): void {
    this.wave = waveNum;
    this.killFeed = [`🛸 WAVE ${waveNum} — MILITARY DRONES & UAVS DEPLOYED`, ...this.killFeed].slice(0, 4);
    if (waveNum % 4 === 0) {
      const bosses: Array<'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie'> = [
        'omega_sentinel',
        'plasma_leviathan',
        'cyber_valkyrie',
      ];
      this.spawnBoss(bosses[(waveNum / 4 - 1) % bosses.length]);
    }
    const pool: EnemyType[] = ['scout_drone', 'striker_drone'];
    if (waveNum >= 2) pool.push('uav_large', 'heavy_shield_drone');
    if (waveNum >= 3) pool.push('emp_disruptor', 'stealth_assassin');
    const count = Math.min(6, 2 + waveNum);
    for (let i = 0; i < count; i++) {
      this.spawnEnemy(pool[Math.floor(Math.random() * pool.length)]);
    }
  }

  private spawnBoss(bossKey: 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie'): void {
    const def = BOSS_DEFINITIONS[bossKey];
    const typeMap: Record<typeof bossKey, EnemyType> = {
      omega_sentinel: 'boss_omega',
      plasma_leviathan: 'boss_leviathan',
      cyber_valkyrie: 'boss_valkyrie',
    };
    const built = buildDrone3D(typeMap[bossKey], def.color, true);
    const pos = this.tacticalArena
      ? new THREE.Vector3(0, 3.2, -9.5)
      : new THREE.Vector3(0, 0.75, -8.5);
    built.group.position.copy(pos);
    this.scene.add(built.group);

    this.entities.push({
      id: `boss_${bossKey}_${Date.now()}`,
      name: def.name,
      type: typeMap[bossKey],
      team: 'enemy',
      mesh: built.group,
      coreMesh: built.coreMesh,
      shieldMesh: built.shieldMesh,
      ringMesh: built.ringMesh,
      rotors: built.rotors,
      anchorPos: pos.clone(),
      velocity: new THREE.Vector3(bossKey === 'cyber_valkyrie' ? 2.4 : 1.3, 0.45, 0),
      hp: Math.round(def.maxHp * this.difficultyMult),
      maxHp: Math.round(def.maxHp * this.difficultyMult),
      shield: Math.round(def.maxShield * this.difficultyMult),
      maxShield: Math.round(def.maxShield * this.difficultyMult),
      hitRadius: 2.3,
      color: def.color,
      isBoss: true,
      bossPhase: 1,
      stunUntil: 0,
      slowUntil: 0,
      nextShotAt: performance.now() + 1800,
      hitFlashUntil: 0,
      magAmmo: 14,
      reloadUntil: 0,
    });
  }

  private spawnEnemy(
    type: EnemyType,
    override?: { id?: string; name?: string; team?: Entity3D['team']; isRemote?: boolean }
  ): void {
    const palette = COLORBLIND_PALETTES[this.settings.colorblindMode];
    const teamColor =
      override?.team === 'alpha'
        ? palette.friendly
        : override?.team === 'delta'
        ? '#f59e0b'
        : override?.team === 'bravo'
        ? '#a855f7'
        : override?.team === 'echo'
        ? '#10b981'
        : override?.team === 'foxtrot'
        ? '#ec4899'
        : palette.enemy;
    const specs: Record<EnemyType, { name: string; hp: number; shield: number; speed: number; color: string; radius: number }> = {
      practice_target: { name: 'Tactical Target 3D', hp: 55, shield: 0, speed: 1.0, color: '#00f0ff', radius: 1.15 },
      scout_drone: { name: 'Recon Quadcopter', hp: 70, shield: 20, speed: 1.5, color: '#38bdf8', radius: 1.25 },
      striker_drone: { name: 'Tactical Surveillance Drone', hp: 100, shield: 40, speed: 1.75, color: palette.enemy, radius: 1.35 },
      uav_large: { name: 'MQ-9 Predator Military UAV', hp: 210, shield: 85, speed: 2.1, color: '#f59e0b', radius: 1.85 },
      heavy_shield_drone: { name: 'Heavy Industrial Hexacopter', hp: 165, shield: 120, speed: 0.95, color: '#f97316', radius: 1.55 },
      emp_disruptor: { name: 'EMP Jammer Drone', hp: 115, shield: 65, speed: 1.65, color: '#a855f7', radius: 1.3 },
      stealth_assassin: { name: 'Stealth Recon UAV', hp: 95, shield: 30, speed: 2.2, color: '#ec4899', radius: 1.25 },
      virtual_opponent: { name: `Operator-${Math.floor(10 + Math.random() * 89)}`, hp: 115, shield: 55, speed: 1.65, color: teamColor, radius: 1.15 },
      boss_omega: { name: 'Omega Sentinel', hp: 950, shield: 380, speed: 1.4, color: '#ff2e63', radius: 2.3 },
      boss_leviathan: { name: 'Plasma Leviathan', hp: 1300, shield: 520, speed: 1.1, color: '#f97316', radius: 2.4 },
      boss_valkyrie: { name: 'Cyber Valkyrie', hp: 1100, shield: 450, speed: 2.2, color: '#a855f7', radius: 2.2 },
    };

    const s = specs[type];
    const built = buildDrone3D(type, s.color, false);

    if (type === 'virtual_opponent') {
      // Render genuine articulated 3D human operators (visible faces, distinct uniforms & rifles — ZERO T-pose or robot!)
      while (built.group.children.length > 0) built.group.remove(built.group.children[0]);
      const humanPool = CHARACTERS.filter((c) => c.category !== 'special');
      const pickIdx = Math.abs((override?.name || s.name).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)) % humanPool.length;
      const opDef = humanPool[pickIdx] || CHARACTERS[0];
      const opRig = buildRealisticOperator3D(opDef, { shadows: false });
      const opWeapon = buildWeapon3D('m4a1', { skinId: 'tactical_black' }, false).group;
      opRig.setWeaponAttached(opWeapon, false);
      opRig.updateAnimation('aim', 0, 0.016);
      built.group.add(opRig.root);
      built.group.userData.operatorRig = opRig;
    } else {
      // Brighten procedural drone hull & overlay prominently scaled, sunlit Military UAV GLBs (clear imposing silhouettes!)
      const droneGlbKey =
        type === 'boss_omega' || type === 'boss_leviathan' || type === 'boss_valkyrie'
          ? 'boss_ion_drone'
          : type === 'uav_large'
          ? 'drone_uav_large'
          : type === 'heavy_shield_drone'
          ? 'drone_heavy'
          : type === 'stealth_assassin' || type === 'emp_disruptor'
          ? 'drone_stealth'
          : type === 'striker_drone'
          ? 'drone_striker'
          : type === 'scout_drone'
          ? 'drone_scout'
          : null;
      if (droneGlbKey) {
        assetManager.loadShowcaseGlb(droneGlbKey, false).then((glb) => {
          if (!glb) return;
          const scl =
            droneGlbKey === 'boss_ion_drone' ? 1.15
            : droneGlbKey === 'drone_uav_large' ? 2.25
            : droneGlbKey === 'drone_heavy' ? 1.88
            : droneGlbKey === 'drone_striker' ? 1.68
            : 1.45;
          glb.scale.setScalar(scl);
          // Calibrate UAV PBR materials so aircraft read as crisp sunlit military slate/titanium — NEVER black silhouettes!
          glb.traverse((o) => {
            const m = o as THREE.Mesh;
            if (!m.isMesh) return;
            const mat = m.material as THREE.MeshStandardMaterial;
            if (!mat || !mat.isMeshStandardMaterial) return;
            const nm = (mat.name || '').toLowerCase();
            if (nm.includes('beacon') || nm.includes('glow')) {
              mat.emissive = new THREE.Color(nm.includes('red') ? 0xff2e44 : 0x38bdf8);
              mat.emissiveIntensity = 1.6;
            } else {
              const lum = mat.color.r * 0.299 + mat.color.g * 0.587 + mat.color.b * 0.114;
              if (lum < 0.35) {
                mat.color.setHex(droneGlbKey === 'drone_uav_large' ? 0x7b8896 : 0x5c6978);
              }
              mat.metalness = Math.min(mat.metalness ?? 0.45, 0.52);
              mat.roughness = Math.max(mat.roughness ?? 0.42, 0.38);
            }
            mat.needsUpdate = true;
          });
          built.group.add(glb);
        }).catch(() => {});
      }
    }
    let pos: THREE.Vector3;
    if (this.openWorld) {
      const patrolSpots: Array<[number, number]> = [
        [-38, -46],
        [42, -44],
        [-28, -68],
        [46, -62],
        [-48, 28],
        [40, 32],
      ];
      const pick = patrolSpots[Math.floor(Math.random() * patrolSpots.length)];
      const gx = pick[0] + (Math.random() - 0.5) * 12;
      const gz = pick[1] + (Math.random() - 0.5) * 12;
      const gy = this.openWorld.getTerrainHeight(gx, gz);
      const yPos =
        type === 'virtual_opponent'
          ? gy
          : gy + (type === 'uav_large' ? 9.5 : type === 'heavy_shield_drone' ? 6.5 : 4.2 + Math.random() * 1.8);
      pos = new THREE.Vector3(gx, yPos, gz);
    } else if (this.tacticalArena) {
      const openSpots = this.tacticalArena.spawnPoints.length > 0
        ? this.tacticalArena.spawnPoints
        : ([
            [-2.2, -3.5],
            [1.4, -6.2],
            [-3.0, -4.8],
            [2.4, -8.5],
          ] as Array<[number, number]>);
      const pick = openSpots[Math.floor(Math.random() * openSpots.length)];
      const jitterX = (Math.random() - 0.5) * 1.4;
      const jitterZ = (Math.random() - 0.5) * 1.4;
      const yPos = type === 'virtual_opponent' ? 0.0 : (type === 'uav_large' ? 3.5 : 1.85 + Math.random() * 1.35);
      pos = new THREE.Vector3(pick[0] + jitterX, yPos, pick[1] + jitterZ);
    } else {
      // Live AR / Camera mode: bring drones to realistic close eye-level combat distances (5.2m–9.2m) so they read clearly!
      const angle = (Math.random() - 0.5) * 1.15;
      const dist = 5.2 + Math.random() * 4.0;
      pos = new THREE.Vector3(Math.sin(angle) * dist, (Math.random() - 0.5) * 1.6 + 0.35, -Math.cos(angle) * dist);
    }
    built.group.position.copy(pos);
    this.scene.add(built.group);

    this.entities.push({
      id: override?.id || `e3d_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: override?.name || s.name,
      type,
      team: override?.team || 'enemy',
      mesh: built.group,
      coreMesh: built.coreMesh,
      shieldMesh: built.shieldMesh,
      ringMesh: built.ringMesh,
      rotors: built.rotors,
      anchorPos: pos.clone(),
      velocity: new THREE.Vector3(
        (Math.random() > 0.5 ? 1 : -1) * s.speed,
        type === 'virtual_opponent' && (this.tacticalArena || this.openWorld) ? 0 : (Math.random() - 0.5) * 0.7,
        0
      ),
      hp: Math.round(s.hp * this.difficultyMult),
      maxHp: Math.round(s.hp * this.difficultyMult),
      shield: Math.round(s.shield * this.difficultyMult),
      maxShield: Math.round(s.shield * this.difficultyMult),
      hitRadius: s.radius,
      color: s.color,
      stunUntil: 0,
      slowUntil: 0,
      nextShotAt: performance.now() + (this.openWorld ? 4200 + Math.random() * 2600 : 1800 + Math.random() * 1800),
      hitFlashUntil: 0,
      isRemotePlayer: override?.isRemote,
      magAmmo: type === 'virtual_opponent' ? 10 : 8,
      reloadUntil: 0,
    });
  }

  private computeSpatialPan(worldPos: THREE.Vector3): number {
    const rel = worldPos.clone().sub(this.camera.position);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const len = Math.max(0.5, rel.length());
    return Math.max(-0.9, Math.min(0.9, rel.dot(right) / len));
  }

  // -------------------- 3D FIRING & ACCURATE BALLISTICS RAYCAST --------------------

  private tryFire(now: number): void {
    if (this.reloading) return;
    if (this.activeEmoteId) this.cancelGameplayEmote();
    if (this.droneCameraActive) {
      if (now - this.lastFireMs < 900) return;
      this.lastFireMs = now;
      this.scannerUntil = Math.max(this.scannerUntil, now + 8000);
      soundEngine.playEquipmentFoley('sfx_beacon_ping');
      this.haptic('ui');
      this.killFeed = ['📡 DRONE RECON PULSE — All hostiles tagged (+25% DMG)', ...this.killFeed].slice(0, 2);
      return;
    }
    const wId = this.getActiveWeaponId();
    const def = getWeaponById(wId);
    const stats = backend.getWeaponStats(wId);
    const custom = backend.getWeaponCustomization(wId);
    if (now - this.lastFireMs < stats.fireRateMs) return;

    const isMelee = def.modelShape === 'melee';
    if (!isMelee && this.ammoMap[this.activeSlot] <= 0) {
      soundEngine.playDryFire();
      soundEngine.playVoiceCallout('voice_reload_alert');
      if (this.settings.autoReload !== false && (this.reserveAmmoMap[this.activeSlot] || 0) > 0) {
        this.triggerReload();
      } else {
        this.lastFireMs = now;
      }
      return;
    }

    this.lastFireMs = now;
    if (!isMelee) this.ammoMap[this.activeSlot] -= 1;
    this.shotsFired += 1;
    this.recoil = isMelee ? 1.35 : def.soundType === 'rpg' ? 1.45 : def.soundType === 'sniper' ? 1.25 : 1;
    this.muzzleLight.intensity = isMelee ? 0 : custom.muzzle === 'muzzle_suppressor' ? 2.2 : def.soundType === 'rpg' ? 9.5 : 6.5;

    const isSuppressed = custom.muzzle === 'muzzle_suppressor';
    soundEngine.playWeaponFire(def.soundType, 0, 0, wId, isSuppressed);
    this.haptic(def.soundType === 'cannon' || def.soundType === 'shotgun' || def.soundType === 'rpg' ? 'heavy_fire' : 'fire');

    const beamHex = custom.energyColor || def.beamColor;
    const muzzleWorld = this.weaponMuzzleLocal.clone().applyMatrix4(this.camera.matrixWorld);
    const spreadMult = (this.adsActive ? 0.25 : 0.85) * (this.crouching ? 0.72 : 1.0);
    const colliders = this.getActiveColliders();
    const maxRange = isMelee ? Math.max(4.5, def.rangeMeters || 4.5) : Math.max(40, def.rangeMeters || 120);
    let hitAny = false;

    const enemies = this.entities
      .filter((e) => !this.isFriendly(e) && e.hp > 0 && !e.downed)
      .sort((a, b) => a.mesh.position.distanceTo(this.camera.position) - b.mesh.position.distanceTo(this.camera.position));

    for (let p = 0; p < def.pellets; p++) {
      const spreadScale = def.pellets === 1 && this.adsActive ? 0.08 : 1.0;
      const ndc = new THREE.Vector2(
        (Math.random() - 0.5) * def.spread * 1.6 * spreadMult * spreadScale,
        (Math.random() - 0.5) * def.spread * 1.6 * spreadMult * spreadScale
      );
      this.raycaster.setFromCamera(ndc, this.camera);
      const rayOrigin = this.raycaster.ray.origin.clone();
      const rayDir = this.raycaster.ray.direction.clone().normalize();

      // 1. Solid wall occlusion distance along exact crosshair ray
      const wallDist = raycastColliders(rayOrigin, rayDir, maxRange, colliders);
      let targetPoint = rayOrigin.clone().addScaledVector(rayDir, wallDist);
      let directHitPoint: THREE.Vector3 | null = null;

      // 2. Check shootable Multiplayer Bonus Coin Target (forward-only, unblocked by wall)
      if (this.activeMpCoin && !this.activeMpCoin.claimed) {
        const toCoin = this.activeMpCoin.position.clone().sub(rayOrigin);
        const along = toCoin.dot(rayDir);
        if (along > 0.4 && along < wallDist) {
          const perp = toCoin.clone().addScaledVector(rayDir, -along).length();
          if (perp <= 0.78) {
            const prof = backend.getProfile();
            targetPoint = this.activeMpCoin.position.clone();
            directHitPoint = targetPoint.clone();
            hitAny = true;
            this.claimMpCoinPickup(
              this.activeMpCoin.id,
              prof?.id || 'local',
              prof?.username || 'Player',
              true
            );
          }
        }
      }

      // 3. Check raycast hit against floating 3D pickups (forward-only, unblocked)
      if (!directHitPoint) {
        for (let pi = this.pickups.length - 1; pi >= 0; pi--) {
          const pk = this.pickups[pi];
          const toPk = pk.position.clone().sub(rayOrigin);
          const along = toPk.dot(rayDir);
          if (along > 0.3 && along < wallDist && toPk.clone().addScaledVector(rayDir, -along).length() <= 0.72) {
            targetPoint = pk.position.clone();
            directHitPoint = targetPoint.clone();
            this.collectPickup3D(pk);
            hitAny = true;
            break;
          }
        }
      }

      // 4. Anatomical Hitbox Check (Head 2.0x / Torso 1.0x / Limb 0.75x; Drone Core 1.85x / Hull 1.0x)
      const isRpg = def.soundType === 'rpg';
      if (!directHitPoint) {
        let bestHit: {
          entity: Entity3D;
          dist: number;
          point: THREE.Vector3;
          mult: number;
          isPrecision: boolean;
          isHuman: boolean;
          zone: 'head' | 'torso' | 'limb';
        } | null = null;
        for (const e of enemies) {
          const isHuman = e.type === 'virtual_opponent';
          const hit = raycastAnatomicalHitbox(
            rayOrigin,
            rayDir,
            wallDist,
            e.mesh.position,
            isHuman,
            e.hitRadius + (isRpg ? 0.55 : 0)
          );
          if (hit && (!bestHit || hit.distance < bestHit.dist)) {
            bestHit = {
              entity: e,
              dist: hit.distance,
              point: hit.hitPoint,
              mult: hit.damageMultiplier,
              isPrecision: hit.zone === 'head',
              isHuman,
              zone: hit.zone,
            };
          }
        }

        if (bestHit) {
          const scanMult = now < this.scannerUntil ? 1.25 : 1;
          const ovMult = now < this.overchargeEventUntil ? 1.35 : 1;
          const finalMult = isRpg ? 1 : bestHit.mult;
          const dmg = Math.max(1, Math.round(stats.damage * finalMult * scanMult * ovMult));

          hitAny = true;
          targetPoint = bestHit.point.clone();
          directHitPoint = bestHit.point.clone();
          this.hitZoneLabel =
            bestHit.zone === 'head'
              ? bestHit.isHuman
                ? 'HEADSHOT x2.0'
                : 'CRITICAL CORE x1.85'
              : bestHit.zone === 'limb'
              ? 'LIMB HIT'
              : 'TORSO HIT';
          this.hitZoneUntil = now + 520;
          this.damageEntity(bestHit.entity, dmg, bestHit.isPrecision && !isRpg, now);
          this.spawnExplosion3D(
            bestHit.point,
            isRpg ? 0xff6b00 : bestHit.isPrecision ? 0xfacc15 : new THREE.Color(beamHex).getHex(),
            isRpg ? 20 : 8
          );
        } else if (wallDist < maxRange) {
          // Spawn wall impact spark & realistic bullet-ricochet/impact audio at exact wall contact point
          this.spawnExplosion3D(targetPoint, 0x94a3b8, 4);
          soundEngine.playBulletImpact('wall', this.computeSpatialPan(targetPoint), wallDist);
        }
      }

      // 5. Compute exact muzzle-to-targetPoint direction so tracer/rocket converges cleanly onto crosshair!
      const boltDir = computeMuzzleToTargetDir(muzzleWorld, targetPoint);
      const boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(isRpg ? '#ff7b00' : isSuppressed ? '#94a3b8' : beamHex) });
      const boltGeo = isRpg
        ? new THREE.CylinderGeometry(0.055, 0.035, 0.65, 8)
        : new THREE.CylinderGeometry(0.018, 0.018, 0.9, 6);
      boltGeo.rotateX(Math.PI / 2);
      const bolt = new THREE.Mesh(boltGeo, boltMat);
      bolt.position.copy(muzzleWorld);
      bolt.lookAt(targetPoint);
      this.scene.add(bolt);
      const flightDist = muzzleWorld.distanceTo(targetPoint);
      const boltSpeed = isRpg ? 38 : 72;
      const flightMs = Math.max(60, Math.min(isRpg ? 720 : 340, (flightDist / boltSpeed) * 1000));
      this.bolts.push({ mesh: bolt, vel: boltDir.clone().multiplyScalar(boltSpeed), expiresAt: now + flightMs });

      // Broadcast accurate shot vector to connected friends in multiplayer room
      const profShot = backend.getProfile();
      if (this.config.room && profShot && p === 0) {
        multiplayerSync.broadcast({
          type: 'shot',
          senderId: profShot.id,
          senderName: profShot.username,
          payload: {
            roomId: this.config.room.id,
            origin: [muzzleWorld.x, muzzleWorld.y, muzzleWorld.z],
            dir: [boltDir.x, boltDir.y, boltDir.z],
            color: beamHex,
            weaponId: wId,
          },
          ts: Date.now(),
        });
      }

      // RPG / Launcher 5.5m Area Splash Detonation!
      if (isRpg) {
        const blastCenter = directHitPoint || targetPoint;
        soundEngine.playExplosion();
        this.haptic('explosion');
        this.spawnExplosion3D(blastCenter, 0xff5500, 24);
        for (const e of [...enemies]) {
          const dist = e.mesh.position.distanceTo(blastCenter);
          if (dist > 0.2 && dist <= 5.8) {
            const falloff = Math.max(0.35, 1 - dist / 6.2);
            this.damageEntity(e, Math.round(stats.damage * 0.65 * falloff), false, now);
            hitAny = true;
          }
        }
      }
    }

    if (hitAny) this.shotsHit += 1;
    if (this.ammoMap[this.activeSlot] <= 0) {
      soundEngine.playVoiceCallout('voice_reload_alert');
      if (this.settings.autoReload !== false && (this.reserveAmmoMap[this.activeSlot] || 0) > 0) {
        this.triggerReload();
      }
    }
  }

  private damageEntity(e: Entity3D, dmg: number, isPrecision: boolean, now: number): void {
    this.damageDealt += dmg;
    e.hitFlashUntil = now + 130;
    this.hitMarkerUntil = now + 180;
    this.hitMarkerPrecision = isPrecision;
    if (isPrecision) this.precisionHits += 1;

    soundEngine.playHit(isPrecision);
    soundEngine.playBulletImpact(e.shield > 0 ? 'armor' : 'body', this.computeSpatialPan(e.mesh.position), this.camera.position.distanceTo(e.mesh.position));
    nativeBridge.triggerHaptic('hit', this.settings.hapticsEnabled);

    let rem = dmg;
    if (e.shield > 0) {
      const abs = Math.min(e.shield, rem);
      e.shield -= abs;
      rem -= abs;
      if (e.shield <= 0 && e.shieldMesh) e.shieldMesh.visible = false;
    }
    e.hp = Math.max(0, e.hp - rem);

    // Broadcast authoritative multiplayer hit with unique eventId, roomId, weaponId & shooter position for strict validation!
    const prof = backend.getProfile();
    if (this.config.room && prof) {
      const eventId = `hit_${this.config.room.id}_${prof.id}_${++this.hitSeq}_${Date.now()}`;
      multiplayerSync.broadcast({
        type: 'hit',
        senderId: prof.id,
        senderName: prof.username,
        payload: {
          eventId,
          roomId: this.config.room.id,
          targetId: e.id,
          weaponId: this.getActiveWeaponId(),
          shooterTeam: this.myTeam,
          shooterPos: [this.camera.position.x, this.camera.position.y, this.camera.position.z],
          hitPos: [e.mesh.position.x, e.mesh.position.y + 1.1, e.mesh.position.z],
          isHeadshot: isPrecision,
          damage: dmg,
          hpAfter: e.hp,
          shieldAfter: e.shield,
        },
        ts: Date.now(),
      });
    }

    // Boss 3-Phase Logic
    if (e.isBoss && e.hp > 0) {
      const pct = e.hp / e.maxHp;
      if (pct <= 0.66 && (e.bossPhase || 1) === 1) {
        e.bossPhase = 2;
        e.shield = Math.round(e.maxShield * 0.65);
        if (e.shieldMesh) e.shieldMesh.visible = true;
        this.killFeed = [`👑 ${e.name} entered PHASE 2!`, ...this.killFeed].slice(0, 4);
        this.spawnEnemy('striker_drone');
      } else if (pct <= 0.33 && (e.bossPhase || 1) === 2) {
        e.bossPhase = 3;
        e.shield = Math.round(e.maxShield * 0.85);
        if (e.shieldMesh) e.shieldMesh.visible = true;
        e.velocity.multiplyScalar(1.35);
        this.killFeed = [`🔥 ${e.name} entered FINAL PHASE 3!`, ...this.killFeed].slice(0, 4);
        this.spawnEnemy('emp_disruptor');
      }
    }

    if (e.hp <= 0) {
      this.handleEliminated(e, true);
    }
  }

  private resolveMultiplayerOutcome(): 'win' | 'loss' | 'draw' {
    const myId = backend.getProfile()?.id;
    if (this.config.mode === 'ffa') {
      const scores = Array.from(this.playerScores.values()).sort((a, b) => b.kills - a.kills);
      if (scores.length === 0) return this.kills > this.deaths ? 'win' : 'draw';
      const topKills = scores[0].kills;
      const myKills = myId ? (this.playerScores.get(myId)?.kills ?? this.kills) : this.kills;
      if (myKills < topKills) return 'loss';
      const tiedTop = scores.filter((s) => s.kills === topKills).length > 1;
      return tiedTop ? 'draw' : 'win';
    }
    const myTeamScore = this.myTeam === 'omega' ? this.scoreOmega : this.scoreAlpha;
    const oppScore = this.myTeam === 'omega' ? this.scoreAlpha : this.scoreOmega;
    return myTeamScore > oppScore ? 'win' : myTeamScore === oppScore ? 'draw' : 'loss';
  }

  private broadcastMatchEnd(): void {
    const prof = backend.getProfile();
    if (!this.config.room || !prof) return;
    multiplayerSync.broadcast({
      type: 'match_end',
      senderId: prof.id,
      senderName: prof.username,
      payload: {
        scoreAlpha: this.scoreAlpha,
        scoreOmega: this.scoreOmega,
        scores: Array.from(this.playerScores.values()),
      },
      ts: Date.now(),
    });
  }

  private handleEliminated(e: Entity3D, byLocalPlayer = true): void {
    const prof = backend.getProfile();
    if (byLocalPlayer) {
      this.kills += 1;
      if (this.myTeam === 'omega') this.scoreOmega += 1;
      else this.scoreAlpha += 1;

      if (prof) {
        const myRec = this.playerScores.get(prof.id);
        if (myRec) myRec.kills = this.kills;
        const vicRec = this.playerScores.get(e.id);
        if (vicRec) vicRec.deaths += 1;
      }
      soundEngine.playKill();
      soundEngine.playVoiceCallout('voice_enemy_down');
      nativeBridge.triggerHaptic('kill', this.settings.hapticsEnabled);
    }

    this.spawnExplosion3D(e.mesh.position, new THREE.Color(e.color).getHex(), this.settings.graphics === 'low' ? 12 : 24);
    if (e.type !== 'virtual_opponent') {
      soundEngine.playExplosion(this.computeSpatialPan(e.mesh.position));
    }
    this.killFeed = [`⚡ Neutralized ${e.name}`, ...this.killFeed].slice(0, 4);

    if (this.config.room && prof && byLocalPlayer) {
      multiplayerSync.broadcast({
        type: 'kill',
        senderId: prof.id,
        senderName: prof.username,
        payload: {
          victimId: e.id,
          victimName: e.name,
          killerTeam: this.myTeam,
          killerKills: this.kills,
          scoreAlpha: this.scoreAlpha,
          scoreOmega: this.scoreOmega,
        },
        ts: Date.now(),
      });
    }

    if (e.isBoss) this.bossDefeated = true;
    // Drop a real in-world 3D pickup crate (Ammo, Health, Shield, Strike Coins, or Tactical charge)
    if (byLocalPlayer && (e.isBoss || Math.random() < 0.68)) {
      const kinds: Pickup3D['kind'][] = ['ammo', 'health', 'shield', 'coins', 'tactical'];
      const chosen = e.isBoss ? 'coins' : kinds[Math.floor(Math.random() * kinds.length)];
      const dropPos = e.mesh.position.clone();
      dropPos.y = Math.max(0.85, Math.min(2.2, dropPos.y));
      this.spawnPickup3D(chosen, dropPos);
    }
    const wasRemote = Boolean(e.isRemotePlayer);
    const savedId = e.id;
    const savedName = e.name;
    const savedTeam = e.team;

    this.scene.remove(e.mesh);
    this.entities = this.entities.filter((x) => x.id !== e.id);

    if ((this.config.mode === 'boss_hunt' || this.config.mode === 'coop_boss_raid' || this.config.mode === 'mech_battles') && e.isBoss) {
      setTimeout(() => this.finishMatch('win'), 750);
      return;
    }
    if (this.config.mode === 'extraction') {
      this.extractionCores += 1;
      this.killFeed = [`💾 Data Core Extracted (${this.extractionCores}/6)`, ...this.killFeed].slice(0, 4);
      if (this.extractionCores >= 6) {
        setTimeout(() => this.finishMatch('win'), 650);
        return;
      }
      if (this.entities.length === 0) this.spawnWave(this.wave + 1);
      return;
    }
    if (this.config.mode === 'capture_core' || this.config.mode === 'domination') {
      if (this.kills >= 12) {
        setTimeout(() => this.finishMatch('win'), 650);
        return;
      }
      if (this.entities.length === 0) this.spawnWave(this.wave + 1);
      return;
    }
    if (this.config.mode === 'mission' && this.config.mission) {
      const m = this.config.mission;
      if (m.stages && m.stages.length > 0) {
        const curStage = m.stages[this.missionStageIndex];
        if (curStage && this.kills >= curStage.targetKills && this.missionStageIndex < m.stages.length - 1) {
          this.missionStageIndex += 1;
          const nextStage = m.stages[this.missionStageIndex];
          if (curStage.checkpointReward) {
            this.hp = Math.min(this.maxHp, this.hp + 35);
            this.shield = this.maxShield;
            const lo = backend.getActiveLoadout();
            this.ammoMap.primary = backend.getWeaponStats(lo.primary).ammoCapacity;
            soundEngine.playVictoryStinger();
            this.dynamicEventBanner = `🚩 CHECKPOINT (${curStage.checkpointReward}) • STAGE ${this.missionStageIndex + 1}/${m.stages.length}: ${nextStage.label}`;
            this.dynamicEventUntil = performance.now() + 5500;
            this.killFeed = [this.dynamicEventBanner, ...this.killFeed].slice(0, 4);
          }
        }
      }
      const acc = this.shotsFired > 0 ? (this.shotsHit / this.shotsFired) * 100 : 100;
      const killsOk = m.bossId ? this.bossDefeated : this.kills >= m.targetKills;
      const reloadOk = !m.requiredReloads || this.reloadsCompleted >= m.requiredReloads;
      if (killsOk && reloadOk) {
        soundEngine.playVictoryStinger();
        setTimeout(() => this.finishMatch(!m.minAccuracy || acc >= m.minAccuracy ? 'win' : 'loss'), 700);
        return;
      }
      if (!m.bossId) {
        this.spawnEnemy(m.enemyTypes[Math.floor(Math.random() * m.enemyTypes.length)]);
      }
      return;
    }
    if (this.config.mode === 'training_ground') {
      this.spawnEnemy(e.type);
      return;
    }
    if (
      this.config.mode === 'solo' ||
      this.config.mode === 'drone_survival' ||
      this.config.mode === 'daily_challenge' ||
      this.config.mode === 'special_event' ||
      this.config.mode === 'cyber_war' ||
      this.config.mode === 'alien_invasion' ||
      this.config.mode === 'squad_missions'
    ) {
      if (this.entities.length === 0) this.spawnWave(this.wave + 1);
      return;
    }

    const limit = this.config.customRules?.scoreLimit || 15;
    const hitLimit =
      this.config.mode === 'ffa'
        ? this.kills >= limit
        : this.scoreAlpha >= limit || this.scoreOmega >= limit;

    if (hitLimit) {
      this.broadcastMatchEnd();
      setTimeout(() => this.finishMatch(this.resolveMultiplayerOutcome()), 600);
      return;
    }

    // Respawn defeated remote friend or optional bot cleanly
    setTimeout(() => {
      if (!this.running) return;
      if (!this.entities.some((x) => x.id === savedId)) {
        this.spawnEnemy('virtual_opponent', {
          id: savedId,
          name: savedName,
          team: savedTeam,
          isRemote: wasRemote,
        });
      }
    }, 2200);
  }

  private spawnExplosion3D(origin: THREE.Vector3, colorHex: number, count: number): void {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    const geo = new THREE.OctahedronGeometry(0.11);
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.copy(origin);
      this.scene.add(m);
      this.debris.push({
        mesh: m,
        vel: new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9),
        expiresAt: now + 480 + Math.random() * 220,
      });
    }
  }

  private applyPlayerDamage(rawDmg: number, attacker: string, isHeadshot = false): void {
    if (this.config.spectator || this.eliminatedSpectator || this.paused) return;
    const now = performance.now();
    if (now < this.spawnProtectionUntil) return;
    if (this.activeEmoteId) this.cancelGameplayEmote();
    if (now < this.decoyUntil && Math.random() < 0.72) return;
    let dmg = now < this.tempShieldUntil ? Math.round(rawDmg * 0.3) : rawDmg;
    this.lastDamagedAt = now;
    this.damageFlashUntil = now + 220;
    soundEngine.playDamage();
    soundEngine.playVoiceCallout('voice_taking_fire');
    this.haptic(rawDmg >= 30 ? 'heavy_damage' : 'bullet_hit');

    // Phase 8: Functional Helmet (headshots) & Armor Vest (body hits) damage reduction + real durability degradation
    if (isHeadshot && this.helmetDurability > 0) {
      const blocked = Math.max(1, Math.round(dmg * this.helmetReduction));
      this.helmetDurability = Math.max(0, this.helmetDurability - blocked);
      dmg = Math.max(1, dmg - blocked);
      if (this.helmetDurability === 0) {
        soundEngine.playEquipmentFoley('sfx_armor_break');
        this.killFeed = [`🪖 ${this.helmetName} shattered!`, ...this.killFeed].slice(0, 2);
      }
    } else if (!isHeadshot && this.vestDurability > 0) {
      const blocked = Math.max(1, Math.round(dmg * this.vestReduction));
      this.vestDurability = Math.max(0, this.vestDurability - blocked);
      dmg = Math.max(1, dmg - blocked);
      if (this.vestDurability === 0) {
        soundEngine.playEquipmentFoley('sfx_armor_break');
        this.killFeed = [`🦺 ${this.vestName} broken!`, ...this.killFeed].slice(0, 2);
      }
    }

    let rem = dmg;
    if (this.shield > 0) {
      const abs = Math.min(this.shield, rem);
      this.shield -= abs;
      rem -= abs;
    }
    this.hp = Math.max(0, this.hp - rem);
    if (this.hp > 0 && this.hp <= 28 && !this.lowHealthWarned) {
      this.lowHealthWarned = true;
      soundEngine.playVoiceCallout('voice_low_health', true);
      this.killFeed = ['⚠️ LOW HEALTH — Take cover or use Medkit!', ...this.killFeed].slice(0, 2);
    }

    // Persistent HP (NO automatic regen mid-round!) — TDM supports 3s respawn with anti-spawn-camp & 3s protection
    if (this.hp <= 0) {
      this.droneCameraActive = false;
      this.haptic('death');
      this.deaths += 1;
      if (this.myTeam === 'omega') this.scoreAlpha += 1;
      else this.scoreOmega += 1;

      const prof = backend.getProfile();
      if (prof) {
        const myRec = this.playerScores.get(prof.id);
        if (myRec) myRec.deaths = this.deaths;
      }

      const isTdmRespawnMode =
        this.config.mode === 'tdm' ||
        this.config.mode === '1v1' ||
        this.config.mode === '2v2' ||
        this.config.mode === '3v3' ||
        this.config.mode === '4v4';

      soundEngine.playVoiceCallout('voice_player_eliminated', true);
      if (
        this.config.mode === 'solo' ||
        this.config.mode === 'drone_survival' ||
        this.config.mode === 'boss_hunt' ||
        this.config.mode === 'mech_battles' ||
        this.config.mode === 'extraction' ||
        this.config.mode === 'mission'
      ) {
        this.killFeed = [`💀 ${attacker} eliminated you`, ...this.killFeed].slice(0, 4);
        this.finishMatch('loss');
      } else {
        this.eliminatedSpectator = true;
        this.isFiringHeld = false;
        this.adsActive = false;
        this.reloading = false;
        this.weaponPivot.visible = false;
        if (this.playerThirdPersonMesh) this.playerThirdPersonMesh.visible = false;
        this.spectateIndex = 0;
        const limit = this.config.customRules?.scoreLimit || (isTdmRespawnMode ? 25 : 15);
        const aliveOpponents = this.entities.filter((e) => e.hp > 0);
        if (
          (!isTdmRespawnMode && aliveOpponents.length === 0) ||
          (this.config.mode !== 'ffa' && (this.scoreAlpha >= limit || this.scoreOmega >= limit))
        ) {
          this.broadcastMatchEnd();
          this.finishMatch(this.resolveMultiplayerOutcome());
        } else if (isTdmRespawnMode) {
          this.respawnAtMs = now + 3000;
          this.killFeed = [`💀 ${attacker} eliminated you — Respawning in 3s`, ...this.killFeed].slice(0, 4);
        } else {
          this.killFeed = [`💀 ${attacker} eliminated you — Spectator Mode active`, ...this.killFeed].slice(0, 4);
        }
      }
    }
  }

  private handleNetEvent(ev: NetCombatEvent): void {
    const myId = backend.getProfile()?.id;
    if (!myId || ev.senderId === myId) return;

    // 1. Synchronized remote player 3D movement, position, health & score across up to 6 teams
    if (ev.type === 'state') {
      let ent = this.entities.find((x) => x.id === ev.senderId);
      const rawTeam = String(ev.payload.team || '');
      const remoteTeam: Entity3D['team'] =
        this.config.mode === 'ffa'
          ? 'enemy'
          : rawTeam === 'alpha' || rawTeam === 'omega' || rawTeam === 'delta' || rawTeam === 'bravo' || rawTeam === 'echo' || rawTeam === 'foxtrot'
          ? rawTeam
          : 'omega';
      if (!ent && this.config.room) {
        this.spawnEnemy('virtual_opponent', {
          id: ev.senderId,
          name: ev.senderName,
          team: remoteTeam,
          isRemote: true,
        });
        ent = this.entities.find((x) => x.id === ev.senderId);
      }
      if (ent) {
        const rx = Number(ev.payload.x);
        const ry = Number(ev.payload.y);
        const rz = Number(ev.payload.z);
        if (Number.isFinite(rx) && Number.isFinite(ry) && Number.isFinite(rz)) {
          if (!ent.targetPos) ent.targetPos = new THREE.Vector3();
          ent.targetPos.set(rx, ry, rz);
        }
        if (typeof ev.payload.yaw === 'number') ent.yaw = ev.payload.yaw;
        if (typeof ev.payload.hp === 'number') ent.hp = Math.max(0, ev.payload.hp);
        if (typeof ev.payload.shield === 'number') ent.shield = Math.max(0, ev.payload.shield);
      }
      const existingScore = this.playerScores.get(ev.senderId) || {
        id: ev.senderId,
        username: ev.senderName,
        kills: 0,
        deaths: 0,
        team: String(ev.payload.team || remoteTeam),
      };
      if (typeof ev.payload.kills === 'number') existingScore.kills = Math.max(existingScore.kills, ev.payload.kills);
      if (typeof ev.payload.deaths === 'number') existingScore.deaths = Math.max(existingScore.deaths, ev.payload.deaths);
      this.playerScores.set(ev.senderId, existingScore);
      return;
    }

    // 2. Synchronized remote player shots (actual trajectory + spatial remote gunshot audio!)
    if (ev.type === 'shot') {
      if (this.config.room && ev.payload.roomId && ev.payload.roomId !== this.config.room.id) return;
      const ent = this.entities.find((x) => x.id === ev.senderId);
      const rawOrg = Array.isArray(ev.payload.origin) ? (ev.payload.origin as number[]) : null;
      const rawDir = Array.isArray(ev.payload.dir) ? (ev.payload.dir as number[]) : null;
      const origin = rawOrg && rawOrg.length === 3
        ? new THREE.Vector3(rawOrg[0], rawOrg[1], rawOrg[2])
        : ent
        ? ent.mesh.position.clone().add(new THREE.Vector3(0, 1.35, 0))
        : new THREE.Vector3(0, 1.35, -8);
      const dir = rawDir && rawDir.length === 3
        ? new THREE.Vector3(rawDir[0], rawDir[1], rawDir[2]).normalize()
        : this.camera.position.clone().sub(origin).normalize();
      const bMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(String(ev.payload.color || '#ff2e63')) });
      const bGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6);
      bGeo.rotateX(Math.PI / 2);
      const bm = new THREE.Mesh(bGeo, bMat);
      bm.position.copy(origin);
      bm.lookAt(origin.clone().add(dir));
      this.scene.add(bm);
      this.bolts.push({ mesh: bm, vel: dir.multiplyScalar(42), expiresAt: performance.now() + 480 });
      const wId = String(ev.payload.weaponId || 'm4a1') as WeaponId;
      const wDef = getWeaponById(wId);
      const dist = this.camera.position.distanceTo(origin);
      soundEngine.playWeaponFire(wDef.soundType, this.computeSpatialPan(origin), dist, wDef.id);
      return;
    }

    // 3. Authoritative Synchronized Hit / Damage Validation (zero phantom hits, zero duplicate/stale damage, strict FF rules!)
    if (ev.type === 'hit') {
      const room = this.config.room;
      if (!room) return;
      // Reject mismatched room IDs
      if (ev.payload.roomId && ev.payload.roomId !== room.id) return;
      // Reject stale/delayed network hit packets (> 4.5s old or far in the future)
      if (!ev.ts || Math.abs(Date.now() - ev.ts) > 4500) return;
      // Reject unknown senders who are not active participants in this room
      const senderPart = room.participants.find((p) => p.user_id === ev.senderId);
      if (!senderPart) return;
      // Strict eventId deduplication so retransmitted or duplicate hit packets NEVER reduce health twice
      const eventId = String(ev.payload.eventId || '');
      if (eventId) {
        if (this.processedHitEventIds.has(eventId)) return;
        this.processedHitEventIds.add(eventId);
        this.processedHitOrder.push(eventId);
        if (this.processedHitOrder.length > 256) {
          const oldest = this.processedHitOrder.shift();
          if (oldest) this.processedHitEventIds.delete(oldest);
        }
      }
      // Enforce friendly fire rules strictly
      const ffAllowed = Boolean(this.config.customRules?.friendlyFire);
      if (!ffAllowed && this.config.mode !== 'ffa' && senderPart.team === this.myTeam && ev.payload.targetId === myId) {
        return;
      }
      // Validate damage cap & range sanity against actual weapon definition
      const rawDamage = Number(ev.payload.damage || 0);
      if (!Number.isFinite(rawDamage) || rawDamage <= 0) return;
      const wDef = getWeaponById((String(ev.payload.weaponId || 'm4a1') as WeaponId));
      const maxAllowedDmg = Math.ceil(wDef.damage * 2.6) + 20;
      const validatedDmg = Math.min(rawDamage, maxAllowedDmg);

      if (ev.payload.targetId === myId) {
        if (Array.isArray(ev.payload.shooterPos) && ev.payload.shooterPos.length === 3) {
          const sp = ev.payload.shooterPos as number[];
          const shotDist = Math.hypot(sp[0] - this.camera.position.x, sp[2] - this.camera.position.z);
          if (shotDist > Math.max(80, (wDef.rangeMeters || 65) + 25)) return;
        }
        this.applyPlayerDamage(validatedDmg, ev.senderName, Boolean(ev.payload.isHeadshot));
        return;
      }

      const ent = this.entities.find((x) => x.id === ev.payload.targetId);
      if (ent) {
        ent.hp = Math.max(0, Number(ev.payload.hpAfter ?? Math.max(0, ent.hp - validatedDmg)));
        ent.shield = Math.max(0, Number(ev.payload.shieldAfter ?? ent.shield));
        if (ent.hp <= 0) this.handleEliminated(ent, false);
      }
      return;
    }

    // 4. Synchronized kills & FFA/Team scoreboard
    if (ev.type === 'kill') {
      const killerScore = this.playerScores.get(ev.senderId) || {
        id: ev.senderId,
        username: ev.senderName,
        kills: 0,
        deaths: 0,
        team: String(ev.payload.killerTeam || 'ffa'),
      };
      killerScore.kills = Math.max(killerScore.kills + 1, Number(ev.payload.killerKills || killerScore.kills + 1));
      this.playerScores.set(ev.senderId, killerScore);

      const victimId = String(ev.payload.victimId || '');
      const victimScore = this.playerScores.get(victimId);
      if (victimScore) victimScore.deaths += 1;

      if (typeof ev.payload.scoreAlpha === 'number') this.scoreAlpha = Math.max(this.scoreAlpha, ev.payload.scoreAlpha);
      if (typeof ev.payload.scoreOmega === 'number') this.scoreOmega = Math.max(this.scoreOmega, ev.payload.scoreOmega);
      this.killFeed = [`⚡ ${ev.senderName} eliminated ${String(ev.payload.victimName || 'Target')}`, ...this.killFeed].slice(0, 4);
      return;
    }

    // 5. v8.0.0 Synchronized Shootable MP Coin Target Spawn & Atomic Claim
    if (ev.type === 'coin_pickup_spawn') {
      const coinId = String(ev.payload.coinId || '');
      const posArr = Array.isArray(ev.payload.pos) ? (ev.payload.pos as number[]) : [0, 2.2, -6];
      const coinsVal = (Number(ev.payload.coins) === 100 ? 100 : Number(ev.payload.coins) === 55 ? 55 : 10) as 10 | 55 | 100;
      const diaVal = (Number(ev.payload.diamonds) === 2 ? 2 : 0) as 0 | 2;
      if (coinId) {
        this.spawnMpCoinTarget(coinId, new THREE.Vector3(posArr[0] || 0, posArr[1] || 2.2, posArr[2] || -6), coinsVal, diaVal, performance.now() + 18000);
      }
      return;
    }
    if (ev.type === 'coin_pickup_claim') {
      const coinId = String(ev.payload.coinId || '');
      if (coinId) {
        this.claimMpCoinPickup(coinId, ev.senderId, ev.senderName, false);
      }
      return;
    }

    // 6. v8.0.0 Synchronized Squad Emotes & Co-op Revive
    if (ev.type === 'emote') {
      const emId = String(ev.payload.emoteId || 'salute') as EmoteId;
      const emDef = EMOTES.find((e) => e.id === emId);
      this.killFeed = [`${emDef?.icon || '🫡'} ${ev.senderName} performed ${emDef?.name || emId}`, ...this.killFeed].slice(0, 4);
      return;
    }
    if (ev.type === 'revive') {
      if (ev.payload.targetId === myId && this.eliminatedSpectator) {
        this.eliminatedSpectator = false;
        this.hp = Math.max(50, Number(ev.payload.hp || 65));
        this.weaponPivot.visible = this.cameraMode === 'fp';
        this.killFeed = [`🩹 ${ev.senderName} revived you!`, ...this.killFeed].slice(0, 4);
      }
      return;
    }

    // 7. Synchronized match end & consistent Victory/Defeat
    if (ev.type === 'match_end') {
      if (typeof ev.payload.scoreAlpha === 'number') this.scoreAlpha = Math.max(this.scoreAlpha, ev.payload.scoreAlpha);
      if (typeof ev.payload.scoreOmega === 'number') this.scoreOmega = Math.max(this.scoreOmega, ev.payload.scoreOmega);
      if (Array.isArray(ev.payload.scores)) {
        for (const s of ev.payload.scores as Array<{ id: string; username: string; kills: number; deaths: number; team: string }>) {
          if (s.id && s.id !== myId) this.playerScores.set(s.id, s);
        }
      }
      this.finishMatch(this.resolveMultiplayerOutcome());
    }
  }

  // -------------------- RENDER LOOP --------------------

  private loop = (now: number): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.loop);

    let minDelta = 0;
    if (this.settings.batterySaver || this.settings.fpsLimit === 30) minDelta = 31;
    else if (this.settings.fpsLimit === 60) minDelta = 15;
    else if (this.settings.fpsLimit === 90) minDelta = 9.5;
    else if (this.settings.fpsLimit === 120) minDelta = 7;
    const dtMs = now - this.lastFrameMs;
    if (minDelta > 0 && dtMs < minDelta) return;

    this.lastFrameMs = now;
    if (this.paused) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const dt = Math.min(0.05, dtMs / 1000);
    this.fpsCounter = Math.round(this.fpsCounter * 0.85 + (1000 / Math.max(1, dtMs)) * 0.15);
    if (this.settings.dynamicResolution && !this.thermalDownscaled && now - this.startTimeMs > 4000) {
      if (this.fpsCounter < 22) {
        this.thermalLowFpsSec += dt;
        if (this.thermalLowFpsSec >= 3.0) {
          this.thermalDownscaled = true;
          const nextPr = Math.max(0.65, Math.min(1.0, (window.devicePixelRatio || 1) * 0.65));
          this.renderer.setPixelRatio(nextPr);
          this.killFeed = ['🌡️ THERMAL SAFEGUARD: Dynamic resolution scaled for smooth FPS', ...this.killFeed].slice(0, 4);
        }
      } else {
        this.thermalLowFpsSec = Math.max(0, this.thermalLowFpsSec - dt * 0.5);
      }
    }

    this.update(dt, now);
    this.renderer.render(this.scene, this.camera);

    if (now - this.lastHudPushMs > 90) {
      this.lastHudPushMs = now;
      this.pushHud(now);
    }
  };

  private triggerRandomCombatEvent(now: number): void {
    // NEVER spawn unwanted AI drones in Multiplayer rooms OR Solo Open World!
    const allowDroneDrop = !this.config.room && this.config.mode !== 'open_world';
    const roll = Math.floor(Math.random() * (allowDroneDrop ? 3 : 2));
    if (roll === 0) {
      this.overchargeEventUntil = now + 12000;
      this.dynamicEventBanner = '⚡ DYNAMIC EVENT: OVERCHARGE SURGE (+35% Weapon Damage)';
    } else if (roll === 1) {
      this.empHazardUntil = now + 10000;
      this.dynamicEventBanner = '🌪️ HAZARD ALERT: ION STORM (Shield Recharge Halved)';
    } else {
      this.dynamicEventBanner = '🛸 DYNAMIC EVENT: TACTICAL SCOUT DROP INCOMING!';
      this.spawnEnemy('scout_drone');
    }
    this.dynamicEventUntil = now + 8000;
    this.nextDynamicEventAt = now + 28000;
    this.killFeed = [this.dynamicEventBanner, ...this.killFeed].slice(0, 4);
  }

  private update(dt: number, now: number): void {
    const elapsed = (now - this.startTimeMs - this.pausedAccumMs) / 1000;
    if (elapsed >= this.timeLimitSec) {
      if (this.config.room) {
        this.broadcastMatchEnd();
        this.finishMatch(this.resolveMultiplayerOutcome());
      } else {
        this.finishMatch(this.scoreAlpha > this.scoreOmega ? 'win' : this.scoreAlpha === this.scoreOmega ? 'draw' : 'loss');
      }
      return;
    }

    if (this.config.mode !== 'training_ground' && !this.config.room && now >= this.nextDynamicEventAt) {
      this.triggerRandomCombatEvent(now);
    }

    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y += (this.targetYaw - this.camera.rotation.y) * Math.min(1, dt * 14);
    this.camera.rotation.x += (this.targetPitch - this.camera.rotation.x) * Math.min(1, dt * 14);

    // FPS Movement, Crouch, Sprint & AABB Collision (Active in Non-AR Tactical Arena)
    let moveX = this.moveInput.x;
    let moveY = this.moveInput.y;
    if (this.keysPressed.has('KeyA') || this.keysPressed.has('ArrowLeft')) moveX -= 1;
    if (this.keysPressed.has('KeyD') || this.keysPressed.has('ArrowRight')) moveX += 1;
    if (this.keysPressed.has('KeyW') || this.keysPressed.has('ArrowUp')) moveY += 1;
    if (this.keysPressed.has('KeyS') || this.keysPressed.has('ArrowDown')) moveY -= 1;
    const moveMag = Math.hypot(moveX, moveY);
    if (moveMag > 1) {
      moveX /= moveMag;
      moveY /= moveMag;
    }
    const isMoving = moveMag > 0.08;
    const activeSprint = this.sprinting && isMoving && moveY > 0.15 && !this.crouching && !this.adsActive && !this.reloading;

    if (!this.droneCameraActive) {
      // Slowly recharge drone battery & rearm missiles when docked
      if (this.droneBattery < 100) {
        this.droneBattery = Math.min(100, this.droneBattery + dt * 8.5);
        if (this.droneBattery >= 98) this.droneMissiles = 4;
      }
    }

    if (this.droneCameraActive) {
      const yaw = this.camera.rotation.y;
      const fwdX = -Math.sin(yaw);
      const fwdZ = -Math.cos(yaw);
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);
      const speed = 13.5;
      const maxRadius = this.openWorld ? this.openWorld.worldRadius - 4 : (this.tacticalArena?.mapBounds || 15) - 1.2;
      const maxAlt = this.config.mapId === 'tactical_residence' || this.config.mapId === 'indoor_cqb' ? 3.7 : 34.0;
      const climb =
        this.droneAltitudeInput !== 0
          ? this.droneAltitudeInput * 6.5
          : this.keysPressed.has('Space') || !this.isGrounded
          ? 6.0
          : this.crouching || this.keysPressed.has('ShiftLeft')
          ? -6.0
          : 0;

      this.reconDronePos.x = THREE.MathUtils.clamp(this.reconDronePos.x + (fwdX * moveY + rightX * moveX) * speed * dt, -maxRadius, maxRadius);
      this.reconDronePos.z = THREE.MathUtils.clamp(this.reconDronePos.z + (fwdZ * moveY + rightZ * moveX) * speed * dt, -maxRadius, maxRadius);
      const groundH = this.openWorld ? this.openWorld.getTerrainHeight(this.reconDronePos.x, this.reconDronePos.z) : 0;
      this.reconDronePos.y = THREE.MathUtils.clamp(this.reconDronePos.y + climb * dt, groundH + 2.0, groundH + maxAlt);

      this.droneBattery = Math.max(0, this.droneBattery - dt * 1.6);
      if (this.droneBattery <= 1) {
        this.recallDrone();
      }

      const hoverBob = Math.sin(now * 0.005) * 0.06;
      this.camera.position.set(this.reconDronePos.x, this.reconDronePos.y + hoverBob, this.reconDronePos.z);
      this.companionMesh.visible = true;
      this.companionMesh.position.set(
        this.reconDronePos.x - fwdX * 0.55,
        this.reconDronePos.y + hoverBob + 0.14,
        this.reconDronePos.z - fwdZ * 0.55
      );
      this.companionMesh.rotation.y = yaw;
      this.weaponPivot.visible = false;
      const targetDroneFov = this.droneCameraZoom2x ? 34 : 62;
      if (Math.abs(this.camera.fov - targetDroneFov) > 0.25) {
        this.camera.fov += (targetDroneFov - this.camera.fov) * Math.min(1, dt * 10);
        this.camera.updateProjectionMatrix();
      }
      // Auto-tag enemies observed through the drone recon camera (+25% tactical damage bonus)
      this.scannerUntil = Math.max(this.scannerUntil, now + 2200);
    } else if (this.openWorld) {
      const ow = this.openWorld;
      // Animate swinging doors smoothly
      for (const door of ow.doors) {
        const target = door.isOpen ? door.openAngle : 0;
        door.currentAngle += (target - door.currentAngle) * Math.min(1, dt * 8);
        door.pivot.rotation.y = door.currentAngle;
      }

      // Spin collectible cache beacons + Auto-Pickup when within 2.5m
      for (const c of ow.caches) {
        if (c.collected) continue;
        c.mesh.rotation.y += dt * 1.8;
        const dist = Math.hypot(c.position.x - this.playerPos.x, c.position.z - this.playerPos.z);
        if (dist < 2.6 && this.settings.autoPickup !== false) {
          c.collected = true;
          c.mesh.visible = false;
          if (c.kind === 'medkit') {
            this.hp = Math.min(this.maxHp, this.hp + 40);
            this.shield = Math.min(this.maxShield, this.shield + 30);
            this.killFeed = ['Auto-Pickup: +40 HP & +30 Armor', ...this.killFeed].slice(0, 4);
          } else if (c.kind === 'ammo') {
            const lo = backend.getActiveLoadout();
            this.ammoMap.primary = backend.getWeaponStats(lo.primary).ammoCapacity;
            this.ammoMap.secondary = backend.getWeaponStats(lo.secondary).ammoCapacity;
            this.killFeed = ['Auto-Pickup: Full Tactical Ammo Resupply', ...this.killFeed].slice(0, 4);
          } else {
            this.scoreAlpha += 2;
            this.killFeed = ['Auto-Pickup: Tactical Supply Intel Cache', ...this.killFeed].slice(0, 4);
          }
        }
      }

      // Discover Hidden Open World Locations (+Strike Coins & Elite Diamonds!)
      for (const hl of ow.hiddenLocations) {
        if (hl.discovered) continue;
        const d = Math.hypot(hl.position.x - this.playerPos.x, hl.position.z - this.playerPos.z);
        if (d < hl.radius) {
          hl.discovered = true;
          soundEngine.playVictoryStinger();
          const curProf = backend.getProfile();
          if (curProf) {
            void backend.updateProfile({
              coins: curProf.coins + hl.rewardCoins,
              diamonds: (curProf.diamonds || 0) + hl.rewardDiamonds,
            });
          }
          this.dynamicEventBanner = `🗺️ HIDDEN LOCATION DISCOVERED: ${hl.name.toUpperCase()} (+${hl.rewardCoins} SC, +${hl.rewardDiamonds} 💎)`;
          this.dynamicEventUntil = now + 6000;
          this.killFeed = [this.dynamicEventBanner, ...this.killFeed].slice(0, 4);
        }
      }

      // Animate rain drops around player when Rain weather is active
      if (ow.rainPoints.visible) {
        ow.rainPoints.position.set(this.playerPos.x, 0, this.playerPos.z);
        const posAttr = ow.rainPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < posAttr.count; i++) {
          let ry = posAttr.getY(i) - dt * 22;
          if (ry < 0) ry = 26;
          posAttr.setY(i, ry);
        }
        posAttr.needsUpdate = true;
      }

      if (this.activeVehicle) {
        const v = this.activeVehicle;
        // Steering & throttle physics
        if (Math.abs(moveY) > 0.05) {
          v.speed = THREE.MathUtils.clamp(v.speed + moveY * v.accel * dt, -v.maxSpeed * 0.45, v.maxSpeed);
        } else {
          v.speed *= Math.max(0, 1 - dt * 2.8);
        }
        if (Math.abs(moveX) > 0.06 && (Math.abs(v.speed) > 0.4 || v.isAircraft)) {
          const dirSign = v.speed >= -0.1 ? 1 : -1;
          v.yaw -= moveX * v.turnRate * dt * dirSign;
        }
        if (v.steeringWheel) {
          v.steeringWheel.rotation.z += (-moveX * 0.9 - v.steeringWheel.rotation.z) * Math.min(1, dt * 10);
        }
        if (v.damageSmoke) {
          v.damageSmoke.visible = v.hp < v.maxHp * 0.55;
          if (v.damageSmoke.visible) v.damageSmoke.rotation.y += dt * 1.4;
        }
        soundEngine.setVehicleEngine(this.getVehicleSoundKind(v), Math.abs(v.speed) / Math.max(1, v.maxSpeed));

        const fwdX = -Math.sin(v.yaw);
        const fwdZ = -Math.cos(v.yaw);
        const nx = v.position.x + fwdX * v.speed * dt;
        const nz = v.position.z + fwdZ * v.speed * dt;

        if (v.isAircraft) {
          // Helicopter altitude control: Jump/Space climbs, Crouch descends
          const climb = !this.isGrounded || this.keysPressed.has('Space') ? 9 : this.crouching ? -8 : 0;
          v.position.y = THREE.MathUtils.clamp(v.position.y + climb * dt, 0, 38);
          v.position.x = THREE.MathUtils.clamp(nx, -ow.worldRadius, ow.worldRadius);
          v.position.z = THREE.MathUtils.clamp(nz, -ow.worldRadius, ow.worldRadius);
          v.rotors.forEach((r, idx) => {
            r.rotation.y += dt * (idx === 0 ? 28 : 40);
          });
        } else if (v.isWatercraft && !v.isAmphibious) {
          // Patrol Boat moves smoothly inside Waterfront Harbor & Lake Basin
          v.position.x = THREE.MathUtils.clamp(nx, ow.waterBounds.minX + 2.5, ow.waterBounds.maxX - 2.5);
          v.position.z = THREE.MathUtils.clamp(nz, ow.waterBounds.minZ + 2.5, ow.waterBounds.maxZ - 2.5);
          v.position.y = ow.waterBounds.surfaceY + Math.sin(now * 0.004) * 0.08;
        } else if (v.isAmphibious) {
          // Amphibious Hovercraft glides seamlessly over both terrain & lake water!
          const resolved = resolveArenaCollision(nx, nz, 1.4, ow.colliders, ow.worldRadius);
          v.position.x = resolved.x;
          v.position.z = resolved.z;
          const onWater = ow.isInWater(v.position.x, v.position.z);
          v.position.y = (onWater ? ow.waterBounds.surfaceY + 0.14 : 0.12) + Math.sin(now * 0.006) * 0.05;
        } else {
          const resolved = resolveArenaCollision(nx, nz, 1.35, ow.colliders, ow.worldRadius);
          v.position.x = resolved.x;
          v.position.z = resolved.z;
          v.position.y = ow.getTerrainHeight(v.position.x, v.position.z);
          v.wheels.forEach((w) => {
            w.rotation.x -= v.speed * dt * 1.4;
          });
        }
        v.group.position.copy(v.position);
        v.group.rotation.y = v.yaw;
        this.playerPos.set(v.position.x, v.position.y + v.seatHeight, v.position.z);
        this.swimming = false;

        if (this.cameraMode === 'fp') {
          // Authentic First-Person Vehicle Cockpit Interior View over Steering Wheel & Dashboard
          const cockpitX = v.position.x - Math.sin(v.yaw) * v.cockpitOffsetZ;
          const cockpitZ = v.position.z - Math.cos(v.yaw) * v.cockpitOffsetZ;
          this.camera.position.set(cockpitX, v.position.y + v.seatHeight, cockpitZ);
          this.camera.lookAt(
            cockpitX - Math.sin(v.yaw) * 18,
            v.position.y + v.seatHeight - 0.15,
            cockpitZ - Math.cos(v.yaw) * 18
          );
        } else {
          // Smooth Third-Person Vehicle Chase Camera
          const camBack = v.isAircraft ? 9.5 : 6.4;
          const camUp = v.isAircraft ? 3.8 : 2.3;
          this.camera.position.set(
            v.position.x + Math.sin(v.yaw) * camBack,
            v.position.y + camUp,
            v.position.z + Math.cos(v.yaw) * camBack
          );
          this.camera.lookAt(v.position.x, v.position.y + 1.4, v.position.z);
        }
      } else {
        // On-foot / Swimming exploration across 520m Open World terrain
        if (isMoving && this.activeEmoteId) this.cancelGameplayEmote();
        const inWater = ow.isInWater(this.playerPos.x, this.playerPos.z);
        this.swimming = inWater;
        if (isMoving) {
          const speed = inWater ? 3.4 : activeSprint ? 7.6 : this.crouching ? 2.6 : this.adsActive ? 2.9 : 4.8;
          const yaw = this.camera.rotation.y;
          const fwdX = -Math.sin(yaw);
          const fwdZ = -Math.cos(yaw);
          const rightX = Math.cos(yaw);
          const rightZ = -Math.sin(yaw);
          const nx = this.playerPos.x + (fwdX * moveY + rightX * moveX) * speed * dt;
          const nz = this.playerPos.z + (fwdZ * moveY + rightZ * moveX) * speed * dt;
          const resolved = resolveArenaCollision(nx, nz, 0.52, ow.colliders, ow.worldRadius);
          this.playerPos.x = resolved.x;
          this.playerPos.z = resolved.z;
          if (this.isGrounded) {
            this.bobPhase += dt * (activeSprint ? 13 : inWater ? 6.5 : 9.2);
            if (!inWater && now >= this.nextFootstepMs) {
              this.nextFootstepMs = now + (activeSprint ? 320 : this.crouching ? 620 : 460);
              soundEngine.playFootstep(activeSprint);
            }
          }
        }
        if (!this.isGrounded) {
          this.jumpVelY -= 18 * dt;
          this.jumpOffsetY += this.jumpVelY * dt;
          if (this.jumpOffsetY <= 0) {
            this.jumpOffsetY = 0;
            this.jumpVelY = 0;
            this.isGrounded = true;
            soundEngine.playLanding();
          }
        }
        const groundY = ow.getTerrainHeight(this.playerPos.x, this.playerPos.z);
        const targetEyeY = inWater ? ow.waterBounds.surfaceY + 1.05 : groundY + (this.crouching ? 1.08 : 1.68);
        this.playerPos.y += (targetEyeY - this.playerPos.y) * Math.min(1, dt * 12);
        const headBob = isMoving && this.isGrounded ? Math.sin(this.bobPhase) * (activeSprint ? 0.055 : 0.028) : 0;
        this.applyFpOrTpCamera(headBob, isMoving, activeSprint, dt, now);
      }
    } else if (this.tacticalArena) {
      if (isMoving) {
        const speed = activeSprint ? 6.8 : this.crouching ? 2.5 : this.adsActive ? 2.8 : 4.4;
        const yaw = this.camera.rotation.y;
        const fwdX = -Math.sin(yaw);
        const fwdZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);
        const nx = this.playerPos.x + (fwdX * moveY + rightX * moveX) * speed * dt;
        const nz = this.playerPos.z + (fwdZ * moveY + rightZ * moveX) * speed * dt;
        const resolved = resolveArenaCollision(nx, nz, 0.52, this.tacticalArena.colliders, this.tacticalArena.mapBounds);
        this.playerPos.x = resolved.x;
        this.playerPos.z = resolved.z;

        if (this.isGrounded) {
          this.bobPhase += dt * (activeSprint ? 13 : this.crouching ? 6.5 : 9.2);
          if (now >= this.nextFootstepMs) {
            this.nextFootstepMs = now + (activeSprint ? 330 : this.crouching ? 620 : 480);
            soundEngine.playFootstep(activeSprint);
          }
        }
      }

      // Jump gravity & grounded landing SFX
      if (!this.isGrounded) {
        this.jumpVelY -= 18 * dt;
        this.jumpOffsetY += this.jumpVelY * dt;
        if (this.jumpOffsetY <= 0) {
          this.jumpOffsetY = 0;
          this.jumpVelY = 0;
          this.isGrounded = true;
          soundEngine.playLanding();
        }
      }

      // Dynamic indoor vs. outdoor acoustics
      const indoorNow = isPointInsideZones(this.playerPos.x, this.playerPos.z, this.tacticalArena.indoorZones);
      if (indoorNow !== this.isIndoor) {
        this.isIndoor = indoorNow;
        soundEngine.setIndoorAcoustics(indoorNow);
      }

      const targetEyeY = this.crouching ? 1.08 : 1.68;
      this.playerPos.y += (targetEyeY - this.playerPos.y) * Math.min(1, dt * 10);
      const headBob = isMoving && this.isGrounded ? Math.sin(this.bobPhase) * (activeSprint ? 0.055 : 0.028) : 0;
      this.applyFpOrTpCamera(headBob, isMoving, activeSprint, dt, now);

      // Drift atmospheric dust/weather particles smoothly
      this.tacticalArena.weatherParticles.rotation.y += dt * 0.015;
    } else if (this.cameraActive) {
      // Live AR mode with real ARCore 6DoF room movement offset
      this.camera.position.lerp(this.arPoseOffset, Math.min(1, dt * 12));
    }

    // Cinematic 2.2s Tactical Intro Camera Fly-In for Missions & Open World
    if (now < this.introCinematicUntil && !this.activeVehicle && (this.openWorld || this.tacticalArena)) {
      const t = Math.min(1, (now - this.introCinematicStartMs) / 2200);
      const ease = 1 - Math.pow(1 - t, 3);
      const orbitR = (1 - ease) * 14;
      const orbitAng = (1 - ease) * 1.15;
      const liftY = (1 - ease) * 7.5;
      this.camera.position.set(
        this.playerPos.x + Math.sin(orbitAng) * orbitR,
        this.playerPos.y + liftY,
        this.playerPos.z + Math.cos(orbitAng) * orbitR
      );
      this.camera.lookAt(this.playerPos.x, this.playerPos.y - 0.1, this.playerPos.z - 8);
    }

    // Smooth ADS zoom driven by actual equipped Gunsmith optic zoomFov (Red Dot 50° down to 8x Sniper 14°)
    this.adsBlend += ((this.adsActive && !this.reloading && !this.eliminatedSpectator ? 1 : 0) - this.adsBlend) * Math.min(1, dt * 12);
    const activeWeaponStats = backend.getWeaponStats(this.getActiveWeaponId());
    const targetAdsFov = activeWeaponStats.adsZoomFov || 46;
    const desiredFov = THREE.MathUtils.lerp(this.baseFov + (activeSprint ? 5 : 0), targetAdsFov, this.adsBlend);
    if (Math.abs(this.camera.fov - desiredFov) > 0.05) {
      this.camera.fov += (desiredFov - this.camera.fov) * Math.min(1, dt * 12);
      this.camera.updateProjectionMatrix();
    }

    // Tick active 3D throwable hazard zones (Incendiary fire DoT, Volumetric smoke, Sensor Beacon pings)
    for (let zi = this.activeHazardZones.length - 1; zi >= 0; zi--) {
      const z = this.activeHazardZones[zi];
      if (now >= z.expiresAt) {
        this.scene.remove(z.mesh);
        this.activeHazardZones.splice(zi, 1);
        continue;
      }
      if (z.kind === 'fire') {
        z.mesh.rotation.y += dt * 2.6;
        if (now >= z.nextTickAt) {
          z.nextTickAt = now + 550;
          for (const e of [...this.entities]) {
            if (this.isFriendly(e)) continue;
            const d = Math.hypot(e.mesh.position.x - z.pos.x, e.mesh.position.z - z.pos.z);
            if (d <= z.radius + 1.4) {
              this.damageEntity(e, 18, false, now);
            }
          }
        }
      } else if (z.kind === 'smoke') {
        z.mesh.rotation.y += dt * 0.45;
      } else if (z.kind === 'sensor') {
        const pulse = 1 + ((now % 1200) / 1200) * 3.2;
        z.mesh.scale.setScalar(pulse);
      }
    }

    // Phase 11: Spectator follow camera when eliminated
    if (this.eliminatedSpectator || this.config.spectator) {
      const aliveList = this.entities.filter((e) => e.hp > 0);
      if (aliveList.length > 0) {
        const target = aliveList[this.spectateIndex % aliveList.length];
        const tp = target.mesh.position;
        this.camera.position.lerp(new THREE.Vector3(tp.x + 2.8, tp.y + 3.2, tp.z + 4.4), Math.min(1, dt * 6));
        this.camera.lookAt(tp.x, tp.y + 1.1, tp.z);
      }
    }

    if (this.isFiringHeld && !this.eliminatedSpectator) this.tryFire(now);
    this.updatePickups3D(now, dt);

    // 3-Stage Realistic Reload Animation (Tilt -> Drop Mag -> Insert Mag -> Rack Bolt)
    if (this.reloading) {
      const prog = Math.min(1, (now - this.reloadStartMs) / Math.max(1, this.reloadDurationMs));
      const tilt = Math.sin(prog * Math.PI);
      this.weaponPivot.rotation.x = -tilt * 0.42;
      this.weaponPivot.rotation.z = tilt * 0.28;
      this.weaponPivot.position.set(0, -tilt * 0.06, 0);

      if (this.weaponMagGroup) {
        if (prog < 0.38) {
          this.weaponMagGroup.position.y = this.weaponMagRestY - (prog / 0.38) * 0.38;
        } else if (prog < 0.72) {
          if (this.reloadAudioStage < 1) {
            this.reloadAudioStage = 1;
            soundEngine.playMagIn();
          }
          const up = (prog - 0.38) / 0.34;
          this.weaponMagGroup.position.y = this.weaponMagRestY - (1 - up) * 0.38;
        } else {
          this.weaponMagGroup.position.y = this.weaponMagRestY;
        }
      }
      if (this.weaponBoltGroup && prog >= 0.72) {
        if (this.reloadAudioStage < 2) {
          this.reloadAudioStage = 2;
          soundEngine.playBoltRack();
        }
        const bp = (prog - 0.72) / 0.28;
        this.weaponBoltGroup.position.z = this.weaponBoltRestZ + Math.sin(bp * Math.PI) * 0.14;
      }

      if (prog >= 1) {
        const cap = backend.getWeaponStats(this.getActiveWeaponId()).ammoCapacity;
        const needed = Math.max(0, cap - this.ammoMap[this.activeSlot]);
        const available = this.reserveAmmoMap[this.activeSlot] || 0;
        const pulled = Math.min(needed, available);
        this.ammoMap[this.activeSlot] += pulled;
        this.reserveAmmoMap[this.activeSlot] = Math.max(0, available - pulled);
        this.reloading = false;
        this.reloadsCompleted += 1;
        this.weaponPivot.rotation.set(0, 0, 0);
        this.weaponPivot.position.set(0, 0, 0);
        if (this.weaponMagGroup) this.weaponMagGroup.position.y = this.weaponMagRestY;
        if (this.weaponBoltGroup) this.weaponBoltGroup.position.z = this.weaponBoltRestZ;
      }
    } else {
      this.recoil = Math.max(0, this.recoil - dt * 7.5);
      this.muzzleLight.intensity = Math.max(0, this.muzzleLight.intensity - dt * 48);
      if (this.weaponBoltGroup) {
        this.weaponBoltGroup.position.z = this.weaponBoltRestZ + this.recoil * 0.11;
      }
      if (this.weaponMagGroup) {
        this.weaponMagGroup.position.y = this.weaponMagRestY;
      }

      // Smooth ADS weapon alignment vs hip-fire + weapon-switch dip + grenade throw swing + walk/sprint sway
      const leftSign = this.settings.leftHanded ? -1 : 1;
      if (this.weaponModelGroup) {
        const adsX = 0;
        const adsY = -0.175;
        const adsZ = -0.44;
        this.weaponModelGroup.position.set(
          THREE.MathUtils.lerp(this.weaponBasePos.x, adsX, this.adsBlend),
          THREE.MathUtils.lerp(this.weaponBasePos.y, adsY, this.adsBlend),
          THREE.MathUtils.lerp(this.weaponBasePos.z, adsZ, this.adsBlend)
        );
        this.weaponModelGroup.rotation.y = THREE.MathUtils.lerp(leftSign * 0.06, 0, this.adsBlend);
      }

      const switchDip = now < this.switchAnimUntil ? Math.sin(((this.switchAnimUntil - now) / 340) * Math.PI) : 0;
      const throwSwing = now < this.throwAnimUntil ? Math.sin(((this.throwAnimUntil - now) / 420) * Math.PI) : 0;
      const flinchKick = now < this.damageFlashUntil ? 0.07 : 0;
      const swayScale = (1 - this.adsBlend * 0.8) * (isMoving ? (activeSprint ? 1.8 : 1.0) : 0.25);
      const swayX = Math.cos(this.bobPhase * 0.5) * 0.016 * swayScale;
      const swayY = Math.abs(Math.sin(this.bobPhase)) * -0.014 * swayScale - switchDip * 0.18;
      // Smoothly decay dynamic turn-aim weapon lag so weapon visibly pivots in every direction as player looks around
      this.aimLagYaw += (0 - this.aimLagYaw) * Math.min(1, dt * 11);
      this.aimLagPitch += (0 - this.aimLagPitch) * Math.min(1, dt * 11);
      const aimLagScale = this.adsActive ? 0.32 : 1.0;

      this.weaponPivot.position.set(
        swayX + throwSwing * 0.08 * leftSign - this.aimLagYaw * 0.14 * aimLagScale,
        swayY + throwSwing * 0.05 + this.aimLagPitch * 0.08 * aimLagScale,
        this.recoil * (this.adsActive ? 0.045 : 0.085) - throwSwing * 0.12
      );
      this.weaponPivot.rotation.set(
        this.recoil * (this.adsActive ? 0.055 : 0.11) +
          Math.sin(now * 0.0028) * 0.006 * (1 - this.adsBlend * 0.7) -
          (activeSprint ? 0.14 : 0) -
          switchDip * 0.45 +
          throwSwing * 0.35 +
          flinchKick +
          this.aimLagPitch * 0.75 * aimLagScale,
        (activeSprint ? -leftSign * 0.22 : 0) + this.aimLagYaw * 0.85 * aimLagScale,
        (activeSprint ? leftSign * 0.18 : 0) + flinchKick * leftSign - this.aimLagYaw * 0.35 * aimLagScale
      );
    }

    if (this.decoyMesh && now > this.decoyUntil) {
      this.scene.remove(this.decoyMesh);
      this.decoyMesh = null;
    }

    const prof = backend.getProfile();
    const comp = COMPANIONS.find((c) => c.id === (prof?.active_companion || 'scout_orb')) || COMPANIONS[0];
    if (now - this.lastDamagedAt > 3500 && this.shield < this.maxShield) {
      const stormFactor = now < this.empHazardUntil ? 0.5 : 1;
      this.shield = Math.min(this.maxShield, this.shield + (7 + comp.shieldRegenBonus * 2) * stormFactor * dt);
    }

    // v8.1.3 CRITICAL FIX: NEVER display or auto-fire autonomous companion drone in Multiplayer rooms or Solo Open World!
    // Prevents phantom damage in PvP multiplayer and prevents unwanted autonomous drones from floating in front of players.
    const isPvpOrOpenWorld = Boolean(this.config.room) || this.config.mode === 'open_world';
    if (isPvpOrOpenWorld) {
      if (!this.droneCameraActive) {
        this.companionMesh.visible = false;
      } else {
        this.companionRotors.forEach((r, idx) => {
          r.rotation.y += dt * 36 * (idx % 2 === 0 ? 1 : -1);
        });
      }
    } else {
      this.companionMesh.visible = true;
      this.companionMesh.position.set(
        this.camera.position.x + Math.cos(now * 0.002) * 2.2 - 1.4,
        this.camera.position.y + 0.65 + Math.sin(now * 0.003) * 0.22,
        this.camera.position.z - 4.2
      );
      this.companionMesh.rotation.y = now * 0.002;
      this.companionRotors.forEach((r, idx) => {
        r.rotation.y += dt * 36 * (idx % 2 === 0 ? 1 : -1);
      });

      if (!this.config.spectator && now >= this.companionNextShot && this.entities.length > 0) {
        const target = this.entities.find((e) => !this.isFriendly(e) && !e.isRemotePlayer);
        if (target) {
          this.companionNextShot = now + comp.fireIntervalMs;
          const ovMult = now < this.overchargeEventUntil ? 1.35 : 1;
          this.damageEntity(target, Math.round(comp.damagePerShot * ovMult), false, now);
        }
      }
    }

    // v8.0.0 Emote auto-expiration & TDM 3s Respawn with Anti-Spawn-Camp & 3s Protection
    if (this.activeEmoteId && now >= this.emoteUntilMs) {
      this.cancelGameplayEmote();
    }
    if (this.eliminatedSpectator && this.respawnAtMs > 0 && now >= this.respawnAtMs) {
      this.respawnAtMs = 0;
      this.eliminatedSpectator = false;
      this.hp = this.maxHp;
      this.lowHealthWarned = false;
      this.vestDurability = this.vestMaxDurability;
      this.helmetDurability = this.helmetMaxDurability;
      this.spawnProtectionUntil = now + 3000;
      if (this.tacticalArena && this.tacticalArena.spawnPoints.length > 0) {
        const enemyCoords = this.entities
          .filter((ent) => !this.isFriendly(ent) && ent.hp > 0)
          .map((ent) => ({ x: ent.mesh.position.x, z: ent.mesh.position.z }));
        const safePt = selectAntiSpawnCampPoint(this.tacticalArena.spawnPoints, enemyCoords);
        this.playerPos.set(safePt[0], 1.68, safePt[1]);
        this.camera.position.copy(this.playerPos);
      }
      this.weaponPivot.visible = this.cameraMode === 'fp';
      if (this.playerThirdPersonMesh) this.playerThirdPersonMesh.visible = this.cameraMode === 'tp';
      this.killFeed = ['🛡️ Respawned — 3s Spawn Protection active', ...this.killFeed].slice(0, 4);
    }

    // v8.0.0 Occasional Shootable Multiplayer Bonus Coin Target (Host-authored & synced)
    if (this.activeMpCoin) {
      if (now >= this.activeMpCoin.expiresAt) {
        this.clearActiveMpCoin();
      } else {
        this.activeMpCoin.mesh.rotation.y += dt * 2.4;
        this.activeMpCoin.mesh.position.y = this.activeMpCoin.position.y + Math.sin(now * 0.005) * 0.16;
      }
    } else if (this.config.room && prof && now >= this.nextMpCoinSpawnMs) {
      const isRoomHost = this.config.room.host_id === prof.id;
      this.nextMpCoinSpawnMs = now + 32000 + Math.random() * 14000;
      if (isRoomHost) {
        const coinId = `mpcoin_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const roll = Math.random();
        const coinVal: 10 | 55 | 100 = roll < 0.16 ? 100 : roll < 0.48 ? 55 : 10;
        const diaVal: 0 | 2 = roll < 0.08 ? 2 : 0;
        let sx = (Math.random() - 0.5) * 14;
        let sz = -4 + (Math.random() - 0.5) * 10;
        if (this.tacticalArena && this.tacticalArena.spawnPoints.length > 0) {
          const sp = this.tacticalArena.spawnPoints[Math.floor(Math.random() * this.tacticalArena.spawnPoints.length)];
          sx = sp[0];
          sz = sp[1];
        }
        const sy = 2.25;
        this.spawnMpCoinTarget(coinId, new THREE.Vector3(sx, sy, sz), coinVal, diaVal, now + 18000);
        multiplayerSync.broadcast({
          type: 'coin_pickup_spawn',
          senderId: prof.id,
          senderName: prof.username,
          payload: { coinId, pos: [sx, sy, sz], coins: coinVal, diamonds: diaVal },
          ts: Date.now(),
        });
      }
    }

    const botDiff = this.config.botDifficulty || this.config.room?.bot_difficulty || 'normal';
    const diffMult = botDiff === 'easy' ? 1.45 : botDiff === 'hard' ? 0.72 : 1.0;
    const activeColliders = this.getActiveColliders();
    this.nearbyReviveEntityId = null;

    for (const e of this.entities) {
      if (e.ringMesh) e.ringMesh.rotation.z += dt * 2.2;
      if (e.shieldMesh) e.shieldMesh.rotation.y += dt * 1.1;
      if (e.rotors && e.rotors.length > 0) {
        const spinRate = e.isBoss ? 26 : e.type === 'uav_large' ? 22 : 34;
        e.rotors.forEach((r, idx) => {
          r.rotation.y += dt * spinRate * (idx % 2 === 0 ? 1 : -1);
        });
        if (Math.random() < dt * 0.55) {
          const distToCam = e.mesh.position.distanceTo(this.camera.position);
          if (distToCam < 22) {
            soundEngine.playDroneRotor(this.computeSpatialPan(e.mesh.position), Boolean(e.isBoss || e.type === 'heavy_shield_drone' || e.type === 'uav_large'));
          }
        }
      }

      // Co-op downed teammate revive proximity detection
      if (this.isFriendly(e) && e.downed) {
        if (e.mesh.position.distanceTo(this.playerPos) <= 3.6) {
          this.nearbyReviveEntityId = e.id;
        }
        continue;
      }

      if (e.hp < e.maxHp * 0.45 && e.type !== 'virtual_opponent') {
        e.mesh.rotation.z = Math.sin(now * 0.025) * 0.14;
        if (Math.random() < 0.07) this.spawnExplosion3D(e.mesh.position, 0xff6b35, 1);
      }

      if (now < e.stunUntil) continue;
      const spdMult = now < e.slowUntil ? 0.35 : 1;

      if (e.isRemotePlayer && e.targetPos) {
        // Smoothly interpolate real synchronized remote player 3D position
        e.mesh.position.lerp(e.targetPos, Math.min(1, dt * 8));
      } else {
        const nextX = e.mesh.position.x + e.velocity.x * dt * spdMult;
        const nextY = e.mesh.position.y + e.velocity.y * dt * spdMult;
        if (this.openWorld) {
          if (e.type === 'uav_large' || e.type !== 'virtual_opponent') {
            // Orbit smoothly overhead in Open World
            const orbitAng = now * (e.type === 'uav_large' ? 0.00045 : 0.00085) + (e.anchorPos.x * 0.1);
            const orbitR = e.type === 'uav_large' ? 28 : 14;
            e.mesh.position.x = e.anchorPos.x + Math.cos(orbitAng) * orbitR;
            e.mesh.position.z = e.anchorPos.z + Math.sin(orbitAng) * orbitR;
            const gY = this.openWorld.getTerrainHeight(e.mesh.position.x, e.mesh.position.z);
            e.mesh.position.y = gY + (e.type === 'uav_large' ? 11.5 : 5.2 + Math.sin(now * 0.003) * 0.8);
          } else {
            const res = resolveArenaCollision(nextX, e.mesh.position.z, 0.7, this.openWorld.colliders, this.openWorld.worldRadius - 4);
            if (Math.abs(res.x - nextX) > 0.02 || Math.abs(res.x - e.anchorPos.x) > 14) e.velocity.x *= -1;
            e.mesh.position.x = res.x;
            e.mesh.position.y = this.openWorld.getTerrainHeight(e.mesh.position.x, e.mesh.position.z);
          }
        } else if (this.tacticalArena) {
          const res = resolveArenaCollision(nextX, e.mesh.position.z, 0.7, this.tacticalArena.colliders, this.tacticalArena.mapBounds - 1);
          if (Math.abs(res.x - nextX) > 0.02 || Math.abs(res.x) > 10.5) e.velocity.x *= -1;
          e.mesh.position.x = res.x;
          if (e.type !== 'virtual_opponent') {
            e.mesh.position.y = nextY;
            if (e.mesh.position.y > 4.6 || e.mesh.position.y < 1.7) e.velocity.y *= -1;
          }
        } else {
          e.mesh.position.x = nextX;
          e.mesh.position.y = nextY;
          if (Math.abs(e.mesh.position.x) > 7.5) e.velocity.x *= -1;
          if (e.mesh.position.y > 3.2 || e.mesh.position.y < -1.5) e.velocity.y *= -1;
        }
      }
      if (e.type === 'virtual_opponent' && (this.tacticalArena || this.openWorld)) {
        e.mesh.lookAt(this.camera.position.x, e.mesh.position.y, this.camera.position.z);
      } else {
        e.mesh.lookAt(this.camera.position);
      }

      // Realistic Enemy AI: Finite magAmmo + Reload Pause + Strict Line-of-Sight (NEVER shoot through solid walls!)
      if (e.type !== 'practice_target' && !e.isRemotePlayer && !this.isFriendly(e) && now >= e.nextShotAt) {
        if ((e.reloadUntil || 0) > now) continue;
        if ((e.magAmmo ?? 8) <= 0) {
          e.reloadUntil = now + 2200;
          e.magAmmo = e.type === 'virtual_opponent' ? 10 : 8;
          continue;
        }
        const origin = e.mesh.position.clone();
        if (e.type === 'virtual_opponent') origin.y += 1.3;
        const distToPlayer = origin.distanceTo(this.camera.position);
        const maxDetectRange = e.type === 'uav_large' || e.isBoss ? 72 : 56;
        if (distToPlayer > maxDetectRange) {
          e.nextShotAt = now + 800;
          continue;
        }
        if (activeColliders.length > 0 && !hasLineOfSight(origin, this.camera.position, activeColliders)) {
          e.nextShotAt = now + 700;
          continue;
        }
        e.magAmmo = (e.magAmmo ?? 8) - 1;
        const baseCd = this.openWorld
          ? (e.type === 'uav_large' ? 2800 : 3200)
          : (e.isBoss ? 1450 : e.type === 'uav_large' ? 1750 : 2100);
        e.nextShotAt = now + (baseCd + Math.random() * 1600) * diffMult;
        const dir = this.camera.position.clone().sub(origin).normalize();
        const bMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(e.color) });
        const bGeo = new THREE.SphereGeometry(e.isBoss ? 0.16 : 0.08, 8, 8);
        const bm = new THREE.Mesh(bGeo, bMat);
        bm.position.copy(origin);
        this.scene.add(bm);
        this.bolts.push({ mesh: bm, vel: dir.multiplyScalar(22), expiresAt: now + 750 });

        if (this.defenseCoreMaxHp > 0 && Math.random() < 0.45) {
          this.defenseCoreHp = Math.max(0, this.defenseCoreHp - (e.isBoss ? 24 : 14));
          if (this.defenseCoreHp <= 0) {
            this.finishMatch('loss');
            return;
          }
        } else {
          // Fair distance & evasion-based AI accuracy (sprinting/strafing/long-range shots can miss cleanly instead of 100% instant laser hits!)
          const distPenalty = Math.max(0.28, 1 - distToPlayer / 78);
          const movePenalty = activeSprint ? 0.52 : isMoving ? 0.72 : 0.92;
          const hitChance = Math.min(0.86, distPenalty * movePenalty * (e.isBoss ? 1.15 : 0.92));
          if (Math.random() <= hitChance) {
            soundEngine.playDamage(this.computeSpatialPan(origin));
            const rawDmg = this.openWorld
              ? (e.type === 'uav_large' ? 8 : e.type === 'heavy_shield_drone' ? 7 : 5)
              : (e.isBoss ? 18 : e.type === 'uav_large' ? 15 : e.type === 'heavy_shield_drone' ? 14 : 9);
            this.applyPlayerDamage(Math.max(2, Math.round(rawDmg * this.difficultyMult)), e.name);
          } else {
            soundEngine.playBulletImpact('wall', this.computeSpatialPan(origin), distToPlayer);
          }
        }
      }
    }

    this.bolts = this.bolts.filter((b) => {
      if (now > b.expiresAt) {
        this.scene.remove(b.mesh);
        return false;
      }
      b.mesh.position.addScaledVector(b.vel, dt);
      return true;
    });

    this.debris = this.debris.filter((d) => {
      if (now > d.expiresAt) {
        this.scene.remove(d.mesh);
        return false;
      }
      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.rotation.x += dt * 6;
      d.mesh.rotation.y += dt * 5;
      return true;
    });

    if (this.config.room && prof && now >= this.nextNetSyncMs) {
      this.nextNetSyncMs = now + 110;
      const orbitAngle = this.camera.rotation.y;
      const hasWorld = Boolean(this.tacticalArena || this.openWorld);
      const syncX = hasWorld ? this.playerPos.x : Math.sin(orbitAngle) * 5.2;
      const syncY = this.openWorld ? this.openWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) : this.tacticalArena ? 0 : 0.2 + this.camera.rotation.x * 2.0;
      const syncZ = hasWorld ? this.playerPos.z : -Math.max(4.5, 8.5 + Math.cos(orbitAngle) * 2.4);
      multiplayerSync.broadcast({
        type: 'state',
        senderId: prof.id,
        senderName: prof.username,
        payload: {
          roomId: this.config.room.id,
          x: Number(syncX.toFixed(2)),
          y: Number(syncY.toFixed(2)),
          z: Number(syncZ.toFixed(2)),
          yaw: Number(this.camera.rotation.y.toFixed(3)),
          pitch: Number(this.camera.rotation.x.toFixed(3)),
          hp: Math.round(this.hp),
          shield: Math.round(this.shield),
          kills: this.kills,
          deaths: this.deaths,
          team: this.myTeam,
        },
        ts: Date.now(),
      });
    }
  }

  private applyFpOrTpCamera(headBob: number, isMoving: boolean, activeSprint: boolean, dt: number, now = performance.now()): void {
    const yaw = this.camera.rotation.y;
    if (this.cameraMode === 'tp' && this.playerThirdPersonMesh && !this.activeVehicle) {
      this.playerThirdPersonMesh.visible = true;
      this.weaponPivot.visible = false;
      const groundFloorY = this.openWorld ? this.openWorld.getTerrainHeight(this.playerPos.x, this.playerPos.z) : 0;
      this.playerThirdPersonMesh.position.set(
        this.playerPos.x,
        groundFloorY + this.jumpOffsetY,
        this.playerPos.z
      );
      this.playerThirdPersonMesh.rotation.y = yaw + Math.PI;
      if (this.playerThirdPersonRig) {
        const animState =
          this.hp <= 0 ? 'death'
          : now < this.damageFlashUntil ? 'hit'
          : this.reloading ? 'reload'
          : !this.isGrounded ? 'jump'
          : this.crouching ? 'crouch'
          : this.recoil > 0.2 ? 'fire'
          : this.adsActive ? 'aim'
          : isMoving ? (activeSprint ? 'sprint' : 'run')
          : 'idle';
        const emoteDef = this.activeEmoteId ? EMOTES.find((e) => e.id === this.activeEmoteId) : null;
        const emoteDur = emoteDef?.durationSec || 2.6;
        const emoteElapsed = this.activeEmoteId ? Math.max(0, emoteDur - (this.emoteUntilMs - now) / 1000) : 0;
        this.playerThirdPersonRig.updateAnimation(animState, now * 0.001, dt, this.activeEmoteId, emoteElapsed, emoteDur);
        // Pitch upper torso & weapon smoothly with camera aim elevation so TP aiming follows look pitch!
        const aimPitch = THREE.MathUtils.clamp(this.camera.rotation.x, -0.55, 0.55);
        this.playerThirdPersonRig.bones.chest.rotation.x += -aimPitch * 0.48;
      }
      // Over-the-right-shoulder Third-Person tactical chase camera
      const distBack = this.adsActive ? 1.85 : 3.15;
      const shoulderRight = this.adsActive ? 0.45 : 0.62;
      const camX = this.playerPos.x + Math.sin(yaw) * distBack + Math.cos(yaw) * shoulderRight;
      const camZ = this.playerPos.z + Math.cos(yaw) * distBack - Math.sin(yaw) * shoulderRight;
      const camY = this.playerPos.y + this.jumpOffsetY + 0.46;
      this.camera.position.lerp(new THREE.Vector3(camX, camY, camZ), Math.min(1, dt * 16));
    } else {
      if (this.playerThirdPersonMesh) this.playerThirdPersonMesh.visible = false;
      this.weaponPivot.visible = !this.activeVehicle && !this.config.spectator;
      this.camera.position.set(this.playerPos.x, this.playerPos.y + this.jumpOffsetY + headBob, this.playerPos.z);
    }
  }

  private spawnPickup3D(kind: Pickup3D['kind'], pos: THREE.Vector3): void {
    const colorMap: Record<Pickup3D['kind'], number> = {
      ammo: 0x38bdf8,
      health: 0x22c55e,
      shield: 0x6366f1,
      coins: 0xfacc15,
      tactical: 0xf97316,
    };
    const col = colorMap[kind];
    const g = new THREE.Group();
    const core = new THREE.Mesh(
      kind === 'coins' ? new THREE.OctahedronGeometry(0.28) : new THREE.BoxGeometry(0.42, 0.34, 0.42),
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.55,
        metalness: 0.7,
        roughness: 0.25,
      })
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.035, 8, 20),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.72 })
    );
    ring.rotation.x = Math.PI / 2;
    g.add(core, ring);
    g.position.copy(pos);
    this.scene.add(g);
    this.pickups.push({
      id: `pk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind,
      mesh: g,
      position: pos.clone(),
      expiresAt: performance.now() + 26000,
    });
  }

  private collectPickup3D(pk: Pickup3D): void {
    const idx = this.pickups.findIndex((p) => p.id === pk.id);
    if (idx < 0) return;
    this.scene.remove(pk.mesh);
    this.pickups.splice(idx, 1);
    this.pickupsCollected += 1;
    soundEngine.playHit(true);
    nativeBridge.triggerHaptic('ui', this.settings.hapticsEnabled);

    if (pk.kind === 'ammo') {
      const cap = backend.getWeaponStats(this.getActiveWeaponId()).ammoCapacity;
      this.ammoMap[this.activeSlot] = cap;
      this.reserveAmmoMap[this.activeSlot] = (this.reserveAmmoMap[this.activeSlot] || 0) + cap * 2;
      this.reloading = false;
      this.killFeed = [`🔋 AMMO PICKUP: Mag Full + ${cap * 2} Reserve`, ...this.killFeed].slice(0, 4);
    } else if (pk.kind === 'health') {
      this.hp = Math.min(this.maxHp, this.hp + 35);
      if (this.hp > 40) this.lowHealthWarned = false;
      this.killFeed = ['❤️ MEDKIT PICKUP: +35 HP', ...this.killFeed].slice(0, 4);
    } else if (pk.kind === 'shield') {
      this.shield = Math.min(this.maxShield, this.shield + 40);
      this.killFeed = ['🛡️ SHIELD CELL: +40 Shield', ...this.killFeed].slice(0, 4);
    } else if (pk.kind === 'tactical') {
      for (const k of Object.keys(this.abilityCharges)) {
        this.abilityCharges[k] = Math.min(5, (this.abilityCharges[k] || 0) + 1);
      }
      this.killFeed = ['⚡ TACTICAL CRATE: +1 Equipment Charge', ...this.killFeed].slice(0, 4);
    } else if (pk.kind === 'coins') {
      const p = backend.getProfile();
      if (p) {
        void backend.updateProfile({ coins: (p.coins || 0) + 25 });
      }
      this.killFeed = ['🪙 STRIKE COIN PICKUP: +25 SC Saved', ...this.killFeed].slice(0, 4);
    }
  }

  private updatePickups3D(now: number, dt: number): void {
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      if (now > pk.expiresAt) {
        this.scene.remove(pk.mesh);
        this.pickups.splice(i, 1);
        continue;
      }
      pk.mesh.rotation.y += dt * 2.1;
      pk.mesh.position.y = pk.position.y + Math.sin(now * 0.0045 + i) * 0.14;
      const dist = pk.mesh.position.distanceTo(this.camera.position);
      if (dist < 2.65) {
        this.collectPickup3D(pk);
      }
    }
  }

  private pushHud(now: number): void {
    const lo = backend.getActiveLoadout();
    const wId = this.getActiveWeaponId();
    const def = getWeaponById(wId);
    const stats = backend.getWeaponStats(wId);
    const remaining = Math.max(0, Math.ceil(this.timeLimitSec - (now - this.startTimeMs - this.pausedAccumMs) / 1000));
    const acc = this.shotsFired > 0 ? Math.round((this.shotsHit / this.shotsFired) * 100) : 100;
    const boss = this.entities.find((e) => e.isBoss);

    const cooldowns: Record<string, number> = {};
    for (const eq of EQUIPMENT) {
      cooldowns[eq.id] = Math.max(0, Math.ceil(((this.abilityReadyAt[eq.id] || 0) - now) / 1000));
    }

    const effects: string[] = [];
    if (now < this.tempShieldUntil) effects.push('🛡️ SHIELD');
    if (now < this.scannerUntil) effects.push('📡 SCANNER');
    if (now < this.decoyUntil) effects.push('👤 DECOY');
    if (now < this.overchargeEventUntil) effects.push('⚡ OVERCHARGE +35%');
    if (now < this.empHazardUntil) effects.push('🌪️ ION STORM');
    if (this.adsActive) effects.push('🎯 ADS');
    if (this.crouching) effects.push('🧎 CROUCH');
    if (this.swimming) effects.push('🏊 SWIMMING');

    let nearbyVehiclePrompt: string | undefined;
    let nearbyInteractPrompt: string | undefined;
    let zoneName: string | undefined;
    if (this.openWorld) {
      zoneName = this.openWorld.getZoneAt(this.playerPos.x, this.playerPos.z);
      if (this.activeVehicle) {
        nearbyVehiclePrompt = `EXIT ${this.activeVehicle.name.toUpperCase()}`;
      } else {
        for (const v of this.openWorld.vehicles) {
          if (Math.hypot(v.position.x - this.playerPos.x, v.position.z - this.playerPos.z) < 6.2) {
            nearbyVehiclePrompt = `DRIVE ${v.name.toUpperCase()}`;
            break;
          }
        }
      }
      for (const door of this.openWorld.doors) {
        if (Math.hypot(door.position.x - this.playerPos.x, door.position.z - this.playerPos.z) < 4.8) {
          nearbyInteractPrompt = `${door.isOpen ? 'CLOSE' : 'OPEN'} ${door.label.toUpperCase()}`;
          break;
        }
      }
      if (!nearbyInteractPrompt && Math.hypot(this.openWorld.missionNpcPos.x - this.playerPos.x, this.openWorld.missionNpcPos.z - this.playerPos.z) < 5.5) {
        nearbyInteractPrompt = 'TALK TO COMMANDER RELAY (RESUPPLY)';
      }
    }

    let objectiveBanner = this.config.title;
    if (this.config.mission) {
      const m = this.config.mission;
      const stage = m.stages?.[this.missionStageIndex];
      const stagePrefix = stage ? `STAGE ${this.missionStageIndex + 1}/${m.stages!.length} • ${stage.label}` : m.objectiveText;
      objectiveBanner = m.bossId ? stagePrefix : `${stagePrefix} (${this.kills}/${m.targetKills})`;
    } else if (this.openWorld) {
      const foundCount = this.openWorld.hiddenLocations.filter((h) => h.discovered).length;
      objectiveBanner = `OPEN WORLD 520M • ${zoneName || 'FRONTIER'} • SITES ${foundCount}/${this.openWorld.hiddenLocations.length} • ELIMS ${this.kills}`;
    } else if (this.config.mode === 'extraction') {
      objectiveBanner = `EXTRACTION • DATA CORES ${this.extractionCores}/6`;
    } else if (this.config.mode === 'capture_core') {
      objectiveBanner = `CAPTURE CORE • INTEGRITY ${Math.round(this.defenseCoreHp)} • ELIMS ${this.kills}/12`;
    } else if (this.config.mode === 'domination') {
      objectiveBanner = `DOMINATION • SECTORS HELD • ELIMS ${this.kills}/12`;
    } else if (this.config.mode === 'solo' || this.config.mode === 'drone_survival' || this.config.mode === 'cyber_war' || this.config.mode === 'alien_invasion') {
      objectiveBanner = `WAVE ${this.wave} • ${this.entities.length} 3D HOSTILES`;
    } else if (this.config.room) {
      if (this.config.mode === 'ffa') {
        const leader = Array.from(this.playerScores.values()).sort((a, b) => b.kills - a.kills)[0];
        objectiveBanner = leader
          ? `FFA • #1 ${leader.username} (${leader.kills}) • YOU: ${this.kills}`
          : `FFA • YOUR ELIMS: ${this.kills}`;
      } else {
        objectiveBanner = `${this.config.room.game_mode.toUpperCase()} • ALPHA ${this.scoreAlpha} - ${this.scoreOmega} OMEGA`;
      }
    }

    const arModeLabel =
      this.arMode === 'arcore_depth'
        ? '3D ARCore + Depth'
        : this.arMode === 'arcore_planes'
        ? '3D ARCore Planes'
        : this.arMode === 'estimated_vision'
        ? '3D CameraX AR'
        : this.openWorld
        ? 'OPEN WORLD 3D (520M)'
        : 'TACTICAL 3D (NON-AR)';

    const coverStatus =
      this.arMode === 'practice_fallback'
        ? this.openWorld
          ? `${zoneName || 'FRONTIER'} • ${this.weatherMode.toUpperCase()}`
          : `${(this.tacticalArena?.mapId || 'urban_outpost').replace(/_/g, ' ').toUpperCase()} (Non-AR)`
        : this.coverFrame && this.coverFrame.centerCoverType !== 'clear'
        ? `Est. Cover: ${this.coverFrame.centerCoverType.replace(/_/g, ' ')}`
        : 'Live Rear Camera';

    const northUp = Boolean(this.settings.minimapNorthUp);
    const cosY = northUp ? 1 : Math.cos(-this.camera.rotation.y);
    const sinY = northUp ? 0 : Math.sin(-this.camera.rotation.y);
    const radarRange = this.openWorld ? 65 : 18;
    const radarBlips = this.entities
      .filter((e) => e.hp > 0)
      .map((e) => {
        const dx = e.mesh.position.x - this.camera.position.x;
        const dz = e.mesh.position.z - this.camera.position.z;
        const rx = dx * cosY - dz * sinY;
        const rz = dx * sinY + dz * cosY;
        return {
          x: Math.max(-1, Math.min(1, rx / radarRange)),
          z: Math.max(-1, Math.min(1, rz / radarRange)),
          color: this.isFriendly(e) ? '#10b981' : e.isBoss ? '#facc15' : '#ff2e63',
          isBoss: e.isBoss,
          label: e.name.slice(0, 8),
        };
      });

    // Phase 12: Live All-Connected-Players HUD status list (Self + all room participants/opponents!)
    const myProf = backend.getProfile();
    const connectedPlayers: ConnectedPlayerHudStatus[] = [];
    if (myProf) {
      connectedPlayers.push({
        id: myProf.id,
        name: myProf.username,
        avatar: myProf.avatar_id || 'cyber_striker',
        hp: Math.round(this.hp),
        maxHp: this.maxHp,
        team: this.myTeam,
        alive: !this.eliminatedSpectator && this.hp > 0,
        isSelf: true,
      });
    }
    if (this.config.room) {
      for (const p of this.config.room.participants) {
        if (p.user_id === myProf?.id || p.team === 'spectator') continue;
        const ent = this.entities.find((e) => e.id === p.user_id);
        connectedPlayers.push({
          id: p.user_id,
          name: p.username,
          avatar: p.avatar_id || 'cyber_striker',
          hp: ent ? Math.round(ent.hp) : 0,
          maxHp: ent ? ent.maxHp : 100,
          team: p.team,
          alive: Boolean(ent && ent.hp > 0),
        });
      }
    } else {
      // Solo/Survival: show nearby active combat units clearly (max 4)
      for (const e of this.entities.slice(0, 4)) {
        connectedPlayers.push({
          id: e.id,
          name: e.name,
          avatar: e.isBoss ? 'boss' : 'drone',
          hp: Math.round(e.hp),
          maxHp: e.maxHp,
          team: e.team,
          alive: e.hp > 0,
        });
      }
    }

    const aliveSpectateList = this.entities.filter((e) => e.hp > 0);
    const spectatingName =
      this.eliminatedSpectator || this.config.spectator
        ? aliveSpectateList.length > 0
          ? aliveSpectateList[this.spectateIndex % aliveSpectateList.length].name
          : 'Arena Overview'
        : undefined;

    // Compass heading (0-359 deg)
    const headingDeg = ((Math.round((-this.camera.rotation.y * 180) / Math.PI) % 360) + 360) % 360;

    // Project target-locked enemy nameplate + mini HP bar ABOVE the targeted hostile (NEVER in center reticle!)
    let targetedEnemy: HudSnapshot3D['targetedEnemy'] = undefined;
    const camDir = new THREE.Vector3();
    this.camera.getWorldDirection(camDir);
    let bestAngle = 0.24;
    let locked: Entity3D | null = null;
    for (const e of this.entities) {
      if (this.isFriendly(e) || e.isBoss) continue;
      const toE = e.mesh.position.clone();
      if (e.type === 'virtual_opponent') toE.y += 1.1;
      toE.sub(this.camera.position);
      const dist = toE.length();
      if (dist < 0.8 || dist > 65) continue;
      const ang = camDir.angleTo(toE.normalize());
      if (ang < bestAngle) {
        bestAngle = ang;
        locked = e;
      }
    }
    if (locked) {
      if (this.lastDetectedEnemyId !== locked.id && now - this.lastEnemySpottedMs > 9000) {
        this.lastDetectedEnemyId = locked.id;
        this.lastEnemySpottedMs = now;
        soundEngine.playVoiceCallout('voice_enemy_detected');
      }
      const topWorld = locked.mesh.position.clone();
      topWorld.y += locked.type === 'virtual_opponent' ? 2.2 : 1.15;
      const proj = topWorld.project(this.camera);
      if (proj.z < 1) {
        const sx = Math.max(14, Math.min(86, (proj.x * 0.5 + 0.5) * 100));
        let sy = Math.max(14, Math.min(72, (-proj.y * 0.5 + 0.5) * 100));
        if (Math.abs(sx - 50) < 16 && sy > 36 && sy < 62) sy = 34;
        targetedEnemy = {
          name: locked.name,
          hpPct: Math.max(0, Math.round((locked.hp / Math.max(1, locked.maxHp)) * 100)),
          shieldPct: locked.maxShield > 0 ? Math.max(0, Math.round((locked.shield / locked.maxShield) * 100)) : 0,
          screenX: Math.round(sx * 10) / 10,
          screenY: Math.round(sy * 10) / 10,
        };
      }
    }

    this.onHudUpdate({
      hp: Math.round(this.hp),
      maxHp: this.maxHp,
      shield: Math.round(this.shield),
      maxShield: this.maxShield,
      vestName: this.vestName,
      vestDurability: Math.round(this.vestDurability),
      vestMaxDurability: this.vestMaxDurability,
      helmetName: this.helmetName,
      helmetDurability: Math.round(this.helmetDurability),
      helmetMaxDurability: this.helmetMaxDurability,
      ammo: this.ammoMap[this.activeSlot],
      maxAmmo: stats.ammoCapacity,
      reserveAmmo: this.reserveAmmoMap[this.activeSlot] || 0,
      reloading: this.reloading,
      reloadProgress: this.reloading ? Math.min(1, (now - this.reloadStartMs) / Math.max(1, this.reloadDurationMs)) : 0,
      weaponName: def.name,
      weaponId: wId,
      activeOpticName: stats.opticName || 'Iron Sights',
      activeOpticZoomFov: stats.adsZoomFov || 54,
      activeSlot: this.activeSlot,
      slotNames: {
        primary: getWeaponById(lo.primary).name.split(' ')[0],
        secondary: getWeaponById(lo.secondary).name.split(' ')[0],
        special: getWeaponById(lo.special || lo.primary).name.split(' ')[0],
      },
      kills: this.kills,
      deaths: this.deaths,
      accuracy: acc,
      timeRemainingSec: remaining,
      objectiveBanner,
      dynamicEventBanner: now < this.dynamicEventUntil ? this.dynamicEventBanner : undefined,
      wave: this.wave,
      scoreAlpha: this.scoreAlpha,
      scoreOmega: this.scoreOmega,
      defenseCoreHp: this.defenseCoreMaxHp > 0 ? Math.round(this.defenseCoreHp) : undefined,
      defenseCoreMaxHp: this.defenseCoreMaxHp > 0 ? this.defenseCoreMaxHp : undefined,
      bossName: boss?.name,
      bossHpPct: boss ? Math.round((boss.hp / boss.maxHp) * 100) : undefined,
      bossShieldPct: boss && boss.maxShield > 0 ? Math.round((boss.shield / boss.maxShield) * 100) : undefined,
      bossPhase: boss?.bossPhase,
      abilityCooldowns: cooldowns as Record<AbilityId, number>,
      abilityCharges: { ...this.abilityCharges } as Record<AbilityId, number>,
      activeEffects: effects,
      killFeed: this.killFeed.slice(0, 2),
      radarBlips,
      connectedPlayers,
      spectatingName,
      arSurfaceLocked: this.arSurfaceLocked,
      arModeLabel,
      coverStatus,
      cameraFailed: !this.cameraActive,
      calibrated: this.calibrated,
      paused: this.paused,
      pingMs: multiplayerSync.getPingMs(),
      fps: this.fpsCounter,
      hitMarker: now < this.hitMarkerUntil ? (this.hitMarkerPrecision ? 'precision' : 'normal') : 'none',
      damageFlash: now < this.damageFlashUntil,
      flashbangActive: now < this.flashbangUntil,
      spectator: Boolean(this.config.spectator || this.eliminatedSpectator),
      crouching: this.crouching,
      sprinting: this.sprinting,
      ads: this.adsActive,
      isTacticalMap: Boolean(this.tacticalArena || this.openWorld),
      isOpenWorld: Boolean(this.openWorld),
      isRoomScaleAr: this.cameraActive,
      pickupsCollected: this.pickupsCollected,
      cameraMode: this.cameraMode,
      droneCameraActive: this.droneCameraActive,
      droneAltitudeM: Number(this.reconDronePos.y.toFixed(1)),
      droneCameraZoom2x: this.droneCameraZoom2x,
      droneBatteryPct: Math.round(this.droneBattery),
      droneMissiles: this.droneMissiles,
      droneLockedTarget: (() => {
        if (!this.droneLockedEnemyId) return undefined;
        const tgt = this.entities.find((e) => e.id === this.droneLockedEnemyId && e.hp > 0);
        if (!tgt) return undefined;
        const dist = Math.round(this.reconDronePos.distanceTo(tgt.mesh.position));
        return `${tgt.name} • ${dist}m • ${Math.round((tgt.hp / tgt.maxHp) * 100)}% HP`;
      })(),
      canUseDroneCamera: !this.config.spectator && !this.eliminatedSpectator && !this.activeVehicle,
      zoneName,
      weatherMode: this.openWorld ? this.weatherMode : undefined,
      activeVehicleName: this.activeVehicle?.name,
      activeVehicleHpPct: this.activeVehicle ? Math.round((this.activeVehicle.hp / this.activeVehicle.maxHp) * 100) : undefined,
      activeVehicleSpeedKmh: this.activeVehicle ? Math.round(Math.abs(this.activeVehicle.speed) * 3.6) : undefined,
      nearbyVehiclePrompt,
      nearbyInteractPrompt,
      swimming: this.swimming,
      arTrackingState: this.arTrackingState,
      headingDeg,
      indoor: this.isIndoor,
      targetedEnemy,
      hitZoneLabel: now < this.hitZoneUntil ? this.hitZoneLabel : undefined,
      respawnSec: this.eliminatedSpectator && this.respawnAtMs > now ? Math.ceil((this.respawnAtMs - now) / 1000) : undefined,
      spawnProtected: now < this.spawnProtectionUntil,
      activeEmoteName: this.activeEmoteId ? EMOTES.find((e) => e.id === this.activeEmoteId)?.name : undefined,
      nearbyRevivePrompt: this.nearbyReviveEntityId ? 'REVIVE TEAMMATE' : undefined,
      mpCoinAlert: now < this.mpCoinAlertUntil ? this.mpCoinAlert : undefined,
    });
  }

  private finishMatch(outcome: 'win' | 'loss' | 'draw', cancelled = false): void {
    if (!this.running) return;
    if (!cancelled) {
      if (outcome === 'win') soundEngine.playVoiceCallout('voice_victory', true);
      else if (outcome === 'loss') soundEngine.playVoiceCallout('voice_defeat', true);
    }
    this.stop(true);
    const durationSec = Math.max(1, Math.round((performance.now() - this.startTimeMs - this.pausedAccumMs) / 1000));
    const acc = this.shotsFired > 0 ? (this.shotsHit / this.shotsFired) * 100 : 0;
    let stars = 0;
    if (!cancelled && outcome === 'win') {
      stars = 1;
      if (acc >= 45 && this.hp >= this.maxHp * 0.4) stars = 2;
      if (acc >= 62 && this.hp >= this.maxHp * 0.7) stars = 3;
    }

    const myId = backend.getProfile()?.id;
    const syncedStandings = Array.from(this.playerScores.values())
      .filter((s) => s.id !== myId)
      .sort((a, b) => b.kills - a.kills);

    this.onMatchComplete({
      match_id: this.matchSessionId,
      cancelled,
      config: this.config,
      outcome,
      duration_seconds: durationSec,
      kills: this.kills,
      deaths: this.deaths,
      shots_fired: this.shotsFired,
      shots_hit: this.shotsHit,
      precision_hits: this.precisionHits,
      damage_dealt: this.damageDealt,
      reloads_completed: this.reloadsCompleted,
      waves_cleared: this.config.mode === 'solo' || this.config.mode === 'drone_survival' ? Math.max(0, this.wave - 1) : 0,
      boss_defeated: this.bossDefeated,
      mission_stars: stars,
      ar_mode: this.arMode,
      mp_coins_collected: cancelled ? 0 : this.mpCoinsCollected,
      mp_diamonds_collected: cancelled ? 0 : this.mpDiamondsCollected,
      opponents: syncedStandings,
    });
  }
}
