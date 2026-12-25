#!/usr/bin/env node
// Mobeen Strike AR v8.0.0 — Genuine HD Asset Generator
// Created by Sardar Mobeen — Mobeen Digital Solutions
// Generates:
//   1. 8 NEW 1024x1024 realistic military operator PBR texture sets (16 PNGs -> 24 total distinct operators: 16 Male + 8 Female)
//   2. 9 NEW weapon-specific realistic studio WAV files (M4, SCAR, UZI, MP5, P90, Suppressed, Dry-Fire, Shotgun Reload, Coin Pickup)
//   3. 1 NEW Large Fixed-Wing Military Predator-Style Combat UAV (.glb) for Solo Open World & Campaign

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const REPO = '/home/antigravity/mobeen-strike-ar';
const CHAR_TEX_DIR = path.join(REPO, 'game-web', 'public', 'textures', 'characters');
const AUDIO_DIR = path.join(REPO, 'game-web', 'public', 'audio');
const SHOWCASE_DIR = path.join(REPO, 'game-web', 'public', 'models', 'showcase');

fs.mkdirSync(CHAR_TEX_DIR, { recursive: true });
fs.mkdirSync(AUDIO_DIR, { recursive: true });
fs.mkdirSync(SHOWCASE_DIR, { recursive: true });

// ============================================================================
// 1. FAST PNG ENCODER (RGB 1024x1024) + PROCEDURAL MILITARY FABRIC & CAMO PBR
// ============================================================================
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const body = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}
function writeRgbPng(filePath, width, height, rgbBuf) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const dstOff = y * (stride + 1);
    raw[dstOff] = 1; // Sub filter for great compression on cloth/camo
    const srcOff = y * stride;
    for (let x = 0; x < stride; x++) {
      const left = x >= 3 ? rgbBuf[srcOff + x - 3] : 0;
      raw[dstOff + 1 + x] = (rgbBuf[srcOff + x] - left) & 0xff;
    }
  }
  const idat = zlib.deflateSync(raw, { level: 6 });
  const png = Buffer.concat([sig, makeChunk('IHDR', ihdr), makeChunk('IDAT', idat), makeChunk('IEND', Buffer.alloc(0))]);
  fs.writeFileSync(filePath, png);
}

function hash2(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function smoothNoise(x, y, scale, seed) {
  const gx = x / scale;
  const gy = y / scale;
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  const fx = gx - ix;
  const fy = gy - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

const NEW_OPERATORS = [
  { id: 'captain_farooq', seed: 801, palette: [[62, 74, 52], [96, 88, 66], [42, 46, 36], [126, 114, 86]], mode: 'multicam' },
  { id: 'major_vikram', seed: 802, palette: [[44, 62, 42], [28, 36, 26], [78, 72, 52], [58, 74, 52]], mode: 'tiger' },
  { id: 'sgt_marcus', seed: 803, palette: [[44, 48, 54], [64, 68, 76], [28, 30, 36], [96, 86, 68]], mode: 'digital' },
  { id: 'lt_yusuf', seed: 804, palette: [[156, 134, 98], [126, 104, 74], [92, 78, 58], [180, 160, 122]], mode: 'desert' },
  { id: 'cpl_diego', seed: 805, palette: [[34, 54, 34], [52, 74, 44], [24, 32, 22], [82, 68, 46]], mode: 'woodland' },
  { id: 'capt_amara', seed: 806, palette: [[30, 42, 62], [46, 58, 82], [20, 26, 36], [78, 92, 116]], mode: 'navy' },
  { id: 'spec_nadia', seed: 807, palette: [[194, 202, 210], [148, 158, 168], [88, 98, 108], [218, 224, 230]], mode: 'arctic' },
  { id: 'sgt_zara', seed: 808, palette: [[66, 76, 54], [86, 74, 52], [38, 44, 34], [116, 98, 66]], mode: 'flight' },
];

const SIZE = 1024;
for (const op of NEW_OPERATORS) {
  const alb = Buffer.alloc(SIZE * SIZE * 3);
  const nrm = Buffer.alloc(SIZE * SIZE * 3);
  for (let y = 0; y < SIZE; y++) {
    const molleRow = (y % 64) < 10 ? 1 : 0;
    const stitchY = (y % 128) === 0 || (y % 128) === 1;
    for (let x = 0; x < SIZE; x++) {
      const idx = (y * SIZE + x) * 3;
      const qx = op.mode === 'digital' ? Math.floor(x / 16) * 16 : x;
      const qy = op.mode === 'digital' ? Math.floor(y / 16) * 16 : y;
      const sx = op.mode === 'tiger' ? qx * 0.45 : qx;
      const sy = op.mode === 'tiger' ? qy * 1.9 : qy;
      const n1 = smoothNoise(sx, sy, 68, op.seed);
      const n2 = smoothNoise(sx + 211, sy + 97, 28, op.seed + 17);
      const v = n1 * 0.65 + n2 * 0.35;
      const p = v < 0.33 ? op.palette[0] : v < 0.56 ? op.palette[1] : v < 0.78 ? op.palette[2] : op.palette[3];

      // Ripstop tactical cloth micro-weave
      const weave = (((x >> 2) ^ (y >> 2)) & 1) ? 5 : -5;
      const molleShade = molleRow && (x % 48) < 38 ? -16 : 0;
      const stitchShade = stitchY || (x % 128 === 0) ? -22 : 0;
      const delta = weave + molleShade + stitchShade;

      alb[idx] = Math.max(0, Math.min(255, p[0] + delta));
      alb[idx + 1] = Math.max(0, Math.min(255, p[1] + delta));
      alb[idx + 2] = Math.max(0, Math.min(255, p[2] + delta));

      // Tangent-space normal map matching ripstop fabric + molle webbing
      const nx = 128 + (((x & 3) === 0 ? 18 : -6) + (stitchY ? 0 : (x % 128 === 0 ? 32 : 0)));
      const ny = 128 + (((y & 3) === 0 ? 18 : -6) + (molleRow ? 26 : 0) + (stitchY ? -32 : 0));
      nrm[idx] = Math.max(0, Math.min(255, nx));
      nrm[idx + 1] = Math.max(0, Math.min(255, ny));
      nrm[idx + 2] = 242;
    }
  }
  writeRgbPng(path.join(CHAR_TEX_DIR, `${op.id}_albedo.png`), SIZE, SIZE, alb);
  writeRgbPng(path.join(CHAR_TEX_DIR, `${op.id}_normal.png`), SIZE, SIZE, nrm);
}
console.log(`Generated ${NEW_OPERATORS.length} new 1024x1024 operator PBR texture sets (${NEW_OPERATORS.length * 2} PNGs).`);

// ============================================================================
// 2. WEAPON-SPECIFIC REALISTIC STUDIO WAV SYNTHESIS (44.1 kHz 16-bit PCM)
// ============================================================================
const SR = 44100;
function writeWav(filePath, samples) {
  const dataLen = samples.length * 2;
  const buf = Buffer.alloc(44 + dataLen);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // Mono
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-0.98, Math.min(0.98, samples[i]));
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buf);
}

function lcg(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return (s / 4294967295) * 2 - 1;
  };
}

function synthGunshot({ duration, crackFreq, bodyStart, bodyEnd, decay, mechDelay, mechFreq, tailGain, seed, lpAlpha = 0.25 }) {
  const n = Math.floor(SR * duration);
  const out = new Float32Array(n);
  const rnd = lcg(seed);
  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const raw = rnd();
    lp += lpAlpha * (raw - lp);
    hp = 0.72 * (hp + raw - prev);
    prev = raw;

    // 1. Muzzle blast crack (first 12ms sharp transient)
    const crack = Math.exp(-t * 165) * (hp * 0.9 + Math.sin(2 * Math.PI * crackFreq * t) * 0.45);
    // 2. Chamber low-end thump
    const freq = bodyEnd + (bodyStart - bodyEnd) * Math.exp(-t * 42);
    const body = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * decay * 1.45) * 0.65;
    // 3. Broadband propellant expansion & outdoor reflection tail
    const blast = lp * Math.exp(-t * decay) * 0.85 + lp * Math.exp(-t * (decay * 0.35)) * tailGain;
    // 4. Metallic bolt / slide cycle transient
    const mt = t - mechDelay;
    const mech = mt > 0 && mt < 0.045 ? Math.sin(2 * Math.PI * mechFreq * mt) * Math.exp(-mt * 110) * 0.28 : 0;

    out[i] = Math.tanh((crack + body + blast + mech) * 1.25);
  }
  return out;
}

const WAV_SPECS = [
  // Crisp 5.56mm NATO M4A1/M16 crack + buffer-spring ping
  ['sfx_weapon_m4.wav', synthGunshot({ duration: 0.44, crackFreq: 1920, bodyStart: 245, bodyEnd: 62, decay: 18, mechDelay: 0.032, mechFreq: 3100, tailGain: 0.22, seed: 101, lpAlpha: 0.36 })],
  // Deep heavy 7.62 NATO SCAR-L / Mk14 bark
  ['sfx_weapon_scar.wav', synthGunshot({ duration: 0.56, crackFreq: 1380, bodyStart: 185, bodyEnd: 42, decay: 13.5, mechDelay: 0.045, mechFreq: 2250, tailGain: 0.30, seed: 102, lpAlpha: 0.24 })],
  // Rapid metallic open-bolt 9mm UZI chatter
  ['sfx_weapon_uzi.wav', synthGunshot({ duration: 0.26, crackFreq: 2650, bodyStart: 290, bodyEnd: 92, decay: 29, mechDelay: 0.018, mechFreq: 4200, tailGain: 0.14, seed: 103, lpAlpha: 0.48 })],
  // Tight damped roller-delayed 9mm MP5 / MP7 / Vector
  ['sfx_weapon_mp5.wav', synthGunshot({ duration: 0.30, crackFreq: 2150, bodyStart: 230, bodyEnd: 74, decay: 24, mechDelay: 0.022, mechFreq: 2850, tailGain: 0.16, seed: 104, lpAlpha: 0.34 })],
  // High-velocity 5.7mm P90 snappy crack
  ['sfx_weapon_p90.wav', synthGunshot({ duration: 0.28, crackFreq: 2950, bodyStart: 265, bodyEnd: 88, decay: 27, mechDelay: 0.020, mechFreq: 3800, tailGain: 0.15, seed: 105, lpAlpha: 0.44 })],
  // Realistic suppressed subsonic "thwip" + mechanical bolt clack
  ['sfx_weapon_suppressed.wav', synthGunshot({ duration: 0.24, crackFreq: 980, bodyStart: 160, bodyEnd: 58, decay: 34, mechDelay: 0.016, mechFreq: 3600, tailGain: 0.05, seed: 106, lpAlpha: 0.16 })],
];

// Dry fire click (empty magazine hammer click)
{
  const n = Math.floor(SR * 0.14);
  const out = new Float32Array(n);
  const rnd = lcg(201);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const click1 = Math.exp(-t * 280) * (Math.sin(2 * Math.PI * 3400 * t) * 0.65 + rnd() * 0.45);
    const t2 = t - 0.022;
    const click2 = t2 > 0 ? Math.exp(-t2 * 240) * Math.sin(2 * Math.PI * 2150 * t2) * 0.5 : 0;
    out[i] = Math.tanh((click1 + click2) * 1.15);
  }
  WAV_SPECS.push(['sfx_dry_fire.wav', out]);
}

// 12-Gauge Shotgun pump/shell reload rack ("chk-chk")
{
  const n = Math.floor(SR * 0.58);
  const out = new Float32Array(n);
  const rnd = lcg(202);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const s1 = t < 0.18 ? Math.exp(-t * 28) * (rnd() * 0.55 + Math.sin(2 * Math.PI * 1450 * t) * 0.4) : 0;
    const t2 = t - 0.24;
    const s2 = t2 > 0 && t2 < 0.22 ? Math.exp(-t2 * 24) * (rnd() * 0.65 + Math.sin(2 * Math.PI * 1950 * t2) * 0.45) : 0;
    out[i] = Math.tanh((s1 + s2) * 1.1);
  }
  WAV_SPECS.push(['sfx_reload_shotgun.wav', out]);
}

// Tactical Gold Coin Pickup chime (clean dual-harmonic bell)
{
  const n = Math.floor(SR * 0.42);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const tone1 = Math.sin(2 * Math.PI * 1318.5 * t) * Math.exp(-t * 11) * 0.48;
    const t2 = t - 0.075;
    const tone2 = t2 > 0 ? (Math.sin(2 * Math.PI * 1975.5 * t2) * 0.52 + Math.sin(2 * Math.PI * 3951 * t2) * 0.18) * Math.exp(-t2 * 9) : 0;
    out[i] = Math.tanh(tone1 + tone2);
  }
  WAV_SPECS.push(['sfx_coin_pickup.wav', out]);
}

for (const [name, samples] of WAV_SPECS) {
  writeWav(path.join(AUDIO_DIR, name), samples);
}
console.log(`Generated ${WAV_SPECS.length} weapon-specific & gameplay WAV files in ${AUDIO_DIR}.`);

// ============================================================================
// 3. LARGE PREDATOR-STYLE MILITARY COMBAT UAV (.glb) — BINARY GLTF 2.0
// ============================================================================
function buildLargeMilitaryUavGlb(outPath) {
  const meshes = [];
  const materials = [
    { name: 'uav_stealth_slate', pbrMetallicRoughness: { baseColorFactor: [0.24, 0.27, 0.30, 1], metallicFactor: 0.48, roughnessFactor: 0.42 } },
    { name: 'uav_dark_carbon', pbrMetallicRoughness: { baseColorFactor: [0.11, 0.13, 0.15, 1], metallicFactor: 0.72, roughnessFactor: 0.28 } },
    { name: 'uav_optic_lens', pbrMetallicRoughness: { baseColorFactor: [0.06, 0.18, 0.24, 1], metallicFactor: 0.9, roughnessFactor: 0.08 }, emissiveFactor: [0.08, 0.42, 0.52] },
    { name: 'uav_beacon_red', pbrMetallicRoughness: { baseColorFactor: [0.85, 0.12, 0.14, 1], metallicFactor: 0.2, roughnessFactor: 0.3 }, emissiveFactor: [0.85, 0.08, 0.08] },
  ];

  const parts = [];
  function addBox(cx, cy, cz, sx, sy, sz, matIdx, rotX = 0, rotY = 0, rotZ = 0) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const faces = [
      { n: [0, 0, 1], v: [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]] },
      { n: [0, 0, -1], v: [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]] },
      { n: [0, 1, 0], v: [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]] },
      { n: [0, -1, 0], v: [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]] },
      { n: [1, 0, 0], v: [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]] },
      { n: [-1, 0, 0], v: [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]] },
    ];
    const cxR = Math.cos(rotX), sxR = Math.sin(rotX);
    const cyR = Math.cos(rotY), syR = Math.sin(rotY);
    const czR = Math.cos(rotZ), szR = Math.sin(rotZ);
    const xform = (p, isNorm) => {
      let [x, y, z] = p;
      // Rz * Rx * Ry
      const x1 = x * cyR + z * syR, z1 = -x * syR + z * cyR;
      const y2 = y * cxR - z1 * sxR, z2 = y * sxR + z1 * cxR;
      const x3 = x1 * czR - y2 * szR, y3 = x1 * szR + y2 * czR;
      return isNorm ? [x3, y3, z2] : [x3 + cx, y3 + cy, z2 + cz];
    };
    const pos = [], norm = [], idx = [];
    let base = 0;
    for (const f of faces) {
      const rn = xform(f.n, true);
      for (const vert of f.v) {
        const rv = xform(vert, false);
        pos.push(...rv);
        norm.push(...rn);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      base += 4;
    }
    parts.push({ pos, norm, idx, matIdx });
  }

  // Main sleek Predator/Reaper composite fuselage (nose at -Z, tail at +Z)
  addBox(0, 0.08, 0.0, 0.46, 0.34, 2.55, 0);
  // Bulbous satcom nose dome
  addBox(0, 0.14, -1.05, 0.44, 0.38, 0.82, 0, 0.12, 0, 0);
  addBox(0, 0.06, -1.52, 0.30, 0.24, 0.42, 1, 0.18, 0, 0);
  // Long high-aspect swept military wings (4.4m total wingspan!)
  addBox(-1.22, 0.05, 0.14, 2.18, 0.075, 0.46, 0, 0, -0.14, 0.04);
  addBox(1.22, 0.05, 0.14, 2.18, 0.075, 0.46, 0, 0, 0.14, -0.04);
  // Wingtip navigation strobes
  addBox(-2.26, 0.09, 0.28, 0.14, 0.06, 0.14, 3);
  addBox(2.26, 0.09, 0.28, 0.14, 0.06, 0.14, 3);
  // Twin V-Tail angled stabilizers
  addBox(-0.34, 0.32, 1.18, 0.07, 0.68, 0.36, 1, 0.12, 0, 0.56);
  addBox(0.34, 0.32, 1.18, 0.07, 0.68, 0.36, 1, 0.12, 0, -0.56);
  // Under-wing weapons pylons & micro-pods
  addBox(-0.78, -0.12, 0.08, 0.12, 0.18, 0.72, 1);
  addBox(0.78, -0.12, 0.08, 0.12, 0.18, 0.72, 1);
  addBox(-1.35, -0.10, 0.16, 0.10, 0.14, 0.58, 1);
  addBox(1.35, -0.10, 0.16, 0.10, 0.14, 0.58, 1);
  // Underside EO/IR spherical-style targeting gimbal turret
  addBox(0, -0.22, -0.78, 0.30, 0.28, 0.30, 1);
  addBox(0, -0.24, -0.92, 0.18, 0.14, 0.08, 2);
  // Rear pusher engine nacelle & twin propeller blades
  addBox(0, 0.08, 1.38, 0.24, 0.24, 0.28, 1);
  addBox(0, 0.08, 1.54, 0.96, 0.08, 0.04, 1, 0, 0, 0.25);
  addBox(0, 0.08, 1.54, 0.08, 0.96, 0.04, 1, 0, 0, 0.25);

  // Merge parts by material into clean binary buffers
  const binChunks = [];
  const bufferViews = [];
  const accessors = [];
  const primitives = [];
  let byteOffset = 0;

  for (let m = 0; m < materials.length; m++) {
    const group = parts.filter((p) => p.matIdx === m);
    if (group.length === 0) continue;
    const allPos = [], allNorm = [], allIdx = [];
    let vOff = 0;
    for (const p of group) {
      allPos.push(...p.pos);
      allNorm.push(...p.norm);
      for (const ix of p.idx) allIdx.push(ix + vOff);
      vOff += p.pos.length / 3;
    }
    const posArr = new Float32Array(allPos);
    const normArr = new Float32Array(allNorm);
    const idxArr = new Uint16Array(allIdx);
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < posArr.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        if (posArr[i + k] < min[k]) min[k] = posArr[i + k];
        if (posArr[i + k] > max[k]) max[k] = posArr[i + k];
      }
    }
    const pushBuf = (typed, target) => {
      const raw = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength);
      const pad = (4 - (raw.length % 4)) % 4;
      const chunk = pad ? Buffer.concat([raw, Buffer.alloc(pad)]) : raw;
      const bvIdx = bufferViews.length;
      bufferViews.push({ buffer: 0, byteOffset, byteLength: raw.length, target });
      binChunks.push(chunk);
      byteOffset += chunk.length;
      return bvIdx;
    };
    const posBv = pushBuf(posArr, 34962);
    const normBv = pushBuf(normArr, 34962);
    const idxBv = pushBuf(idxArr, 34963);

    const posAcc = accessors.length;
    accessors.push({ bufferView: posBv, componentType: 5126, count: posArr.length / 3, type: 'VEC3', min, max });
    const normAcc = accessors.length;
    accessors.push({ bufferView: normBv, componentType: 5126, count: normArr.length / 3, type: 'VEC3' });
    const idxAcc = accessors.length;
    accessors.push({ bufferView: idxBv, componentType: 5123, count: idxArr.length, type: 'SCALAR' });

    primitives.push({ attributes: { POSITION: posAcc, NORMAL: normAcc }, indices: idxAcc, material: m });
  }

  meshes.push({ name: 'PredatorMilitaryUAV', primitives });
  const binBuf = Buffer.concat(binChunks);
  const gltf = {
    asset: { version: '2.0', generator: 'Mobeen Strike AR v8.0.0 CAD Builder' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ name: 'PredatorMilitaryUAV', mesh: 0 }],
    materials,
    meshes,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuf.length }],
  };
  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jsonPad) jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);

  const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.write('glTF', 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLen, 8);
  const jsonHdr = Buffer.alloc(8);
  jsonHdr.writeUInt32LE(jsonBuf.length, 0);
  jsonHdr.write('JSON', 4);
  const binHdr = Buffer.alloc(8);
  binHdr.writeUInt32LE(binBuf.length, 0);
  binHdr.write('BIN\0', 4);
  fs.writeFileSync(outPath, Buffer.concat([header, jsonHdr, jsonBuf, binHdr, binBuf]));
}

buildLargeMilitaryUavGlb(path.join(SHOWCASE_DIR, 'drone_uav_large.glb'));
console.log('Generated Large Predator-Style Military UAV GLB: drone_uav_large.glb');
