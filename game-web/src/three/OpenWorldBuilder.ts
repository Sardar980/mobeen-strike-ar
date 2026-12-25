// Mobeen Strike AR v8.0.0 — Realistic 520m × 520m Explorable Military Open World
// Created by Sardar Mobeen — Mobeen Digital Solutions
// Real displaced heightfield mountains, valleys & hills (getTerrainHeight), winding river & steel bridge,
// multi-storey architectural buildings with recessed windows, residential houses, military bases, watchtowers,
// warehouses, dense pine forests, natural sky dome & cloud deck, 10 cockpit vehicles — ZERO floating beacons or cone pyramids!

import * as THREE from 'three';
import type { VehicleType } from '../types/game';
import { assetManager } from './AssetManager';

export interface WorldBoxCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxY: number;
}

export interface WorldDoor {
  id: string;
  label: string;
  pivot: THREE.Group;
  position: THREE.Vector3;
  isOpen: boolean;
  openAngle: number;
  currentAngle: number;
}

export interface DrivableVehicle {
  id: string;
  type: VehicleType;
  name: string;
  group: THREE.Group;
  wheels: THREE.Object3D[];
  rotors: THREE.Object3D[];
  steeringWheel?: THREE.Object3D;
  damageSmoke?: THREE.Points;
  position: THREE.Vector3;
  yaw: number;
  speed: number;
  maxSpeed: number;
  accel: number;
  turnRate: number;
  hp: number;
  maxHp: number;
  isAircraft: boolean;
  isWatercraft: boolean;
  isAmphibious?: boolean;
  seatHeight: number;
  cockpitOffsetZ: number;
}

export interface WorldSupplyCache {
  id: string;
  mesh: THREE.Group;
  position: THREE.Vector3;
  kind: 'ammo' | 'medkit' | 'coins';
  collected: boolean;
}

export interface HiddenLocation {
  id: string;
  name: string;
  position: THREE.Vector3;
  radius: number;
  rewardCoins: number;
  rewardDiamonds: number;
  discovered: boolean;
}

export interface WorldZone {
  name: string;
  centerX: number;
  centerZ: number;
  radius: number;
  color: string;
}

export interface BuiltOpenWorld {
  root: THREE.Group;
  colliders: WorldBoxCollider[];
  doors: WorldDoor[];
  vehicles: DrivableVehicle[];
  caches: WorldSupplyCache[];
  hiddenLocations: HiddenLocation[];
  zones: WorldZone[];
  missionNpcPos: THREE.Vector3;
  missionNpcMesh: THREE.Group;
  waterBounds: { minX: number; maxX: number; minZ: number; maxZ: number; surfaceY: number };
  rainPoints: THREE.Points;
  worldRadius: number;
  getTerrainHeight: (x: number, z: number) => number;
  getZoneAt: (x: number, z: number) => string;
  isInWater: (x: number, z: number) => boolean;
}

export const OPEN_WORLD_ZONES: WorldZone[] = [
  { name: 'MODERN CITY PLAZA', centerX: 0, centerZ: 0, radius: 68, color: '#38bdf8' },
  { name: 'MILITARY AIRBASE', centerX: 148, centerZ: -128, radius: 84, color: '#facc15' },
  { name: 'INDUSTRIAL STEEL COMPLEX', centerX: -146, centerZ: -124, radius: 78, color: '#f97316' },
  { name: 'DESERT MILITARY FOB', centerX: 152, centerZ: 132, radius: 84, color: '#eab308' },
  { name: 'PINE FOREST VILLAGE', centerX: -148, centerZ: 126, radius: 80, color: '#22c55e' },
  { name: 'ALPINE MOUNTAIN RIDGE', centerX: 0, centerZ: -196, radius: 78, color: '#93c5fd' },
  { name: 'WATERFRONT HARBOR & RIVER', centerX: 0, centerZ: 152, radius: 78, color: '#06b6d4' },
  { name: 'FORTIFIED CANYON BASE', centerX: 212, centerZ: 12, radius: 44, color: '#c084fc' },
];

/**
 * Continuous realistic military terrain elevation function (meters).
 * Keeps highways, airbase runway, city plaza & district foundations flat while sculpting
 * natural rolling hills, alpine mountain ranges on the north/outer rim, and a recessed river/lake basin.
 */
export function computeOpenWorldTerrainHeight(x: number, z: number): number {
  // Keep primary highway cross-roads & bridge deck smooth at y = 0
  const nearHighway = Math.abs(x) < 11 || Math.abs(z) < 11;
  // Flat zones around playable urban/military/village footprints so zero buildings float!
  const flatPads: Array<[number, number, number]> = [
    [0, 0, 74],       // Modern City Plaza
    [148, -128, 76],  // Military Airbase
    [-146, -124, 72], // Industrial Complex
    [152, 132, 74],   // Desert Military FOB
    [-148, 126, 68],  // Pine Forest Village
    [0, -182, 24],    // Alpine Radar Bunker pad
    [212, 12, 24],    // East Canyon Bunker pad
  ];
  let flatBlend = nearHighway ? 0 : 1;
  for (const [fx, fz, fr] of flatPads) {
    const d = Math.hypot(x - fx, z - fz);
    if (d < fr) {
      flatBlend = Math.min(flatBlend, Math.max(0, (d - fr * 0.72) / (fr * 0.28)));
    }
  }

  // Southern Harbor Lake & East-West River depression (y = -1.6m under water surface at -0.25m)
  if (x > -54 && x < 54 && z > 106 && z < 208 && Math.abs(x) > 8) {
    return -1.45;
  }
  const riverCenterZ = 82 + Math.sin(x * 0.022) * 12;
  if (Math.abs(z - riverCenterZ) < 10.5 && Math.abs(x) > 10 && x > -118 && x < 118) {
    const t = 1 - Math.abs(z - riverCenterZ) / 10.5;
    return -1.25 * t * t;
  }

  // Multi-octave natural hills & valleys
  const rolling =
    Math.sin(x * 0.024 + 0.4) * Math.cos(z * 0.022 - 0.3) * 3.4 +
    Math.sin((x + z) * 0.048) * 1.45 +
    Math.cos(x * 0.085 - z * 0.072) * 0.55;

  // Dramatic layered Alpine Mountain Range across northern horizon (z < -175) & perimeter ridges
  let mountain = 0;
  if (z < -175) {
    const ridgeT = Math.min(1, (-175 - z) / 85);
    const crags = 0.65 + 0.35 * Math.sin(x * 0.045) * Math.cos(z * 0.06) + 0.22 * Math.sin(x * 0.11);
    mountain = Math.pow(ridgeT, 1.45) * 44 * crags;
  }
  const edgeDist = Math.max(Math.abs(x), Math.abs(z));
  if (edgeDist > 218) {
    const rimT = Math.min(1, (edgeDist - 218) / 48);
    mountain = Math.max(mountain, Math.pow(rimT, 1.5) * 28 * (0.75 + 0.25 * Math.sin((x - z) * 0.05)));
  }

  return Math.max(0, rolling * flatBlend) + mountain * (nearHighway && z > -210 ? 0.15 : 1);
}

function buildVehicleMesh(type: VehicleType, primaryHex: string, accentHex: string): {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  rotors: THREE.Object3D[];
  steeringWheel: THREE.Object3D;
  damageSmoke: THREE.Points;
} {
  const g = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const rotors: THREE.Object3D[] = [];

  const bodyMat = assetManager.getPbrMaterial('industrial_steel', { repeat: 2, tint: primaryHex, roughness: 0.42, metalness: 0.65 });
  const accentMat = assetManager.getPbrMaterial('carbon_fiber', { repeat: 2, tint: accentHex, roughness: 0.32, metalness: 0.78 });
  const darkSteel = assetManager.getPbrMaterial('gunmetal_weapon', { repeat: 2, tint: '#20262e', roughness: 0.35, metalness: 0.82 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x3b6282, metalness: 0.85, roughness: 0.12, transparent: true, opacity: 0.52 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.92, metalness: 0.08 });
  const dashGlowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  const cockpit = new THREE.Group();
  const dash = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 0.42), darkSteel);
  dash.position.set(0, 1.08, -0.78);
  const gaugePanel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.05), dashGlowMat);
  gaugePanel.position.set(-0.34, 1.18, -0.56);
  const seatL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.52), accentMat);
  seatL.position.set(-0.38, 0.95, 0.25);
  const seatR = seatL.clone();
  seatR.position.x = 0.38;
  const steeringWheel = new THREE.Group();
  steeringWheel.position.set(-0.34, 1.15, -0.45);
  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 8, 16), darkSteel);
  const wheelSpoke = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.03), accentMat);
  steeringWheel.add(wheelRing, wheelSpoke);
  steeringWheel.rotation.x = -0.35;
  cockpit.add(dash, gaugePanel, seatL, seatR, steeringWheel);
  g.add(cockpit);

  const addWheel = (x: number, y: number, z: number, r = 0.44, w = 0.28) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 14), tireMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, y, z);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 8), accentMat);
    wheel.add(rim);
    g.add(wheel);
    wheels.push(wheel);
  };

  if (type === 'recon_heli') {
    const fuselage = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.38, 4.5), bodyMat);
    fuselage.position.set(0, 1.48, 0);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.05, 1.5), glassMat);
    nose.position.set(0, 1.44, -2.55);
    const tailBoom = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 3.9), bodyMat);
    tailBoom.position.set(0, 1.65, 3.6);
    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.72), accentMat);
    tailFin.position.set(0, 2.2, 5.25);
    for (const sx of [-1.05, 1.05]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.9, 8), darkSteel);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(sx, 0.15, -0.2);
      g.add(skid);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.6, 10), darkSteel);
    mast.position.set(0, 2.4, 0);
    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 2.74, 0);
    mainRotor.add(
      new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.05, 0.24), darkSteel),
      new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 7.2), darkSteel)
    );
    const tailRotor = new THREE.Group();
    tailRotor.position.set(0.24, 2.2, 5.25);
    tailRotor.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.35, 0.14), darkSteel));
    rotors.push(mainRotor, tailRotor);
    g.add(fuselage, nose, tailBoom, tailFin, mast, mainRotor, tailRotor);
    cockpit.position.set(0, 0.42, -0.95);
  } else if (type === 'patrol_boat' || type === 'coastal_hovercraft') {
    const isHover = type === 'coastal_hovercraft';
    const hull = new THREE.Mesh(new THREE.BoxGeometry(isHover ? 2.8 : 2.3, isHover ? 0.65 : 0.78, 5.4), bodyMat);
    hull.position.set(0, 0.45, 0.2);
    const skirt = isHover ? new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.42, 5.7), tireMat) : null;
    if (skirt) { skirt.position.set(0, 0.18, 0.2); g.add(skirt); }
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.85, 2.0), accentMat);
    cabin.position.set(0, 1.2, 0.35);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.56, 0.12), glassMat);
    windshield.position.set(0, 1.34, -0.7);
    if (isHover) {
      const fan = new THREE.Group();
      fan.position.set(0, 1.45, 2.55);
      fan.add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 0.08), darkSteel));
      rotors.push(fan);
      g.add(fan);
    }
    assetManager.mountGlbInto(g, 'patrol_boat_hull', [0, 0, 0], 0, isHover ? 1.08 : 0.96, false);
    g.add(hull, cabin, windshield);
  } else if (type === 'armored_apc') {
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.35, 6.2), bodyMat);
    hull.position.set(0, 1.25, 0);
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 0.58, 12), accentMat);
    turret.position.set(0, 2.25, -0.3);
    const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.4, 8), darkSteel);
    cannon.rotation.x = Math.PI / 2;
    cannon.position.set(0, 2.3, -1.85);
    for (const sx of [-1.42, 1.42]) {
      for (const sz of [-2.1, -0.7, 0.7, 2.1]) addWheel(sx, 0.55, sz, 0.54, 0.34);
    }
    assetManager.mountGlbInto(g, 'armored_apc_hull', [0, 0, 0], 0, 1.0, false);
    g.add(hull, turret, cannon);
    cockpit.position.set(0, 0.4, -1.1);
  } else if (type === 'combat_moto') {
    cockpit.scale.setScalar(0.55);
    cockpit.position.set(0.18, 0.12, -0.25);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.54, 1.95), bodyMat);
    frame.position.set(0, 0.72, 0);
    const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.58, 0.75), accentMat);
    fairing.position.set(0, 0.98, -0.68);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.08), darkSteel);
    bar.position.set(0, 1.18, -0.62);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.08), headlightMat);
    hl.position.set(0, 1.02, -1.06);
    g.add(frame, fairing, bar, hl);
    addWheel(0, 0.38, -0.88, 0.38, 0.16);
    addWheel(0, 0.38, 0.88, 0.38, 0.18);
  } else if (type === 'dune_buggy') {
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.48, 3.65), bodyMat);
    chassis.position.set(0, 0.65, 0);
    for (const sx of [-0.74, 0.74]) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.9, 8), darkSteel);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(sx, 1.55, 0.1);
      g.add(bar);
    }
    for (const sx of [-1.02, 1.02]) {
      addWheel(sx, 0.48, -1.3, 0.48, 0.34);
      addWheel(sx, 0.52, 1.35, 0.52, 0.38);
    }
    g.add(chassis);
  } else {
    const isTruck = type === 'cargo_truck';
    const isSports = type === 'sports_car';
    const isSuv = type === 'armored_suv';
    const len = isTruck ? 6.4 : isSports ? 4.35 : 4.6;
    const wid = isTruck ? 2.35 : 2.02;
    const chH = isSports ? 0.52 : 0.74;
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(wid, chH, len), bodyMat);
    chassis.position.set(0, isSports ? 0.56 : 0.84, 0);
    const cabLen = isTruck ? 1.85 : isSuv ? 2.55 : isSports ? 1.85 : 2.15;
    const cabZ = isTruck ? -1.85 : 0.15;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.88, isSports ? 0.55 : 0.82, cabLen), accentMat);
    cab.position.set(0, isSports ? 0.98 : 1.52, cabZ);
    const wind = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.82, isSports ? 0.44 : 0.64, 0.12), glassMat);
    wind.position.set(0, isSports ? 1.0 : 1.54, cabZ - cabLen * 0.51);
    for (const sx of [-wid * 0.34, wid * 0.34]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), headlightMat);
      hl.position.set(sx, isSports ? 0.6 : 0.92, -len * 0.5 - 0.02);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.08), tailMat);
      tl.position.set(sx, isSports ? 0.62 : 0.94, len * 0.5 + 0.02);
      g.add(hl, tl);
    }
    if (isTruck) {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.96, 1.45, 3.85), bodyMat);
      bed.position.set(0, 1.88, 1.05);
      g.add(bed);
    }
    const wRad = isSports ? 0.36 : isTruck ? 0.52 : 0.46;
    for (const sx of [-wid * 0.52, wid * 0.52]) {
      addWheel(sx, wRad, -len * 0.33, wRad, 0.3);
      addWheel(sx, wRad, len * 0.32, wRad, 0.3);
      if (isTruck) addWheel(sx, wRad, len * 0.12, wRad, 0.3);
    }
    g.add(chassis, cab, wind);
    if (isSports) {
      assetManager.loadShowcaseGlb('sports_vehicle', true).then((carGlb) => {
        if (!carGlb) return;
        chassis.visible = false;
        cab.visible = false;
        wind.visible = false;
        carGlb.scale.setScalar(1.0);
        carGlb.position.set(0, 0.02, 0);
        g.add(carGlb);
      }).catch(() => {});
    }
  }

  const smokeGeo = new THREE.BufferGeometry();
  const sPos = new Float32Array(24 * 3);
  for (let i = 0; i < 24; i++) {
    sPos[i * 3 + 0] = (Math.random() - 0.5) * 0.7;
    sPos[i * 3 + 1] = 1.1 + Math.random() * 1.9;
    sPos[i * 3 + 2] = -1.6 + (Math.random() - 0.5) * 0.6;
  }
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const damageSmoke = new THREE.Points(
    smokeGeo,
    new THREE.PointsMaterial({ color: 0x334155, size: 0.55, transparent: true, opacity: 0.72 })
  );
  damageSmoke.visible = false;
  g.add(damageSmoke);

  return { group: g, wheels, rotors, steeringWheel, damageSmoke };
}

export function buildOpenWorldFrontier(
  vehicleSkinHex = '#3b4834',
  vehicleAccentHex = '#1e251a',
  shadows = true
): BuiltOpenWorld {
  const root = new THREE.Group();
  const colliders: WorldBoxCollider[] = [];
  const doors: WorldDoor[] = [];
  const vehicles: DrivableVehicle[] = [];
  const caches: WorldSupplyCache[] = [];

  const matAsphalt = assetManager.getPbrMaterial('asphalt_road', { repeat: 24 });
  const matConcrete = assetManager.getPbrMaterial('concrete_military', { repeat: 3 });
  const matDesert = assetManager.getPbrMaterial('desert_sand', { repeat: 12 });
  const matForest = assetManager.getPbrMaterial('forest_terrain', { repeat: 16 });
  const matSteel = assetManager.getPbrMaterial('industrial_steel', { repeat: 4 });
  const matWood = assetManager.getPbrMaterial('wood_stock', { repeat: 3 });
  const matInteriorFloor = assetManager.getPbrMaterial('interior_floor', { repeat: 4 });
  const matWater = assetManager.getPbrMaterial('water_surface', { repeat: 10, transparent: true, opacity: 0.86, roughness: 0.12, metalness: 0.36 });
  const matRoofTile = new THREE.MeshStandardMaterial({ color: 0x4a3428, roughness: 0.82, metalness: 0.08 });
  const matDarkTrim = new THREE.MeshStandardMaterial({ color: 0x1e242c, roughness: 0.48, metalness: 0.62 });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x20384e, metalness: 0.88, roughness: 0.12, transparent: true, opacity: 0.78 });

  assetManager.preloadAllGlbs(shadows);

  const addCollider = (cx: number, cz: number, sx: number, sz: number, height: number) => {
    colliders.push({ minX: cx - sx / 2, maxX: cx + sx / 2, minZ: cz - sz / 2, maxZ: cz + sz / 2, maxY: height });
  };

  // 1. REAL DISPLACED HEIGHTFIELD TERRAIN WITH BIOME VERTEX BLENDING (Mountains, Hills, Valleys, Riverbed)
  const terrainGeo = new THREE.PlaneGeometry(540, 540, 128, 128);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  const colArr = new Float32Array(posAttr.count * 3);
  const cGrass = new THREE.Color(0x5d7846);
  const cDesert = new THREE.Color(0xc5ac78);
  const cUrban = new THREE.Color(0x6e7782);
  const cRock = new THREE.Color(0x78828d);
  const cSnow = new THREE.Color(0xe6eef6);
  const cMud = new THREE.Color(0x635744);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    const vy = computeOpenWorldTerrainHeight(vx, vz);
    posAttr.setY(i, vy);

    if (vy < -0.3) {
      tmpCol.copy(cMud);
    } else if (vy > 22) {
      tmpCol.copy(cRock).lerp(cSnow, Math.min(1, (vy - 22) / 14));
    } else if (vy > 7.5) {
      tmpCol.copy(cGrass).lerp(cRock, Math.min(1, (vy - 7.5) / 10));
    } else if (vx > 75 && vz > 45) {
      tmpCol.copy(cDesert);
    } else if (Math.hypot(vx, vz) < 68 || (vx > 80 && vz < -55) || (vx < -80 && vz < -55)) {
      tmpCol.copy(cUrban);
    } else {
      tmpCol.copy(cGrass);
    }
    colArr[i * 3] = tmpCol.r;
    colArr[i * 3 + 1] = tmpCol.g;
    colArr[i * 3 + 2] = tmpCol.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.04,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = shadows;
  root.add(terrainMesh);

  // Atmospheric Soft Sky Cloud Deck overhead (y = 85m)
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xe2eaf4, transparent: true, opacity: 0.24, side: THREE.DoubleSide });
  for (let ci = 0; ci < 18; ci++) {
    const cx = -210 + ((ci * 79) % 420);
    const cz = -200 + ((ci * 113) % 400);
    const cw = 34 + (ci % 4) * 14;
    const cloud = new THREE.Mesh(new THREE.CircleGeometry(cw, 10), cloudMat);
    cloud.rotation.x = Math.PI / 2;
    cloud.position.set(cx, 78 + (ci % 3) * 12, cz);
    root.add(cloud);
  }

  // 2. CONNECTED HIGHWAY NETWORK + REINFORCED STEEL RIVER BRIDGE
  const roadMat = assetManager.getPbrMaterial('asphalt_road', { repeat: 24, tint: '#7d8794' });
  const nsRoad = new THREE.Mesh(new THREE.PlaneGeometry(13, 460), roadMat);
  nsRoad.rotation.x = -Math.PI / 2;
  nsRoad.position.set(0, 0.06, -10);
  nsRoad.receiveShadow = shadows;
  const ewRoad = new THREE.Mesh(new THREE.PlaneGeometry(460, 13), roadMat);
  ewRoad.rotation.x = -Math.PI / 2;
  ewRoad.position.set(0, 0.06, 0);
  ewRoad.receiveShadow = shadows;
  root.add(nsRoad, ewRoad);

  // Winding River Plane + Concrete/Steel Tactical Road Bridge at x=0, z=82
  const riverWater = new THREE.Mesh(new THREE.PlaneGeometry(236, 22), matWater);
  riverWater.rotation.x = -Math.PI / 2;
  riverWater.position.set(0, -0.24, 82);
  root.add(riverWater);

  const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.48, 26), matConcrete);
  bridgeDeck.position.set(0, 0.16, 82);
  bridgeDeck.receiveShadow = shadows;
  const railL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.25, 26), matSteel);
  railL.position.set(-7.1, 0.9, 82);
  const railR = railL.clone();
  railR.position.x = 7.1;
  root.add(bridgeDeck, railL, railR);
  addCollider(-7.1, 82, 0.6, 26, 1.6);
  addCollider(7.1, 82, 0.6, 26, 1.6);
  for (const bz of [72, 82, 92]) {
    const arch = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.35, 0.45), matDarkTrim);
    arch.position.set(0, 4.6, bz);
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 4.6, 0.38), matDarkTrim);
    pL.position.set(-7.1, 2.3, bz);
    const pR = pL.clone(); pR.position.x = 7.1;
    root.add(arch, pL, pR);
  }

  for (let d = -120; d <= 60; d += 40) {
    if (d === 0) continue;
    assetManager.mountGlbInto(root, 'street_lamp', [8.5, 0, d], Math.PI, 1.0, shadows);
    assetManager.mountGlbInto(root, 'street_lamp', [-8.5, 0, d], 0, 1.0, shadows);
  }

  // 3. ARCHITECTURAL MULTI-STOREY BUILDINGS (Recessed Glass Bays, Concrete Pilasters, Roof Parapets — ZERO plain cubes!)
  const addArchitecturalBuilding = (cx: number, cz: number, w: number, d: number, floors: number, wallMat: THREE.Material) => {
    const floorH = 3.6;
    const totalH = floors * floorH;
    const baseY = computeOpenWorldTerrainHeight(cx, cz);
    const bGroup = new THREE.Group();
    bGroup.position.set(cx, baseY, cz);

    const core = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, totalH, d - 0.5), wallMat);
    core.position.y = totalH / 2;
    core.castShadow = shadows;
    core.receiveShadow = shadows;
    bGroup.add(core);

    // Horizontal floor cornices + recessed dark glass window bands per storey
    for (let fl = 0; fl < floors; fl++) {
      const fy = fl * floorH;
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.32, 0.42, d + 0.32), matDarkTrim);
      ledge.position.y = fy + floorH - 0.12;
      bGroup.add(ledge);
      if (fl > 0) {
        const winBand = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, 1.55, d - 0.12), matGlass);
        winBand.position.y = fy + 1.85;
        bGroup.add(winBand);
      }
    }
    // Corner structural concrete pilasters & rooftop parapet + HVAC unit
    for (const sx of [-w / 2 + 0.35, w / 2 - 0.35]) {
      for (const sz of [-d / 2 + 0.35, d / 2 - 0.35]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.95, totalH + 0.8, 0.95), matConcrete);
        col.position.set(sx, totalH / 2 + 0.35, sz);
        bGroup.add(col);
      }
    }
    const hvac = new THREE.Mesh(new THREE.BoxGeometry(w * 0.32, 1.35, d * 0.28), matSteel);
    hvac.position.set(w * 0.12, totalH + 0.68, -d * 0.1);
    bGroup.add(hvac);

    root.add(bGroup);
    addCollider(cx, cz, w, d, baseY + totalH);
  };

  // Modern City Plaza multi-storey military/civilian towers
  addArchitecturalBuilding(32, -30, 14, 14, 6, matConcrete);
  addArchitecturalBuilding(56, -26, 12, 12, 4, matConcrete);
  addArchitecturalBuilding(-48, -28, 14, 14, 5, matConcrete);
  addArchitecturalBuilding(36, 28, 14, 14, 4, matConcrete);
  addArchitecturalBuilding(-36, 28, 14, 14, 3, matConcrete);

  // 4. REALISTIC PITCHED-ROOF VILLAGE HOUSES (Pine Forest & Desert Foothills)
  const addVillageHouse = (cx: number, cz: number, w: number, d: number, wallMat: THREE.Material) => {
    const baseY = computeOpenWorldTerrainHeight(cx, cz);
    const h = 3.8;
    const hg = new THREE.Group();
    hg.position.set(cx, baseY, cz);
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = h / 2;
    body.castShadow = shadows;
    body.receiveShadow = shadows;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.2, 4), matRoofTile);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = h + 1.05;
    const winF = new THREE.Mesh(new THREE.BoxGeometry(w * 0.55, 1.1, d + 0.08), matGlass);
    winF.position.y = 2.05;
    hg.add(body, roof, winF);
    root.add(hg);
    addCollider(cx, cz, w, d, baseY + h + 2);
  };
  addVillageHouse(-162, 108, 9, 8, matWood);
  addVillageHouse(-118, 142, 10, 8, matWood);
  addVillageHouse(-156, 152, 8.5, 7.5, matWood);
  addVillageHouse(124, 146, 9, 8, matDesert);
  addVillageHouse(172, 118, 9.5, 8, matDesert);

  // 5. ENTERABLE FURNISHED COMMAND BUILDINGS WITH SWINGING DOORS
  const addEnterableBuilding = (
    id: string,
    label: string,
    cx: number,
    cz: number,
    w: number,
    d: number,
    h: number,
    wallMat: THREE.Material
  ) => {
    const baseY = computeOpenWorldTerrainHeight(cx, cz);
    const t = 0.55;
    const doorW = 2.6;
    const segW = Math.max(1.2, (w - doorW) / 2);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, 0.14, d - 0.3), matInteriorFloor);
    floor.position.set(cx, baseY + 0.08, cz);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.45, d + 0.35), matDarkTrim);
    roof.position.set(cx, baseY + h, cz);
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), wallMat);
    back.position.set(cx, baseY + h / 2, cz - d / 2);
    const left = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    left.position.set(cx - w / 2, baseY + h / 2, cz);
    const right = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    right.position.set(cx + w / 2, baseY + h / 2, cz);
    const frontL = new THREE.Mesh(new THREE.BoxGeometry(segW, h, t), wallMat);
    frontL.position.set(cx - w / 2 + segW / 2, baseY + h / 2, cz + d / 2);
    const frontR = new THREE.Mesh(new THREE.BoxGeometry(segW, h, t), wallMat);
    frontR.position.set(cx + w / 2 - segW / 2, baseY + h / 2, cz + d / 2);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW, 1.2, t), wallMat);
    lintel.position.set(cx, baseY + h - 0.6, cz + d / 2);

    const ceilingLamp = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.6), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
    ceilingLamp.position.set(cx, baseY + h - 0.3, cz);
    assetManager.mountGlbInto(root, 'command_desk', [cx, baseY + 0.14, cz - d * 0.24], 0, 1.0, shadows);
    assetManager.mountGlbInto(root, 'server_rack', [cx - w * 0.32, baseY + 0.14, cz - d * 0.26], 0, 0.95, shadows);
    assetManager.mountGlbInto(root, 'supply_crate', [cx + w * 0.3, baseY + 0.14, cz - d * 0.18], 0.4, 1.0, shadows);

    const doorPivot = new THREE.Group();
    doorPivot.position.set(cx - doorW / 2, baseY, cz + d / 2);
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.1, h - 1.25, 0.16), matSteel);
    doorLeaf.position.set((doorW - 0.1) / 2, (h - 1.25) / 2, 0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.24), matDarkTrim);
    handle.position.set(doorW - 0.38, 1.25, 0.08);
    doorPivot.add(doorLeaf, handle);

    root.add(floor, roof, back, left, right, frontL, frontR, lintel, ceilingLamp, doorPivot);
    addCollider(cx, cz - d / 2, w, t, baseY + h);
    addCollider(cx - w / 2, cz, t, d, baseY + h);
    addCollider(cx + w / 2, cz, t, d, baseY + h);
    addCollider(cx - w / 2 + segW / 2, cz + d / 2, segW, t, baseY + h);
    addCollider(cx + w / 2 - segW / 2, cz + d / 2, segW, t, baseY + h);

    doors.push({ id, label, pivot: doorPivot, position: new THREE.Vector3(cx, baseY + 1.2, cz + d / 2), isOpen: false, openAngle: Math.PI * 0.48, currentAngle: 0 });
  };

  addEnterableBuilding('door_city_hq', 'City Command HQ', -26, -24, 14, 12, 4.6, matConcrete);
  addEnterableBuilding('door_airbase_ops', 'Airbase Flight Ops', 128, -104, 16, 13, 4.8, matSteel);
  addEnterableBuilding('door_ind_warehouse', 'Industrial Foundry Bay', -138, -110, 16, 14, 5.2, matSteel);
  addEnterableBuilding('door_desert_fob', 'Desert FOB Operations', 136, 114, 14, 12, 4.4, matDesert);
  addEnterableBuilding('door_forest_cabin', 'Pine Village Command Cabin', -132, 110, 12, 10, 4.0, matWood);
  addEnterableBuilding('door_alpine_citadel', 'Alpine Radar Bunker', 0, -182, 14, 12, 4.6, matConcrete);

  // 6. MILITARY AIRBASE, INDUSTRIAL YARD, DESERT FOB & FORTIFIED CANYON BASE
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(18, 128), matAsphalt);
  runway.rotation.x = -Math.PI / 2;
  runway.position.set(164, 0.08, -132);
  root.add(runway);
  assetManager.mountGlbInto(root, 'hangar_arch', [132, 0, -142], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'helipad_beacon', [156, 0.05, -88], 0, 1.1, shadows);
  assetManager.mountGlbInto(root, 'watchtower', [112, 0, -162], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'watchtower', [188, 0, -96], Math.PI / 2, 1.0, shadows);
  assetManager.mountGlbInto(root, 'radar_dome', [124, 0, -168], 0, 1.0, shadows);

  for (const [cx, cz, ry] of [[-122, -132, 0], [-116, -132, 0], [-164, -128, Math.PI / 2], [-154, -92, 0.3], [-126, -88, 1.1]]) {
    assetManager.mountGlbInto(root, 'shipping_container', [cx, 0, cz], ry, 1.05, shadows);
    addCollider(cx, cz, 3.2, 6.2, 2.9);
  }
  assetManager.mountGlbInto(root, 'tactical_bunker', [-172, 0, -146], 0, 1.1, shadows);
  assetManager.mountGlbInto(root, 'tactical_bunker', [168, 0, 148], Math.PI, 1.15, shadows);
  assetManager.mountGlbInto(root, 'watchtower', [122, 0, 154], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'military_barricade', [124, 0, 118], 0.3, 1.1, shadows);
  assetManager.mountGlbInto(root, 'military_barricade', [148, 0, 100], -0.2, 1.1, shadows);
  assetManager.mountGlbInto(root, 'tactical_bunker', [212, computeOpenWorldTerrainHeight(212, 12), 12], -Math.PI / 2, 1.2, shadows);
  assetManager.mountGlbInto(root, 'radar_dome', [0, computeOpenWorldTerrainHeight(0, -202), -202], 0, 1.3, shadows);

  // 7. NATURAL PINE FORESTS & ALPINE BOULDERS (Seated directly onto terrain heightfield!)
  for (let i = 0; i < 42; i++) {
    const px = -205 + ((i * 43) % 130);
    const pz = 58 + ((i * 59) % 145);
    if (Math.hypot(px + 132, pz - 110) < 18 || Math.abs(px) < 15) continue;
    const py = computeOpenWorldTerrainHeight(px, pz);
    if (py < -0.1) continue;
    assetManager.mountGlbInto(root, 'pine_tree', [px, py, pz], i * 0.7, 0.95 + (i % 3) * 0.25, shadows);
    addCollider(px, pz, 1.1, 1.1, py + 6);
  }
  for (const [bx, bz, sc] of [[-26, -172, 1.9], [28, -176, 2.0], [202, 2, 2.2], [204, 22, 2.0], [-164, 146, 1.6], [-85, -52, 1.7], [78, 52, 1.8]]) {
    const by = computeOpenWorldTerrainHeight(bx, bz);
    assetManager.mountGlbInto(root, 'alpine_boulder', [bx, by, bz], bx * 0.1, sc, shadows);
  }

  // 8. WATERFRONT HARBOR LAKE & WOODEN PIER
  const waterBounds = { minX: -54, maxX: 54, minZ: 108, maxZ: 204, surfaceY: -0.22 };
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(108, 96), matWater);
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(0, waterBounds.surfaceY, 156);
  const pier = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 22), matWood);
  pier.position.set(0, 0.25, 118);
  root.add(lake, pier);
  assetManager.mountGlbInto(root, 'watchtower', [-48, 0, 114], Math.PI / 4, 0.95, shadows);
  assetManager.mountGlbInto(root, 'shipping_container', [44, 0, 112], 0, 1.0, shadows);

  // 9. ALL 10 DRIVABLE VEHICLES WITH REALISTIC COCKPITS
  const vehicleSpecs: Array<{
    id: string; type: VehicleType; name: string; pos: [number, number, number]; yaw: number;
    maxSpeed: number; accel: number; turnRate: number; hp: number; isAir?: boolean; isWater?: boolean; isAmphib?: boolean; seatH: number;
  }> = [
    { id: 'veh_jeep', type: 'military_jeep', name: 'Military Tactical Jeep', pos: [14, 0, -10], yaw: 0, maxSpeed: 24, accel: 16, turnRate: 2.3, hp: 320, seatH: 1.55 },
    { id: 'veh_suv', type: 'armored_suv', name: 'Armored Combat SUV', pos: [-16, 0, 18], yaw: Math.PI / 2, maxSpeed: 23, accel: 15, turnRate: 2.1, hp: 460, seatH: 1.68 },
    { id: 'veh_sports', type: 'sports_car', name: 'Street Interceptor GT', pos: [10, 0, 42], yaw: Math.PI, maxSpeed: 34, accel: 24, turnRate: 2.6, hp: 230, seatH: 1.18 },
    { id: 'veh_moto', type: 'combat_moto', name: 'Recon Combat Motorcycle', pos: [-84, 0, 88], yaw: 0.6, maxSpeed: 30, accel: 25, turnRate: 3.1, hp: 170, seatH: 1.25 },
    { id: 'veh_truck', type: 'cargo_truck', name: 'Heavy Logistics Truck', pos: [-112, 0, -96], yaw: -0.4, maxSpeed: 18, accel: 11, turnRate: 1.5, hp: 620, seatH: 2.15 },
    { id: 'veh_boat', type: 'patrol_boat', name: 'Naval Patrol Speedboat', pos: [0, 0, 134], yaw: Math.PI, maxSpeed: 24, accel: 16, turnRate: 2.2, hp: 360, isWater: true, seatH: 1.48 },
    { id: 'veh_heli', type: 'recon_heli', name: 'Recon Tactical Helicopter', pos: [156, 0, -88], yaw: -Math.PI / 4, maxSpeed: 32, accel: 20, turnRate: 2.2, hp: 480, isAir: true, seatH: 1.95 },
    { id: 'veh_apc', type: 'armored_apc', name: '8×8 Armored Infantry APC', pos: [118, 0, -82], yaw: 0.3, maxSpeed: 21, accel: 13, turnRate: 1.7, hp: 780, seatH: 2.1 },
    { id: 'veh_buggy', type: 'dune_buggy', name: 'Desert Recon Dune Buggy', pos: [128, 0, 96], yaw: -0.5, maxSpeed: 31, accel: 23, turnRate: 2.8, hp: 250, seatH: 1.38 },
    { id: 'veh_hover', type: 'coastal_hovercraft', name: 'Amphibious Hovercraft', pos: [26, 0, 126], yaw: 2.6, maxSpeed: 26, accel: 18, turnRate: 2.4, hp: 390, isWater: true, isAmphib: true, seatH: 1.52 },
  ];

  for (const sp of vehicleSpecs) {
    const built = buildVehicleMesh(sp.type, vehicleSkinHex, vehicleAccentHex);
    const vy = sp.isWater ? waterBounds.surfaceY : Math.max(0, computeOpenWorldTerrainHeight(sp.pos[0], sp.pos[2]));
    built.group.position.set(sp.pos[0], vy, sp.pos[2]);
    built.group.rotation.y = sp.yaw;
    root.add(built.group);
    vehicles.push({
      id: sp.id, type: sp.type, name: sp.name, group: built.group, wheels: built.wheels, rotors: built.rotors,
      steeringWheel: built.steeringWheel, damageSmoke: built.damageSmoke,
      position: new THREE.Vector3(sp.pos[0], vy, sp.pos[2]),
      yaw: sp.yaw, speed: 0, maxSpeed: sp.maxSpeed, accel: sp.accel, turnRate: sp.turnRate,
      hp: sp.hp, maxHp: sp.hp, isAircraft: Boolean(sp.isAir), isWatercraft: Boolean(sp.isWater),
      isAmphibious: Boolean(sp.isAmphib), seatHeight: sp.seatH, cockpitOffsetZ: -0.35,
    });
  }

  // 10. GROUNDED MILITARY AMMO & MEDKIT SUPPLY CRATES (NO floating diamond beacons or floating overhead coins!)
  const cachePoints: Array<[number, number, WorldSupplyCache['kind']]> = [
    [-26, -24, 'ammo'], [128, -104, 'medkit'], [-138, -110, 'ammo'], [136, 114, 'medkit'],
    [-132, 110, 'ammo'], [0, 116, 'medkit'], [212, 12, 'ammo'], [0, -182, 'medkit'],
  ];
  cachePoints.forEach(([cx, cz, kind], i) => {
    const g = new THREE.Group();
    const cy = Math.max(0, computeOpenWorldTerrainHeight(cx, cz));
    assetManager.mountGlbInto(g, 'supply_crate', [0, 0, 0], i * 0.5, 0.85, shadows);
    g.position.set(cx, cy, cz);
    root.add(g);
    caches.push({ id: `cache_${i}`, mesh: g, position: new THREE.Vector3(cx, cy + 0.5, cz), kind, collected: false });
  });

  // Balanced exploration milestone rewards (modest coins + rare 1-2 diamonds)
  const hiddenLocations: HiddenLocation[] = [
    { id: 'hidden_canyon_bunker', name: 'Fortified Canyon Base Intel', position: new THREE.Vector3(212, 0, 12), radius: 18, rewardCoins: 35, rewardDiamonds: 1, discovered: false },
    { id: 'hidden_alpine_radome', name: 'Alpine Summit Radar Station', position: new THREE.Vector3(0, 0, -202), radius: 22, rewardCoins: 45, rewardDiamonds: 2, discovered: false },
    { id: 'hidden_harbor_island', name: 'Waterfront Supply Cache', position: new THREE.Vector3(-42, 0, 186), radius: 20, rewardCoins: 35, rewardDiamonds: 1, discovered: false },
  ];

  // 11. REALISTIC RIGGED HUMAN MISSION COMMANDER NPC (ZERO floating diamond icon above head!)
  const missionNpcPos = new THREE.Vector3(-8, 0, -12);
  const missionNpcMesh = new THREE.Group();
  missionNpcMesh.position.copy(missionNpcPos);
  root.add(missionNpcMesh);
  assetManager.loadCharacterRig('soldier_male', shadows).then((rig) => {
    if (!rig) return;
    rig.group.rotation.y = Math.PI;
    assetManager.applyCharacterPbrTexture(rig.group, 'captain_farooq', {
      skinTone: '#b8835a',
      primaryColor: '#3e4a34',
      facialHair: 'full_beard',
      headgear: 'beret',
      hairColor: '#161311',
    });
    missionNpcMesh.add(rig.group);
  }).catch(() => {});

  // 12. WEATHER RAIN PARTICLE SYSTEM
  const rainCount = 900;
  const rainGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rPos[i * 3 + 0] = (Math.random() - 0.5) * 90;
    rPos[i * 3 + 1] = Math.random() * 26;
    rPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  const rainPoints = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.14, transparent: true, opacity: 0.62 }));
  rainPoints.visible = false;
  root.add(rainPoints);

  const getZoneAt = (x: number, z: number): string => {
    for (const zn of OPEN_WORLD_ZONES) {
      if (Math.hypot(x - zn.centerX, z - zn.centerZ) <= zn.radius) return zn.name;
    }
    return 'FRONTIER HIGHWAYS';
  };

  const isInWater = (x: number, z: number): boolean => {
    if (x >= waterBounds.minX && x <= waterBounds.maxX && z >= waterBounds.minZ && z <= waterBounds.maxZ && Math.abs(x) > 8) {
      return true;
    }
    const riverCenterZ = 82 + Math.sin(x * 0.022) * 12;
    return Math.abs(z - riverCenterZ) < 9.5 && Math.abs(x) > 9.5 && x > -115 && x < 115;
  };

  return {
    root, colliders, doors, vehicles, caches, hiddenLocations, zones: OPEN_WORLD_ZONES,
    missionNpcPos, missionNpcMesh, waterBounds, rainPoints,
    worldRadius: 260,
    getTerrainHeight: computeOpenWorldTerrainHeight,
    getZoneAt, isInWater,
  };
}
