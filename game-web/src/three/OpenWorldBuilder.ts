// Mobeen Strike AR — Large 260m × 260m Seamless 3D Open World Frontier + 7 Drivable Vehicles
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production

import * as THREE from 'three';
import type { VehicleType } from '../types/game';
import { getAsphaltTexture, getConcreteTexture, getSteelPlateTexture } from './PbrMaterials';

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
  seatHeight: number;
}

export interface WorldSupplyCache {
  id: string;
  mesh: THREE.Group;
  position: THREE.Vector3;
  kind: 'ammo' | 'medkit' | 'coins';
  collected: boolean;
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
  { name: 'CENTRAL CITY PLAZA', centerX: 0, centerZ: 0, radius: 44, color: '#38bdf8' },
  { name: 'MILITARY AIRBASE', centerX: 78, centerZ: -64, radius: 52, color: '#facc15' },
  { name: 'INDUSTRIAL WAREHOUSES', centerX: -74, centerZ: -58, radius: 48, color: '#f97316' },
  { name: 'DESERT OUTPOST FOB', centerX: 74, centerZ: 68, radius: 50, color: '#eab308' },
  { name: 'PINE FOREST VILLAGE', centerX: -76, centerZ: 64, radius: 52, color: '#22c55e' },
  { name: 'AZURE LAKE BASIN', centerX: 0, centerZ: 78, radius: 42, color: '#06b6d4' },
];

function buildVehicleMesh(type: VehicleType, primaryHex: string, accentHex: string): {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  rotors: THREE.Object3D[];
} {
  const g = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const rotors: THREE.Object3D[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(primaryHex), metalness: 0.55, roughness: 0.35 });
  const accentMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(accentHex), metalness: 0.72, roughness: 0.3 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x161a20, metalness: 0.8, roughness: 0.35 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, metalness: 0.9, roughness: 0.1, transparent: true, opacity: 0.58 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.9, metalness: 0.08 });
  const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  const addWheel = (x: number, y: number, z: number, r = 0.42, w = 0.28) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 14), tireMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, y, z);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 8), accentMat);
    wheel.add(rim);
    g.add(wheel);
    wheels.push(wheel);
  };

  if (type === 'recon_heli') {
    const fuselage = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 4.4), bodyMat);
    fuselage.position.set(0, 1.45, 0);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.05, 1.5), glassMat);
    nose.position.set(0, 1.42, -2.55);
    const tailBoom = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 3.8), bodyMat);
    tailBoom.position.set(0, 1.65, 3.6);
    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.35, 0.7), accentMat);
    tailFin.position.set(0, 2.2, 5.25);
    for (const sx of [-1.05, 1.05]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.8, 8), darkSteel);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(sx, 0.15, -0.2);
      g.add(skid);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.6, 10), darkSteel);
    mast.position.set(0, 2.4, 0);
    const mainRotor = new THREE.Group();
    mainRotor.position.set(0, 2.72, 0);
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.05, 0.24), darkSteel);
    const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 7.2), darkSteel);
    mainRotor.add(blade1, blade2);
    const tailRotor = new THREE.Group();
    tailRotor.position.set(0.28, 2.35, 5.25);
    const tb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.25, 0.12), darkSteel);
    tailRotor.add(tb);
    g.add(fuselage, nose, tailBoom, tailFin, mast, mainRotor, tailRotor);
    rotors.push(mainRotor, tailRotor);
  } else if (type === 'patrol_boat') {
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 5.6), bodyMat);
    hull.position.set(0, 0.48, 0);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.55, 2.1, 4), bodyMat);
    bow.rotation.x = -Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.position.set(0, 0.55, -3.75);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.95, 1.9), accentMat);
    cabin.position.set(0, 1.28, 0.35);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.52, 0.12), glassMat);
    windshield.position.set(0, 1.4, -0.62);
    const outboard = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.72, 0.5), darkSteel);
    outboard.position.set(0, 0.62, 2.95);
    g.add(hull, bow, cabin, windshield, outboard);
  } else if (type === 'combat_moto') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.62, 1.95), bodyMat);
    frame.position.set(0, 0.72, 0);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.85), darkSteel);
    seat.position.set(0, 1.06, 0.25);
    const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.86, 8), darkSteel);
    handlebar.rotation.z = Math.PI / 2;
    handlebar.position.set(0, 1.18, -0.72);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.1), headlightMat);
    hl.position.set(0, 0.98, -1.02);
    g.add(frame, seat, handlebar, hl);
    addWheel(0, 0.38, -0.82, 0.38, 0.18);
    addWheel(0, 0.38, 0.82, 0.38, 0.2);
  } else if (type === 'sports_car') {
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.62, 4.45), bodyMat);
    chassis.position.set(0, 0.56, 0);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.55, 2.05), glassMat);
    cabin.position.set(0, 1.06, 0.15);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.1, 1.55), bodyMat);
    roof.position.set(0, 1.36, 0.2);
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.08, 0.35), accentMat);
    spoiler.position.set(0, 1.08, 2.05);
    const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.1), headlightMat);
    hlL.position.set(-0.68, 0.64, -2.23);
    const hlR = hlL.clone();
    hlR.position.x = 0.68;
    const tl = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 0.08), tailMat);
    tl.position.set(0, 0.68, 2.23);
    g.add(chassis, cabin, roof, spoiler, hlL, hlR, tl);
    addWheel(-1.02, 0.36, -1.35, 0.36, 0.26);
    addWheel(1.02, 0.36, -1.35, 0.36, 0.26);
    addWheel(-1.02, 0.36, 1.35, 0.36, 0.28);
    addWheel(1.02, 0.36, 1.35, 0.36, 0.28);
  } else if (type === 'cargo_truck') {
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.9, 2.1), bodyMat);
    cab.position.set(0, 1.55, -2.1);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.72, 0.12), glassMat);
    windshield.position.set(0, 1.88, -3.16);
    const cargoBed = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.15, 4.4), accentMat);
    cargoBed.position.set(0, 1.78, 1.25);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.45, 6.5), darkSteel);
    frame.position.set(0, 0.62, 0.1);
    g.add(cab, windshield, cargoBed, frame);
    addWheel(-1.25, 0.52, -2.1, 0.52, 0.36);
    addWheel(1.25, 0.52, -2.1, 0.52, 0.36);
    addWheel(-1.25, 0.52, 0.9, 0.52, 0.36);
    addWheel(1.25, 0.52, 0.9, 0.52, 0.36);
    addWheel(-1.25, 0.52, 2.35, 0.52, 0.36);
    addWheel(1.25, 0.52, 2.35, 0.52, 0.36);
  } else {
    // Military Jeep or Armored SUV
    const isSuv = type === 'armored_suv';
    const body = new THREE.Mesh(new THREE.BoxGeometry(isSuv ? 2.25 : 2.05, isSuv ? 0.96 : 0.82, isSuv ? 4.8 : 4.25), bodyMat);
    body.position.set(0, 0.86, 0);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(isSuv ? 2.05 : 1.82, 0.82, isSuv ? 2.75 : 2.05), isSuv ? accentMat : darkSteel);
    cabin.position.set(0, 1.65, isSuv ? 0.25 : 0.35);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.58, 0.1), glassMat);
    windshield.position.set(0, 1.64, isSuv ? -1.14 : -0.68);
    const bullbar = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.2), darkSteel);
    bullbar.position.set(0, 0.78, isSuv ? -2.48 : -2.22);
    const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.1), headlightMat);
    hlL.position.set(-0.72, 0.94, isSuv ? -2.42 : -2.14);
    const hlR = hlL.clone();
    hlR.position.x = 0.72;
    g.add(body, cabin, windshield, bullbar, hlL, hlR);
    const wx = isSuv ? 1.12 : 1.04;
    const wz = isSuv ? 1.52 : 1.38;
    addWheel(-wx, 0.46, -wz, 0.46, 0.34);
    addWheel(wx, 0.46, -wz, 0.46, 0.34);
    addWheel(-wx, 0.46, wz, 0.46, 0.34);
    addWheel(wx, 0.46, wz, 0.46, 0.34);
  }

  return { group: g, wheels, rotors };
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

  const asphaltTex = getAsphaltTexture(18);
  const concreteTex = getConcreteTexture('#586270', 4);
  const desertTex = getConcreteTexture('#a99268', 5);
  const steelTex = getSteelPlateTexture(6);

  const addCollider = (cx: number, cz: number, sx: number, sz: number, height: number) => {
    colliders.push({
      minX: cx - sx / 2,
      maxX: cx + sx / 2,
      minZ: cz - sz / 2,
      maxZ: cz + sz / 2,
      maxY: height,
    });
  };

  // 1. Massive 260m × 260m Multi-Biome Base Ground + Road Network
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(268, 268),
    new THREE.MeshStandardMaterial({ map: asphaltTex, color: 0x3b453c, roughness: 0.92, metalness: 0.04 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = shadows;
  root.add(ground);

  // Biome Surface Patches (Desert SE, Pine Forest SW, Military Airbase NE, Industrial NW)
  const addBiomePatch = (x: number, z: number, w: number, d: number, color: number, tex: THREE.Texture) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ map: tex, color, roughness: 0.9, metalness: 0.05 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.02, z);
    m.receiveShadow = shadows;
    root.add(m);
  };
  addBiomePatch(74, 68, 108, 108, 0xb89f72, desertTex);
  addBiomePatch(-76, 64, 108, 108, 0x2d422c, desertTex);
  addBiomePatch(78, -64, 112, 108, 0x363d46, asphaltTex);
  addBiomePatch(-74, -58, 106, 106, 0x42474e, concreteTex);

  // Paved Cross-Highway & Perimeter Ring Roads
  const roadMat = new THREE.MeshStandardMaterial({ map: asphaltTex, color: 0x2a2f36, roughness: 0.85 });
  const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(14, 240), roadMat);
  roadNS.rotation.x = -Math.PI / 2;
  roadNS.position.set(0, 0.04, 0);
  const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(240, 14), roadMat);
  roadEW.rotation.x = -Math.PI / 2;
  roadEW.position.set(0, 0.045, 0);
  root.add(roadNS, roadEW);

  // Runway at Military Airbase (NE)
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(16, 86), new THREE.MeshStandardMaterial({ color: 0x1e2329, roughness: 0.88 }));
  runway.rotation.x = -Math.PI / 2;
  runway.position.set(92, 0.06, -64);
  root.add(runway);
  for (let rz = -100; rz <= -28; rz += 12) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 5.5), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(92, 0.075, rz);
    root.add(stripe);
  }

  // 2. Azure Lake & River Basin (Swimmable Water Zone!)
  const waterBounds = { minX: -34, maxX: 34, minZ: 46, maxZ: 108, surfaceY: 0.25 };
  const lakeMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(waterBounds.maxX - waterBounds.minX, waterBounds.maxZ - waterBounds.minZ),
    new THREE.MeshStandardMaterial({
      color: 0x0e7490,
      emissive: 0x083344,
      emissiveIntensity: 0.35,
      metalness: 0.82,
      roughness: 0.14,
      transparent: true,
      opacity: 0.84,
    })
  );
  lakeMesh.rotation.x = -Math.PI / 2;
  lakeMesh.position.set(0, waterBounds.surfaceY, 77);
  root.add(lakeMesh);

  // Wooden Pier Extending into Lake
  const pier = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 0.35, 14),
    new THREE.MeshStandardMaterial({ color: 0x6b4f34, roughness: 0.88 })
  );
  pier.position.set(0, 0.42, 49);
  root.add(pier);

  // 3. Enterable Buildings with Interactive Swinging Doors
  const wallMat = new THREE.MeshStandardMaterial({ map: concreteTex, color: 0x64707d, roughness: 0.82 });
  const roofMat = new THREE.MeshStandardMaterial({ map: steelTex, color: 0x262e38, roughness: 0.55, metalness: 0.45 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.32 });

  const buildEnterableBuilding = (
    id: string,
    label: string,
    cx: number,
    cz: number,
    w: number,
    d: number,
    h: number,
    accentHex: number
  ) => {
    const t = 0.55;
    const doorW = 2.6;
    const halfFront = (w - doorW) / 2;

    // Back wall
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), wallMat);
    back.position.set(cx, h / 2, cz - d / 2);
    back.castShadow = shadows;
    addCollider(cx, cz - d / 2, w, t, h);

    // Side walls
    const left = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    left.position.set(cx - w / 2, h / 2, cz);
    left.castShadow = shadows;
    addCollider(cx - w / 2, cz, t, d, h);

    const right = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), wallMat);
    right.position.set(cx + w / 2, h / 2, cz);
    right.castShadow = shadows;
    addCollider(cx + w / 2, cz, t, d, h);

    // Split front wall around doorway
    const frontL = new THREE.Mesh(new THREE.BoxGeometry(halfFront, h, t), wallMat);
    frontL.position.set(cx - (doorW / 2 + halfFront / 2), h / 2, cz + d / 2);
    addCollider(cx - (doorW / 2 + halfFront / 2), cz + d / 2, halfFront, t, h);

    const frontR = new THREE.Mesh(new THREE.BoxGeometry(halfFront, h, t), wallMat);
    frontR.position.set(cx + (doorW / 2 + halfFront / 2), h / 2, cz + d / 2);
    addCollider(cx + (doorW / 2 + halfFront / 2), cz + d / 2, halfFront, t, h);

    // Roof + accent sign bar
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.5, d + 0.6), roofMat);
    roof.position.set(cx, h + 0.25, cz);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(w * 0.65, 0.32, 0.2), new THREE.MeshBasicMaterial({ color: accentHex }));
    sign.position.set(cx, h - 0.5, cz + d / 2 + 0.38);

    // Interactive hinged door panel
    const doorPivot = new THREE.Group();
    doorPivot.position.set(cx - doorW / 2, 0, cz + d / 2);
    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.1, 3.1, 0.16), doorMat);
    doorPanel.position.set(doorW / 2, 1.55, 0);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.28), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    handle.position.set(doorW - 0.35, 1.35, 0);
    doorPivot.add(doorPanel, handle);

    root.add(back, left, right, frontL, frontR, roof, sign, doorPivot);
    doors.push({
      id,
      label,
      pivot: doorPivot,
      position: new THREE.Vector3(cx, 1.4, cz + d / 2),
      isOpen: false,
      openAngle: -Math.PI * 0.58,
      currentAngle: 0,
    });
  };

  // City Tactical HQ, Industrial Armory Warehouse & Desert Command Safehouse
  buildEnterableBuilding('door_city_hq', 'City Tactical HQ Door', -22, -18, 14, 12, 5.4, 0x38bdf8);
  buildEnterableBuilding('door_airbase_hangar', 'Airbase Control Hangar', 62, -52, 18, 14, 6.2, 0xfacc15);
  buildEnterableBuilding('door_industrial_bay', 'Industrial Supply Warehouse', -66, -48, 16, 13, 5.8, 0xf97316);
  buildEnterableBuilding('door_desert_fob', 'Desert Outpost Command', 66, 56, 14, 12, 4.8, 0xeab308);

  // City Skyscrapers & Towers (outer blocks around Central Plaza)
  const towerSpecs: Array<[number, number, number, number, number, number]> = [
    [24, -22, 11, 11, 18, 0x334155],
    [26, 16, 12, 10, 14, 0x3b4756],
    [-26, 20, 11, 11, 16, 0x2b3644],
    [52, -88, 7, 7, 22, 0x475569], // Airbase Control Tower
  ];
  for (const [tx, tz, tw, td, th, col] of towerSpecs) {
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(tw, th, td),
      new THREE.MeshStandardMaterial({ map: concreteTex, color: col, roughness: 0.78 })
    );
    b.position.set(tx, th / 2, tz);
    b.castShadow = shadows;
    b.receiveShadow = shadows;
    root.add(b);
    addCollider(tx, tz, tw, td, th);
  }

  // Pine Forest Trees & Mountain Village Cabins (SW Biome)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3423, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x1e4620, roughness: 0.85 });
  for (let i = 0; i < 28; i++) {
    const px = -42 - ((i * 23) % 72);
    const pz = 24 + ((i * 19) % 80);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 3.2, 7), trunkMat);
    trunk.position.set(px, 1.6, pz);
    const foliage = new THREE.Mesh(new THREE.ConeGeometry(2.3, 6.2, 7), leafMat);
    foliage.position.set(px, 5.2, pz);
    root.add(trunk, foliage);
    addCollider(px, pz, 1.1, 1.1, 4);
  }

  // 4. Spawn All 7 Drivable 3D Vehicles Across the Open World
  const vehicleSpawns: Array<{
    id: string;
    type: VehicleType;
    name: string;
    x: number;
    y: number;
    z: number;
    yaw: number;
    maxSpeed: number;
    accel: number;
    turnRate: number;
    maxHp: number;
    isAircraft: boolean;
    isWatercraft: boolean;
    seatHeight: number;
    color?: string;
  }> = [
    { id: 'veh_jeep', type: 'military_jeep', name: 'Military Recon Jeep', x: 9, y: 0, z: -8, yaw: 0, maxSpeed: 22, accel: 16, turnRate: 2.1, maxHp: 320, isAircraft: false, isWatercraft: false, seatHeight: 1.6 },
    { id: 'veh_suv', type: 'armored_suv', name: 'Armored Tactical SUV', x: -11, y: 0, z: 11, yaw: Math.PI * 0.5, maxSpeed: 20, accel: 14, turnRate: 1.85, maxHp: 460, isAircraft: false, isWatercraft: false, seatHeight: 1.75 },
    { id: 'veh_sports', type: 'sports_car', name: 'Interceptor Sports Car', x: 14, y: 0, z: 12, yaw: -Math.PI * 0.25, maxSpeed: 34, accel: 24, turnRate: 2.4, maxHp: 240, isAircraft: false, isWatercraft: false, seatHeight: 1.35, color: '#991b1b' },
    { id: 'veh_moto', type: 'combat_moto', name: 'Combat Dirt Motorcycle', x: -8, y: 0, z: -12, yaw: 0.4, maxSpeed: 29, accel: 25, turnRate: 2.8, maxHp: 170, isAircraft: false, isWatercraft: false, seatHeight: 1.4 },
    { id: 'veh_truck', type: 'cargo_truck', name: 'Heavy Supply Cargo Truck', x: -56, y: 0, z: -34, yaw: 0.2, maxSpeed: 15, accel: 9, turnRate: 1.35, maxHp: 620, isAircraft: false, isWatercraft: false, seatHeight: 2.15 },
    { id: 'veh_boat', type: 'patrol_boat', name: 'Tactical Patrol Speedboat', x: 4, y: 0.15, z: 59, yaw: Math.PI, maxSpeed: 24, accel: 16, turnRate: 2.2, maxHp: 300, isAircraft: false, isWatercraft: true, seatHeight: 1.55, color: '#1e3a5f' },
    { id: 'veh_heli', type: 'recon_heli', name: 'Recon Assault Helicopter', x: 76, y: 0, z: -48, yaw: -Math.PI * 0.5, maxSpeed: 32, accel: 18, turnRate: 1.9, maxHp: 500, isAircraft: true, isWatercraft: false, seatHeight: 1.9 },
  ];

  for (const sp of vehicleSpawns) {
    const built = buildVehicleMesh(sp.type, sp.color || vehicleSkinHex, vehicleAccentHex);
    built.group.position.set(sp.x, sp.y, sp.z);
    built.group.rotation.y = sp.yaw;
    root.add(built.group);
    vehicles.push({
      id: sp.id,
      type: sp.type,
      name: sp.name,
      group: built.group,
      wheels: built.wheels,
      rotors: built.rotors,
      position: new THREE.Vector3(sp.x, sp.y, sp.z),
      yaw: sp.yaw,
      speed: 0,
      maxSpeed: sp.maxSpeed,
      accel: sp.accel,
      turnRate: sp.turnRate,
      hp: sp.maxHp,
      maxHp: sp.maxHp,
      isAircraft: sp.isAircraft,
      isWatercraft: sp.isWatercraft,
      seatHeight: sp.seatHeight,
    });
  }

  // 5. Collectible Tactical Supply Caches (Auto-Pickup Ready!)
  const cacheSpecs: Array<[number, number, 'ammo' | 'medkit' | 'coins']> = [
    [-22, -18, 'ammo'],
    [16, -4, 'coins'],
    [-16, 16, 'medkit'],
    [62, -52, 'coins'],
    [-66, -48, 'ammo'],
    [66, 56, 'medkit'],
    [-58, 52, 'coins'],
    [0, 52, 'ammo'],
  ];
  cacheSpecs.forEach(([cx, cz, kind], idx) => {
    const cg = new THREE.Group();
    const col = kind === 'coins' ? 0xfacc15 : kind === 'medkit' ? 0x10b981 : 0x38bdf8;
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.65, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1e2631, metalness: 0.5, roughness: 0.4 })
    );
    crate.position.y = 0.38;
    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24),
      new THREE.MeshBasicMaterial({ color: col })
    );
    beacon.position.y = 1.15;
    cg.add(crate, beacon);
    cg.position.set(cx, 0, cz);
    root.add(cg);
    caches.push({ id: `cache_${idx}`, mesh: cg, position: new THREE.Vector3(cx, 0.5, cz), kind, collected: false });
  });

  // 6. Mission Command NPC at Central Plaza
  const missionNpcPos = new THREE.Vector3(-4, 0, -14);
  const missionNpcMesh = new THREE.Group();
  const npcBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.35, 10), new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.7 }));
  npcBody.position.y = 0.9;
  const npcHead = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), new THREE.MeshStandardMaterial({ color: 0xc58f68, roughness: 0.65 }));
  npcHead.position.y = 1.78;
  const npcHalo = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 8, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  npcHalo.rotation.x = Math.PI / 2;
  npcHalo.position.y = 2.28;
  missionNpcMesh.add(npcBody, npcHead, npcHalo);
  missionNpcMesh.position.copy(missionNpcPos);
  root.add(missionNpcMesh);

  // 7. Weather Rain Particle System (toggled cleanly in HUD)
  const rainCount = 650;
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 90;
    rainPos[i * 3 + 1] = Math.random() * 28;
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainPoints = new THREE.Points(
    rainGeo,
    new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.16, transparent: true, opacity: 0.55 })
  );
  rainPoints.visible = false;
  root.add(rainPoints);

  const getZoneAt = (x: number, z: number): string => {
    let best = OPEN_WORLD_ZONES[0];
    let bestDist = Infinity;
    for (const zn of OPEN_WORLD_ZONES) {
      const dist = Math.hypot(x - zn.centerX, z - zn.centerZ);
      if (dist < bestDist) {
        bestDist = dist;
        best = zn;
      }
    }
    return best.name;
  };

  const isInWater = (x: number, z: number): boolean =>
    x >= waterBounds.minX && x <= waterBounds.maxX && z >= waterBounds.minZ && z <= waterBounds.maxZ;

  return {
    root,
    colliders,
    doors,
    vehicles,
    caches,
    zones: OPEN_WORLD_ZONES,
    missionNpcPos,
    missionNpcMesh,
    waterBounds,
    rainPoints,
    worldRadius: 126,
    getZoneAt,
    isInWater,
  };
}
