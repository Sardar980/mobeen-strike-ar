// Mobeen Strike AR — Realistic 3D Urban Tactical Battle Environment & AABB Collision System
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production
// Strictly rendered ONLY in Non-AR Tactical FPS mode (never overlays or simulates the live CameraX AR view).

import * as THREE from 'three';
import type { GraphicsPreset } from '../types/game';
import {
  getAsphaltTexture,
  getConcreteTexture,
  getSteelPlateTexture,
  getTacticalFabricTexture,
} from './PbrMaterials';

export interface ColliderBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxY: number;
}

export interface TacticalArena {
  group: THREE.Group;
  colliders: ColliderBox[];
  mapBounds: number;
  weatherParticles: THREE.Points;
}

/**
 * Pure AABB wall-sliding collision resolver + playable map boundary clamp.
 * Runs in both Three.js runtime and headless unit tests.
 */
export function resolveArenaCollision(
  x: number,
  z: number,
  radius: number,
  colliders: ColliderBox[],
  mapBounds: number
): { x: number; z: number } {
  let rx = Math.max(-mapBounds + radius, Math.min(mapBounds - radius, x));
  let rz = Math.max(-mapBounds + radius, Math.min(mapBounds - radius, z));

  // Two passes guarantee smooth sliding along interior corners and doorways
  for (let pass = 0; pass < 2; pass++) {
    for (const c of colliders) {
      const minX = c.minX - radius;
      const maxX = c.maxX + radius;
      const minZ = c.minZ - radius;
      const maxZ = c.maxZ + radius;
      if (rx > minX && rx < maxX && rz > minZ && rz < maxZ) {
        const pushLeft = rx - minX;
        const pushRight = maxX - rx;
        const pushFront = rz - minZ;
        const pushBack = maxZ - rz;
        const minPush = Math.min(pushLeft, pushRight, pushFront, pushBack);
        if (minPush === pushLeft) rx = minX;
        else if (minPush === pushRight) rx = maxX;
        else if (minPush === pushFront) rz = minZ;
        else rz = maxZ;
      }
    }
    rx = Math.max(-mapBounds + radius, Math.min(mapBounds - radius, rx));
    rz = Math.max(-mapBounds + radius, Math.min(mapBounds - radius, rz));
  }

  return { x: rx, z: rz };
}

export function buildTacticalArena(graphics: GraphicsPreset): TacticalArena {
  const group = new THREE.Group();
  const colliders: ColliderBox[] = [];
  const mapBounds = 21.2;
  const shadows = graphics !== 'low';

  const asphaltTex = getAsphaltTexture(10);
  const concreteLight = getConcreteTexture('#78808a', 2);
  const concreteDark = getConcreteTexture('#4b525c', 2);
  const concreteWall = getConcreteTexture('#5d646e', 3);
  const steelTex = getSteelPlateTexture(2);
  const camoTex = getTacticalFabricTexture('#3b4534', '#262d21');

  const matAsphalt = new THREE.MeshStandardMaterial({
    map: asphaltTex,
    roughness: 0.88,
    metalness: 0.08,
  });
  const matConcreteLight = new THREE.MeshStandardMaterial({
    map: concreteLight,
    roughness: 0.86,
    metalness: 0.06,
  });
  const matConcreteDark = new THREE.MeshStandardMaterial({
    map: concreteDark,
    roughness: 0.9,
    metalness: 0.1,
  });
  const matConcreteWall = new THREE.MeshStandardMaterial({
    map: concreteWall,
    roughness: 0.88,
    metalness: 0.06,
  });
  const matSteel = new THREE.MeshStandardMaterial({
    map: steelTex,
    roughness: 0.42,
    metalness: 0.72,
  });
  const matArmorOlive = new THREE.MeshStandardMaterial({
    map: camoTex,
    color: 0x5c6654,
    roughness: 0.52,
    metalness: 0.42,
  });
  const matDarkTrim = new THREE.MeshStandardMaterial({
    color: 0x1a1f26,
    roughness: 0.5,
    metalness: 0.65,
  });
  const matRubber = new THREE.MeshStandardMaterial({
    color: 0x141619,
    roughness: 0.92,
    metalness: 0.05,
  });
  const matGlass = new THREE.MeshStandardMaterial({
    color: 0x1d3447,
    emissive: 0x0b1c2a,
    emissiveIntensity: 0.35,
    roughness: 0.14,
    metalness: 0.88,
    transparent: true,
    opacity: 0.82,
  });
  const matSandbag = new THREE.MeshStandardMaterial({
    color: 0x8c7b60,
    roughness: 0.95,
    metalness: 0.02,
  });
  const matBark = new THREE.MeshStandardMaterial({
    color: 0x3b2c20,
    roughness: 0.95,
    metalness: 0.02,
  });
  const matFoliage = new THREE.MeshStandardMaterial({
    color: 0x263f28,
    roughness: 0.88,
    metalness: 0.02,
  });
  const matFoliageLight = new THREE.MeshStandardMaterial({
    color: 0x335334,
    roughness: 0.85,
    metalness: 0.02,
  });
  const matWarmLamp = new THREE.MeshBasicMaterial({ color: 0xffdf9e });
  const matRoadStripe = new THREE.MeshStandardMaterial({ color: 0xd4b252, roughness: 0.85 });

  const addBox = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    collide = true,
    cast = shadows
  ): THREE.Mesh => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = shadows;
    group.add(m);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return m;
  };

  // 1. ATMOSPHERIC SKY DOME (Dusk tactical sky gradient)
  const skyGeo = new THREE.SphereGeometry(72, 20, 12);
  const skyMat = new THREE.MeshBasicMaterial({
    color: 0x182538,
    side: THREE.BackSide,
    fog: false,
  });
  group.add(new THREE.Mesh(skyGeo, skyMat));

  // Distant horizon silhouette buildings outside perimeter for urban depth
  const skylineMat = new THREE.MeshBasicMaterial({ color: 0x0f1826 });
  const skylinePositions: Array<[number, number, number, number, number]> = [
    [-34, 10, -34, 12, 20],
    [-16, 13, -38, 10, 26],
    [4, 11, -40, 14, 22],
    [24, 14, -36, 11, 28],
    [38, 9, -12, 10, 18],
    [-38, 12, -10, 10, 24],
    [-32, 8, 28, 14, 16],
    [28, 10, 30, 12, 20],
  ];
  for (const [sx, sy, sz, sw, sh] of skylinePositions) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sw * 0.8), skylineMat);
    b.position.set(sx, sy, sz);
    group.add(b);
  }

  // 2. ASPHALT COURTYARD, ROAD & TACTICAL LANE MARKINGS
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(48, 48), matAsphalt);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = shadows;
  group.add(ground);

  // Sidewalk concrete pads along both sides of the main street
  addBox(16, 0.14, 42, -14, 0.07, -1, matConcreteLight, false, false);
  addBox(15, 0.14, 42, 14.5, 0.07, -1, matConcreteLight, false, false);

  // Center tactical road dashed stripes
  for (let rz = -18; rz <= 16; rz += 4.5) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 2.2), matRoadStripe);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(0.2, 0.02, rz);
    group.add(stripe);
  }

  // 3. CONCRETE PERIMETER COMPOUND WALLS (±22m)
  addBox(45, 3.6, 0.8, 0, 1.8, -22.2, matConcreteWall, true);
  addBox(45, 3.6, 0.8, 0, 1.8, 22.2, matConcreteWall, true);
  addBox(0.8, 3.6, 45, -22.2, 1.8, 0, matConcreteWall, true);
  addBox(0.8, 3.6, 45, 22.2, 1.8, 0, matConcreteWall, true);

  // 4. MODERN TWO-STORY CONCRETE COMMAND BUILDING WITH WALKABLE INTERIOR ROOM
  // Footprint: x = -14..-4, z = -18..-8, Doorway open at z = -8, x = -10.2..-7.8 (2.4m wide!)
  // Interior concrete floor & ceiling slab
  addBox(10, 0.18, 10, -9, 0.09, -13, matConcreteDark, false, false);
  addBox(10.4, 0.35, 10.4, -9, 3.45, -13, matConcreteDark, false, shadows); // 1st floor ceiling
  addBox(10.6, 0.38, 10.6, -9, 6.6, -13, matConcreteDark, false, shadows); // Roof slab
  // Roof parapet & rooftop HVAC/comms dish
  addBox(10.6, 0.65, 0.3, -9, 7.1, -8, matConcreteLight, false, false);
  addBox(10.6, 0.65, 0.3, -9, 7.1, -18, matConcreteLight, false, false);
  addBox(1.8, 1.0, 1.4, -11.5, 7.2, -14.5, matSteel, false, false);

  // Solid Back Wall (z = -18) & Left Wall (x = -14)
  addBox(10, 6.5, 0.45, -9, 3.25, -18, matConcreteLight, true);
  addBox(0.45, 6.5, 10, -14, 3.25, -13, matConcreteLight, true);

  // Right Wall facing courtyard (x = -4) with recessed ballistic glass windows
  addBox(0.45, 1.35, 10, -4, 0.68, -13, matConcreteLight, true); // lower wall
  addBox(0.45, 1.35, 10, -4, 3.3, -13, matConcreteLight, false); // lintel between floors
  addBox(0.45, 1.45, 10, -4, 5.85, -13, matConcreteLight, false); // upper roof fascia
  // Window mullions & tinted glass panels
  addBox(0.45, 6.5, 1.6, -4, 3.25, -8.8, matConcreteLight, true);
  addBox(0.45, 6.5, 1.6, -4, 3.25, -17.2, matConcreteLight, true);
  addBox(0.45, 6.5, 1.2, -4, 3.25, -13, matConcreteLight, true);
  addBox(0.12, 1.45, 2.8, -4, 2.05, -10.9, matGlass, false, false);
  addBox(0.12, 1.45, 2.8, -4, 2.05, -15.1, matGlass, false, false);
  addBox(0.12, 1.35, 2.8, -4, 4.65, -10.9, matGlass, false, false);
  addBox(0.12, 1.35, 2.8, -4, 4.65, -15.1, matGlass, false, false);

  // Front Wall facing player (z = -8) with OPEN WALKABLE DOORWAY (x: -10.2 to -7.8)
  addBox(3.8, 6.5, 0.45, -12.1, 3.25, -8, matConcreteLight, true); // Left of door (-14..-10.2)
  addBox(3.8, 6.5, 0.45, -5.9, 3.25, -8, matConcreteLight, true); // Right of door (-7.8..-4.0)
  // Doorway steel header & 2nd floor wall above open door (non-colliding so player walks under!)
  addBox(2.5, 3.85, 0.48, -9, 4.58, -8, matConcreteLight, false);
  addBox(2.55, 0.16, 0.55, -9, 2.65, -8, matDarkTrim, false, false);
  // Front 2nd-floor tactical observation windows
  addBox(2.2, 1.25, 0.14, -12.0, 4.65, -7.88, matGlass, false, false);
  addBox(2.2, 1.25, 0.14, -6.0, 4.65, -7.88, matGlass, false, false);

  // Interior room tactical cover desk & ceiling light bar
  addBox(2.4, 1.0, 1.1, -11.4, 0.5, -15.0, matSteel, true);
  addBox(1.8, 0.12, 0.32, -9, 3.22, -13, matWarmLamp, false, false);
  if (graphics === 'high' || graphics === 'ultra') {
    const roomLight = new THREE.PointLight(0xffdba8, 1.6, 12);
    roomLight.position.set(-9, 2.9, -13);
    group.add(roomLight);
  }

  // 5. SECOND TACTICAL WATCH-HOUSE / BUNKER (East side: x = 7..15, z = -16..-9)
  // Walkable open doorway at z = -9, x = 9.8..12.2
  addBox(8, 0.18, 7, 11, 0.09, -12.5, matConcreteDark, false, false);
  addBox(8.3, 0.35, 7.3, 11, 3.6, -12.5, matConcreteDark, false, shadows);
  addBox(8, 3.5, 0.42, 11, 1.75, -16, matConcreteWall, true); // back
  addBox(0.42, 3.5, 7, 15, 1.75, -12.5, matConcreteWall, true); // east
  addBox(0.42, 1.25, 7, 7, 0.62, -12.5, matConcreteWall, true); // west cover wall
  addBox(0.42, 1.0, 7, 7, 3.0, -12.5, matConcreteWall, false); // west top
  addBox(0.12, 1.35, 5.2, 7, 1.9, -12.5, matGlass, false, false); // west observation glass
  addBox(2.8, 3.5, 0.42, 8.4, 1.75, -9, matConcreteWall, true); // front left
  addBox(2.8, 3.5, 0.42, 13.6, 1.75, -9, matConcreteWall, true); // front right
  addBox(2.5, 0.9, 0.46, 11, 3.05, -9, matConcreteWall, false); // doorway lintel
  // Watchtower rail on roof
  addBox(8.2, 0.9, 0.2, 11, 4.2, -9.1, matSteel, false, false);

  // 6. ARMORED TACTICAL APC / MILITARY SUV (x = 4.6, z = -3.4)
  const apc = new THREE.Group();
  apc.position.set(4.6, 0, -3.4);
  apc.rotation.y = -0.28;

  const hullLower = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.95, 5.2), matArmorOlive);
  hullLower.position.set(0, 1.0, 0);
  hullLower.castShadow = shadows;
  hullLower.receiveShadow = shadows;
  apc.add(hullLower);

  const hullCabin = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.82, 2.85), matArmorOlive);
  hullCabin.position.set(0, 1.82, -0.35);
  hullCabin.castShadow = shadows;
  apc.add(hullCabin);

  // Sloped armor hood + armored front grille bumper
  const hood = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.34, 1.6), matArmorOlive);
  hood.position.set(0, 1.56, 1.65);
  hood.rotation.x = 0.14;
  apc.add(hood);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.36, 0.35), matDarkTrim);
  bumper.position.set(0, 0.72, 2.68);
  apc.add(bumper);

  // Tinted ballistic windshield & side windows
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 0.1), matGlass);
  windshield.position.set(0, 1.84, 1.07);
  windshield.rotation.x = -0.26;
  apc.add(windshield);
  for (const sx of [-1.08, 1.08]) {
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 2.1), matGlass);
    sideWin.position.set(sx, 1.84, -0.32);
    apc.add(sideWin);
  }

  // Roof tactical turret ring + headlights + red tail lights
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.55, 0.28, 12), matDarkTrim);
  turret.position.set(0, 2.34, -0.4);
  apc.add(turret);
  for (const lx of [-0.78, 0.78]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), matWarmLamp);
    hl.position.set(lx, 1.15, 2.62);
    apc.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), new THREE.MeshBasicMaterial({ color: 0xcc2222 }));
    tl.position.set(lx, 1.15, -2.62);
    apc.add(tl);
  }

  // 4 Armored All-Terrain Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.54, 0.54, 0.38, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.41, 10);
  rimGeo.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-1.18, 1.62], [1.18, 1.62], [-1.18, -1.62], [1.18, -1.62]]) {
    const tire = new THREE.Mesh(wheelGeo, matRubber);
    tire.position.set(wx, 0.54, wz);
    tire.castShadow = shadows;
    const rim = new THREE.Mesh(rimGeo, matSteel);
    rim.position.set(wx, 0.54, wz);
    apc.add(tire, rim);
  }
  group.add(apc);
  colliders.push({ minX: 2.9, maxX: 6.3, minZ: -6.2, maxZ: -0.6, maxY: 2.4 });

  // 7. TACTICAL COVER: JERSEY BARRIERS, STEEL CRATES & SANDBAGS
  const jerseyPositions: Array<[number, number, number]> = [
    [-2.4, 2.2, 0],
    [1.8, 3.6, 0],
    [-4.8, -2.5, Math.PI / 2],
    [9.4, -1.8, 0],
    [-1.0, -7.2, 0],
  ];
  for (const [jx, jz, jrot] of jerseyPositions) {
    const bar = new THREE.Group();
    bar.position.set(jx, 0, jz);
    bar.rotation.y = jrot;
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 0.72), matConcreteDark);
    base.position.y = 0.21;
    base.castShadow = shadows;
    base.receiveShadow = shadows;
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.72, 0.36), matConcreteLight);
    top.position.y = 0.78;
    top.castShadow = shadows;
    bar.add(base, top);
    group.add(bar);
    const w = jrot === 0 ? 2.65 : 0.78;
    const d = jrot === 0 ? 0.78 : 2.65;
    colliders.push({ minX: jx - w / 2, maxX: jx + w / 2, minZ: jz - d / 2, maxZ: jz + d / 2, maxY: 1.15 });
  }

  // Stacked military steel supply crates
  addBox(1.6, 1.35, 1.6, -7.2, 0.68, 2.8, matSteel, true);
  addBox(1.5, 1.35, 1.5, -8.9, 0.68, 2.5, matArmorOlive, true);
  addBox(1.3, 1.1, 1.3, -8.1, 1.9, 2.65, matSteel, false);
  addBox(1.6, 1.3, 1.6, 11.4, 0.65, 5.2, matSteel, true);
  addBox(1.4, 1.2, 1.4, 12.9, 0.6, 4.7, matArmorOlive, true);

  // Sandbag defensive low cover bunker near player spawn flank
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.42), matSandbag);
      bag.position.set(-4.6 + col * 0.64 + (row % 2) * 0.16, 0.13 + row * 0.26, 5.6);
      bag.castShadow = shadows;
      group.add(bag);
    }
  }
  colliders.push({ minX: -5.0, maxX: -1.6, minZ: 5.25, maxZ: 5.95, maxY: 0.9 });

  // 8. STREET LAMP POSTS & OUTDOOR LIGHTING
  const lampCoords: Array<[number, number, number]> = [
    [-6.2, -5.5, 1],
    [6.6, 1.5, -1],
    [-6.2, 9.5, 1],
    [6.6, -11.5, -1],
  ];
  for (const [lx, lz, armDir] of lampCoords) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 5.8, 8), matDarkTrim);
    pole.position.set(lx, 2.9, lz);
    pole.castShadow = shadows;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.1), matDarkTrim);
    arm.position.set(lx + armDir * 0.65, 5.72, lz);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.22), matWarmLamp);
    bulb.position.set(lx + armDir * 1.1, 5.64, lz);
    group.add(pole, arm, bulb);
    colliders.push({ minX: lx - 0.2, maxX: lx + 0.2, minZ: lz - 0.2, maxZ: lz + 0.2, maxY: 5.8 });
  }

  // 9. COMPOUND VEGETATION (Layered Realistic Conifers & Tactical Hedges)
  const treeCoords: Array<[number, number, number]> = [
    [-17.2, -16.5, 1.15],
    [-17.8, -2.5, 1.0],
    [-16.5, 11.2, 1.1],
    [17.5, -16.2, 1.2],
    [17.8, 0.5, 1.05],
    [16.8, 12.0, 1.15],
    [0.5, -19.2, 1.0],
  ];
  for (const [tx, tz, sc] of treeCoords) {
    const tree = new THREE.Group();
    tree.position.set(tx, 0, tz);
    tree.scale.setScalar(sc);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.4, 7), matBark);
    trunk.position.y = 1.2;
    trunk.castShadow = shadows;
    tree.add(trunk);

    const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.65, 2.4, 8), matFoliage);
    c1.position.y = 2.9;
    c1.castShadow = shadows;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.1, 8), matFoliageLight);
    c2.position.y = 4.2;
    const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.6, 8), matFoliage);
    c3.position.y = 5.3;
    tree.add(c1, c2, c3);
    group.add(tree);
    colliders.push({ minX: tx - 0.45, maxX: tx + 0.45, minZ: tz - 0.45, maxZ: tz + 0.45, maxY: 6.0 });
  }

  // 10. ATMOSPHERIC WEATHER PARTICLES (Subtle drifting urban dust/ash)
  const pCount = graphics === 'low' ? 70 : graphics === 'medium' ? 140 : 240;
  const pArr = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pArr[i * 3] = (Math.random() - 0.5) * 38;
    pArr[i * 3 + 1] = 0.6 + Math.random() * 11;
    pArr[i * 3 + 2] = (Math.random() - 0.5) * 38;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xcbd5e1,
    size: 0.08,
    transparent: true,
    opacity: 0.36,
  });
  const weatherParticles = new THREE.Points(pGeo, pMat);
  group.add(weatherParticles);

  return { group, colliders, mapBounds, weatherParticles };
}
