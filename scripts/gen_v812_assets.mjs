// Mobeen Strike AR v8.1.2 — Genuine Studio Audio & High-Resolution PBR Asset Generator
// CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS
// Generates:
//  1) 7 genuine 44.1kHz stereo WAVs (Cinematic Startup Audio, Distinct Lobby Soundtrack,
//     Campaign Briefing Theme, Drone Deploy/Lock/Strike/Recall SFX)
//  2) 20 new 1024x1024 PBR PNGs (albedo + normal) for 10 Civilian/Casual/Formal Operators
//  3) 6 new 1024x1024 PBR PNGs for Pakistan Metro & Istanbul Coastal environments

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const PUBLIC_DIR = path.resolve(process.cwd(), 'game-web/public');
const AUDIO_DIR = path.join(PUBLIC_DIR, 'audio');
const CHAR_TEX_DIR = path.join(PUBLIC_DIR, 'textures/characters');
const PBR_TEX_DIR = path.join(PUBLIC_DIR, 'textures/pbr');

fs.mkdirSync(AUDIO_DIR, { recursive: true });
fs.mkdirSync(CHAR_TEX_DIR, { recursive: true });
fs.mkdirSync(PBR_TEX_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// Minimal Pure-Node PNG Encoder (RGB 8-bit, valid CRC32 + deflate)
// ---------------------------------------------------------------------------
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const tBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([tBuf, data])), 0);
  return Buffer.concat([len, tBuf, data, crcBuf]);
}
function writePngRGB(filePath, width, height, rgbBuf) {
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowOff = y * (width * 3 + 1);
    raw[rowOff] = 0;
    rgbBuf.copy(raw, rowOff + 1, y * width * 3, (y + 1) * width * 3);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const idat = zlib.deflateSync(raw, { level: 6 });
  const png = Buffer.concat([sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', idat), pngChunk('IEND', Buffer.alloc(0))]);
  fs.writeFileSync(filePath, png);
}

// Fast deterministic value noise
function hash2(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function fbm(x, y, seed, octaves = 4) {
  let v = 0;
  let amp = 0.5;
  let freq = 1;
  for (let o = 0; o < octaves; o++) {
    const xi = Math.floor(x * freq);
    const yi = Math.floor(y * freq);
    const xf = x * freq - xi;
    const yf = y * freq - yi;
    const u = xf * xf * (3 - 2 * xf);
    const w = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi, seed + o * 17);
    const b = hash2(xi + 1, yi, seed + o * 17);
    const c = hash2(xi, yi + 1, seed + o * 17);
    const d = hash2(xi + 1, yi + 1, seed + o * 17);
    v += amp * ((a * (1 - u) + b * u) * (1 - w) + (c * (1 - u) + d * u) * w);
    amp *= 0.5;
    freq *= 2;
  }
  return v;
}
function clampByte(n) {
  return n < 0 ? 0 : n > 255 ? 255 : n | 0;
}

// ---------------------------------------------------------------------------
// 1. Genuine 44.1kHz Stereo 16-bit PCM WAV Synthesizer
// ---------------------------------------------------------------------------
function writeWavStereo(filePath, durationSec, sampleRate, genFn) {
  const numSamples = Math.floor(durationSec * sampleRate);
  const dataBytes = numSamples * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // Stereo
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);

  let off = 44;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const [l, r] = genFn(t, durationSec, i);
    const cl = Math.max(-0.98, Math.min(0.98, l));
    const cr = Math.max(-0.98, Math.min(0.98, r));
    buf.writeInt16LE(Math.round(cl * 32767), off);
    buf.writeInt16LE(Math.round(cr * 32767), off + 2);
    off += 4;
  }
  fs.writeFileSync(filePath, buf);
}

const SR = 44100;
let rng = 9812731;
const white = () => {
  rng = (rng * 1664525 + 1013904223) >>> 0;
  return (rng / 4294967295) * 2 - 1;
};

console.log('Generating 7 genuine v8.1.2 studio WAV files...');

// 1A. Cinematic Startup Audio (8.5s): Sub-bass cinematic boom -> orchestral brass/string swell -> metallic logo reveal chime -> smooth atmospheric fade
writeWavStereo(path.join(AUDIO_DIR, 'music_startup_cinematic.wav'), 8.5, SR, (t, dur) => {
  const n = white();
  // Deep opening cinematic sub-bass impact at t=0.15s
  let sub = 0;
  if (t >= 0.1) {
    const dt = t - 0.1;
    const f = 92 * Math.exp(-dt * 1.9) + 34;
    sub = Math.sin(2 * Math.PI * f * dt) * Math.exp(-dt * 0.72) * 0.55;
  }
  // Orchestral brass/string build-up (D minor cinematic chord D2-A2-D3-F3-A3)
  const swell = Math.min(1, Math.max(0, (t - 0.4) / 3.4)) * Math.exp(-Math.max(0, t - 5.4) * 0.85);
  const freqs = [73.42, 110.0, 146.83, 174.61, 220.0, 293.66];
  let padL = 0;
  let padR = 0;
  for (let k = 0; k < freqs.length; k++) {
    const det = 1 + (k % 2 === 0 ? 0.0025 : -0.0025);
    const v = (Math.sin(2 * Math.PI * freqs[k] * t) * 0.65 + Math.sin(2 * Math.PI * freqs[k] * 2 * t) * 0.22) / (1 + k * 0.25);
    const v2 = (Math.sin(2 * Math.PI * freqs[k] * det * t + 0.5) * 0.65 + Math.sin(2 * Math.PI * freqs[k] * 2 * det * t) * 0.2) / (1 + k * 0.25);
    padL += v;
    padR += v2;
  }
  padL *= swell * 0.22;
  padR *= swell * 0.22;

  // Metallic logo-reveal strike at t=3.2s ("MOBEEN STRIKE AR" flash)
  let chimeL = 0;
  let chimeR = 0;
  if (t >= 3.2) {
    const dt = t - 3.2;
    const env = Math.exp(-dt * 1.15);
    const boom = Math.sin(2 * Math.PI * (64 * Math.exp(-dt * 2.5) + 36) * dt) * Math.exp(-dt * 1.6) * 0.42;
    chimeL = (Math.sin(2 * Math.PI * 587.33 * dt) * 0.22 + Math.sin(2 * Math.PI * 880 * dt) * 0.14 + Math.sin(2 * Math.PI * 1174.66 * dt) * 0.09) * env + boom;
    chimeR = (Math.sin(2 * Math.PI * 587.33 * dt + 0.2) * 0.22 + Math.sin(2 * Math.PI * 880 * dt + 0.35) * 0.14 + Math.sin(2 * Math.PI * 1318.5 * dt) * 0.08) * env + boom;
  }
  // Subtle futuristic shimmer riser before 3.2s
  const riser = t < 3.2 ? Math.pow(t / 3.2, 2.2) * 0.12 * Math.sin(2 * Math.PI * (180 + t * 220) * t) + Math.pow(t / 3.2, 3) * 0.04 * n : 0;
  const tailFade = t > dur - 1.2 ? Math.max(0, (dur - t) / 1.2) : 1;
  return [(sub + padL + chimeL + riser) * tailFade, (sub + padR + chimeR - riser * 0.8) * tailFade];
});

// 1B. Distinct Lobby Ambient Soundtrack (16s seamless loop — dark tactical military ambience, completely different chord/rhythm from startup)
writeWavStereo(path.join(AUDIO_DIR, 'music_lobby_ambient.wav'), 16.0, SR, (t, dur) => {
  // Seamless loop envelope at edges
  const edge = Math.min(1, t / 0.35, (dur - t) / 0.35);
  // Progression: Cm -> Ab -> Fm -> Gm (4s per bar, moody modern FPS lobby)
  const bar = Math.floor(t / 4) % 4;
  const roots = [65.41, 51.91, 43.65, 49.0]; // C2, Ab1, F1, G1
  const chords = [
    [130.81, 155.56, 196.0, 233.08], // Cm7
    [103.83, 130.81, 155.56, 196.0], // Abmaj7
    [87.31, 130.81, 174.61, 207.65], // Fm7
    [98.0, 146.83, 196.0, 233.08],   // Gm7
  ];
  const root = roots[bar];
  const ch = chords[bar];
  const beatT = t % 0.5;
  const pulse = Math.exp(-beatT * 7.5) * 0.22;
  const bass = Math.sin(2 * Math.PI * root * t) * (0.28 + pulse * 0.45) + Math.sin(2 * Math.PI * root * 2 * t) * 0.08;

  // Atmospheric wide stereo strings + subtle radio radar arpeggio
  let strL = 0;
  let strR = 0;
  for (let i = 0; i < ch.length; i++) {
    const lfo = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.25 * t + i);
    strL += Math.sin(2 * Math.PI * ch[i] * t) * 0.085 * lfo;
    strR += Math.sin(2 * Math.PI * ch[i] * 1.003 * t + i * 0.7) * 0.085 * lfo;
  }
  const arpStep = Math.floor(t * 2) % 4;
  const arpT = (t * 2) % 1;
  const arpFreq = ch[arpStep] * 2;
  const arp = Math.sin(2 * Math.PI * arpFreq * t) * Math.exp(-arpT * 5.2) * 0.065;
  const panL = arpStep % 2 === 0 ? 1.2 : 0.65;
  const panR = arpStep % 2 === 0 ? 0.65 : 1.2;
  return [(bass + strL + arp * panL) * 0.72 * edge, (bass + strR + arp * panR) * 0.72 * edge];
});

// 1C. Campaign Briefing Music (12s tense covert stealth theme)
writeWavStereo(path.join(AUDIO_DIR, 'music_campaign_briefing.wav'), 12.0, SR, (t, dur) => {
  const edge = Math.min(1, t / 0.25, (dur - t) / 0.25);
  const pulseT = t % 0.75;
  const sonar = Math.sin(2 * Math.PI * 520 * t) * Math.exp(-pulseT * 11) * 0.09;
  const sub = Math.sin(2 * Math.PI * 55 * t) * 0.32 + Math.sin(2 * Math.PI * 82.41 * t) * 0.15;
  const tension = Math.sin(2 * Math.PI * 220 * t + Math.sin(t * 1.5) * 0.4) * 0.09;
  return [(sub + tension + sonar) * 0.75 * edge, (sub + tension * 0.9 + sonar * 0.7) * 0.75 * edge];
});

// 1D. Drone Deploy SFX (1.4s servo whirr + 4-rotor spin-up)
writeWavStereo(path.join(AUDIO_DIR, 'sfx_drone_deploy.wav'), 1.4, SR, (t, dur) => {
  const env = Math.min(1, t / 0.15) * Math.max(0, (dur - t) / 0.25);
  const f = 140 + t * 290;
  const rotor = Math.sin(2 * Math.PI * f * t) * 0.35 + Math.sin(2 * Math.PI * f * 2.02 * t) * 0.18 + white() * 0.08;
  const beep = t > 0.85 && t < 1.1 ? Math.sin(2 * Math.PI * 1320 * t) * 0.2 : 0;
  return [(rotor + beep) * env * 0.7, (rotor * 0.95 + beep) * env * 0.7];
});

// 1E. Drone Target Lock SFX (0.45s crisp military dual-chirp lock confirmation)
writeWavStereo(path.join(AUDIO_DIR, 'sfx_drone_lock.wav'), 0.45, SR, (t) => {
  const p1 = t < 0.16 ? Math.sin(2 * Math.PI * 1240 * t) * Math.exp(-t * 12) : 0;
  const p2 = t >= 0.18 ? Math.sin(2 * Math.PI * 1760 * (t - 0.18)) * Math.exp(-(t - 0.18) * 10) : 0;
  const s = (p1 + p2) * 0.55;
  return [s, s];
});

// 1F. Drone Missile Strike SFX (1.6s whoosh launch + heavy ordnance detonation)
writeWavStereo(path.join(AUDIO_DIR, 'sfx_drone_strike.wav'), 1.6, SR, (t) => {
  const n = white();
  const launch = t < 0.32 ? (n * 0.35 + Math.sin(2 * Math.PI * (680 - t * 1200) * t) * 0.25) * (1 - t / 0.32) : 0;
  let boom = 0;
  if (t >= 0.28) {
    const dt = t - 0.28;
    const f = 95 * Math.exp(-dt * 3.2) + 28;
    boom = (Math.sin(2 * Math.PI * f * dt) * 0.65 + n * Math.exp(-dt * 2.4) * 0.45) * Math.exp(-dt * 1.8);
  }
  return [launch + boom, launch * 0.92 + boom];
});

// 1G. Drone Recall SFX (1.1s descending turbine spin-down + dock chime)
writeWavStereo(path.join(AUDIO_DIR, 'sfx_drone_recall.wav'), 1.1, SR, (t, dur) => {
  const env = Math.max(0, (dur - t) / dur);
  const f = 460 - t * 310;
  const whirr = Math.sin(2 * Math.PI * Math.max(60, f) * t) * 0.32 * env;
  const chime = t > 0.7 ? Math.sin(2 * Math.PI * 880 * (t - 0.7)) * Math.exp(-(t - 0.7) * 9) * 0.28 : 0;
  return [whirr + chime, whirr * 0.95 + chime];
});

// ---------------------------------------------------------------------------
// 2. 10 New Civilian / Casual / Formal Operator PBR Texture Sets (20 PNGs, 1024x1024)
// ---------------------------------------------------------------------------
const CIVILIAN_TEX_SPECS = [
  { id: 'civ_tariq', base: [120, 126, 134], accent: [228, 232, 238], pattern: 'suit_weave', seed: 9101 },
  { id: 'civ_omar', base: [44, 58, 82], accent: [196, 174, 140], pattern: 'denim_hoodie', seed: 9102 },
  { id: 'civ_daniel', base: [42, 38, 36], accent: [148, 38, 38], pattern: 'leather_trench', seed: 9103 },
  { id: 'civ_bilal', base: [226, 224, 218], accent: [188, 152, 74], pattern: 'formal_gold', seed: 9104 },
  { id: 'civ_hamza', base: [62, 78, 66], accent: [186, 168, 134], pattern: 'casual_cotton', seed: 9105 },
  { id: 'civ_zoya', base: [224, 222, 220], accent: [46, 56, 78], pattern: 'suit_weave', seed: 9106 },
  { id: 'civ_elena', base: [158, 32, 38], accent: [34, 38, 44], pattern: 'racing_jacket', seed: 9107 },
  { id: 'civ_amina', base: [56, 82, 114], accent: [226, 228, 234], pattern: 'denim_hoodie', seed: 9108 },
  { id: 'civ_sophia', base: [54, 48, 68], accent: [204, 178, 124], pattern: 'leather_trench', seed: 9109 },
  { id: 'civ_maya', base: [176, 124, 92], accent: [48, 56, 68], pattern: 'casual_cotton', seed: 9110 },
];

console.log('Generating 20 Civilian/Casual Operator 1024x1024 PBR PNGs...');
const W = 1024;
const H = 1024;
for (const spec of CIVILIAN_TEX_SPECS) {
  const albedo = Buffer.alloc(W * H * 3);
  const normal = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 3;
      const nx = x / 64;
      const ny = y / 64;
      const grain = fbm(nx * 2.2, ny * 2.2, spec.seed, 3);
      const weave = ((x & 3) === 0 ? 0.04 : 0) + ((y & 3) === 0 ? -0.04 : 0);
      let mix = 0;
      if (spec.pattern === 'suit_weave') {
        const stripe = (x % 16) < 2 ? 0.14 : 0;
        mix = stripe + weave;
      } else if (spec.pattern === 'denim_hoodie') {
        const twill = ((x + y) % 6) < 2 ? 0.1 : -0.04;
        mix = twill + (grain - 0.5) * 0.25;
      } else if (spec.pattern === 'leather_trench') {
        mix = (grain - 0.5) * 0.32 + (((y % 128) < 3 || (x % 128) < 3) ? 0.18 : 0);
      } else if (spec.pattern === 'formal_gold') {
        const trim = ((x % 256) < 10 || (y % 256) < 10) ? 0.65 : 0;
        mix = trim + weave * 0.5;
      } else if (spec.pattern === 'racing_jacket') {
        const stripe = Math.abs((x % 128) - 64) < 6 ? 0.72 : 0;
        mix = stripe + (grain - 0.5) * 0.18;
      } else {
        mix = (grain - 0.5) * 0.24 + weave;
      }
      const m = Math.max(0, Math.min(1, mix));
      const shade = 0.88 + grain * 0.24;
      albedo[idx] = clampByte((spec.base[0] * (1 - m) + spec.accent[0] * m) * shade);
      albedo[idx + 1] = clampByte((spec.base[1] * (1 - m) + spec.accent[1] * m) * shade);
      albedo[idx + 2] = clampByte((spec.base[2] * (1 - m) + spec.accent[2] * m) * shade);

      const dx = (weave + (grain - 0.5) * 0.3) * 44;
      const dy = (((y & 3) === 0 ? 0.12 : -0.06) + (grain - 0.5) * 0.25) * 44;
      normal[idx] = clampByte(128 + dx);
      normal[idx + 1] = clampByte(128 + dy);
      normal[idx + 2] = 248;
    }
  }
  writePngRGB(path.join(CHAR_TEX_DIR, `${spec.id}_albedo.png`), W, H, albedo);
  writePngRGB(path.join(CHAR_TEX_DIR, `${spec.id}_normal.png`), W, H, normal);
}

// ---------------------------------------------------------------------------
// 3. 2 New Regional Environment PBR Sets (6 PNGs, 1024x1024)
// ---------------------------------------------------------------------------
const ENV_PBRS = [
  { id: 'pakistan_metro_sandstone', base: [198, 178, 146], mortar: [132, 118, 98], seed: 9201 },
  { id: 'istanbul_coastal_stone', base: [188, 174, 152], mortar: [112, 120, 128], seed: 9202 },
];
console.log('Generating 6 new Pakistan Metro & Istanbul Coastal PBR PNGs...');
for (const env of ENV_PBRS) {
  const albedo = Buffer.alloc(W * H * 3);
  const normal = Buffer.alloc(W * H * 3);
  const rough = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 3;
      const row = Math.floor(y / 64);
      const bx = (x + (row % 2) * 64) % 128;
      const by = y % 64;
      const isMortar = bx < 4 || by < 4;
      const n = fbm(x / 48, y / 48, env.seed, 4);
      const c = isMortar ? env.mortar : env.base;
      const sh = 0.82 + n * 0.36;
      albedo[idx] = clampByte(c[0] * sh);
      albedo[idx + 1] = clampByte(c[1] * sh);
      albedo[idx + 2] = clampByte(c[2] * sh);
      normal[idx] = clampByte(128 + (bx < 6 ? -36 : bx > 122 ? 36 : (n - 0.5) * 28));
      normal[idx + 1] = clampByte(128 + (by < 6 ? -36 : by > 58 ? 36 : (n - 0.5) * 28));
      normal[idx + 2] = 242;
      const rv = clampByte((isMortar ? 232 : 168) + (n - 0.5) * 40);
      rough[idx] = rv;
      rough[idx + 1] = rv;
      rough[idx + 2] = rv;
    }
  }
  writePngRGB(path.join(PBR_TEX_DIR, `${env.id}_albedo.png`), W, H, albedo);
  writePngRGB(path.join(PBR_TEX_DIR, `${env.id}_normal.png`), W, H, normal);
  writePngRGB(path.join(PBR_TEX_DIR, `${env.id}_roughness.png`), W, H, rough);
}

console.log('Done! Generated 7 WAVs + 26 1024x1024 PBR PNGs for v8.1.2.');
