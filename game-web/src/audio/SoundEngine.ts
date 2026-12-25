// Mobeen Strike AR — Realistic Tactical Spatial WebAudio Engine (v4.0)
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production
// Zero repetitive "ding ding" beeps. Distinct ballistic weapon profiles, mechanical reload & switch sounds,
// indoor/outdoor acoustic filtering, directional stereo panning, footsteps, jump/landing, and rotor buzz.

import type { WeaponDefinition } from '../types/game';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterVolume = 0.85;
  private sfxVolume = 0.9;
  private musicVolume = 0.25;
  private voiceVolume = 0.8;
  private muted = false;
  private indoorMode = false;
  private ambientNode: AudioBufferSourceNode | null = null;
  private ambientGain: GainNode | null = null;
  private lastDroneBuzzMs = 0;

  configure(master: number, sfx: number, music: number, voice = this.voiceVolume): void {
    this.masterVolume = Math.max(0, Math.min(1, master));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.musicVolume = Math.max(0, Math.min(1, music));
    this.voiceVolume = Math.max(0, Math.min(1, voice));
    if (this.ambientGain && this.ctx) {
      const target = this.muted ? 0 : this.masterVolume * this.musicVolume * 0.045;
      this.ambientGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ambientGain && this.ctx) {
      const target = muted ? 0 : this.masterVolume * this.musicVolume * 0.045;
      this.ambientGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  setIndoorAcoustics(indoor: boolean): void {
    this.indoorMode = indoor;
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

  private connectOutput(ctx: AudioContext, node: AudioNode, pan = 0): void {
    if (typeof ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.02) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), ctx.currentTime);
      node.connect(panner);
      panner.connect(ctx.destination);
    } else {
      node.connect(ctx.destination);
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
    // Subtle indoor acoustics: tighter low-mid resonance inside buildings
    filter.frequency.setValueAtTime(this.indoorMode ? filterHz * 0.86 : filterHz, now);
    filter.Q.setValueAtTime(this.indoorMode ? q * 1.35 : q, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    src.connect(filter);
    filter.connect(g);
    this.connectOutput(ctx, g, pan);
    src.start(now);
    src.stop(now + durationSec + 0.015);

    // Subtle short early reflection tail when indoors
    if (this.indoorMode && volume >= 0.25 && delay === 0) {
      this.playFilteredBurst(durationSec * 0.9, filterHz * 0.68, volume * 0.24, pan * 0.5, 0.048, 0.45, 0.9);
    }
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
    this.connectOutput(ctx, g, pan);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  /** Distinct realistic firing audio per weapon class (fires ONLY when triggered, never loops) */
  playWeaponFire(type: WeaponDefinition['soundType'], pan = 0): void {
    switch (type) {
      case 'pistol':
        this.playLowPunch(220, 62, 0.075, 0.34, pan);
        this.playFilteredBurst(0.095, 1950, 0.38, pan, 0, 0.26);
        this.playFilteredBurst(0.045, 3600, 0.16, pan, 0.025, 0.3); // slide snap
        break;
      case 'rifle':
        this.playLowPunch(195, 48, 0.105, 0.42, pan);
        this.playFilteredBurst(0.13, 1380, 0.46, pan, 0, 0.28);
        this.playFilteredBurst(0.055, 3100, 0.18, pan, 0.02, 0.25); // bolt cycling clack
        break;
      case 'smg':
        this.playLowPunch(250, 75, 0.058, 0.28, pan);
        this.playFilteredBurst(0.068, 2250, 0.33, pan, 0, 0.25);
        break;
      case 'shotgun':
        this.playLowPunch(155, 34, 0.22, 0.56, pan);
        this.playFilteredBurst(0.25, 760, 0.62, pan, 0, 0.35, 0.75);
        this.playFilteredBurst(0.11, 2100, 0.26, pan, 0.015, 0.3);
        break;
      case 'sniper':
        this.playLowPunch(180, 36, 0.26, 0.54, pan);
        this.playFilteredBurst(0.28, 1650, 0.56, pan, 0, 0.32, 0.85);
        this.playFilteredBurst(0.12, 3400, 0.22, pan, 0.03, 0.28);
        break;
      case 'cannon':
        this.playLowPunch(130, 30, 0.32, 0.58, pan);
        this.playFilteredBurst(0.32, 540, 0.6, pan, 0, 0.38, 0.7);
        break;
      case 'dual':
        this.playLowPunch(235, 68, 0.075, 0.32, pan);
        this.playFilteredBurst(0.085, 2050, 0.36, pan, 0, 0.25);
        break;
    }
  }

  playFootstep(sprinting: boolean, pan = 0): void {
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
    this.playFilteredBurst(0.05, 2400, 0.16, 0, 0, 0.3);
    this.playFilteredBurst(0.045, 1650, 0.18, 0, 0.07, 0.32);
  }

  playMagOut(): void {
    this.playFilteredBurst(0.06, 2600, 0.2, 0, 0, 0.28);
  }

  playMagIn(): void {
    this.playLowPunch(210, 95, 0.05, 0.22);
    this.playFilteredBurst(0.055, 1850, 0.24, 0, 0.015, 0.28);
  }

  playBoltRack(): void {
    this.playFilteredBurst(0.065, 3100, 0.22, 0, 0, 0.3);
    this.playFilteredBurst(0.06, 2450, 0.25, 0, 0.09, 0.28);
  }

  /** Realistic tactile armor impact thud (NO repetitive high-pitched "ding ding") */
  playHit(precision: boolean, pan = 0): void {
    this.playLowPunch(precision ? 310 : 185, 85, 0.045, precision ? 0.22 : 0.16, pan);
    this.playFilteredBurst(0.04, precision ? 2900 : 1450, precision ? 0.22 : 0.14, pan, 0, 0.25);
  }

  /** Crisp low-key tactical elimination confirmation thud + radio click */
  playKill(): void {
    this.playLowPunch(170, 58, 0.11, 0.26);
    this.playFilteredBurst(0.065, 2200, 0.2, 0, 0.03, 0.28);
  }

  playExplosion(pan = 0): void {
    this.playLowPunch(110, 26, 0.36, 0.55, pan);
    this.playFilteredBurst(0.42, 440, 0.52, pan, 0, 0.45, 0.65);
  }

  /** Subtle realistic quadcopter rotor hum (rate-limited so it never spams) */
  playDroneRotor(pan = 0, heavy = false): void {
    const now = performance.now();
    if (now - this.lastDroneBuzzMs < 650) return;
    this.lastDroneBuzzMs = now;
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

  playStartupChord(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    [130.81, 196.0, 261.63, 392.0].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.connect(g);
      g.connect(ctx.destination);
      osc.type = i < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      g.gain.setValueAtTime(0.001, now + i * 0.07);
      g.gain.linearRampToValueAtTime(0.065 * vol, now + i * 0.07 + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.07 + 1.1);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 1.15);
    });
  }

  /** Subtle filtered atmospheric wind/room-tone bed (ZERO repetitive tonal beeps/dings) */
  startAmbientPulse(): void {
    if (this.ambientNode) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      // Smooth brownian atmospheric wind noise (no harsh hiss, no beeps)
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.4;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, ctx.currentTime);

    const g = ctx.createGain();
    g.gain.setValueAtTime(this.muted ? 0 : this.masterVolume * this.musicVolume * 0.045, ctx.currentTime);

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start();
    this.ambientNode = src;
    this.ambientGain = g;
  }

  stopAmbientPulse(): void {
    if (this.ambientNode) {
      try { this.ambientNode.stop(); } catch { /* ignore */ }
      this.ambientNode.disconnect();
      this.ambientNode = null;
    }
    if (this.ambientGain) {
      this.ambientGain.disconnect();
      this.ambientGain = null;
    }
  }
}

export const soundEngine = new SoundEngine();
