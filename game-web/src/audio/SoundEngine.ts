// Mobeen Strike AR v5.1 — Studio Spatial Audio Engine (Original WAV Library + Spatial Panner + Synth Fallback)
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Loads & plays all 24 original studio WAV files (soundtracks, 8 weapon classes, reload Foley,
// footsteps, 4 vehicle engines, drone rotors, rain/wind ambience, victory stinger) with distance attenuation.

import type { WeaponDefinition } from '../types/game';

export type VoiceCalloutId =
  | 'voice_enemy_spotted'
  | 'voice_taking_fire'
  | 'voice_reloading'
  | 'voice_cover_me'
  | 'voice_need_backup'
  | 'voice_moving'
  | 'voice_enemy_down'
  | 'voice_player_eliminated'
  | 'voice_team_move'
  | 'voice_victory'
  | 'voice_defeat'
  | 'voice_low_health'
  | 'voice_reload_alert'
  | 'voice_enemy_detected';

export type StudioAudioId =
  | 'music_menu_theme'
  | 'music_mission_stealth'
  | 'music_mission_combat'
  | 'music_boss_reckoning'
  | 'sfx_weapon_pistol'
  | 'sfx_weapon_deagle'
  | 'sfx_weapon_rifle'
  | 'sfx_weapon_m4'
  | 'sfx_weapon_ak47'
  | 'sfx_weapon_scar'
  | 'sfx_weapon_smg'
  | 'sfx_weapon_uzi'
  | 'sfx_weapon_mp5'
  | 'sfx_weapon_p90'
  | 'sfx_weapon_shotgun'
  | 'sfx_weapon_sniper'
  | 'sfx_weapon_lmg'
  | 'sfx_weapon_rpg'
  | 'sfx_weapon_suppressed'
  | 'sfx_dry_fire'
  | 'sfx_reload_mag'
  | 'sfx_reload_bolt'
  | 'sfx_reload_shotgun'
  | 'sfx_coin_pickup'
  | 'sfx_explosion_heavy'
  | 'sfx_footstep_tactical'
  | 'sfx_vehicle_jeep'
  | 'sfx_vehicle_sports'
  | 'sfx_vehicle_boat'
  | 'sfx_vehicle_heli'
  | 'sfx_drone_rotor'
  | 'sfx_ambience_rain'
  | 'sfx_ambience_wind'
  | 'sfx_stinger_victory'
  | 'sfx_incendiary'
  | 'sfx_smoke_hiss'
  | 'sfx_beacon_ping'
  | 'sfx_armor_break'
  | 'ambience_mountain_wind'
  | 'ambience_river_waterfall'
  | 'ambience_rain_storm'
  | 'sfx_melee_slash'
  | 'sfx_uav_turbine'
  | 'sfx_flashlight_click'
  | 'sfx_objective_complete'
  | 'music_northern_ops_theme'
  | 'music_startup_cinematic'
  | 'music_lobby_ambient'
  | 'music_campaign_briefing'
  | 'sfx_drone_deploy'
  | 'sfx_drone_lock'
  | 'sfx_drone_strike'
  | 'sfx_drone_recall'
  | VoiceCalloutId;

export const ALL_VOICE_CALLOUTS: VoiceCalloutId[] = [
  'voice_enemy_spotted',
  'voice_taking_fire',
  'voice_reloading',
  'voice_cover_me',
  'voice_need_backup',
  'voice_moving',
  'voice_enemy_down',
  'voice_player_eliminated',
  'voice_team_move',
  'voice_victory',
  'voice_defeat',
  'voice_low_health',
  'voice_reload_alert',
  'voice_enemy_detected',
];

export const ALL_STUDIO_AUDIO: StudioAudioId[] = [
  'music_menu_theme',
  'music_mission_stealth',
  'music_mission_combat',
  'music_boss_reckoning',
  'sfx_weapon_pistol',
  'sfx_weapon_deagle',
  'sfx_weapon_rifle',
  'sfx_weapon_m4',
  'sfx_weapon_ak47',
  'sfx_weapon_scar',
  'sfx_weapon_smg',
  'sfx_weapon_uzi',
  'sfx_weapon_mp5',
  'sfx_weapon_p90',
  'sfx_weapon_shotgun',
  'sfx_weapon_sniper',
  'sfx_weapon_lmg',
  'sfx_weapon_rpg',
  'sfx_weapon_suppressed',
  'sfx_dry_fire',
  'sfx_reload_mag',
  'sfx_reload_bolt',
  'sfx_reload_shotgun',
  'sfx_coin_pickup',
  'sfx_explosion_heavy',
  'sfx_footstep_tactical',
  'sfx_vehicle_jeep',
  'sfx_vehicle_sports',
  'sfx_vehicle_boat',
  'sfx_vehicle_heli',
  'sfx_drone_rotor',
  'sfx_ambience_rain',
  'sfx_ambience_wind',
  'sfx_stinger_victory',
  'sfx_incendiary',
  'sfx_smoke_hiss',
  'sfx_beacon_ping',
  'sfx_armor_break',
  'ambience_mountain_wind',
  'ambience_river_waterfall',
  'ambience_rain_storm',
  'sfx_melee_slash',
  'sfx_uav_turbine',
  'sfx_flashlight_click',
  'sfx_objective_complete',
  'music_northern_ops_theme',
  'music_startup_cinematic',
  'music_lobby_ambient',
  'music_campaign_briefing',
  'sfx_drone_deploy',
  'sfx_drone_lock',
  'sfx_drone_strike',
  'sfx_drone_recall',
  ...ALL_VOICE_CALLOUTS,
];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterVolume = 0.85;
  private sfxVolume = 0.9;
  private musicVolume = 0.28;
  private voiceVolume = 0.85;
  private muted = false;
  private indoorMode = false;

  private bufferCache = new Map<StudioAudioId, AudioBuffer>();
  private loadingBuffers = new Map<StudioAudioId, Promise<AudioBuffer | null>>();

  private musicSource: AudioBufferSourceNode | null = null;
  private musicGain: GainNode | null = null;
  private currentMusicId: StudioAudioId | null = null;

  private weatherSource: AudioBufferSourceNode | null = null;
  private weatherGain: GainNode | null = null;
  private currentWeatherId: StudioAudioId | null = null;

  private vehicleSource: AudioBufferSourceNode | null = null;
  private vehicleGain: GainNode | null = null;
  private currentVehicleId: StudioAudioId | null = null;

  private lastDroneBuzzMs = 0;
  private lastVoiceMs = 0;

  playVoiceCallout(id: VoiceCalloutId, force = false): void {
    if (this.muted || this.voiceVolume <= 0.01) return;
    const now = performance.now();
    if (!force && now - this.lastVoiceMs < 2400) return;
    this.lastVoiceMs = now;
    const vol = Math.max(0.2, this.voiceVolume * 0.95);
    if (!this.playBufferOneShot(id, vol, 0)) {
      void this.loadBuffer(id).then((buf) => {
        if (buf && !this.muted) this.playBufferOneShot(id, vol, 0);
      });
    }
  }

  playEquipmentFoley(id: 'sfx_incendiary' | 'sfx_smoke_hiss' | 'sfx_beacon_ping' | 'sfx_armor_break', pan = 0): void {
    if (!this.playBufferOneShot(id, 0.85, pan)) {
      void this.loadBuffer(id).then((buf) => {
        if (buf && !this.muted) this.playBufferOneShot(id, 0.85, pan);
      });
    }
  }

  configure(master: number, sfx: number, music: number, voice = this.voiceVolume): void {
    this.masterVolume = Math.max(0, Math.min(1, master));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.musicVolume = Math.max(0, Math.min(1, music));
    this.voiceVolume = Math.max(0, Math.min(1, voice));
    if (this.musicGain && this.ctx) {
      const target = this.muted ? 0 : this.masterVolume * this.musicVolume * 0.42;
      this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
    }
    if (this.weatherGain && this.ctx) {
      const target = this.muted ? 0 : this.masterVolume * this.sfxVolume * 0.22;
      this.weatherGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
    }
    if (this.vehicleGain && this.ctx) {
      const target = this.muted ? 0 : this.masterVolume * this.sfxVolume * 0.28;
      this.vehicleGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.configure(this.masterVolume, this.sfxVolume, this.musicVolume, this.voiceVolume);
  }

  setIndoorAcoustics(indoor: boolean): void {
    this.indoorMode = indoor;
  }

  /** Unlock WebAudio on the user's first touch/click/key gesture (Android WebView & mobile Safari/Chrome safe) */
  unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    try {
      // Play 1-sample silent buffer to unlock iOS/Android WebView audio hardware channel immediately
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
    this.preloadCoreSfx();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private gain(): number {
    if (this.muted) return 0;
    return this.masterVolume * this.sfxVolume;
  }

  private async loadBuffer(id: StudioAudioId): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(id);
    if (cached) return cached;
    const ctx = this.ensureContext();
    if (!ctx || typeof fetch === 'undefined') return null;

    let pending = this.loadingBuffers.get(id);
    if (!pending) {
      pending = fetch(`audio/${id}.wav`)
        .then((r) => (r.ok ? r.arrayBuffer() : null))
        .then((ab) => (ab ? ctx.decodeAudioData(ab.slice(0)) : null))
        .then((decoded) => {
          if (decoded) {
            this.bufferCache.set(id, decoded);
          } else {
            // Never permanently cache a failed fetch/decode so transient network or suspended decode retries cleanly
            this.loadingBuffers.delete(id);
          }
          return decoded;
        })
        .catch(() => {
          this.loadingBuffers.delete(id);
          return null;
        });
      this.loadingBuffers.set(id, pending);
    }
    return pending;
  }

  /** Pre-loads essential weapon, dry-fire, reload, impact, footstep & drone samples on user gesture */
  preloadCoreSfx(): void {
    const core: StudioAudioId[] = [
      'sfx_weapon_pistol',
      'sfx_weapon_deagle',
      'sfx_weapon_m4',
      'sfx_weapon_rifle',
      'sfx_weapon_ak47',
      'sfx_weapon_scar',
      'sfx_weapon_smg',
      'sfx_weapon_mp5',
      'sfx_weapon_uzi',
      'sfx_weapon_p90',
      'sfx_weapon_shotgun',
      'sfx_weapon_sniper',
      'sfx_weapon_lmg',
      'sfx_weapon_rpg',
      'sfx_weapon_suppressed',
      'sfx_melee_slash',
      'sfx_dry_fire',
      'sfx_reload_mag',
      'sfx_reload_bolt',
      'sfx_reload_shotgun',
      'sfx_explosion_heavy',
      'sfx_footstep_tactical',
      'sfx_drone_rotor',
      'sfx_drone_deploy',
      'sfx_drone_lock',
      'sfx_drone_strike',
      'sfx_drone_recall',
      'sfx_flashlight_click',
      'sfx_armor_break',
    ];
    for (const id of core) void this.loadBuffer(id);
  }

  /** Play realistic surface bullet impact foley (concrete/wall ricochet, armor plate clang, or body thud) */
  playBulletImpact(surface: 'wall' | 'armor' | 'body' = 'wall', pan = 0, distanceMeters = 0): void {
    if (surface === 'armor') {
      if (this.playBufferOneShot('sfx_armor_break', 0.42, pan, distanceMeters, 1.15)) return;
      this.playFilteredBurst(0.06, 2800, 0.22, pan, 0, 0.22, 2.2);
    } else if (surface === 'body') {
      this.playLowPunch(165, 58, 0.055, 0.24, pan);
      this.playFilteredBurst(0.045, 980, 0.16, pan, 0, 0.25);
    } else {
      this.playFilteredBurst(0.055, 2200, 0.18, pan, 0, 0.22, 1.8);
      this.playLowPunch(240, 90, 0.04, 0.14, pan);
    }
  }

  private connectSpatialOutput(ctx: AudioContext, node: AudioNode, pan = 0, distanceMeters = 0): void {
    let last: AudioNode = node;
    if (distanceMeters > 4) {
      const atten = ctx.createGain();
      const factor = Math.max(0.12, 1 / (1 + (distanceMeters - 4) * 0.045));
      atten.gain.setValueAtTime(factor, ctx.currentTime);
      last.connect(atten);
      last = atten;
    }
    if (this.indoorMode) {
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(2800, ctx.currentTime);
      last.connect(lowpass);
      last = lowpass;
    }
    if (typeof ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.02) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), ctx.currentTime);
      last.connect(panner);
      panner.connect(ctx.destination);
    } else {
      last.connect(ctx.destination);
    }
  }

  private playBufferOneShot(id: StudioAudioId, volume: number, pan = 0, distanceMeters = 0, rate = 1): boolean {
    const ctx = this.ensureContext();
    const vol = this.gain() * volume;
    if (!ctx || vol <= 0.004) return false;
    const buf = this.bufferCache.get(id);
    if (!buf) {
      void this.loadBuffer(id);
      return false;
    }
    const triggerStart = () => {
      try {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = rate;
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, ctx.currentTime);
        src.connect(g);
        this.connectSpatialOutput(ctx, g, pan, distanceMeters);
        src.start(ctx.currentTime);
      } catch {
        // ignore audio context teardown race
      }
    };
    if (ctx.state === 'suspended') {
      ctx.resume().then(triggerStart).catch(() => {});
    } else {
      triggerStart();
    }
    return true;
  }

  /** Play looping original studio soundtrack (Menu, Lobby, Briefing, Stealth, Combat, Northern Ops, or Boss Reckoning) */
  playMusicTrack(
    id:
      | 'music_menu_theme'
      | 'music_lobby_ambient'
      | 'music_campaign_briefing'
      | 'music_mission_stealth'
      | 'music_mission_combat'
      | 'music_boss_reckoning'
      | 'music_northern_ops_theme'
  ): void {
    if (this.currentMusicId === id && this.musicSource) return;
    this.stopMusic();
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.currentMusicId = id;
    void this.loadBuffer(id).then((buf) => {
      if (!buf || this.currentMusicId !== id || !this.ctx) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(this.muted ? 0 : this.masterVolume * this.musicVolume * 0.42, this.ctx.currentTime);
      src.connect(g);
      g.connect(this.ctx.destination);
      src.start(this.ctx.currentTime);
      this.musicSource = src;
      this.musicGain = g;
    });
  }

  stopMusic(): void {
    this.currentMusicId = null;
    try { this.musicSource?.stop(); } catch { /* ignore */ }
    this.musicSource = null;
    this.musicGain = null;
  }

  /** Play looping rainstorm or alpine wind environmental ambience */
  setWeatherAmbience(mode: 'none' | 'rain' | 'wind'): void {
    const id: StudioAudioId | null = mode === 'rain' ? 'sfx_ambience_rain' : mode === 'wind' ? 'sfx_ambience_wind' : null;
    if (this.currentWeatherId === id) return;
    try { this.weatherSource?.stop(); } catch { /* ignore */ }
    this.weatherSource = null;
    this.weatherGain = null;
    this.currentWeatherId = id;
    if (!id) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    void this.loadBuffer(id).then((buf) => {
      if (!buf || this.currentWeatherId !== id || !this.ctx) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(this.muted ? 0 : this.masterVolume * this.sfxVolume * 0.22, this.ctx.currentTime);
      src.connect(g);
      g.connect(this.ctx.destination);
      src.start(this.ctx.currentTime);
      this.weatherSource = src;
      this.weatherGain = g;
    });
  }

  /** Play & pitch-modulate realistic vehicle engine / helicopter rotor loop */
  setVehicleEngine(kind: 'none' | 'jeep' | 'sports' | 'boat' | 'heli', speedRatio = 0): void {
    const id: StudioAudioId | null =
      kind === 'none' ? null
      : kind === 'sports' ? 'sfx_vehicle_sports'
      : kind === 'boat' ? 'sfx_vehicle_boat'
      : kind === 'heli' ? 'sfx_vehicle_heli'
      : 'sfx_vehicle_jeep';

    if (id && this.currentVehicleId === id && this.vehicleSource && this.ctx) {
      const pitch = 0.85 + Math.min(1.2, Math.abs(speedRatio)) * 0.72;
      this.vehicleSource.playbackRate.setTargetAtTime(pitch, this.ctx.currentTime, 0.08);
      return;
    }

    if (this.currentVehicleId !== id) {
      try { this.vehicleSource?.stop(); } catch { /* ignore */ }
      this.vehicleSource = null;
      this.vehicleGain = null;
      this.currentVehicleId = id;
      if (!id) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      void this.loadBuffer(id).then((buf) => {
        if (!buf || this.currentVehicleId !== id || !this.ctx) return;
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(this.muted ? 0 : this.masterVolume * this.sfxVolume * 0.28, this.ctx.currentTime);
        src.connect(g);
        g.connect(this.ctx.destination);
        src.start(this.ctx.currentTime);
        this.vehicleSource = src;
        this.vehicleGain = g;
      });
    }
  }

  private playFilteredBurst(
    durationSec: number,
    filterHz: number,
    volume: number,
    pan = 0,
    delay = 0,
    decayFactor = 0.34,
    q = 1.1
  ): void {
    const ctx = this.ensureContext();
    const vol = this.gain() * volume;
    if (!ctx || vol <= 0.004) return;
    const now = ctx.currentTime + delay;
    const frames = Math.max(256, Math.floor(ctx.sampleRate * durationSec));
    const buf = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < frames; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (frames * decayFactor));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(this.indoorMode ? filterHz * 0.86 : filterHz, now);
    filter.Q.setValueAtTime(this.indoorMode ? q * 1.35 : q, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    src.connect(filter);
    filter.connect(g);
    this.connectSpatialOutput(ctx, g, pan, 0);
    src.start(now);
    src.stop(now + durationSec + 0.015);
  }

  private playLowPunch(startHz: number, endHz: number, durationSec: number, volume: number, pan = 0): void {
    const ctx = this.ensureContext();
    const vol = this.gain() * volume;
    if (!ctx || vol <= 0.004) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(startHz, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(28, endHz), now + durationSec);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(g);
    this.connectSpatialOutput(ctx, g, pan, 0);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  /** Resolve exact realistic firing WAV per individual weapon ID & suppressor state */
  resolveWeaponFireAudio(type: WeaponDefinition['soundType'], weaponId?: string, suppressed = false): StudioAudioId {
    if (suppressed && type !== 'rpg' && type !== 'shotgun') return 'sfx_weapon_suppressed';
    switch (weaponId) {
      case 'm4a1':
      case 'm16_tactical':
      case 'g36':
      case 'aug':
      case 'famas':
      case 'vanguard_plasma':
      case 'helios_carbine':
        return 'sfx_weapon_m4';
      case 'ak_47':
      case 'ak_74':
        return 'sfx_weapon_ak47';
      case 'scar_l':
      case 'mk14_dmr':
        return 'sfx_weapon_scar';
      case 'uzi':
      case 'glock_18':
        return 'sfx_weapon_uzi';
      case 'mp5':
      case 'mp7':
      case 'mp7_suppressed':
      case 'vector':
      case 'ump45':
      case 'hyperion_smg':
        return weaponId === 'mp7_suppressed' ? 'sfx_weapon_suppressed' : 'sfx_weapon_mp5';
      case 'p90':
        return 'sfx_weapon_p90';
      case 'desert_eagle':
      case 'revolver_357':
      case 'mythic_eclipse':
        return 'sfx_weapon_deagle';
      case 'usp':
        return 'sfx_weapon_suppressed';
      case 'm870_shotgun':
      case 'spas_12':
      case 'aa12_autoshotgun':
      case 'nova_scatter':
        return 'sfx_weapon_shotgun';
      case 'awm_sniper':
      case 'svd_semi_sniper':
      case 'spectre_precision':
        return 'sfx_weapon_sniper';
      case 'm249_lmg':
      case 'titan_cannon':
        return 'sfx_weapon_lmg';
      case 'rpg_7':
      case 'mgl_40':
      case 'at4_launcher':
        return 'sfx_weapon_rpg';
      case 'combat_knife':
      case 'karambit_tactical':
      case 'tactical_tomahawk':
      case 'carbon_katana':
        return 'sfx_melee_slash';
      default: {
        const wavMap: Record<WeaponDefinition['soundType'], StudioAudioId> = {
          pistol: 'sfx_weapon_pistol',
          rifle: 'sfx_weapon_m4',
          smg: 'sfx_weapon_mp5',
          shotgun: 'sfx_weapon_shotgun',
          sniper: 'sfx_weapon_sniper',
          cannon: 'sfx_weapon_lmg',
          dual: 'sfx_weapon_deagle',
          rpg: 'sfx_weapon_rpg',
          melee: 'sfx_melee_slash',
        };
        return wavMap[type] || 'sfx_weapon_m4';
      }
    }
  }

  playFlashlightClick(): void {
    if (!this.playBufferOneShot('sfx_flashlight_click', 0.6)) {
      void this.loadBuffer('sfx_flashlight_click');
      this.playUiClick();
    }
  }

  playObjectiveComplete(): void {
    if (!this.playBufferOneShot('sfx_objective_complete', 0.78)) {
      void this.loadBuffer('sfx_objective_complete');
      this.playUiClick();
    }
  }

  /** Distinct realistic firing audio per weapon model using loaded studio WAV samples + synth fallback */
  playWeaponFire(
    type: WeaponDefinition['soundType'],
    pan = 0,
    distanceMeters = 0,
    weaponId?: string,
    suppressed = false
  ): void {
    const audioId = this.resolveWeaponFireAudio(type, weaponId, suppressed);
    const rate = 0.97 + Math.random() * 0.06;
    if (this.playBufferOneShot(audioId, type === 'rpg' ? 0.92 : suppressed ? 0.52 : 0.72, pan, distanceMeters, rate)) {
      return;
    }
    void this.loadBuffer(audioId);
    // Immediate zero-latency procedural fallback while WAV buffer finishes decoding
    switch (type) {
      case 'melee':
        this.playFilteredBurst(0.14, 2400, 0.36, pan, 0, 0.22);
        break;
      case 'pistol':
        this.playLowPunch(220, 62, 0.075, 0.34, pan);
        this.playFilteredBurst(0.095, 1950, 0.38, pan, 0, 0.26);
        break;
      case 'rifle':
        this.playLowPunch(195, 48, 0.105, 0.42, pan);
        this.playFilteredBurst(0.13, 1380, 0.46, pan, 0, 0.28);
        break;
      case 'smg':
        this.playLowPunch(250, 75, 0.058, 0.28, pan);
        this.playFilteredBurst(0.068, 2250, 0.33, pan, 0, 0.25);
        break;
      case 'shotgun':
        this.playLowPunch(155, 34, 0.22, 0.56, pan);
        this.playFilteredBurst(0.25, 760, 0.62, pan, 0, 0.35, 0.75);
        break;
      case 'sniper':
        this.playLowPunch(180, 36, 0.26, 0.54, pan);
        this.playFilteredBurst(0.28, 1650, 0.56, pan, 0, 0.32, 0.85);
        break;
      case 'cannon':
        this.playLowPunch(130, 30, 0.32, 0.58, pan);
        this.playFilteredBurst(0.32, 540, 0.6, pan, 0, 0.38, 0.7);
        break;
      case 'rpg':
        this.playLowPunch(98, 28, 0.38, 0.72, pan);
        this.playFilteredBurst(0.85, 620, 0.64, pan, 0.04, 0.48, 0.65);
        break;
      case 'dual':
        this.playLowPunch(235, 68, 0.075, 0.32, pan);
        this.playFilteredBurst(0.085, 2050, 0.36, pan, 0, 0.25);
        break;
    }
  }

  playDryFire(): void {
    if (this.playBufferOneShot('sfx_dry_fire', 0.55, 0, 0, 1.0)) return;
    void this.loadBuffer('sfx_dry_fire');
    this.playFilteredBurst(0.035, 3200, 0.22, 0, 0, 0.22);
  }

  playShotgunReload(): void {
    if (this.playBufferOneShot('sfx_reload_shotgun', 0.65, 0, 0, 1.0)) return;
    void this.loadBuffer('sfx_reload_shotgun');
    this.playFilteredBurst(0.09, 1750, 0.28, 0, 0, 0.28);
  }

  playCoinPickup(): void {
    if (this.playBufferOneShot('sfx_coin_pickup', 0.7, 0, 0, 1.0)) return;
    void this.loadBuffer('sfx_coin_pickup');
    this.playLowPunch(1320, 1980, 0.14, 0.22);
  }

  playFootstep(sprinting: boolean, pan = 0, distanceMeters = 0): void {
    if (this.playBufferOneShot('sfx_footstep_tactical', sprinting ? 0.32 : 0.2, pan, distanceMeters, sprinting ? 1.15 : 0.92)) {
      return;
    }
    const hz = this.indoorMode ? (sprinting ? 410 : 300) : sprinting ? 520 : 360;
    this.playFilteredBurst(sprinting ? 0.07 : 0.055, hz, sprinting ? 0.16 : 0.095, pan, 0, 0.35);
  }

  playJump(): void {
    this.playFilteredBurst(0.09, 420, 0.15, 0, 0, 0.4);
  }

  playLanding(): void {
    this.playLowPunch(115, 42, 0.09, 0.24);
    this.playFilteredBurst(0.1, 310, 0.2, 0, 0, 0.35);
  }

  playWeaponSwitch(): void {
    if (this.playBufferOneShot('sfx_reload_mag', 0.34, 0, 0, 1.25)) return;
    this.playFilteredBurst(0.05, 2400, 0.16, 0, 0, 0.3);
  }

  playMagOut(): void {
    if (this.playBufferOneShot('sfx_reload_mag', 0.45, 0, 0, 0.92)) return;
    this.playFilteredBurst(0.06, 2600, 0.2, 0, 0, 0.28);
  }

  playMagIn(): void {
    if (this.playBufferOneShot('sfx_reload_mag', 0.52, 0, 0, 1.12)) return;
    this.playLowPunch(210, 95, 0.05, 0.22);
  }

  playBoltRack(): void {
    if (this.playBufferOneShot('sfx_reload_bolt', 0.54, 0, 0, 1.0)) return;
    this.playFilteredBurst(0.065, 3100, 0.22, 0, 0, 0.3);
  }

  playHit(precision: boolean, pan = 0): void {
    this.playLowPunch(precision ? 310 : 185, 85, 0.045, precision ? 0.22 : 0.16, pan);
    this.playFilteredBurst(0.04, precision ? 2900 : 1450, precision ? 0.22 : 0.14, pan, 0, 0.25);
  }

  playKill(): void {
    this.playLowPunch(170, 58, 0.11, 0.26);
    this.playFilteredBurst(0.065, 2200, 0.2, 0, 0.03, 0.28);
  }

  playExplosion(pan = 0, distanceMeters = 0): void {
    if (this.playBufferOneShot('sfx_explosion_heavy', 0.78, pan, distanceMeters, 0.95 + Math.random() * 0.12)) return;
    this.playLowPunch(110, 26, 0.36, 0.55, pan);
    this.playFilteredBurst(0.42, 440, 0.52, pan, 0, 0.45, 0.65);
  }

  playDroneRotor(pan = 0, heavy = false, distanceMeters = 8): void {
    const now = performance.now();
    if (now - this.lastDroneBuzzMs < 950) return;
    this.lastDroneBuzzMs = now;
    if (this.playBufferOneShot('sfx_drone_rotor', heavy ? 0.26 : 0.18, pan, distanceMeters, heavy ? 0.75 : 1.15)) return;
    this.playFilteredBurst(0.24, heavy ? 210 : 380, heavy ? 0.09 : 0.06, pan, 0, 0.85, 3.2);
  }

  playReload(): void {
    this.playMagOut();
  }

  playAbility(): void {
    this.playFilteredBurst(0.14, 1500, 0.22, 0, 0, 0.4);
    this.playLowPunch(280, 120, 0.14, 0.18);
  }

  playDamage(pan = 0): void {
    this.playLowPunch(140, 52, 0.14, 0.32, pan);
    this.playFilteredBurst(0.1, 680, 0.24, pan, 0, 0.35);
  }

  playUiClick(): void {
    this.playFilteredBurst(0.025, 2600, 0.08, 0, 0, 0.25);
  }

  playVictoryStinger(): void {
    if (this.playBufferOneShot('sfx_stinger_victory', 0.62, 0, 0, 1.0)) return;
    this.playStartupChord();
  }

  playStartupCinematic(): void {
    this.preloadCoreSfx();
    if (!this.playBufferOneShot('music_startup_cinematic', 0.85, 0)) {
      void this.loadBuffer('music_startup_cinematic').then((buf) => {
        if (buf && !this.muted) this.playBufferOneShot('music_startup_cinematic', 0.85, 0);
      });
    }
  }

  playLobbySoundtrack(): void {
    this.preloadCoreSfx();
    this.playMusicTrack('music_lobby_ambient');
  }

  playCampaignBriefingMusic(): void {
    this.playMusicTrack('music_campaign_briefing');
  }

  playDroneDeploy(): void {
    if (!this.playBufferOneShot('sfx_drone_deploy', 0.8, 0)) {
      void this.loadBuffer('sfx_drone_deploy').then((b) => { if (b && !this.muted) this.playBufferOneShot('sfx_drone_deploy', 0.8, 0); });
    }
  }

  playDroneLock(): void {
    if (!this.playBufferOneShot('sfx_drone_lock', 0.78, 0)) {
      void this.loadBuffer('sfx_drone_lock').then((b) => { if (b && !this.muted) this.playBufferOneShot('sfx_drone_lock', 0.78, 0); });
    }
  }

  playDroneStrike(): void {
    if (!this.playBufferOneShot('sfx_drone_strike', 0.88, 0)) {
      void this.loadBuffer('sfx_drone_strike').then((b) => { if (b && !this.muted) this.playBufferOneShot('sfx_drone_strike', 0.88, 0); });
    }
  }

  playDroneRecall(): void {
    if (!this.playBufferOneShot('sfx_drone_recall', 0.76, 0)) {
      void this.loadBuffer('sfx_drone_recall').then((b) => { if (b && !this.muted) this.playBufferOneShot('sfx_drone_recall', 0.76, 0); });
    }
  }

  playStartupChord(): void {
    this.preloadCoreSfx();
    this.playMusicTrack('music_lobby_ambient');
  }

  startAmbientPulse(track: 'music_mission_stealth' | 'music_mission_combat' | 'music_boss_reckoning' | 'music_northern_ops_theme' = 'music_mission_combat'): void {
    this.preloadCoreSfx();
    this.playMusicTrack(track);
  }

  stopAmbientPulse(): void {
    this.stopMusic();
    this.setWeatherAmbience('none');
    this.setVehicleEngine('none');
  }
}

export const soundEngine = new SoundEngine();
