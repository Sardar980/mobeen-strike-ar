#!/usr/bin/env node
// Mobeen Strike AR v7.0 — Expanded CAD-Beveled GLTF 2.0 Generator
// Generates 6 additional unique weapons (total 24 weapons), 9 additional Gunsmith attachments (total 18),
// 10 distinct 3D throwable/grenade models, and 6 functional 3D armor/helmet models!
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from '../game-web/node_modules/three/build/three.module.js';

const PUBLIC = '/home/antigravity/mobeen-strike-ar/game-web/public/models';
for (const d of ['weapons', 'attachments', 'throwables', 'gear']) {
  fs.mkdirSync(path.join(PUBLIC, d), { recursive: true });
}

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
        roughnessFactor: part.roughness ?? 0.35,
      },
      ...(part.emissive ? { emissiveFactor: (() => { const ec = new THREE.Color(part.emissive); return [ec.r, ec.g, ec.b]; })() } : {}),
    });

    primitives.push({
      attributes: { POSITION: aPos, NORMAL: aNorm, TEXCOORD_0: aUv },
      indices: aIdx,
      material: matIdx,
    });
  }

  const binBuf = Buffer.concat(buffers);
  const gltf = {
    asset: { version: '2.0', generator: 'Mobeen Strike AR v7.0 CAD Builder' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ name: path.basename(filePath, '.glb'), mesh: 0 }],
    meshes: [{ name: path.basename(filePath, '.glb'), primitives }],
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuf.length }],
  };
  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jPad) jsonBuf = Buffer.concat([jsonBuf, Buffer.from(' '.repeat(jPad))]);

  const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLen, 8);

  const jHdr = Buffer.alloc(8);
  jHdr.writeUInt32LE(jsonBuf.length, 0);
  jHdr.writeUInt32LE(0x4e4f534a, 4);

  const bHdr = Buffer.alloc(8);
  bHdr.writeUInt32LE(binBuf.length, 0);
  bHdr.writeUInt32LE(0x004e4942, 4);

  fs.writeFileSync(filePath, Buffer.concat([header, jHdr, jsonBuf, bHdr, binBuf]));
}

function box(w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d, 2, 2, 2);
  g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z);
  return g;
}
function cyl(rt, rb, len, seg, x = 0, y = 0, z = 0, rx = Math.PI / 2, rz = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, len, seg);
  g.rotateX(rx); g.rotateZ(rz); g.translate(x, y, z);
  return g;
}
function sph(r, seg, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const g = new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4));
  g.scale(sx, sy, sz); g.translate(x, y, z);
  return g;
}
function extrudeProfile(pts, depth, bevel = 0.006, offsetZ = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 });
  g.translate(0, 0, -depth / 2);
  g.rotateY(Math.PI / 2);
  g.translate(0, 0, offsetZ);
  return g;
}

// ---------- 1. 6 ADDITIONAL UNIQUE WEAPONS (TOTAL 24 DISTINCT WEAPON GLBs) ----------
const EXTRA_WEAPONS = {
  m16_tactical: () => [
    { name: 'receiver', color: '#272c34', metalness: 0.84, roughness: 0.30, geos: [
      extrudeProfile([[-0.18,-0.04],[0.24,-0.04],[0.24,0.06],[0.14,0.10],[-0.10,0.10],[-0.18,0.06]], 0.052),
      box(0.042, 0.025, 0.36, 0, 0.095, -0.02), // Carry handle rail
      cyl(0.015, 0.015, 0.44, 16, 0, 0.04, -0.44), // Long precision barrel
      cyl(0.024, 0.020, 0.06, 12, 0, 0.04, -0.66), // Flash hider
      box(0.012, 0.07, 0.03, 0, 0.08, -0.52), // Classic A-frame front sight
    ]},
    { name: 'polymer', color: '#171b22', metalness: 0.25, roughness: 0.68, geos: [
      box(0.056, 0.068, 0.32, 0, 0.03, -0.30), // Ribbed handguard
      box(0.044, 0.13, 0.28, 0, -0.02, 0.34),  // Full fixed rifle stock
      box(0.034, 0.14, 0.05, 0, -0.10, 0.12, -0.25), // Pistol grip
      box(0.032, 0.19, 0.068, 0, -0.13, -0.08, 0.12), // 30-rd STANAG mag
    ]},
  ],
  mp7_suppressed: () => [
    { name: 'chassis', color: '#222831', metalness: 0.72, roughness: 0.36, geos: [
      extrudeProfile([[-0.20,-0.04],[0.18,-0.04],[0.18,0.07],[-0.20,0.07]], 0.054),
      cyl(0.022, 0.022, 0.22, 18, 0, 0.025, -0.30), // Integrated tactical suppressor
      box(0.026, 0.018, 0.34, 0, 0.078, -0.01), // Top Picatinny rail
    ]},
    { name: 'grips', color: '#14181e', metalness: 0.22, roughness: 0.72, geos: [
      box(0.032, 0.15, 0.046, 0, -0.11, 0.06, -0.18), // Mag-in-grip
      box(0.026, 0.11, 0.034, 0, -0.09, -0.14), // Folding vertical foregrip
      box(0.024, 0.09, 0.04, 0, -0.20, 0.08, -0.18), // Extended 40-rd mag base
      box(0.012, 0.012, 0.20, 0.024, 0.02, 0.24), // Collapsible wire stock R
      box(0.012, 0.012, 0.20, -0.024, 0.02, 0.24), // Collapsible wire stock L
      box(0.054, 0.11, 0.025, 0, -0.01, 0.34), // Buttpad
    ]},
  ],
  aa12_autoshotgun: () => [
    { name: 'body', color: '#2d343e', metalness: 0.65, roughness: 0.42, geos: [
      extrudeProfile([[-0.34,-0.06],[0.36,-0.06],[0.36,0.09],[-0.28,0.09],[-0.34,0.04]], 0.072),
      cyl(0.024, 0.024, 0.24, 16, 0, 0.04, -0.44), // Heavy 12ga barrel
      box(0.036, 0.022, 0.40, 0, 0.10, -0.04),
    ]},
    { name: 'drum', color: '#191e26', metalness: 0.45, roughness: 0.55, geos: [
      cyl(0.11, 0.11, 0.095, 22, 0, -0.14, -0.10, Math.PI / 2), // Massive 20-shell drum mag!
      box(0.038, 0.13, 0.052, 0, -0.11, 0.08, -0.22),
      box(0.056, 0.14, 0.18, 0, -0.01, 0.38),
    ]},
  ],
  svd_semi_sniper: () => [
    { name: 'steel', color: '#232830', metalness: 0.88, roughness: 0.26, geos: [
      extrudeProfile([[-0.22,-0.04],[0.26,-0.04],[0.26,0.06],[-0.22,0.06]], 0.048),
      cyl(0.013, 0.015, 0.62, 16, 0, 0.038, -0.52), // Extra long marksman barrel
      cyl(0.019, 0.016, 0.09, 12, 0, 0.038, -0.84), // Slotted SVD flash hider
      cyl(0.026, 0.024, 0.26, 18, 0, 0.125, -0.02), // PSO-1 integrated scope
      box(0.030, 0.12, 0.075, 0, -0.10, -0.08, 0.08), // 10-rd DMR box mag
    ]},
    { name: 'wood', color: '#6b4226', metalness: 0.12, roughness: 0.64, geos: [
      box(0.052, 0.062, 0.34, 0, 0.02, -0.36), // Vented wooden handguard
      box(0.042, 0.032, 0.32, 0, 0.04, 0.36), // Skeleton thumbhole stock top
      box(0.042, 0.032, 0.30, 0, -0.08, 0.35), // Skeleton stock bottom
      box(0.044, 0.15, 0.04, 0, -0.02, 0.50), // Buttplate
      box(0.034, 0.13, 0.05, 0, -0.09, 0.16, -0.24),
    ]},
  ],
  p226_tactical: () => [
    { name: 'slide', color: '#2b323c', metalness: 0.90, roughness: 0.22, geos: [
      box(0.036, 0.046, 0.21, 0, 0.042, -0.02), // Machined steel slide
      cyl(0.010, 0.010, 0.04, 14, 0, 0.044, -0.14), // Threaded barrel tip
      box(0.012, 0.010, 0.012, 0, 0.070, -0.11), // Front tritium sight
      box(0.022, 0.010, 0.012, 0, 0.070, 0.07), // Rear notch sight
    ]},
    { name: 'frame', color: '#181d24', metalness: 0.42, roughness: 0.58, geos: [
      box(0.034, 0.032, 0.19, 0, 0.008, -0.01),
      box(0.032, 0.13, 0.052, 0, -0.072, 0.058, -0.24),
      box(0.020, 0.008, 0.06, 0, -0.028, -0.02), // Trigger guard
    ]},
  ],
  compact_p250: () => [
    { name: 'slide', color: '#39414d', metalness: 0.86, roughness: 0.25, geos: [
      box(0.034, 0.042, 0.165, 0, 0.038, -0.01), // Subcompact slide
      cyl(0.009, 0.009, 0.025, 14, 0, 0.040, -0.10),
    ]},
    { name: 'polymer', color: '#1c2026', metalness: 0.20, roughness: 0.72, geos: [
      box(0.032, 0.028, 0.155, 0, 0.006, 0.0),
      box(0.030, 0.105, 0.048, 0, -0.058, 0.048, -0.22), // Compact grip
    ]},
  ],
};

for (const [id, fn] of Object.entries(EXTRA_WEAPONS)) {
  writeGlb(path.join(PUBLIC, 'weapons', `${id}.glb`), fn());
}

// ---------- 2. 9 ADDITIONAL GUNSMITH ATTACHMENTS (TOTAL 18 MODULAR 3D ATTACHMENTS) ----------
const EXTRA_ATTACHMENTS = {
  optic_2x: () => [
    { name: 'housing', color: '#1e242c', metalness: 0.82, roughness: 0.28, geos: [
      box(0.042, 0.022, 0.075, 0, 0.011, 0),
      cyl(0.022, 0.022, 0.095, 18, 0, 0.042, 0),
    ]},
    { name: 'lens', color: '#0ea5e9', emissive: '#0284c7', metalness: 0.9, roughness: 0.08, geos: [
      cyl(0.018, 0.018, 0.012, 16, 0, 0.042, -0.046),
    ]},
  ],
  optic_3x: () => [
    { name: 'housing', color: '#222830', metalness: 0.84, roughness: 0.26, geos: [
      box(0.044, 0.022, 0.09, 0, 0.011, 0),
      cyl(0.024, 0.021, 0.125, 18, 0, 0.046, 0),
      cyl(0.011, 0.011, 0.025, 12, 0, 0.074, 0, 0),
    ]},
    { name: 'lens', color: '#22d3ee', emissive: '#0891b2', metalness: 0.9, roughness: 0.08, geos: [
      cyl(0.020, 0.020, 0.012, 16, 0, 0.046, -0.062),
    ]},
  ],
  optic_6x: () => [
    { name: 'scope', color: '#181e26', metalness: 0.86, roughness: 0.24, geos: [
      box(0.042, 0.024, 0.13, 0, 0.012, 0),
      cyl(0.020, 0.020, 0.21, 20, 0, 0.052, 0),
      cyl(0.030, 0.021, 0.065, 20, 0, 0.052, -0.115),
      cyl(0.026, 0.020, 0.055, 20, 0, 0.052, 0.10),
    ]},
    { name: 'lens', color: '#38bdf8', emissive: '#0369a1', metalness: 0.95, roughness: 0.06, geos: [
      cyl(0.026, 0.026, 0.010, 18, 0, 0.052, -0.146),
    ]},
  ],
  muzzle_compensator: () => [
    { name: 'comp', color: '#2a3038', metalness: 0.90, roughness: 0.24, geos: [
      box(0.032, 0.030, 0.075, 0, 0, -0.035),
      cyl(0.016, 0.016, 0.085, 14, 0, 0, -0.04),
    ]},
  ],
  grip_foregrip: () => [
    { name: 'grip', color: '#1a2028', metalness: 0.28, roughness: 0.68, geos: [
      box(0.036, 0.020, 0.062, 0, 0, 0),
      cyl(0.016, 0.014, 0.115, 14, 0, -0.062, 0, 0),
    ]},
  ],
  grip_tactical: () => [
    { name: 'angled', color: '#202630', metalness: 0.30, roughness: 0.65, geos: [
      box(0.038, 0.022, 0.13, 0, 0, 0),
      box(0.034, 0.042, 0.095, 0, -0.028, -0.01, 0.28),
    ]},
  ],
  mag_quick: () => [
    { name: 'mag', color: '#252c36', metalness: 0.55, roughness: 0.45, geos: [
      box(0.036, 0.17, 0.072, 0, -0.08, 0, 0.10),
      box(0.046, 0.026, 0.082, 0, -0.165, 0.01, 0.10), // Flared quick-pull baseplate
    ]},
    { name: 'accent', color: '#facc15', metalness: 0.4, roughness: 0.5, geos: [
      box(0.048, 0.012, 0.084, 0, -0.15, 0.01, 0.10),
    ]},
  ],
  rail_laser: () => [
    { name: 'peq', color: '#232930', metalness: 0.65, roughness: 0.40, geos: [
      box(0.048, 0.032, 0.092, 0.034, 0, 0),
    ]},
    { name: 'emitter', color: '#ef4444', emissive: '#dc2626', metalness: 0.5, roughness: 0.2, geos: [
      cyl(0.007, 0.007, 0.015, 12, 0.042, 0, -0.048),
    ]},
  ],
  rail_flashlight: () => [
    { name: 'lamp', color: '#1e242c', metalness: 0.80, roughness: 0.30, geos: [
      cyl(0.016, 0.014, 0.11, 16, -0.038, 0, 0),
    ]},
    { name: 'bulb', color: '#fef08a', emissive: '#fde047', metalness: 0.3, roughness: 0.1, geos: [
      cyl(0.014, 0.014, 0.010, 14, -0.038, 0, -0.056),
    ]},
  ],
};

for (const [id, fn] of Object.entries(EXTRA_ATTACHMENTS)) {
  writeGlb(path.join(PUBLIC, 'attachments', `${id}.glb`), fn());
}

// ---------- 3. 10 DISTINCT 3D THROWABLE / GRENADE MODELS ----------
const THROWABLES = {
  frag_grenade: () => [
    { name: 'body', color: '#3b4a32', metalness: 0.48, roughness: 0.58, geos: [sph(0.055, 16, 0, 0, 0, 1, 1.18, 1)] },
    { name: 'fuse', color: '#94a3b8', metalness: 0.85, roughness: 0.25, geos: [cyl(0.018, 0.020, 0.035, 12, 0, 0.072, 0, 0), box(0.012, 0.075, 0.016, 0.038, 0.04, 0, 0, 0, -0.25)] },
  ],
  smoke_grenade: () => [
    { name: 'can', color: '#475569', metalness: 0.62, roughness: 0.42, geos: [cyl(0.036, 0.036, 0.145, 18, 0, 0, 0, 0)] },
    { name: 'band', color: '#e2e8f0', metalness: 0.25, roughness: 0.5, geos: [cyl(0.038, 0.038, 0.024, 18, 0, 0.02, 0, 0)] },
    { name: 'cap', color: '#94a3b8', metalness: 0.82, roughness: 0.28, geos: [cyl(0.022, 0.026, 0.025, 14, 0, 0.082, 0, 0)] },
  ],
  flashbang: () => [
    { name: 'can', color: '#1e293b', metalness: 0.72, roughness: 0.35, geos: [cyl(0.032, 0.032, 0.14, 18, 0, 0, 0, 0)] },
    { name: 'ring', color: '#38bdf8', emissive: '#0284c7', metalness: 0.5, roughness: 0.2, geos: [cyl(0.034, 0.034, 0.018, 16, 0, 0.03, 0, 0), cyl(0.034, 0.034, 0.018, 16, 0, -0.03, 0, 0)] },
  ],
  stun_grenade: () => [
    { name: 'body', color: '#334155', metalness: 0.68, roughness: 0.4, geos: [cyl(0.035, 0.032, 0.135, 8, 0, 0, 0, 0)] },
    { name: 'band', color: '#facc15', emissive: '#ca8a04', metalness: 0.5, roughness: 0.3, geos: [cyl(0.037, 0.037, 0.026, 8, 0, 0, 0, 0)] },
  ],
  incendiary_grenade: () => [
    { name: 'can', color: '#7f1d1d', metalness: 0.64, roughness: 0.42, geos: [cyl(0.038, 0.038, 0.15, 18, 0, 0, 0, 0)] },
    { name: 'flame_band', color: '#f97316', emissive: '#ea580c', metalness: 0.4, roughness: 0.25, geos: [cyl(0.040, 0.040, 0.032, 18, 0, 0.01, 0, 0)] },
  ],
  decoy_device: () => [
    { name: 'disc', color: '#1e2430', metalness: 0.75, roughness: 0.32, geos: [cyl(0.068, 0.072, 0.034, 20, 0, 0, 0, 0)] },
    { name: 'holo_lens', color: '#00f0ff', emissive: '#06b6d4', metalness: 0.4, roughness: 0.12, geos: [sph(0.028, 14, 0, 0.018, 0)] },
  ],
  emp_pulse: () => [
    { name: 'core', color: '#1e1b4b', metalness: 0.85, roughness: 0.25, geos: [sph(0.052, 16, 0, 0, 0)] },
    { name: 'coils', color: '#a855f7', emissive: '#9333ea', metalness: 0.8, roughness: 0.2, geos: [cyl(0.062, 0.062, 0.018, 18, 0, 0, 0, 0), cyl(0.062, 0.062, 0.018, 18, 0, 0, 0, Math.PI / 2)] },
  ],
  sensor_beacon: () => [
    { name: 'body', color: '#0f172a', metalness: 0.72, roughness: 0.34, geos: [cyl(0.028, 0.042, 0.12, 12, 0, 0, 0, 0), cyl(0.004, 0.004, 0.11, 8, 0, 0.11, 0, 0)] },
    { name: 'pulse', color: '#10b981', emissive: '#059669', metalness: 0.4, roughness: 0.15, geos: [sph(0.018, 12, 0, 0.068, 0)] },
  ],
  distraction_device: () => [
    { name: 'shell', color: '#475569', metalness: 0.78, roughness: 0.32, geos: [box(0.07, 0.055, 0.07, 0, 0, 0)] },
    { name: 'speaker', color: '#f59e0b', emissive: '#d97706', metalness: 0.5, roughness: 0.3, geos: [cyl(0.024, 0.024, 0.074, 14, 0, 0, 0, Math.PI / 2)] },
  ],
  training_grenade: () => [
    { name: 'body', color: '#1d4ed8', metalness: 0.35, roughness: 0.55, geos: [sph(0.052, 16, 0, 0, 0, 1, 1.15, 1)] },
    { name: 'cap', color: '#93c5fd', metalness: 0.7, roughness: 0.3, geos: [cyl(0.018, 0.020, 0.032, 12, 0, 0.068, 0, 0)] },
  ],
};

for (const [id, fn] of Object.entries(THROWABLES)) {
  writeGlb(path.join(PUBLIC, 'throwables', `${id}.glb`), fn());
}

// ---------- 4. 6 FUNCTIONAL 3D ARMOR & HELMET MODELS ----------
const GEAR = {
  vest_light: () => [
    { name: 'carrier', color: '#3b4a3a', metalness: 0.22, roughness: 0.74, geos: [box(0.36, 0.44, 0.22, 0, 0, 0), box(0.08, 0.16, 0.24, -0.14, 0.22, 0), box(0.08, 0.16, 0.24, 0.14, 0.22, 0)] },
    { name: 'pouches', color: '#273128', metalness: 0.18, roughness: 0.80, geos: [box(0.09, 0.14, 0.05, -0.10, -0.06, -0.13), box(0.09, 0.14, 0.05, 0, -0.06, -0.13), box(0.09, 0.14, 0.05, 0.10, -0.06, -0.13)] },
  ],
  vest_medium: () => [
    { name: 'carrier', color: '#2a333f', metalness: 0.38, roughness: 0.60, geos: [box(0.40, 0.48, 0.25, 0, 0, 0), box(0.10, 0.18, 0.26, -0.15, 0.24, 0), box(0.10, 0.18, 0.26, 0.15, 0.24, 0)] },
    { name: 'plate', color: '#1b222c', metalness: 0.65, roughness: 0.38, geos: [box(0.30, 0.34, 0.04, 0, 0.03, -0.14), box(0.30, 0.34, 0.04, 0, 0.03, 0.14)] },
  ],
  vest_heavy: () => [
    { name: 'juggernaut', color: '#1f242c', metalness: 0.68, roughness: 0.36, geos: [
      box(0.46, 0.54, 0.30, 0, 0, 0),
      box(0.28, 0.12, 0.26, 0, 0.31, 0), // Ballistic collar
      box(0.16, 0.22, 0.26, -0.29, 0.16, 0), // Shoulder pauldrons L/R
      box(0.16, 0.22, 0.26, 0.29, 0.16, 0),
      box(0.34, 0.14, 0.06, 0, -0.32, -0.14), // Groin plate
    ]},
    { name: 'trim', color: '#d4a64a', metalness: 0.85, roughness: 0.24, geos: [box(0.34, 0.02, 0.32, 0, 0.12, 0)] },
  ],
  helmet_lv1: () => [
    { name: 'shell', color: '#45523d', metalness: 0.25, roughness: 0.68, geos: [sph(0.145, 20, 0, 0.04, 0, 1.0, 0.85, 1.08)] },
  ],
  helmet_lv2: () => [
    { name: 'shell', color: '#27303b', metalness: 0.45, roughness: 0.50, geos: [sph(0.152, 22, 0, 0.04, 0, 1.02, 0.88, 1.12), box(0.06, 0.04, 0.03, 0, 0.08, -0.16)] },
    { name: 'rails', color: '#151a20', metalness: 0.72, roughness: 0.35, geos: [box(0.02, 0.04, 0.16, -0.15, 0.02, -0.01), box(0.02, 0.04, 0.16, 0.15, 0.02, -0.01)] },
  ],
  helmet_lv3: () => [
    { name: 'shell', color: '#1c2129', metalness: 0.74, roughness: 0.30, geos: [sph(0.16, 24, 0, 0.04, 0, 1.05, 0.92, 1.14)] },
    { name: 'visor', color: '#38bdf8', emissive: '#0284c7', metalness: 0.92, roughness: 0.10, geos: [box(0.24, 0.095, 0.04, 0, 0.0, -0.15)] },
  ],
};

for (const [id, fn] of Object.entries(GEAR)) {
  writeGlb(path.join(PUBLIC, 'gear', `${id}.glb`), fn());
}

console.log('Generated v7.0 extra GLBs: 6 weapons (24 total), 9 attachments (18 total), 10 throwables, 6 gear models!');
