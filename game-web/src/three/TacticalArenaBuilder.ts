// Mobeen Strike AR — 6 Playable 3D Tactical Combat Maps, Real AABB Collisions & Indoor Acoustic Zones
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production
// Strictly rendered ONLY in Non-AR Tactical FPS mode (never overlays or simulates the live CameraX AR view).

import * as THREE from 'three';
import type { GraphicsPreset, MapId } from '../types/game';
import { assetManager } from './AssetManager';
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

export interface IndoorZone {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface TacticalArena {
  mapId: MapId;
  group: THREE.Group;
  colliders: ColliderBox[];
  indoorZones: IndoorZone[];
  spawnPoints: Array<[number, number]>;
  mapBounds: number;
  weatherParticles: THREE.Points;
  skyColor: number;
  fogColor: number;
  fogDensity: number;
  sunColor: number;
  sunIntensity: number;
  ambientIntensity: number;
}

/**
 * Pure AABB wall-sliding collision resolver + playable map boundary clamp.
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

export function isPointInsideZones(x: number, z: number, zones: IndoorZone[]): boolean {
  for (const zBox of zones) {
    if (x >= zBox.minX && x <= zBox.maxX && z >= zBox.minZ && z <= zBox.maxZ) return true;
  }
  return false;
}

export function buildTacticalArena(graphics: GraphicsPreset, mapId: MapId = 'urban_outpost'): TacticalArena {
  const group = new THREE.Group();
  const colliders: ColliderBox[] = [];
  const indoorZones: IndoorZone[] = [];
  const mapBounds = mapId === 'indoor_cqb' || mapId === 'tactical_residence' ? 16.5 : 22.0;
  const shadows = graphics !== 'low' && graphics !== 'normal';

  const theme = {
    tactical_residence: { sky: 0x222c38, fog: 0x1c2430, fogDens: 0.011, sun: 0xfff3de, sunInt: 1.9, amb: 1.15, groundTint: '#c8b89d', wallTint: '#e2ded5' },
    open_world: { sky: 0x6fa6d6, fog: 0x7aa6cc, fogDens: 0.012, sun: 0xfff4d6, sunInt: 2.3, amb: 0.95, groundTint: '#3b4a36', wallTint: '#6e7680' },
    urban_outpost: { sky: 0x182538, fog: 0x182538, fogDens: 0.016, sun: 0xfff1dc, sunInt: 2.2, amb: 0.92, groundTint: '#262a30', wallTint: '#6e7680' },
    industrial_facility: { sky: 0x1e252c, fog: 0x1e252c, fogDens: 0.018, sun: 0xdbe6f0, sunInt: 1.9, amb: 0.88, groundTint: '#323840', wallTint: '#525b66' },
    desert_outpost: { sky: 0x7aa4cc, fog: 0xc2a882, fogDens: 0.014, sun: 0xffe4b3, sunInt: 2.6, amb: 1.05, groundTint: '#b39567', wallTint: '#b89f78' },
    forest_tactical: { sky: 0x2a3b34, fog: 0x263831, fogDens: 0.022, sun: 0xdff2d8, sunInt: 1.85, amb: 0.9, groundTint: '#2e3c28', wallTint: '#555d52' },
    mountain_ridge: { sky: 0x4b5c6e, fog: 0x64748b, fogDens: 0.018, sun: 0xe2e8f0, sunInt: 2.1, amb: 0.95, groundTint: '#cbd5e1', wallTint: '#64748b' },
    waterfront_harbor: { sky: 0x3b4d63, fog: 0x4a5e75, fogDens: 0.015, sun: 0xfdba74, sunInt: 2.35, amb: 0.94, groundTint: '#475569', wallTint: '#64748b' },
    indoor_cqb: { sky: 0x121720, fog: 0x121720, fogDens: 0.02, sun: 0xdbeafe, sunInt: 1.4, amb: 1.05, groundTint: '#3a414a', wallTint: '#616a75' },
    night_ops: { sky: 0x070d1a, fog: 0x070d1a, fogDens: 0.024, sun: 0x8eb8f0, sunInt: 1.15, amb: 0.55, groundTint: '#1b2029', wallTint: '#343c47' },
    tdm_compound: { sky: 0x5f7d99, fog: 0x718aa1, fogDens: 0.013, sun: 0xfff0d4, sunInt: 2.45, amb: 0.98, groundTint: '#52594d', wallTint: '#7a8078' },
    tdm_warehouse: { sky: 0x1b222c, fog: 0x1f2733, fogDens: 0.015, sun: 0xf3e8d2, sunInt: 1.85, amb: 1.02, groundTint: '#343a42', wallTint: '#505863' },
    ow_mountain_valley: { sky: 0x6ea6dc, fog: 0x90b9dd, fogDens: 0.008, sun: 0xfff4d6, sunInt: 2.4, amb: 0.98, groundTint: '#4b6143', wallTint: '#7d7f76' },
    ow_river_forest: { sky: 0x78b0d8, fog: 0x8fb8cc, fogDens: 0.009, sun: 0xfff6dc, sunInt: 2.35, amb: 1.0, groundTint: '#3f5a38', wallTint: '#6e7264' },
    ow_urban_industrial: { sky: 0x6d8aa6, fog: 0x899eb2, fogDens: 0.01, sun: 0xfff1dc, sunInt: 2.25, amb: 0.96, groundTint: '#3a4048', wallTint: '#6c747e' },
    ow_desert_outpost: { sky: 0x87b3da, fog: 0xd4b68c, fogDens: 0.009, sun: 0xffe4b3, sunInt: 2.6, amb: 1.05, groundTint: '#bfa071', wallTint: '#c2a67d' },
    ow_pakistan_metro: { sky: 0x7cb3de, fog: 0xa8c6dd, fogDens: 0.009, sun: 0xfff3d8, sunInt: 2.45, amb: 1.0, groundTint: '#6f6556', wallTint: '#c8b08a' },
    ow_istanbul_coast: { sky: 0x5caee6, fog: 0x8cc8ea, fogDens: 0.008, sun: 0xfff5dc, sunInt: 2.5, amb: 1.02, groundTint: '#9c927d', wallTint: '#d8cbb5' },
  }[mapId];

  // Genuine v7.0 Multi-Channel 1024x1024 PBR Texture Materials
  const groundPbrId =
    mapId === 'desert_outpost'
      ? 'desert_sand'
      : mapId === 'forest_tactical'
      ? 'forest_terrain'
      : mapId === 'mountain_ridge'
      ? 'mountain_rock'
      : mapId === 'indoor_cqb' || mapId === 'tactical_residence'
      ? 'interior_floor'
      : 'asphalt_road';
  const matGround = assetManager.getPbrMaterial(groundPbrId, {
    repeat: 8,
    roughness: 0.88,
    metalness: 0.06,
    tint: mapId === 'urban_outpost' || mapId === 'night_ops' ? 0xffffff : theme.groundTint,
  });
  const matWall = assetManager.getPbrMaterial(mapId === 'mountain_ridge' ? 'mountain_rock' : 'concrete_military', {
    repeat: 2,
    roughness: 0.85,
    metalness: 0.08,
    tint: theme.wallTint,
  });
  const matConcreteDark = assetManager.getPbrMaterial('concrete_military', {
    repeat: 2,
    roughness: 0.9,
    metalness: 0.1,
    tint: 0x525b66,
  });
  const matSteel = assetManager.getPbrMaterial('industrial_steel', { repeat: 2, roughness: 0.42, metalness: 0.72 });
  const matContainerRust = assetManager.getPbrMaterial('industrial_steel', { repeat: 2, roughness: 0.56, metalness: 0.52, tint: 0x8a3d2b });
  const matContainerBlue = assetManager.getPbrMaterial('industrial_steel', { repeat: 2, roughness: 0.54, metalness: 0.54, tint: 0x264869 });
  const matArmorOlive = assetManager.getPbrMaterial('tactical_camo', {
    repeat: 2,
    roughness: 0.54,
    metalness: 0.35,
    tint: mapId === 'desert_outpost' ? 0x9e8a64 : 0x6b7760,
  });
  const matWater = assetManager.getPbrMaterial('water_surface', { repeat: 6, roughness: 0.18, metalness: 0.35, tint: 0x1e6091 });
  const matDarkTrim = new THREE.MeshStandardMaterial({ color: 0x1a1f26, roughness: 0.5, metalness: 0.65 });
  const matRubber = new THREE.MeshStandardMaterial({ color: 0x141619, roughness: 0.92, metalness: 0.05 });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x1d3447, emissive: 0x0b1c2a, emissiveIntensity: 0.35, roughness: 0.14, metalness: 0.88, transparent: true, opacity: 0.82 });
  const matSandbag = new THREE.MeshStandardMaterial({ color: 0x8c7b60, roughness: 0.95, metalness: 0.02 });
  const matWood = assetManager.getPbrMaterial('wood_stock', { repeat: 2, roughness: 0.84, metalness: 0.05 });
  const matBark = new THREE.MeshStandardMaterial({ color: 0x3b2c20, roughness: 0.95, metalness: 0.02 });
  const matFoliage = new THREE.MeshStandardMaterial({ color: 0x243e26, roughness: 0.88, metalness: 0.02 });
  const matFoliageLight = new THREE.MeshStandardMaterial({ color: 0x335334, roughness: 0.85, metalness: 0.02 });
  const matWarmLamp = new THREE.MeshBasicMaterial({ color: mapId === 'night_ops' ? 0xbae6fd : 0xffdf9e });
  const matRoadStripe = new THREE.MeshStandardMaterial({ color: 0xd4b252, roughness: 0.85 });
  // Keep procedural helpers referenced for lightweight texture compatibility
  void getAsphaltTexture;
  void getConcreteTexture;
  void getSteelPlateTexture;
  void getTacticalFabricTexture;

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
      colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, maxY: y + h / 2 });
    }
    return m;
  };

  const addTree = (tx: number, tz: number, sc = 1.1) => {
    const tree = new THREE.Group();
    tree.position.set(tx, 0, tz);
    tree.scale.setScalar(sc);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.4, 7), matBark);
    trunk.position.y = 1.2;
    trunk.castShadow = shadows;
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.65, 2.4, 8), matFoliage);
    c1.position.y = 2.9;
    c1.castShadow = shadows;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.1, 8), matFoliageLight);
    c2.position.y = 4.2;
    const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.6, 8), matFoliage);
    c3.position.y = 5.3;
    tree.add(trunk, c1, c2, c3);
    group.add(tree);
    colliders.push({ minX: tx - 0.45, maxX: tx + 0.45, minZ: tz - 0.45, maxZ: tz + 0.45, maxY: 6.0 });
  };

  const addApc = (ax: number, az: number, rotY = -0.28) => {
    const apc = new THREE.Group();
    apc.position.set(ax, 0, az);
    apc.rotation.y = rotY;
    const hullLower = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.95, 5.2), matArmorOlive);
    hullLower.position.set(0, 1.0, 0);
    hullLower.castShadow = shadows;
    hullLower.receiveShadow = shadows;
    const hullCabin = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.82, 2.85), matArmorOlive);
    hullCabin.position.set(0, 1.82, -0.35);
    hullCabin.castShadow = shadows;
    const hood = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.34, 1.6), matArmorOlive);
    hood.position.set(0, 1.56, 1.65);
    hood.rotation.x = 0.14;
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.36, 0.35), matDarkTrim);
    bumper.position.set(0, 0.72, 2.68);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 0.1), matGlass);
    windshield.position.set(0, 1.84, 1.07);
    windshield.rotation.x = -0.26;
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.55, 0.28, 12), matDarkTrim);
    turret.position.set(0, 2.34, -0.4);
    apc.add(hullLower, hullCabin, hood, bumper, windshield, turret);
    for (const lx of [-0.78, 0.78]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), matWarmLamp);
      hl.position.set(lx, 1.15, 2.62);
      apc.add(hl);
    }
    const wheelGeo = new THREE.CylinderGeometry(0.54, 0.54, 0.38, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const [wx, wz] of [[-1.18, 1.62], [1.18, 1.62], [-1.18, -1.62], [1.18, -1.62]]) {
      const tire = new THREE.Mesh(wheelGeo, matRubber);
      tire.position.set(wx, 0.54, wz);
      apc.add(tire);
    }
    group.add(apc);
    colliders.push({ minX: ax - 1.7, maxX: ax + 1.7, minZ: az - 2.8, maxZ: az + 2.8, maxY: 2.4 });
  };

  // Sky Dome & Ground Floor
  group.add(new THREE.Mesh(new THREE.SphereGeometry(72, 18, 12), new THREE.MeshBasicMaterial({ color: theme.sky, side: THREE.BackSide, fog: false })));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(48, 48), matGround);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = shadows;
  group.add(ground);

  // Compound Perimeter Walls
  const pDist = mapBounds + 1.0;
  const pLen = pDist * 2 + 1.2;
  const pH = mapId === 'indoor_cqb' ? 4.8 : 3.6;
  addBox(pLen, pH, 0.8, 0, pH / 2, -pDist, matWall, true);
  addBox(pLen, pH, 0.8, 0, pH / 2, pDist, matWall, true);
  addBox(0.8, pH, pLen, -pDist, pH / 2, 0, matWall, true);
  addBox(0.8, pH, pLen, pDist, pH / 2, 0, matWall, true);

  let spawnPoints: Array<[number, number]> = [
    [-2.2, -3.0], [1.2, -6.5], [-3.2, -1.2], [2.2, -10.5], [-8.8, -11.5], [10.8, -11.5], [0.4, -1.5], [-5.2, 0.8],
  ];

  // =========================================================================
  // MAP-SPECIFIC ARCHITECTURE, INTERIORS, COVER & LIGHTING
  // =========================================================================
  if (mapId === 'tactical_residence') {
    // Original Home-Inspired Tactical Residence: Living Room, Dining Hall, Kitchen Island, Corridor & Study
    indoorZones.push({ minX: -16, maxX: 16, minZ: -16, maxZ: 16 });
    const matPlaster = new THREE.MeshStandardMaterial({ color: 0xe6e0d5, roughness: 0.88, metalness: 0.02 });
    const matTrim = new THREE.MeshStandardMaterial({ color: 0x2c3440, roughness: 0.55, metalness: 0.25 });
    const matMarble = new THREE.MeshStandardMaterial({ color: 0xd8dce2, roughness: 0.24, metalness: 0.12 });
    const matRug = new THREE.MeshStandardMaterial({ color: 0x3b4a59, roughness: 0.96, metalness: 0.02 });
    const matFabric = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.92, metalness: 0.02 });

    const matHardwood = new THREE.MeshStandardMaterial({ color: 0x8d7358, roughness: 0.62, metalness: 0.06 });
    const matCeiling = new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.85, metalness: 0.02, emissive: 0x1b2430, emissiveIntensity: 0.35 });
    const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(33.2, 0.04, 33.2), matHardwood);
    floorSlab.position.set(0, 0.005, 0);
    floorSlab.receiveShadow = true;
    group.add(floorSlab);

    const indoorFill = new THREE.HemisphereLight(0xf5efe6, 0x8a755e, 1.05);
    group.add(indoorFill);

    addBox(34, 0.35, 34, 0, 4.4, 0, matCeiling, false, false);
    for (const [lx, lz] of [[-7, -7], [7, -7], [-7, 6], [7, 6], [0, 0]]) {
      addBox(2.2, 0.08, 0.45, lx, 4.18, lz, matWarmLamp, false, false);
      if (graphics !== 'low') {
        const pt = new THREE.PointLight(0xfff4e0, 1.6, 18);
        pt.position.set(lx, 3.85, lz);
        group.add(pt);
      }
    }

    const rug = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.03, 5.4), matRug);
    rug.position.set(0, 0.03, 2.5);
    group.add(rug);

    // Interior Dividing Walls with Wide 3.6m Doorways (clear sightlines & room-to-room CQB)
    addBox(5.2, 4.2, 0.32, -13.4, 2.1, -4.5, matPlaster, true);
    addBox(9.2, 4.2, 0.32, 0, 2.1, -4.5, matPlaster, true);
    addBox(5.2, 4.2, 0.32, 13.4, 2.1, -4.5, matPlaster, true);
    addBox(0.32, 4.2, 7.5, -7.8, 2.1, 10.5, matPlaster, true);

    // East Kitchen Counter & Island
    addBox(4.4, 1.05, 1.15, 8.8, 0.52, 2.2, matMarble, true);
    addBox(4.5, 0.1, 1.25, 8.8, 1.08, 2.2, matTrim, false, false);
    addBox(0.95, 1.05, 6.2, 15.2, 0.52, 2.2, matMarble, true);

    // Oak Dining Table (North-West Room)
    addBox(3.4, 0.12, 1.6, -10.5, 0.88, -10.2, matWood, true);
    for (const [tx, tz] of [[-11.9, -10.8], [-9.1, -10.8], [-11.9, -9.6], [-9.1, -9.6]]) {
      addBox(0.14, 0.86, 0.14, tx, 0.43, tz, matTrim, false, false);
    }

    // Modern Low Lounge Credenza & Media Console (clean cover, never obstructs spawn)
    addBox(3.2, 0.78, 0.72, -10.8, 0.39, 3.8, matWood, true);
    addBox(2.4, 0.56, 0.92, -3.8, 0.28, -1.2, matFabric, true);
    addBox(2.4, 0.52, 0.22, -3.8, 0.78, -1.55, matFabric, false, false);

    // Command Study Desk & Tactical Rack (North-East Room)
    addBox(2.6, 0.85, 1.1, 9.6, 0.42, -10.8, matWood, true);
    assetManager.mountGlbInto(group, 'command_desk', [0, 0, -11.5], 0, 1.0, false);
    assetManager.mountGlbInto(group, 'server_rack', [13.8, 0, -12.5], 0, 1.0, false);
    assetManager.mountGlbInto(group, 'supply_crate', [-13.6, 0, 9.8], 0, 1.0, false);

    // Courtyard Glass Windows
    for (const wx of [-9, 0, 9]) {
      addBox(3.6, 1.85, 0.14, wx, 2.15, -pDist + 0.42, matGlass, false, false);
      addBox(3.8, 0.14, 0.22, wx, 1.2, -pDist + 0.42, matTrim, false, false);
      addBox(3.8, 0.14, 0.22, wx, 3.1, -pDist + 0.42, matTrim, false, false);
    }

    spawnPoints = [
      [-9.5, -10.5], [9.5, -10.5], [0, -8.5], [-11.2, 0.5], [10.8, -1.2], [-3.5, 4.2], [5.2, 6.4], [0, -13.2],
    ];
  } else if (mapId === 'indoor_cqb') {
    // Full enclosed CQB breach facility with ceiling, overhead light strips & interconnected rooms
    addBox(pLen, 0.35, pLen, 0, 4.85, 0, matConcreteDark, false, false);
    indoorZones.push({ minX: -mapBounds, maxX: mapBounds, minZ: -mapBounds, maxZ: mapBounds });

    // Central cross-corridor partition walls with wide walkable doorways
    addBox(12, 4.8, 0.42, -11.2, 2.4, -2.5, matWall, true);
    addBox(12, 4.8, 0.42, 11.2, 2.4, -2.5, matWall, true);
    addBox(6.4, 1.8, 0.45, 0, 3.9, -2.5, matWall, false); // open central corridor doorway (x: -5.2..5.2)

    // Back breach room divider with 2 doorways
    addBox(0.42, 4.8, 10, -5.5, 2.4, -11.5, matWall, true);
    addBox(0.42, 4.8, 10, 5.5, 2.4, -11.5, matWall, true);

    // Interior concrete columns & tactical steel cover tables
    for (const [px, pz] of [[-7.5, 4.2], [7.5, 4.2], [-10.5, -9.5], [10.5, -9.5]]) {
      addBox(1.1, 4.8, 1.1, px, 2.4, pz, matConcreteDark, true);
    }
    addBox(2.6, 1.05, 1.0, -2.8, 0.52, 2.5, matSteel, true);
    addBox(2.6, 1.05, 1.0, 3.0, 0.52, -7.8, matSteel, true);
    addBox(1.8, 1.15, 1.8, -11.2, 0.58, 8.2, matContainerBlue, true);
    addBox(1.8, 1.15, 1.8, 11.2, 0.58, 8.2, matContainerRust, true);

    // Overhead fluorescent light strips
    for (const lz of [-11, -3, 5, 12]) {
      addBox(6.5, 0.1, 0.35, 0, 4.62, lz, matWarmLamp, false, false);
    }
    spawnPoints = [[0, -6.5], [-10, -12], [10, -12], [-9, 1], [9, 1], [0, -13.5]];
  } else if (mapId === 'industrial_facility') {
    // Walkable Steel Warehouse Bay (x: -14..-4, z: -18..-8, open loading bay door x: -10.5..-7.5)
    indoorZones.push({ minX: -14, maxX: -4, minZ: -18, maxZ: -8 });
    addBox(10.6, 0.4, 10.6, -9, 6.2, -13, matSteel, false, shadows);
    addBox(10, 6.0, 0.45, -9, 3.0, -18, matSteel, true);
    addBox(0.45, 6.0, 10, -14, 3.0, -13, matSteel, true);
    addBox(0.45, 6.0, 10, -4, 3.0, -13, matSteel, true);
    addBox(3.5, 6.0, 0.45, -12.25, 3.0, -8, matSteel, true);
    addBox(3.5, 6.0, 0.45, -5.75, 3.0, -8, matSteel, true);
    addBox(3.2, 2.2, 0.48, -9, 4.9, -8, matSteel, false); // bay lintel
    addBox(2.0, 0.12, 0.35, -9, 5.8, -13, matWarmLamp, false, false);

    // Stacked Heavy Shipping Containers
    addBox(2.6, 2.6, 6.4, 7.5, 1.3, -10.5, matContainerRust, true);
    addBox(2.6, 2.6, 6.4, 10.4, 1.3, -10.5, matContainerBlue, true);
    addBox(2.6, 2.6, 6.4, 9.0, 3.9, -10.5, matContainerBlue, false);
    addBox(6.2, 2.6, 2.6, 6.5, 1.3, 1.5, matContainerRust, true);
    addBox(6.0, 2.5, 2.5, -10.5, 1.25, 2.8, matContainerBlue, true);

    // Industrial Steel Silos
    for (const [sx, sz] of [[15.5, -15.5], [15.5, -11.0]]) {
      const silo = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 7.5, 16), matSteel);
      silo.position.set(sx, 3.75, sz);
      silo.castShadow = shadows;
      group.add(silo);
      colliders.push({ minX: sx - 1.8, maxX: sx + 1.8, minZ: sz - 1.8, maxZ: sz + 1.8, maxY: 7.5 });
    }
    addBox(2.6, 1.15, 0.7, -1.5, 0.58, -2.0, matConcreteDark, true);
    addBox(2.6, 1.15, 0.7, 2.0, 0.58, -5.5, matConcreteDark, true);
    spawnPoints = [[0, -4], [-9, -12], [2.5, -12], [-3, 1], [1.5, -8.5], [-4.5, -4]];
  } else if (mapId === 'forest_tactical') {
    // Timber & Concrete Ranger Outpost with walkable interior (x: -11..-3, z: -16..-9, door x: -8.2..-5.8)
    indoorZones.push({ minX: -11, maxX: -3, minZ: -16, maxZ: -9 });
    addBox(8.4, 0.35, 7.4, -7, 3.6, -12.5, matWood, false, shadows);
    addBox(8, 3.5, 0.42, -7, 1.75, -16, matWood, true);
    addBox(0.42, 3.5, 7, -11, 1.75, -12.5, matWood, true);
    addBox(0.42, 3.5, 7, -3, 1.75, -12.5, matWood, true);
    addBox(2.8, 3.5, 0.42, -9.6, 1.75, -9, matWood, true);
    addBox(2.8, 3.5, 0.42, -4.4, 1.75, -9, matWood, true);
    addBox(2.6, 0.9, 0.45, -7, 3.05, -9, matWood, false);

    // Dense Woodland Cover Trees & Tactical Boulders
    const forestTrees: Array<[number, number, number]> = [
      [-16, -16, 1.3], [-15, -6, 1.2], [-17, 4, 1.35], [-14, 13, 1.2],
      [6, -15, 1.35], [13, -14, 1.25], [16, -5, 1.3], [11, -3, 1.15],
      [15, 6, 1.25], [9, 12, 1.3], [-3, -18, 1.2], [2, -12, 1.1],
      [-7, 3, 1.15], [5, 3.5, 1.2],
    ];
    for (const [tx, tz, sc] of forestTrees) addTree(tx, tz, sc);
    // Natural rocky cover outcrops
    for (const [rx, rz] of [[-2.0, -3.5], [3.5, -7.2], [7.5, 1.2], [-6.5, -2.5]]) {
      addBox(2.2, 1.15, 1.5, rx, 0.58, rz, matConcreteDark, true);
    }
    assetManager.mountGlbInto(group, 'pine_tree', [-13, 0, -14], 0, 1.4, shadows);
    assetManager.mountGlbInto(group, 'watchtower', [13, 0, -15], 0, 1.0, shadows);
    spawnPoints = [[0, -5], [-7, -12], [5, -10], [-2, 1], [8, -6], [-10, -2]];
  } else if (mapId === 'mountain_ridge') {
    // Alpine Mountain Ridge Radar & Concrete Bunker Outpost
    indoorZones.push({ minX: -12, maxX: -4, minZ: -17, maxZ: -10 });
    addBox(8.4, 0.4, 7.4, -8, 3.8, -13.5, matConcreteDark, false, shadows);
    addBox(8, 3.6, 0.5, -8, 1.8, -17, matWall, true);
    addBox(0.5, 3.6, 7, -12, 1.8, -13.5, matWall, true);
    addBox(0.5, 3.6, 7, -4, 1.8, -13.5, matWall, true);
    addBox(2.8, 3.6, 0.5, -10.6, 1.8, -10, matWall, true);
    addBox(2.8, 3.6, 0.5, -5.4, 1.8, -10, matWall, true);
    assetManager.mountGlbInto(group, 'radar_dome', [-8, 4.0, -13.5], 0, 1.0, shadows);
    assetManager.mountGlbInto(group, 'tactical_bunker', [10, 0, -13], -0.4, 1.1, shadows);
    assetManager.mountGlbInto(group, 'watchtower', [14, 0, -16], 0, 1.0, shadows);
    for (const [bx, bz, sc] of [[-5, -2, 1.4], [4, -6, 1.6], [11, 2, 1.5], [-13, 5, 1.7], [0, -14, 1.5]]) {
      addBox(2.2 * sc * 0.7, 1.35 * sc * 0.6, 1.8 * sc * 0.7, bx, 0.65, bz, matWall, true);
      assetManager.mountGlbInto(group, 'alpine_boulder', [bx, 0, bz], 0, sc, shadows);
    }
    for (const [tx, tz] of [[-16, -12], [16, -8], [-15, 11], [15, 10]]) {
      addTree(tx, tz, 1.15);
      assetManager.mountGlbInto(group, 'pine_tree', [tx + 1.8, 0, tz], 0, 1.2, shadows);
    }
    spawnPoints = [[0, -5], [-8, -13], [8, -10], [-3, 2], [9, -3], [-10, -4]];
  } else if (mapId === 'waterfront_harbor') {
    // Waterfront Naval Harbor with Pier, Cargo Containers & Moored Patrol Craft
    const harborWater = new THREE.Mesh(new THREE.PlaneGeometry(46, 16), matWater);
    harborWater.rotation.x = -Math.PI / 2;
    harborWater.position.set(0, 0.04, -14.5);
    group.add(harborWater);
    // Raised concrete dock deck
    addBox(44, 0.6, 26, 0, 0.3, 6.5, matConcreteDark, false, false);
    addBox(12, 0.6, 14, -10, 0.3, -12, matConcreteDark, false, false);
    addBox(12, 0.6, 14, 10, 0.3, -12, matConcreteDark, false, false);
    addBox(2.6, 2.6, 6.4, -8.5, 1.6, -11, matContainerBlue, true);
    addBox(2.6, 2.6, 6.4, 8.5, 1.6, -10, matContainerRust, true);
    addBox(6.4, 2.6, 2.6, 0, 1.6, -1.5, matContainerBlue, true);
    addBox(2.6, 1.15, 0.7, -5.5, 0.9, 3.2, matWall, true);
    addBox(2.6, 1.15, 0.7, 5.5, 0.9, 3.2, matWall, true);
    assetManager.mountGlbInto(group, 'patrol_boat_hull', [0, 0.25, -14.5], Math.PI / 2, 1.25, shadows);
    assetManager.mountGlbInto(group, 'shipping_container', [-14, 0.6, 4], 0, 1.0, shadows);
    assetManager.mountGlbInto(group, 'helipad_beacon', [13, 0.6, 6], 0, 1.1, false);
    assetManager.mountGlbInto(group, 'street_lamp', [-5, 0.6, -5], 0, 1.0, false);
    assetManager.mountGlbInto(group, 'street_lamp', [5, 0.6, -5], 0, 1.0, false);
    spawnPoints = [[0, -5], [-9, -12], [9, -12], [-6, 2], [6, 2], [0, 6]];
  } else if (mapId === 'tdm_compound') {
    // SYMMETRICAL 3-LANE MILITARY TRAINING COMPOUND (Anti-spawn-camp walls, central killhouse, flanking concrete cover, watchtowers)
    indoorZones.push({ minX: -5.2, maxX: 5.2, minZ: -4.2, maxZ: 4.2 });
    // Central CQB Killhouse (open doorways North/South/East/West)
    addBox(10.6, 0.28, 8.6, 0, 3.85, 0, matConcreteDark, false, shadows);
    addBox(3.4, 3.8, 0.42, -3.5, 1.9, -4.1, matWall, true);
    addBox(3.4, 3.8, 0.42, 3.5, 1.9, -4.1, matWall, true);
    addBox(3.4, 3.8, 0.42, -3.5, 1.9, 4.1, matWall, true);
    addBox(3.4, 3.8, 0.42, 3.5, 1.9, 4.1, matWall, true);
    addBox(0.42, 3.8, 2.5, -5.1, 1.9, -2.8, matWall, true);
    addBox(0.42, 3.8, 2.5, -5.1, 1.9, 2.8, matWall, true);
    addBox(0.42, 3.8, 2.5, 5.1, 1.9, -2.8, matWall, true);
    addBox(0.42, 3.8, 2.5, 5.1, 1.9, 2.8, matWall, true);
    addBox(2.2, 1.15, 0.85, 0, 0.58, 0, matSandbag, true);

    // Symmetrical North & South Team Spawn Protection Compounds (blocks direct spawn-to-spawn sniping)
    for (const sz of [-15.5, 15.5]) {
      addBox(7.2, 2.6, 0.55, 0, 1.3, sz, matConcreteDark, true);
      addBox(4.2, 1.35, 0.55, -8.5, 0.68, sz * 0.78, matWall, true);
      addBox(4.2, 1.35, 0.55, 8.5, 0.68, sz * 0.78, matWall, true);
      assetManager.mountGlbInto(group, 'military_barricade', [-4.6, 0, sz * 0.62], 0, 1.0, shadows);
      assetManager.mountGlbInto(group, 'military_barricade', [4.6, 0, sz * 0.62], 0, 1.0, shadows);
    }
    // East & West Flanking Tactical Container Lanes + Watchtowers
    assetManager.mountGlbInto(group, 'shipping_container', [-13.5, 0, -5.5], 0, 1.0, shadows);
    colliders.push({ minX: -15.05, maxX: -11.95, minZ: -8.5, maxZ: -2.5, maxY: 2.9 });
    assetManager.mountGlbInto(group, 'shipping_container', [13.5, 0, 5.5], 0, 1.0, shadows);
    colliders.push({ minX: 11.95, maxX: 15.05, minZ: 2.5, maxZ: 8.5, maxY: 2.9 });
    assetManager.mountGlbInto(group, 'watchtower', [-16.8, 0, -15.5], 0, 1.0, shadows);
    assetManager.mountGlbInto(group, 'watchtower', [16.8, 0, 15.5], Math.PI, 1.0, shadows);
    assetManager.mountGlbInto(group, 'tactical_bunker', [-13.8, 0, 9.2], Math.PI / 2, 1.0, shadows);
    assetManager.mountGlbInto(group, 'tactical_bunker', [13.8, 0, -9.2], -Math.PI / 2, 1.0, shadows);
    spawnPoints = [[-10, 18], [10, 18], [0, 19], [-10, -18], [10, -18], [0, -19], [-16, 0], [16, 0]];
  } else if (mapId === 'tdm_warehouse') {
    // TACTICAL STEEL WAREHOUSE & STORAGE COMPLEX (Skylight roof beams, steel columns, shipping containers, catwalks & sandbag nests)
    indoorZones.push({ minX: -20, maxX: 20, minZ: -20, maxZ: 20 });
    // Perimeter warehouse roof trusses & steel support pillars
    for (let pz = -16; pz <= 16; pz += 8) {
      addBox(42, 0.45, 0.55, 0, 8.2, pz, matSteel, false, false);
      addBox(0.65, 8.2, 0.65, -13.5, 4.1, pz, matConcreteDark, true);
      addBox(0.65, 8.2, 0.65, 13.5, 4.1, pz, matConcreteDark, true);
    }
    // Overhead steel catwalk balconies (East & West)
    addBox(3.6, 0.25, 34, -17.5, 4.2, 0, matSteel, false, shadows);
    addBox(3.6, 0.25, 34, 17.5, 4.2, 0, matSteel, false, shadows);
    // Symmetrical Storage Container Lanes & Central Sandbag Choke Point
    const containers: Array<[number, number, number, THREE.Material]> = [
      [-6.5, -7.5, 0, matContainerRust],
      [6.5, -7.5, 0, matContainerBlue],
      [-6.5, 7.5, 0, matContainerBlue],
      [6.5, 7.5, 0, matContainerRust],
      [0, -12.5, Math.PI / 2, matArmorOlive],
      [0, 12.5, Math.PI / 2, matArmorOlive],
    ];
    for (const [cx, cz, ry, mat] of containers) {
      const w = ry === 0 ? 2.6 : 6.2;
      const d = ry === 0 ? 6.2 : 2.6;
      addBox(w, 2.75, d, cx, 1.38, cz, mat, true);
    }
    // Central sandbag fortified cover ring + supply crates
    addBox(3.2, 1.15, 0.75, 0, 0.58, -2.6, matSandbag, true);
    addBox(3.2, 1.15, 0.75, 0, 0.58, 2.6, matSandbag, true);
    assetManager.mountGlbInto(group, 'supply_crate', [-2.8, 0, 0], 0.3, 1.15, shadows);
    assetManager.mountGlbInto(group, 'supply_crate', [2.8, 0, 0], -0.3, 1.15, shadows);
    assetManager.mountGlbInto(group, 'armored_apc_hull', [11.5, 0, 0], Math.PI / 2, 0.9, shadows);
    colliders.push({ minX: 8.5, maxX: 14.5, minZ: -1.4, maxZ: 1.4, maxY: 2.4 });
    spawnPoints = [[-11, 17], [11, 17], [0, 18.5], [-11, -17], [11, -17], [0, -18.5], [-15, 0], [15, 0]];
  } else {
    // URBAN OUTPOST, DESERT OUTPOST & NIGHT OPS share high-detail compound architecture with distinct biome assets & lighting
    if (mapId === 'urban_outpost' || mapId === 'night_ops') {
      addBox(16, 0.14, 42, -14, 0.07, -1, matWall, false, false);
      addBox(15, 0.14, 42, 14.5, 0.07, -1, matWall, false, false);
      for (let rz = -18; rz <= 16; rz += 4.5) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 2.2), matRoadStripe);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.set(0.2, 0.02, rz);
        group.add(stripe);
      }
    }

    // Two-story concrete command building with WALKABLE interior room (doorway x: -10.2..-7.8, z: -8)
    indoorZones.push({ minX: -14, maxX: -4, minZ: -18, maxZ: -8 });
    addBox(10, 0.18, 10, -9, 0.09, -13, matConcreteDark, false, false);
    addBox(10.4, 0.35, 10.4, -9, 3.45, -13, matConcreteDark, false, shadows);
    addBox(10.6, 0.38, 10.6, -9, 6.6, -13, matConcreteDark, false, shadows);
    addBox(10.6, 0.65, 0.3, -9, 7.1, -8, matWall, false, false);
    addBox(10, 6.5, 0.45, -9, 3.25, -18, matWall, true);
    addBox(0.45, 6.5, 10, -14, 3.25, -13, matWall, true);
    addBox(0.45, 1.35, 10, -4, 0.68, -13, matWall, true);
    addBox(0.45, 1.35, 10, -4, 3.3, -13, matWall, false);
    addBox(0.45, 1.45, 10, -4, 5.85, -13, matWall, false);
    addBox(0.45, 6.5, 1.6, -4, 3.25, -8.8, matWall, true);
    addBox(0.45, 6.5, 1.6, -4, 3.25, -17.2, matWall, true);
    addBox(0.12, 1.45, 6.8, -4, 2.05, -13, matGlass, false, false);
    addBox(3.8, 6.5, 0.45, -12.1, 3.25, -8, matWall, true);
    addBox(3.8, 6.5, 0.45, -5.9, 3.25, -8, matWall, true);
    addBox(2.5, 3.85, 0.48, -9, 4.58, -8, matWall, false);
    addBox(2.55, 0.16, 0.55, -9, 2.65, -8, matDarkTrim, false, false);
    addBox(2.4, 1.0, 1.1, -11.4, 0.5, -15.0, matSteel, true);
    addBox(1.8, 0.12, 0.32, -9, 3.22, -13, matWarmLamp, false, false);
    assetManager.mountGlbInto(group, 'command_desk', [-9.0, 0.18, -15.0], 0, 1.0, false);
    assetManager.mountGlbInto(group, 'server_rack', [-12.5, 0.18, -12.5], 0, 1.0, false);

    // East Watch-House Bunker (walkable interior x: 7..15, z: -16..-9, doorway x: 9.8..12.2)
    indoorZones.push({ minX: 7, maxX: 15, minZ: -16, maxZ: -9 });
    addBox(8.3, 0.35, 7.3, 11, 3.6, -12.5, matConcreteDark, false, shadows);
    addBox(8, 3.5, 0.42, 11, 1.75, -16, matWall, true);
    addBox(0.42, 3.5, 7, 15, 1.75, -12.5, matWall, true);
    addBox(0.42, 1.25, 7, 7, 0.62, -12.5, matWall, true);
    addBox(0.12, 1.35, 5.2, 7, 1.9, -12.5, matGlass, false, false);
    addBox(2.8, 3.5, 0.42, 8.4, 1.75, -9, matWall, true);
    addBox(2.8, 3.5, 0.42, 13.6, 1.75, -9, matWall, true);
    addBox(2.5, 0.9, 0.46, 11, 3.05, -9, matWall, false);
    assetManager.mountGlbInto(group, 'supply_crate', [12.8, 0, -14.2], 0, 1.1, false);
    assetManager.mountGlbInto(group, 'military_barricade', [-2.4, 0, 2.2], 0, 1.0, false);

    // Armored Tactical APC / Military Humvee
    addApc(4.6, -3.4, -0.28);

    // Jersey Cover Barriers, Supply Crates & Sandbags
    for (const [jx, jz] of [[-2.4, 2.2], [1.8, 3.6], [9.4, -1.8], [-1.0, -7.2]]) {
      addBox(2.6, 1.05, 0.68, jx, 0.52, jz, matWall, true);
    }
    addBox(1.6, 1.35, 1.6, -7.2, 0.68, 2.8, matSteel, true);
    addBox(1.5, 1.35, 1.5, -8.9, 0.68, 2.5, matArmorOlive, true);
    addBox(1.6, 1.3, 1.6, 11.4, 0.65, 5.2, matSteel, true);

    // Sandbag defensive low cover
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 5; col++) {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.42), matSandbag);
        bag.position.set(-4.6 + col * 0.64 + (row % 2) * 0.16, 0.13 + row * 0.26, 5.6);
        group.add(bag);
      }
    }
    colliders.push({ minX: -5.0, maxX: -1.6, minZ: 5.25, maxZ: 5.95, maxY: 0.9 });

    // Street / Floodlight Lamp Posts (brighter tactical pools on Night Ops)
    for (const [lx, lz, armDir] of [[-6.2, -5.5, 1], [6.6, 1.5, -1], [-6.2, 9.5, 1], [6.6, -11.5, -1]]) {
      addBox(0.18, 5.8, 0.18, lx, 2.9, lz, matDarkTrim, true);
      addBox(1.4, 0.1, 0.1, lx + armDir * 0.65, 5.72, lz, matDarkTrim, false, false);
      addBox(0.55, 0.08, 0.22, lx + armDir * 1.1, 5.64, lz, matWarmLamp, false, false);
      if (mapId === 'night_ops' && graphics !== 'low') {
        const pt = new THREE.PointLight(0x93c5fd, 2.4, 16);
        pt.position.set(lx + armDir * 1.1, 5.3, lz);
        group.add(pt);
      }
    }

    if (mapId !== 'desert_outpost') {
      for (const [tx, tz] of [[-17.2, -16.5], [-17.8, -2.5], [17.5, -16.2], [17.8, 0.5], [0.5, -19.2]]) {
        addTree(tx, tz, 1.1);
      }
    }
  }

  // Atmospheric Weather Particles (dust / desert sand / forest mist / night snow-ash)
  const pCount = graphics === 'low' ? 70 : graphics === 'medium' ? 140 : 220;
  const pArr = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pArr[i * 3] = (Math.random() - 0.5) * 36;
    pArr[i * 3 + 1] = 0.6 + Math.random() * 10;
    pArr[i * 3 + 2] = (Math.random() - 0.5) * 36;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
  const weatherColor = mapId === 'desert_outpost' ? 0xe6cfa8 : mapId === 'night_ops' ? 0x93c5fd : 0xcbd5e1;
  const weatherParticles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: weatherColor, size: 0.075, transparent: true, opacity: mapId === 'indoor_cqb' ? 0.14 : 0.34 })
  );
  group.add(weatherParticles);

  return {
    mapId,
    group,
    colliders,
    indoorZones,
    spawnPoints,
    mapBounds,
    weatherParticles,
    skyColor: theme.sky,
    fogColor: theme.fog,
    fogDensity: theme.fogDens,
    sunColor: theme.sun,
    sunIntensity: theme.sunInt,
    ambientIntensity: theme.amb,
  };
}
