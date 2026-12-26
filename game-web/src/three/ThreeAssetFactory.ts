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

function createWeaponSkinTexture(
  finish: WeaponCustomization['animatedFinish'] | undefined,
  bodyHex: string,
  accentHex: string
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined' || !finish || finish === 'none') return null;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  if (finish === 'carbon_weave') {
    ctx.fillStyle = '#12161c';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) {
      for (let x = 0; x < 256; x += 16) {
        const alt = ((x + y) / 16) % 2 === 0;
        ctx.fillStyle = alt ? '#1f2630' : '#0e1116';
        ctx.fillRect(x, y, 14, 7);
        ctx.fillStyle = alt ? '#2a3340' : '#171c24';
        ctx.fillRect(x + 2, y + 8, 12, 6);
      }
    }
  } else if (finish === 'camo_woodland' || finish === 'camo_desert' || finish === 'camo_arctic') {
    const palettes: Record<string, string[]> = {
      camo_woodland: ['#35462f', '#212b1d', '#544633', '#151b14'],
      camo_desert: ['#b09a74', '#8c7450', '#d2bf9c', '#5e4c35'],
      camo_arctic: ['#dbe4ee', '#94a3b8', '#f1f5f9', '#475569'],
    };
    const pal = palettes[finish];
    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = pal[1 + (i % 3)];
      const bx = (i * 53) % 240;
      const by = (i * 37) % 240;
      ctx.beginPath();
      ctx.ellipse(bx, by, 18 + (i % 24), 10 + (i % 16), (i % 5) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (finish === 'solar_flux') {
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#c49322');
    grad.addColorStop(0.5, '#f6d365');
    grad.addColorStop(1, '#9a6e14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 256; i += 12) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
  } else {
    // holo_grid or plasma_pulse
    ctx.fillStyle = bodyHex || '#181e28';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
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
    ctx.globalAlpha = 0.55;
    ctx.strokeRect(8, 8, 240, 240);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Builds a high-detail multi-part realistic 3D tactical weapon with distinct silhouettes for:
 * Pistols (Glock, M1911, Beretta, USP Suppressed, Desert Eagle, .357 Revolver),
 * Rifles (M4A1, AK-47/74, SCAR-L, AUG/FAMAS Bullpup, G36),
 * SMGs (MP5, UZI, MP7, P90, Vector, UMP45), Shotguns (M870, SPAS-12), Snipers (AWM, Mk14), and M249 LMG.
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
  const skinTex = createWeaponSkinTexture(custom?.animatedFinish, bodyColor, energyColor);
  const isGoldOrChrome = custom?.skinId === 'gold_24k' || custom?.skinId === 'premium_metallic' || weaponId === 'desert_eagle';

  const brushedBump = getBrushedMetalBump();
  const gripBump = getPolymerGripBump();

  // Realistic anodized gunmetal / Cerakote / Camo / 24K Gold chassis material (visibly reflects chosen skin!)
  const receiverMat = new THREE.MeshStandardMaterial({
    color: skinTex ? new THREE.Color(0xffffff) : new THREE.Color(bodyColor),
    metalness: isGoldOrChrome ? 0.94 : custom?.animatedFinish?.startsWith('camo_') ? 0.28 : 0.82,
    roughness: isGoldOrChrome ? 0.16 : custom?.animatedFinish?.startsWith('camo_') ? 0.62 : 0.28,
    bumpMap: brushedBump,
    bumpScale: 0.008,
    map: skinTex,
  });

  // Matte parkerized steel for barrels, bolts, rails & iron sights
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: isGoldOrChrome ? 0x2f3540 : 0x1a1e24,
    metalness: 0.88,
    roughness: 0.3,
    bumpMap: brushedBump,
    bumpScale: 0.006,
  });

  // Textured matte tactical polymer or wood furniture (for AK-47 / Revolver / M870)
  const isWoodFurniture = weaponId === 'ak_47' || weaponId === 'revolver_357' || weaponId === 'm870_shotgun' || weaponId === 'm1911';
  const furnitureMat = new THREE.MeshStandardMaterial({
    color: isWoodFurniture ? new THREE.Color(def.accentColor) : new THREE.Color(0x16191e),
    metalness: isWoodFurniture ? 0.08 : 0.14,
    roughness: isWoodFurniture ? 0.62 : 0.78,
    bumpMap: gripBump,
    bumpScale: 0.014,
  });

  const polymerMat = new THREE.MeshStandardMaterial({
    color: 0x16191e,
    metalness: 0.14,
    roughness: 0.78,
    bumpMap: gripBump,
    bumpScale: 0.014,
  });

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x9aa4b2,
    metalness: 0.92,
    roughness: 0.22,
  });

  const energyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(energyColor),
    emissive: new THREE.Color(energyColor),
    emissiveIntensity: 1.4,
    metalness: 0.25,
    roughness: 0.14,
  });
  energyMats.push(energyMat);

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
    if (shape === 'melee') {
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.92, roughness: 0.16 });
      const gripMat = new THREE.MeshStandardMaterial({ color: 0x1e242c, metalness: 0.14, roughness: 0.72 });
      const guardMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.28 });
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.18, 10), gripMat);
      grip.rotation.x = Math.PI / 2;
      grip.position.set(0, 0, 0.11);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.092, 0.018), guardMat);
      guard.position.set(0, 0, 0.02);
      const bladeLen = def.id === 'carbon_katana' ? 0.68 : def.id === 'tactical_tomahawk' ? 0.24 : 0.28;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.01, def.id === 'tactical_tomahawk' ? 0.14 : 0.044, bladeLen), bladeMat);
      blade.position.set(0, 0.006, -bladeLen * 0.5);
      unit.add(grip, guard, blade);
      return { unit, muzzleZ: -bladeLen };
    }
    const isPistol = shape === 'pistol' || shape === 'heavy_pistol' || shape === 'revolver' || shape === 'suppressed_pistol';
    const isLong = shape === 'sniper' || shape === 'rifle' || shape === 'ak_rifle' || shape === 'bullpup' || shape === 'lmg' || shape === 'cannon';
    const isSmgFamily = shape === 'smg' || shape === 'uzi' || shape === 'p90' || shape === 'vector';

    const recLen =
      shape === 'sniper' ? 0.62
      : shape === 'cannon' || shape === 'lmg' ? 0.66
      : shape === 'rifle' || shape === 'ak_rifle' || shape === 'bullpup' ? 0.54
      : shape === 'shotgun' ? 0.52
      : shape === 'p90' ? 0.52
      : shape === 'vector' ? 0.42
      : shape === 'uzi' ? 0.34
      : shape === 'smg' ? 0.44
      : shape === 'heavy_pistol' || shape === 'revolver' ? 0.44
      : 0.38;
    const handguardLen =
      isPistol ? 0.14
      : shape === 'sniper' ? 0.64
      : shape === 'lmg' ? 0.54
      : shape === 'rifle' || shape === 'ak_rifle' ? 0.46
      : shape === 'bullpup' ? 0.36
      : shape === 'shotgun' ? 0.44
      : shape === 'cannon' ? 0.52
      : shape === 'p90' || shape === 'uzi' || shape === 'vector' ? 0.18
      : 0.3;
    const barrelExtra =
      shape === 'sniper' ? 0.48
      : shape === 'suppressed_pistol' ? 0.24
      : shape === 'revolver' ? 0.22
      : shape === 'lmg' ? 0.32
      : shape === 'cannon' ? 0.28
      : shape === 'rifle' || shape === 'ak_rifle' || shape === 'bullpup' ? 0.24
      : shape === 'shotgun' ? 0.22
      : isPistol ? 0.08
      : 0.14;
    const w = shape === 'cannon' || shape === 'lmg' ? 0.128 : shape === 'p90' ? 0.092 : isPistol ? 0.058 : 0.084;
    const h = shape === 'cannon' || shape === 'lmg' ? 0.155 : shape === 'vector' ? 0.14 : isPistol ? 0.09 : 0.122;

    // 1. Lower Receiver Frame
    const lowerRec = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, h * 0.55, recLen), shape === 'p90' || shape === 'bullpup' ? receiverMat : polymerMat);
    lowerRec.position.set(0, -h * 0.2, 0.02);
    lowerRec.castShadow = true;
    unit.add(lowerRec);

    // 2. Upper Receiver / Slide / Revolver Cylinder
    const upperTarget = attachAnimatedRefs && isPistol && shape !== 'revolver' ? boltGroup : unit;
    if (attachAnimatedRefs && isPistol && shape !== 'revolver') unit.add(boltGroup);

    if (shape === 'revolver') {
      // Distinctive 6-shot revolving cylinder + animated hammer + open top strap
      const revTarget = attachAnimatedRefs ? boltGroup : unit;
      if (attachAnimatedRefs) unit.add(boltGroup);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.12, 12), titaniumMat);
      cyl.rotation.x = Math.PI / 2;
      cyl.position.set(0, h * 0.15, -0.02);
      const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.042, 0.032), darkSteelMat);
      hammer.position.set(0, h * 0.44, recLen * 0.34);
      hammer.rotation.x = -0.35;
      revTarget.add(cyl, hammer);
      const topStrap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.026, recLen * 0.92), receiverMat);
      topStrap.position.set(0, h * 0.62, -0.04);
      const underLug = new THREE.Mesh(new THREE.BoxGeometry(w * 0.65, 0.036, 0.26), receiverMat);
      underLug.position.set(0, h * 0.04, -0.25);
      unit.add(topStrap, underLug);
    } else {
      const upperRec = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.56, recLen * 1.04), receiverMat);
      upperRec.position.set(0, h * 0.24, 0.01);
      upperRec.castShadow = true;
      upperTarget.add(upperRec);

      const upperCrown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.16, recLen * 0.98), darkSteelMat);
      upperCrown.position.set(0, h * 0.54, 0.01);
      upperTarget.add(upperCrown);
    }

    // Ejection port / Bolt carrier / Pistol serrations
    if (!isPistol) {
      if (attachAnimatedRefs) unit.add(boltGroup);
      const boltTarget = attachAnimatedRefs ? boltGroup : unit;
      const bolt = new THREE.Mesh(new THREE.BoxGeometry(w * 0.35, h * 0.32, 0.15), titaniumMat);
      bolt.position.set(w * 0.38, h * 0.22, -0.02);
      const chargeHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.045, 8), darkSteelMat);
      chargeHandle.rotation.z = Math.PI / 2;
      chargeHandle.position.set(w * 0.58, h * 0.24, 0.06);
      boltTarget.add(bolt, chargeHandle);
    } else if (shape !== 'revolver') {
      for (let i = 0; i < 5; i++) {
        const ser = new THREE.Mesh(new THREE.BoxGeometry(w + 0.004, h * 0.36, 0.008), darkSteelMat);
        ser.position.set(0, h * 0.24, recLen * 0.24 + i * 0.016);
        upperTarget.add(ser);
      }
    }

    // 3. Handguard / AK Gas Tube / P90 Top Magazine / Vector Angled Shroud / Bullpup Carry Handle
    const hgZ = -recLen * 0.5 - handguardLen * 0.5 + 0.02;
    if (!isPistol) {
      const hgMat = shape === 'ak_rifle' ? furnitureMat : shape === 'scar_l' as unknown ? receiverMat : darkSteelMat;
      const hg = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, h * 0.84, handguardLen), hgMat);
      hg.position.set(0, 0.005, hgZ);
      hg.castShadow = true;
      unit.add(hg);

      if (shape === 'ak_rifle') {
        const gasTube = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, handguardLen * 0.95, 10), darkSteelMat);
        gasTube.rotation.x = Math.PI / 2;
        gasTube.position.set(0, h * 0.52, hgZ);
        unit.add(gasTube);
      } else if (shape === 'bullpup') {
        // Tall FAMAS/AUG carry handle bridge
        const handleBridge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.026, recLen * 0.92), darkSteelMat);
        handleBridge.position.set(0, h * 1.15, -0.05);
        const postF = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 0.08, 0.036), darkSteelMat);
        postF.position.set(0, h * 0.84, -0.22);
        const postR = postF.clone();
        postR.position.z = 0.14;
        unit.add(handleBridge, postF, postR);
      } else if (shape === 'p90') {
        // Signature horizontal translucent top magazine
        const topMag = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.044, recLen * 0.92), opticGlassMat);
        topMag.position.set(0, h * 0.64, -0.04);
        unit.add(topMag);
      } else if (shape === 'vector') {
        // Angled Super-V recoil shroud ahead of trigger
        const shroud = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, h * 1.25, 0.15), receiverMat);
        shroud.position.set(0, -h * 0.52, -0.11);
        shroud.rotation.x = -0.32;
        unit.add(shroud);
      } else if (shape === 'shotgun') {
        // Under-barrel tubular magazine + textured pump slide
        const magTube = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, handguardLen + 0.14, 12), darkSteelMat);
        magTube.rotation.x = Math.PI / 2;
        magTube.position.set(0, -h * 0.24, hgZ - 0.04);
        const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.22, 12), furnitureMat);
        pump.rotation.x = Math.PI / 2;
        pump.position.set(0, -h * 0.24, hgZ + 0.02);
        unit.add(magTube, pump);
      } else if (shape === 'sniper' || shape === 'lmg') {
        // Folded tactical bipod legs under front handguard
        for (const bx of [-0.048, 0.048]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 8), darkSteelMat);
          leg.position.set(bx, -h * 0.62, hgZ - handguardLen * 0.35);
          leg.rotation.z = bx < 0 ? 0.3 : -0.3;
          unit.add(leg);
        }
      }

      if (shape === 'rifle' || shape === 'cannon' || shape === 'lmg') {
        const foregrip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.46, 0.09, 0.044), polymerMat);
        foregrip.position.set(0, -h * 0.56 - 0.02, hgZ - 0.01);
        foregrip.rotation.x = 0.2;
        unit.add(foregrip);
      }
    } else {
      const underRail = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 0.02, 0.14), darkSteelMat);
      underRail.position.set(0, -h * 0.5, -recLen * 0.28);
      unit.add(underRail);
    }

    // 4. Precision Picatinny Top Rail Teeth
    const totalTopLen = isPistol ? recLen * 0.65 : recLen * 0.85 + handguardLen * 0.85;
    const railStartZ = recLen * 0.34;
    const teethCount = Math.min(16, Math.max(5, Math.floor(totalTopLen / 0.05)));
    for (let i = 0; i < teethCount; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(w * 0.5, 0.011, 0.018), darkSteelMat);
      tooth.position.set(0, h * 0.63, railStartZ - i * (totalTopLen / teethCount));
      unit.add(tooth);
    }

    // 5. Fluted Outer Barrel + Muzzle Brake / Suppressor
    const barrelStartZ = isPistol ? -recLen * 0.44 : hgZ - handguardLen * 0.46;
    const barrelLenTotal = barrelExtra + 0.1;
    const barrelRadius = shape === 'cannon' ? 0.04 : shape === 'shotgun' ? 0.026 : shape === 'suppressed_pistol' ? 0.024 : isPistol ? 0.015 : 0.019;
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelRadius, barrelRadius * 1.05, barrelLenTotal, 14),
      darkSteelMat
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, h * 0.18, barrelStartZ - barrelLenTotal * 0.5);
    unit.add(barrel);

    const muzzleZ = barrelStartZ - barrelLenTotal;
    if (shape === 'suppressed_pistol') {
      const supRing = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.19, 14), darkSteelMat);
      supRing.rotation.x = Math.PI / 2;
      supRing.position.set(0, h * 0.18, muzzleZ + 0.08);
      unit.add(supRing);
    } else {
      const brake = new THREE.Mesh(
        new THREE.CylinderGeometry(barrelRadius * 1.38, barrelRadius * 1.22, 0.068, 8),
        darkSteelMat
      );
      brake.rotation.x = Math.PI / 2;
      brake.position.set(0, h * 0.18, muzzleZ - 0.018);
      unit.add(brake);
    }

    // 6. Trigger Guard, Trigger & Textured Pistol Grip
    const guardBottom = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 0.014, 0.11), darkSteelMat);
    guardBottom.position.set(0, -h * 0.72, 0.07);
    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.045, 0.014), titaniumMat);
    trigger.position.set(0, -h * 0.56, 0.09);
    trigger.rotation.x = 0.25;

    const grip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.19, 0.078), isWoodFurniture && isPistol ? furnitureMat : polymerMat);
    grip.position.set(0, -h * 0.95, 0.18);
    grip.rotation.x = 0.3;
    const gripBase = new THREE.Mesh(new THREE.BoxGeometry(w * 0.84, 0.022, 0.088), trimMat);
    gripBase.position.set(0, -h * 1.56, 0.21);
    gripBase.rotation.x = 0.3;
    unit.add(guardBottom, trigger, grip, gripBase);

    // 7. Detachable Magazine (distinctive per weapon class: curved AK mag, LMG ammo box, rear bullpup mag, vertical SMG/Vector mag)
    const magTarget = attachAnimatedRefs ? magazineGroup : unit;
    if (attachAnimatedRefs) unit.add(magazineGroup);

    if (shape === 'lmg') {
      const boxMag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.19, 0.15), new THREE.MeshStandardMaterial({ color: 0x3b4834, roughness: 0.7, metalness: 0.2 }));
      boxMag.position.set(0, -h * 0.95, -0.06);
      magTarget.add(boxMag);
    } else if (shape === 'ak_rifle') {
      const upperMag = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, 0.14, 0.072), darkSteelMat);
      upperMag.position.set(0, -h * 0.75, -0.05);
      upperMag.rotation.x = -0.18;
      const lowerMag = new THREE.Mesh(new THREE.BoxGeometry(w * 0.54, 0.15, 0.07), darkSteelMat);
      lowerMag.position.set(0, -h * 1.65, -0.105);
      lowerMag.rotation.x = -0.45;
      magTarget.add(upperMag, lowerMag);
    } else if (shape !== 'revolver' && shape !== 'p90' && shape !== 'shotgun') {
      const magH = shape === 'cannon' ? 0.24 : isSmgFamily ? 0.24 : isPistol ? 0.15 : 0.21;
      const magW = w * 0.56;
      const magD = isPistol ? 0.052 : isSmgFamily ? 0.048 : 0.074;
      const magZ = shape === 'bullpup' ? 0.34 : isPistol || shape === 'uzi' ? 0.18 : shape === 'vector' ? -0.13 : -0.05;
      const magMesh = new THREE.Mesh(new THREE.BoxGeometry(magW, magH, magD), darkSteelMat);
      magMesh.position.set(0, -h * 0.95, magZ);
      magMesh.rotation.x = isPistol || shape === 'uzi' ? 0.3 : shape === 'vector' ? -0.32 : -0.14;
      magTarget.add(magMesh);
    }

    // 8. Collapsible / Wooden / Folding Buttstock
    if (isLong || shape === 'shotgun' || isSmgFamily) {
      const stockMat = shape === 'ak_rifle' || shape === 'm870_shotgun' as unknown ? furnitureMat : polymerMat;
      const bufferTube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 10), darkSteelMat);
      bufferTube.rotation.x = Math.PI / 2;
      bufferTube.position.set(0, h * 0.08, recLen * 0.5 + 0.12);

      const stockBody = new THREE.Mesh(new THREE.BoxGeometry(w * 0.66, h * 0.95, 0.22), stockMat);
      stockBody.position.set(0, -0.015, recLen * 0.5 + 0.24);
      const buttPad = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 1.04, 0.032), darkSteelMat);
      buttPad.position.set(0, -0.02, recLen * 0.5 + 0.35);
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

export function buildEquipment3D(equipmentId: string): THREE.Group {
  const group = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1d232b, metalness: 0.85, roughness: 0.3 });
  const oliveMat = new THREE.MeshStandardMaterial({ color: 0x45543a, metalness: 0.25, roughness: 0.58 });
  const accentMap: Record<string, number> = {
    frag_grenade: 0xfacc15,
    smoke_grenade: 0x94a3b8,
    flashbang: 0xfef08a,
    stun_grenade: 0x38bdf8,
    energy_grenade: 0xff6b35,
    emp_pulse: 0x00f0ff,
    shield_device: 0x38bdf8,
    repair_module: 0x10b981,
    tactical_scanner: 0xa855f7,
    drone_disruptor: 0xfacc15,
    decoy_device: 0xec4899,
  };
  const accentHex = accentMap[equipmentId] || 0x38bdf8;
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.55,
    metalness: 0.45,
    roughness: 0.22,
  });

  if (equipmentId === 'frag_grenade') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), oliveMat);
    body.scale.set(1, 1.15, 1);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.014, 8, 24), accentMat);
    band.rotation.x = Math.PI / 2;
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.14, 12), darkMetal);
    fuse.position.y = 0.29;
    const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.32, 0.025), darkMetal);
    spoon.position.set(0.18, 0.14, 0);
    spoon.rotation.z = -0.35;
    const pin = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.01, 8, 16), new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.9, roughness: 0.2 }));
    pin.position.set(-0.11, 0.32, 0);
    group.add(body, band, fuse, spoon, pin);
  } else if (equipmentId === 'smoke_grenade' || equipmentId === 'flashbang' || equipmentId === 'stun_grenade') {
    const canister = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.48, 18), darkMetal);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.144, 0.144, 0.1, 18), accentMat);
    stripe.position.y = 0.05;
    const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.1, 12), darkMetal);
    topCap.position.y = 0.28;
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.36, 0.02), darkMetal);
    lever.position.set(0.16, 0.06, 0);
    group.add(canister, stripe, topCap, lever);
  } else if (equipmentId === 'shield_device') {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.88, 0.07), darkMetal);
    const viewport = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.08), new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, metalness: 0.9, roughness: 0.08 }));
    viewport.position.set(0, 0.22, 0.005);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.085), accentMat);
    trim.position.y = -0.05;
    group.add(plate, viewport, trim);
  } else if (equipmentId === 'repair_module') {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.4, 0.24), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4, metalness: 0.2 }));
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.065, 0.26), accentMat);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.22, 0.26), accentMat);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 16, Math.PI), darkMetal);
    handle.position.y = 0.2;
    group.add(box, crossH, crossV, handle);
  } else {
    // Energy / EMP / Scanner / Disruptor / Decoy high-tech tactical module
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), darkMetal);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.022, 10, 28), accentMat);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.018, 10, 28), accentMat);
    ring2.rotation.x = Math.PI / 2;
    const emitter = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), accentMat);
    group.add(core, ring1, ring2, emitter);
  }
  return group;
}

export interface CharacterOutfitOptions {
  gender?: 'male' | 'female';
  skinTone?: string;
  hairstyle?: string;
  jacketColor?: string;
  pantColor?: string;
  bootColor?: string;
  maskColor?: string;
  backpackColor?: string;
}

/**
 * Builds a complete head-to-toe realistic 3D tactical military operator with:
 * - Male / Female body proportions, selectable skin tone & hairstyles (or full FAST ballistic helmet)
 * - Tactical Jacket (torso + sleeves) & Combat Uniform Trousers + Combat Boots
 * - Animatable limb pivots (`group.userData.limbs`) for smooth Third-Person walk/sprint/crouch/jump!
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
  const torsoW = isFemale ? 0.37 : 0.44;
  const shoulderX = isFemale ? 0.26 : 0.3;

  const skinMap: Record<string, string> = {
    fair: '#d8ab8a',
    tan: '#c58f68',
    olive: '#b37d56',
    brown: '#8d5b3c',
    deep: '#5c3824',
  };
  const skinHex = skinMap[outfit?.skinTone || 'tan'] || '#c58f68';
  const hairstyle = outfit?.hairstyle || 'tactical_fade';
  const showFaceAndHair = hairstyle !== 'helmet_full';

  const jacketTex = getTacticalFabricTexture(outfit?.jacketColor || '#3b4736', '#1b211a');
  const pantTex = getTacticalFabricTexture(outfit?.pantColor || '#2c342b', '#171b17');
  const brushedBump = getBrushedMetalBump();
  const gripBump = getPolymerGripBump();

  const skinMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinHex), metalness: 0.04, roughness: 0.68 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1512, metalness: 0.08, roughness: 0.85 });
  const jacketMat = new THREE.MeshStandardMaterial({ map: jacketTex, metalness: 0.08, roughness: 0.84 });
  const uniformMat = new THREE.MeshStandardMaterial({ map: pantTex, metalness: 0.06, roughness: 0.88 });
  const armorPlateMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(def.primaryColor).lerp(new THREE.Color(0x1f2630), 0.58),
    metalness: 0.68,
    roughness: 0.36,
    bumpMap: brushedBump,
    bumpScale: 0.008,
  });
  const vestMat = new THREE.MeshStandardMaterial({ color: 0x1d2228, metalness: 0.18, roughness: 0.78, bumpMap: gripBump, bumpScale: 0.012 });
  const packMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(outfit?.backpackColor || '#2b3329'), metalness: 0.14, roughness: 0.82, bumpMap: gripBump, bumpScale: 0.01 });
  const maskMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(outfit?.maskColor || '#181b20'), metalness: 0.15, roughness: 0.76 });
  const bootMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(outfit?.bootColor || '#14161a'), metalness: 0.12, roughness: 0.82 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(armorAccentHex || def.visorColor),
    emissive: new THREE.Color(armorAccentHex || def.visorColor),
    emissiveIntensity: 0.45,
    metalness: 0.92,
    roughness: 0.12,
  });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x20262e, metalness: 0.85, roughness: 0.28 });

  // 1. Articulated Leg Pivots (at hip height y = 0.86 so Third-Person stride swings cleanly!)
  const makeLeg = (sx: number) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(sx, 0.86, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.086 : 0.095, 0.078, 0.44, 12), uniformMat);
    thigh.position.set(0, -0.2, 0);
    thigh.castShadow = true;
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.064, 0.4, 12), uniformMat);
    shin.position.set(0, -0.58, -0.01);
    shin.castShadow = true;
    const kneePad = new THREE.Mesh(new THREE.BoxGeometry(0.122, 0.135, 0.086), armorPlateMat);
    kneePad.position.set(0, -0.39, 0.066);
    const bootUpper = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.11, 0.24), bootMat);
    bootUpper.position.set(0, -0.78, 0.03);
    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.035, 0.26), steelMat);
    bootSole.position.set(0, -0.842, 0.035);
    legPivot.add(thigh, shin, kneePad, bootUpper, bootSole);
    if (sx > 0) {
      const holster = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.18, 0.11), vestMat);
      holster.position.set(0.085, -0.22, 0.01);
      legPivot.add(holster);
    }
    return legPivot;
  };
  const leftLeg = makeLeg(-0.145);
  const rightLeg = makeLeg(0.145);
  group.add(leftLeg, rightLeg);

  // 2. Pelvis, Tactical Utility Belt & Upper Body Group
  const upperBody = new THREE.Group();
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.38 : 0.42, 0.17, 0.24), uniformMat);
  pelvis.position.set(0, 0.88, 0);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.42 : 0.46, 0.075, 0.27), vestMat);
  belt.position.set(0, 0.94, 0);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 0.03), steelMat);
  buckle.position.set(0, 0.94, 0.145);
  group.add(pelvis, belt, buckle, upperBody);

  // 3. Tactical Jacket Torso + Collar + MOLLE Plate Carrier + Mag Pouches + Backpack
  const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.56, 0.25), jacketMat);
  torso.position.set(0, 1.24, 0);
  torso.castShadow = true;
  const jacketCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.132, 0.09, 12), jacketMat);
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
    upperBody.add(pouch);
  }
  const radio = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.13, 0.045), steelMat);
  radio.position.set(-0.16, 1.33, 0.165);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.36, 6), steelMat);
  antenna.position.set(-0.175, 1.54, 0.165);
  upperBody.add(torso, jacketCollar, frontPlate, backPlate, backpack, packPouch, radio, antenna);

  // 4. Articulated Arms + Shoulder Pads + Gloved Hands
  const makeArm = (sx: number) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(sx * shoulderX, 1.43, 0);
    const shoulder = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.165, 0.2), armorPlateMat);
    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.062 : 0.072, 0.058, 0.3, 10), jacketMat);
    upperArm.position.set(sx * 0.01, -0.19, 0.04);
    upperArm.rotation.x = -0.35;
    const foreArm = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.046, 0.28, 10), jacketMat);
    foreArm.position.set(-sx * 0.03, -0.33, sx === 1 ? 0.22 : 0.25);
    foreArm.rotation.x = -1.15;
    foreArm.rotation.z = sx * 0.24;
    const glove = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.072, 0.09), bootMat);
    glove.position.set(sx === 1 ? -0.11 : 0.21, -0.36, sx === 1 ? 0.36 : 0.44);
    armPivot.add(shoulder, upperArm, foreArm, glove);
    return armPivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  upperBody.add(leftArm, rightArm);

  // 5. Realistic Head (Skin + Eyes + Hairstyle OR Full Tactical Helmet + Goggles)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 0.11, 10), showFaceAndHair ? skinMat : maskMat);
  neck.position.set(0, 1.56, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 16), showFaceAndHair ? skinMat : maskMat);
  head.position.set(0, 1.69, 0);
  upperBody.add(neck, head);

  if (showFaceAndHair) {
    // Realistic facial details: tactical half-mask lower cover + eyes + eyebrows + chosen hairstyle
    const halfMask = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.075, 0.11), maskMat);
    halfMask.position.set(0, 1.635, 0.065);
    for (const ex of [-0.044, 0.044]) {
      const eyeWhite = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.014, 0.012), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
      eyeWhite.position.set(ex, 1.71, 0.122);
      const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.014), new THREE.MeshStandardMaterial({ color: 0x111827 }));
      pupil.position.set(ex, 1.71, 0.126);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.008, 0.014), hairMat);
      brow.position.set(ex, 1.73, 0.124);
      upperBody.add(eyeWhite, pupil, brow);
    }
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.138, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
    hairCap.position.set(0, 1.71, -0.008);
    upperBody.add(halfMask, hairCap);

    if (hairstyle === 'ponytail' || (isFemale && hairstyle === 'tactical_fade')) {
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.018, 0.24, 10), hairMat);
      tail.position.set(0, 1.66, -0.155);
      tail.rotation.x = 0.42;
      upperBody.add(tail);
    } else if (hairstyle === 'combat_bun') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), hairMat);
      bun.position.set(0, 1.75, -0.145);
      upperBody.add(bun);
    }
    // Comms headset band & tactical shades
    for (const sx of [-1, 1]) {
      const earCup = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.036, 12), steelMat);
      earCup.rotation.z = Math.PI / 2;
      earCup.position.set(sx * 0.145, 1.69, 0.0);
      upperBody.add(earCup);
    }
  } else {
    const respirator = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.065, 0.07), steelMat);
    respirator.position.set(0, 1.635, 0.105);
    const helmetDome = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), armorPlateMat);
    helmetDome.position.set(0, 1.71, -0.005);
    helmetDome.castShadow = true;
    const nvgMount = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.065, 0.032), steelMat);
    nvgMount.position.set(0, 1.77, 0.155);
    for (const sx of [-1, 1]) {
      const earCup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.042, 12), steelMat);
      earCup.rotation.z = Math.PI / 2;
      earCup.position.set(sx * 0.15, 1.69, 0.0);
      upperBody.add(earCup);
    }
    const goggleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.072, 0.08), steelMat);
    goggleFrame.position.set(0, 1.705, 0.105);
    const visorLens = new THREE.Mesh(new THREE.BoxGeometry(0.195, 0.054, 0.025), visorMat);
    visorLens.position.set(0, 1.705, 0.145);
    upperBody.add(respirator, helmetDome, nvgMount, goggleFrame, visorLens);
  }

  // 6. Equipped Realistic 3D Weapon held at low-ready across chest
  const { group: weapon } = buildWeapon3D(equippedWeaponId);
  weapon.scale.setScalar(0.88);
  weapon.position.set(0.16, 1.09, 0.42);
  weapon.rotation.set(0.06, 0.62, 0.04);
  upperBody.add(weapon);

  group.userData.limbs = { leftLeg, rightLeg, leftArm, rightArm, upperBody, weapon };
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

  // Realistic Military Aviation Slate-Gray & Brushed Titanium Multi-Rotor / Fixed-Wing UAV Materials (NEVER dark silhouettes!)
  const carbonMat = new THREE.MeshStandardMaterial({
    color: isBoss ? 0x525d6b : type === 'uav_large' ? 0x738190 : type === 'scout_drone' ? 0x62707e : 0x5d6a78,
    metalness: 0.42,
    roughness: 0.42,
    map: getSteelPlateTexture(1),
    bumpMap: getBrushedMetalBump(),
    bumpScale: 0.008,
  });
  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0x9aa6b4,
    metalness: 0.58,
    roughness: 0.32,
  });
  const motorMat = new THREE.MeshStandardMaterial({
    color: 0x3b4450,
    metalness: 0.65,
    roughness: 0.32,
  });
  const rotorMat = new THREE.MeshStandardMaterial({
    color: 0x2d3540,
    metalness: 0.35,
    roughness: 0.45,
    transparent: true,
    opacity: 0.85,
  });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x164e63,
    emissive: accentColor,
    emissiveIntensity: 0.85,
    metalness: 0.8,
    roughness: 0.12,
  });
  const navRed = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const navGreen = new THREE.MeshBasicMaterial({ color: 0x22c55e });

  const isLargeUav = type === 'uav_large';
  const isHex = isBoss || type === 'heavy_shield_drone' || isLargeUav;
  const armCount = isHex ? 6 : 4;
  // v8.1.3 Realistic imposing combat drone scale (clearly visible at tactical combat distances — never tiny specks!)
  const scale = isBoss ? 2.15 : isLargeUav ? 1.95 : type === 'heavy_shield_drone' ? 1.65 : type === 'striker_drone' ? 1.48 : 1.32;
  const armLength = isHex ? 0.88 : 0.72;

  // 1. Sculpted Armored Military Aviation Fuselage, Side Intakes & Avionics Canopy
  const chassisMain = new THREE.Mesh(
    new THREE.BoxGeometry(isLargeUav ? 0.74 : isHex ? 0.68 : 0.54, isHex ? 0.26 : 0.21, isLargeUav ? 1.68 : isHex ? 0.78 : 0.62),
    carbonMat
  );
  chassisMain.castShadow = true;
  const noseBevel = new THREE.Mesh(
    new THREE.CylinderGeometry(isHex ? 0.17 : 0.14, isHex ? 0.22 : 0.18, isHex ? 0.36 : 0.3, 14),
    carbonMat
  );
  noseBevel.rotation.x = Math.PI / 2;
  noseBevel.position.set(0, -0.01, isLargeUav ? 0.78 : isHex ? 0.38 : 0.28);
  group.add(noseBevel);

  // Prominent Front Optical Targeting Eye (matches crisp red optic core for immediate combat readability!)
  const eyeRing = new THREE.Mesh(new THREE.TorusGeometry(isBoss ? 0.16 : 0.125, 0.024, 10, 20), aluminumMat);
  eyeRing.position.set(0, 0.0, isLargeUav ? 0.94 : isHex ? 0.54 : 0.44);
  const eyeCore = new THREE.Mesh(
    new THREE.SphereGeometry(isBoss ? 0.13 : 0.095, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xff2233,
      emissive: accentColor,
      emissiveIntensity: 1.9,
      metalness: 0.3,
      roughness: 0.1,
    })
  );
  eyeCore.position.set(0, 0.0, isLargeUav ? 0.92 : isHex ? 0.52 : 0.42);
  group.add(eyeRing, eyeCore);

  if (isLargeUav) {
    // Swept fixed-wing military Predator/Reaper wings + twin tail stabilizer
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.07, 0.42), aluminumMat);
    wing.position.set(0, 0.04, 0.05);
    const tailH = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.055, 0.24), aluminumMat);
    tailH.position.set(0, 0.13, 0.88);
    const finL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.3, 0.28), carbonMat);
    finL.position.set(-0.38, 0.23, 0.88);
    finL.rotation.z = 0.28;
    const finR = finL.clone();
    finR.position.x = 0.38;
    finR.rotation.z = -0.28;
    group.add(wing, tailH, finL, finR);
  }
  const batteryDeck = new THREE.Mesh(
    new THREE.BoxGeometry(isHex ? 0.52 : 0.38, 0.11, isHex ? 0.54 : 0.42),
    aluminumMat
  );
  batteryDeck.position.set(0, isHex ? 0.16 : 0.13, -0.02);
  const gpsMast = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.16, 8), motorMat);
  gpsMast.position.set(0, isHex ? 0.28 : 0.22, -0.08);
  const gpsPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.028, 14), carbonMat);
  gpsPuck.position.set(0, isHex ? 0.36 : 0.3, -0.08);
  group.add(chassisMain, batteryDeck, gpsMast, gpsPuck);

  // Subtle floating tactical targeting chevron above hostile combat drones (instant spatial depth cue)
  if (type !== 'practice_target') {
    const chev = new THREE.Mesh(
      new THREE.ConeGeometry(isBoss ? 0.16 : 0.11, isBoss ? 0.22 : 0.15, 3),
      new THREE.MeshBasicMaterial({ color: 0xff2e44 })
    );
    chev.rotation.x = Math.PI;
    chev.position.set(0, isHex ? 0.66 : 0.54, 0);
    group.add(chev);
  }

  // 2. Multi-Rotor Tubular Carbon Arms, Brushless Motors, Shrouds & Animated Spinning Propellers
  for (let i = 0; i < armCount; i++) {
    const angle = (i / armCount) * Math.PI * 2 + (armCount === 4 ? Math.PI / 4 : 0);
    const dirX = Math.cos(angle);
    const dirZ = Math.sin(angle);

    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, armLength, 10), carbonMat);
    boom.rotation.z = Math.PI / 2;
    boom.rotation.y = -angle;
    boom.position.set(dirX * armLength * 0.52, 0.04, dirZ * armLength * 0.52);
    group.add(boom);

    const tipX = dirX * armLength;
    const tipZ = dirZ * armLength;

    // Brushless motor bell
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.088, 12), motorMat);
    motor.position.set(tipX, 0.08, tipZ);
    group.add(motor);

    // Bright navigation LED under each arm tip (red port / green starboard)
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), dirX < 0 ? navRed : navGreen);
    led.position.set(tipX, 0.012, tipZ);
    group.add(led);

    // Protective carbon-aluminum rotor shroud ring on all combat drones
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.016, 8, 22), aluminumMat);
    guard.rotation.x = Math.PI / 2;
    guard.position.set(tipX, 0.125, tipZ);
    group.add(guard);

    // Animated Dual-Blade Propeller Assembly
    const rotorPivot = new THREE.Group();
    rotorPivot.position.set(tipX, 0.132, tipZ);
    const bladeA = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.01, 0.044), rotorMat);
    const bladeB = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.01, 0.48), rotorMat);
    const spinner = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.034, 10), aluminumMat);
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.25, 16),
      new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    disc.rotation.x = -Math.PI / 2;
    rotorPivot.add(bladeA, bladeB, spinner, disc);
    group.add(rotorPivot);
    rotors.push(rotorPivot);
  }

  // 3. Carbon Landing Skids
  for (const sx of [-1, 1]) {
    const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 8), motorMat);
    leg1.position.set(sx * (isHex ? 0.3 : 0.22), -0.2, 0.16);
    leg1.rotation.z = sx * 0.22;
    const leg2 = leg1.clone();
    leg2.position.z = -0.16;
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, isHex ? 0.72 : 0.56, 8), motorMat);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(sx * (isHex ? 0.34 : 0.26), -0.34, 0);
    group.add(leg1, leg2, skid);
  }

  // 4. Underslung 3-Axis Optical Camera Gimbal (Targetable Precision Core!) + Weapon Emitter Pods
  const gimbalBracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), aluminumMat);
  gimbalBracket.position.set(0, -0.15, 0.2);
  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(isBoss ? 0.14 : 0.11, 16, 16), motorMat);
  coreMesh.position.set(0, -0.21, 0.26);
  const camLens = new THREE.Mesh(new THREE.CircleGeometry(isBoss ? 0.085 : 0.068, 16), lensMat);
  camLens.position.set(0, -0.21, 0.372);
  group.add(gimbalBracket, coreMesh, camLens);

  if (type !== 'practice_target') {
    for (const sx of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, isBoss ? 0.52 : 0.36, 10), motorMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sx * (isBoss ? 0.24 : 0.18), -0.16, 0.18);
      group.add(pod);
    }
  }

  let shieldMesh: THREE.Mesh | undefined;
  if (isBoss || type === 'heavy_shield_drone' || type === 'emp_disruptor') {
    const shieldMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.13,
      wireframe: true,
    });
    shieldMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(isBoss ? 1.25 : 0.88, 1), shieldMat);
    group.add(shieldMesh);
  }

  group.scale.setScalar(scale);
  return { group, coreMesh, shieldMesh, rotors };
}
