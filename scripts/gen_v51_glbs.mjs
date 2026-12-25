// Mobeen Strike AR v5.1 — Genuine Original GLTF 2.0 Binary (.glb) 3D Model Library Generator
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Generates 16 real triangulated 3D GLTF 2.0 (.glb) models with normals, UVs, and PBR materials
// loaded dynamically in Three.js via GLTFLoader.

import fs from 'node:fs';
import path from 'node:path';

class MeshBuilder {
  constructor() {
    this.positions = [];
    this.normals = [];
    this.uvs = [];
    this.indices = [];
  }

  addBox(cx, cy, cz, sx, sy, sz) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const faces = [
      { n: [0, 0, 1],  v: [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]] },
      { n: [0, 0, -1], v: [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]] },
      { n: [0, 1, 0],  v: [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]] },
      { n: [0, -1, 0], v: [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]] },
      { n: [1, 0, 0],  v: [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]] },
      { n: [-1, 0, 0], v: [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]] },
    ];
    for (const f of faces) {
      const base = this.positions.length / 3;
      const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 4; i++) {
        this.positions.push(cx + f.v[i][0], cy + f.v[i][1], cz + f.v[i][2]);
        this.normals.push(f.n[0], f.n[1], f.n[2]);
        this.uvs.push(uvs[i][0], uvs[i][1]);
      }
      this.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }

  addCylinder(cx, cy, cz, rTop, rBot, h, segs = 20) {
    const hy = h / 2;
    const baseSide = this.positions.length / 3;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      this.positions.push(cx + ca * rBot, cy - hy, cz + sa * rBot);
      this.normals.push(ca, 0, sa);
      this.uvs.push(i / segs, 0);
      this.positions.push(cx + ca * rTop, cy + hy, cz + sa * rTop);
      this.normals.push(ca, 0, sa);
      this.uvs.push(i / segs, 1);
    }
    for (let i = 0; i < segs; i++) {
      const b = baseSide + i * 2;
      this.indices.push(b, b + 2, b + 3, b, b + 3, b + 1);
    }
    // Top & bottom caps
    for (const isTop of [true, false]) {
      const r = isTop ? rTop : rBot;
      if (r <= 0.001) continue;
      const ny = isTop ? 1 : -1;
      const y = cy + (isTop ? hy : -hy);
      const cIdx = this.positions.length / 3;
      this.positions.push(cx, y, cz);
      this.normals.push(0, ny, 0);
      this.uvs.push(0.5, 0.5);
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        this.positions.push(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r);
        this.normals.push(0, ny, 0);
        this.uvs.push(0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a));
      }
      for (let i = 0; i < segs; i++) {
        if (isTop) this.indices.push(cIdx, cIdx + 1 + i + 1, cIdx + 1 + i);
        else this.indices.push(cIdx, cIdx + 1 + i, cIdx + 1 + i + 1);
      }
    }
  }

  addSphere(cx, cy, cz, r, rings = 14, segs = 20, deform = null) {
    const base = this.positions.length / 3;
    for (let iy = 0; iy <= rings; iy++) {
      const v = iy / rings;
      const phi = v * Math.PI;
      for (let ix = 0; ix <= segs; ix++) {
        const u = ix / segs;
        const theta = u * Math.PI * 2;
        let nx = Math.sin(phi) * Math.cos(theta);
        let ny = Math.cos(phi);
        let nz = Math.sin(phi) * Math.sin(theta);
        let rad = r;
        if (deform) rad *= deform(nx, ny, nz);
        this.positions.push(cx + nx * rad, cy + ny * rad, cz + nz * rad);
        this.normals.push(nx, ny, nz);
        this.uvs.push(u, v);
      }
    }
    const stride = segs + 1;
    for (let iy = 0; iy < rings; iy++) {
      for (let ix = 0; ix < segs; ix++) {
        const a = base + iy * stride + ix;
        const b = a + stride;
        this.indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }
}

function writeGlb(filePath, name, parts) {
  // parts: Array<{ mesh: MeshBuilder, color: [r,g,b,a], metallic: number, roughness: number, emissive?: [r,g,b] }>
  const binChunks = [];
  let byteOffset = 0;
  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const primitives = [];

  const pushTyped = (arr, target) => {
    const buf = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength);
    const pad = (4 - (buf.length % 4)) % 4;
    const padded = pad ? Buffer.concat([buf, Buffer.alloc(pad)]) : buf;
    const bvIdx = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset, byteLength: buf.length, ...(target ? { target } : {}) });
    binChunks.push(padded);
    byteOffset += padded.length;
    return bvIdx;
  };

  for (const part of parts) {
    const m = part.mesh;
    const posArr = new Float32Array(m.positions);
    const normArr = new Float32Array(m.normals);
    const uvArr = new Float32Array(m.uvs);
    const idxArr = new Uint32Array(m.indices);

    let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < posArr.length; i += 3) {
      for (let k = 0; k < 3; k++) {
        if (posArr[i + k] < min[k]) min[k] = posArr[i + k];
        if (posArr[i + k] > max[k]) max[k] = posArr[i + k];
      }
    }

    const posBv = pushTyped(posArr, 34962);
    const normBv = pushTyped(normArr, 34962);
    const uvBv = pushTyped(uvArr, 34962);
    const idxBv = pushTyped(idxArr, 34963);

    const posAcc = accessors.length;
    accessors.push({ bufferView: posBv, componentType: 5126, count: posArr.length / 3, type: 'VEC3', min, max });
    const normAcc = accessors.length;
    accessors.push({ bufferView: normBv, componentType: 5126, count: normArr.length / 3, type: 'VEC3' });
    const uvAcc = accessors.length;
    accessors.push({ bufferView: uvBv, componentType: 5126, count: uvArr.length / 2, type: 'VEC2' });
    const idxAcc = accessors.length;
    accessors.push({ bufferView: idxBv, componentType: 5125, count: idxArr.length, type: 'SCALAR' });

    const matIdx = materials.length;
    materials.push({
      pbrMetallicRoughness: {
        baseColorFactor: part.color,
        metallicFactor: part.metallic,
        roughnessFactor: part.roughness,
      },
      ...(part.emissive ? { emissiveFactor: part.emissive } : {}),
    });

    primitives.push({
      attributes: { POSITION: posAcc, NORMAL: normAcc, TEXCOORD_0: uvAcc },
      indices: idxAcc,
      material: matIdx,
    });
  }

  const binBuf = Buffer.concat(binChunks);
  const gltf = {
    asset: { version: '2.0', generator: 'Mobeen Strike AR v5.1 GLB Pipeline — Designed & Developed by Sardar Mobeen' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0, name }],
    meshes: [{ name, primitives }],
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: binBuf.length }],
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonPad = (4 - (jsonBuf.length % 4)) % 4;
  if (jsonPad) jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jsonPad, 0x20)]);

  const totalLen = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // glTF
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(totalLen, 8);

  const jsonHdr = Buffer.alloc(8);
  jsonHdr.writeUInt32LE(jsonBuf.length, 0);
  jsonHdr.writeUInt32LE(0x4e4f534a, 4); // JSON

  const binHdr = Buffer.alloc(8);
  binHdr.writeUInt32LE(binBuf.length, 0);
  binHdr.writeUInt32LE(0x004e4942, 4); // BIN

  fs.writeFileSync(filePath, Buffer.concat([header, jsonHdr, jsonBuf, binHdr, binBuf]));
}

const outDir = path.resolve(process.argv[2] || 'game-web/public/models');
fs.mkdirSync(outDir, { recursive: true });

// 1. Military Watchtower
{
  const steel = new MeshBuilder(), concrete = new MeshBuilder(), roof = new MeshBuilder(), light = new MeshBuilder();
  for (const sx of [-1.4, 1.4]) for (const sz of [-1.4, 1.4]) steel.addBox(sx, 4.0, sz, 0.28, 8.0, 0.28);
  for (let y = 1.6; y <= 6.4; y += 1.6) {
    steel.addBox(0, y, -1.4, 3.0, 0.14, 0.14);
    steel.addBox(0, y, 1.4, 3.0, 0.14, 0.14);
    steel.addBox(-1.4, y, 0, 0.14, 0.14, 3.0);
    steel.addBox(1.4, y, 0, 0.14, 0.14, 3.0);
  }
  concrete.addBox(0, 7.6, 0, 3.8, 0.35, 3.8);
  concrete.addBox(0, 8.4, -1.8, 3.8, 1.3, 0.22);
  concrete.addBox(0, 8.4, 1.8, 3.8, 1.3, 0.22);
  concrete.addBox(-1.8, 8.4, 0, 0.22, 1.3, 3.8);
  concrete.addBox(1.8, 8.4, 0, 0.22, 1.3, 3.8);
  roof.addBox(0, 10.3, 0, 4.4, 0.25, 4.4);
  for (const sx of [-1.7, 1.7]) for (const sz of [-1.7, 1.7]) steel.addBox(sx, 9.5, sz, 0.16, 1.5, 0.16);
  light.addSphere(0, 10.7, 0, 0.25, 10, 14);
  writeGlb(path.join(outDir, 'watchtower.glb'), 'watchtower', [
    { mesh: steel, color: [0.22, 0.26, 0.30, 1], metallic: 0.78, roughness: 0.38 },
    { mesh: concrete, color: [0.46, 0.49, 0.52, 1], metallic: 0.08, roughness: 0.88 },
    { mesh: roof, color: [0.24, 0.28, 0.24, 1], metallic: 0.35, roughness: 0.65 },
    { mesh: light, color: [1, 0.2, 0.2, 1], metallic: 0.1, roughness: 0.2, emissive: [1, 0.15, 0.15] },
  ]);
}

// 2. Alpine / Military Radar Dome
{
  const base = new MeshBuilder(), dome = new MeshBuilder(), dish = new MeshBuilder();
  base.addCylinder(0, 2.2, 0, 4.6, 5.2, 4.4, 24);
  base.addBox(0, 4.5, 0, 7.6, 0.4, 7.6);
  dome.addSphere(0, 7.2, 0, 3.4, 18, 28);
  dish.addCylinder(4.2, 6.2, 0, 0.15, 0.22, 3.6, 12);
  dish.addSphere(4.2, 8.1, 0, 0.75, 10, 16);
  writeGlb(path.join(outDir, 'radar_dome.glb'), 'radar_dome', [
    { mesh: base, color: [0.38, 0.42, 0.46, 1], metallic: 0.15, roughness: 0.85 },
    { mesh: dome, color: [0.84, 0.88, 0.92, 1], metallic: 0.22, roughness: 0.42 },
    { mesh: dish, color: [0.18, 0.22, 0.28, 1], metallic: 0.82, roughness: 0.3 },
  ]);
}

// 3. Aircraft Hangar Arch Module
{
  const shell = new MeshBuilder(), ribs = new MeshBuilder(), lights = new MeshBuilder();
  for (let i = 0; i < 12; i++) {
    const a = (i / 11) * Math.PI;
    const x = Math.cos(a) * 8.5, y = Math.sin(a) * 6.8 + 1.2;
    shell.addBox(x, y, 0, 2.4, 0.55, 18.0);
  }
  for (let z = -8; z <= 8; z += 4) ribs.addBox(0, 7.8, z, 14.0, 0.45, 0.5);
  for (let z = -6; z <= 6; z += 4) lights.addBox(0, 7.4, z, 2.2, 0.18, 0.4);
  writeGlb(path.join(outDir, 'hangar_arch.glb'), 'hangar_arch', [
    { mesh: shell, color: [0.34, 0.39, 0.44, 1], metallic: 0.58, roughness: 0.48 },
    { mesh: ribs, color: [0.2, 0.24, 0.28, 1], metallic: 0.78, roughness: 0.38 },
    { mesh: lights, color: [0.95, 0.92, 0.75, 1], metallic: 0.1, roughness: 0.2, emissive: [0.8, 0.75, 0.5] },
  ]);
}

// 4. Corrugated Shipping Container
{
  const body = new MeshBuilder(), frame = new MeshBuilder();
  body.addBox(0, 1.35, 0, 2.5, 2.6, 6.2);
  for (let z = -2.8; z <= 2.8; z += 0.4) body.addBox(0, 1.35, z, 2.62, 2.42, 0.14);
  for (const sx of [-1.28, 1.28]) for (const sz of [-3.1, 3.1]) frame.addBox(sx, 1.35, sz, 0.18, 2.7, 0.18);
  writeGlb(path.join(outDir, 'shipping_container.glb'), 'shipping_container', [
    { mesh: body, color: [0.22, 0.34, 0.46, 1], metallic: 0.62, roughness: 0.52 },
    { mesh: frame, color: [0.16, 0.18, 0.22, 1], metallic: 0.78, roughness: 0.42 },
  ]);
}

// 5. Fortified Tactical Bunker
{
  const walls = new MeshBuilder(), slits = new MeshBuilder();
  walls.addBox(0, 0.2, 0, 7.2, 0.4, 7.2);
  walls.addBox(0, 3.2, 0, 7.4, 0.55, 7.4);
  walls.addBox(-3.3, 1.7, 0, 0.65, 2.8, 7.0);
  walls.addBox(3.3, 1.7, 0, 0.65, 2.8, 7.0);
  walls.addBox(0, 1.7, -3.3, 7.0, 2.8, 0.65);
  walls.addBox(-2.1, 1.7, 3.3, 2.4, 2.8, 0.65);
  walls.addBox(2.1, 1.7, 3.3, 2.4, 2.8, 0.65);
  slits.addBox(0, 2.4, -3.55, 3.2, 0.42, 0.35);
  writeGlb(path.join(outDir, 'tactical_bunker.glb'), 'tactical_bunker', [
    { mesh: walls, color: [0.44, 0.46, 0.44, 1], metallic: 0.1, roughness: 0.9 },
    { mesh: slits, color: [0.12, 0.14, 0.16, 1], metallic: 0.75, roughness: 0.38 },
  ]);
}

// 6. Interior Command Desk & Holo Tactical Monitors
{
  const desk = new MeshBuilder(), screen = new MeshBuilder();
  desk.addBox(0, 0.82, 0, 2.4, 0.1, 1.1);
  desk.addBox(-1.05, 0.4, 0, 0.18, 0.8, 0.95);
  desk.addBox(1.05, 0.4, 0, 0.18, 0.8, 0.95);
  desk.addBox(0, 1.25, -0.36, 1.65, 0.72, 0.08);
  screen.addBox(0, 1.25, -0.31, 1.52, 0.6, 0.04);
  writeGlb(path.join(outDir, 'command_desk.glb'), 'command_desk', [
    { mesh: desk, color: [0.18, 0.21, 0.26, 1], metallic: 0.68, roughness: 0.42 },
    { mesh: screen, color: [0.05, 0.85, 0.98, 1], metallic: 0.2, roughness: 0.15, emissive: [0.0, 0.65, 0.85] },
  ]);
}

// 7. Interior Tactical Server Rack
{
  const cab = new MeshBuilder(), leds = new MeshBuilder();
  cab.addBox(0, 1.15, 0, 0.95, 2.3, 0.9);
  for (let y = 0.35; y <= 2.0; y += 0.28) {
    cab.addBox(0, y, 0.46, 0.82, 0.2, 0.06);
    leds.addBox(-0.28, y, 0.50, 0.12, 0.04, 0.02);
    leds.addBox(0.24, y, 0.50, 0.08, 0.04, 0.02);
  }
  writeGlb(path.join(outDir, 'server_rack.glb'), 'server_rack', [
    { mesh: cab, color: [0.13, 0.15, 0.19, 1], metallic: 0.75, roughness: 0.38 },
    { mesh: leds, color: [0.1, 0.95, 0.55, 1], metallic: 0.1, roughness: 0.2, emissive: [0.05, 0.85, 0.45] },
  ]);
}

// 8. Military Ammo & Supply Crate
{
  const body = new MeshBuilder(), latches = new MeshBuilder();
  body.addBox(0, 0.42, 0, 1.25, 0.82, 0.78);
  body.addBox(0, 0.86, 0, 1.32, 0.12, 0.84);
  for (const sx of [-0.4, 0.4]) latches.addBox(sx, 0.72, 0.42, 0.14, 0.22, 0.08);
  writeGlb(path.join(outDir, 'supply_crate.glb'), 'supply_crate', [
    { mesh: body, color: [0.28, 0.36, 0.24, 1], metallic: 0.22, roughness: 0.72 },
    { mesh: latches, color: [0.85, 0.68, 0.18, 1], metallic: 0.78, roughness: 0.32 },
  ]);
}

// 9. Detailed Evergreen Pine Tree
{
  const trunk = new MeshBuilder(), leaves = new MeshBuilder();
  trunk.addCylinder(0, 1.4, 0, 0.22, 0.34, 2.8, 12);
  leaves.addCylinder(0, 3.4, 0, 0.3, 2.4, 3.0, 14);
  leaves.addCylinder(0, 5.2, 0, 0.2, 1.85, 2.7, 14);
  leaves.addCylinder(0, 6.8, 0, 0.05, 1.25, 2.3, 14);
  writeGlb(path.join(outDir, 'pine_tree.glb'), 'pine_tree', [
    { mesh: trunk, color: [0.34, 0.22, 0.14, 1], metallic: 0.02, roughness: 0.92 },
    { mesh: leaves, color: [0.12, 0.29, 0.16, 1], metallic: 0.02, roughness: 0.86 },
  ]);
}

// 10. Sculpted Alpine Granite Boulder
{
  const rock = new MeshBuilder();
  rock.addSphere(0, 1.1, 0, 1.75, 14, 20, (nx, ny, nz) => 1 + 0.22 * Math.sin(nx * 5) * Math.cos(nz * 4) + 0.14 * Math.sin(ny * 6));
  rock.addSphere(1.4, 0.65, 0.8, 1.05, 10, 14, (nx, ny, nz) => 1 + 0.18 * Math.cos(nx * 4 + ny * 3));
  writeGlb(path.join(outDir, 'alpine_boulder.glb'), 'alpine_boulder', [
    { mesh: rock, color: [0.42, 0.45, 0.48, 1], metallic: 0.06, roughness: 0.92 },
  ]);
}

// 11. Tactical Floodlight Street Lamp
{
  const pole = new MeshBuilder(), lamp = new MeshBuilder();
  pole.addCylinder(0, 3.6, 0, 0.1, 0.18, 7.2, 12);
  pole.addBox(0.8, 7.1, 0, 1.8, 0.14, 0.16);
  lamp.addBox(1.5, 6.96, 0, 0.65, 0.14, 0.35);
  writeGlb(path.join(outDir, 'street_lamp.glb'), 'street_lamp', [
    { mesh: pole, color: [0.22, 0.25, 0.3, 1], metallic: 0.8, roughness: 0.36 },
    { mesh: lamp, color: [0.95, 0.96, 1.0, 1], metallic: 0.1, roughness: 0.1, emissive: [0.9, 0.92, 1.0] },
  ]);
}

// 12. Jersey Concrete Barricade & Sandbags
{
  const conc = new MeshBuilder(), bags = new MeshBuilder();
  conc.addBox(0, 0.35, 0, 3.2, 0.7, 0.72);
  conc.addBox(0, 0.88, 0, 3.2, 0.42, 0.38);
  for (let i = -2; i <= 2; i++) bags.addBox(i * 0.58, 0.22, 0.52, 0.52, 0.32, 0.34);
  writeGlb(path.join(outDir, 'military_barricade.glb'), 'military_barricade', [
    { mesh: conc, color: [0.54, 0.56, 0.58, 1], metallic: 0.05, roughness: 0.9 },
    { mesh: bags, color: [0.64, 0.56, 0.42, 1], metallic: 0.02, roughness: 0.94 },
  ]);
}

// 13. Helipad Beacon Ring
{
  const pad = new MeshBuilder(), glow = new MeshBuilder();
  pad.addCylinder(0, 0.12, 0, 5.2, 5.6, 0.24, 28);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    glow.addSphere(Math.cos(a) * 4.8, 0.3, Math.sin(a) * 4.8, 0.22, 8, 12);
  }
  writeGlb(path.join(outDir, 'helipad_beacon.glb'), 'helipad_beacon', [
    { mesh: pad, color: [0.22, 0.25, 0.28, 1], metallic: 0.3, roughness: 0.78 },
    { mesh: glow, color: [0.98, 0.75, 0.15, 1], metallic: 0.1, roughness: 0.15, emissive: [0.95, 0.7, 0.1] },
  ]);
}

// 14. 8x8 Armored Infantry APC Hull
{
  const hull = new MeshBuilder(), turret = new MeshBuilder(), tires = new MeshBuilder();
  hull.addBox(0, 1.25, 0, 2.75, 1.35, 6.2);
  hull.addBox(0, 1.95, -0.4, 2.15, 0.55, 4.2);
  turret.addCylinder(0, 2.45, -0.3, 0.75, 0.92, 0.55, 14);
  turret.addCylinder(0, 2.52, -1.9, 0.09, 0.11, 2.4, 10);
  for (const sx of [-1.42, 1.42]) {
    for (const sz of [-2.1, -0.7, 0.7, 2.1]) tires.addSphere(sx, 0.58, sz, 0.54, 10, 14);
  }
  writeGlb(path.join(outDir, 'armored_apc_hull.glb'), 'armored_apc_hull', [
    { mesh: hull, color: [0.28, 0.33, 0.24, 1], metallic: 0.58, roughness: 0.44 },
    { mesh: turret, color: [0.18, 0.21, 0.18, 1], metallic: 0.75, roughness: 0.35 },
    { mesh: tires, color: [0.1, 0.11, 0.12, 1], metallic: 0.08, roughness: 0.9 },
  ]);
}

// 15. Coastal Patrol Boat Hull
{
  const hull = new MeshBuilder(), cabin = new MeshBuilder(), glass = new MeshBuilder();
  hull.addBox(0, 0.48, 0.2, 2.35, 0.85, 5.4);
  hull.addBox(0, 0.56, -2.9, 1.4, 0.65, 1.5);
  cabin.addBox(0, 1.25, 0.4, 1.75, 0.95, 2.2);
  glass.addBox(0, 1.38, -0.72, 1.58, 0.58, 0.12);
  writeGlb(path.join(outDir, 'patrol_boat_hull.glb'), 'patrol_boat_hull', [
    { mesh: hull, color: [0.22, 0.28, 0.34, 1], metallic: 0.45, roughness: 0.36 },
    { mesh: cabin, color: [0.78, 0.82, 0.86, 1], metallic: 0.28, roughness: 0.4 },
    { mesh: glass, color: [0.15, 0.55, 0.88, 0.75], metallic: 0.9, roughness: 0.1 },
  ]);
}

// 16. Heavy Hexacopter Recon Drone Chassis
{
  const body = new MeshBuilder(), arms = new MeshBuilder(), optics = new MeshBuilder();
  body.addBox(0, 0, 0, 0.75, 0.28, 0.95);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const ax = Math.cos(a) * 0.75, az = Math.sin(a) * 0.75;
    arms.addBox(ax * 0.5, 0.04, az * 0.5, Math.abs(ax) + 0.12, 0.07, Math.abs(az) + 0.12);
    arms.addCylinder(ax, 0.12, az, 0.12, 0.12, 0.14, 12);
  }
  optics.addSphere(0, -0.18, -0.35, 0.14, 10, 14);
  writeGlb(path.join(outDir, 'recon_drone_chassis.glb'), 'recon_drone_chassis', [
    { mesh: body, color: [0.15, 0.18, 0.22, 1], metallic: 0.75, roughness: 0.34 },
    { mesh: arms, color: [0.24, 0.28, 0.34, 1], metallic: 0.82, roughness: 0.28 },
    { mesh: optics, color: [0.05, 0.88, 0.98, 1], metallic: 0.2, roughness: 0.1, emissive: [0.05, 0.85, 1.0] },
  ]);
}

console.log(`Generated 16 binary GLTF 2.0 (.glb) 3D models in ${outDir}`);
