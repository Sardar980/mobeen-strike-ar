// Mobeen Strike AR — Three.js PBR 3D Model Factory
// Created & Developed by Sardar Mobeen
// Builds genuine multi-mesh PBR 3D models for all 13 weapons (Viper Pistol, Gaper, Onyx, primaries),
// first-person tactical hands, 3D drones, 3D multi-phase bosses, and armored military characters.

import * as THREE from 'three';
import { CHARACTERS, getWeaponById, RARITY_META } from '../data/catalog';
import type { CharacterId, EnemyType, WeaponCustomization, WeaponId } from '../types/game';

function createMetallicGridTexture(accentHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#0e172a';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 128; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.35;
  ctx.strokeRect(4, 4, 120, 120);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function buildWeapon3D(
  weaponId: WeaponId,
  custom?: Partial<WeaponCustomization>,
  includeHands = false
): { group: THREE.Group; energyMats: THREE.MeshStandardMaterial[]; muzzlePos: THREE.Vector3 } {
  const def = getWeaponById(weaponId);
  const group = new THREE.Group();
  const energyMats: THREE.MeshStandardMaterial[] = [];

  const bodyColor = custom?.primaryColor || def.bodyColor;
  const energyColor = custom?.energyColor || def.beamColor;
  const rarityGlow = RARITY_META[def.rarity].color;

  const metalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(bodyColor),
    metalness: 0.78,
    roughness: 0.28,
    map: custom?.animatedFinish === 'holo_grid' ? createMetallicGridTexture(energyColor) : null,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0b1120,
    metalness: 0.65,
    roughness: 0.45,
  });

  const energyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(energyColor),
    emissive: new THREE.Color(energyColor),
    emissiveIntensity: 1.6,
    metalness: 0.2,
    roughness: 0.15,
  });
  energyMats.push(energyMat);

  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(rarityGlow),
    emissive: new THREE.Color(rarityGlow),
    emissiveIntensity: 0.55,
    metalness: 0.85,
    roughness: 0.2,
  });

  const buildUnit = (xOffset = 0) => {
    const unit = new THREE.Group();
    unit.position.x = xOffset;

    const shape = def.modelShape;
    const isPistol = shape === 'pistol' || shape === 'heavy_pistol';
    const isLong = shape === 'sniper' || shape === 'rifle' || shape === 'cannon';
    const barrelLen =
      shape === 'sniper' ? 1.55 : shape === 'cannon' ? 1.25 : shape === 'rifle' ? 1.15 : shape === 'shotgun' ? 0.95 : shape === 'smg' ? 0.78 : shape === 'heavy_pistol' ? 0.68 : 0.56;
    const bodyHeight = shape === 'cannon' ? 0.3 : shape === 'shotgun' ? 0.22 : isPistol ? 0.16 : 0.2;
    const bodyWidth = shape === 'cannon' ? 0.26 : shape === 'heavy_pistol' ? 0.13 : isPistol ? 0.1 : 0.16;

    // Main receiver chassis
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth, bodyHeight, barrelLen), metalMat);
    receiver.position.set(0, 0, -barrelLen * 0.15);
    unit.add(receiver);

    // Top tactical Picatinny/magnetic rail
    const topRail = new THREE.Mesh(
      new THREE.BoxGeometry(bodyWidth * 0.65, 0.04, barrelLen * 0.82),
      darkTrimMat
    );
    topRail.position.set(0, bodyHeight * 0.5 + 0.02, -barrelLen * 0.12);
    unit.add(topRail);

    // Glowing plasma rails on left & right sides
    const railGeo = new THREE.BoxGeometry(bodyWidth + 0.018, 0.035, barrelLen * 0.76);
    const plasmaRail = new THREE.Mesh(railGeo, energyMat);
    plasmaRail.position.set(0, 0.015, -barrelLen * 0.2);
    unit.add(plasmaRail);

    // Cylindrical emitter barrel + muzzle ring
    const barrelRadius = shape === 'cannon' ? 0.095 : shape === 'shotgun' ? 0.065 : isPistol ? 0.036 : 0.048;
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelRadius, barrelRadius * 1.1, barrelLen * 0.55, 12),
      darkTrimMat
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.02, -barrelLen * 0.68);
    unit.add(barrel);

    const muzzleRing = new THREE.Mesh(
      new THREE.TorusGeometry(barrelRadius * 1.15, 0.016, 8, 16),
      energyMat
    );
    muzzleRing.position.set(0, 0.02, -barrelLen * 0.96);
    unit.add(muzzleRing);

    // Ergonomic grip
    const grip = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth * 0.72, 0.28, 0.13), darkTrimMat);
    grip.position.set(0, -bodyHeight * 0.5 - 0.11, barrelLen * 0.18);
    grip.rotation.x = 0.28;
    unit.add(grip);

    // Energy cell magazine
    const cell = new THREE.Mesh(
      new THREE.BoxGeometry(bodyWidth * 0.55, isPistol ? 0.14 : 0.22, 0.11),
      accentMat
    );
    cell.position.set(0, -bodyHeight * 0.5 - 0.06, isPistol ? barrelLen * 0.18 : -barrelLen * 0.06);
    unit.add(cell);

    // Stock for rifles/snipers/heavy
    if (isLong || shape === 'shotgun') {
      const stock = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth * 0.7, bodyHeight * 0.82, 0.42), darkTrimMat);
      stock.position.set(0, -0.02, barrelLen * 0.5);
      unit.add(stock);
    }

    // Attachments: Optics Scope
    if (custom?.optics || shape === 'sniper') {
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.34, 12), darkTrimMat);
      scope.rotation.x = Math.PI / 2;
      scope.position.set(0, bodyHeight * 0.5 + 0.09, -barrelLen * 0.08);
      unit.add(scope);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.038, 12), energyMat);
      lens.position.set(0, bodyHeight * 0.5 + 0.09, -barrelLen * 0.08 - 0.172);
      lens.rotation.y = Math.PI;
      unit.add(lens);
    }

    // Attachments: Overcharged Energy Core Coil
    if (custom?.energyCore || def.rarity === 'legendary' || def.rarity === 'mythic') {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(bodyWidth * 0.55, 0.018, 8, 16), energyMat);
      coil.position.set(0, 0.01, -barrelLen * 0.35);
      unit.add(coil);
    }

    // Attachments: Cooling Vent Fins
    if (custom?.coolingVent) {
      for (let i = 0; i < 3; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(bodyWidth + 0.05, 0.015, 0.04), accentMat);
        fin.position.set(0, bodyHeight * 0.35, -barrelLen * (0.28 + i * 0.12));
        unit.add(fin);
      }
    }

    // Optional First-Person Tactical Armored Hand & Forearm
    if (includeHands) {
      const gloveMat = new THREE.MeshStandardMaterial({ color: 0x162033, metalness: 0.4, roughness: 0.65 });
      const cuffMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.35 });
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.18), gloveMat);
      hand.position.set(0, -bodyHeight * 0.5 - 0.12, barrelLen * 0.22);
      unit.add(hand);
      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.52, 10), cuffMat);
      forearm.rotation.x = Math.PI * 0.42;
      forearm.position.set(0.04, -bodyHeight * 0.5 - 0.24, barrelLen * 0.48);
      unit.add(forearm);
      const wristLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.12), energyMat);
      wristLed.position.set(0.02, -bodyHeight * 0.5 - 0.12, barrelLen * 0.36);
      unit.add(wristLed);
    }

    return { unit, barrelLen };
  };

  let muzzleZ = -0.7;
  if (def.modelShape === 'dual') {
    const l = buildUnit(-0.26);
    const r = buildUnit(0.26);
    group.add(l.unit, r.unit);
    muzzleZ = -l.barrelLen;
  } else {
    const single = buildUnit(0);
    group.add(single.unit);
    muzzleZ = -single.barrelLen;
  }

  return { group, energyMats, muzzlePos: new THREE.Vector3(0, 0.02, muzzleZ) };
}

export function buildDrone3D(
  type: EnemyType,
  colorHex: string,
  isBoss = false
): { group: THREE.Group; coreMesh: THREE.Mesh; shieldMesh?: THREE.Mesh; ringMesh?: THREE.Mesh } {
  const group = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: isBoss ? 0x141828 : 0x18243a,
    metalness: 0.82,
    roughness: 0.26,
  });
  const accentColor = new THREE.Color(colorHex);
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.25,
    metalness: 0.4,
    roughness: 0.2,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xfacc15,
    emissiveIntensity: 1.8,
  });

  const scale = isBoss ? 1.85 : type === 'heavy_shield_drone' ? 1.25 : 1.0;

  let coreMesh: THREE.Mesh;
  let shieldMesh: THREE.Mesh | undefined;
  let ringMesh: THREE.Mesh | undefined;

  if (type === 'virtual_opponent') {
    // 3D Armored Futuristic Opponent Operator
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.78, 0.34), hullMat);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), hullMat);
    head.position.y = 0.56;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.22), accentMat);
    visor.position.set(0, 0.58, 0.12);
    coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), coreMat);
    coreMesh.position.set(0, 0.12, 0.2);
    const pauldronL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.36), accentMat);
    pauldronL.position.set(-0.44, 0.28, 0);
    const pauldronR = pauldronL.clone();
    pauldronR.position.x = 0.44;
    group.add(torso, head, visor, coreMesh, pauldronL, pauldronR);
  } else {
    // Futuristic Armored Combat Drone Chassis
    const hullGeo = isBoss
      ? new THREE.OctahedronGeometry(0.62, 1)
      : type === 'stealth_assassin'
      ? new THREE.ConeGeometry(0.55, 0.9, 4)
      : new THREE.IcosahedronGeometry(0.45, 1);
    const hull = new THREE.Mesh(hullGeo, hullMat);
    if (type === 'stealth_assassin') hull.rotation.x = Math.PI / 2;
    group.add(hull);

    // Armored wings / thruster pods
    const wingGeo = new THREE.BoxGeometry(isBoss ? 1.9 : 1.35, 0.09, 0.34);
    const wings = new THREE.Mesh(wingGeo, hullMat);
    group.add(wings);

    // Glowing wingtip thrusters
    for (const sx of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.32, 10), accentMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sx * (isBoss ? 0.92 : 0.66), 0, 0.05);
      group.add(pod);
    }

    // Rotating tactical energy ring
    ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(isBoss ? 0.95 : 0.58, isBoss ? 0.045 : 0.028, 8, 24),
      accentMat
    );
    group.add(ringMesh);

    // Glowing central precision core weakpoint
    coreMesh = new THREE.Mesh(new THREE.SphereGeometry(isBoss ? 0.24 : 0.16, 12, 12), coreMat);
    coreMesh.position.z = isBoss ? 0.48 : 0.32;
    group.add(coreMesh);

    // Translucent 3D Energy Shield Sphere for shielded drones & bosses
    if (isBoss || type === 'heavy_shield_drone' || type === 'emp_disruptor') {
      const shieldMat = new THREE.MeshStandardMaterial({
        color: 0x00f0ff,
        emissive: 0x00f0ff,
        emissiveIntensity: 0.65,
        transparent: true,
        opacity: 0.24,
        wireframe: true,
      });
      shieldMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(isBoss ? 1.15 : 0.72, 1), shieldMat);
      group.add(shieldMesh);
    }
  }

  group.scale.setScalar(scale);
  return { group, coreMesh, shieldMesh, ringMesh };
}

export function buildCharacter3D(
  characterId: CharacterId,
  armorAccentHex: string,
  equippedWeaponId: WeaponId
): THREE.Group {
  const def = CHARACTERS.find((c) => c.id === characterId) || CHARACTERS[0];
  const group = new THREE.Group();

  const armorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(def.primaryColor),
    metalness: 0.78,
    roughness: 0.28,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x0a101f,
    metalness: 0.5,
    roughness: 0.55,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(armorAccentHex || def.visorColor),
    emissive: new THREE.Color(armorAccentHex || def.visorColor),
    emissiveIntensity: 1.5,
  });

  // Legs & Boots
  for (const sx of [-0.18, 0.18]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.85, 10), darkMat);
    leg.position.set(sx, 0.42, 0);
    const knee = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.18), armorMat);
    knee.position.set(sx, 0.46, 0.05);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.28), armorMat);
    boot.position.set(sx, 0.07, 0.05);
    group.add(leg, knee, boot);
  }

  // Armored Torso & Chest Reactor
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.7, 0.32), armorMat);
  torso.position.set(0, 1.18, 0);
  const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), glowMat);
  chestCore.position.set(0, 1.24, 0.17);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.1, 0.34), darkMat);
  belt.position.set(0, 0.84, 0);
  group.add(torso, chestCore, belt);

  // Shoulders & Arms
  for (const sx of [-1, 1]) {
    const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.34), armorMat);
    pauldron.position.set(sx * 0.41, 1.42, 0);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.36), glowMat);
    trim.position.set(sx * 0.41, 1.5, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.56, 10), darkMat);
    arm.position.set(sx * 0.42, 1.1, sx === 1 ? 0.14 : 0);
    if (sx === 1) arm.rotation.x = -0.65;
    group.add(pauldron, trim, arm);
  }

  // Helmet + Glowing Tactical Visor
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 16), armorMat);
  helmet.position.set(0, 1.72, 0);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.095, 0.2), glowMat);
  visor.position.set(0, 1.74, 0.12);
  group.add(helmet, visor);

  // Equipped 3D weapon held in right hand
  const { group: weapon } = buildWeapon3D(equippedWeaponId);
  weapon.scale.setScalar(0.75);
  weapon.position.set(0.38, 1.05, 0.42);
  weapon.rotation.set(0.08, -0.22, 0);
  group.add(weapon);

  return group;
}
