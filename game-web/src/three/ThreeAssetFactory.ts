// Mobeen Strike AR — Realistic Tactical 3D Weapons, First-Person Hands, Operators & Combat Drones
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production
// Replaces blocky primitives with multi-component realistic PBR military proportions, Picatinny rail teeth,
// perforated handguards, animated recoiling bolt/slide, detachable reload magazines, reflex/sniper optics,
// gloved first-person arms, and FAST-helmet + MOLLE plate-carrier tactical operators.

import * as THREE from 'three';
import { CHARACTERS, getWeaponById, RARITY_META } from '../data/catalog';
import type { CharacterId, EnemyType, WeaponCustomization, WeaponId } from '../types/game';
import {
  getBrushedMetalBump,
  getPolymerGripBump,
  getSteelPlateTexture,
  getTacticalFabricTexture,
} from './PbrMaterials';

export interface BuiltWeapon3D {
  group: THREE.Group;
  energyMats: THREE.MeshStandardMaterial[];
  muzzlePos: THREE.Vector3;
  boltGroup: THREE.Group;
  magazineGroup: THREE.Group;
}

function createHoloGridOverlay(accentHex: string): THREE.CanvasTexture {
  if (typeof document === 'undefined') return new THREE.CanvasTexture({} as HTMLCanvasElement);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#181e28';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.42;
  ctx.strokeRect(6, 6, 244, 244);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Builds a high-detail multi-part realistic 3D tactical weapon with:
 * - Upper & lower receivers, milled Picatinny rail teeth, ventilated M-LOK handguard
 * - Fluted outer barrel, compensator/muzzle brake, recoiling slide/bolt carrier
 * - Detachable animated magazine (`magazineGroup`) for realistic reload drop/snap-in
 * - Reflex/Holo sight or precision scope with tinted glass + glowing reticle dot
 * - Optional sculpted first-person tactical gloved hands & ripstop sleeved forearms
 */
export function buildWeapon3D(
  weaponId: WeaponId,
  custom?: Partial<WeaponCustomization>,
  includeHands = false
): BuiltWeapon3D {
  const def = getWeaponById(weaponId);
  const group = new THREE.Group();
  const energyMats: THREE.MeshStandardMaterial[] = [];
  const boltGroup = new THREE.Group();
  const magazineGroup = new THREE.Group();

  const bodyColor = custom?.primaryColor || def.bodyColor;
  const energyColor = custom?.energyColor || def.beamColor;
  const rarityHex = RARITY_META[def.rarity].color;

  const brushedBump = getBrushedMetalBump();
  const gripBump = getPolymerGripBump();

  // Realistic anodized gunmetal / Cerakote chassis material
  const receiverMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(bodyColor).lerp(new THREE.Color(0x2a313c), 0.35),
    metalness: 0.84,
    roughness: 0.28,
    bumpMap: brushedBump,
    bumpScale: 0.008,
    map: custom?.animatedFinish === 'holo_grid' ? createHoloGridOverlay(energyColor) : null,
  });

  // Matte parkerized steel for barrels, bolts, rails & iron sights
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e24,
    metalness: 0.88,
    roughness: 0.32,
    bumpMap: brushedBump,
    bumpScale: 0.006,
  });

  // Textured matte tactical polymer for grips, handguards, stocks & magazines
  const polymerMat = new THREE.MeshStandardMaterial({
    color: 0x16191e,
    metalness: 0.14,
    roughness: 0.78,
    bumpMap: gripBump,
    bumpScale: 0.014,
  });

  // Machined titanium/chrome accent for bolt carrier, trigger & precision dials
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x9aa4b2,
    metalness: 0.92,
    roughness: 0.22,
  });

  // Subtle futuristic energy emitter strip (tactical, never toy-like)
  const energyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(energyColor),
    emissive: new THREE.Color(energyColor),
    emissiveIntensity: 1.5,
    metalness: 0.25,
    roughness: 0.14,
  });
  energyMats.push(energyMat);

  // Subtle rarity trim
  const trimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(rarityHex),
    metalness: 0.85,
    roughness: 0.24,
  });

  const opticGlassMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: new THREE.Color(energyColor),
    emissiveIntensity: 0.35,
    metalness: 0.9,
    roughness: 0.08,
    transparent: true,
    opacity: 0.48,
  });

  const buildUnit = (xOffset = 0, attachAnimatedRefs = true) => {
    const unit = new THREE.Group();
    unit.position.x = xOffset;

    const shape = def.modelShape;
    const isPistol = shape === 'pistol' || shape === 'heavy_pistol';
    const isLong = shape === 'sniper' || shape === 'rifle' || shape === 'cannon';

    const recLen =
      shape === 'sniper' ? 0.62 : shape === 'cannon' ? 0.68 : shape === 'rifle' ? 0.54 : shape === 'shotgun' ? 0.52 : shape === 'smg' ? 0.44 : shape === 'heavy_pistol' ? 0.44 : 0.38;
    const handguardLen = isPistol ? 0.14 : shape === 'sniper' ? 0.62 : shape === 'rifle' ? 0.46 : shape === 'shotgun' ? 0.4 : shape === 'cannon' ? 0.52 : 0.3;
    const barrelExtra = shape === 'sniper' ? 0.45 : shape === 'cannon' ? 0.28 : shape === 'rifle' ? 0.24 : shape === 'shotgun' ? 0.18 : isPistol ? 0.08 : 0.14;
    const w = shape === 'cannon' ? 0.14 : isPistol ? 0.062 : 0.088;
    const h = shape === 'cannon' ? 0.17 : isPistol ? 0.095 : 0.125;

    // 1. Lower Receiver Frame (precision beveled proportions)
    const lowerRec = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, h * 0.55, recLen), polymerMat);
    lowerRec.position.set(0, -h * 0.2, 0.02);
    lowerRec.castShadow = true;
    unit.add(lowerRec);

    // 2. Upper Receiver / Slide (recoils on shot for pistols; bolt carrier recoils for rifles)
    const upperTarget = attachAnimatedRefs && isPistol ? boltGroup : unit;
    if (attachAnimatedRefs && isPistol) unit.add(boltGroup);

    const upperRec = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.56, recLen * 1.04), receiverMat);
    upperRec.position.set(0, h * 0.24, 0.01);
    upperRec.castShadow = true;
    upperTarget.add(upperRec);

    // Chamfered top ridge along upper receiver
    const upperCrown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.16, recLen * 0.98), darkSteelMat);
    upperCrown.position.set(0, h * 0.54, 0.01);
    upperTarget.add(upperCrown);

    // Ejection port & machined steel bolt carrier (for non-pistols)
    if (!isPistol) {
      if (attachAnimatedRefs) unit.add(boltGroup);
      const boltTarget = attachAnimatedRefs ? boltGroup : unit;
      const bolt = new THREE.Mesh(new THREE.BoxGeometry(w * 0.35, h * 0.32, 0.15), titaniumMat);
      bolt.position.set(w * 0.38, h * 0.22, -0.02);
      const chargeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.045, 8), darkSteelMat);
      chargeHandle.rotation.z = Math.PI / 2;
      chargeHandle.position.set(w * 0.58, h * 0.24, 0.06);
      boltTarget.add(bolt, chargeHandle);
    } else {
      // Pistol serrations on rear of slide
      for (let i = 0; i < 5; i++) {
        const ser = new THREE.Mesh(new THREE.BoxGeometry(w + 0.004, h * 0.36, 0.008), darkSteelMat);
        ser.position.set(0, h * 0.24, recLen * 0.24 + i * 0.016);
        upperTarget.add(ser);
      }
    }

    // 3. Ventilated M-LOK Handguard / Shroud (forward of receiver)
    const hgZ = -recLen * 0.5 - handguardLen * 0.5 + 0.02;
    if (!isPistol) {
      const hg = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, h * 0.88, handguardLen), darkSteelMat);
      hg.position.set(0, 0.005, hgZ);
      hg.castShadow = true;
      unit.add(hg);

      // Subtle glowing plasma cooling vents recessed along handguard sides
      const ventCount = shape === 'sniper' ? 5 : 4;
      for (let i = 0; i < ventCount; i++) {
        const vz = -recLen * 0.52 - 0.06 - i * (handguardLen / (ventCount + 0.4));
        const vent = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, 0.016, 0.042), energyMat);
        vent.position.set(0, 0.015, vz);
        unit.add(vent);
      }

      // Angled ergonomic foregrip under handguard
      const foregrip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.48, 0.095, 0.046), polymerMat);
      foregrip.position.set(0, -h * 0.56 - 0.025, hgZ - 0.02);
      foregrip.rotation.x = 0.22;
      unit.add(foregrip);
    } else {
      // Tactical under-barrel rail + mini energy coil strip
      const underRail = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.02, 0.14), darkSteelMat);
      underRail.position.set(0, -h * 0.5, -recLen * 0.28);
      const sideGlow = new THREE.Mesh(new THREE.BoxGeometry(w + 0.005, 0.012, recLen * 0.52), energyMat);
      sideGlow.position.set(0, 0.01, -recLen * 0.1);
      unit.add(underRail, sideGlow);
    }

    // 4. Precision Picatinny Top Rail Teeth
    const totalTopLen = isPistol ? recLen * 0.7 : recLen * 0.85 + handguardLen * 0.92;
    const railStartZ = recLen * 0.35;
    const teethCount = Math.min(18, Math.max(6, Math.floor(totalTopLen / 0.045)));
    for (let i = 0; i < teethCount; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(w * 0.52, 0.012, 0.02), darkSteelMat);
      tooth.position.set(0, h * 0.64, railStartZ - i * (totalTopLen / teethCount));
      unit.add(tooth);
    }

    // 5. Fluted Outer Barrel + Muzzle Brake / Compensator
    const barrelStartZ = isPistol ? -recLen * 0.45 : hgZ - handguardLen * 0.48;
    const barrelLenTotal = barrelExtra + 0.12;
    const barrelRadius = shape === 'cannon' ? 0.042 : shape === 'shotgun' ? 0.028 : isPistol ? 0.016 : 0.02;
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelRadius, barrelRadius * 1.08, barrelLenTotal, 14),
      darkSteelMat
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, h * 0.18, barrelStartZ - barrelLenTotal * 0.5);
    unit.add(barrel);

    // Muzzle brake / tactical compensator with ports + subtle energy accelerator ring
    const muzzleZ = barrelStartZ - barrelLenTotal;
    const brake = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelRadius * 1.42, barrelRadius * 1.25, 0.075, 8),
      darkSteelMat
    );
    brake.rotation.x = Math.PI / 2;
    brake.position.set(0, h * 0.18, muzzleZ - 0.02);
    const muzzleRing = new THREE.Mesh(
      new THREE.TorusGeometry(barrelRadius * 1.15, 0.006, 8, 16),
      energyMat
    );
    muzzleRing.position.set(0, h * 0.18, muzzleZ - 0.056);
    unit.add(brake, muzzleRing);

    // 6. Trigger Guard, Trigger & Textured Pistol Grip
    const guardBottom = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 0.014, 0.11), darkSteelMat);
    guardBottom.position.set(0, -h * 0.72, 0.07);
    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.045, 0.014), titaniumMat);
    trigger.position.set(0, -h * 0.56, 0.09);
    trigger.rotation.x = 0.25;

    const grip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.19, 0.078), polymerMat);
    grip.position.set(0, -h * 0.95, 0.18);
    grip.rotation.x = 0.3;
    const gripBase = new THREE.Mesh(new THREE.BoxGeometry(w * 0.84, 0.022, 0.088), trimMat);
    gripBase.position.set(0, -h * 1.56, 0.21);
    gripBase.rotation.x = 0.3;
    unit.add(guardBottom, trigger, grip, gripBase);

    // 7. Detachable Curved / Box Tactical Magazine (animated drop & snap-in on reload!)
    const magTarget = attachAnimatedRefs ? magazineGroup : unit;
    if (attachAnimatedRefs) unit.add(magazineGroup);

    const magH = shape === 'cannon' ? 0.24 : shape === 'smg' ? 0.22 : isPistol ? 0.15 : 0.21;
    const magW = w * 0.58;
    const magD = shape === 'shotgun' ? 0.09 : isPistol ? 0.055 : 0.075;
    const magMesh = new THREE.Mesh(new THREE.BoxGeometry(magW, magH, magD), darkSteelMat);
    magMesh.position.set(0, -h * 0.95, isPistol ? 0.18 : -0.04);
    magMesh.rotation.x = isPistol ? 0.3 : -0.14;
    const magChargeStripe = new THREE.Mesh(new THREE.BoxGeometry(magW + 0.004, magH * 0.55, 0.014), energyMat);
    magChargeStripe.position.set(0, -h * 0.95, (isPistol ? 0.18 : -0.04) + magD * 0.45);
    magChargeStripe.rotation.x = magMesh.rotation.x;
    magTarget.add(magMesh, magChargeStripe);

    // 8. Collapsible Tactical Buttstock (Rifles, SMGs, Shotguns, Snipers, Cannons)
    if (isLong || shape === 'shotgun' || shape === 'smg') {
      const bufferTube = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.28, 10), darkSteelMat);
      bufferTube.rotation.x = Math.PI / 2;
      bufferTube.position.set(0, h * 0.1, recLen * 0.5 + 0.13);

      const stockBody = new THREE.Mesh(new THREE.BoxGeometry(w * 0.68, h * 0.95, 0.22), polymerMat);
      stockBody.position.set(0, -0.01, recLen * 0.5 + 0.25);
      const buttPad = new THREE.Mesh(new THREE.BoxGeometry(w * 0.74, h * 1.05, 0.032), darkSteelMat);
      buttPad.position.set(0, -0.015, recLen * 0.5 + 0.36);
      unit.add(bufferTube, stockBody, buttPad);
    }

    // 9. Realistic Optics (Holographic Reflex Sight by default on rifles/SMGs; Precision Scope on sniper/optics attachment)
    if (custom?.optics || shape === 'sniper') {
      const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.3, 14), darkSteelMat);
      scopeTube.rotation.x = Math.PI / 2;
      scopeTube.position.set(0, h * 0.98, -0.04);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.028, 0.08, 14), darkSteelMat);
      bell.rotation.x = Math.PI / 2;
      bell.position.set(0, h * 0.98, -0.2);
      const mount1 = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.045, 0.026), titaniumMat);
      mount1.position.set(0, h * 0.72, -0.1);
      const mount2 = mount1.clone();
      mount2.position.z = 0.04;
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.034, 14), opticGlassMat);
      lens.position.set(0, h * 0.98, -0.242);
      lens.rotation.y = Math.PI;
      unit.add(scopeTube, bell, mount1, mount2, lens);
    } else {
      // Tactical Holo Reflex Sight with hood, translucent glass & glowing center dot
      const sightBase = new THREE.Mesh(new THREE.BoxGeometry(w * 0.76, 0.024, 0.11), darkSteelMat);
      sightBase.position.set(0, h * 0.72, 0.02);
      const hoodL = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.056, 0.075), darkSteelMat);
      hoodL.position.set(-w * 0.35, h * 0.98, 0.02);
      const hoodR = hoodL.clone();
      hoodR.position.x = w * 0.35;
      const hoodTop = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.01, 0.075), darkSteelMat);
      hoodTop.position.set(0, h * 1.22, 0.02);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.62, 0.044), opticGlassMat);
      glass.position.set(0, h * 0.98, 0.02);
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.005, 8), energyMat);
      dot.position.set(0, h * 0.98, 0.022);
      unit.add(sightBase, hoodL, hoodR, hoodTop, glass, dot);
    }

    // 10. Optional Tactical Attachments: Plasma Core Coil / Cryo Cooling Fins / Side Laser PEQ Module
    if (custom?.energyCore || def.rarity === 'legendary' || def.rarity === 'mythic') {
      const peq = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.028, 0.095), darkSteelMat);
      peq.position.set(w * 0.56, h * 0.25, hgZ);
      const laserDot = new THREE.Mesh(new THREE.CircleGeometry(0.008, 8), energyMat);
      laserDot.position.set(w * 0.56, h * 0.25, hgZ - 0.049);
      laserDot.rotation.y = Math.PI;
      unit.add(peq, laserDot);
    }
    if (custom?.coolingVent) {
      for (let i = 0; i < 4; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(w + 0.028, 0.01, 0.024), trimMat);
        fin.position.set(0, h * 0.42, hgZ + 0.08 - i * 0.065);
        unit.add(fin);
      }
    }

    // 11. Realistic Sculpted First-Person Tactical Gloved Hands & Ripstop Sleeved Forearms
    if (includeHands) {
      const sleeveTex = getTacticalFabricTexture('#232b29', '#141918');
      const sleeveMat = new THREE.MeshStandardMaterial({
        map: sleeveTex,
        metalness: 0.08,
        roughness: 0.85,
      });
      const gloveMat = new THREE.MeshStandardMaterial({
        color: 0x181c22,
        metalness: 0.16,
        roughness: 0.72,
        bumpMap: gripBump,
        bumpScale: 0.012,
      });
      const knuckleMat = new THREE.MeshStandardMaterial({
        color: 0x2b313a,
        metalness: 0.55,
        roughness: 0.42,
      });

      // Right trigger hand gripping pistol grip
      const rPalm = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.095, 0.1), gloveMat);
      rPalm.position.set(0.008, -h * 0.92, 0.2);
      const rKnuckles = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.032, 0.042), knuckleMat);
      rKnuckles.position.set(0.008, -h * 0.75, 0.16);
      const rForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.062, 0.46, 12), sleeveMat);
      rForearm.rotation.x = Math.PI * 0.44;
      rForearm.rotation.z = -0.14;
      rForearm.position.set(0.065, -h * 1.45, 0.44);
      const tacWatch = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.018, 0.042), darkSteelMat);
      tacWatch.position.set(0.032, -h * 1.08, 0.31);
      const watchScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.036, 0.026), energyMat);
      watchScreen.rotation.x = -Math.PI / 2;
      watchScreen.position.set(0.032, -h * 0.98, 0.31);
      unit.add(rPalm, rKnuckles, rForearm, tacWatch, watchScreen);

      // Left support hand cradling handguard on rifles/SMGs/shotguns
      if (!isPistol) {
        const lPalm = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.072, 0.11), gloveMat);
        lPalm.position.set(-0.02, -h * 0.65, hgZ + 0.02);
        const lForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.48, 12), sleeveMat);
        lForearm.rotation.x = Math.PI * 0.42;
        lForearm.rotation.z = 0.48;
        lForearm.position.set(-0.22, -h * 1.32, hgZ + 0.26);
        unit.add(lPalm, lForearm);
      }
    }

    return { unit, muzzleZ: muzzleZ - 0.06 };
  };

  let muzzleZ = -0.7;
  if (def.modelShape === 'dual') {
    const l = buildUnit(-0.22, false);
    const r = buildUnit(0.22, true);
    group.add(l.unit, r.unit);
    muzzleZ = r.muzzleZ;
  } else {
    const single = buildUnit(0, true);
    group.add(single.unit);
    muzzleZ = single.muzzleZ;
  }

  return { group, energyMats, muzzlePos: new THREE.Vector3(0, 0.02, muzzleZ), boltGroup, magazineGroup };
}

export interface CharacterOutfitOptions {
  gender?: 'male' | 'female';
  jacketColor?: string;
  pantColor?: string;
  bootColor?: string;
  maskColor?: string;
  backpackColor?: string;
}

/**
 * Builds a realistic tactical military 3D character operator with separately selectable:
 * - Male / Female athletic operator silhouette
 * - Tactical Jacket (torso + sleeves) & Combat Uniform Trousers + Boots
 * - FAST Ballistic Helmet, Comms Ear-Cups, NVG mount, Reflective Visor & Mask
 * - MOLLE Plate Carrier + Mag Pouches + Tactical Backpack + Equipped 3D Weapon
 */
export function buildCharacter3D(
  characterId: CharacterId,
  armorAccentHex: string,
  equippedWeaponId: WeaponId,
  outfit?: CharacterOutfitOptions
): THREE.Group {
  const def = CHARACTERS.find((c) => c.id === characterId) || CHARACTERS[0];
  const group = new THREE.Group();
  const isFemale = outfit?.gender === 'female';
  const torsoW = isFemale ? 0.38 : 0.44;
  const shoulderX = isFemale ? 0.265 : 0.3;

  const jacketTex = getTacticalFabricTexture(outfit?.jacketColor || '#3b4736', '#1b211a');
  const pantTex = getTacticalFabricTexture(outfit?.pantColor || '#2c342b', '#171b17');
  const brushedBump = getBrushedMetalBump();
  const gripBump = getPolymerGripBump();

  const jacketMat = new THREE.MeshStandardMaterial({
    map: jacketTex,
    metalness: 0.08,
    roughness: 0.84,
  });

  const uniformMat = new THREE.MeshStandardMaterial({
    map: pantTex,
    metalness: 0.06,
    roughness: 0.88,
  });

  const armorPlateMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(def.primaryColor).lerp(new THREE.Color(0x1f2630), 0.58),
    metalness: 0.68,
    roughness: 0.36,
    bumpMap: brushedBump,
    bumpScale: 0.008,
  });

  const vestMat = new THREE.MeshStandardMaterial({
    color: 0x1d2228,
    metalness: 0.18,
    roughness: 0.78,
    bumpMap: gripBump,
    bumpScale: 0.012,
  });

  const packMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(outfit?.backpackColor || '#2b3329'),
    metalness: 0.14,
    roughness: 0.82,
    bumpMap: gripBump,
    bumpScale: 0.01,
  });

  const maskMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(outfit?.maskColor || '#181b20'),
    metalness: 0.15,
    roughness: 0.76,
  });

  const bootMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(outfit?.bootColor || '#14161a'),
    metalness: 0.12,
    roughness: 0.82,
  });

  const visorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(armorAccentHex || def.visorColor),
    emissive: new THREE.Color(armorAccentHex || def.visorColor),
    emissiveIntensity: 0.48,
    metalness: 0.92,
    roughness: 0.12,
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x20262e,
    metalness: 0.85,
    roughness: 0.28,
  });

  // 1. Articulated Tactical Legs, Knee Pads, Drop-Leg Holster & Combat Boots
  for (const sx of [-0.15, 0.15]) {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.088 : 0.095, 0.08, 0.44, 12), uniformMat);
    thigh.position.set(sx, 0.66, 0);
    thigh.castShadow = true;

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.066, 0.4, 12), uniformMat);
    shin.position.set(sx, 0.28, -0.01);
    shin.castShadow = true;

    const kneePad = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.14, 0.088), armorPlateMat);
    kneePad.position.set(sx, 0.47, 0.066);

    const bootUpper = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.11, 0.24), bootMat);
    bootUpper.position.set(sx, 0.08, 0.03);
    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.035, 0.26), steelMat);
    bootSole.position.set(sx, 0.018, 0.035);

    group.add(thigh, shin, kneePad, bootUpper, bootSole);
  }
  const holster = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.18, 0.11), vestMat);
  holster.position.set(0.235, 0.64, 0.01);
  group.add(holster);

  // 2. Pelvis, Tactical Utility Belt & Pouches
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.39 : 0.42, 0.17, 0.24), uniformMat);
  pelvis.position.set(0, 0.88, 0);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.43 : 0.46, 0.075, 0.27), vestMat);
  belt.position.set(0, 0.94, 0);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 0.03), steelMat);
  buckle.position.set(0, 0.94, 0.145);
  group.add(pelvis, belt, buckle);

  // 3. Tactical Jacket Torso + Collar + MOLLE Ballistic Plate Carrier + Mag Pouches + Backpack
  const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.56, 0.25), jacketMat);
  torso.position.set(0, 1.24, 0);
  torso.castShadow = true;

  const jacketCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.135, 0.09, 12), jacketMat);
  jacketCollar.position.set(0, 1.52, 0);

  const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(torsoW * 0.82, 0.42, 0.075), armorPlateMat);
  frontPlate.position.set(0, 1.26, 0.14);
  const backPlate = new THREE.Mesh(new THREE.BoxGeometry(torsoW * 0.82, 0.44, 0.085), armorPlateMat);
  backPlate.position.set(0, 1.26, -0.14);
  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.38, 0.14), packMat);
  backpack.position.set(0, 1.27, -0.24);
  const packPouch = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.16, 0.06), vestMat);
  packPouch.position.set(0, 1.18, -0.32);

  for (const px of [-0.1, 0, 0.1]) {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.15, 0.052), vestMat);
    pouch.position.set(px, 1.13, 0.195);
    group.add(pouch);
  }

  const radio = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.13, 0.045), steelMat);
  radio.position.set(-0.16, 1.33, 0.165);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.36, 6), steelMat);
  antenna.position.set(-0.175, 1.54, 0.165);
  group.add(torso, jacketCollar, frontPlate, backPlate, backpack, packPouch, radio, antenna);

  // 4. Sculpted Tactical Jacket Sleeves, Shoulder Pads & Gloved Hands
  for (const sx of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.17, 0.21), armorPlateMat);
    shoulder.position.set(sx * shoulderX, 1.43, 0);
    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.064 : 0.072, 0.06, 0.3, 10), jacketMat);
    upperArm.position.set(sx * (shoulderX + 0.01), 1.24, 0.04);
    upperArm.rotation.x = -0.35;
    const foreArm = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.048, 0.28, 10), jacketMat);
    foreArm.position.set(sx * (shoulderX - 0.03), 1.1, sx === 1 ? 0.22 : 0.25);
    foreArm.rotation.x = -1.15;
    foreArm.rotation.z = sx * 0.24;
    const glove = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.074, 0.092), bootMat);
    glove.position.set(sx === 1 ? 0.185 : -0.05, 1.07, sx === 1 ? 0.36 : 0.44);
    group.add(shoulder, upperArm, foreArm, glove);
  }

  // 5. Head, Tactical Mask/Respirator, FAST Ballistic Helmet, Comms Ear-Cups & Ballistic Goggles
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.084, 0.11, 10), maskMat);
  neck.position.set(0, 1.56, 0);
  const headMask = new THREE.Mesh(new THREE.SphereGeometry(0.132, 16, 16), maskMat);
  headMask.position.set(0, 1.69, 0);
  const respirator = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.065, 0.07), steelMat);
  respirator.position.set(0, 1.635, 0.105);

  const helmetDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    armorPlateMat
  );
  helmetDome.position.set(0, 1.71, -0.005);
  helmetDome.castShadow = true;

  const nvgMount = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.065, 0.032), steelMat);
  nvgMount.position.set(0, 1.77, 0.155);

  for (const sx of [-1, 1]) {
    const earCup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.042, 12), steelMat);
    earCup.rotation.z = Math.PI / 2;
    earCup.position.set(sx * 0.15, 1.69, 0.0);
    group.add(earCup);
  }

  const goggleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.072, 0.08), steelMat);
  goggleFrame.position.set(0, 1.705, 0.105);
  const visorLens = new THREE.Mesh(new THREE.BoxGeometry(0.195, 0.054, 0.025), visorMat);
  visorLens.position.set(0, 1.705, 0.145);

  group.add(neck, headMask, respirator, helmetDome, nvgMount, goggleFrame, visorLens);

  // 6. Equipped Realistic 3D Weapon held at low-ready across chest
  const { group: weapon } = buildWeapon3D(equippedWeaponId);
  weapon.scale.setScalar(0.88);
  weapon.position.set(0.16, 1.09, 0.42);
  weapon.rotation.set(0.06, 0.62, 0.04);
  group.add(weapon);

  return group;
}

export interface BuiltDrone3D {
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  shieldMesh?: THREE.Mesh;
  ringMesh?: THREE.Mesh;
  rotors: THREE.Object3D[];
}

/**
 * Builds realistic multi-rotor tactical 3D UAV drones (Small Recon Quadcopter, Medium Tactical Surveillance/Attack Quadcopter,
 * Large Heavy Industrial Hexacopter & Boss UAV) with spinning propellers, brushless motors, landing skids, and camera gimbals,
 * OR realistic tactical 3D operators for multiplayer opponents.
 */
export function buildDrone3D(
  type: EnemyType,
  colorHex: string,
  isBoss = false
): BuiltDrone3D {
  const group = new THREE.Group();
  const rotors: THREE.Object3D[] = [];
  const accentColor = new THREE.Color(colorHex);

  // REALISTIC TACTICAL 3D OPPONENT OPERATOR (used for real multiplayer friends & tactical bots)
  if (type === 'virtual_opponent') {
    const op = buildCharacter3D('vanguard_ops', colorHex, 'vanguard_plasma');
    op.position.y = 0;
    op.scale.setScalar(1.0);
    // Invisible precision head-hitbox reference mesh for crisp headshot raycasts
    const coreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 10),
      new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.0 })
    );
    coreMesh.position.set(0, 1.7, 0.02);
    group.add(op, coreMesh);
    return { group, coreMesh, rotors };
  }

  // Realistic Carbon-Fiber & Brushed Aluminum Multi-Rotor UAV Materials
  const carbonMat = new THREE.MeshStandardMaterial({
    color: isBoss ? 0x181c24 : type === 'scout_drone' ? 0x262d36 : 0x1e242c,
    metalness: 0.55,
    roughness: 0.36,
    map: getSteelPlateTexture(1),
    bumpMap: getBrushedMetalBump(),
    bumpScale: 0.008,
  });
  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0x3b4450,
    metalness: 0.85,
    roughness: 0.28,
  });
  const motorMat = new THREE.MeshStandardMaterial({
    color: 0x12161c,
    metalness: 0.88,
    roughness: 0.25,
  });
  const rotorMat = new THREE.MeshStandardMaterial({
    color: 0x161a20,
    metalness: 0.4,
    roughness: 0.45,
    transparent: true,
    opacity: 0.88,
  });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x0b2538,
    emissive: accentColor,
    emissiveIntensity: 0.45,
    metalness: 0.95,
    roughness: 0.08,
  });
  const navRed = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const navGreen = new THREE.MeshBasicMaterial({ color: 0x22c55e });

  const isHex = isBoss || type === 'heavy_shield_drone';
  const armCount = isHex ? 6 : 4;
  const scale = isBoss ? 1.65 : type === 'heavy_shield_drone' ? 1.25 : type === 'scout_drone' ? 0.78 : 0.96;
  const armLength = isHex ? 0.74 : 0.58;

  // 1. Sleek Carbon-Fiber Central Avionics Fuselage & Top Battery/GPS Module
  const chassisMain = new THREE.Mesh(
    new THREE.BoxGeometry(isHex ? 0.62 : 0.44, isHex ? 0.22 : 0.16, isHex ? 0.72 : 0.54),
    carbonMat
  );
  chassisMain.castShadow = true;
  const batteryDeck = new THREE.Mesh(
    new THREE.BoxGeometry(isHex ? 0.46 : 0.32, 0.09, isHex ? 0.48 : 0.36),
    aluminumMat
  );
  batteryDeck.position.set(0, isHex ? 0.15 : 0.11, -0.02);
  const gpsMast = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.14, 8), motorMat);
  gpsMast.position.set(0, isHex ? 0.25 : 0.19, -0.08);
  const gpsPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 12), carbonMat);
  gpsPuck.position.set(0, isHex ? 0.32 : 0.26, -0.08);
  group.add(chassisMain, batteryDeck, gpsMast, gpsPuck);

  // 2. Multi-Rotor Tubular Carbon Arms, Brushless Motors, Guards & Animated Spinning Propellers
  for (let i = 0; i < armCount; i++) {
    const angle = (i / armCount) * Math.PI * 2 + (armCount === 4 ? Math.PI / 4 : 0);
    const dirX = Math.cos(angle);
    const dirZ = Math.sin(angle);

    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, armLength, 8), carbonMat);
    boom.rotation.z = Math.PI / 2;
    boom.rotation.y = -angle;
    boom.position.set(dirX * armLength * 0.52, 0.04, dirZ * armLength * 0.52);
    group.add(boom);

    const tipX = dirX * armLength;
    const tipZ = dirZ * armLength;

    // Brushless motor bell
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.075, 12), motorMat);
    motor.position.set(tipX, 0.075, tipZ);
    group.add(motor);

    // Subtle navigation LED under each arm tip (red port / green starboard)
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), dirX < 0 ? navRed : navGreen);
    led.position.set(tipX, 0.015, tipZ);
    group.add(led);

    // Protective carbon rotor shroud on tactical/heavy drones
    if (isHex || type === 'striker_drone' || type === 'emp_disruptor') {
      const guard = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 6, 18), aluminumMat);
      guard.rotation.x = Math.PI / 2;
      guard.position.set(tipX, 0.11, tipZ);
      group.add(guard);
    }

    // Animated Dual-Blade Propeller Assembly
    const rotorPivot = new THREE.Group();
    rotorPivot.position.set(tipX, 0.12, tipZ);
    const bladeA = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.008, 0.036), rotorMat);
    const bladeB = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.008, 0.42), rotorMat);
    const spinner = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.028, 8), aluminumMat);
    // Subtle high-speed rotor blur disc
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.21, 14),
      new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
    );
    disc.rotation.x = -Math.PI / 2;
    rotorPivot.add(bladeA, bladeB, spinner, disc);
    group.add(rotorPivot);
    rotors.push(rotorPivot);
  }

  // 3. Carbon Landing Skids
  for (const sx of [-1, 1]) {
    const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 6), motorMat);
    leg1.position.set(sx * (isHex ? 0.28 : 0.2), -0.18, 0.14);
    leg1.rotation.z = sx * 0.22;
    const leg2 = leg1.clone();
    leg2.position.z = -0.14;
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, isHex ? 0.64 : 0.48, 6), motorMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(sx * (isHex ? 0.31 : 0.23), -0.31, 0);
    group.add(leg1, leg2, skid);
  }

  // 4. Underslung 3-Axis Optical Camera Gimbal (Targetable Precision Core!) + Fictional Tactical Emitter Pod
  const gimbalBracket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), aluminumMat);
  gimbalBracket.position.set(0, -0.13, 0.18);
  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(isBoss ? 0.13 : 0.095, 14, 14), motorMat);
  coreMesh.position.set(0, -0.18, 0.24);
  const camLens = new THREE.Mesh(new THREE.CircleGeometry(isBoss ? 0.075 : 0.055, 14), lensMat);
  camLens.position.set(0, -0.18, 0.338);
  group.add(gimbalBracket, coreMesh, camLens);

  if (type !== 'scout_drone' && type !== 'practice_target') {
    for (const sx of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, isBoss ? 0.48 : 0.3, 8), motorMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sx * (isBoss ? 0.22 : 0.15), -0.15, 0.16);
      group.add(pod);
    }
  }

  let shieldMesh: THREE.Mesh | undefined;
  if (isBoss || type === 'heavy_shield_drone' || type === 'emp_disruptor') {
    const shieldMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.12,
      wireframe: true,
    });
    shieldMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(isBoss ? 1.15 : 0.78, 1), shieldMat);
    group.add(shieldMesh);
  }

  group.scale.setScalar(scale);
  return { group, coreMesh, shieldMesh, rotors };
}
