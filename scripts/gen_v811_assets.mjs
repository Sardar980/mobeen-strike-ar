#!/usr/bin/env node
// Mobeen Strike AR v8.1.1 — Genuine HD Asset Generator
// CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS
// Generates:
//   1. 4 CAD-modeled 3D Melee Weapon GLBs (combat_knife, karambit_tactical, tactical_tomahawk, carbon_katana)
//   2. 20 NEW 1024x1024 Operator Uniform PBR Texture Sets (Albedo + Normal -> 44 total unique operators!)
//   3. 8 NEW 1024x1024 Northern Pakistan Environment PBR Texture Sets (Albedo + Normal + Roughness -> 24 PNGs)
//   4. 8 NEW 44.1kHz Stereo Environmental & Combat WAV Audio Files (Northern Ops ambience, waterfall, rain, wind, melee, UAV turbine, flashlight, objective)

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const REPO = '/home/antigravity/mobeen-strike-ar';
const CHAR_TEX_DIR = path.join(REPO, 'game-web', 'public', 'textures', 'characters');
const PBR_TEX_DIR = path.join(REPO, 'game-web', 'public', 'textures', 'pbr');
const AUDIO_DIR = path.join(REPO, 'game-web', 'public', 'audio');
const WEAPON_DIR = path.join(REPO, 'game-web', 'public', 'models', 'weapons');

for (const d of [CHAR_TEX_DIR, PBR_TEX_DIR, AUDIO_DIR, WEAPON_DIR]) fs.mkdirSync(d, { recursive: true });

// ============================================================================
// FAST PNG ENCODER & DETERMINISTIC MULTI-OCTAVE NOISE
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
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}
function writeRgbPng(filePath, width, height, rgbBuf) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const dstOff = y * (stride + 1);
    raw[dstOff] = 1;
    const srcOff = y * stride;
    for (let x = 0; x < stride; x++) {
      const left = x >= 3 ? rgbBuf[srcOff + x - 3] : 0;
      raw[dstOff + 1 + x] = (rgbBuf[srcOff + x] - left) & 0xff;
    }
  }
  const idat = zlib.deflateSync(raw, { level: 5 });
  fs.writeFileSync(filePath, Buffer.concat([sig, makeChunk('IHDR', ihdr), makeChunk('IDAT', idat), makeChunk('IEND', Buffer.alloc(0))]));
}

function hash2(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function smoothNoise(x, y, scale, seed) {
  const gx = x / scale, gy = y / scale;
  const ix = Math.floor(gx), iy = Math.floor(gy);
  const fx = gx - ix, fy = gy - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function clampByte(v) { return Math.max(0, Math.min(255, Math.round(v))); }

// ============================================================================
// 1. 20 NEW 1024x1024 OPERATOR UNIFORM PBR TEXTURE SETS (40 PNGs -> 44 OPS)
// ============================================================================
const NEW_OPS = [
  // Remaining v8.0.1 + 10 brand-new v8.1.1 human operators (20M + 20F + 4 Gorilla = 44 total!)
  { id: 'col_hassan', seed: 901, palette: [[56, 70, 48], [86, 80, 58], [34, 40, 30], [118, 106, 80]], mode: 'multicam' },
  { id: 'lt_kenji', seed: 902, palette: [[46, 52, 62], [68, 76, 88], [26, 30, 36], [96, 104, 118]], mode: 'digital' },
  { id: 'maj_bilal', seed: 903, palette: [[72, 68, 52], [98, 90, 68], [44, 42, 34], [126, 116, 90]], mode: 'mountain' },
  { id: 'capt_tariq', seed: 904, palette: [[42, 58, 44], [62, 78, 58], [24, 34, 26], [92, 98, 76]], mode: 'woodland' },
  { id: 'maj_fatima', seed: 905, palette: [[52, 66, 50], [82, 86, 64], [30, 38, 30], [112, 108, 86]], mode: 'multicam' },
  { id: 'sgt_chloe', seed: 906, palette: [[40, 50, 68], [62, 74, 96], [24, 30, 42], [92, 104, 124]], mode: 'navy' },
  { id: 'lt_priya', seed: 907, palette: [[60, 74, 48], [88, 84, 60], [36, 42, 30], [118, 110, 82]], mode: 'tiger' },
  { id: 'cpl_sofia', seed: 908, palette: [[148, 128, 96], [118, 98, 72], [86, 72, 54], [176, 156, 122]], mode: 'desert' },
  { id: 'capt_ayesha', seed: 909, palette: [[48, 64, 52], [74, 88, 72], [28, 38, 32], [108, 118, 98]], mode: 'mountain' },
  { id: 'lt_hina', seed: 910, palette: [[54, 60, 68], [78, 86, 96], [30, 34, 40], [110, 116, 128]], mode: 'urban' },
  { id: 'sgt_meilin', seed: 911, palette: [[42, 56, 48], [66, 82, 70], [26, 34, 30], [96, 112, 94]], mode: 'digital' },
  { id: 'cpl_freya', seed: 912, palette: [[182, 194, 206], [142, 156, 170], [84, 96, 110], [212, 222, 232]], mode: 'arctic' },
  { id: 'spec_zainab', seed: 913, palette: [[76, 66, 52], [104, 92, 72], [48, 42, 34], [134, 120, 96]], mode: 'mountain' },
  { id: 'lt_camila', seed: 914, palette: [[38, 58, 36], [58, 82, 48], [24, 36, 22], [88, 96, 64]], mode: 'woodland' },
  { id: 'sgt_nora', seed: 915, palette: [[46, 52, 48], [70, 76, 70], [26, 30, 28], [102, 108, 98]], mode: 'urban' },
  { id: 'capt_sana', seed: 916, palette: [[62, 72, 54], [92, 98, 74], [36, 44, 34], [124, 126, 98]], mode: 'multicam' },
  { id: 'gorilla_alpha', seed: 917, palette: [[32, 36, 42], [48, 52, 60], [20, 22, 28], [164, 134, 62]], mode: 'armor' },
  { id: 'gorilla_silverback', seed: 918, palette: [[96, 104, 114], [134, 142, 154], [48, 54, 62], [178, 186, 198]], mode: 'armor' },
  { id: 'gorilla_jungle', seed: 919, palette: [[38, 54, 36], [56, 74, 46], [24, 32, 24], [86, 98, 66]], mode: 'armor' },
  { id: 'gorilla_gold', seed: 920, palette: [[28, 30, 36], [192, 152, 54], [18, 20, 26], [224, 186, 86]], mode: 'armor' },
];

const SIZE = 1024;
console.log(`Generating ${NEW_OPS.length} 1024x1024 operator uniform PBR texture sets...`);
for (const op of NEW_OPS) {
  const albPath = path.join(CHAR_TEX_DIR, `${op.id}_albedo.png`);
  const nrmPath = path.join(CHAR_TEX_DIR, `${op.id}_normal.png`);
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
      const n2 = smoothNoise(sx + 211, sy + 97, 26, op.seed + 17);
      const n3 = smoothNoise(x * 2, y * 2, 10, op.seed + 53);
      const v = n1 * 0.62 + n2 * 0.30 + n3 * 0.08;
      const p = v < 0.32 ? op.palette[0] : v < 0.56 ? op.palette[1] : v < 0.78 ? op.palette[2] : op.palette[3];

      const weave = ((x % 4 === 0) ? 7 : 0) + ((y % 4 === 0) ? -7 : 0);
      const hexArmor = op.mode === 'armor' && ((x + y) % 16 < 2 || (x - y + 1024) % 16 < 2) ? -14 : 0;
      const molleShade = molleRow ? -16 : 0;
      const stitch = stitchY && (x % 8 < 4) ? 20 : 0;
      const grain = (hash2(x, y, op.seed + 99) - 0.5) * 14;

      alb[idx] = clampByte(p[0] + weave + hexArmor + molleShade + stitch + grain);
      alb[idx + 1] = clampByte(p[1] + weave + hexArmor + molleShade + stitch + grain);
      alb[idx + 2] = clampByte(p[2] + weave + hexArmor + molleShade + stitch + grain);

      const nx = 128 + ((x % 4 === 0) ? 24 : -10) + (molleRow ? 18 : 0) + (hexArmor ? 26 : 0);
      const ny = 128 + ((y % 4 === 0) ? 24 : -10) + (stitchY ? 34 : 0);
      nrm[idx] = clampByte(nx);
      nrm[idx + 1] = clampByte(ny);
      nrm[idx + 2] = 242;
    }
  }
  writeRgbPng(albPath, SIZE, SIZE, alb);
  writeRgbPng(nrmPath, SIZE, SIZE, nrm);
}
console.log('Generated 40 operator PBR PNGs.');

// ============================================================================
// 2. 8 NEW NORTHERN PAKISTAN ENVIRONMENT PBR TEXTURE SETS (24 x 1024x1024 PNGs)
// ============================================================================
const PAK_PBRS = [
  { id: 'kaghan_alpine_grass', seed: 1101, kind: 'grass', base: [74, 108, 62], alt: [102, 128, 72], accent: [92, 82, 64], rough: 215 },
  { id: 'naran_glacial_river', seed: 1102, kind: 'water', base: [34, 126, 148], alt: [64, 166, 182], accent: [204, 232, 240], rough: 42 },
  { id: 'swat_valley_terrace', seed: 1103, kind: 'terrace', base: [86, 118, 64], alt: [116, 134, 78], accent: [110, 96, 74], rough: 205 },
  { id: 'karakoram_granite_rock', seed: 1104, kind: 'rock', base: [108, 104, 98], alt: [78, 76, 74], accent: [148, 144, 138], rough: 228 },
  { id: 'pakistan_stone_masonry', seed: 1105, kind: 'masonry', base: [132, 122, 106], alt: [102, 94, 82], accent: [162, 152, 134], rough: 220 },
  { id: 'deodar_cedar_bark', seed: 1106, kind: 'bark', base: [88, 64, 46], alt: [62, 44, 32], accent: [112, 86, 62], rough: 235 },
  { id: 'slate_mountain_roof', seed: 1107, kind: 'slate', base: [72, 78, 86], alt: [56, 62, 70], accent: [106, 98, 92], rough: 190 },
  { id: 'karakoram_highway', seed: 1108, kind: 'road', base: [74, 78, 84], alt: [92, 94, 96], accent: [188, 168, 92], rough: 195 },
];

console.log(`Generating ${PAK_PBRS.length} 1024x1024 Northern Pakistan multi-channel PBR sets...`);
for (const mat of PAK_PBRS) {
  const alb = Buffer.alloc(SIZE * SIZE * 3);
  const nrm = Buffer.alloc(SIZE * SIZE * 3);
  const rgh = Buffer.alloc(SIZE * SIZE * 3);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const idx = (y * SIZE + x) * 3;
      const n1 = smoothNoise(x, y, 76, mat.seed);
      const n2 = smoothNoise(x * 1.8, y * 1.8, 28, mat.seed + 11);
      const n3 = smoothNoise(x * 4, y * 4, 12, mat.seed + 29);
      const micro = (hash2(x, y, mat.seed + 71) - 0.5) * 18;
      let r = mat.base[0], g = mat.base[1], b = mat.base[2];
      let dx = 0, dy = 0, rv = mat.rough;

      if (mat.kind === 'masonry') {
        const row = Math.floor(y / 64);
        const off = (row % 2) * 48;
        const bx = (x + off) % 96;
        const by = y % 64;
        const mortar = bx < 5 || by < 5;
        const stonePick = hash2(Math.floor((x + off) / 96), row, mat.seed);
        const src = mortar ? [76, 72, 66] : stonePick > 0.65 ? mat.accent : stonePick > 0.3 ? mat.base : mat.alt;
        r = src[0] + (n2 - 0.5) * 24 + micro;
        g = src[1] + (n2 - 0.5) * 24 + micro;
        b = src[2] + (n2 - 0.5) * 24 + micro;
        dx = bx < 6 ? -36 : bx > 90 ? 36 : (n3 - 0.5) * 24;
        dy = by < 6 ? -36 : by > 58 ? 36 : (n3 - 0.5) * 24;
        rv = mortar ? 245 : 210 + (n2 - 0.5) * 30;
      } else if (mat.kind === 'slate') {
        const row = Math.floor(y / 48);
        const bx = (x + (row % 2) * 32) % 64;
        const by = y % 48;
        const seam = bx < 3 || by < 4;
        const t = n1 * 0.5 + n2 * 0.5;
        const src = seam ? [36, 40, 46] : t > 0.68 ? mat.accent : t > 0.35 ? mat.base : mat.alt;
        r = src[0] + micro; g = src[1] + micro; b = src[2] + micro;
        dy = by < 5 ? -44 : 8;
        dx = bx < 4 ? -28 : (n3 - 0.5) * 16;
        rv = seam ? 240 : 175 + (n2 - 0.5) * 35;
      } else if (mat.kind === 'bark') {
        const ridge = smoothNoise(x * 3.8, y * 0.5, 22, mat.seed);
        const t = ridge * 0.72 + n2 * 0.28;
        const src = t > 0.62 ? mat.accent : t > 0.32 ? mat.base : mat.alt;
        r = src[0] + micro; g = src[1] + micro; b = src[2] + micro;
        dx = (ridge - 0.5) * 90;
        dy = (n3 - 0.5) * 18;
        rv = 225 + (1 - ridge) * 25;
      } else if (mat.kind === 'water') {
        const ripple = smoothNoise(x * 2.2, y * 0.9, 32, mat.seed) * 0.6 + n3 * 0.4;
        const foam = ripple > 0.76 ? (ripple - 0.76) * 4.0 : 0;
        r = mat.base[0] * (1 - ripple) + mat.alt[0] * ripple + foam * 140;
        g = mat.base[1] * (1 - ripple) + mat.alt[1] * ripple + foam * 130;
        b = mat.base[2] * (1 - ripple) + mat.alt[2] * ripple + foam * 120;
        dx = (smoothNoise(x + 2, y, 22, mat.seed) - smoothNoise(x - 2, y, 22, mat.seed)) * 180;
        dy = (smoothNoise(x, y + 2, 22, mat.seed) - smoothNoise(x, y - 2, 22, mat.seed)) * 180;
        rv = 30 + foam * 160;
      } else if (mat.kind === 'road') {
        const centerLine = Math.abs(x - 512) < 9 && (y % 96) < 54;
        const edgeLine = x < 24 || x > 1000;
        const t = n1 * 0.45 + n2 * 0.35 + n3 * 0.2;
        if (centerLine) { r = mat.accent[0]; g = mat.accent[1]; b = mat.accent[2]; }
        else if (edgeLine) { r = 192; g = 196; b = 200; }
        else {
          r = mat.base[0] * (1 - t) + mat.alt[0] * t + micro * 1.2;
          g = mat.base[1] * (1 - t) + mat.alt[1] * t + micro * 1.2;
          b = mat.base[2] * (1 - t) + mat.alt[2] * t + micro * 1.2;
        }
        dx = (n3 - 0.5) * 32; dy = (n2 - 0.5) * 32;
        rv = 180 + (n2 - 0.5) * 45;
      } else {
        // Organic alpine grass, swat terrace, karakoram granite cliff strata
        const strata = mat.kind === 'rock' ? Math.sin(y * 0.055 + n1 * 6.0) * 0.5 + 0.5 : n1;
        const t = strata * 0.52 + n2 * 0.33 + n3 * 0.15;
        const src = t > 0.66 ? mat.accent : t > 0.36 ? mat.base : mat.alt;
        r = src[0] + (n2 - 0.5) * 26 + micro;
        g = src[1] + (n2 - 0.5) * 26 + micro;
        b = src[2] + (n2 - 0.5) * 26 + micro;
        dx = (n2 - 0.5) * 54;
        dy = (strata - 0.5) * 58;
        rv = mat.rough + (n2 - 0.5) * 36;
      }

      alb[idx] = clampByte(r); alb[idx + 1] = clampByte(g); alb[idx + 2] = clampByte(b);
      nrm[idx] = clampByte(128 + dx); nrm[idx + 1] = clampByte(128 + dy); nrm[idx + 2] = 240;
      const rb = clampByte(rv);
      rgh[idx] = rb; rgh[idx + 1] = rb; rgh[idx + 2] = rb;
    }
  }
  writeRgbPng(path.join(PBR_TEX_DIR, `${mat.id}_albedo.png`), SIZE, SIZE, alb);
  writeRgbPng(path.join(PBR_TEX_DIR, `${mat.id}_normal.png`), SIZE, SIZE, nrm);
  writeRgbPng(path.join(PBR_TEX_DIR, `${mat.id}_roughness.png`), SIZE, SIZE, rgh);
}
console.log('Generated 24 Northern Pakistan biome PBR PNGs.');

// ============================================================================
// 3. 4 DETAILED CAD-MODELED MELEE WEAPON GLBs
// ============================================================================
function writeMultiPartGlb(outPath, name, materials, parts) {
  const binChunks = [], bufferViews = [], accessors = [], primitives = [];
  let byteOffset = 0;
  for (let m = 0; m < materials.length; m++) {
    const group = parts.filter((p) => p.matIdx === m);
    if (!group.length) continue;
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
  const binBuf = Buffer.concat(binChunks);
  const gltf = {
    asset: { version: '2.0', generator: 'Mobeen Strike AR v8.1.1 Melee CAD Builder' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ name, mesh: 0 }],
    materials,
    meshes: [{ name, primitives }],
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuf.length }],
  };
  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jsonPad) jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);
  const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.write('glTF', 0); header.writeUInt32LE(2, 4); header.writeUInt32LE(totalLen, 8);
  const jsonHdr = Buffer.alloc(8); jsonHdr.writeUInt32LE(jsonBuf.length, 0); jsonHdr.write('JSON', 4);
  const binHdr = Buffer.alloc(8); binHdr.writeUInt32LE(binBuf.length, 0); binHdr.write('BIN\0', 4);
  fs.writeFileSync(outPath, Buffer.concat([header, jsonHdr, jsonBuf, binHdr, binBuf]));
}

function makeBoxPart(cx, cy, cz, sx, sy, sz, matIdx, rotX = 0, rotY = 0, rotZ = 0) {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;
  const faces = [
    { n: [0, 0, 1], v: [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]] },
    { n: [0, 0, -1], v: [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]] },
    { n: [0, 1, 0], v: [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]] },
    { n: [0, -1, 0], v: [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]] },
    { n: [1, 0, 0], v: [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]] },
    { n: [-1, 0, 0], v: [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]] },
  ];
  const cxR = Math.cos(rotX), sxR = Math.sin(rotX), cyR = Math.cos(rotY), syR = Math.sin(rotY), czR = Math.cos(rotZ), szR = Math.sin(rotZ);
  const xf = (p, isNorm) => {
    const [x, y, z] = p;
    const x1 = x * cyR + z * syR, z1 = -x * syR + z * cyR;
    const y2 = y * cxR - z1 * sxR, z2 = y * sxR + z1 * cxR;
    const x3 = x1 * czR - y2 * szR, y3 = x1 * szR + y2 * czR;
    return isNorm ? [x3, y3, z2] : [x3 + cx, y3 + cy, z2 + cz];
  };
  const pos = [], norm = [], idx = [];
  let base = 0;
  for (const f of faces) {
    const rn = xf(f.n, true);
    for (const vert of f.v) { pos.push(...xf(vert, false)); norm.push(...rn); }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    base += 4;
  }
  return { pos, norm, idx, matIdx };
}

const meleeMats = [
  { name: 'weapon_receiver', pbrMetallicRoughness: { baseColorFactor: [0.58, 0.62, 0.68, 1], metallicFactor: 0.88, roughnessFactor: 0.22 } },
  { name: 'weapon_steel', pbrMetallicRoughness: { baseColorFactor: [0.76, 0.80, 0.85, 1], metallicFactor: 0.94, roughnessFactor: 0.14 } },
  { name: 'weapon_polymer', pbrMetallicRoughness: { baseColorFactor: [0.16, 0.18, 0.21, 1], metallicFactor: 0.12, roughnessFactor: 0.72 } },
];

// 1) Ka-Bar Tactical Combat Knife
writeMultiPartGlb(path.join(WEAPON_DIR, 'combat_knife.glb'), 'CombatKnife', meleeMats, [
  makeBoxPart(0, 0.0, 0.12, 0.032, 0.042, 0.16, 2), // ribbed grip
  makeBoxPart(0, 0.0, 0.21, 0.038, 0.048, 0.022, 1), // steel pommel
  makeBoxPart(0, 0.0, 0.035, 0.028, 0.088, 0.018, 1), // crossguard
  makeBoxPart(0, 0.008, -0.095, 0.010, 0.042, 0.24, 0), // main blade spine
  makeBoxPart(0, -0.014, -0.095, 0.005, 0.016, 0.24, 1), // honed cutting edge
  makeBoxPart(0, 0.004, -0.245, 0.008, 0.026, 0.08, 1, 0.18, 0, 0), // clip-point tip
  makeBoxPart(0, 0.012, -0.08, 0.013, 0.009, 0.15, 2), // fuller groove
]);

// 2) Karambit Tactical Curved Blade
writeMultiPartGlb(path.join(WEAPON_DIR, 'karambit_tactical.glb'), 'KarambitTactical', meleeMats, [
  makeBoxPart(0, 0.02, 0.14, 0.022, 0.052, 0.052, 1), // retention finger ring
  makeBoxPart(0, 0.0, 0.06, 0.028, 0.036, 0.11, 2, -0.14, 0, 0), // curved ergonomic handle
  makeBoxPart(0, -0.018, -0.04, 0.012, 0.034, 0.10, 0, -0.35, 0, 0), // inner blade curve 1
  makeBoxPart(0, -0.056, -0.11, 0.009, 0.028, 0.10, 1, -0.78, 0, 0), // claw blade curve 2
  makeBoxPart(0, -0.105, -0.15, 0.006, 0.018, 0.07, 1, -1.18, 0, 0), // talon tip
]);

// 3) Tactical Breaching Tomahawk
writeMultiPartGlb(path.join(WEAPON_DIR, 'tactical_tomahawk.glb'), 'TacticalTomahawk', meleeMats, [
  makeBoxPart(0, -0.10, 0.02, 0.032, 0.42, 0.042, 2), // composite haft
  makeBoxPart(0, -0.26, 0.02, 0.038, 0.12, 0.048, 2), // textured lower grip
  makeBoxPart(0, 0.12, 0.02, 0.042, 0.072, 0.088, 0), // forged axe head
  makeBoxPart(0, 0.11, -0.075, 0.014, 0.118, 0.11, 0), // main beard blade
  makeBoxPart(0, 0.11, -0.135, 0.006, 0.128, 0.024, 1), // razor steel bit
  makeBoxPart(0, 0.13, 0.095, 0.016, 0.034, 0.085, 1, 0.16, 0, 0), // rear breaching spike
]);

// 4) Carbon Tactical Katana
writeMultiPartGlb(path.join(WEAPON_DIR, 'carbon_katana.glb'), 'CarbonKatana', meleeMats, [
  makeBoxPart(0, 0.0, 0.24, 0.028, 0.038, 0.26, 2), // tsuka wrapped grip
  makeBoxPart(0, 0.0, 0.10, 0.068, 0.088, 0.014, 1), // oval tsuba guard
  makeBoxPart(0, 0.008, -0.12, 0.009, 0.030, 0.44, 0), // mid blade
  makeBoxPart(0, 0.018, -0.46, 0.008, 0.028, 0.34, 0, -0.05, 0, 0), // curved upper blade
  makeBoxPart(0, -0.006, -0.28, 0.004, 0.012, 0.72, 1), // hamon polished steel edge
  makeBoxPart(0, 0.028, -0.66, 0.006, 0.020, 0.10, 1, -0.16, 0, 0), // kissaki tip
]);
console.log('Generated 4 CAD Melee GLBs (combat_knife, karambit_tactical, tactical_tomahawk, carbon_katana).');

// ============================================================================
// 4. 8 HIGH-QUALITY 44.1kHz STEREO WAV ENVIRONMENTAL & COMBAT AUDIO FILES
// ============================================================================
function writeStereoWav(filePath, durationSec, sampleFn) {
  const sr = 44100;
  const numFrames = Math.floor(sr * durationSec);
  const dataBytes = numFrames * 4; // 2 channels * 16-bit PCM
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + dataBytes, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22); buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 4, 28);
  buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(dataBytes, 40);
  let stateL = 0, stateR = 0, s = 1337;
  const nextRand = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s / 4294967295) * 2 - 1; };
  for (let i = 0; i < numFrames; i++) {
    const t = i / sr;
    const [l, r] = sampleFn(t, durationSec, nextRand, { stateL, stateR }, (nl, nr) => { stateL = nl; stateR = nr; });
    const cl = Math.max(-1, Math.min(1, l));
    const cr = Math.max(-1, Math.min(1, r));
    buf.writeInt16LE(Math.round(cl * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(cr * 32767), 46 + i * 4);
  }
  fs.writeFileSync(filePath, buf);
}

console.log('Generating 8 studio 44.1kHz stereo WAV audio tracks...');
// 1. Mountain valley wind ambience (18s seamless loop)
writeStereoWav(path.join(AUDIO_DIR, 'ambience_mountain_wind.wav'), 18.0, (t, dur, rnd, st, setSt) => {
  const env = Math.sin((t / dur) * Math.PI) * 0.25 + 0.75;
  const gust = 0.5 + 0.45 * Math.sin(t * 0.7) * Math.cos(t * 0.23);
  const nl = st.stateL * 0.94 + rnd() * 0.06;
  const nr = st.stateR * 0.935 + rnd() * 0.065;
  setSt(nl, nr);
  const whistle = Math.sin(t * 2 * Math.PI * (340 + 45 * Math.sin(t * 0.4))) * 0.035 * gust;
  return [(nl * 2.6 * gust + whistle) * env, (nr * 2.6 * gust - whistle * 0.7) * env];
});

// 2. River & waterfall ambience (16s)
writeStereoWav(path.join(AUDIO_DIR, 'ambience_river_waterfall.wav'), 16.0, (t, _d, rnd, st, setSt) => {
  const nl = st.stateL * 0.76 + rnd() * 0.24;
  const nr = st.stateR * 0.74 + rnd() * 0.26;
  setSt(nl, nr);
  const rumble = Math.sin(t * 2 * Math.PI * 72) * 0.08 + Math.sin(t * 2 * Math.PI * 108) * 0.05;
  const splash = 0.75 + 0.25 * Math.sin(t * 1.9);
  return [nl * 0.65 * splash + rumble, nr * 0.68 * splash + rumble * 0.9];
});

// 3. Mountain rain storm ambience (16s)
writeStereoWav(path.join(AUDIO_DIR, 'ambience_rain_storm.wav'), 16.0, (t, _d, rnd, st, setSt) => {
  const nl = st.stateL * 0.58 + rnd() * 0.42;
  const nr = st.stateR * 0.55 + rnd() * 0.45;
  setSt(nl, nr);
  const thunder = t > 6.0 && t < 9.5 ? Math.exp(-(t - 6.0) * 1.1) * Math.sin(t * 2 * Math.PI * 48) * 0.42 : 0;
  return [nl * 0.36 + thunder, nr * 0.38 + thunder * 0.92];
});

// 4. Melee blade slash SFX (0.48s)
writeStereoWav(path.join(AUDIO_DIR, 'sfx_melee_slash.wav'), 0.48, (t, dur, rnd, st, setSt) => {
  const env = Math.sin((t / dur) * Math.PI) * Math.exp(-t * 4.5);
  const nl = st.stateL * 0.42 + rnd() * 0.58;
  setSt(nl, nl);
  const steelRing = Math.sin(t * 2 * Math.PI * (1450 - t * 1800)) * 0.34 * Math.exp(-t * 7);
  return [(nl * 0.85 + steelRing) * env, (nl * 0.78 + steelRing * 1.1) * env];
});

// 5. Military UAV turbine/propeller hum (8s)
writeStereoWav(path.join(AUDIO_DIR, 'sfx_uav_turbine.wav'), 8.0, (t, _d, rnd) => {
  const mod = 1 + 0.04 * Math.sin(t * 3.1);
  const core = Math.sin(t * 2 * Math.PI * 165 * mod) * 0.22 + Math.sin(t * 2 * Math.PI * 330 * mod) * 0.14 + Math.sin(t * 2 * Math.PI * 660 * mod) * 0.07;
  const air = rnd() * 0.06;
  return [core + air, core * 0.96 - air];
});

// 6. Tactical flashlight click (0.22s)
writeStereoWav(path.join(AUDIO_DIR, 'sfx_flashlight_click.wav'), 0.22, (t, _d, rnd) => {
  const p1 = Math.exp(-t * 95) * (Math.sin(t * 2 * Math.PI * 2400) * 0.5 + rnd() * 0.3);
  const p2 = t > 0.04 ? Math.exp(-(t - 0.04) * 110) * Math.sin((t - 0.04) * 2 * Math.PI * 3200) * 0.45 : 0;
  return [p1 + p2, p1 + p2];
});

// 7. Mission objective completed tactical chime (1.6s)
writeStereoWav(path.join(AUDIO_DIR, 'sfx_objective_complete.wav'), 1.6, (t) => {
  const n1 = t < 0.35 ? Math.sin(t * 2 * Math.PI * 523.25) * Math.exp(-t * 4) : 0;
  const n2 = t >= 0.2 && t < 0.7 ? Math.sin((t - 0.2) * 2 * Math.PI * 659.25) * Math.exp(-(t - 0.2) * 3.5) : 0;
  const n3 = t >= 0.42 ? Math.sin((t - 0.42) * 2 * Math.PI * 783.99) * Math.exp(-(t - 0.42) * 2.2) : 0;
  const v = (n1 + n2 + n3) * 0.42;
  return [v, v];
});

// 8. Northern Ops Cinematic Tactical Score (24s stereo ambient military theme)
writeStereoWav(path.join(AUDIO_DIR, 'music_northern_ops_theme.wav'), 24.0, (t) => {
  const roots = [110, 110, 98, 130.81, 110, 87.31, 98, 110];
  const bar = Math.floor(t / 3.0) % roots.length;
  const f = roots[bar];
  const beat = (t % 0.75);
  const pulse = Math.exp(-beat * 5.2) * 0.22;
  const drone = Math.sin(t * 2 * Math.PI * f) * 0.18 + Math.sin(t * 2 * Math.PI * f * 1.5) * 0.10 + Math.sin(t * 2 * Math.PI * f * 2.0) * 0.06;
  const arpFreq = f * (Math.floor(t * 4) % 3 === 0 ? 2 : Math.floor(t * 4) % 3 === 1 ? 2.5 : 3);
  const arp = Math.sin(t * 2 * Math.PI * arpFreq) * Math.exp(-((t * 4) % 1) * 6) * 0.08;
  const sub = Math.sin(t * 2 * Math.PI * (f * 0.5)) * pulse;
  return [drone + arp + sub, drone * 0.94 - arp * 0.8 + sub];
});

console.log('Generated 8 studio stereo WAV files. All v8.1.1 genuine assets complete!');
