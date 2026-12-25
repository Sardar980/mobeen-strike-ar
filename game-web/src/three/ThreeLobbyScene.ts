// Mobeen Strike AR v6.0 — Realistic Skeletal-Rigged Human Operator 3D Hangar Lobby Scene
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Replaces blocky primitives with real MIT skeletal-rigged human operator GLBs (Soldier, Michelle, Xbot, ReadyPlayerMe),
// real THREE.AnimationMixer idle/run animations, 360° touch/mouse rotation, zoom controls & detailed orbiting 3D drones.

import * as THREE from 'three';
import type { CharacterId, GraphicsPreset, WeaponId } from '../types/game';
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
  private targetCamZ = 3.25;
  private currentCamZ = 3.25;
  private dragging = false;
  private lastX = 0;
  private canvas: HTMLCanvasElement;
  private shadows: boolean;
  private currentCharacterId: CharacterId;
  private currentWeaponId: WeaponId;
  private currentSkinId = 'matte_black';
  private startupMode = false;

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
    this.shadows = opts.graphics !== 'low';
    this.currentCharacterId = opts.characterId;
    this.currentWeaponId = opts.weaponId;
    this.currentSkinId = opts.skinId || 'matte_black';
    this.startupMode = Boolean(opts.startupMode);
    if (this.startupMode) {
      this.targetCamZ = 2.75;
      this.currentCamZ = 2.75;
    }
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: this.shadows, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(opts.graphics === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    if (this.shadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);

    // Frame complete head-to-toe skeletal human operator cleanly in landscape & mobile viewports
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    this.camera.position.set(0, 1.08, this.currentCamZ);
    this.camera.lookAt(0, 0.96, 0);

    // Studio AAA 3-Point + Rim + Warm Backlight matching operator_hangar_bg.jpg
    this.scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1a202c, 1.05));

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.8);
    keyLight.position.set(3.4, 5.8, 4.4);
    if (this.shadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
    }
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.1);
    rimLight.position.set(-3.8, 3.2, -3.2);
    this.scene.add(rimLight);

    const warmSpot = new THREE.PointLight(0xf59e0b, 2.4, 12);
    warmSpot.position.set(2.4, 2.5, -2.0);
    this.scene.add(warmSpot);

    const floorTex = getSteelPlateTexture(4);
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: 0x1e2631,
      metalness: 0.85,
      roughness: 0.24,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.15, 0.08, 40), pedestalMat);
    pedestal.position.y = -0.04;
    pedestal.receiveShadow = this.shadows;
    this.scene.add(pedestal);

    this.holoRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.04, 0.012, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xd4a64a, transparent: true, opacity: 0.68 })
    );
    this.holoRing1.rotation.x = Math.PI / 2;
    this.holoRing1.position.y = 0.015;
    this.scene.add(this.holoRing1);

    this.holoRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.34, 0.008, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42 })
    );
    this.holoRing2.rotation.x = Math.PI / 2;
    this.holoRing2.position.y = 0.018;
    this.scene.add(this.holoRing2);

    this.scene.add(this.operatorRoot);

    // Load the real skeletal-rigged human operator GLB model + 16-operator HD PBR texture + equipped weapon GLB
    const modelId = resolveCharacterModelId(opts.characterId, opts.outfit?.gender);
    void this.loadOperatorModel(modelId, opts.outfit?.jacketColor || opts.armorColor, opts.characterId, opts.weaponId, this.currentSkinId);

    // Load sculpted tactical 3D patrol drones orbiting overhead in hangar
    const droneSpecs: Array<{ id: 'drone_scout' | 'drone_striker'; radius: number; height: number; speed: number; angle: number }> = [
      { id: 'drone_scout', radius: 2.75, height: 2.15, speed: 0.45, angle: 0.5 },
      { id: 'drone_striker', radius: 3.35, height: 2.55, speed: -0.32, angle: 2.9 },
    ];
    for (const ds of droneSpecs) {
      const container = new THREE.Group();
      this.scene.add(container);
      this.patrolDrones.push({ group: container, angle: ds.angle, radius: ds.radius, height: ds.height, speed: ds.speed });
      void assetManager.loadShowcaseGlb(ds.id, false).then((glb) => {
        if (!glb || this.disposed) return;
        glb.scale.setScalar(0.52);
        container.add(glb);
      });
    }

    // Subtle atmospheric hangar light motes
    const count = opts.graphics === 'low' ? 40 : 120;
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
      new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.028, transparent: true, opacity: 0.45 })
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

  async setCharacter(characterId: CharacterId, weaponId?: WeaponId, skinId?: string, gender?: 'male' | 'female', tint?: string): Promise<void> {
    this.currentCharacterId = characterId;
    if (weaponId) this.currentWeaponId = weaponId;
    if (skinId) this.currentSkinId = skinId;
    const modelId = resolveCharacterModelId(characterId, gender);
    await this.loadOperatorModel(modelId, tint, characterId, this.currentWeaponId, this.currentSkinId);
  }

  async loadOperatorModel(
    modelId: CharacterModelId,
    outfitTintHex?: string,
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

    const model = rig.group;
    // Normalize bounding box to exact realistic human height (1.82m) standing cleanly on y = 0.01
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    const targetH = 1.82;
    const scale = size.y > 0.05 ? targetH / size.y : 1;
    model.scale.setScalar(scale);

    // Recompute bounds after scaling so boots sit flush on pedestal
    const scaledBox = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= scaledBox.min.y;

    // Face forward toward the lobby camera (Soldier.glb faces -Z by default, Michelle/Xbot/RPM face +Z)
    if (modelId === 'soldier_male') {
      model.rotation.y = Math.PI;
    }

    // Apply dedicated 1024x1024 HD PBR uniform texture for the selected character!
    const charKey = characterId || this.currentCharacterId;
    assetManager.applyCharacterPbrTexture(model, charKey);

    if (outfitTintHex && modelId === 'exo_specialist') {
      const tint = new THREE.Color(outfitTintHex);
      model.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && m.material && (m.material as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          const clonedMat = (m.material as THREE.MeshStandardMaterial).clone();
          clonedMat.color.lerp(tint, 0.25);
          m.material = clonedMat;
        }
      });
    }

    this.operatorRoot.add(model);

    // Mount the operator's equipped 3D weapon in tactical chest-ready sling position
    const wId = weaponId || this.currentWeaponId;
    void assetManager.loadWeaponGlb(wId, this.shadows).then((wGlb) => {
      if (!wGlb || this.disposed) return;
      const wBox = new THREE.Box3().setFromObject(wGlb);
      const wSize = new THREE.Vector3();
      wBox.getSize(wSize);
      const maxD = Math.max(wSize.x, wSize.y, wSize.z, 0.1);
      wGlb.scale.setScalar(0.76 / maxD);
      assetManager.applyWeaponPbrSkin(wGlb, skinId || this.currentSkinId);
      wGlb.position.set(0.14, 1.08, 0.24);
      wGlb.rotation.set(0.22, -1.18, -0.18);
      this.operatorRoot.add(wGlb);
    });

    // Play genuine skeletal animation clip (Idle breathing / tactical stance)
    if (rig.animations.length > 0) {
      this.mixer = new THREE.AnimationMixer(model);
      const idleClip =
        rig.animations.find((c) => /idle/i.test(c.name)) ||
        rig.animations[0];
      this.activeAction = this.mixer.clipAction(idleClip);
      this.activeAction.play();
    }
  }

  /** Zoom camera smoothly in/out on the 3D operator (distance 1.85m..4.2m) */
  setZoomDelta(delta: number): void {
    this.targetCamZ = Math.max(1.85, Math.min(4.2, this.targetCamZ + delta));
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

  private animate = (): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    const sec = this.clock.elapsedTime;

    if (this.mixer) this.mixer.update(dt);

    // Smooth camera zoom interpolation
    this.currentCamZ += (this.targetCamZ - this.currentCamZ) * Math.min(1, dt * 8);
    const lookY = this.currentCamZ < 2.4 ? 1.32 : 0.96;
    this.camera.position.set(0, this.currentCamZ < 2.4 ? 1.38 : 1.08, this.currentCamZ);
    this.camera.lookAt(0, lookY, 0);

    // Subtle idle turntable presentation + interactive 360° drag
    this.operatorRoot.rotation.y = this.userRotY + Math.sin(sec * 0.45) * 0.14;

    this.holoRing1.rotation.z = sec * 0.35;
    this.holoRing2.rotation.z = -sec * 0.22;
    this.particles.rotation.y = sec * 0.04;

    for (const d of this.patrolDrones) {
      d.angle += d.speed * dt;
      d.group.position.set(
        Math.cos(d.angle) * d.radius,
        d.height + Math.sin(sec * 2.1 + d.angle) * 0.15,
        Math.sin(d.angle) * d.radius - 0.9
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
