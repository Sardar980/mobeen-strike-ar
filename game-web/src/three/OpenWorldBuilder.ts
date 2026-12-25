// Mobeen Strike AR v5.1 — Massive 520m × 520m Seamless 8-District 3D Open World + 10 Drivable Cockpit Vehicles
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Uses all 12 genuine PBR texture families (Albedo/Normal/Roughness/Metallic) & all 16 binary GLTF 2.0 (.glb) 3D models.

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
  getZoneAt: (x: number, z: number) => string;
  isInWater: (x: number, z: number) => boolean;
}

export const OPEN_WORLD_ZONES: WorldZone[] = [
  { name: 'MODERN CITY PLAZA', centerX: 0, centerZ: 0, radius: 68, color: '#38bdf8' },
  { name: 'MILITARY AIRBASE', centerX: 148, centerZ: -128, radius: 84, color: '#facc15' },
  { name: 'INDUSTRIAL STEEL COMPLEX', centerX: -146, centerZ: -124, radius: 78, color: '#f97316' },
  { name: 'DESERT MILITARY FOB', centerX: 152, centerZ: 132, radius: 84, color: '#eab308' },
  { name: 'PINE FOREST VILLAGE', centerX: -148, centerZ: 126, radius: 80, color: '#22c55e' },
  { name: 'ALPINE MOUNTAIN RIDGE', centerX: 0, centerZ: -192, radius: 72, color: '#93c5fd' },
  { name: 'WATERFRONT HARBOR & LAKE', centerX: 0, centerZ: 152, radius: 72, color: '#06b6d4' },
  { name: 'HIDDEN CANYON BUNKER', centerX: 212, centerZ: 12, radius: 44, color: '#c084fc' },
];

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
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, metalness: 0.9, roughness: 0.08, transparent: true, opacity: 0.48 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.92, metalness: 0.08 });
  const dashGlowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  // Realistic Cockpit Interior Group (dashboard, glowing HUD gauges, seats, steering wheel!)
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
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.8, 4), bodyMat);
    bow.rotation.x = -Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.position.set(0, 0.5, -3.25);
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
    g.add(hull, bow, cabin, windshield);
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
    const cage = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.92, 1.85), darkSteel);
    cage.position.set(0, 1.35, 0.1);
    (cage.material as THREE.MeshStandardMaterial).wireframe = true;
    for (const sx of [-1.02, 1.02]) {
      addWheel(sx, 0.48, -1.3, 0.48, 0.34);
      addWheel(sx, 0.52, 1.35, 0.52, 0.38);
    }
    g.add(chassis, cage);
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
    cab.position.set(0, (isSports ? 0.98 : 1.52), cabZ);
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
      }).catch(() => { /* keep fallback hull */ });
    }
  }

  // Vehicle Damage Smoke Plume (becomes visible when vehicle HP < 55%)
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

  // Load genuine multi-channel PBR materials (all 12 families actively used!)
  const matAsphalt = assetManager.getPbrMaterial('asphalt_road', { repeat: 28 });
  const matConcrete = assetManager.getPbrMaterial('concrete_military', { repeat: 3 });
  const matDesert = assetManager.getPbrMaterial('desert_sand', { repeat: 12 });
  const matForest = assetManager.getPbrMaterial('forest_terrain', { repeat: 12 });
  const matMountain = assetManager.getPbrMaterial('mountain_rock', { repeat: 10 });
  const matSteel = assetManager.getPbrMaterial('industrial_steel', { repeat: 4 });
  const matWood = assetManager.getPbrMaterial('wood_stock', { repeat: 3 });
  const matInteriorFloor = assetManager.getPbrMaterial('interior_floor', { repeat: 4 });
  const matWater = assetManager.getPbrMaterial('water_surface', { repeat: 8, transparent: true, opacity: 0.84, roughness: 0.14, metalness: 0.32 });
  const matCamo = assetManager.getPbrMaterial('tactical_camo', { repeat: 3 });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.88, roughness: 0.12, transparent: true, opacity: 0.55 });

  // Pre-warm all 16 binary GLTF 2.0 (.glb) models
  assetManager.preloadAllGlbs(shadows);

  const addCollider = (cx: number, cz: number, sx: number, sz: number, height: number) => {
    colliders.push({ minX: cx - sx / 2, maxX: cx + sx / 2, minZ: cz - sz / 2, maxZ: cz + sz / 2, maxY: height });
  };

  // 1. Massive 520m × 520m Multi-Biome Base Ground + Connected Highway Network
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(540, 540), matAsphalt);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = shadows;
  root.add(ground);

  const addBiomePatch = (x: number, z: number, w: number, d: number, mat: THREE.Material) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    p.rotation.x = -Math.PI / 2;
    p.position.set(x, 0.03, z);
    p.receiveShadow = shadows;
    root.add(p);
  };
  addBiomePatch(148, -128, 180, 170, matConcrete);   // NE Military Airbase
  addBiomePatch(-146, -124, 175, 165, matSteel);     // NW Industrial Steel Complex
  addBiomePatch(152, 132, 185, 175, matDesert);      // SE Desert Military FOB
  addBiomePatch(-148, 126, 180, 175, matForest);     // SW Pine Forest Village
  addBiomePatch(0, -196, 170, 110, matMountain);     // North Alpine Mountain Region

  // Connected Cross-Frontier Highways + Ring Road
  const roadMat = assetManager.getPbrMaterial('asphalt_road', { repeat: 18, tint: '#8d96a4' });
  const nsRoad = new THREE.Mesh(new THREE.PlaneGeometry(14, 490), roadMat);
  nsRoad.rotation.x = -Math.PI / 2; nsRoad.position.set(0, 0.05, 0);
  const ewRoad = new THREE.Mesh(new THREE.PlaneGeometry(490, 14), roadMat);
  ewRoad.rotation.x = -Math.PI / 2; ewRoad.position.set(0, 0.05, 0);
  root.add(nsRoad, ewRoad);

  // Street lamps along Central Boulevard (binary GLB)
  for (let d = -120; d <= 120; d += 40) {
    if (d === 0) continue;
    assetManager.mountGlbInto(root, 'street_lamp', [9, 0, d], Math.PI, 1.0, shadows);
    assetManager.mountGlbInto(root, 'street_lamp', [-9, 0, d], 0, 1.0, shadows);
  }

  // 2. Enterable Furnished Buildings with Interactive Swinging Doors + GLB Interiors!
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
    const t = 0.55;
    const doorW = 2.6;
    const segW = Math.max(1.2, (w - doorW) / 2);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, 0.14, d - 0.3), matInteriorFloor);
    floor.position.set(cx, 0.08, cz);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.45, d + 0.3), matConcrete);
    roof.position.set(cx, h, cz);
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), wallMat);
    back.position.set(cx, h / 2, cz - d / 2);
    const left = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    left.position.set(cx - w / 2, h / 2, cz);
    const right = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    right.position.set(cx + w / 2, h / 2, cz);
    const frontL = new THREE.Mesh(new THREE.BoxGeometry(segW, h, t), wallMat);
    frontL.position.set(cx - w / 2 + segW / 2, h / 2, cz + d / 2);
    const frontR = new THREE.Mesh(new THREE.BoxGeometry(segW, h, t), wallMat);
    frontR.position.set(cx + w / 2 - segW / 2, h / 2, cz + d / 2);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorW, 1.2, t), wallMat);
    lintel.position.set(cx, h - 0.6, cz + d / 2);

    // Interior warm ceiling lamp + real GLB command desk, server rack & supply crates!
    const ceilingLamp = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.6), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
    ceilingLamp.position.set(cx, h - 0.3, cz);
    assetManager.mountGlbInto(root, 'command_desk', [cx, 0.14, cz - d * 0.24], 0, 1.0, shadows);
    assetManager.mountGlbInto(root, 'server_rack', [cx - w * 0.32, 0.14, cz - d * 0.26], 0, 0.95, shadows);
    assetManager.mountGlbInto(root, 'supply_crate', [cx + w * 0.3, 0.14, cz - d * 0.18], 0.4, 1.0, shadows);

    // Interactive swinging door
    const doorPivot = new THREE.Group();
    doorPivot.position.set(cx - doorW / 2, 0, cz + d / 2);
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.1, h - 1.25, 0.16), matSteel);
    doorLeaf.position.set((doorW - 0.1) / 2, (h - 1.25) / 2, 0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.24), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    handle.position.set(doorW - 0.38, 1.25, 0.08);
    doorPivot.add(doorLeaf, handle);

    root.add(floor, roof, back, left, right, frontL, frontR, lintel, ceilingLamp, doorPivot);
    addCollider(cx, cz - d / 2, w, t, h);
    addCollider(cx - w / 2, cz, t, d, h);
    addCollider(cx + w / 2, cz, t, d, h);
    addCollider(cx - w / 2 + segW / 2, cz + d / 2, segW, t, h);
    addCollider(cx + w / 2 - segW / 2, cz + d / 2, segW, t, h);

    doors.push({ id, label, pivot: doorPivot, position: new THREE.Vector3(cx, 1.2, cz + d / 2), isOpen: false, openAngle: Math.PI * 0.48, currentAngle: 0 });
  };

  // 6 Furnished Enterable Buildings across the 8 Districts
  addEnterableBuilding('door_city_hq', 'City Command HQ', -26, -24, 14, 12, 4.6, matConcrete);
  addEnterableBuilding('door_airbase_ops', 'Airbase Flight Ops', 128, -104, 16, 13, 4.8, matSteel);
  addEnterableBuilding('door_ind_warehouse', 'Industrial Foundry Bay', -138, -110, 16, 14, 5.2, matSteel);
  addEnterableBuilding('door_desert_fob', 'Desert FOB Operations', 136, 114, 14, 12, 4.4, matDesert);
  addEnterableBuilding('door_forest_cabin', 'Pine Village Command Cabin', -132, 110, 12, 10, 4.0, matWood);
  addEnterableBuilding('door_alpine_citadel', 'Alpine Radar Bunker', 0, -182, 14, 12, 4.6, matConcrete);

  // 3. Modern City Plaza Skyscrapers + Glass Towers
  const towers: Array<[number, number, number, number, number]> = [
    [32, -30, 14, 14, 28], [56, -26, 12, 12, 22], [-48, -28, 14, 14, 26],
    [36, 26, 14, 14, 24], [-36, 28, 14, 14, 20], [58, 30, 12, 12, 18],
  ];
  for (const [tx, tz, tw, td, th] of towers) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), matConcrete);
    body.position.set(tx, th / 2, tz);
    const band = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.16, th * 0.65, td + 0.16), matGlass);
    band.position.set(tx, th * 0.54, tz);
    root.add(body, band);
    addCollider(tx, tz, tw, td, th);
  }

  // 4. Military Airbase (Runway + GLB Hangar Arches + GLB Watchtowers + GLB Helipad Beacon + Radar Dome)
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(18, 128), matAsphalt);
  runway.rotation.x = -Math.PI / 2; runway.position.set(164, 0.08, -132);
  root.add(runway);
  assetManager.mountGlbInto(root, 'hangar_arch', [132, 0, -142], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'helipad_beacon', [156, 0.05, -88], 0, 1.1, shadows);
  assetManager.mountGlbInto(root, 'watchtower', [112, 0, -162], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'watchtower', [188, 0, -96], Math.PI / 2, 1.0, shadows);
  assetManager.mountGlbInto(root, 'radar_dome', [124, 0, -168], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'recon_drone_chassis', [144, 1.4, -104], 0.5, 1.5, shadows);

  // 5. Industrial Steel Complex (GLB Shipping Containers + Smokestacks + Barricades)
  for (const [cx, cz, ry] of [[-122, -132, 0], [-116, -132, 0], [-164, -128, Math.PI / 2], [-154, -92, 0.3], [-126, -88, 1.1]]) {
    assetManager.mountGlbInto(root, 'shipping_container', [cx, 0, cz], ry, 1.05, shadows);
    addCollider(cx, cz, 3.2, 6.2, 2.9);
  }
  assetManager.mountGlbInto(root, 'tactical_bunker', [-172, 0, -146], 0, 1.1, shadows);

  // 6. Desert Military Zone + Hidden Canyon Bunker (GLB Bunkers + Watchtowers + Barricades)
  assetManager.mountGlbInto(root, 'tactical_bunker', [168, 0, 148], Math.PI, 1.15, shadows);
  assetManager.mountGlbInto(root, 'watchtower', [122, 0, 154], 0, 1.0, shadows);
  assetManager.mountGlbInto(root, 'military_barricade', [124, 0, 118], 0.3, 1.1, shadows);
  assetManager.mountGlbInto(root, 'military_barricade', [148, 0, 100], -0.2, 1.1, shadows);
  // Hidden Canyon Bunker (East Edge)
  assetManager.mountGlbInto(root, 'tactical_bunker', [212, 0, 12], -Math.PI / 2, 1.2, shadows);
  assetManager.mountGlbInto(root, 'alpine_boulder', [202, 0, 2], 0.6, 2.2, shadows);
  assetManager.mountGlbInto(root, 'alpine_boulder', [204, 0, 22], 1.4, 2.0, shadows);

  // 7. Alpine Mountain Ridge (North Peaks + Summit Radome + Snowy Rocks)
  const mountainPeaks: Array<[number, number, number, number]> = [
    [-44, -214, 34, 28], [0, -228, 42, 36], [46, -210, 32, 26], [-82, -198, 26, 22], [80, -196, 26, 20],
  ];
  for (const [mx, mz, mr, mh] of mountainPeaks) {
    const peak = new THREE.Mesh(new THREE.ConeGeometry(mr, mh, 7), matMountain);
    peak.position.set(mx, mh / 2 - 1, mz);
    root.add(peak);
    addCollider(mx, mz, mr * 0.9, mr * 0.9, mh);
  }
  assetManager.mountGlbInto(root, 'radar_dome', [0, 0, -202], 0, 1.3, shadows);
  assetManager.mountGlbInto(root, 'alpine_boulder', [-26, -172, 0], 0.3, 1.8, shadows);
  assetManager.mountGlbInto(root, 'alpine_boulder', [28, -176, 0], 1.9, 1.9, shadows);

  // 8. Pine Forest Village (GLB Pine Trees + Boulders + Timber Outpost)
  for (let i = 0; i < 26; i++) {
    const px = -196 + ((i * 37) % 108);
    const pz = 76 + ((i * 53) % 124);
    if (Math.hypot(px + 132, pz - 110) < 16) continue;
    assetManager.mountGlbInto(root, 'pine_tree', [px, 0, pz], i * 0.7, 0.95 + (i % 3) * 0.2, shadows);
    addCollider(px, pz, 1.2, 1.2, 6);
  }
  assetManager.mountGlbInto(root, 'alpine_boulder', [-164, 0, 146], 0.4, 1.6, shadows);

  // 9. Waterfront Harbor & Swimmable Azure Lake + Wooden Pier
  const waterBounds = { minX: -54, maxX: 54, minZ: 108, maxZ: 204, surfaceY: -0.14 };
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(108, 96), matWater);
  lake.rotation.x = -Math.PI / 2; lake.position.set(0, waterBounds.surfaceY, 156);
  const pier = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 22), matWood);
  pier.position.set(0, 0.25, 118);
  root.add(lake, pier);
  assetManager.mountGlbInto(root, 'watchtower', [-48, 0, 114], Math.PI / 4, 0.95, shadows);
  assetManager.mountGlbInto(root, 'shipping_container', [44, 0, 112], 0, 1.0, shadows);

  // 10. All 10 Drivable Vehicles with Realistic Cockpits!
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
    built.group.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    built.group.rotation.y = sp.yaw;
    root.add(built.group);
    vehicles.push({
      id: sp.id, type: sp.type, name: sp.name, group: built.group, wheels: built.wheels, rotors: built.rotors,
      steeringWheel: built.steeringWheel, damageSmoke: built.damageSmoke,
      position: new THREE.Vector3(sp.pos[0], sp.pos[1], sp.pos[2]),
      yaw: sp.yaw, speed: 0, maxSpeed: sp.maxSpeed, accel: sp.accel, turnRate: sp.turnRate,
      hp: sp.hp, maxHp: sp.hp, isAircraft: Boolean(sp.isAir), isWatercraft: Boolean(sp.isWater),
      isAmphibious: Boolean(sp.isAmphib), seatHeight: sp.seatH, cockpitOffsetZ: -0.35,
    });
  }

  // 11. 12 Collectible Supply Caches + 3 Hidden Discoverable Locations
  const cachePoints: Array<[number, number, WorldSupplyCache['kind']]> = [
    [-26, -24, 'ammo'], [24, 10, 'coins'], [128, -104, 'medkit'], [162, -138, 'coins'],
    [-138, -110, 'ammo'], [-156, -136, 'coins'], [136, 114, 'medkit'], [166, 146, 'coins'],
    [-132, 110, 'ammo'], [0, -182, 'coins'], [0, 116, 'medkit'], [212, 12, 'coins'],
  ];
  cachePoints.forEach(([cx, cz, kind], i) => {
    const g = new THREE.Group();
    const col = kind === 'medkit' ? 0x10b981 : kind === 'coins' ? 0xfacc15 : 0x38bdf8;
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.55, 0.85), matCamo);
    crate.position.y = 0.32;
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.28), new THREE.MeshBasicMaterial({ color: col }));
    beacon.position.y = 1.05;
    g.add(crate, beacon);
    g.position.set(cx, 0, cz);
    root.add(g);
    caches.push({ id: `cache_${i}`, mesh: g, position: new THREE.Vector3(cx, 0.5, cz), kind, collected: false });
  });

  const hiddenLocations: HiddenLocation[] = [
    { id: 'hidden_canyon_bunker', name: 'Hidden Canyon Syndicate Vault', position: new THREE.Vector3(212, 0, 12), radius: 18, rewardCoins: 150, rewardDiamonds: 5, discovered: false },
    { id: 'hidden_alpine_radome', name: 'Secret Alpine Summit Radome', position: new THREE.Vector3(0, 0, -202), radius: 22, rewardCoins: 180, rewardDiamonds: 8, discovered: false },
    { id: 'hidden_harbor_island', name: 'Sunken Waterfront Supply Point', position: new THREE.Vector3(-42, 0, 186), radius: 20, rewardCoins: 160, rewardDiamonds: 6, discovered: false },
  ];

  // 12. Mission Command NPC in Central Plaza (Real Rigged Human Operator + Tactical Helmet Command Plinth)
  const missionNpcPos = new THREE.Vector3(-8, 0, -12);
  const missionNpcMesh = new THREE.Group();
  const npcBody = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 1.5, 10), matCamo);
  npcBody.position.y = 0.78;
  const npcHead = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshStandardMaterial({ color: 0xc58f68 }));
  npcHead.position.y = 1.68;
  const npcBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  npcBeacon.position.y = 2.38;
  missionNpcMesh.add(npcBody, npcHead, npcBeacon);
  missionNpcMesh.position.copy(missionNpcPos);
  root.add(missionNpcMesh);

  assetManager.loadCharacterRig('recon_agent', shadows).then((rig) => {
    if (!rig) return;
    npcBody.visible = false;
    npcHead.visible = false;
    missionNpcMesh.add(rig.group);
  }).catch(() => { /* keep fallback */ });

  // HQ Tactical Helmet Display Plinth beside Mission Commander
  const helmetPlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 1.05, 12), matSteel);
  helmetPlinth.position.set(-6.4, 0.52, -12);
  root.add(helmetPlinth);
  assetManager.loadShowcaseGlb('tactical_helmet', shadows).then((helmetGlb) => {
    if (!helmetGlb) return;
    helmetGlb.scale.setScalar(0.32);
    helmetGlb.position.set(-6.4, 1.38, -12);
    root.add(helmetGlb);
  }).catch(() => { /* keep plinth */ });

  // 13. Weather Rain / Snow Particle System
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

  const isInWater = (x: number, z: number): boolean =>
    x >= waterBounds.minX && x <= waterBounds.maxX && z >= waterBounds.minZ && z <= waterBounds.maxZ;

  return {
    root, colliders, doors, vehicles, caches, hiddenLocations, zones: OPEN_WORLD_ZONES,
    missionNpcPos, missionNpcMesh, waterBounds, rainPoints,
    worldRadius: 260, // Full 520m × 520m explorable world!
    getZoneAt, isInWater,
  };
}
