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

  playWeaponFire(type: WeaponDefinition['soundType']): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);

    switch (type) {
      case 'pistol':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(240, now + 0.09);
        g.gain.setValueAtTime(0.24 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
        break;
      case 'rifle':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.12);
        g.gain.setValueAtTime(0.22 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.start(now);
        osc.stop(now + 0.14);
        break;
      case 'smg':
        osc.type = 'square';
        osc.frequency.setValueAtTime(1150, now);
        osc.frequency.exponentialRampToValueAtTime(380, now + 0.06);
        g.gain.setValueAtTime(0.15 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        osc.start(now);
        osc.stop(now + 0.07);
        break;
      case 'shotgun':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(310, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.22);
        g.gain.setValueAtTime(0.36 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        osc.start(now);
        osc.stop(now + 0.24);
        break;
      case 'sniper':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1680, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.24);
        g.gain.setValueAtTime(0.32 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
        break;
      case 'cannon':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.34);
        g.gain.setValueAtTime(0.42 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.37);
        break;
      case 'dual':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1080, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.075);
        g.gain.setValueAtTime(0.2 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.09);
        break;
    }
  }

  playHit(precision: boolean): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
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
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.linearRampToValueAtTime(760, now + 0.25);
    g.gain.setValueAtTime(0.16 * vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.3);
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

  playDamage(): void {
    const ctx = this.ensureContext();
    const vol = this.gain();
    if (!ctx || vol <= 0.01) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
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
    const notes = [110, 130.81, 146.83, 164.81, 146.83, 130.81];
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
      g.gain.setValueAtTime(0.04 * mVol, now);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.58);
      this.musicStep++;
    }, 700);
  }

  stopAmbientPulse(): void {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
