// Mobeen Strike AR v8.0.0 — Realistic 520m × 520m Explorable Military Open World
// Created by Sardar Mobeen — Mobeen Digital Solutions
// Real displaced heightfield mountains, valleys & hills (getTerrainHeight), winding river & steel bridge,
// multi-storey architectural buildings with recessed windows, residential houses, military bases, watchtowers,
// warehouses, dense pine forests, natural sky dome & cloud deck, 10 cockpit vehicles — ZERO floating beacons or cone pyramids!

import * as THREE from 'three';
import { CHARACTERS } from '../data/catalog';
import type { VehicleType } from '../types/game';
import { assetManager } from './AssetManager';
import { buildRealisticOperator3D } from './RealisticOperatorBuilder';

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
  mapId?: string;
  mapLabel?: string;
  skyHex?: number;
  fogHex?: number;
  sunHex?: number;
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
    const heliMat = new THREE.MeshStandardMaterial({ color: 0x4b5848, roughness: 0.56, metalness: 0.34 });
    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.96, 3.8, 12), heliMat);
    fuselage.rotation.x = Math.PI / 2;
    fuselage.scale.set(1.0, 1.0, 0.82);
    fuselage.position.set(0, 1.48, 0.15);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.84, 14, 10), glassMat);
    nose.scale.set(0.95, 0.78, 1.42);
    nose.position.set(0, 1.42, -1.85);
    const tailBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 4.1, 8), heliMat);
    tailBoom.rotation.x = Math.PI / 2;
    tailBoom.position.set(0, 1.66, 3.65);
    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.25, 0.68), accentMat);
    tailFin.position.set(0, 2.18, 5.45);
    const stubWing = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.14, 0.62), heliMat);
    stubWing.position.set(0, 1.38, -0.15);
    for (const sx of [-0.98, 0.98]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.8, 8), darkSteel);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(sx, 0.12, -0.1);
      const strutF = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.92, 6), darkSteel);
      strutF.position.set(sx * 0.85, 0.56, -0.95);
      const strutR = strutF.clone();
      strutR.position.z = 0.75;
      g.add(skid, strutF, strutR);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.56, 10), darkSteel);
    mast.position.set(0, 2.38, 0);
    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 2.7, 0);
    mainRotor.add(
      new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.045, 0.22), darkSteel),
      new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 7.2), darkSteel)
    );
    const tailRotor = new THREE.Group();
    tailRotor.position.set(0.22, 2.18, 5.45);
    tailRotor.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.28, 0.14), darkSteel));
    rotors.push(mainRotor, tailRotor);
    g.add(fuselage, nose, stubWing, tailBoom, tailFin, mast, mainRotor, tailRotor);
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

  // 11. AMBIENT NON-HOSTILE COMMANDER NPC (Articulated Human Operator in relaxed idle — NEVER T-posed or hostile!)
  const missionNpcPos = new THREE.Vector3(-8, 0, -12);
  const missionNpcMesh = new THREE.Group();
  missionNpcMesh.position.copy(missionNpcPos);
  root.add(missionNpcMesh);
  const cmdDef = CHARACTERS.find((c) => c.id === 'captain_farooq') || CHARACTERS[0];
  const cmdRig = buildRealisticOperator3D(cmdDef, { shadows });
  cmdRig.updateAnimation('idle', 0, 0.016);
  missionNpcMesh.add(cmdRig.root);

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
    root, mapId: 'open_world', mapLabel: 'OPEN WORLD FRONTIER',
    skyHex: 0x7cb4e2, fogHex: 0x89badc, sunHex: 0xfff5e0,
    colliders, doors, vehicles, caches, hiddenLocations, zones: OPEN_WORLD_ZONES,
    missionNpcPos, missionNpcMesh, waterBounds, rainPoints,
    worldRadius: 260,
    getTerrainHeight: computeOpenWorldTerrainHeight,
    getZoneAt, isInWater,
  };
}

// ============================================================================
// v8.0.1 — 4 GENUINELY DISTINCT REALISTIC 3D SOLO OPEN WORLD ENVIRONMENTS
// Map A: Mountain Valley | Map B: River & Forest | Map C: Urban / Industrial | Map D: Desert Military Outpost
// Zero flat plain boxes, zero floating structures, detailed 3D architecture, real terrain heightfields & collision!
// ============================================================================
export function computeSpecializedWorldHeight(mapId: string, x: number, z: number): number {
  if (mapId === 'ow_mountain_valley') {
    // Winding mountain pass corridor around x = sin(z * 0.015) * 18 stays smooth & drivable
    const passX = Math.sin(z * 0.015) * 18;
    const distFromPass = Math.abs(x - passX);
    if (Math.hypot(x, z) < 28 || distFromPass < 10) return 0;
    const flatPad = Math.hypot(x - 32, z + 42) < 18 || Math.hypot(x + 34, z + 55) < 18 || Math.hypot(x, z + 110) < 22;
    if (flatPad) return 0;
    const slopeT = Math.min(1, Math.max(0, (distFromPass - 10) / 115));
    const ridgeNoise = 0.72 + 0.28 * Math.sin(x * 0.045) * Math.cos(z * 0.04) + 0.18 * Math.sin((x + z) * 0.09);
    const northPeak = z < -120 ? Math.pow(Math.min(1, (-120 - z) / 90), 1.35) * 46 : 0;
    return Math.max(0, Math.pow(slopeT, 1.35) * 42 * ridgeNoise + northPeak);
  }
  if (mapId === 'ow_river_forest') {
    // Wide meandering river channel curving smoothly directly ahead of spawn across Z = -36 + sin(x * 0.025) * 16
    const riverZ = -36 + Math.sin(x * 0.025) * 16;
    const dRiver = Math.abs(z - riverZ);
    if (dRiver < 13 && Math.abs(x) > 8.5) {
      const t = 1 - dRiver / 13;
      return -1.65 * t * t;
    }
    if (Math.hypot(x, z) < 26 || Math.abs(x) < 8.5 || Math.hypot(x + 36, z + 8) < 18 || Math.hypot(x - 38, z - 28) < 18) return 0;
    const hill = Math.sin(x * 0.026) * Math.cos(z * 0.024) * 4.2 + Math.sin((x - z) * 0.05) * 1.6;
    const rim = Math.max(0, Math.max(Math.abs(x), Math.abs(z)) - 155) * 0.28;
    return Math.max(0, hill + rim);
  }
  if (mapId === 'ow_urban_industrial') {
    // Crisp flat urban asphalt street & industrial yard interior, surrounded by low industrial hills
    const edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge < 150) return 0;
    const t = Math.min(1, (edge - 150) / 65);
    return Math.pow(t, 1.4) * 18 * (0.8 + 0.2 * Math.sin(x * 0.06 + z * 0.05));
  }
  if (mapId === 'ow_desert_outpost') {
    // Flat fortified military FOB center & desert road, surrounded by rolling sand dunes & flat-topped mesas
    if (Math.hypot(x, z) < 48 || Math.abs(x) < 10 || Math.abs(z) < 10) return 0;
    const dune = Math.sin(x * 0.032 + 0.5) * Math.cos(z * 0.028) * 5.2 + Math.sin(x * 0.07) * 1.4;
    // Stepped sandstone mesas on the horizon
    const mesaDist = Math.min(
      Math.hypot(x - 115, z + 95),
      Math.hypot(x + 120, z + 85),
      Math.hypot(x + 105, z - 110),
      Math.hypot(x - 118, z - 102)
    );
    const mesa = mesaDist < 36 ? 22 * Math.min(1, (36 - mesaDist) / 14) : 0;
    const rim = Math.max(0, Math.max(Math.abs(x), Math.abs(z)) - 165) * 0.24;
    return Math.max(0, dune + mesa + rim);
  }
  if (mapId === 'ow_pakistan_metro') {
    // Wide flat Islamabad/Lahore/Karachi/Peshawar boulevard grid + lush Margalla Hills rising on northern horizon (z < -95)
    if (z < -95) {
      const hill = (-95 - z) * 0.34 + Math.sin(x * 0.045) * 6.5 + Math.cos(x * 0.08 + z * 0.03) * 3.8;
      return Math.max(0, hill);
    }
    const outerRim = Math.max(0, Math.max(Math.abs(x), Math.abs(z)) - 165) * 0.22;
    return Math.max(0, outerRim);
  }
  if (mapId === 'ow_istanbul_coast') {
    // Terraced Turkish coastal hills on west (x < -12) dropping down to beach road (x=-12..18) and turquoise sea (x > 18)
    if (x > 22) {
      return -1.45;
    }
    if (x > 12) {
      const t = (x - 12) / 10;
      return (1 - t) * 0.25 - t * 1.45;
    }
    if (x < -16) {
      const climb = (-16 - x) * 0.26 + Math.sin(z * 0.055) * 3.2;
      return Math.max(0.2, climb);
    }
    return 0.25 + Math.sin(z * 0.04) * 0.15;
  }
  return computeOpenWorldTerrainHeight(x, z);
}

/** Shared helper: Realistic pitched-roof timber/stone architectural building with porch, framed windows & door */
function addPitchedOutpostBuilding(
  root: THREE.Group,
  colliders: WorldBoxCollider[],
  cx: number,
  cz: number,
  w: number,
  d: number,
  wallH: number,
  baseY: number,
  wallMat: THREE.Material,
  roofMat: THREE.Material,
  trimMat: THREE.Material,
  glassMat: THREE.Material,
  shadows: boolean
): void {
  const b = new THREE.Group();
  b.position.set(cx, baseY, cz);

  // Stone plinth foundation so building NEVER floats on slopes
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 1.1, d + 0.7), trimMat);
  plinth.position.y = 0.15;
  b.add(plinth);

  const walls = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat);
  walls.position.y = 0.7 + wallH / 2;
  walls.castShadow = shadows;
  walls.receiveShadow = shadows;
  b.add(walls);

  // Corner timber/concrete structural pilasters
  for (const sx of [-w / 2, w / 2]) {
    for (const sz of [-d / 2, d / 2]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, wallH + 0.15, 0.42), trimMat);
      col.position.set(sx, 0.7 + wallH / 2, sz);
      b.add(col);
    }
  }

  // Pitched Gable Roof (2 angled sloped roof planes + ridge beam — NOT a flat cube!)
  const slopeW = w * 0.58 + 0.6;
  const roofH = wallH * 0.48;
  const pitchAngle = Math.atan2(roofH, w * 0.5);
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(slopeW, 0.24, d + 1.2), roofMat);
  roofL.position.set(-w * 0.26, 0.7 + wallH + roofH * 0.48, 0);
  roofL.rotation.z = pitchAngle;
  roofL.castShadow = shadows;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(slopeW, 0.24, d + 1.2), roofMat);
  roofR.position.set(w * 0.26, 0.7 + wallH + roofH * 0.48, 0);
  roofR.rotation.z = -pitchAngle;
  roofR.castShadow = shadows;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, d + 1.3), trimMat);
  ridge.position.set(0, 0.7 + wallH + roofH, 0);
  b.add(roofL, roofR, ridge);

  // Recessed framed windows on front & back + front entry door & porch canopy
  for (const wz of [-d / 2 - 0.06, d / 2 + 0.06]) {
    for (const wx of [-w * 0.28, w * 0.28]) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 0.18), trimMat);
      frame.position.set(wx, 0.7 + wallH * 0.56, wz);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.08, 0.22), glassMat);
      pane.position.set(wx, 0.7 + wallH * 0.56, wz);
      b.add(frame, pane);
    }
  }
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.45, 0.22), trimMat);
  door.position.set(0, 0.7 + 1.22, d / 2 + 0.06);
  const porchAwning = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 1.8), roofMat);
  porchAwning.position.set(0, 0.7 + 2.75, d / 2 + 0.9);
  for (const px of [-1.45, 1.45]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.75, 8), trimMat);
    post.position.set(px, 0.7 + 1.38, d / 2 + 1.65);
    b.add(post);
  }
  b.add(door, porchAwning);

  root.add(b);
  colliders.push({ minX: cx - w / 2 - 0.2, maxX: cx + w / 2 + 0.2, minZ: cz - d / 2 - 0.2, maxZ: cz + d / 2 + 0.2, maxY: baseY + wallH + roofH + 1.2 });
}

/** Shared helper: Realistic multi-tier conifer/pine or broadleaf oak tree seated cleanly on terrain */
function addRealisticTree(root: THREE.Group, x: number, y: number, z: number, scale: number, kind: 'pine' | 'oak', shadows: boolean): void {
  const g = new THREE.Group();
  g.position.set(x, y - 0.15, z);
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x4b3828, roughness: 0.92 });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.34 * scale, 3.4 * scale, 8), barkMat);
  trunk.position.y = 1.7 * scale;
  trunk.castShadow = shadows;
  g.add(trunk);
  if (kind === 'pine') {
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x264428, roughness: 0.86 });
    const tiers = [
      { y: 3.1, r: 2.0, h: 2.9 },
      { y: 4.9, r: 1.55, h: 2.5 },
      { y: 6.4, r: 1.05, h: 2.1 },
    ];
    for (const tr of tiers) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(tr.r * scale, tr.h * scale, 9), foliageMat);
      cone.position.y = tr.y * scale;
      cone.castShadow = shadows;
      g.add(cone);
    }
  } else {
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x385e2e, roughness: 0.85 });
    const crownOffsets: Array<[number, number, number, number]> = [
      [0, 4.4, 0, 1.9],
      [-1.0, 3.8, 0.7, 1.35],
      [1.1, 3.9, -0.5, 1.4],
      [0.2, 5.2, 0.3, 1.3],
    ];
    for (const [ox, oy, oz, r] of crownOffsets) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r * scale, 1), oakMat);
      puff.position.set(ox * scale, oy * scale, oz * scale);
      puff.castShadow = shadows;
      g.add(puff);
    }
  }
  root.add(g);
}

/**
 * Dispatcher for all 5 Open World maps:
 * - 'ow_mountain_valley' (Map A — Mountain Valley)
 * - 'ow_river_forest' (Map B — River & Forest)
 * - 'ow_urban_industrial' (Map C — Urban / Industrial Zone)
 * - 'ow_desert_outpost' (Map D — Desert Military Outpost)
 * - 'open_world' (Classic 520m Frontier)
 */
export function buildOpenWorldEnvironment(
  mapId: string,
  vehicleSkinHex = '#3b4834',
  vehicleAccentHex = '#1e251a',
  shadows = true
): BuiltOpenWorld {
  if (mapId === 'open_world') {
    return buildOpenWorldFrontier(vehicleSkinHex, vehicleAccentHex, shadows);
  }

  const root = new THREE.Group();
  const colliders: WorldBoxCollider[] = [];
  const doors: WorldDoor[] = [];
  const vehicles: DrivableVehicle[] = [];
  const caches: WorldSupplyCache[] = [];

  const getH = (x: number, z: number) => computeSpecializedWorldHeight(mapId, x, z);
  const addCol = (cx: number, cz: number, sx: number, sz: number, h: number) => {
    colliders.push({ minX: cx - sx / 2, maxX: cx + sx / 2, minZ: cz - sz / 2, maxZ: cz + sz / 2, maxY: h });
  };

  const matConcrete = assetManager.getPbrMaterial('concrete_military', { repeat: 3, tint: '#9ba3ad' });
  const matSteel = assetManager.getPbrMaterial('industrial_steel', { repeat: 4, tint: '#63707f' });
  const matWood = assetManager.getPbrMaterial('deodar_cedar_bark', { repeat: 3, tint: '#8b6546' });
  const matStoneMasonry = assetManager.getPbrMaterial('pakistan_stone_masonry', { repeat: 3 });
  const matSlateRoof = assetManager.getPbrMaterial('slate_mountain_roof', { repeat: 3 });
  const matAsphalt = assetManager.getPbrMaterial('karakoram_highway', { repeat: 18 });
  const matWater = assetManager.getPbrMaterial('naran_glacial_river', { repeat: 12, transparent: true, opacity: 0.88, roughness: 0.12, metalness: 0.38 });
  const matGranite = assetManager.getPbrMaterial('karakoram_granite_rock', { repeat: 4 });
  const matAlpineGrass = assetManager.getPbrMaterial('kaghan_alpine_grass', { repeat: 24 });
  const matSwatTerrace = assetManager.getPbrMaterial('swat_valley_terrace', { repeat: 22 });
  const matDarkTrim = new THREE.MeshStandardMaterial({ color: 0x262d36, roughness: 0.48, metalness: 0.56 });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x2a4e6c, metalness: 0.85, roughness: 0.14, transparent: true, opacity: 0.8 });
  const matSandConcrete = new THREE.MeshStandardMaterial({ color: 0xc2ab82, roughness: 0.88, metalness: 0.04 });

  // Helper: Organic Craggy Granite Cliff Waterfall with Terraced Cascade & Foaming Plunge Pool (no giant flat box!)
  const addWaterfall = (wx: number, wz: number, cliffH: number, width: number, rotY = 0) => {
    const wf = new THREE.Group();
    const gy = getH(wx, wz);
    wf.position.set(wx, gy, wz);
    wf.rotation.y = rotY;

    // Layered craggy mountain rock buttresses flanking the left, right, and recessed back of the cascade
    const cragSpecs: Array<[number, number, number, number, number, number, number]> = [
      [-width * 0.72, cliffH * 0.28, -3.2, width * 0.56, cliffH * 0.42, 4.4, 0.3],
      [-width * 0.64, cliffH * 0.68, -4.4, width * 0.48, cliffH * 0.36, 3.8, -0.4],
      [width * 0.72, cliffH * 0.3, -3.1, width * 0.54, cliffH * 0.44, 4.3, -0.25],
      [width * 0.62, cliffH * 0.72, -4.3, width * 0.46, cliffH * 0.34, 3.6, 0.45],
      [0, cliffH * 0.52, -5.6, width * 0.82, cliffH * 0.58, 4.5, 0.12],
      [0, cliffH * 0.94, -5.0, width * 0.74, cliffH * 0.24, 3.9, -0.2],
      [-width * 0.98, cliffH * 0.16, -1.6, width * 0.42, cliffH * 0.24, 3.2, 0.6],
      [width * 0.98, cliffH * 0.18, -1.5, width * 0.4, cliffH * 0.26, 3.1, -0.55],
    ];
    for (const [cx, cy, cz, sx, sy, sz, rz] of cragSpecs) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), matGranite);
      rock.scale.set(sx, sy, sz);
      rock.position.set(cx, cy, cz);
      rock.rotation.set(0.18 * rz, rz * 1.4, rz * 0.35);
      rock.castShadow = shadows;
      rock.receiveShadow = shadows;
      wf.add(rock);
    }

    // Terraced waterfall streams pouring down 3 natural rock steps
    const cascadeMat = new THREE.MeshStandardMaterial({
      color: 0xdff6ff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.24,
      roughness: 0.16,
      metalness: 0.12,
      transparent: true,
      opacity: 0.84,
    });
    const upperStream = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.58, cliffH * 0.46), cascadeMat);
    upperStream.position.set(0, cliffH * 0.76, -1.55);
    upperStream.rotation.x = -0.14;
    const midStream = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.72, cliffH * 0.44), cascadeMat);
    midStream.position.set(0, cliffH * 0.42, -0.55);
    midStream.rotation.x = -0.18;
    const lowerStream = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.84, cliffH * 0.32), cascadeMat);
    lowerStream.position.set(0, cliffH * 0.15, 0.45);
    lowerStream.rotation.x = -0.22;
    wf.add(upperStream, midStream, lowerStream);

    // Foaming plunge pool + natural shoreline boulders
    const foamMat = new THREE.MeshStandardMaterial({ color: 0xeefbff, roughness: 0.65, transparent: true, opacity: 0.82 });
    const foam = new THREE.Mesh(new THREE.CylinderGeometry(width * 0.78, width * 1.05, 0.32, 18), foamMat);
    foam.position.set(0, 0.12, 1.9);
    wf.add(foam);
    for (let bi = 0; bi < 7; bi++) {
      const ang = -1.15 + (bi / 6) * 2.3;
      const b = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 + (bi % 3) * 0.38, 0), matGranite);
      b.scale.set(1.25, 0.72, 1.05);
      b.position.set(Math.sin(ang) * width * 0.96, 0.35, 1.6 + Math.cos(ang) * 2.4);
      b.rotation.set(bi * 0.5, bi * 0.9, 0.2);
      wf.add(b);
    }
    root.add(wf);
  };

  // Helper: Authentic Northern Pakistan Stone-and-Timber Village House with Balcony & Pitched Slate Roof
  const addPakistanVillageHouse = (cx: number, cz: number, w: number, d: number, h: number, rotY = 0) => {
    const gy = getH(cx, cz);
    const house = new THREE.Group();
    house.position.set(cx, gy, cz);
    house.rotation.y = rotY;
    const groundWall = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.55, d), matStoneMasonry);
    groundWall.position.y = h * 0.275;
    groundWall.castShadow = shadows;
    groundWall.receiveShadow = shadows;
    const upperWall = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, h * 0.48, d + 0.35), matWood);
    upperWall.position.y = h * 0.76;
    upperWall.castShadow = shadows;
    const balcony = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.22, 1.35), matWood);
    balcony.position.set(0, h * 0.52, d * 0.5 + 0.65);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.85, 0.75, 0.12), matDarkTrim);
    rail.position.set(0, h * 0.52 + 0.42, d * 0.5 + 1.25);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.58, 2.3, 4), matSlateRoof);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = h + 1.1;
    roof.castShadow = shadows;
    for (const wx of [-w * 0.28, w * 0.28]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.16), matGlass);
      win.position.set(wx, h * 0.76, (d + 0.35) * 0.5 + 0.05);
      house.add(win);
    }
    house.add(groundWall, upperWall, balcony, rail, roof);
    root.add(house);
    addCol(cx, cz, w + 0.6, d + 0.6, h + 2.2);
  };

  // Helper: Steel Suspension Bridge with Twin Towers & Cables
  const addSuspensionBridge = (bx: number, bz: number, length: number, width: number, rotY = 0) => {
    const br = new THREE.Group();
    br.position.set(bx, 0.25, bz);
    br.rotation.y = rotY;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(width, 0.45, length), matWood);
    deck.receiveShadow = shadows;
    br.add(deck);
    for (const tz of [-length * 0.42, length * 0.42]) {
      for (const tx of [-width * 0.5, width * 0.5]) {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 6.2, 0.42), matSteel);
        tower.position.set(tx, 3.0, tz);
        br.add(tower);
      }
      const cross = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 0.38, 0.38), matSteel);
      cross.position.set(0, 5.8, tz);
      br.add(cross);
    }
    for (const tx of [-width * 0.5, width * 0.5]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.1, length), matDarkTrim);
      rail.position.set(tx, 0.78, 0);
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, length * 0.9, 6), matSteel);
      cable.rotation.x = Math.PI / 2;
      cable.position.set(tx, 4.4, 0);
      br.add(rail, cable);
    }
    root.add(br);
  };

  // 1. MAP-SPECIFIC DISPLACED HEIGHTFIELD TERRAIN WITH RICH NATURAL VERTEX COLORS + PAKISTAN PBR OVERLAY
  const terrainGeo = new THREE.PlaneGeometry(460, 460, 116, 116);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  const colArr = new Float32Array(posAttr.count * 3);
  const tmpC = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    const vy = getH(vx, vz);
    posAttr.setY(i, vy);

    if (mapId === 'ow_mountain_valley') {
      if (vy > 22) tmpC.setHex(0x88929b).lerp(new THREE.Color(0xf0f6fc), Math.min(1, (vy - 22) / 13));
      else if (vy > 7.5) tmpC.setHex(0x527042).lerp(new THREE.Color(0x7c8288), Math.min(1, (vy - 7.5) / 11));
      else tmpC.setHex(0x5b7c47);
    } else if (mapId === 'ow_river_forest') {
      if (vy < -0.2) tmpC.setHex(0x8c7b5c);
      else if (vy > 5.5) tmpC.setHex(0x3f6235);
      else tmpC.setHex(0x568043);
    } else if (mapId === 'ow_urban_industrial') {
      if (vy > 2.5) tmpC.setHex(0x5c7c48);
      else tmpC.setHex(0x6e8458);
    } else if (mapId === 'ow_pakistan_metro') {
      if (vy > 14) tmpC.setHex(0x4b6e3f).lerp(new THREE.Color(0x6c7a62), Math.min(1, (vy - 14) / 22));
      else if (vy > 2.5) tmpC.setHex(0x5b7c47);
      else tmpC.setHex(0x9e9583);
    } else if (mapId === 'ow_istanbul_coast') {
      if (vy < -0.2) tmpC.setHex(0xc2b28a);
      else if (vy < 0.8) tmpC.setHex(0xd6c6a2);
      else if (vy > 8) tmpC.setHex(0x6d7d52);
      else tmpC.setHex(0x9a8f74);
    } else {
      // Gilgit-Baltistan & Karakoram
      if (vy > 18) tmpC.setHex(0x8a867e).lerp(new THREE.Color(0xedf3f8), Math.min(1, (vy - 18) / 10));
      else if (vy > 5) tmpC.setHex(0x9a876f);
      else tmpC.setHex(0xb49f7c);
    }
    colArr[i * 3] = tmpC.r;
    colArr[i * 3 + 1] = tmpC.g;
    colArr[i * 3 + 2] = tmpC.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  terrainGeo.computeVertexNormals();
  const baseTerrainMat =
    mapId === 'ow_mountain_valley'
      ? matAlpineGrass.clone()
      : mapId === 'ow_urban_industrial'
      ? matSwatTerrace.clone()
      : mapId === 'ow_desert_outpost'
      ? matGranite.clone()
      : matAlpineGrass.clone();
  baseTerrainMat.vertexColors = true;
  baseTerrainMat.color.setHex(0xffffff);
  const terrainMesh = new THREE.Mesh(terrainGeo, baseTerrainMat);
  terrainMesh.receiveShadow = shadows;
  root.add(terrainMesh);

  let mapLabel = 'KAGHAN VALLEY';
  let skyHex = 0x8cc2eb;
  let fogHex = 0xa7cde8;
  let sunHex = 0xfff8ea;
  let waterBounds = { minX: -999, maxX: -998, minZ: -999, maxZ: -998, surfaceY: -5 };
  let zones: WorldZone[] = [];

  if (mapId === 'ow_mountain_valley') {
    mapLabel = 'KAGHAN VALLEY — NORTHERN PAKISTAN';
    skyHex = 0x86bce6;
    fogHex = 0xa8cde8;
    sunHex = 0xfff6e2;
    waterBounds = { minX: -140, maxX: 140, minZ: -78, maxZ: -54, surfaceY: -0.22 };
    zones = [
      { name: 'KAGHAN VALLEY PASS', centerX: 0, centerZ: 0, radius: 46, color: '#93c5fd' },
      { name: 'KUNHAR WATERFALL & BRIDGE', centerX: 0, centerZ: -64, radius: 38, color: '#38bdf8' },
      { name: 'KAGHAN HIGHLAND VILLAGE', centerX: 32, centerZ: -42, radius: 34, color: '#4ade80' },
      { name: 'NORTH RIDGE WATCHPOST', centerX: 0, centerZ: -110, radius: 40, color: '#facc15' },
    ];
    for (let z = -150; z <= 120; z += 18) {
      const rx = Math.sin(z * 0.015) * 18;
      const roadSeg = new THREE.Mesh(new THREE.PlaneGeometry(11, 20), matAsphalt);
      roadSeg.rotation.x = -Math.PI / 2;
      roadSeg.position.set(rx, 0.06, z);
      roadSeg.receiveShadow = shadows;
      root.add(roadSeg);
    }
    const stream = new THREE.Mesh(new THREE.PlaneGeometry(240, 22), matWater);
    stream.rotation.x = -Math.PI / 2;
    stream.position.set(0, -0.18, -66);
    root.add(stream);
    addSuspensionBridge(-10, -66, 26, 9.5, 0.14);
    addWaterfall(-46, -74, 22, 9.5, 0.35);

    addPakistanVillageHouse(32, -42, 12, 9, 5.2, -0.2);
    addPakistanVillageHouse(-34, -44, 11, 8.5, 4.8, 0.25);
    addPakistanVillageHouse(26, 26, 10, 8, 4.6, -0.4);
    addPitchedOutpostBuilding(root, colliders, -4, -108, 16, 11, 5.0, 0, matStoneMasonry, matSlateRoof, matDarkTrim, matGlass, shadows);
    for (const [wx, wz] of [[18, -32], [-18, -96], [16, -98]]) {
      assetManager.mountGlbInto(root, 'watchtower', [wx, getH(wx, wz), wz], 0, 1.05, shadows);
      addCol(wx, wz, 3.4, 3.4, 9.5);
    }
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2 + (i % 3) * 0.14;
      const rad = 28 + (i % 7) * 18;
      const tx = Math.cos(angle) * rad;
      const tz = Math.sin(angle) * rad - 20;
      const passX = Math.sin(tz * 0.015) * 18;
      if (Math.abs(tx - passX) < 13 || Math.hypot(tx - 32, tz + 42) < 14 || Math.hypot(tx + 34, tz + 44) < 14 || Math.abs(tz + 66) < 13) continue;
      const ty = getH(tx, tz);
      if (ty < 22) addRealisticTree(root, tx, ty, tz, 0.95 + (i % 4) * 0.24, 'pine', shadows);
    }
    for (let bi = 0; bi < 20; bi++) {
      const bx = -95 + ((bi * 37) % 190);
      const bz = -135 + ((bi * 53) % 220);
      if (Math.abs(bx) < 15) continue;
      const by = getH(bx, bz);
      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1.7 + (bi % 3) * 0.9, 1), matGranite);
      boulder.scale.set(1.3, 0.72, 1.1);
      boulder.position.set(bx, by + 0.5, bz);
      boulder.castShadow = shadows;
      root.add(boulder);
    }
  } else if (mapId === 'ow_river_forest') {
    mapLabel = 'NARAN ALPINE TERRAIN — NORTHERN PAKISTAN';
    skyHex = 0x8cc8ec;
    fogHex = 0x9ecdb8;
    sunHex = 0xfff5d6;
    waterBounds = { minX: -180, maxX: 180, minZ: -56, maxZ: -18, surfaceY: -0.24 };
    zones = [
      { name: 'NARAN GLACIAL BRIDGE', centerX: 0, centerZ: -36, radius: 34, color: '#06b6d4' },
      { name: 'NARAN FORWARD CAMP', centerX: -36, centerZ: -8, radius: 32, color: '#22c55e' },
      { name: 'DEODAR PINE RIDGE', centerX: 38, centerZ: 28, radius: 36, color: '#4ade80' },
    ];
    const riverPlane = new THREE.Mesh(new THREE.PlaneGeometry(380, 48), matWater);
    riverPlane.rotation.x = -Math.PI / 2;
    riverPlane.position.set(0, -0.24, -36);
    root.add(riverPlane);
    addWaterfall(42, -56, 20, 10, -0.32);

    const nsRoad = new THREE.Mesh(new THREE.PlaneGeometry(11, 290), matAsphalt);
    nsRoad.rotation.x = -Math.PI / 2;
    nsRoad.position.set(0, 0.06, 0);
    nsRoad.receiveShadow = shadows;
    root.add(nsRoad);

    const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(12.5, 0.52, 34), matConcrete);
    bridgeDeck.position.set(0, 0.2, -36);
    bridgeDeck.receiveShadow = shadows;
    root.add(bridgeDeck);
    for (const bx of [-6.0, 6.0]) {
      const girder = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.3, 34), matSteel);
      girder.position.set(bx, 0.95, -36);
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 30), matSteel);
      topBeam.position.set(bx, 4.8, -36);
      root.add(girder, topBeam);
      addCol(bx, -36, 0.6, 34, 2.0);
    }
    for (const bz of [-48, -40, -32, -24]) {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.34, 0.38), matSteel);
      cross.position.set(0, 4.8, bz);
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.34, 4.6, 0.34), matSteel);
      pL.position.set(-6.0, 2.5, bz);
      const pR = pL.clone();
      pR.position.x = 6.0;
      root.add(cross, pL, pR);
    }
    addPakistanVillageHouse(-36, -8, 12, 9.5, 5.0, 0.15);
    addPakistanVillageHouse(38, 28, 13, 10, 5.2, -0.2);
    addPakistanVillageHouse(-32, -76, 11, 8.5, 4.8, 0.1);
    assetManager.mountGlbInto(root, 'watchtower', [-22, getH(-22, -16), -16], 0, 1.05, shadows);
    addCol(-22, -16, 3.4, 3.4, 9.5);
    const woodenDock = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.32, 11), matWood);
    woodenDock.position.set(-24, 0.05, -22);
    root.add(woodenDock);
    for (let i = 0; i < 68; i++) {
      const tx = -135 + ((i * 41) % 270);
      const tz = -125 + ((i * 59) % 250);
      const riverZ = -36 + Math.sin(tx * 0.025) * 16;
      if (Math.abs(tx) < 12 || Math.abs(tz - riverZ) < 15) continue;
      if (Math.hypot(tx + 36, tz + 8) < 13 || Math.hypot(tx - 38, tz - 28) < 13) continue;
      const ty = getH(tx, tz);
      addRealisticTree(root, tx, ty, tz, 0.92 + (i % 4) * 0.22, i % 2 === 0 ? 'pine' : 'oak', shadows);
    }
  } else if (mapId === 'ow_urban_industrial') {
    mapLabel = 'SWAT VALLEY — NORTHERN PAKISTAN';
    skyHex = 0x7fb4dc;
    fogHex = 0x9dbdd4;
    sunHex = 0xfff4de;
    waterBounds = { minX: -160, maxX: 160, minZ: -80, maxZ: -54, surfaceY: -0.22 };
    zones = [
      { name: 'SWAT VALLEY HIGHWAY', centerX: 0, centerZ: 0, radius: 44, color: '#38bdf8' },
      { name: 'TERRACED HILLSIDE TOWN', centerX: -34, centerZ: -32, radius: 42, color: '#22c55e' },
      { name: 'COMMS RELAY OUTPOST', centerX: 46, centerZ: -44, radius: 40, color: '#facc15' },
    ];
    const swatRiver = new THREE.Mesh(new THREE.PlaneGeometry(340, 26), matWater);
    swatRiver.rotation.x = -Math.PI / 2;
    swatRiver.position.set(0, -0.22, -66);
    root.add(swatRiver);
    const swatBridge = new THREE.Mesh(new THREE.BoxGeometry(14, 0.65, 30), matConcrete);
    swatBridge.position.set(0, 0.28, -66);
    root.add(swatBridge);
    for (const ax of [0, -56, 56]) {
      const road = new THREE.Mesh(new THREE.PlaneGeometry(12, 280), matAsphalt);
      road.rotation.x = -Math.PI / 2;
      road.position.set(ax, 0.05, 0);
      road.receiveShadow = shadows;
      root.add(road);
    }
    for (const az of [0, 62]) {
      const road = new THREE.Mesh(new THREE.PlaneGeometry(260, 12), matAsphalt);
      road.rotation.x = -Math.PI / 2;
      road.position.set(0, 0.06, az);
      road.receiveShadow = shadows;
      root.add(road);
    }
    addPakistanVillageHouse(-28, -32, 13, 10, 5.6, 0.12);
    addPakistanVillageHouse(-44, -22, 12, 9, 5.2, 0.18);
    addPakistanVillageHouse(-28, 30, 14, 10, 5.4, -0.1);
    addPakistanVillageHouse(28, -32, 14, 11, 5.8, -0.15);
    addPakistanVillageHouse(28, 30, 13, 10, 5.2, 0.08);
    addPakistanVillageHouse(-26, -96, 15, 11, 5.8, 0);
    addPitchedOutpostBuilding(root, colliders, 46, -42, 14, 10, 4.8, 0, matStoneMasonry, matSlateRoof, matDarkTrim, matGlass, shadows);
    assetManager.mountGlbInto(root, 'radar_dome', [54, 0, -48], 0, 1.15, shadows);
    addCol(54, -48, 7, 7, 8);
    assetManager.mountGlbInto(root, 'watchtower', [36, 0, -48], 0, 1.05, shadows);
    addCol(36, -48, 3.4, 3.4, 9.5);
    for (let i = 0; i < 42; i++) {
      const tx = -120 + ((i * 47) % 240);
      const tz = -115 + ((i * 53) % 230);
      if (Math.abs(tx) < 14 || Math.abs(tz + 66) < 16 || Math.abs(tz) < 14 || Math.hypot(tx - 46, tz + 42) < 18) continue;
      addRealisticTree(root, tx, getH(tx, tz), tz, 0.9 + (i % 3) * 0.25, i % 2 === 0 ? 'oak' : 'pine', shadows);
    }
  } else if (mapId === 'ow_desert_outpost') {
    mapLabel = 'GILGIT-BALTISTAN & KARAKORAM';
    skyHex = 0x89b4d8;
    fogHex = 0xc9beac;
    sunHex = 0xffebd0;
    waterBounds = { minX: -160, maxX: 160, minZ: -74, maxZ: -52, surfaceY: -0.24 };
    zones = [
      { name: 'KARAKORAM FORTIFIED FOB', centerX: 0, centerZ: 0, radius: 48, color: '#f59e0b' },
      { name: 'GLACIAL GORGE SUSPENSION BRIDGE', centerX: 0, centerZ: -62, radius: 36, color: '#38bdf8' },
      { name: 'KARAKORAM RADAR RIDGE', centerX: -52, centerZ: -52, radius: 38, color: '#fb923c' },
    ];
    const dRoadNS = new THREE.Mesh(new THREE.PlaneGeometry(11, 280), matAsphalt);
    dRoadNS.rotation.x = -Math.PI / 2;
    dRoadNS.position.set(0, 0.05, 0);
    const dRoadEW = new THREE.Mesh(new THREE.PlaneGeometry(280, 11), matAsphalt);
    dRoadEW.rotation.x = -Math.PI / 2;
    dRoadEW.position.set(0, 0.06, 0);
    root.add(dRoadNS, dRoadEW);
    const gorgeRiver = new THREE.Mesh(new THREE.PlaneGeometry(300, 22), matWater);
    gorgeRiver.rotation.x = -Math.PI / 2;
    gorgeRiver.position.set(0, -0.24, -62);
    root.add(gorgeRiver);
    addSuspensionBridge(0, -62, 26, 10, 0);

    for (const [hx, hz, sx, sz] of [
      [-28, -42, 34, 2.2], [28, -42, 34, 2.2],
      [-28, 44, 34, 2.2], [28, 44, 34, 2.2],
      [-44, -26, 2.2, 32], [-44, 26, 2.2, 32],
      [44, -26, 2.2, 32], [44, 26, 2.2, 32],
    ]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(sx, 3.0, sz), matStoneMasonry);
      wall.position.set(hx, 1.5, hz);
      wall.castShadow = shadows;
      wall.receiveShadow = shadows;
      root.add(wall);
      addCol(hx, hz, sx, sz, 3.2);
    }
    addPakistanVillageHouse(-26, -24, 14, 10, 5.2, 0.1);
    addPitchedOutpostBuilding(root, colliders, 26, 26, 13, 10, 4.4, 0, matSandConcrete, matSlateRoof, matDarkTrim, matGlass, shadows);
    for (const [hx, hz] of [[30, -24], [-28, 28]]) {
      const arch = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 8.5, 16, 18, 1, false, 0, Math.PI), matSteel);
      arch.rotation.z = Math.PI / 2;
      arch.rotation.y = Math.PI / 2;
      arch.position.set(hx, 0, hz);
      arch.castShadow = shadows;
      root.add(arch);
      addCol(hx - 7.8, hz, 1.2, 16, 6.5);
      addCol(hx + 7.8, hz, 1.2, 16, 6.5);
    }
    for (const [wx, wz] of [[-42, -40], [42, -40], [-42, 42], [42, 42]]) {
      assetManager.mountGlbInto(root, 'watchtower', [wx, 0, wz], 0, 1.1, shadows);
      addCol(wx, wz, 3.4, 3.4, 10);
    }
    assetManager.mountGlbInto(root, 'radar_dome', [-52, getH(-52, -52), -52], 0, 1.25, shadows);
    addCol(-52, -52, 8, 8, 9);
    for (let ri = 0; ri < 24; ri++) {
      const rx = -135 + ((ri * 47) % 270);
      const rz = -130 + ((ri * 61) % 260);
      if (Math.hypot(rx, rz) < 52 || Math.abs(rz + 62) < 14) continue;
      const ry = getH(rx, rz);
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(2.3 + (ri % 3) * 1.1, 1), matGranite);
      rock.scale.set(1.4, 0.72, 1.2);
      rock.position.set(rx, ry + 0.6, rz);
      rock.castShadow = shadows;
      root.add(rock);
    }
  }

  // ---- v8.1.2 MAP E: ISLAMABAD, LAHORE, KARACHI & PESHAWAR METROPOLITAN DISTRICT ----
  if (mapId === 'ow_pakistan_metro') {
    mapLabel = 'ISLAMABAD • LAHORE • KARACHI • PESHAWAR DISTRICT';
    skyHex = 0x7cb3de;
    fogHex = 0xa8c6dd;
    sunHex = 0xfff3d8;
    const matMetroStone = assetManager.getPbrMaterial('pakistan_metro_sandstone', { repeat: 3 });
    const matTerracotta = new THREE.MeshStandardMaterial({ color: 0x8a4834, roughness: 0.78 });
    zones = [
      { name: 'ISLAMABAD CIVIC BOULEVARD', centerX: 0, centerZ: -12, radius: 58, color: '#22c55e' },
      { name: 'LAHORE BALCONY QUARTER', centerX: -48, centerZ: -38, radius: 46, color: '#f59e0b' },
      { name: 'KARACHI LOGISTICS & SILOS', centerX: 52, centerZ: -46, radius: 46, color: '#38bdf8' },
      { name: 'PESHAWAR CHECKPOINT & MARGALLA', centerX: 0, centerZ: -86, radius: 48, color: '#eab308' },
    ];

    // Wide paved metropolitan avenues + crisp road curbs, center yellow dashes & streetlamp poles
    const aveNS = new THREE.Mesh(new THREE.PlaneGeometry(14, 240), matAsphalt);
    aveNS.rotation.x = -Math.PI / 2;
    aveNS.position.set(0, 0.08, -10);
    const aveEW = new THREE.Mesh(new THREE.PlaneGeometry(240, 12), matAsphalt);
    aveEW.rotation.x = -Math.PI / 2;
    aveEW.position.set(0, 0.09, -36);
    root.add(aveNS, aveEW);

    const lanePaintMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.72 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    for (let lz = -110; lz <= 90; lz += 9) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 4.2), lanePaintMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.11, lz);
      root.add(dash);
    }
    for (const cx of [-7.2, 7.2]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 236), curbMat);
      curb.position.set(cx, 0.12, -10);
      root.add(curb);
    }
    for (let slz = -84; slz <= 28; slz += 28) {
      for (const sx of [-7.6, 7.6]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 5.8, 8), matDarkTrim);
        pole.position.set(sx, 2.9, slz);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.09, 0.09), matDarkTrim);
        arm.position.set(sx + (sx < 0 ? 0.65 : -0.65), 5.72, slz);
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.22), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        lamp.position.set(sx + (sx < 0 ? 1.2 : -1.2), 5.66, slz);
        root.add(pole, arm, lamp);
      }
    }

    // Walkable Multi-Storey Sandstone Civic & Bazaar Buildings (open doorways, glazed windows, mullions, awnings, rooftop HVAC!)
    const awningMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.78 });
    const addWalkableMetroBuilding = (bx: number, bz: number, w: number, d: number, floors: number) => {
      const h = floors * 3.8;
      const g = new THREE.Group();
      const gy = getH(bx, bz);
      g.position.set(bx, gy, bz);
      const floorSlab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, d), matConcrete);
      floorSlab.position.y = 0.12;
      const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.45, h, d), matMetroStone);
      sideL.position.set(-w / 2, h / 2, 0);
      const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.45, h, d), matMetroStone);
      sideR.position.set(w / 2, h / 2, 0);
      const wingW = Math.max(1.5, (w - 3.6) / 2);
      for (const fz of [-d / 2, d / 2]) {
        const wL = new THREE.Mesh(new THREE.BoxGeometry(wingW, h, 0.45), matMetroStone);
        wL.position.set(-(w / 2 - wingW / 2), h / 2, fz);
        const wR = new THREE.Mesh(new THREE.BoxGeometry(wingW, h, 0.45), matMetroStone);
        wR.position.set(w / 2 - wingW / 2, h / 2, fz);
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.8, h - 2.9, 0.48), matMetroStone);
        lintel.position.set(0, 2.9 + (h - 2.9) / 2, fz);
        g.add(wL, wR, lintel);
      }
      // Architectural glazed windows with dark frames on upper floors & street-facing flanks
      for (let fl = 0; fl < floors; fl++) {
        const wy = 1.9 + fl * 3.6;
        // Street-facing side windows
        const sideFaceX = bx < 0 ? w / 2 + 0.24 : -w / 2 - 0.24;
        for (let wz = -d * 0.32; wz <= d * 0.32 + 0.01; wz += d * 0.32) {
          const wFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.55, 1.75), matDarkTrim);
          wFrame.position.set(sideFaceX, wy, wz);
          const wPane = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.32, 1.52), matGlass);
          wPane.position.set(sideFaceX, wy, wz);
          const sill = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 1.9), matConcrete);
          sill.position.set(sideFaceX, wy - 0.82, wz);
          g.add(wFrame, wPane, sill);
        }
        if (fl > 0) {
          for (const wx of [-w * 0.3, w * 0.3]) {
            const fFrame = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.5, 0.12), matDarkTrim);
            fFrame.position.set(wx, wy, d / 2 + 0.24);
            const fPane = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.28, 0.16), matGlass);
            fPane.position.set(wx, wy, d / 2 + 0.24);
            g.add(fFrame, fPane);
          }
        }
      }
      // Ground-floor tactical shopfront awning + upper balcony + rooftop parapet & HVAC equipment
      const awning = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 1.35), awningMat);
      awning.position.set(0, 3.05, d / 2 + 0.65);
      awning.rotation.x = 0.22;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.36, d + 0.5), matTerracotta);
      roof.position.y = h + 0.15;
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.72, 0.24), matMetroStone);
      parapet.position.set(0, h + 0.6, d / 2 + 0.1);
      const hvac = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.95, 1.2), matSteel);
      hvac.position.set(w * 0.22, h + 0.72, -d * 0.18);
      const balcony = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.24, 1.5), matWood);
      balcony.position.set(0, 3.85, d / 2 + 0.72);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.85, 0.85, 0.12), matDarkTrim);
      rail.position.set(0, 4.35, d / 2 + 1.42);
      g.add(floorSlab, sideL, sideR, awning, roof, parapet, hvac, balcony, rail);
      root.add(g);
      // Walkable doorway colliders: left wall, right wall, and front/back wing walls ONLY (center doorway is open!)
      addCol(bx - w / 2, bz, 0.7, d, h);
      addCol(bx + w / 2, bz, 0.7, d, h);
      addCol(bx - (w / 2 - wingW / 2), bz + d / 2, wingW, 0.7, h);
      addCol(bx + (w / 2 - wingW / 2), bz + d / 2, wingW, 0.7, h);
      addCol(bx - (w / 2 - wingW / 2), bz - d / 2, wingW, 0.7, h);
      addCol(bx + (w / 2 - wingW / 2), bz - d / 2, wingW, 0.7, h);
    };

    addWalkableMetroBuilding(-22, -16, 13, 11, 2);
    addWalkableMetroBuilding(22, -18, 14, 11, 3);
    addWalkableMetroBuilding(-24, -56, 14, 10, 2);
    addWalkableMetroBuilding(24, -58, 13, 12, 2);
    addWalkableMetroBuilding(-48, -22, 12, 10, 2);

    // IGI-Inspired Military Checkpoint Guardhouse & Fuel Storage Silos (Batch 1 reference!)
    const guardHouse = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.2, 3.6), matConcrete);
    guardHouse.position.set(-9.5, 1.6, -28);
    const hazardStripe = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.28, 3.7), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 }));
    hazardStripe.position.set(-9.5, 0.25, -28);
    root.add(guardHouse, hazardStripe);
    addCol(-9.5, -28, 4.4, 3.8, 3.4);

    for (const [sx, sz] of [[44, -46], [56, -46], [44, -60]]) {
      const silo = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 11.5, 20), matSteel);
      silo.position.set(sx, 5.75, sz);
      silo.castShadow = shadows;
      root.add(silo);
      addCol(sx, sz, 10.6, 10.6, 12);
    }
    // Street trees along Islamabad boulevard & Margalla foothills
    for (let ti = 0; ti < 18; ti++) {
      const tx = (ti % 2 === 0 ? -11 : 11) + (ti > 10 ? (ti - 14) * 14 : 0);
      const tz = ti > 10 ? -105 - (ti % 3) * 10 : -8 - ti * 9;
      addRealisticTree(root, tx, getH(tx, tz), tz, 0.95 + (ti % 3) * 0.15, ti % 3 === 0 ? 'pine' : 'oak', shadows);
    }
  }

  // ---- v8.1.2 MAP F: ISTANBUL & TURKISH COASTAL HARBOR (INTERNATIONAL OPEN WORLD) ----
  if (mapId === 'ow_istanbul_coast') {
    mapLabel = 'ISTANBUL & TURKISH COASTAL HARBOR';
    skyHex = 0x5caee6;
    fogHex = 0x8cc8ea;
    sunHex = 0xfff5dc;
    waterBounds = { minX: 12, maxX: 240, minZ: -220, maxZ: 220, surfaceY: -0.35 };
    const matCoastStone = assetManager.getPbrMaterial('istanbul_coastal_stone', { repeat: 3 });
    const matTerracotta = new THREE.MeshStandardMaterial({ color: 0xa44a32, roughness: 0.74 });
    const matHesco = new THREE.MeshStandardMaterial({ color: 0xa89474, roughness: 0.9 });
    zones = [
      { name: 'ISTANBUL COASTAL HIGHWAY', centerX: 0, centerZ: -10, radius: 52, color: '#06b6d4' },
      { name: 'BOSPHORUS HARBOR PIER & QUAY', centerX: 34, centerZ: -26, radius: 44, color: '#38bdf8' },
      { name: 'TURKISH TERRACED CLIFF VILLAS', centerX: -36, centerZ: -28, radius: 48, color: '#f59e0b' },
      { name: 'COASTAL CITADEL & LIGHTHOUSE', centerX: -20, centerZ: -78, radius: 46, color: '#22c55e' },
    ];

    // Turquoise Mediterranean / Bosphorus Strait Water
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 440),
      new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.14, metalness: 0.36, transparent: true, opacity: 0.9 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(130, -0.35, 0);
    root.add(sea);

    // Coastal Asphalt Road running North-South along the beach cliffs
    const coastRoad = new THREE.Mesh(new THREE.PlaneGeometry(11, 260), matAsphalt);
    coastRoad.rotation.x = -Math.PI / 2;
    coastRoad.position.set(-2, 0.34, -10);
    root.add(coastRoad);

    // Concrete Harbor Pier extending into the turquoise bay
    const pier = new THREE.Mesh(new THREE.BoxGeometry(36, 1.4, 12), matCoastStone);
    pier.position.set(28, 0.1, -24);
    pier.receiveShadow = shadows;
    root.add(pier);

    // Tactical HESCO Beach Fortifications & Sandbag Walls (Batch 1 Cyclone reference!)
    for (let hi = 0; hi < 8; hi++) {
      const hesco = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 3.2), matHesco);
      const hz = -42 + hi * 9.5;
      hesco.position.set(8.5, 0.95, hz);
      hesco.castShadow = shadows;
      root.add(hesco);
      addCol(8.5, hz, 2.4, 3.4, 2.0);
    }

    // Terraced Turkish Stone Coastal Villas overlooking the bay
    for (const [vx, vz, w, d] of [
      [-26, -12, 12, 9],
      [-32, -32, 13, 10],
      [-28, -56, 12, 10],
      [-24, 18, 12, 9],
    ]) {
      addPitchedOutpostBuilding(root, colliders, vx, vz, w, d, 4.8, getH(vx, vz), matCoastStone, matTerracotta, matDarkTrim, matGlass, shadows);
    }

    // Coastal Citadel Watchtower overlooking harbor
    assetManager.mountGlbInto(root, 'watchtower', [-18, getH(-18, -74), -74], 0, 1.25, shadows);
    addCol(-18, -74, 4, 4, 12);
    for (let ti = 0; ti < 16; ti++) {
      const tx = -20 - (ti % 4) * 9;
      const tz = -80 + ti * 10;
      addRealisticTree(root, tx, getH(tx, tz), tz, 0.95, ti % 2 === 0 ? 'oak' : 'pine', shadows);
    }
  }

  // Drivable Military & Tactical Vehicles seated accurately on terrain (Jeep, SUV, APC, Pickup/Truck, Recon Heli + Boat on River/Coast)
  const isMetro = mapId === 'ow_pakistan_metro';
  const vSpecs: Array<{ id: string; type: VehicleType; name: string; pos: [number, number, number]; maxSpeed: number; accel: number; turnRate: number; maxHp: number; isAir?: boolean; isWater?: boolean; seatH: number }> = [
    { id: 'v_jeep', type: 'military_jeep', name: 'Tactical Recon Humvee', pos: isMetro ? [4.2, 0, 12] : [10, 0, 12], maxSpeed: 28, accel: 16, turnRate: 2.3, maxHp: 340, seatH: 1.55 },
    { id: 'v_suv', type: 'armored_suv', name: 'Armored Command SUV', pos: isMetro ? [-4.2, 0, 14] : [-10, 0, 14], maxSpeed: 31, accel: 18, turnRate: 2.4, maxHp: 420, seatH: 1.65 },
    { id: 'v_apc', type: 'armored_apc', name: 'Striker 6x6 APC', pos: isMetro ? [-4.5, 0, -14] : [-16, 0, -14], maxSpeed: 22, accel: 12, turnRate: 1.8, maxHp: 620, seatH: 1.9 },
    { id: 'v_truck', type: 'cargo_truck', name: 'Military Transport Truck', pos: isMetro ? [4.5, 0, -24] : [16, 0, -18], maxSpeed: 24, accel: 13, turnRate: 1.9, maxHp: 480, seatH: 1.85 },
  ];
  if (mapId === 'ow_river_forest' || mapId === 'ow_istanbul_coast') {
    const bx = mapId === 'ow_istanbul_coast' ? 36 : -22;
    const bz = mapId === 'ow_istanbul_coast' ? -12 : -36;
    vSpecs.push({ id: 'v_boat', type: 'patrol_boat', name: 'Coastal Patrol Boat', pos: [bx, -0.24, bz], maxSpeed: 26, accel: 15, turnRate: 2.4, maxHp: 300, isWater: true, seatH: 1.4 });
  } else {
    vSpecs.push({ id: 'v_heli', type: 'recon_heli', name: 'AH-14 Recon Chopper', pos: isMetro ? [2, 0, -42] : [30, 0, -12], maxSpeed: 36, accel: 18, turnRate: 2.0, maxHp: 460, isAir: true, seatH: 2.0 });
  }
  for (const vs of vSpecs) {
    const built = buildVehicleMesh(vs.type, vehicleSkinHex, vehicleAccentHex);
    const vy = vs.isWater ? -0.24 : getH(vs.pos[0], vs.pos[2]);
    built.group.position.set(vs.pos[0], vy, vs.pos[2]);
    root.add(built.group);
    vehicles.push({
      id: vs.id,
      type: vs.type,
      name: vs.name,
      group: built.group,
      wheels: built.wheels,
      rotors: built.rotors,
      steeringWheel: built.steeringWheel,
      damageSmoke: built.damageSmoke,
      position: new THREE.Vector3(vs.pos[0], vy, vs.pos[2]),
      yaw: 0,
      speed: 0,
      maxSpeed: vs.maxSpeed,
      accel: vs.accel,
      turnRate: vs.turnRate,
      hp: vs.maxHp,
      maxHp: vs.maxHp,
      isAircraft: Boolean(vs.isAir),
      isWatercraft: Boolean(vs.isWater),
      seatHeight: vs.seatH,
      cockpitOffsetZ: -0.65,
    });
  }

  // Grounded Supply Crates (ammo & medkits seated cleanly on ground — ZERO floating beacons!)
  const cratePositions: Array<[number, number, 'ammo' | 'medkit']> = [
    [14, -14, 'ammo'],
    [-16, 16, 'medkit'],
    [24, -40, 'ammo'],
    [-26, -38, 'medkit'],
    [20, 32, 'ammo'],
    [-22, 42, 'medkit'],
  ];
  cratePositions.forEach(([cx, cz, kind], idx) => {
    const g = new THREE.Group();
    const cy = getH(cx, cz);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.56, 0.62),
      new THREE.MeshStandardMaterial({ color: kind === 'medkit' ? 0x166534 : 0x3b4834, roughness: 0.72, metalness: 0.2 })
    );
    box.position.y = 0.28;
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.1, 0.65),
      new THREE.MeshBasicMaterial({ color: kind === 'medkit' ? 0x4ade80 : 0xfacc15 })
    );
    stripe.position.y = 0.42;
    g.add(box, stripe);
    g.position.set(cx, cy, cz);
    root.add(g);
    caches.push({ id: `ow_cache_${idx}`, mesh: g, position: new THREE.Vector3(cx, cy, cz), kind, collected: false });
  });

  const hiddenLocations: HiddenLocation[] = [
    { id: `${mapId}_site_1`, name: `${zones[0]?.name || 'Forward Sector'} Recon Cache`, position: new THREE.Vector3(zones[0]?.centerX || 24, 0, zones[0]?.centerZ || -30), radius: 18, rewardCoins: 25, rewardDiamonds: 1, discovered: false },
    { id: `${mapId}_site_2`, name: `${zones[1]?.name || 'Outpost Sector'} Intel Vault`, position: new THREE.Vector3(zones[1]?.centerX || -36, 0, zones[1]?.centerZ || -42), radius: 18, rewardCoins: 30, rewardDiamonds: 1, discovered: false },
    { id: `${mapId}_site_3`, name: `${zones[2]?.name || 'Perimeter'} Tactical Relay`, position: new THREE.Vector3(zones[2]?.centerX || 40, 0, zones[2]?.centerZ || -52), radius: 18, rewardCoins: 35, rewardDiamonds: 1, discovered: false },
  ];

  // Clean placeholder empty non-hostile marker group (ZERO hostile or T-posed NPCs in Solo Open World!)
  const missionNpcPos = new THREE.Vector3(-999, -50, -999);
  const missionNpcMesh = new THREE.Group();
  missionNpcMesh.visible = false;
  root.add(missionNpcMesh);

  const rainGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array(700 * 3);
  for (let i = 0; i < 700; i++) {
    rPos[i * 3] = (Math.random() - 0.5) * 90;
    rPos[i * 3 + 1] = Math.random() * 24;
    rPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  const rainPoints = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0xbae6fd, size: 0.14, transparent: true, opacity: 0.6 }));
  rainPoints.visible = false;
  root.add(rainPoints);

  const getZoneAt = (x: number, z: number): string => {
    for (const zn of zones) {
      if (Math.hypot(x - zn.centerX, z - zn.centerZ) <= zn.radius) return zn.name;
    }
    return mapLabel;
  };
  const isInWater = (x: number, z: number): boolean => {
    if (mapId !== 'ow_river_forest') return false;
    const riverZ = 36 + Math.sin(x * 0.025) * 16;
    return Math.abs(z - riverZ) < 12 && Math.abs(x) > 8.5;
  };

  return {
    root, mapId, mapLabel, skyHex, fogHex, sunHex,
    colliders, doors, vehicles, caches, hiddenLocations, zones,
    missionNpcPos, missionNpcMesh, waterBounds, rainPoints,
    worldRadius: 210,
    getTerrainHeight: getH,
    getZoneAt, isInWater,
  };
}

