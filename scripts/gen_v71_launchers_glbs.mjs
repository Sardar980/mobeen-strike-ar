#!/usr/bin/env node
// Mobeen Strike AR v7.1 — CAD-Beveled RPG & Launcher 3D GLTF 2.0 Generator
// Generates rpg_7.glb, mgl_40.glb, and at4_launcher.glb with authentic silhouettes & materials.
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from '../game-web/node_modules/three/build/three.module.js';

const OUT_DIR = '/home/antigravity/mobeen-strike-ar/game-web/public/models/weapons';
fs.mkdirSync(OUT_DIR, { recursive: true });

function mergeGeos(geos) {
  const posList = [], normList = [], uvList = [], idxList = [];
  let vOffset = 0;
  for (const raw of geos) {
    const g = raw.index ? raw.toNonIndexed() : raw.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    const pos = g.attributes.position;
    const norm = g.attributes.normal;
    let uv = g.attributes.uv;
    if (!uv) {
      const arr = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        arr[i * 2] = pos.getZ(i) * 1.4 + 0.5;
        arr[i * 2 + 1] = pos.getY(i) * 1.4 + 0.5;
      }
      uv = new THREE.BufferAttribute(arr, 2);
    }
    for (let i = 0; i < pos.count; i++) {
      posList.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      normList.push(norm.getX(i), norm.getY(i), norm.getZ(i));
      uvList.push(uv.getX(i), uv.getY(i));
      idxList.push(vOffset + i);
    }
    vOffset += pos.count;
  }
  return {
    positions: new Float32Array(posList),
    normals: new Float32Array(normList),
    uvs: new Float32Array(uvList),
    indices: new Uint32Array(idxList),
  };
}

function writeGlb(filePath, meshParts) {
  const buffers = [];
  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const primitives = [];
  let byteOffset = 0;

  const pushBuf = (typedArr, target) => {
    const raw = Buffer.from(typedArr.buffer, typedArr.byteOffset, typedArr.byteLength);
    const pad = (4 - (raw.length % 4)) % 4;
    const padded = pad ? Buffer.concat([raw, Buffer.alloc(pad)]) : raw;
    const viewIdx = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset, byteLength: raw.length, ...(target ? { target } : {}) });
    buffers.push(padded);
    byteOffset += padded.length;
    return viewIdx;
  };

  for (const part of meshParts) {
    const m = mergeGeos(part.geos);
    let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < m.positions.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        min[k] = Math.min(min[k], m.positions[i + k]);
        max[k] = Math.max(max[k], m.positions[i + k]);
      }
    }
    const vPos = pushBuf(m.positions, 34962);
    const vNorm = pushBuf(m.normals, 34962);
    const vUv = pushBuf(m.uvs, 34962);
    const vIdx = pushBuf(m.indices, 34963);

    const aPos = accessors.length;
    accessors.push({ bufferView: vPos, componentType: 5126, count: m.positions.length / 3, type: 'VEC3', min, max });
    const aNorm = accessors.length;
    accessors.push({ bufferView: vNorm, componentType: 5126, count: m.normals.length / 3, type: 'VEC3' });
    const aUv = accessors.length;
    accessors.push({ bufferView: vUv, componentType: 5126, count: m.uvs.length / 2, type: 'VEC2' });
    const aIdx = accessors.length;
    accessors.push({ bufferView: vIdx, componentType: 5125, count: m.indices.length, type: 'SCALAR' });

    const matIdx = materials.length;
    const c = new THREE.Color(part.color);
    materials.push({
      name: part.name || `mat_${matIdx}`,
      pbrMetallicRoughness: {
        baseColorFactor: [c.r, c.g, c.b, 1],
        metallicFactor: part.metalness ?? 0.65,
        roughnessFactor: part.roughness ?? 0.38,
      },
      ...(part.emissive ? { emissiveFactor: [new THREE.Color(part.emissive).r, new THREE.Color(part.emissive).g, new THREE.Color(part.emissive).b] } : {}),
    });
    primitives.push({
      attributes: { POSITION: aPos, NORMAL: aNorm, TEXCOORD_0: aUv },
      indices: aIdx,
      material: matIdx,
    });
  }

  const binBuf = Buffer.concat(buffers);
  const gltf = {
    asset: { version: '2.0', generator: 'MobeenStrikeAR-v7.1-LauncherCAD' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives }],
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuf.length }],
  };
  let jsonStr = JSON.stringify(gltf);
  while (Buffer.byteLength(jsonStr, 'utf8') % 4 !== 0) jsonStr += ' ';
  const jsonBuf = Buffer.from(jsonStr, 'utf8');
  const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLen, 8);
  const jsonChunk = Buffer.alloc(8);
  jsonChunk.writeUInt32LE(jsonBuf.length, 0);
  jsonChunk.writeUInt32LE(0x4e4f534a, 4);
  const binChunk = Buffer.alloc(8);
  binChunk.writeUInt32LE(binBuf.length, 0);
  binChunk.writeUInt32LE(0x004e4942, 4);
  fs.writeFileSync(filePath, Buffer.concat([header, jsonChunk, jsonBuf, binChunk, binBuf]));
}

function cyl(rTop, rBot, len, segs, rx, ry, rz, px, py, pz) {
  const g = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz);
  g.translate(px, py, pz);
  return g;
}
function box(w, h, d, px, py, pz, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz);
  g.translate(px, py, pz);
  return g;
}

// 1. RPG-7 Tactical Launcher (forward = -Z)
writeGlb(path.join(OUT_DIR, 'rpg_7.glb'), [
  {
    name: 'weapon_receiver',
    color: 0x2f363f,
    metalness: 0.78,
    roughness: 0.34,
    geos: [
      cyl(0.036, 0.036, 0.92, 24, Math.PI / 2, 0, 0, 0, 0.04, 0.02),
      // Rear Venturi exhaust cone
      cyl(0.036, 0.058, 0.19, 24, Math.PI / 2, 0, 0, 0, 0.04, 0.56),
      // Flared blast ring
      cyl(0.062, 0.062, 0.025, 24, Math.PI / 2, 0, 0, 0, 0.04, 0.65),
      // Optical PGO-7 side bracket & scope tube
      box(0.035, 0.055, 0.06, -0.048, 0.075, -0.08),
      cyl(0.021, 0.021, 0.18, 18, Math.PI / 2, 0, 0, -0.062, 0.105, -0.09),
      // Iron sights
      box(0.012, 0.045, 0.014, 0, 0.09, -0.40),
      box(0.016, 0.04, 0.014, 0, 0.088, 0.14),
    ],
  },
  {
    name: 'wood_heatguard',
    color: 0x6e4226,
    metalness: 0.12,
    roughness: 0.72,
    geos: [
      // Heat shield wrap around central tube
      cyl(0.045, 0.045, 0.34, 20, Math.PI / 2, 0, 0, 0, 0.04, 0.12),
      // Front pistol grip + rear stabilization grip
      box(0.034, 0.12, 0.042, 0, -0.045, -0.14, 0.18, 0, 0),
      box(0.032, 0.11, 0.038, 0, -0.04, 0.12, -0.14, 0, 0),
    ],
  },
  {
    name: 'warhead_olive',
    color: 0x3b4d32,
    metalness: 0.42,
    roughness: 0.48,
    geos: [
      // Rocket booster shaft protruding from muzzle
      cyl(0.028, 0.028, 0.16, 20, Math.PI / 2, 0, 0, 0, 0.04, -0.50),
      // Tapered HEAT warhead body
      cyl(0.062, 0.032, 0.15, 24, Math.PI / 2, 0, 0, 0, 0.04, -0.63),
      cyl(0.012, 0.062, 0.19, 24, Math.PI / 2, 0, 0, 0, 0.04, -0.79),
      // Impact fuse tip
      cyl(0.008, 0.012, 0.06, 16, Math.PI / 2, 0, 0, 0, 0.04, -0.91),
    ],
  },
  {
    name: 'accent_glow',
    color: 0xf59e0b,
    emissive: 0xd97706,
    metalness: 0.25,
    roughness: 0.3,
    geos: [
      // High-visibility warhead band
      cyl(0.0635, 0.0635, 0.02, 24, Math.PI / 2, 0, 0, 0, 0.04, -0.70),
    ],
  },
]);

// 2. MGL-40 Rotary 6-Round Grenade Launcher
writeGlb(path.join(OUT_DIR, 'mgl_40.glb'), [
  {
    name: 'weapon_receiver',
    color: 0x262c35,
    metalness: 0.72,
    roughness: 0.36,
    geos: [
      // Thick 40mm barrel + vented shroud
      cyl(0.034, 0.034, 0.40, 22, Math.PI / 2, 0, 0, 0, 0.055, -0.34),
      box(0.072, 0.035, 0.36, 0, 0.095, -0.30),
      // Upper receiver frame + bridge over drum
      box(0.078, 0.048, 0.28, 0, 0.135, -0.02),
      // Rear receiver housing
      box(0.072, 0.125, 0.16, 0, 0.05, 0.16),
      // Telescoping stock tubes + rubber buttpad
      cyl(0.014, 0.014, 0.28, 12, Math.PI / 2, 0, 0, -0.022, 0.06, 0.36),
      cyl(0.014, 0.014, 0.28, 12, Math.PI / 2, 0, 0, 0.022, 0.06, 0.36),
      box(0.055, 0.14, 0.038, 0, 0.03, 0.51),
      // Vertical foregrip + pistol grip
      box(0.036, 0.12, 0.04, 0, -0.045, -0.34, 0.06, 0, 0),
      box(0.036, 0.13, 0.048, 0, -0.06, 0.16, 0.22, 0, 0),
    ],
  },
  {
    name: 'rotary_drum',
    color: 0x3b4452,
    metalness: 0.85,
    roughness: 0.28,
    geos: [
      // Central 6-chamber revolving cylinder
      cyl(0.092, 0.092, 0.18, 24, Math.PI / 2, 0, 0, 0, 0.02, -0.04),
      // 6 outer fluted cylinder tubes around the drum
      ...Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return cyl(0.028, 0.028, 0.19, 14, Math.PI / 2, 0, 0, Math.cos(a) * 0.064, 0.02 + Math.sin(a) * 0.064, -0.04);
      }),
    ],
  },
  {
    name: 'accent_glow',
    color: 0xfacc15,
    emissive: 0xca8a04,
    metalness: 0.35,
    roughness: 0.28,
    geos: [
      // Brass 40mm shell tips visible inside top chambers
      cyl(0.022, 0.022, 0.035, 14, Math.PI / 2, 0, 0, 0.064, 0.02, -0.14),
      cyl(0.022, 0.022, 0.035, 14, Math.PI / 2, 0, 0, -0.064, 0.02, -0.14),
    ],
  },
]);

// 3. AT4 Anti-Armor Guided Tactical Launcher
writeGlb(path.join(OUT_DIR, 'at4_launcher.glb'), [
  {
    name: 'weapon_receiver',
    color: 0x3f4c36,
    metalness: 0.32,
    roughness: 0.56,
    geos: [
      // Main 84mm fiberglass launch tube
      cyl(0.056, 0.056, 0.96, 28, Math.PI / 2, 0, 0, 0, 0.04, 0.02),
      // Rear venturi nozzle
      cyl(0.054, 0.072, 0.16, 24, Math.PI / 2, 0, 0, 0, 0.04, 0.58),
      // Shoulder rest pad
      box(0.05, 0.09, 0.06, 0, -0.04, 0.18),
      // Firing trigger housing + forward sling ring
      box(0.048, 0.042, 0.14, 0, 0.105, -0.08),
      box(0.036, 0.11, 0.045, 0, -0.048, -0.18, 0.15, 0, 0),
    ],
  },
  {
    name: 'rubber_bumpers',
    color: 0x16191f,
    metalness: 0.14,
    roughness: 0.84,
    geos: [
      // Front and rear heavy rubber shock rings
      cyl(0.072, 0.072, 0.065, 24, Math.PI / 2, 0, 0, 0, 0.04, -0.47),
      cyl(0.078, 0.078, 0.055, 24, Math.PI / 2, 0, 0, 0, 0.04, 0.65),
      // Flip-up tactical sight covers
      box(0.024, 0.055, 0.04, -0.052, 0.095, -0.34),
      box(0.024, 0.055, 0.04, -0.052, 0.095, 0.05),
    ],
  },
  {
    name: 'accent_glow',
    color: 0xef4444,
    emissive: 0x991b1b,
    metalness: 0.2,
    roughness: 0.35,
    geos: [
      // Live HEAT identification ring around tube
      cyl(0.0578, 0.0578, 0.042, 28, Math.PI / 2, 0, 0, 0, 0.04, -0.30),
    ],
  },
]);

console.log('Generated 3 CAD-beveled v7.1 RPG & Launcher GLBs:', fs.readdirSync(OUT_DIR).filter((f) => /rpg_7|mgl_40|at4/.test(f)));
