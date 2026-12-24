// Mobeen Strike AR — Zero-Asset Procedural Futuristic WebAudio Synthesizer
// Created & Developed by Sardar Mobeen
// Delivers distinct energy weapon sounds, hit pings, shield hums, boss alarms, reloads & ambient synth
// with ultra-low memory footprint for budget Android phones (Infinix Smart 9, etc.).

import type { WeaponDefinition } from '../types/game';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterVolume = 0.8;
  private sfxVolume = 0.85;
  private musicVolume = 0.35;
  private musicTimer: number | null = null;
  private musicStep = 0;

  configure(master: number, sfx: number, music: number): void {
    this.masterVolume = Math.max(0, Math.min(1, master));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.musicVolume = Math.max(0, Math.min(1, music));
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

  private playNoiseBurst(durationSec: number, filterHz: number, volume: number, pan = 0, delay = 0): void {
    const ctx = this.ensureContext();
    const vol = this.gain() * volume;
    if (!ctx || vol <= 0.005) return;
    const now = ctx.currentTime + delay;
    const frames = Math.max(256, Math.floor(ctx.sampleRate * durationSec));
    const buf = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < frames; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (frames * 0.38));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterHz, now);
    filter.Q.setValueAtTime(1.2, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);
    src.connect(filter);
    filter.connect(g);
    this.connectOutput(ctx, g, pan);
    src.start(now);
    src.stop(now + durationSec + 0.01);
  }

  playWeaponFire(type: WeaponDefinition['soundType'], pan = 0): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    this.connectOutput(ctx, g, pan);

    switch (type) {
      case 'pistol':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.085);
        g.gain.setValueAtTime(0.28 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
        osc.start(now);
        osc.stop(now + 0.1);
        this.playNoiseBurst(0.08, 1650, 0.32, pan);
        break;
      case 'rifle':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(78, now + 0.11);
        g.gain.setValueAtTime(0.26 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
        this.playNoiseBurst(0.11, 1300, 0.38, pan);
        break;
      case 'smg':
        osc.type = 'square';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.055);
        g.gain.setValueAtTime(0.16 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.065);
        this.playNoiseBurst(0.055, 2200, 0.25, pan);
        break;
      case 'shotgun':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.24);
        g.gain.setValueAtTime(0.42 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
        this.playNoiseBurst(0.22, 680, 0.55, pan);
        break;
      case 'sniper':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.28);
        g.gain.setValueAtTime(0.38 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.31);
        this.playNoiseBurst(0.25, 1900, 0.48, pan);
        break;
      case 'cannon':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.34);
        g.gain.setValueAtTime(0.45 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.37);
        this.playNoiseBurst(0.3, 520, 0.58, pan);
        break;
      case 'dual':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(590, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.075);
        g.gain.setValueAtTime(0.22 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.09);
        this.playNoiseBurst(0.07, 1850, 0.28, pan);
        break;
    }
  }

  playFootstep(sprinting: boolean): void {
    this.playNoiseBurst(sprinting ? 0.075 : 0.06, sprinting ? 480 : 340, sprinting ? 0.16 : 0.09);
  }

  playMagOut(): void {
    this.playNoiseBurst(0.06, 2600, 0.18);
  }

  playMagIn(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.045);
    g.gain.setValueAtTime(0.2 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.start(now);
    osc.stop(now + 0.06);
    this.playNoiseBurst(0.05, 1900, 0.22);
  }

  playBoltRack(): void {
    this.playNoiseBurst(0.065, 3200, 0.22, 0, 0);
    this.playNoiseBurst(0.055, 2500, 0.24, 0, 0.085);
  }

  playHit(precision: boolean, pan = 0): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    this.connectOutput(ctx, g, pan);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(precision ? 1560 : 980, now);
    osc.frequency.exponentialRampToValueAtTime(precision ? 2200 : 1220, now + 0.07);
    g.gain.setValueAtTime(0.22 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  playKill(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    [520, 780, 1040].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.connect(g);
      g.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      g.gain.setValueAtTime(0.18 * vol, now + i * 0.055);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.14);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.15);
    });
  }

  playReload(): void {
    this.playMagOut();
  }

  playAbility(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(1280, now + 0.26);
    g.gain.setValueAtTime(0.24 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  playDamage(pan = 0): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    this.connectOutput(ctx, g, pan);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.18);
    g.gain.setValueAtTime(0.28 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  playUiClick(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.035);
    g.gain.setValueAtTime(0.09 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  playStartupChord(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    [130.81, 196.0, 261.63, 329.63, 523.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.connect(g);
      g.connect(ctx.destination);
      osc.type = i < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      g.gain.setValueAtTime(0.001, now + i * 0.06);
      g.gain.linearRampToValueAtTime(0.09 * vol, now + i * 0.06 + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.06 + 1.15);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 1.2);
    });
  }

  startAmbientPulse(): void {
    if (this.musicTimer !== null) return;
    const notes = [82.41, 98.0, 110.0, 98.0, 87.31, 82.41];
    this.musicTimer = window.setInterval(() => {
      const mVol = this.masterVolume * this.musicVolume;
      if (mVol <= 0.02 || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[this.musicStep % notes.length], now);
      g.gain.setValueAtTime(0.032 * mVol, now);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.72);
      osc.start(now);
      osc.stop(now + 0.75);
      this.musicStep++;
    }, 950);
  }

  stopAmbientPulse(): void {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
