// Mobeen Strike AR v8.0.1 — Realistic Articulated 3D Human & Special Gorilla Tactical Operator System
// CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS
// Builds genuinely distinct full-body Male (18), Female (12), and Special Gorilla Tactical (4) 3D operators
// with visible sculpted faces (eyes, nose, mouth, brows, hair, beards/moustaches), distinct male/female
// body anatomy, 8 modular tactical uniforms, accurate two-handed weapon grip & full animation/12-emote controller.

import * as THREE from 'three';
import type { CharacterDefinition, EmoteId } from '../types/game';
import { assetManager } from './AssetManager';
import { getPolymerGripBump, getTacticalFabricTexture } from './PbrMaterials';

export type OperatorAnimState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'sprint'
  | 'crouch'
  | 'jump'
  | 'aim'
  | 'fire'
  | 'reload'
  | 'hit'
  | 'death'
  | 'victory';

export interface OperatorBuildOverrides {
  jacketColor?: string;
  pantColor?: string;
  bootColor?: string;
  headgear?: CharacterDefinition['headgear'];
  hairStyle?: CharacterDefinition['hairStyle'];
  skinTone?: string;
  backpack?: boolean;
  shadows?: boolean;
}

export interface RealisticOperatorRig {
  root: THREE.Group;
  characterId: string;
  isSpecialGorilla: boolean;
  isFemale: boolean;
  weaponSocket: THREE.Group;
  bones: {
    pelvis: THREE.Group;
    torso: THREE.Group;
    chest: THREE.Group;
    neck: THREE.Group;
    head: THREE.Group;
    leftUpperArm: THREE.Group;
    leftForeArm: THREE.Group;
    leftHand: THREE.Group;
    rightUpperArm: THREE.Group;
    rightForeArm: THREE.Group;
    rightHand: THREE.Group;
    leftThigh: THREE.Group;
    leftShin: THREE.Group;
    rightThigh: THREE.Group;
    rightShin: THREE.Group;
    eyelidL?: THREE.Mesh;
    eyelidR?: THREE.Mesh;
  };
  setWeaponAttached: (weaponMesh: THREE.Object3D | null, isPistol: boolean) => void;
  updateAnimation: (
    state: OperatorAnimState,
    elapsedSec: number,
    dt: number,
    emoteId?: EmoteId | null,
    emoteElapsedSec?: number,
    emoteDurationSec?: number
  ) => void;
}

function makeCapsulePart(
  radiusTop: number,
  radiusBottom: number,
  length: number,
  mat: THREE.Material,
  radialSegs = 14
): THREE.Mesh {
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, length, radialSegs, 1);
  const mesh = new THREE.Mesh(geo, mat);
  return mesh;
}

function darkenHex(hex: string, factor = 0.65): THREE.Color {
  const c = new THREE.Color(hex);
  c.multiplyScalar(factor);
  return c;
}

function lightenHex(hex: string, amount = 0.14): THREE.Color {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, amount);
  return c;
}

/**
 * Builds a complete, anatomically proportioned, articulated 3D human or Special Gorilla Tactical operator.
 * Feet rest cleanly at y = 0; forward direction faces +Z for Lobby / Showroom and rotates cleanly in gameplay.
 */
export function buildRealisticOperator3D(
  charDef: CharacterDefinition,
  overrides?: OperatorBuildOverrides
): RealisticOperatorRig {
  const shadows = overrides?.shadows !== false;
  const isFemale = charDef.gender === 'female';
  const isGorilla = charDef.category === 'special' || charDef.outfitStyle === 'gorilla_heavy';
  const outfitStyle = charDef.outfitStyle || (isGorilla ? 'gorilla_heavy' : 'plate_carrier');
  const headgear = overrides?.headgear ?? charDef.headgear ?? 'none';
  const hairStyle = overrides?.hairStyle ?? charDef.hairStyle ?? (isFemale ? 'ponytail' : 'short_tactical');

  const fabricTex = getTacticalFabricTexture('#3c443c', '#262d26');
  const carbonTex = getPolymerGripBump();

  const primaryHex = overrides?.jacketColor || charDef.primaryColor || '#3a4a36';
  const secondaryHex = overrides?.pantColor || charDef.secondaryColor || '#262c28';
  const bootHex = overrides?.bootColor || '#1d1c1a';
  const skinHex = overrides?.skinTone || charDef.skinTone || '#d6a480';
  const hairHex = charDef.hairColor || '#1e1814';
  const eyeHex = charDef.eyeColor || '#355c7d';
  const accentHex = charDef.visorColor || '#d4a64a';

  // High-quality PBR materials calibrated for ACES Filmic + PMREM studio & sunlight lighting
  const skinMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(skinHex),
    roughness: 0.56,
    metalness: 0.02,
  });
  const lipMat = new THREE.MeshStandardMaterial({
    color: darkenHex(skinHex, 0.78).lerp(new THREE.Color(isFemale ? '#a85a5c' : '#8c564a'), 0.45),
    roughness: 0.48,
    metalness: 0.02,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hairHex),
    roughness: 0.62,
    metalness: 0.08,
  });
  const uniformMat = new THREE.MeshStandardMaterial({
    map: fabricTex,
    color: new THREE.Color(primaryHex),
    roughness: 0.78,
    metalness: 0.08,
  });
  assetManager.loadOperatorUniformMaps(charDef.id, uniformMat);
  const trouserMat = new THREE.MeshStandardMaterial({
    map: fabricTex,
    color: new THREE.Color(secondaryHex),
    roughness: 0.82,
    metalness: 0.06,
  });
  const vestMat = new THREE.MeshStandardMaterial({
    map: isGorilla ? carbonTex : fabricTex,
    color: isGorilla ? new THREE.Color(primaryHex) : darkenHex(primaryHex, 0.76),
    roughness: isGorilla ? 0.34 : 0.68,
    metalness: isGorilla ? 0.62 : 0.16,
  });
  const armorPlateMat = new THREE.MeshStandardMaterial({
    map: carbonTex,
    color: isGorilla ? new THREE.Color(secondaryHex) : new THREE.Color('#272d35'),
    roughness: isGorilla ? 0.28 : 0.42,
    metalness: isGorilla ? 0.72 : 0.45,
  });
  const gloveMat = new THREE.MeshStandardMaterial({
    color: isGorilla ? new THREE.Color(secondaryHex) : new THREE.Color('#23272e'),
    roughness: 0.58,
    metalness: isGorilla ? 0.55 : 0.18,
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(bootHex),
    roughness: 0.64,
    metalness: 0.16,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6b7280'),
    roughness: 0.3,
    metalness: 0.82,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: isGorilla ? 0.85 : 0.22,
    roughness: 0.28,
    metalness: 0.5,
  });

  // Anatomical proportions: genuinely distinct Female vs Male vs Heavy Gorilla Tactical
  const shoulderHalf = isGorilla ? 0.285 : isFemale ? 0.172 : 0.222;
  const chestW = isGorilla ? 0.45 : isFemale ? 0.295 : 0.365;
  const chestD = isGorilla ? 0.29 : isFemale ? 0.205 : 0.235;
  const waistW = isGorilla ? 0.35 : isFemale ? 0.235 : 0.305;
  const hipW = isGorilla ? 0.37 : isFemale ? 0.325 : 0.325;
  const hipSpacing = isGorilla ? 0.115 : isFemale ? 0.102 : 0.104;
  const thighR = isGorilla ? 0.098 : isFemale ? 0.072 : 0.082;
  const calfR = isGorilla ? 0.076 : isFemale ? 0.052 : 0.062;
  const upperArmR = isGorilla ? 0.076 : isFemale ? 0.044 : 0.056;
  const foreArmR = isGorilla ? 0.066 : isFemale ? 0.036 : 0.046;

  const root = new THREE.Group();
  root.name = `realistic_operator_${charDef.id}`;

  const pelvis = new THREE.Group();
  pelvis.position.set(0, 0.94, 0);
  root.add(pelvis);

  // ---- PELVIS / HIPS & TACTICAL DUTY BELT ----
  const pelvisMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(waistW * 0.47, hipW * 0.5, 0.19, 16),
    trouserMat
  );
  pelvisMesh.scale.set(1.0, 1.0, isFemale ? 0.72 : 0.68);
  pelvis.add(pelvisMesh);

  // Tactical duty belt + metal buckle + drop pouches
  const belt = new THREE.Mesh(
    new THREE.CylinderGeometry(waistW * 0.52, waistW * 0.53, 0.055, 18),
    armorPlateMat
  );
  belt.scale.set(1.0, 1.0, 0.73);
  belt.position.y = 0.075;
  pelvis.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.052, 0.025), metalMat);
  buckle.position.set(0, 0.075, waistW * 0.38);
  pelvis.add(buckle);

  // Side hip utility pouch & sidearm holster
  const hipPouchL = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.085), vestMat);
  hipPouchL.position.set(-hipW * 0.52, 0.03, 0.02);
  const holsterR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.15, 0.09), armorPlateMat);
  holsterR.position.set(hipW * 0.52, -0.02, 0.03);
  pelvis.add(hipPouchL, holsterR);

  // ---- LEGS (ARTICULATED THIGH -> KNEE PAD -> SHIN -> LACED COMBAT BOOT) ----
  const buildLeg = (side: -1 | 1) => {
    const thighGrp = new THREE.Group();
    thighGrp.position.set(side * hipSpacing, -0.07, 0);
    pelvis.add(thighGrp);

    const thighMesh = makeCapsulePart(thighR, thighR * 0.8, 0.42, trouserMat, 14);
    thighMesh.position.y = -0.21;
    thighGrp.add(thighMesh);

    // Cargo pocket on outer thigh
    const cargoPkt = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.13, 0.105), trouserMat);
    cargoPkt.position.set(side * (thighR * 0.92), -0.20, 0.01);
    thighGrp.add(cargoPkt);

    if (side === 1 && (outfitStyle === 'swat_rig' || outfitStyle === 'plate_carrier' || outfitStyle === 'gorilla_heavy')) {
      // Tactical drop-leg strap
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(thighR * 0.96, thighR * 0.94, 0.035, 14), armorPlateMat);
      strap.position.y = -0.17;
      thighGrp.add(strap);
    }

    const shinGrp = new THREE.Group();
    shinGrp.position.set(0, -0.42, 0);
    thighGrp.add(shinGrp);

    // Sculpted articulated knee & protective tactical knee pad (omitted on civilian clothing)
    const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(thighR * 0.78, 12, 10), trouserMat);
    shinGrp.add(kneeJoint);
    const isCivOutfit = outfitStyle.startsWith('civilian_');
    if (!isCivOutfit) {
      const kneePad = new THREE.Mesh(new THREE.BoxGeometry(thighR * 1.12, 0.105, 0.055), armorPlateMat);
      kneePad.position.set(0, 0.0, thighR * 0.68);
      shinGrp.add(kneePad);
    }

    const shinMesh = makeCapsulePart(calfR * 1.05, calfR * 0.78, 0.36, trouserMat, 14);
    shinMesh.position.y = -0.18;
    shinGrp.add(shinMesh);

    // Laced military combat boot OR clean athletic sneaker / dress shoe for civilian outfits
    const shoeMat = isCivOutfit
      ? new THREE.MeshStandardMaterial({ color: outfitStyle === 'civilian_casual' || outfitStyle === 'civilian_hoodie' ? 0xdde3ea : 0x1a1c20, roughness: 0.55, metalness: 0.08 })
      : bootMat;
    const bootShaft = new THREE.Mesh(new THREE.CylinderGeometry(calfR * 0.92, calfR * 0.88, isCivOutfit ? 0.08 : 0.15, 12), shoeMat);
    bootShaft.position.y = isCivOutfit ? -0.375 : -0.34;
    const bootFoot = new THREE.Mesh(new THREE.BoxGeometry(calfR * 1.55, 0.082, 0.255), shoeMat);
    bootFoot.position.set(0, -0.415, 0.052);
    const bootToe = new THREE.Mesh(new THREE.SphereGeometry(calfR * 0.76, 10, 8), shoeMat);
    bootToe.scale.set(1.0, 0.54, 1.12);
    bootToe.position.set(0, -0.425, 0.16);
    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(calfR * 1.65, 0.026, 0.275), isCivOutfit ? new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 }) : armorPlateMat);
    bootSole.position.set(0, -0.452, 0.055);
    shinGrp.add(bootShaft, bootFoot, bootToe, bootSole);

    return { thighGrp, shinGrp };
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  // ---- TORSO, CHEST & MODULAR MILITARY / CIVILIAN OUTFIT ----
  const torso = new THREE.Group();
  torso.position.set(0, 0.09, 0);
  pelvis.add(torso);

  // Lower abdomen / waist taper
  const abdomen = new THREE.Mesh(
    new THREE.CylinderGeometry(chestW * 0.45, waistW * 0.48, 0.22, 16),
    uniformMat
  );
  abdomen.scale.set(1.0, 1.0, isFemale ? 0.68 : 0.66);
  abdomen.position.y = 0.11;
  torso.add(abdomen);

  const chest = new THREE.Group();
  chest.position.set(0, 0.22, 0);
  torso.add(chest);

  // Upper ribcage / chest anatomy
  const upperTorso = new THREE.Mesh(
    new THREE.CylinderGeometry(chestW * 0.54, chestW * 0.44, 0.30, 18),
    uniformMat
  );
  upperTorso.scale.set(1.0, 1.0, isFemale ? 0.65 : 0.67);
  upperTorso.position.y = 0.15;
  chest.add(upperTorso);

  // Anatomical Female sculpted upper torso contour vs Male broad pectorals/traps
  if (isFemale && !isGorilla) {
    const bustL = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), uniformMat);
    bustL.scale.set(1.05, 0.92, 0.9);
    bustL.position.set(-0.062, 0.155, 0.088);
    const bustR = bustL.clone();
    bustR.position.x = 0.062;
    chest.add(bustL, bustR);
  } else {
    const trapMesh = new THREE.Mesh(new THREE.SphereGeometry(chestW * 0.44, 14, 10), uniformMat);
    trapMesh.scale.set(1.12, 0.42, 0.65);
    trapMesh.position.set(0, 0.285, -0.005);
    chest.add(trapMesh);
  }

  // ---- OUTFIT-SPECIFIC MODULAR MILITARY & CIVILIAN SILHOUETTES (13 Distinct Styles!) ----
  if (outfitStyle === 'civilian_suit' || outfitStyle === 'civilian_blazer') {
    // Crisp white collared dress shirt + tailored blazer lapels + silk necktie (inspired by Batch 2 civilian/blazer refs)
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.68, metalness: 0.02 });
    const tieMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(charDef.visorColor || '#991b1b'), roughness: 0.42, metalness: 0.12 });
    const shirtV = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.34, 0.28, 0.04), shirtMat);
    shirtV.position.set(0, 0.16, chestD * 0.46);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.24, 0.022), tieMat);
    tie.position.set(0, 0.13, chestD * 0.5);
    const lapelMat = new THREE.MeshStandardMaterial({ color: darkenHex(primaryHex, 0.88), roughness: 0.65 });
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.26, 0.036), lapelMat);
    lapelL.position.set(-0.072, 0.17, chestD * 0.47);
    lapelL.rotation.z = -0.18;
    const lapelR = lapelL.clone();
    lapelR.position.x = 0.072;
    lapelR.rotation.z = 0.18;
    chest.add(shirtV, tie, lapelL, lapelR);
    if (outfitStyle === 'civilian_blazer' && isFemale) {
      // Tailored pleated skirt flare at waist/hips
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(waistW * 0.56, hipW * 0.72, 0.32, 18), uniformMat);
      skirt.position.set(0, -0.08, 0);
      pelvis.add(skirt);
    }
  } else if (outfitStyle === 'civilian_trench') {
    // Long dark leather trench coat with upturned collar, tie & flared coat hem
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72 });
    const tieMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(charDef.visorColor || '#7f1d1d'), roughness: 0.48 });
    const shirtFront = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.28, 0.26, 0.035), shirtMat);
    shirtFront.position.set(0, 0.16, chestD * 0.46);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.23, 0.02), tieMat);
    tie.position.set(0, 0.14, chestD * 0.49);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.085, 16, 1, true), uniformMat);
    collar.position.set(0, 0.31, -0.01);
    const coatTail = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 0.62, hipW * 0.78, 0.54, 16, 1, true), uniformMat);
    coatTail.position.set(0, -0.22, -0.015);
    chest.add(shirtFront, tie, collar);
    pelvis.add(coatTail);
  } else if (outfitStyle === 'civilian_hoodie') {
    // Casual tactical-fit hoodie with resting draped hood collar, drawstring cords & front pocket
    const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.042, 10, 18), uniformMat);
    hoodCollar.rotation.x = Math.PI / 2 - 0.18;
    hoodCollar.position.set(0, 0.30, -0.03);
    const cordMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.8 });
    const cordL = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.14, 6), cordMat);
    cordL.position.set(-0.035, 0.21, chestD * 0.49);
    const cordR = cordL.clone();
    cordR.position.x = 0.035;
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.58, 0.11, 0.035), new THREE.MeshStandardMaterial({ color: darkenHex(primaryHex, 0.86), roughness: 0.85 }));
    pocket.position.set(0, 0.06, chestD * 0.44);
    torso.add(pocket);
    chest.add(hoodCollar, cordL, cordR);
  } else if (outfitStyle === 'civilian_casual') {
    // Fitted casual polo/t-shirt with clean neckband, chest stripe & leather belt
    const neckBand = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.016, 8, 16), new THREE.MeshStandardMaterial({ color: darkenHex(primaryHex, 0.8), roughness: 0.82 }));
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.set(0, 0.295, 0);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.86, 0.038, chestD * 0.72), accentMat);
    stripe.position.set(0, 0.16, 0.004);
    chest.add(neckBand, stripe);
  } else if (outfitStyle === 'gorilla_heavy') {
    // Heavy Gorilla Tactical Ballistic Suit Chest Armor + Massive Shoulder Pauldrons
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.88, 0.34, chestD * 1.08), vestMat);
    chestPlate.position.set(0, 0.15, 0.025);
    const sternumCrest = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.52, 0.24, 0.05), armorPlateMat);
    sternumCrest.position.set(0, 0.17, chestD * 0.55);
    const collarArmor = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.045, 10, 18), armorPlateMat);
    collarArmor.rotation.x = Math.PI / 2;
    collarArmor.position.set(0, 0.31, 0);
    chest.add(chestPlate, sternumCrest, collarArmor);

    // Tactical ammo pouches & glowing status strip
    for (let i = -1; i <= 1; i++) {
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.125, 0.055), armorPlateMat);
      mag.position.set(i * 0.095, 0.03, chestD * 0.56);
      chest.add(mag);
    }
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.022, 0.018), accentMat);
    badge.position.set(0, 0.24, chestD * 0.64);
    chest.add(badge);
  } else if (outfitStyle === 'officer_coat') {
    // Tailored Officer Field Coat with collar lapels, epaulettes, medals & cross-belt
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.18, 0.03), lightenHex(primaryHex, 0.08) ? new THREE.MeshStandardMaterial({ color: lightenHex(primaryHex, 0.08), roughness: 0.72 }) : uniformMat);
    lapelL.position.set(-0.07, 0.21, chestD * 0.45);
    lapelL.rotation.z = -0.22;
    const lapelR = lapelL.clone();
    lapelR.position.x = 0.07;
    lapelR.rotation.z = 0.22;
    const epL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.02, 0.055), accentMat);
    epL.position.set(-shoulderHalf * 0.82, 0.30, 0);
    const epR = epL.clone();
    epR.position.x = shoulderHalf * 0.82;
    const ribbonBar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.026, 0.015), accentMat);
    ribbonBar.position.set(0.075, 0.19, chestD * 0.5);
    chest.add(lapelL, lapelR, epL, epR, ribbonBar);
  } else if (outfitStyle === 'bomber_jacket') {
    // Tactical Flight / Bomber Jacket with stand-up ribbed collar, front zipper & harness
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.105, 0.068, 14), armorPlateMat);
    collar.position.set(0, 0.31, 0);
    const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.34, 0.02), metalMat);
    zipper.position.set(0, 0.13, chestD * 0.49);
    const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.32, chestD * 0.94), vestMat);
    strapL.position.set(-0.085, 0.15, 0);
    const strapR = strapL.clone();
    strapR.position.x = 0.085;
    chest.add(collar, zipper, strapL, strapR);
  } else if (outfitStyle === 'arctic_parka') {
    // Insulated Alpine Parka with plush storm collar trim & chest rig
    const furMat = new THREE.MeshStandardMaterial({ color: 0xd8dce2, roughness: 0.92, metalness: 0.02 });
    const stormCollar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.038, 10, 18), furMat);
    stormCollar.rotation.x = Math.PI / 2;
    stormCollar.position.set(0, 0.30, -0.01);
    const rigFront = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.72, 0.24, chestD * 0.96), vestMat);
    rigFront.position.set(0, 0.13, 0.01);
    chest.add(stormCollar, rigFront);
  } else if (outfitStyle === 'desert_rig') {
    // Desert Shemagh Tactical Scarf + Light Arid MOLLE Chest Rig
    const scarfMat = new THREE.MeshStandardMaterial({ map: fabricTex, color: 0xc9b793, roughness: 0.88 });
    const shemagh = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.036, 10, 16), scarfMat);
    shemagh.rotation.x = Math.PI / 2;
    shemagh.position.set(0, 0.295, 0.01);
    const vest = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.78, 0.26, chestD * 0.98), vestMat);
    vest.position.set(0, 0.13, 0.01);
    chest.add(shemagh, vest);
    for (let i = -1; i <= 1; i++) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.105, 0.044), armorPlateMat);
      pouch.position.set(i * 0.072, 0.05, chestD * 0.54);
      chest.add(pouch);
    }
  } else {
    // Plate Carrier / SWAT Rig / Recon Vest (with MOLLE pouches, tactical radio & antenna)
    const carrierH = outfitStyle === 'swat_rig' ? 0.31 : 0.27;
    const carrier = new THREE.Mesh(new THREE.BoxGeometry(chestW * 0.82, carrierH, chestD * 1.02), vestMat);
    carrier.position.set(0, 0.14, 0.012);
    chest.add(carrier);
    if (outfitStyle === 'swat_rig') {
      const throatGuard = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.068, 14), armorPlateMat);
      throatGuard.position.set(0, 0.30, 0);
      chest.add(throatGuard);
    }
    for (let i = -1; i <= 1; i++) {
      const magPouch = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.11, 0.045), armorPlateMat);
      magPouch.position.set(i * 0.072, 0.045, chestD * 0.55);
      chest.add(magPouch);
    }
    // Tactical shoulder radio + antenna
    const radio = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.095, 0.035), armorPlateMat);
    radio.position.set(-chestW * 0.34, 0.20, chestD * 0.45);
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.22, 6), metalMat);
    antenna.position.set(-chestW * 0.35, 0.34, chestD * 0.44);
    const callsignPatch = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.028, 0.012), accentMat);
    callsignPatch.position.set(0.055, 0.21, chestD * 0.53);
    chest.add(radio, antenna, callsignPatch);
  }

  // Tactical Field Backpack / Hydration Pack on Back
  if (overrides?.backpack !== false) {
    const pack = new THREE.Mesh(
      new THREE.BoxGeometry(chestW * 0.64, isGorilla ? 0.36 : 0.32, isGorilla ? 0.16 : 0.125),
      vestMat
    );
    pack.position.set(0, 0.14, -chestD * 0.68);
    const packTop = new THREE.Mesh(
      new THREE.BoxGeometry(chestW * 0.56, 0.085, 0.11),
      armorPlateMat
    );
    packTop.position.set(0, 0.28, -chestD * 0.68);
    chest.add(pack, packTop);
  }

  // ---- NECK & REALISTIC HUMAN HEAD / SPECIAL GORILLA BALLISTIC HELMET ----
  const neck = new THREE.Group();
  neck.position.set(0, 0.30, 0);
  chest.add(neck);

  const neckMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(isFemale ? 0.044 : 0.054, isFemale ? 0.048 : 0.062, 0.095, 14),
    isGorilla ? armorPlateMat : skinMat
  );
  neckMesh.position.y = 0.042;
  neck.add(neckMesh);

  const head = new THREE.Group();
  head.position.set(0, 0.145, 0.01);
  neck.add(head);

  let eyelidL: THREE.Mesh | undefined;
  let eyelidR: THREE.Mesh | undefined;

  if (isGorilla) {
    // ---- SPECIAL OPERATOR: SCULPTED HEAVY BALLISTIC GORILLA TACTICAL HELMET (NOT A CARTOON MASCOT!) ----
    const helmShell = new THREE.Mesh(new THREE.SphereGeometry(0.132, 20, 16), vestMat);
    helmShell.scale.set(1.04, 1.08, 1.12);
    head.add(helmShell);

    // Sagittal armored gorilla crest ridge on top of helmet
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.065, 0.19), armorPlateMat);
    crest.position.set(0, 0.122, -0.015);
    head.add(crest);

    // Pronounced heavy armored brow plate
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.048, 0.09), armorPlateMat);
    brow.position.set(0, 0.044, 0.095);
    head.add(brow);

    // Sculpted ballistic gorilla muzzle / tactical gas respirator mask
    const muzzleUpper = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.072, 0.105), armorPlateMat);
    muzzleUpper.position.set(0, -0.028, 0.105);
    const jawGuard = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.058, 0.095), vestMat);
    jawGuard.position.set(0, -0.082, 0.092);
    // Twin side respirator filter canisters
    const filterL = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.045, 12), metalMat);
    filterL.rotation.z = Math.PI / 2;
    filterL.position.set(-0.095, -0.055, 0.10);
    const filterR = filterL.clone();
    filterR.position.x = 0.095;
    head.add(muzzleUpper, jawGuard, filterL, filterR);

    // Illuminated tactical ballistic optic eyes recessed beneath brow
    const eyeSlitL = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.018, 0.02), accentMat);
    eyeSlitL.position.set(-0.046, 0.015, 0.132);
    eyeSlitL.rotation.z = -0.14;
    const eyeSlitR = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.018, 0.02), accentMat);
    eyeSlitR.position.set(0.046, 0.015, 0.132);
    eyeSlitR.rotation.z = 0.14;
    head.add(eyeSlitL, eyeSlitR);

    // Armored ballistic ear pods
    const earPodL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.035, 12), armorPlateMat);
    earPodL.rotation.z = Math.PI / 2;
    earPodL.position.set(-0.138, 0.005, -0.005);
    const earPodR = earPodL.clone();
    earPodR.position.x = 0.138;
    head.add(earPodL, earPodR);
  } else {
    // ---- REALISTIC SCULPTED HUMAN HEAD & UNCOVERED FACE (EYES, NOSE, MOUTH, BROWS, EARS, HAIR, BEARD) ----
    const headScaleX = isFemale ? 0.90 : 0.96;
    const headScaleY = isFemale ? 1.04 : 1.07;
    const headScaleZ = isFemale ? 0.96 : 1.0;

    // Cranium & contoured jaw/chin
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.106, 22, 18), skinMat);
    cranium.scale.set(headScaleX, headScaleY, headScaleZ);
    cranium.position.set(0, 0.016, 0);
    head.add(cranium);

    const jaw = new THREE.Mesh(
      new THREE.CylinderGeometry(isFemale ? 0.074 : 0.084, isFemale ? 0.052 : 0.068, 0.092, 16),
      skinMat
    );
    jaw.scale.set(1.0, 1.0, 0.96);
    jaw.position.set(0, -0.042, 0.014);
    head.add(jaw);

    const chin = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.038 : 0.046, 12, 10), skinMat);
    chin.scale.set(isFemale ? 0.95 : 1.15, 0.72, 0.92);
    chin.position.set(0, -0.082, 0.044);
    head.add(chin);

    // Sculpted Organic Nose Bridge (tapered cylinder instead of raw box), Cheekbones & Tip
    const noseBridge = new THREE.Mesh(
      new THREE.CylinderGeometry(isFemale ? 0.0085 : 0.011, isFemale ? 0.011 : 0.014, 0.044, 10),
      skinMat
    );
    noseBridge.position.set(0, -0.004, 0.097);
    noseBridge.rotation.x = -0.22;
    const noseTip = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.012 : 0.015, 12, 10), skinMat);
    noseTip.scale.set(1.12, 0.85, 0.95);
    noseTip.position.set(0, -0.022, 0.109);
    const cheekL = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.036 : 0.04, 12, 10), skinMat);
    cheekL.scale.set(1.05, 0.82, 0.72);
    cheekL.position.set(-(isFemale ? 0.052 : 0.058), -0.018, 0.068);
    const cheekR = cheekL.clone();
    cheekR.position.x = -cheekL.position.x;
    head.add(noseBridge, noseTip, cheekL, cheekR);

    // Sculpted Lips / Mouth
    const upperLip = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.022 : 0.024, 12, 10), lipMat);
    upperLip.scale.set(1.42, 0.3, 0.54);
    upperLip.position.set(0, -0.048, 0.093);
    const lowerLip = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.021 : 0.022, 12, 10), lipMat);
    lowerLip.scale.set(1.28, 0.35, 0.56);
    lowerLip.position.set(0, -0.056, 0.091);
    head.add(upperLip, lowerLip);

    // Ears
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), skinMat);
    earL.scale.set(0.45, 1.25, 0.72);
    earL.position.set(-(isFemale ? 0.094 : 0.102), -0.006, -0.005);
    const earR = earL.clone();
    earR.position.x = -earL.position.x;
    head.add(earL, earR);

    // Realistic Visible Eyes (Sclera + Colored Iris + Dark Pupil + Eyelids + Eyebrows)
    const scleraMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.15, metalness: 0.02 });
    const irisMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(eyeHex), roughness: 0.12, metalness: 0.1 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x090b0f, roughness: 0.05, metalness: 0.15 });
    const browMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairHex), roughness: 0.78 });

    for (const sx of [-1, 1]) {
      const ex = sx * (isFemale ? 0.034 : 0.037);
      const ey = 0.015;
      const ez = 0.087;

      const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(0.0145, 12, 10), scleraMat);
      eyeBall.position.set(ex, ey, ez);
      const iris = new THREE.Mesh(new THREE.CircleGeometry(0.0082, 12), irisMat);
      iris.position.set(ex, ey, ez + 0.0142);
      const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.0044, 10), pupilMat);
      pupil.position.set(ex, ey, ez + 0.0148);

      const eyelid = new THREE.Mesh(
        new THREE.SphereGeometry(0.016, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
        skinMat
      );
      eyelid.position.set(ex, ey + 0.001, ez);
      eyelid.rotation.x = -0.35;
      if (sx < 0) eyelidL = eyelid;
      else eyelidR = eyelid;

      const brow = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.034 : 0.039, isFemale ? 0.0065 : 0.0095, 0.012), browMat);
      brow.position.set(ex, ey + 0.022, ez + 0.006);
      brow.rotation.z = sx * (isFemale ? -0.08 : -0.05);

      head.add(eyeBall, iris, pupil, eyelid, brow);
    }

    // ---- 10 DISTINCT 3D HAIRSTYLES ----
    const hairGrp = new THREE.Group();
    head.add(hairGrp);
    const capGeo = new THREE.SphereGeometry(0.111, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const hairCap = new THREE.Mesh(capGeo, hairMat);
    hairCap.scale.set(headScaleX * 1.02, headScaleY * 1.01, headScaleZ * 1.04);
    hairCap.position.set(0, 0.022, -0.006);

    if (hairStyle === 'buzz') {
      hairCap.scale.multiplyScalar(0.985);
      hairGrp.add(hairCap);
    } else if (hairStyle === 'mohawk') {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.058, 0.19), hairMat);
      strip.position.set(0, 0.118, -0.005);
      hairGrp.add(strip);
    } else if (hairStyle === 'parted_officer' || hairStyle === 'swept') {
      hairGrp.add(hairCap);
      const sweep = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), hairMat);
      sweep.scale.set(1.38, 0.52, 1.35);
      sweep.position.set(hairStyle === 'parted_officer' ? 0.018 : -0.012, 0.112, 0.025);
      sweep.rotation.z = hairStyle === 'parted_officer' ? -0.18 : 0.14;
      hairGrp.add(sweep);
    } else if (hairStyle === 'ponytail') {
      hairGrp.add(hairCap);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 8, 12), armorPlateMat);
      tie.position.set(0, 0.045, -0.115);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.24, 12), hairMat);
      tail.position.set(0, -0.055, -0.135);
      tail.rotation.x = 0.24;
      hairGrp.add(tie, tail);
    } else if (hairStyle === 'bun') {
      hairGrp.add(hairCap);
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), hairMat);
      bun.position.set(0, 0.058, -0.118);
      hairGrp.add(bun);
    } else if (hairStyle === 'braid') {
      hairGrp.add(hairCap);
      for (let bi = 0; bi < 5; bi++) {
        const seg = new THREE.Mesh(new THREE.SphereGeometry(0.026 - bi * 0.0025, 10, 8), hairMat);
        seg.position.set(0.035 + bi * 0.008, 0.01 - bi * 0.042, -0.095 + bi * 0.012);
        hairGrp.add(seg);
      }
    } else if (hairStyle === 'bob') {
      hairGrp.add(hairCap);
      const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.155, 0.135), hairMat);
      sideL.position.set(-0.092, -0.01, -0.015);
      const sideR = sideL.clone();
      sideR.position.x = 0.092;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.155, 0.055), hairMat);
      back.position.set(0, -0.015, -0.096);
      hairGrp.add(sideL, sideR, back);
    } else if (hairStyle === 'long_wavy') {
      hairGrp.add(hairCap);
      const backHair = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.112, 0.26, 14), hairMat);
      backHair.scale.set(1.0, 1.0, 0.56);
      backHair.position.set(0, -0.068, -0.072);
      const lockL = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.22, 10), hairMat);
      lockL.position.set(-0.092, -0.05, 0.01);
      const lockR = lockL.clone();
      lockR.position.x = 0.092;
      hairGrp.add(backHair, lockL, lockR);
    } else {
      // short_tactical
      hairGrp.add(hairCap);
      const topFade = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.038, 0.145), hairMat);
      topFade.position.set(0, 0.114, 0.004);
      hairGrp.add(topFade);
    }

    // ---- 7 DISTINCT MALE FACIAL HAIR STYLES (Beards, Moustaches, Handlebar, Goatee, Stubble) ----
    if (!isFemale && charDef.facialHair && charDef.facialHair !== 'clean_shaven') {
      const fh = charDef.facialHair;
      if (fh === 'full_beard' || fh === 'trimmed_beard') {
        const bThick = fh === 'full_beard' ? 1.0 : 0.78;
        const beard = new THREE.Mesh(new THREE.SphereGeometry(0.072 * bThick, 14, 12), hairMat);
        beard.scale.set(1.16, fh === 'full_beard' ? 1.08 : 0.84, 0.92);
        beard.position.set(0, -0.068, 0.056);
        const stache = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.016, 0.024), hairMat);
        stache.position.set(0, -0.036, 0.096);
        head.add(beard, stache);
      } else if (fh === 'goatee') {
        const gt = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), hairMat);
        gt.scale.set(0.95, 1.05, 0.72);
        gt.position.set(0, -0.074, 0.074);
        const stache = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.013, 0.02), hairMat);
        stache.position.set(0, -0.037, 0.096);
        head.add(gt, stache);
      } else if (fh === 'moustache' || fh === 'handlebar') {
        const stache = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.016, 0.022), hairMat);
        stache.position.set(0, -0.035, 0.098);
        head.add(stache);
        if (fh === 'handlebar') {
          const tipL = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.032, 0.018), hairMat);
          tipL.position.set(-0.034, -0.048, 0.092);
          tipL.rotation.z = 0.2;
          const tipR = tipL.clone();
          tipR.position.x = 0.034;
          tipR.rotation.z = -0.2;
          head.add(tipL, tipR);
        }
      } else if (fh === 'stubble') {
        const stubMat = new THREE.MeshStandardMaterial({
          color: darkenHex(skinHex, 0.72),
          roughness: 0.85,
        });
        const stubble = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.064, 0.052, 14), stubMat);
        stubble.position.set(0, -0.062, 0.022);
        head.add(stubble);
      }
    }

    // ---- OPTIONAL OPEN-FACE HEADGEAR (Never hides the human face unless explicitly balaclava!) ----
    if (headgear === 'beret') {
      const beret = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 12), vestMat);
      beret.scale.set(1.08, 0.42, 1.06);
      beret.position.set(0.018, 0.118, -0.005);
      beret.rotation.z = -0.22;
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, 0.01), accentMat);
      pin.position.set(-0.042, 0.115, 0.105);
      head.add(beret, pin);
    } else if (headgear === 'boonie_hat') {
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.106, 0.072, 16), uniformMat);
      crown.position.set(0, 0.118, 0);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.192, 0.012, 20), uniformMat);
      brim.position.set(0, 0.088, 0);
      head.add(crown, brim);
    } else if (headgear === 'tactical_cap') {
      const capCrown = new THREE.Mesh(new THREE.SphereGeometry(0.114, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), vestMat);
      capCrown.position.set(0, 0.042, 0);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.012, 0.095), vestMat);
      visor.position.set(0, 0.074, 0.115);
      visor.rotation.x = 0.12;
      head.add(capCrown, visor);
    } else if (headgear === 'fast_helmet' || headgear === 'nvg_helmet') {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.124, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), vestMat);
      dome.position.set(0, 0.042, -0.006);
      head.add(dome);
      if (headgear === 'nvg_helmet') {
        const mount = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.028, 0.034), armorPlateMat);
        mount.position.set(0, 0.128, 0.115);
        const tubeL = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.06, 10), armorPlateMat);
        tubeL.rotation.x = Math.PI / 2;
        tubeL.position.set(-0.024, 0.128, 0.142);
        const tubeR = tubeL.clone();
        tubeR.position.x = 0.024;
        head.add(mount, tubeL, tubeR);
      }
    } else if (headgear === 'headset') {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.009, 8, 20, Math.PI), armorPlateMat);
      band.position.set(0, 0.036, 0);
      const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.024, 12), armorPlateMat);
      cupL.rotation.z = Math.PI / 2;
      cupL.position.set(-(isFemale ? 0.104 : 0.112), -0.002, -0.005);
      const cupR = cupL.clone();
      cupR.position.x = -cupL.position.x;
      const micBoom = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.007, 0.095), metalMat);
      micBoom.position.set(-0.075, -0.035, 0.055);
      micBoom.rotation.y = 0.45;
      head.add(band, cupL, cupR, micBoom);
    } else if (headgear === 'balaclava') {
      const lowerMask = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.082, 0.085, 16), armorPlateMat);
      lowerMask.position.set(0, -0.048, 0.018);
      head.add(lowerMask);
    }
  }

  // ---- ARTICULATED ARMS, SHOULDERS, TACTICAL GLOVES & WEAPON SOCKET ----
  const buildArm = (side: -1 | 1) => {
    const upperArm = new THREE.Group();
    upperArm.position.set(side * shoulderHalf, 0.255, 0);
    chest.add(upperArm);

    // Deltoid / Shoulder pad
    const shoulderCap = new THREE.Mesh(
      new THREE.SphereGeometry(upperArmR * (isGorilla ? 1.48 : 1.18), 14, 12),
      isGorilla ? armorPlateMat : uniformMat
    );
    upperArm.add(shoulderCap);
    if (isGorilla || outfitStyle === 'swat_rig') {
      const pauldron = new THREE.Mesh(
        new THREE.BoxGeometry(upperArmR * 1.4, 0.14, upperArmR * 2.1),
        armorPlateMat
      );
      pauldron.position.set(side * upperArmR * 0.42, -0.02, 0);
      pauldron.rotation.z = side * -0.18;
      upperArm.add(pauldron);
    }

    const upperMesh = makeCapsulePart(upperArmR * 1.05, upperArmR * 0.88, 0.27, uniformMat, 12);
    upperMesh.position.y = -0.135;
    upperArm.add(upperMesh);

    const foreArm = new THREE.Group();
    foreArm.position.set(0, -0.27, 0);
    upperArm.add(foreArm);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(upperArmR * 0.84, 10, 8), armorPlateMat);
    foreArm.add(elbow);

    const foreMesh = makeCapsulePart(
      foreArmR * 1.05,
      foreArmR * 0.82,
      0.24,
      outfitStyle === 'recon_vest' && !isGorilla ? skinMat : uniformMat,
      12
    );
    foreMesh.position.y = -0.12;
    foreArm.add(foreMesh);

    const hand = new THREE.Group();
    hand.position.set(0, -0.25, 0);
    foreArm.add(hand);

    // Sculpted Tactical Gloved Palm + Knuckle Armor + Opposable Thumb + 4 Articulated Fingers
    const palm = new THREE.Mesh(
      new THREE.BoxGeometry(foreArmR * 1.55, 0.072, foreArmR * 0.96),
      gloveMat
    );
    palm.position.y = -0.028;
    const knuckles = new THREE.Mesh(
      new THREE.BoxGeometry(foreArmR * 1.62, 0.022, foreArmR * 1.04),
      armorPlateMat
    );
    knuckles.position.set(0, -0.048, 0.014);
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.048, 8), gloveMat);
    thumb.position.set(-side * foreArmR * 0.84, -0.032, 0.026);
    thumb.rotation.set(0.32, 0, side * 0.48);
    hand.add(palm, knuckles, thumb);
    for (let fi = 0; fi < 4; fi++) {
      const fx = (-1.5 + fi) * (foreArmR * 0.36);
      const flen = fi === 1 || fi === 2 ? 0.044 : 0.037;
      const prox = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0082, flen * 0.58, 7), gloveMat);
      prox.position.set(fx, -0.068, 0.012);
      prox.rotation.x = 0.28;
      const dist = new THREE.Mesh(new THREE.CylinderGeometry(0.0062, 0.0072, flen * 0.5, 7), gloveMat);
      dist.position.set(fx, -0.088, 0.024);
      dist.rotation.x = 0.72;
      hand.add(prox, dist);
    }

    return { upperArm, foreArm, hand };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Weapon socket anchored directly in the operator's right hand grip!
  const weaponSocket = new THREE.Group();
  weaponSocket.name = 'operator_weapon_socket';
  weaponSocket.position.set(0, -0.05, 0.045);
  rightArm.hand.add(weaponSocket);

  // Apply operator height/build scale cleanly & seat boots at y = 0
  const baseH = isGorilla ? 1.08 : isFemale ? 0.94 : 1.0;
  const bs = charDef.buildScale || [1, 1, 1];
  root.scale.set(bs[0] * (isFemale ? 0.96 : 1), bs[1] * baseH, bs[2] * (isFemale ? 0.96 : 1));

  // Enable shadows across all meshes
  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.isMesh) {
      m.castShadow = shadows;
      m.receiveShadow = shadows;
    }
  });

  // Ground alignment verification so boots rest precisely at y = 0
  root.updateMatrixWorld(true);
  const bbox = new THREE.Box3().setFromObject(root);
  if (isFinite(bbox.min.y)) {
    pelvis.position.y -= bbox.min.y / (root.scale.y || 1);
  }

  let heldIsPistol = false;
  let hasWeapon = false;

  const setWeaponAttached = (weaponMesh: THREE.Object3D | null, isPistol: boolean) => {
    while (weaponSocket.children.length > 0) {
      weaponSocket.remove(weaponSocket.children[0]);
    }
    heldIsPistol = isPistol;
    hasWeapon = Boolean(weaponMesh);
    if (!weaponMesh) return;

    // Normalize weapon size to real-world tactical scale in operator's hands
    const box = new THREE.Box3().setFromObject(weaponMesh);
    const sz = new THREE.Vector3();
    box.getSize(sz);
    const maxDim = Math.max(sz.x, sz.y, sz.z, 0.08);
    const targetLen = isPistol ? 0.29 : 0.78;
    weaponMesh.scale.setScalar(targetLen / maxDim);

    const cBox = new THREE.Box3().setFromObject(weaponMesh);
    const ctr = new THREE.Vector3();
    cBox.getCenter(ctr);
    weaponMesh.position.sub(ctr);

    // Orient barrel forward from right hand toward operator's tactical low-ready line
    const holder = new THREE.Group();
    if (isPistol) {
      holder.position.set(0.0, -0.015, 0.085);
      holder.rotation.set(0.08, Math.PI, 0);
    } else {
      holder.position.set(-0.04, 0.02, 0.16);
      holder.rotation.set(0.04, Math.PI + 0.28, 0.06);
    }
    holder.add(weaponMesh);
    weaponSocket.add(holder);
  };

  // ---- REAL-TIME ARTICULATED ANIMATION & 12-EMOTE BLENDING CONTROLLER ----
  const updateAnimation = (
    state: OperatorAnimState,
    t: number,
    _dt: number,
    emoteId?: EmoteId | null,
    emoteElapsedSec = 0,
    emoteDurationSec = 2.6
  ) => {
    // Reset base transforms cleanly before layering state + emote
    const basePelvisY = pelvis.userData.baseY ?? (pelvis.userData.baseY = pelvis.position.y);
    pelvis.position.y = basePelvisY;
    pelvis.rotation.set(0, 0, 0);
    torso.rotation.set(0, 0, 0);
    chest.rotation.set(0, 0, 0);
    head.rotation.set(0, 0, 0);
    leftLeg.thighGrp.rotation.set(0, 0, 0);
    leftLeg.shinGrp.rotation.set(0, 0, 0);
    rightLeg.thighGrp.rotation.set(0, 0, 0);
    rightLeg.shinGrp.rotation.set(0, 0, 0);

    // Natural eye blink every ~4.2s for human operators
    if (eyelidL && eyelidR) {
      const blinkCycle = t % 4.2;
      const blinkClose = blinkCycle > 4.04 ? Math.sin(((blinkCycle - 4.04) / 0.16) * Math.PI) : 0;
      const rotX = -0.35 + blinkClose * 0.72;
      eyelidL.rotation.x = rotX;
      eyelidR.rotation.x = rotX;
    }

    // Default combat-ready stance with accurate two-handed weapon hold (ZERO floating weapon!)
    const breathe = Math.sin(t * 2.1);
    chest.position.y = 0.22 + breathe * 0.005;
    head.rotation.y = Math.sin(t * 0.65) * 0.09;
    head.rotation.x = Math.sin(t * 0.9) * 0.03;

    // Slight heroic athletic stance
    leftLeg.thighGrp.rotation.set(-0.06, 0.08, -0.04);
    rightLeg.thighGrp.rotation.set(0.08, -0.1, 0.04);
    rightLeg.shinGrp.rotation.x = 0.05;

    if (hasWeapon) {
      if (heldIsPistol) {
        // Right hand holding pistol in crisp tactical ready, left hand supporting grip
        rightArm.upperArm.rotation.set(-0.62, -0.16, -0.12);
        rightArm.foreArm.rotation.set(-0.68, 0.0, 0.15);
        rightArm.hand.rotation.set(0.32, 0.0, 0);
        leftArm.upperArm.rotation.set(-0.56, 0.34, 0.18);
        leftArm.foreArm.rotation.set(-0.74, 0.0, -0.22);
        leftArm.hand.rotation.set(0.2, 0, 0);
      } else {
        // Two-handed tactical rifle/SMG/sniper low-ready across chest
        rightArm.upperArm.rotation.set(-0.48, -0.22, -0.16);
        rightArm.foreArm.rotation.set(-0.88, 0.18, 0.24);
        rightArm.hand.rotation.set(0.28, -0.12, 0);
        leftArm.upperArm.rotation.set(-0.66, 0.42, 0.22);
        leftArm.foreArm.rotation.set(-0.82, -0.15, -0.26);
        leftArm.hand.rotation.set(0.22, 0.1, 0);
      }
    } else {
      rightArm.upperArm.rotation.set(0.05, 0, -0.12);
      rightArm.foreArm.rotation.set(-0.18, 0, 0);
      leftArm.upperArm.rotation.set(0.05, 0, 0.12);
      leftArm.foreArm.rotation.set(-0.18, 0, 0);
    }

    // ---- LOCOMOTION & COMBAT STATES ----
    if (state === 'walk' || state === 'run' || state === 'sprint') {
      const freq = state === 'sprint' ? 11.5 : state === 'run' ? 8.8 : 6.0;
      const amp = state === 'sprint' ? 0.72 : state === 'run' ? 0.56 : 0.36;
      const stride = Math.sin(t * freq);
      pelvis.position.y = basePelvisY + Math.abs(Math.cos(t * freq)) * (state === 'sprint' ? 0.048 : 0.028);
      torso.rotation.x = state === 'sprint' ? 0.18 : 0.08;
      torso.rotation.y = stride * 0.12;
      leftLeg.thighGrp.rotation.x = stride * amp;
      rightLeg.thighGrp.rotation.x = -stride * amp;
      leftLeg.shinGrp.rotation.x = Math.max(0, -stride * amp * 1.15);
      rightLeg.shinGrp.rotation.x = Math.max(0, stride * amp * 1.15);
    } else if (state === 'crouch') {
      pelvis.position.y = basePelvisY - 0.28;
      torso.rotation.x = 0.22;
      leftLeg.thighGrp.rotation.x = -0.85;
      leftLeg.shinGrp.rotation.x = 1.15;
      rightLeg.thighGrp.rotation.x = -0.65;
      rightLeg.shinGrp.rotation.x = 0.98;
    } else if (state === 'jump') {
      pelvis.position.y = basePelvisY + 0.14;
      leftLeg.thighGrp.rotation.x = -0.42;
      leftLeg.shinGrp.rotation.x = 0.62;
      rightLeg.thighGrp.rotation.x = -0.25;
      rightLeg.shinGrp.rotation.x = 0.45;
    } else if (state === 'aim' || state === 'fire') {
      const recoil = state === 'fire' ? Math.abs(Math.sin(t * 28)) * 0.12 : 0;
      torso.rotation.y = -0.18;
      rightArm.upperArm.rotation.set(-1.12 - recoil, -0.18, -0.1);
      rightArm.foreArm.rotation.set(-0.42, 0.1, 0.12);
      leftArm.upperArm.rotation.set(-1.14 - recoil, 0.38, 0.18);
      leftArm.foreArm.rotation.set(-0.48, -0.12, -0.18);
    } else if (state === 'reload') {
      const rPhase = Math.sin(t * 5.2);
      leftArm.upperArm.rotation.set(-0.72 + rPhase * 0.22, 0.45, 0.12);
      leftArm.foreArm.rotation.set(-1.15 + rPhase * 0.3, 0, -0.2);
      rightArm.upperArm.rotation.set(-0.55, -0.25, -0.22);
    } else if (state === 'hit') {
      torso.rotation.x = -0.22;
      head.rotation.x = -0.25;
    } else if (state === 'death') {
      pelvis.position.y = basePelvisY - 0.72;
      pelvis.rotation.x = -Math.PI * 0.48;
      leftArm.upperArm.rotation.set(-0.2, 0, 0.7);
      rightArm.upperArm.rotation.set(-0.2, 0, -0.7);
      return;
    } else if (state === 'victory') {
      const wave = Math.sin(t * 5.5) * 0.16;
      rightArm.upperArm.rotation.set(-2.55 + wave, 0, -0.28);
      rightArm.foreArm.rotation.set(-0.25, 0, 0);
      leftArm.upperArm.rotation.set(-2.45 - wave, 0, 0.28);
    }

    // ---- LIVE 12-EMOTE OVERLAY (Smooth Blend In/Out) ----
    if (emoteId && emoteElapsedSec >= 0 && emoteElapsedSec < emoteDurationSec) {
      const p = emoteElapsedSec / Math.max(0.2, emoteDurationSec);
      const env = p < 0.15 ? p / 0.15 : p > 0.85 ? (1 - p) / 0.15 : 1;

      if (emoteId === 'salute' || emoteId === 'group_salute') {
        rightArm.upperArm.rotation.set(-1.68 * env, 0.12 * env, -0.52 * env);
        rightArm.foreArm.rotation.set(-1.45 * env, 0, 0.35 * env);
        head.rotation.x = -0.06 * env;
      } else if (emoteId === 'wave') {
        rightArm.upperArm.rotation.set(-2.45 * env, 0, (-0.35 + Math.sin(t * 10) * 0.28) * env);
        rightArm.foreArm.rotation.set(-0.45 * env, 0, 0);
      } else if (emoteId === 'celebrate' || emoteId === 'victory_dance') {
        const bounce = Math.abs(Math.sin(t * 7.2)) * 0.08 * env;
        pelvis.position.y = basePelvisY + bounce;
        torso.rotation.y = Math.sin(t * 5.2) * 0.24 * env;
        rightArm.upperArm.rotation.set((-2.5 + Math.sin(t * 9) * 0.22) * env, 0, -0.35 * env);
        leftArm.upperArm.rotation.set((-2.5 + Math.cos(t * 9) * 0.22) * env, 0, 0.35 * env);
      } else if (emoteId === 'tactical_point') {
        leftArm.upperArm.rotation.set(-1.48 * env, 0.08 * env, 0.08 * env);
        leftArm.foreArm.rotation.set(-0.08 * env, 0, 0);
        torso.rotation.y = 0.18 * env;
      } else if (emoteId === 'laugh') {
        torso.rotation.x = (-0.12 + Math.sin(t * 15) * 0.09) * env;
        head.rotation.x = (-0.18 + Math.sin(t * 15) * 0.1) * env;
      } else if (emoteId === 'sit_rest') {
        pelvis.position.y = basePelvisY - 0.34 * env;
        leftLeg.thighGrp.rotation.x = -1.05 * env;
        leftLeg.shinGrp.rotation.x = 1.45 * env;
        rightLeg.thighGrp.rotation.x = -0.35 * env;
        rightLeg.shinGrp.rotation.x = 0.95 * env;
      } else if (emoteId === 'squad_rally' || emoteId === 'battle_cry') {
        torso.rotation.x = -0.14 * env;
        leftArm.upperArm.rotation.set((-2.65 + Math.sin(t * 11) * 0.18) * env, 0, 0.32 * env);
        rightArm.upperArm.rotation.set((-2.45 + Math.cos(t * 11) * 0.16) * env, 0, -0.28 * env);
      } else if (emoteId === 'weapon_check') {
        rightArm.upperArm.rotation.set(-0.98 * env, -0.32 * env, -0.15 * env);
        rightArm.foreArm.rotation.set(-0.82 * env, Math.sin(t * 4.5) * 0.35 * env, 0.22 * env);
        head.rotation.x = 0.18 * env;
      } else if (emoteId === 'thumbs_up') {
        leftArm.upperArm.rotation.set(-1.12 * env, 0.22 * env, 0.16 * env);
        leftArm.foreArm.rotation.set(-0.95 * env, 0, -0.18 * env);
      }
    }
  };

  return {
    root,
    characterId: charDef.id,
    isSpecialGorilla: isGorilla,
    isFemale,
    weaponSocket,
    bones: {
      pelvis,
      torso,
      chest,
      neck,
      head,
      leftUpperArm: leftArm.upperArm,
      leftForeArm: leftArm.foreArm,
      leftHand: leftArm.hand,
      rightUpperArm: rightArm.upperArm,
      rightForeArm: rightArm.foreArm,
      rightHand: rightArm.hand,
      leftThigh: leftLeg.thighGrp,
      leftShin: leftLeg.shinGrp,
      rightThigh: rightLeg.thighGrp,
      rightShin: rightLeg.shinGrp,
      eyelidL,
      eyelidR,
    },
    setWeaponAttached,
    updateAnimation,
  };
}
