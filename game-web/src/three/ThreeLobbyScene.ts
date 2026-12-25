// Mobeen Strike AR v8.0.0 — Realistic Skeletal-Rigged Human Operator 3D Command Hangar & Emotes Scene
// Created by Sardar Mobeen — Mobeen Digital Solutions
// Uses ONLY realistic skeletal-rigged human operator GLBs (soldier_male, operator_female, recon_agent),
// bone-attached weapon grip, 24 distinct operator appearances (headgear/beards/skin/build/PBR uniforms),
// natural breathing/head micro-movement, 360° rotation/zoom, and 12 live blended Character Emotes.

import * as THREE from 'three';
import { CHARACTERS, EMOTES } from '../data/catalog';
import type { CharacterId, EmoteId, GraphicsPreset, WeaponId } from '../types/game';
import { assetManager, resolveCharacterModelId, type CharacterModelId } from './AssetManager';
import { applyTacticalEnvironment, getSteelPlateTexture } from './PbrMaterials';
import type { CharacterOutfitOptions } from './ThreeAssetFactory';

export class ThreeLobbyScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private operatorRoot = new THREE.Group();
  private mixer: THREE.AnimationMixer | null = null;
  private activeAction: THREE.AnimationAction | null = null;
  private clock = new THREE.Clock();
  private patrolDrones: Array<{ group: THREE.Group; angle: number; radius: number; height: number; speed: number }> = [];
  private holoRing1: THREE.Mesh;
  private holoRing2: THREE.Mesh;
  private particles: THREE.Points;
  private rafId = 0;
  private running = false;
  private disposed = false;
  private userRotY = 0;
  private targetCamZ = 3.15;
  private currentCamZ = 3.15;
  private dragging = false;
  private lastX = 0;
  private canvas: HTMLCanvasElement;
  private shadows: boolean;
  private currentCharacterId: CharacterId;
  private currentWeaponId: WeaponId;
  private currentSkinId = 'matte_black';
  private startupMode = false;

  // Skeletal bone references for realistic hand-grip, subtle breathing, head look & live 12-Emote blending
  private rightHandBone: THREE.Object3D | null = null;
  private rightArmBone: THREE.Object3D | null = null;
  private rightForeArmBone: THREE.Object3D | null = null;
  private leftArmBone: THREE.Object3D | null = null;
  private headBone: THREE.Object3D | null = null;
  private spineBone: THREE.Object3D | null = null;
  private hipsBone: THREE.Object3D | null = null;
  private activeEmote: EmoteId | null = null;
  private emoteStartSec = 0;
  private emoteDurationSec = 2.6;

  constructor(
    canvas: HTMLCanvasElement,
    opts: {
      characterId: CharacterId;
      armorColor: string;
      weaponId: WeaponId;
      skinId?: string;
      graphics: GraphicsPreset;
      outfit?: CharacterOutfitOptions;
      startupMode?: boolean;
    }
  ) {
    this.canvas = canvas;
    const isLow = opts.graphics === 'low' || opts.graphics === 'normal';
    const isUltra = opts.graphics === 'ultra_hd' || opts.graphics === 'ultra' || opts.graphics === 'hd';
    this.shadows = !isLow;
    this.currentCharacterId = opts.characterId;
    this.currentWeaponId = opts.weaponId;
    this.currentSkinId = opts.skinId || 'matte_black';
    this.startupMode = Boolean(opts.startupMode);
    if (this.startupMode) {
      this.targetCamZ = 2.75;
      this.currentCamZ = 2.75;
    }
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isLow, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(isLow ? 1 : Math.min(window.devicePixelRatio || 1, isUltra ? 2.0 : 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    if (this.shadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);

    // Frame complete head-to-toe realistic human operator cleanly across mobile & desktop
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    this.camera.position.set(0, 1.08, this.currentCamZ);
    this.camera.lookAt(0, 0.96, 0);

    // Cinematic Military Command Hangar 3-Point + Warm Amber Rim Lighting
    this.scene.add(new THREE.HemisphereLight(0xdbeafe, 0x161b22, 1.08));

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.85);
    keyLight.position.set(3.4, 5.8, 4.4);
    if (this.shadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(isUltra ? 2048 : 1024, isUltra ? 2048 : 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
    }
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.9);
    rimLight.position.set(-3.8, 3.2, -3.2);
    this.scene.add(rimLight);

    const warmSpot = new THREE.PointLight(0xd4a64a, 2.3, 12);
    warmSpot.position.set(2.4, 2.5, -2.0);
    this.scene.add(warmSpot);

    const floorTex = getSteelPlateTexture(4);
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: 0x1c232d,
      metalness: 0.84,
      roughness: 0.26,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.15, 0.08, 44), pedestalMat);
    pedestal.position.y = -0.04;
    pedestal.receiveShadow = this.shadows;
    this.scene.add(pedestal);

    this.holoRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.04, 0.011, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xd4a64a, transparent: true, opacity: 0.62 })
    );
    this.holoRing1.rotation.x = Math.PI / 2;
    this.holoRing1.position.y = 0.014;
    this.scene.add(this.holoRing1);

    this.holoRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.007, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.36 })
    );
    this.holoRing2.rotation.x = Math.PI / 2;
    this.holoRing2.position.y = 0.016;
    this.scene.add(this.holoRing2);

    this.scene.add(this.operatorRoot);

    const modelId = resolveCharacterModelId(opts.characterId, opts.outfit?.gender);
    void this.loadOperatorModel(modelId, opts.outfit?.jacketColor || opts.armorColor, opts.characterId, opts.weaponId, this.currentSkinId);

    // Subtle orbiting military recon UAVs overhead in hangar
    const droneSpecs: Array<{ id: 'drone_scout' | 'drone_uav_large'; radius: number; height: number; speed: number; angle: number; scale: number }> = [
      { id: 'drone_scout', radius: 2.8, height: 2.25, speed: 0.42, angle: 0.5, scale: 0.46 },
      { id: 'drone_uav_large', radius: 4.2, height: 2.85, speed: -0.24, angle: 3.1, scale: 0.26 },
    ];
    for (const ds of droneSpecs) {
      const container = new THREE.Group();
      this.scene.add(container);
      this.patrolDrones.push({ group: container, angle: ds.angle, radius: ds.radius, height: ds.height, speed: ds.speed });
      void assetManager.loadShowcaseGlb(ds.id, false).then((glb) => {
        if (!glb || this.disposed) return;
        glb.scale.setScalar(ds.scale);
        container.add(glb);
      });
    }

    const count = isLow ? 36 : isUltra ? 150 : 96;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 9.0;
      pos[i * 3 + 1] = 0.2 + Math.random() * 4.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.024, transparent: true, opacity: 0.36 })
    );
    this.scene.add(this.particles);

    this.resize();
    window.addEventListener('resize', this.resize);
    this.canvas.addEventListener('pointerdown', this.onDown);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);

    this.running = true;
    this.animate();
  }

  /** Play any of the 12 realistic military/social emotes on the live 3D operator */
  playEmote(emoteId: EmoteId): void {
    const def = EMOTES.find((e) => e.id === emoteId);
    this.activeEmote = emoteId;
    this.emoteStartSec = this.clock.elapsedTime;
    this.emoteDurationSec = def?.durationSec || 2.6;
  }

  async setCharacter(characterId: CharacterId, weaponId?: WeaponId, skinId?: string, gender?: 'male' | 'female', tint?: string): Promise<void> {
    this.currentCharacterId = characterId;
    if (weaponId) this.currentWeaponId = weaponId;
    if (skinId) this.currentSkinId = skinId;
    const modelId = resolveCharacterModelId(characterId, gender);
    await this.loadOperatorModel(modelId, tint, characterId, this.currentWeaponId, this.currentSkinId);
  }

  async loadOperatorModel(
    modelId: CharacterModelId,
    _outfitTintHex?: string,
    characterId?: CharacterId,
    weaponId?: WeaponId,
    skinId?: string
  ): Promise<void> {
    const rig = await assetManager.loadCharacterRig(modelId, this.shadows);
    if (!rig || this.disposed) return;

    while (this.operatorRoot.children.length > 0) {
      this.operatorRoot.remove(this.operatorRoot.children[0]);
    }
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer = null;
    }
    this.rightHandBone = null;
    this.rightArmBone = null;
    this.rightForeArmBone = null;
    this.leftArmBone = null;
    this.headBone = null;
    this.spineBone = null;
    this.hipsBone = null;

    const model = rig.group;
    const charKey = characterId || this.currentCharacterId;
    const charDef = CHARACTERS.find((c) => c.id === charKey);

    // Normalize bounding box to realistic human stature + operator-specific build proportions
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    const targetH = charDef?.gender === 'female' ? 1.72 : 1.82;
    const baseScale = size.y > 0.05 ? targetH / size.y : 1;
    const bScale = charDef?.buildScale || [1, 1, 1];
    model.scale.set(baseScale * bScale[0], baseScale * bScale[1], baseScale * bScale[2]);

    const scaledBox = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= scaledBox.min.y;

    if (modelId === 'soldier_male') {
      model.rotation.y = Math.PI;
    }

    // Apply dedicated 1024x1024 HD PBR uniform + realistic facial skin tone, headgear, beard & pack
    assetManager.applyCharacterPbrTexture(model, charKey, charDef ? {
      skinTone: charDef.skinTone,
      primaryColor: charDef.primaryColor,
      facialHair: charDef.facialHair,
      headgear: charDef.headgear,
      hairColor: charDef.hairColor,
      buildScale: charDef.buildScale,
    } : undefined);

    // Discover skeletal bones for direct hand weapon rigging, breathing, head look & live emotes
    model.traverse((obj) => {
      const n = obj.name.toLowerCase();
      if (!this.rightHandBone && (n.includes('righthand') || n.endsWith('hand_r') || n.includes('r_hand'))) this.rightHandBone = obj;
      if (!this.rightArmBone && (n.includes('rightarm') || n.includes('upperarm_r'))) this.rightArmBone = obj;
      if (!this.rightForeArmBone && (n.includes('rightforearm') || n.includes('lowerarm_r'))) this.rightForeArmBone = obj;
      if (!this.leftArmBone && (n.includes('leftarm') || n.includes('upperarm_l'))) this.leftArmBone = obj;
      if (!this.headBone && (n.includes('head') && !n.includes('end') && !n.includes('mesh'))) this.headBone = obj;
      if (!this.spineBone && (n.includes('spine2') || n.includes('spine1') || n === 'spine')) this.spineBone = obj;
      if (!this.hipsBone && n.includes('hips')) this.hipsBone = obj;
    });

    this.operatorRoot.add(model);

    // Mount the operator's equipped 3D weapon directly into the Right Hand bone (NO floating guns!)
    const wId = weaponId || this.currentWeaponId;
    void assetManager.loadWeaponGlb(wId, this.shadows).then((wGlb) => {
      if (!wGlb || this.disposed) return;
      const wBox = new THREE.Box3().setFromObject(wGlb);
      const wSize = new THREE.Vector3();
      wBox.getSize(wSize);
      const maxD = Math.max(wSize.x, wSize.y, wSize.z, 0.1);
      assetManager.applyWeaponPbrSkin(wGlb, skinId || this.currentSkinId);

      if (this.rightHandBone) {
        const invScale = 1 / Math.max(0.01, baseScale);
        wGlb.scale.setScalar((0.72 / maxD) * invScale);
        wGlb.position.set(0.02 * invScale, 0.08 * invScale, 0.04 * invScale);
        wGlb.rotation.set(Math.PI * 0.45, 0.25, -Math.PI * 0.42);
        this.rightHandBone.add(wGlb);
      } else {
        wGlb.scale.setScalar(0.76 / maxD);
        wGlb.position.set(0.14, 1.06, 0.22);
        wGlb.rotation.set(0.22, -1.18, -0.18);
        this.operatorRoot.add(wGlb);
      }
    });

    if (rig.animations.length > 0) {
      this.mixer = new THREE.AnimationMixer(model);
      const idleClip = rig.animations.find((c) => /idle/i.test(c.name)) || rig.animations[0];
      this.activeAction = this.mixer.clipAction(idleClip);
      this.activeAction.play();
    }
  }

  /** Zoom camera smoothly in/out on the 3D operator (distance 1.8m..4.2m) */
  setZoomDelta(delta: number): void {
    this.targetCamZ = Math.max(1.8, Math.min(4.2, this.targetCamZ + delta));
  }

  private resize = (): void => {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(120, rect.width);
    const h = Math.max(120, rect.height);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  private onDown = (e: PointerEvent): void => {
    this.dragging = true;
    this.lastX = e.clientX;
  };
  private onMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.userRotY += (e.clientX - this.lastX) * 0.012;
    this.lastX = e.clientX;
  };
  private onUp = (): void => {
    this.dragging = false;
  };
  private onWheel = (e: WheelEvent): void => {
    this.setZoomDelta(e.deltaY > 0 ? 0.25 : -0.25);
  };

  private applyProceduralLifeAndEmotes(sec: number): void {
    // 1. Natural living breathing & subtle head scan
    if (this.spineBone) {
      this.spineBone.rotation.x += Math.sin(sec * 1.9) * 0.025;
    }
    if (this.headBone) {
      this.headBone.rotation.y += Math.sin(sec * 0.72) * 0.11;
      this.headBone.rotation.x += Math.sin(sec * 1.15) * 0.03;
    }

    // 2. Smooth 12-Emote procedural animation layer
    if (!this.activeEmote) return;
    const elapsed = sec - this.emoteStartSec;
    if (elapsed >= this.emoteDurationSec) {
      this.activeEmote = null;
      this.operatorRoot.position.y = 0;
      return;
    }
    const p = elapsed / this.emoteDurationSec;
    const env = Math.sin(Math.min(1, p * 4) * (Math.PI / 2)) * Math.sin(Math.min(1, (1 - p) * 4) * (Math.PI / 2));

    switch (this.activeEmote) {
      case 'salute':
      case 'group_salute':
        if (this.rightArmBone) { this.rightArmBone.rotation.x -= 1.35 * env; this.rightArmBone.rotation.z -= 0.45 * env; }
        if (this.rightForeArmBone) { this.rightForeArmBone.rotation.z -= 1.45 * env; }
        break;
      case 'wave':
        if (this.rightArmBone) { this.rightArmBone.rotation.x -= 1.55 * env; this.rightArmBone.rotation.z += Math.sin(elapsed * 9) * 0.35 * env; }
        if (this.rightForeArmBone) { this.rightForeArmBone.rotation.z -= 0.65 * env; }
        break;
      case 'tactical_point':
        if (this.leftArmBone) { this.leftArmBone.rotation.x -= 1.25 * env; }
        if (this.spineBone) { this.spineBone.rotation.y += 0.18 * env; }
        break;
      case 'thumbs_up':
        if (this.leftArmBone) { this.leftArmBone.rotation.x -= 0.95 * env; }
        if (this.headBone) { this.headBone.rotation.x += Math.sin(elapsed * 5) * 0.12 * env; }
        break;
      case 'celebrate':
      case 'squad_rally':
      case 'battle_cry':
        if (this.rightArmBone) { this.rightArmBone.rotation.x -= (1.6 + Math.sin(elapsed * 8) * 0.25) * env; }
        if (this.leftArmBone) { this.leftArmBone.rotation.x -= (1.5 + Math.cos(elapsed * 8) * 0.25) * env; }
        this.operatorRoot.position.y = Math.abs(Math.sin(elapsed * 6.5)) * 0.11 * env;
        break;
      case 'laugh':
        if (this.spineBone) { this.spineBone.rotation.x -= (0.14 + Math.sin(elapsed * 14) * 0.07) * env; }
        if (this.headBone) { this.headBone.rotation.x -= 0.22 * env; }
        break;
      case 'sit_rest':
        this.operatorRoot.position.y = -0.34 * env;
        if (this.spineBone) { this.spineBone.rotation.x += 0.22 * env; }
        break;
      case 'victory_dance':
        if (this.spineBone) { this.spineBone.rotation.z += Math.sin(elapsed * 7.5) * 0.18 * env; }
        if (this.rightArmBone) { this.rightArmBone.rotation.x -= (1.1 + Math.sin(elapsed * 7.5) * 0.45) * env; }
        if (this.leftArmBone) { this.leftArmBone.rotation.x -= (1.1 - Math.sin(elapsed * 7.5) * 0.45) * env; }
        this.operatorRoot.position.y = Math.abs(Math.sin(elapsed * 7.5)) * 0.08 * env;
        break;
      case 'weapon_check':
        if (this.rightArmBone) { this.rightArmBone.rotation.x -= 0.65 * env; }
        if (this.leftArmBone) { this.leftArmBone.rotation.x -= 0.72 * env; }
        if (this.headBone) { this.headBone.rotation.y += Math.sin(elapsed * 3.5) * 0.25 * env; }
        break;
    }
  }

  private animate = (): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    const sec = this.clock.elapsedTime;

    if (this.mixer) this.mixer.update(dt);
    this.applyProceduralLifeAndEmotes(sec);

    this.currentCamZ += (this.targetCamZ - this.currentCamZ) * Math.min(1, dt * 8);
    const lookY = this.currentCamZ < 2.4 ? 1.32 : 0.96;
    this.camera.position.set(0, this.currentCamZ < 2.4 ? 1.38 : 1.08, this.currentCamZ);
    this.camera.lookAt(0, lookY, 0);

    this.operatorRoot.rotation.y = this.userRotY + Math.sin(sec * 0.42) * 0.1;

    this.holoRing1.rotation.z = sec * 0.28;
    this.holoRing2.rotation.z = -sec * 0.18;
    this.particles.rotation.y = sec * 0.03;

    for (const d of this.patrolDrones) {
      d.angle += d.speed * dt;
      d.group.position.set(
        Math.cos(d.angle) * d.radius,
        d.height + Math.sin(sec * 1.8 + d.angle) * 0.12,
        Math.sin(d.angle) * d.radius - 1.1
      );
      d.group.lookAt(0, d.height - 0.2, 0);
    }

    this.renderer.render(this.scene, this.camera);
  };

  dispose(): void {
    this.running = false;
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resize);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    this.mixer?.stopAllAction();
    this.renderer.dispose();
  }
}
