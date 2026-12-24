// Mobeen Strike AR — Real-Time 3D Perspective AR Combat Engine
// Created & Developed by Sardar Mobeen
// Renders futuristic energy blasters, drones, bosses, remote players, laser beams,
// companion drones, cover occlusion overlays, and hit indicators directly over the live Android CameraX preview.

import { soundEngine } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { multiplayerSync, type NetCombatEvent } from '../backend/MultiplayerSync';
import {
  ABILITIES,
  BOSS_DEFINITIONS,
  COLORBLIND_PALETTES,
  COMPANIONS,
  getWeaponById,
} from '../data/catalog';
import { nativeBridge } from '../native/NativeBridge';
import type {
  AbilityId,
  ArModeType,
  CoverFrame,
  EnemyType,
  GameSettings,
  MatchLaunchConfig,
  WeaponDefinition,
  WeaponId,
} from '../types/game';

interface Entity {
  id: string;
  name: string;
  type: EnemyType;
  team: 'alpha' | 'omega' | 'enemy';
  x: number; // world azimuth (-1.6..1.6)
  y: number; // world elevation (-0.75..0.75)
  z: number; // depth in meters (4..24)
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  radius: number;
  color: string;
  isBoss?: boolean;
  bossPhase?: number;
  stunUntil: number;
  cloakPhase: number;
  nextShotAt: number;
  hitFlashUntil: number;
  isRemotePlayer?: boolean;
}

interface BeamFx {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width: number;
  expiresAt: number;
}

interface ParticleFx {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  expiresAt: number;
}

export interface HudSnapshot {
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  ammo: number;
  maxAmmo: number;
  reloading: boolean;
  reloadProgress: number;
  weaponName: string;
  weaponId: WeaponId;
  activeSlot: 'primary' | 'secondary';
  kills: number;
  deaths: number;
  accuracy: number;
  timeRemainingSec: number;
  objectiveBanner: string;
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
  activeEffects: string[];
  killFeed: string[];
  arModeLabel: string;
  coverStatus: string;
  pingMs: number;
  fps: number;
  tutorialHint?: string;
  spectator: boolean;
}

export interface MatchSummaryPayload {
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
  opponents: Array<{ id: string; username: string; kills: number; deaths: number; team: string }>;
}

export class ARCombatEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: MatchLaunchConfig;
  private settings: GameSettings;
  private onHudUpdate: (hud: HudSnapshot) => void;
  private onMatchComplete: (summary: MatchSummaryPayload) => void;

  private running = false;
  private rafId = 0;
  private lastFrameMs = 0;
  private fpsCounter = 60;
  private startTimeMs = 0;
  private lastHudPushMs = 0;

  // Camera & Sensor aiming
  private cameraActive = false;
  private arMode: ArModeType = 'estimated_vision';
  private coverFrame: CoverFrame | null = null;
  private camYaw = 0;
  private camPitch = 0;
  private baseSensorYaw: number | null = null;
  private baseSensorPitch: number | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;
  private isDragging = false;
  private lastTouchX = 0;
  private lastTouchY = 0;

  // Player state
  private hp = 100;
  private maxHp = 100;
  private shield = 60;
  private maxShield = 60;
  private lastDamagedAt = 0;
  private damageFlashUntil = 0;
  private hitMarkerUntil = 0;
  private hitMarkerPrecision = false;
  private activeSlot: 'primary' | 'secondary' = 'primary';
  private ammoMap: Record<'primary' | 'secondary', number> = { primary: 28, secondary: 14 };
  private reloading = false;
  private reloadStartMs = 0;
  private reloadDurationMs = 1500;
  private lastFireMs = 0;
  private recoil = 0;
  private dualToggle = false;
  private isFiringHeld = false;

  // Abilities & effects
  private abilityReadyAt: Record<string, number> = {};
  private tempShieldUntil = 0;
  private speedBoostUntil = 0;
  private scannerUntil = 0;
  private decoyUntil = 0;
  private decoyX = 0;
  private companionNextShot = 0;

  // Match & Mission progression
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
  private tutorialStep = 0;

  // Entities & VFX
  private entities: Entity[] = [];
  private beams: BeamFx[] = [];
  private particles: ParticleFx[] = [];
  private texts: FloatingText[] = [];
  private spawnTimer = 0;
  private nextNetSyncMs = 0;

  private unsubSensor: (() => void) | null = null;
  private unsubCover: (() => void) | null = null;
  private unsubNet: (() => void) | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    config: MatchLaunchConfig,
    onHudUpdate: (hud: HudSnapshot) => void,
    onMatchComplete: (summary: MatchSummaryPayload) => void
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: true })!;
    this.config = config;
    this.settings = backend.getSettings();
    this.onHudUpdate = onHudUpdate;
    this.onMatchComplete = onMatchComplete;

    const prof = backend.getProfile();
    this.maxHp = 100 + ((prof?.armor_level || 1) - 1) * 14;
    this.maxShield = 60 + ((prof?.shield_level || 1) - 1) * 12;
    this.hp = this.maxHp;
    this.shield = this.maxShield;

    const st = backend.getState();
    this.ammoMap.primary = backend.getWeaponDamageWithUpgrades(st.equippedPrimary).ammoCapacity;
    this.ammoMap.secondary = backend.getWeaponDamageWithUpgrades(st.equippedSecondary).ammoCapacity;

    if (config.mission) {
      this.timeLimitSec = config.mission.timeLimitSec;
      if (config.mission.defenseCoreHp) {
        this.defenseCoreHp = config.mission.defenseCoreHp;
        this.defenseCoreMaxHp = config.mission.defenseCoreHp;
      }
    } else if (config.customRules) {
      this.timeLimitSec = config.customRules.timeLimitSec;
    } else if (config.mode === 'drone_survival') {
      this.timeLimitSec = 600;
    } else if (config.mode === 'practice_range' || config.mode === 'tutorial') {
      this.timeLimitSec = 300;
    }
  }

  async start(): Promise<void> {
    this.running = true;
    this.startTimeMs = performance.now();
    this.lastFrameMs = this.startTimeMs;
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeCanvas);
    this.bindTouchAiming();

    const caps = nativeBridge.getDeviceCapabilities();
    const camStarted = await nativeBridge.startCamera(this.settings.cameraQuality);
    this.cameraActive = camStarted;
    this.arMode = camStarted ? caps.recommendedArMode : 'practice_fallback';

    this.unsubSensor = nativeBridge.onSensor((s) => {
      if (this.baseSensorYaw === null) {
        this.baseSensorYaw = s.yaw;
        this.baseSensorPitch = s.pitch;
      }
      const sens = this.settings.cameraSensitivity;
      const dyaw = this.normalizeAngleDeg(s.yaw - this.baseSensorYaw) * 0.018 * sens;
      const dpitch = (s.pitch - (this.baseSensorPitch || 0)) * 0.014 * sens;
      this.camYaw = Math.max(-1.6, Math.min(1.6, dyaw + this.dragOffsetX));
      this.camPitch = Math.max(-0.7, Math.min(0.7, dpitch + this.dragOffsetY));
    });

    this.unsubCover = nativeBridge.onCoverFrame((frame) => {
      this.coverFrame = frame;
    });

    this.unsubNet = multiplayerSync.onCombatEvent((ev) => this.handleNetEvent(ev));

    this.initializeModeEntities();
    soundEngine.startAmbientPulse();
    this.pushHud(performance.now());
    this.rafId = requestAnimationFrame(this.loop);
  }

  stop(aborted = false): void {
    if (!this.running) return;
    this.running = false;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resizeCanvas);
    this.unbindTouchAiming();
    this.unsubSensor?.();
    this.unsubCover?.();
    this.unsubNet?.();
    soundEngine.stopAmbientPulse();
    nativeBridge.stopCamera();

    if (aborted) return;
  }

  private resizeCanvas = (): void => {
    const dpr = this.settings.graphics === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, this.settings.graphics === 'high' ? 2 : 1.5);
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.max(320, Math.round(rect.width * dpr));
    this.canvas.height = Math.max(320, Math.round(rect.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  private bindTouchAiming(): void {
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('pointercancel', this.onPointerUp);
  }

  private unbindTouchAiming(): void {
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.isDragging = true;
    this.lastTouchX = e.clientX;
    this.lastTouchY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.isDragging) return;
    const dx = e.clientX - this.lastTouchX;
    const dy = e.clientY - this.lastTouchY;
    this.lastTouchX = e.clientX;
    this.lastTouchY = e.clientY;
    const sens = 0.0042 * this.settings.cameraSensitivity;
    this.dragOffsetX = Math.max(-1.5, Math.min(1.5, this.dragOffsetX - dx * sens));
    this.dragOffsetY = Math.max(-0.65, Math.min(0.65, this.dragOffsetY - dy * sens));
    this.camYaw = this.dragOffsetX;
    this.camPitch = this.dragOffsetY;

    if (this.config.mode === 'tutorial' && this.tutorialStep === 0 && Math.abs(this.camYaw) > 0.12) {
      this.tutorialStep = 1;
    }
  };

  private onPointerUp = (): void => {
    this.isDragging = false;
  };

  private normalizeAngleDeg(a: number): number {
    let x = a;
    while (x > 180) x -= 360;
    while (x < -180) x += 360;
    return x;
  }

  // -------------------- PUBLIC HUD CONTROLS --------------------

  setFiringHeld(held: boolean): void {
    if (this.config.spectator) return;
    this.isFiringHeld = held;
    if (held) this.tryFire(performance.now());
  }

  triggerFireTap(): void {
    if (this.config.spectator) return;
    this.tryFire(performance.now());
  }

  triggerReload(): void {
    if (this.config.spectator || this.reloading) return;
    const wId = this.getActiveWeaponId();
    const stats = backend.getWeaponDamageWithUpgrades(wId);
    if (this.ammoMap[this.activeSlot] >= stats.ammoCapacity) return;

    this.reloading = true;
    this.reloadStartMs = performance.now();
    const speedFactor = this.reloadStartMs < this.speedBoostUntil ? 0.5 : 1;
    this.reloadDurationMs = Math.round(stats.reloadMs * speedFactor);
    soundEngine.playReload();
    nativeBridge.triggerHaptic('ui', this.settings.hapticsEnabled);
  }

  swapWeapon(): void {
    if (this.config.spectator) return;
    this.reloading = false;
    this.activeSlot = this.activeSlot === 'primary' ? 'secondary' : 'primary';
    soundEngine.playUiClick();
    nativeBridge.triggerHaptic('ui', this.settings.hapticsEnabled);
  }

  triggerAbility(id: AbilityId): void {
    if (this.config.spectator) return;
    if (this.config.customRules && !this.config.customRules.abilitiesEnabled) return;
    const now = performance.now();
    if ((this.abilityReadyAt[id] || 0) > now) return;
    const def = ABILITIES.find((a) => a.id === id);
    if (!def) return;

    this.abilityReadyAt[id] = now + def.cooldownSec * 1000;
    soundEngine.playAbility();
    nativeBridge.triggerHaptic('hit', this.settings.hapticsEnabled);

    const w = this.canvas.getBoundingClientRect().width;
    const h = this.canvas.getBoundingClientRect().height;

    switch (id) {
      case 'energy_grenade':
        this.spawnExplosion(w / 2, h / 2, def.color, 26);
        this.addText(w / 2, h * 0.35, 'PLASMA SHOCKWAVE!', def.color);
        for (const e of [...this.entities]) {
          if (e.team === 'alpha') continue;
          this.damageEntity(e, 115, false, now);
        }
        break;
      case 'emp_device':
        this.spawnExplosion(w / 2, h / 2, def.color, 24);
        this.addText(w / 2, h * 0.35, 'EMP PULSE — SHIELDS STRIPPED!', def.color);
        for (const e of this.entities) {
          if (e.team === 'alpha') continue;
          e.shield = 0;
          e.stunUntil = now + def.durationSec * 1000;
        }
        break;
      case 'temp_shield':
        this.tempShieldUntil = now + def.durationSec * 1000;
        this.shield = Math.min(this.maxShield, this.shield + 40);
        this.addText(w / 2, h * 0.4, 'AEGIS HOLO-SHIELD ACTIVE', def.color);
        break;
      case 'healing_pulse':
        this.hp = Math.min(this.maxHp, this.hp + 45);
        this.shield = Math.min(this.maxShield, this.shield + 25);
        this.addText(w / 2, h * 0.4, '+45 HP / +25 SHIELD', def.color);
        break;
      case 'speed_boost':
        this.speedBoostUntil = now + def.durationSec * 1000;
        this.addText(w / 2, h * 0.4, 'OVERCLOCK SURGE!', def.color);
        break;
      case 'drone_scanner':
        this.scannerUntil = now + def.durationSec * 1000;
        this.addText(w / 2, h * 0.4, 'AR SCANNER LOCKED', def.color);
        break;
      case 'hologram_decoy':
        this.decoyUntil = now + def.durationSec * 1000;
        this.decoyX = this.camYaw + (Math.random() > 0.5 ? 0.45 : -0.45);
        this.addText(w / 2, h * 0.4, 'HOLOGRAM DECOY DEPLOYED', def.color);
        break;
    }

    if (this.config.mode === 'tutorial' && this.tutorialStep === 3) {
      this.tutorialStep = 4;
      setTimeout(() => this.finishMatch('win'), 1200);
    }
  }

  finishEarly(): void {
    const outcome =
      this.config.mode === 'practice_range' || this.config.mode === 'drone_survival'
        ? this.kills >= 5
          ? 'win'
          : 'draw'
        : 'loss';
    this.finishMatch(outcome);
  }

  // -------------------- MODE INITIALIZATION & SPAWNING --------------------

  private getActiveWeaponId(): WeaponId {
    const st = backend.getState();
    return this.activeSlot === 'primary' ? st.equippedPrimary : st.equippedSecondary;
  }

  private initializeModeEntities(): void {
    this.entities = [];
    if (this.config.mode === 'boss_battle' || this.config.mission?.bossId) {
      const bossKey = this.config.bossId || this.config.mission?.bossId || 'omega_sentinel';
      this.spawnBoss(bossKey);
      this.spawnEnemy('scout_drone');
      this.spawnEnemy('scout_drone');
      return;
    }

    if (this.config.mode === 'practice_range') {
      for (let i = 0; i < 4; i++) this.spawnEnemy('practice_target');
      if (this.config.practiceBots) {
        this.spawnEnemy('scout_drone');
        this.spawnEnemy('striker_drone');
      }
      return;
    }

    if (this.config.mode === 'tutorial') {
      this.spawnEnemy('practice_target');
      this.spawnEnemy('scout_drone');
      return;
    }

    if (this.config.mode === 'mission' && this.config.mission) {
      const count = Math.min(4, this.config.mission.targetKills);
      for (let i = 0; i < count; i++) {
        const types = this.config.mission.enemyTypes;
        this.spawnEnemy(types[i % types.length]);
      }
      return;
    }

    if (this.config.mode === 'drone_survival') {
      this.spawnSurvivalWave(1);
      return;
    }

    // Multiplayer modes (TDM, FFA, 2v2, 3v3, 4v4, Private Friends)
    const room = this.config.room;
    const myId = backend.getProfile()?.id;
    const opponents = room?.participants.filter((p) => p.user_id !== myId && p.team !== 'spectator') || [];
    if (opponents.length > 0) {
      for (const op of opponents) {
        this.entities.push({
          id: op.user_id,
          name: op.username,
          type: 'virtual_opponent',
          team: op.team === 'alpha' && this.config.mode !== 'ffa' ? 'alpha' : 'omega',
          x: (Math.random() - 0.5) * 1.8,
          y: (Math.random() - 0.5) * 0.35,
          z: 8 + Math.random() * 7,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.14,
          hp: 110,
          maxHp: 110,
          shield: 50,
          maxShield: 50,
          radius: 44,
          color: op.team === 'alpha' && this.config.mode !== 'ffa' ? '#10b981' : '#ff2e63',
          stunUntil: 0,
          cloakPhase: 0,
          nextShotAt: performance.now() + 1400 + Math.random() * 1400,
          hitFlashUntil: 0,
          isRemotePlayer: !op.is_bot,
        });
      }
    } else {
      for (let i = 0; i < 4; i++) {
        this.spawnEnemy('virtual_opponent');
      }
    }
  }

  private spawnSurvivalWave(waveNum: number): void {
    this.wave = waveNum;
    const w = this.canvas.getBoundingClientRect().width;
    const h = this.canvas.getBoundingClientRect().height;
    this.addText(w / 2, h * 0.25, `WAVE ${waveNum} INCOMING`, '#00f0ff');

    if (waveNum % 5 === 0) {
      const bosses: Array<'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie'> = [
        'omega_sentinel',
        'plasma_leviathan',
        'cyber_valkyrie',
      ];
      this.spawnBoss(bosses[(waveNum / 5 - 1) % bosses.length]);
    }

    const pool: EnemyType[] = ['scout_drone', 'striker_drone'];
    if (waveNum >= 2) pool.push('heavy_shield_drone');
    if (waveNum >= 3) pool.push('emp_disruptor');
    if (waveNum >= 4) pool.push('stealth_assassin');

    const count = Math.min(7, 3 + waveNum);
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
    this.entities.push({
      id: `boss_${bossKey}_${Date.now()}`,
      name: def.name,
      type: typeMap[bossKey],
      team: 'enemy',
      x: 0,
      y: -0.05,
      z: 10,
      vx: bossKey === 'cyber_valkyrie' ? 0.65 : 0.32,
      vy: 0.14,
      hp: def.maxHp,
      maxHp: def.maxHp,
      shield: def.maxShield,
      maxShield: def.maxShield,
      radius: 76,
      color: def.color,
      isBoss: true,
      bossPhase: 1,
      stunUntil: 0,
      cloakPhase: 0,
      nextShotAt: performance.now() + 1800,
      hitFlashUntil: 0,
    });
  }

  private spawnEnemy(type: EnemyType): void {
    const palette = COLORBLIND_PALETTES[this.settings.colorblindMode];
    const specs: Record<
      EnemyType,
      { name: string; hp: number; shield: number; radius: number; speed: number; color: string }
    > = {
      practice_target: { name: 'Holo Target', hp: 55, shield: 0, radius: 42, speed: 0.25, color: '#00f0ff' },
      scout_drone: { name: 'Scout Drone', hp: 65, shield: 15, radius: 38, speed: 0.42, color: '#38bdf8' },
      striker_drone: { name: 'Striker Drone', hp: 95, shield: 35, radius: 42, speed: 0.5, color: palette.enemy },
      heavy_shield_drone: { name: 'Heavy Aegis Drone', hp: 150, shield: 110, radius: 52, speed: 0.24, color: '#f97316' },
      emp_disruptor: { name: 'EMP Disruptor', hp: 105, shield: 60, radius: 42, speed: 0.48, color: '#c084fc' },
      stealth_assassin: { name: 'Stealth Assassin', hp: 90, shield: 25, radius: 38, speed: 0.68, color: '#ec4899' },
      virtual_opponent: { name: `Striker-${Math.floor(10 + Math.random() * 89)}`, hp: 110, shield: 50, radius: 44, speed: 0.45, color: palette.enemy },
      boss_omega: { name: 'Omega Sentinel', hp: 900, shield: 360, radius: 74, speed: 0.35, color: '#ff2e63' },
      boss_leviathan: { name: 'Plasma Leviathan', hp: 1250, shield: 500, radius: 80, speed: 0.25, color: '#f97316' },
      boss_valkyrie: { name: 'Cyber Valkyrie', hp: 1050, shield: 420, radius: 70, speed: 0.6, color: '#a855f7' },
    };

    const s = specs[type];
    this.entities.push({
      id: `ent_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: s.name,
      type,
      team: 'enemy',
      x: (Math.random() - 0.5) * 1.9,
      y: (Math.random() - 0.5) * 0.48,
      z: 7 + Math.random() * 11,
      vx: (Math.random() > 0.5 ? 1 : -1) * s.speed * (0.7 + Math.random() * 0.5),
      vy: (Math.random() - 0.5) * s.speed * 0.35,
      hp: s.hp,
      maxHp: s.hp,
      shield: s.shield,
      maxShield: s.shield,
      radius: s.radius,
      color: s.color,
      stunUntil: 0,
      cloakPhase: Math.random() * Math.PI * 2,
      nextShotAt: performance.now() + 1400 + Math.random() * 1800,
      hitFlashUntil: 0,
    });
  }

  // -------------------- COMBAT & HIT DETECTION --------------------

  private tryFire(now: number): void {
    if (this.reloading) return;
    const wId = this.getActiveWeaponId();
    const def = getWeaponById(wId);
    const stats = backend.getWeaponDamageWithUpgrades(wId);
    const rateFactor = now < this.speedBoostUntil ? 0.65 : 1;
    if (now - this.lastFireMs < stats.fireRateMs * rateFactor) return;

    if (this.ammoMap[this.activeSlot] <= 0) {
      this.triggerReload();
      return;
    }

    this.lastFireMs = now;
    this.ammoMap[this.activeSlot] -= 1;
    this.shotsFired += 1;
    this.recoil = 1;
    this.dualToggle = !this.dualToggle;

    soundEngine.playWeaponFire(def.soundType);
    nativeBridge.triggerHaptic(def.soundType === 'cannon' || def.soundType === 'shotgun' ? 'heavy_fire' : 'fire', this.settings.hapticsEnabled);

    const rect = this.canvas.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const muzzleX = def.id === 'dual_blasters' ? (this.dualToggle ? rect.width * 0.22 : rect.width * 0.78) : this.settings.leftHanded ? rect.width * 0.24 : rect.width * 0.76;
    const muzzleY = rect.height * 0.84;

    const palette = COLORBLIND_PALETTES[this.settings.colorblindMode];
    let hitAny = false;

    // Broadcast shot over multiplayer
    const profile = backend.getProfile();
    if (this.config.room && profile) {
      multiplayerSync.broadcast({
        type: 'shot',
        senderId: profile.id,
        senderName: profile.username,
        payload: { weapon: wId, yaw: this.camYaw, pitch: this.camPitch },
        ts: Date.now(),
      });
    }

    for (let p = 0; p < def.pellets; p++) {
      const sx = cx + (Math.random() - 0.5) * def.spread * rect.width;
      const sy = cy + (Math.random() - 0.5) * def.spread * rect.height;

      this.beams.push({
        x1: muzzleX,
        y1: muzzleY,
        x2: sx,
        y2: sy,
        color: def.beamColor,
        width: def.id === 'heavy_cannon' ? 8 : def.id === 'precision_blaster' ? 4.5 : 3,
        expiresAt: now + 110,
      });

      // Check hit against projected entities (closest first)
      const sorted = [...this.entities]
        .filter((e) => e.team !== 'alpha')
        .sort((a, b) => a.z - b.z);

      for (const e of sorted) {
        const proj = this.project(e, rect.width, rect.height);
        if (!proj.visible) continue;
        const dist = Math.hypot(sx - proj.x, sy - proj.y);
        if (dist <= proj.r * 1.15) {
          const isPrecision = dist <= proj.r * 0.42;
          // Check transparent real-world cover attenuation (unless Scanner active)
          const coverPenalty = this.isBehindEstimatedCover(proj.x, proj.y, rect.width, rect.height) && now > this.scannerUntil ? 0.55 : 1;
          const scanBonus = now < this.scannerUntil ? 1.25 : 1;
          const dmg = Math.round(stats.damage * (isPrecision ? stats.precisionMultiplier : 1) * coverPenalty * scanBonus);

          hitAny = true;
          this.damageEntity(e, dmg, isPrecision, now);
          this.spawnExplosion(sx, sy, isPrecision ? palette.precision : palette.hit, this.settings.graphics === 'low' ? 4 : 9);
          break;
        }
      }
    }

    if (hitAny) {
      this.shotsHit += 1;
      if (this.config.mode === 'tutorial' && this.tutorialStep === 1) {
        this.tutorialStep = 2;
      }
    }

    if (this.ammoMap[this.activeSlot] <= 0) {
      this.triggerReload();
    }
  }

  private damageEntity(e: Entity, dmg: number, isPrecision: boolean, now: number): void {
    const rect = this.canvas.getBoundingClientRect();
    const proj = this.project(e, rect.width, rect.height);
    const palette = COLORBLIND_PALETTES[this.settings.colorblindMode];

    this.damageDealt += dmg;
    e.hitFlashUntil = now + 120;
    this.hitMarkerUntil = now + 180;
    this.hitMarkerPrecision = isPrecision;
    if (isPrecision) this.precisionHits += 1;

    soundEngine.playHit(isPrecision);
    nativeBridge.triggerHaptic('hit', this.settings.hapticsEnabled);

    let remaining = dmg;
    if (e.shield > 0) {
      const absorbed = Math.min(e.shield, remaining);
      e.shield -= absorbed;
      remaining -= absorbed;
    }
    e.hp = Math.max(0, e.hp - remaining);

    this.addText(
      proj.x,
      proj.y - proj.r * 0.8,
      isPrecision ? `CRIT ${dmg}!` : `${dmg}`,
      isPrecision ? palette.precision : palette.hit
    );

    // Boss phase transitions
    if (e.isBoss && e.hp > 0) {
      const pct = e.hp / e.maxHp;
      if (pct <= 0.66 && (e.bossPhase || 1) === 1) {
        e.bossPhase = 2;
        e.shield = Math.round(e.maxShield * 0.65);
        this.addText(rect.width / 2, rect.height * 0.25, `${e.name}: PHASE 2 OVERDRIVE!`, '#facc15');
        this.spawnEnemy('striker_drone');
      } else if (pct <= 0.33 && (e.bossPhase || 1) === 2) {
        e.bossPhase = 3;
        e.shield = Math.round(e.maxShield * 0.85);
        e.vx *= 1.35;
        this.addText(rect.width / 2, rect.height * 0.25, `${e.name}: FINAL PHASE!`, '#ff2e63');
        this.spawnEnemy('emp_disruptor');
      }
    }

    if (e.hp <= 0) {
      this.handleEntityEliminated(e, proj.x, proj.y);
    }
  }

  private handleEntityEliminated(e: Entity, sx: number, sy: number): void {
    this.kills += 1;
    this.scoreAlpha += 1;
    soundEngine.playKill();
    nativeBridge.triggerHaptic('kill', this.settings.hapticsEnabled);
    this.spawnExplosion(sx, sy, e.color, this.settings.graphics === 'low' ? 10 : 22);
    this.killFeed = [`⚡ You neutralized ${e.name}`, ...this.killFeed].slice(0, 4);

    if (e.isBoss) {
      this.bossDefeated = true;
    }

    const profile = backend.getProfile();
    if (this.config.room && profile) {
      multiplayerSync.broadcast({
        type: 'kill',
        senderId: profile.id,
        senderName: profile.username,
        payload: { victimId: e.id, victimName: e.name },
        ts: Date.now(),
      });
    }

    this.entities = this.entities.filter((x) => x.id !== e.id);

    // Check victory conditions per mode
    if (this.config.mode === 'boss_battle' && e.isBoss) {
      setTimeout(() => this.finishMatch('win'), 800);
      return;
    }

    if (this.config.mode === 'mission' && this.config.mission) {
      const m = this.config.mission;
      const acc = this.shotsFired > 0 ? (this.shotsHit / this.shotsFired) * 100 : 100;
      const bossOk = !m.bossId || this.bossDefeated;
      const killsOk = m.bossId ? bossOk : this.kills >= m.targetKills;
      const reloadOk = !m.requiredReloads || this.reloadsCompleted >= m.requiredReloads;
      if (killsOk && reloadOk) {
        const accOk = !m.minAccuracy || acc >= m.minAccuracy;
        setTimeout(() => this.finishMatch(accOk ? 'win' : 'loss'), 700);
        return;
      }
      if (!m.bossId) {
        const types = m.enemyTypes;
        this.spawnEnemy(types[Math.floor(Math.random() * types.length)]);
      }
      return;
    }

    if (this.config.mode === 'practice_range' || this.config.mode === 'tutorial') {
      this.spawnEnemy(e.type);
      return;
    }

    if (this.config.mode === 'drone_survival') {
      if (this.entities.length === 0) {
        this.spawnSurvivalWave(this.wave + 1);
      }
      return;
    }

    // Multiplayer score limit check
    const scoreLimit = this.config.customRules?.scoreLimit || 12;
    if (this.scoreAlpha >= scoreLimit) {
      setTimeout(() => this.finishMatch('win'), 600);
      return;
    }

    // Respawn virtual opponent
    setTimeout(() => {
      if (this.running) this.spawnEnemy('virtual_opponent');
    }, 1800);
  }

  private handleNetEvent(ev: NetCombatEvent): void {
    const myId = backend.getProfile()?.id;
    if (!myId || ev.senderId === myId) return;

    if (ev.type === 'state') {
      let ent = this.entities.find((x) => x.id === ev.senderId);
      if (!ent) {
        ent = {
          id: ev.senderId,
          name: ev.senderName,
          type: 'virtual_opponent',
          team: (ev.payload.team as 'alpha' | 'omega') || 'omega',
          x: Number(ev.payload.x || 0),
          y: Number(ev.payload.y || 0),
          z: Number(ev.payload.z || 10),
          vx: 0,
          vy: 0,
          hp: Number(ev.payload.hp || 100),
          maxHp: 100,
          shield: Number(ev.payload.shield || 50),
          maxShield: 50,
          radius: 44,
          color: '#ff2e63',
          stunUntil: 0,
          cloakPhase: 0,
          nextShotAt: Infinity,
          hitFlashUntil: 0,
          isRemotePlayer: true,
        };
        this.entities.push(ent);
      } else {
        ent.x = Number(ev.payload.x ?? ent.x);
        ent.y = Number(ev.payload.y ?? ent.y);
        ent.hp = Number(ev.payload.hp ?? ent.hp);
        ent.shield = Number(ev.payload.shield ?? ent.shield);
      }
    } else if (ev.type === 'hit' && ev.payload.targetId === myId) {
      this.applyPlayerDamage(Number(ev.payload.damage || 15), ev.senderName);
    } else if (ev.type === 'kill') {
      this.killFeed = [`⚡ ${ev.senderName} eliminated ${String(ev.payload.victimName || 'target')}`, ...this.killFeed].slice(0, 4);
      if (ev.payload.victimId === myId) {
        this.scoreOmega += 1;
      }
    }
  }

  private applyPlayerDamage(rawDmg: number, attackerName: string): void {
    if (this.config.spectator) return;
    const now = performance.now();
    if (now < this.decoyUntil && Math.random() < 0.72) {
      return; // Hologram decoy absorbed aggro!
    }
    const dmg = now < this.tempShieldUntil ? Math.round(rawDmg * 0.3) : rawDmg;
    this.lastDamagedAt = now;
    this.damageFlashUntil = now + 240;
    soundEngine.playDamage();
    nativeBridge.triggerHaptic('damage', this.settings.hapticsEnabled);

    let rem = dmg;
    if (this.shield > 0) {
      const abs = Math.min(this.shield, rem);
      this.shield -= abs;
      rem -= abs;
    }
    this.hp = Math.max(0, this.hp - rem);

    if (this.hp <= 0) {
      this.deaths += 1;
      this.scoreOmega += 1;
      this.killFeed = [`💥 ${attackerName} downed you`, ...this.killFeed].slice(0, 4);

      if (this.config.mode === 'drone_survival' || this.config.mode === 'boss_battle' || this.config.mode === 'mission') {
        this.finishMatch('loss');
      } else {
        // Respawn in multiplayer modes
        this.hp = this.maxHp;
        this.shield = this.maxShield;
        const limit = this.config.customRules?.scoreLimit || 12;
        if (this.scoreOmega >= limit) {
          this.finishMatch('loss');
        }
      }
    }
  }

  // -------------------- MAIN LOOP & RENDERING --------------------

  private loop = (now: number): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.loop);

    const minFrameDelta = this.settings.fpsLimit === 30 || this.settings.batterySaver ? 31 : 14;
    const dtMs = now - this.lastFrameMs;
    if (dtMs < minFrameDelta) return;

    this.lastFrameMs = now;
    const dt = Math.min(0.05, dtMs / 1000);
    this.fpsCounter = Math.round(this.fpsCounter * 0.85 + (1000 / Math.max(1, dtMs)) * 0.15);

    this.update(dt, now);
    this.render(now);

    if (now - this.lastHudPushMs > 95) {
      this.lastHudPushMs = now;
      this.pushHud(now);
    }
  };

  private update(dt: number, now: number): void {
    // Time check
    const elapsedSec = (now - this.startTimeMs) / 1000;
    if (elapsedSec >= this.timeLimitSec) {
      const outcome =
        this.config.mode === 'practice_range'
          ? 'win'
          : this.scoreAlpha > this.scoreOmega
          ? 'win'
          : this.scoreAlpha === this.scoreOmega
          ? 'draw'
          : 'loss';
      this.finishMatch(outcome);
      return;
    }

    // Continuous fire if held
    if (this.isFiringHeld) this.tryFire(now);

    // Reload completion
    if (this.reloading && now - this.reloadStartMs >= this.reloadDurationMs) {
      const stats = backend.getWeaponDamageWithUpgrades(this.getActiveWeaponId());
      this.ammoMap[this.activeSlot] = stats.ammoCapacity;
      this.reloading = false;
      this.reloadsCompleted += 1;
      if (this.config.mode === 'tutorial' && this.tutorialStep === 2) {
        this.tutorialStep = 3;
      }
    }

    // Recoil decay
    this.recoil = Math.max(0, this.recoil - dt * 6);

    // Shield passive recharge + Companion bonus
    const prof = backend.getProfile();
    const comp = COMPANIONS.find((c) => c.id === (prof?.active_companion || 'scout_orb')) || COMPANIONS[0];
    if (now - this.lastDamagedAt > 3600 && this.shield < this.maxShield) {
      this.shield = Math.min(this.maxShield, this.shield + (7 + comp.shieldRegenBonus * 2) * dt);
    }

    // Companion auto-fire assist
    if (!this.config.spectator && now >= this.companionNextShot && this.entities.length > 0) {
      const target = this.entities.find((e) => e.team !== 'alpha');
      if (target) {
        this.companionNextShot = now + comp.fireIntervalMs;
        const rect = this.canvas.getBoundingClientRect();
        const proj = this.project(target, rect.width, rect.height);
        if (proj.visible) {
          this.beams.push({
            x1: rect.width * 0.16,
            y1: rect.height * 0.34,
            x2: proj.x,
            y2: proj.y,
            color: comp.color,
            width: 2.2,
            expiresAt: now + 120,
          });
          this.damageEntity(target, comp.damagePerShot, false, now);
        }
      }
    }

    // Update entities & AI fire
    const rect = this.canvas.getBoundingClientRect();
    for (const e of this.entities) {
      if (now < e.stunUntil) continue;
      e.cloakPhase += dt * 2.4;

      if (!e.isRemotePlayer) {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        if (e.x > 1.35 || e.x < -1.35) e.vx *= -1;
        if (e.y > 0.42 || e.y < -0.42) e.vy *= -1;

        // Enemy fire
        if (e.type !== 'practice_target' && now >= e.nextShotAt) {
          e.nextShotAt = now + (e.isBoss ? 1450 : 2100) + Math.random() * 1400;
          const proj = this.project(e, rect.width, rect.height);
          if (proj.visible) {
            this.beams.push({
              x1: proj.x,
              y1: proj.y,
              x2: rect.width * (0.4 + Math.random() * 0.2),
              y2: rect.height * 0.92,
              color: e.color,
              width: e.isBoss ? 5 : 2.5,
              expiresAt: now + 160,
            });

            if (this.defenseCoreMaxHp > 0 && Math.random() < 0.45) {
              this.defenseCoreHp = Math.max(0, this.defenseCoreHp - (e.isBoss ? 25 : 14));
              if (this.defenseCoreHp <= 0) {
                this.finishMatch('loss');
                return;
              }
            } else {
              const dmg = e.isBoss ? 18 : e.type === 'heavy_shield_drone' ? 14 : 9;
              this.applyPlayerDamage(dmg, e.name);
            }
          }
        }
      }
    }

    // Update particles, beams, texts
    this.beams = this.beams.filter((b) => b.expiresAt > now);
    this.texts = this.texts.filter((t) => t.expiresAt > now);
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);

    // Periodic multiplayer position broadcast (~10 Hz)
    if (this.config.room && prof && now >= this.nextNetSyncMs) {
      this.nextNetSyncMs = now + 110;
      multiplayerSync.broadcast({
        type: 'state',
        senderId: prof.id,
        senderName: prof.username,
        payload: { x: -this.camYaw, y: this.camPitch, hp: Math.round(this.hp), shield: Math.round(this.shield) },
        ts: Date.now(),
      });
    }
  }

  private render(now: number): void {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, w, h);

    // Non-AR Practice Fallback holographic grid background ONLY when camera is unavailable
    if (!this.cameraActive) {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#040814');
      grad.addColorStop(0.55, '#0a162e');
      grad.addColorStop(1, '#060c18');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.14)';
      ctx.lineWidth = 1;
      const horizonY = h * 0.56 - this.camPitch * 140;
      for (let i = -8; i <= 8; i++) {
        const xOff = (i * 90 - this.camYaw * 240);
        ctx.beginPath();
        ctx.moveTo(w / 2 + xOff * 0.2, horizonY);
        ctx.lineTo(w / 2 + xOff * 2.2, h);
        ctx.stroke();
      }
      for (let r = 1; r <= 7; r++) {
        const y = horizonY + (h - horizonY) * Math.pow(r / 7, 1.7);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    // Transparent real-world cover zone indicators (estimated vision cover or ARCore depth)
    if (this.settings.showCoverOverlay && this.coverFrame && this.coverFrame.zones.length > 0) {
      const cellW = w / 5;
      const cellH = h / 3;
      for (const z of this.coverFrame.zones) {
        ctx.save();
        ctx.strokeStyle =
          z.type === 'wall_or_large_surface'
            ? 'rgba(0, 240, 255, 0.22)'
            : z.type === 'furniture_edge'
            ? 'rgba(250, 204, 21, 0.22)'
            : 'rgba(168, 85, 247, 0.2)';
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(z.col * cellW + 4, z.row * cellH + 4, cellW - 8, cellH - 8);
        ctx.restore();
      }
    }

    // AR Drone Scanner sweep effect
    if (now < this.scannerUntil) {
      const sweepY = ((now * 0.35) % h);
      ctx.fillStyle = 'rgba(192, 132, 252, 0.16)';
      ctx.fillRect(0, sweepY - 12, w, 24);
    }

    // Hologram decoy avatar
    if (now < this.decoyUntil) {
      const dx = w / 2 + (this.decoyX - this.camYaw) * (w * 0.55);
      const dy = h * 0.52;
      ctx.save();
      ctx.strokeStyle = '#ec4899';
      ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(dx, dy - 26, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeRect(dx - 16, dy - 10, 32, 46);
      ctx.fillStyle = '#fbcfe8';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DECOY', dx, dy - 46);
      ctx.restore();
    }

    // Render Defense Core if defense mission
    if (this.defenseCoreMaxHp > 0) {
      const coreX = w * 0.5;
      const coreY = h * 0.72;
      const pulse = 1 + Math.sin(now * 0.006) * 0.08;
      ctx.save();
      ctx.strokeStyle = '#00ffd5';
      ctx.fillStyle = 'rgba(0, 255, 213, 0.18)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(coreX, coreY, 26 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`RELAY ${Math.round(this.defenseCoreHp)}`, coreX, coreY + 4);
      ctx.restore();
    }

    // Render orbiting Companion Drone
    const prof = backend.getProfile();
    const comp = COMPANIONS.find((c) => c.id === (prof?.active_companion || 'scout_orb')) || COMPANIONS[0];
    const compX = w * 0.16 + Math.cos(now * 0.003) * 14;
    const compY = h * 0.34 + Math.sin(now * 0.004) * 10;
    ctx.save();
    ctx.fillStyle = comp.color;
    ctx.beginPath();
    ctx.arc(compX, compY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(compX, compY, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Render Enemies / Virtual Players (back-to-front)
    const sorted = [...this.entities].sort((a, b) => b.z - a.z);
    for (const e of sorted) {
      const proj = this.project(e, w, h);
      if (!proj.visible) continue;
      this.drawEntity(ctx, e, proj.x, proj.y, proj.r, now);
    }

    // Render Laser Beams
    for (const b of this.beams) {
      ctx.save();
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.width;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = this.settings.graphics === 'low' ? 0 : 12;
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      ctx.restore();
    }

    // Render Particles
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Render Floating Damage Numbers
    for (const ft of this.texts) {
      ctx.save();
      ctx.fillStyle = ft.color;
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 4;
      ctx.fillText(ft.text, ft.x, ft.y - (1 - (ft.expiresAt - now) / 700) * 26);
      ctx.restore();
    }

    // Render First-Person Energy Blaster Model
    if (!this.config.spectator) {
      this.drawBlasterOverlay(ctx, w, h, now);
    }

    // Render Custom Crosshair + Hitmarker
    this.drawCrosshair(ctx, w / 2, h / 2, now);

    // Temp Shield Border VFX
    if (now < this.tempShieldUntil) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.55)';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.restore();
    }

    // Damage Red/Colorblind Vignette
    if (now < this.damageFlashUntil) {
      const palette = COLORBLIND_PALETTES[this.settings.colorblindMode];
      ctx.save();
      ctx.strokeStyle = palette.damage;
      ctx.lineWidth = 18;
      ctx.globalAlpha = 0.55;
      ctx.strokeRect(0, 0, w, h);
      ctx.restore();
    }
  }

  private drawEntity(
    ctx: CanvasRenderingContext2D,
    e: Entity,
    x: number,
    y: number,
    r: number,
    now: number
  ): void {
    ctx.save();

    // Stealth Assassin shimmer unless scanned
    if (e.type === 'stealth_assassin' && now > this.scannerUntil) {
      ctx.globalAlpha = 0.28 + Math.abs(Math.sin(e.cloakPhase)) * 0.65;
    }

    // Slight translucency if behind estimated real-world cover
    const rect = this.canvas.getBoundingClientRect();
    if (this.isBehindEstimatedCover(x, y, rect.width, rect.height) && now > this.scannerUntil) {
      ctx.globalAlpha *= 0.62;
    }

    const color = now < e.hitFlashUntil ? '#ffffff' : e.color;

    // Outer tactical ring
    ctx.strokeStyle = color;
    ctx.lineWidth = e.isBoss ? 3.5 : 2.2;
    ctx.beginPath();
    if (e.isBoss) {
      // Hexagonal boss chassis
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + now * 0.001;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(10, 14, 28, 0.78)';
      ctx.fill();
      ctx.stroke();
    } else if (e.type === 'virtual_opponent') {
      // Futuristic armored AR striker silhouette
      ctx.fillStyle = 'rgba(10, 18, 36, 0.72)';
      ctx.beginPath();
      ctx.arc(x, y - r * 0.45, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(x - r * 0.46, y - r * 0.08, r * 0.92, r * 1.05, 10);
      ctx.fill();
      ctx.stroke();
    } else {
      // Drone hull
      ctx.fillStyle = 'rgba(9, 16, 32, 0.75)';
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Drone wings
      ctx.beginPath();
      ctx.moveTo(x - r * 1.4, y);
      ctx.lineTo(x - r * 0.7, y - r * 0.3);
      ctx.moveTo(x + r * 1.4, y);
      ctx.lineTo(x + r * 0.7, y - r * 0.3);
      ctx.stroke();
    }

    // Glowing precision core weakpoint
    ctx.fillStyle = now < e.stunUntil ? '#38bdf8' : '#facc15';
    ctx.beginPath();
    ctx.arc(x, y, Math.max(5, r * 0.26), 0, Math.PI * 2);
    ctx.fill();

    // Shield ring if active
    if (e.shield > 0) {
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.18, 0, Math.PI * 2 * (e.shield / Math.max(1, e.maxShield)));
      ctx.stroke();
    }

    // Nameplate & HP bar
    const barW = Math.max(46, r * 1.7);
    const barY = y - r - 18;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(x - barW / 2, barY, barW, 6);
    ctx.fillStyle = color;
    ctx.fillRect(x - barW / 2, barY, barW * (e.hp / Math.max(1, e.maxHp)), 6);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(now < e.stunUntil ? `${e.name} [EMP]` : e.name, x, barY - 4);

    ctx.restore();
  }

  private drawBlasterOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, now: number): void {
    const def = getWeaponById(this.getActiveWeaponId());
    const kick = this.recoil * 16;
    const bob = Math.sin(now * 0.004) * 3;
    const isLeft = this.settings.leftHanded;

    const drawSingle = (side: 'left' | 'right', offsetKick: number) => {
      const baseX = side === 'right' ? w * 0.78 : w * 0.22;
      const baseY = h * 0.92 + bob + offsetKick;
      ctx.save();
      ctx.translate(baseX, baseY);
      ctx.rotate(side === 'right' ? -0.18 : 0.18);

      // Sleek futuristic energy chassis
      ctx.fillStyle = '#111a2e';
      ctx.strokeStyle = def.beamColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -84, 48, 96, 10);
      ctx.fill();
      ctx.stroke();

      // Glowing energy core rail
      ctx.fillStyle = this.reloading ? '#facc15' : def.beamColor;
      ctx.fillRect(-6, -74, 12, 52);

      // Muzzle emitter glow on fire
      if (offsetKick > 6) {
        ctx.fillStyle = def.beamColor;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(0, -88, 16, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    if (def.id === 'dual_blasters') {
      drawSingle('left', this.dualToggle ? kick : kick * 0.25);
      drawSingle('right', this.dualToggle ? kick * 0.25 : kick);
    } else {
      drawSingle(isLeft ? 'left' : 'right', kick);
    }
  }

  private drawCrosshair(ctx: CanvasRenderingContext2D, cx: number, cy: number, now: number): void {
    const s = 14 * this.settings.crosshairSize;
    const color = this.settings.crosshairColor;
    const palette = COLORBLIND_PALETTES[this.settings.colorblindMode];

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;

    if (this.settings.crosshairStyle === 'cyber_dot') {
      ctx.beginPath();
      ctx.arc(cx, cy, 4 * this.settings.crosshairSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, s, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.settings.crosshairStyle === 'ring_pulse') {
      const r = s + this.recoil * 6;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.settings.crosshairStyle === 'chevron') {
      ctx.beginPath();
      ctx.moveTo(cx - s, cy + s * 0.5);
      ctx.lineTo(cx, cy - s * 0.4);
      ctx.lineTo(cx + s, cy + s * 0.5);
      ctx.stroke();
    } else {
      const gap = 5 + this.recoil * 5;
      ctx.beginPath();
      ctx.moveTo(cx - gap - s, cy);
      ctx.lineTo(cx - gap, cy);
      ctx.moveTo(cx + gap, cy);
      ctx.lineTo(cx + gap + s, cy);
      ctx.moveTo(cx, cy - gap - s);
      ctx.lineTo(cx, cy - gap);
      ctx.moveTo(cx, cy + gap);
      ctx.lineTo(cx, cy + gap + s);
      ctx.stroke();
    }

    // Hit marker X
    if (now < this.hitMarkerUntil) {
      ctx.strokeStyle = this.hitMarkerPrecision ? palette.precision : palette.hit;
      ctx.lineWidth = 2.6;
      const d = 8;
      ctx.beginPath();
      ctx.moveTo(cx - d - 4, cy - d - 4);
      ctx.lineTo(cx - 4, cy - 4);
      ctx.moveTo(cx + d + 4, cy - d - 4);
      ctx.lineTo(cx + 4, cy - 4);
      ctx.moveTo(cx - d - 4, cy + d + 4);
      ctx.lineTo(cx - 4, cy + 4);
      ctx.moveTo(cx + d + 4, cy + d + 4);
      ctx.lineTo(cx + 4, cy + 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  private project(e: Entity, w: number, h: number): { x: number; y: number; r: number; visible: boolean } {
    const relX = e.x - this.camYaw;
    const relY = e.y - this.camPitch;
    const fovScale = 10 / Math.max(3.5, e.z);
    const sx = w / 2 + relX * w * 0.58;
    const sy = h / 2 + relY * h * 0.62;
    const sr = Math.max(16, e.radius * fovScale);
    const visible = sx > -sr && sx < w + sr && sy > -sr && sy < h + sr;
    return { x: sx, y: sy, r: sr, visible };
  }

  private isBehindEstimatedCover(sx: number, sy: number, w: number, h: number): boolean {
    if (!this.coverFrame || this.coverFrame.zones.length === 0) return false;
    const col = Math.min(4, Math.max(0, Math.floor((sx / Math.max(1, w)) * 5)));
    const row = Math.min(2, Math.max(0, Math.floor((sy / Math.max(1, h)) * 3)));
    return this.coverFrame.zones.some((z) => z.col === col && z.row === row && z.confidence >= 0.62);
  }

  private spawnExplosion(x: number, y: number, color: string, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 140;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color,
        size: 2 + Math.random() * 3,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
      });
    }
  }

  private addText(x: number, y: number, text: string, color: string): void {
    this.texts.push({ x, y, text, color, expiresAt: performance.now() + 720 });
  }

  private pushHud(now: number): void {
    const wId = this.getActiveWeaponId();
    const def = getWeaponById(wId);
    const stats = backend.getWeaponDamageWithUpgrades(wId);
    const elapsed = (now - this.startTimeMs) / 1000;
    const remaining = Math.max(0, Math.ceil(this.timeLimitSec - elapsed));
    const acc = this.shotsFired > 0 ? Math.round((this.shotsHit / this.shotsFired) * 100) : 100;

    const boss = this.entities.find((e) => e.isBoss);
    const cooldowns: Record<string, number> = {};
    for (const a of ABILITIES) {
      cooldowns[a.id] = Math.max(0, Math.ceil(((this.abilityReadyAt[a.id] || 0) - now) / 1000));
    }

    const effects: string[] = [];
    if (now < this.tempShieldUntil) effects.push('🛡️ SHIELD');
    if (now < this.speedBoostUntil) effects.push('🚀 OVERCLOCK');
    if (now < this.scannerUntil) effects.push('📡 SCANNER');
    if (now < this.decoyUntil) effects.push('👤 DECOY');

    const tutorialSteps = [
      'Step 1/4: Move your phone or drag screen to aim across the room',
      'Step 2/4: Tap FIRE to hit the glowing drone core',
      'Step 3/4: Tap RELOAD to cycle your energy cell',
      'Step 4/4: Activate any Tactical Ability button!',
      'Tutorial Complete! Great work Striker!',
    ];

    let objectiveBanner = this.config.title;
    if (this.config.mission) {
      const m = this.config.mission;
      objectiveBanner = m.bossId
        ? `${m.objectiveText}`
        : `${m.objectiveText} (${this.kills}/${m.targetKills}${m.requiredReloads ? ` | Reloads ${this.reloadsCompleted}/${m.requiredReloads}` : ''})`;
    } else if (this.config.mode === 'drone_survival') {
      objectiveBanner = `WAVE ${this.wave} • ${this.entities.length} HOSTILES LEFT`;
    } else if (this.config.room) {
      objectiveBanner = `${this.config.room.game_mode.toUpperCase()} • ALPHA ${this.scoreAlpha} - ${this.scoreOmega} OMEGA`;
    }

    const arModeLabel =
      this.arMode === 'arcore_depth'
        ? 'ARCore + Depth Confirmed'
        : this.arMode === 'arcore_planes'
        ? 'ARCore Planes + Est. Cover'
        : this.arMode === 'estimated_vision'
        ? 'CameraX Compat + Est. Cover'
        : 'Non-AR Practice Arena';

    const coverStatus =
      this.arMode === 'practice_fallback'
        ? 'No Camera (Fallback Arena)'
        : this.coverFrame && this.coverFrame.centerCoverType !== 'clear'
        ? `Est. Cover: ${this.coverFrame.centerCoverType.replace(/_/g, ' ')} (${Math.round(this.coverFrame.centerCoverStrength * 100)}%)`
        : 'Line of Sight Clear';

    this.onHudUpdate({
      hp: Math.round(this.hp),
      maxHp: this.maxHp,
      shield: Math.round(this.shield),
      maxShield: this.maxShield,
      ammo: this.ammoMap[this.activeSlot],
      maxAmmo: stats.ammoCapacity,
      reloading: this.reloading,
      reloadProgress: this.reloading ? Math.min(1, (now - this.reloadStartMs) / Math.max(1, this.reloadDurationMs)) : 0,
      weaponName: def.name,
      weaponId: wId,
      activeSlot: this.activeSlot,
      kills: this.kills,
      deaths: this.deaths,
      accuracy: acc,
      timeRemainingSec: remaining,
      objectiveBanner,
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
      activeEffects: effects,
      killFeed: this.killFeed,
      arModeLabel,
      coverStatus,
      pingMs: multiplayerSync.getPingMs(),
      fps: this.fpsCounter,
      tutorialHint: this.config.mode === 'tutorial' ? tutorialSteps[this.tutorialStep] : undefined,
      spectator: Boolean(this.config.spectator),
    });
  }

  private finishMatch(outcome: 'win' | 'loss' | 'draw'): void {
    if (!this.running) return;
    this.stop(true);

    const durationSec = Math.max(1, Math.round((performance.now() - this.startTimeMs) / 1000));
    const acc = this.shotsFired > 0 ? (this.shotsHit / this.shotsFired) * 100 : 0;
    let stars = 0;
    if (outcome === 'win') {
      stars = 1;
      if (acc >= 45 && this.hp >= this.maxHp * 0.4) stars = 2;
      if (acc >= 62 && this.hp >= this.maxHp * 0.7) stars = 3;
    }

    const opponents =
      this.config.room?.participants
        .filter((p) => p.user_id !== backend.getProfile()?.id)
        .map((p) => ({
          id: p.user_id,
          username: p.username,
          kills: Math.floor(Math.random() * 6),
          deaths: Math.floor(Math.random() * 6),
          team: p.team,
        })) || [];

    this.onMatchComplete({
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
      waves_cleared: this.config.mode === 'drone_survival' ? Math.max(0, this.wave - 1) : 0,
      boss_defeated: this.bossDefeated,
      mission_stars: stars,
      ar_mode: this.arMode,
      opponents,
    });
  }
}
