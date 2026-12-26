// Mobeen Strike AR v8.0.1 — Realistic Full-Body 3D Human & Gorilla Tactical Operator Lobby / Showroom Scene
// CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS
// Renders all 34 distinct articulated 3D operators (18 Male, 12 Female, 4 Special Gorilla Tactical) with visible
// sculpted faces, distinct anatomy, 10 hairstyles, 7 facial hair styles, 8 modular uniforms, equipped 3D weapon
// held cleanly in hands with real PBR skin, 360° drag rotation, face-to-boot smooth zoom & all 12 live Emotes.

import * as THREE from 'three';
import { CHARACTERS, EMOTES, getWeaponById } from '../data/catalog';
import type { CharacterId, EmoteId, GraphicsPreset, WeaponId } from '../types/game';
import { assetManager } from './AssetManager';
import { applyTacticalEnvironment, getSteelPlateTexture } from './PbrMaterials';
import { buildRealisticOperator3D, type OperatorBuildOverrides, type RealisticOperatorRig } from './RealisticOperatorBuilder';
import { buildWeapon3D, type CharacterOutfitOptions } from './ThreeAssetFactory';

export class ThreeLobbyScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private operatorRoot = new THREE.Group();
  private currentRig: RealisticOperatorRig | null = null;
  private clock = new THREE.Clock();
  private patrolDrones: Array<{ group: THREE.Group; angle: number; radius: number; height: number; speed: number }> = [];
  private holoRing1: THREE.Mesh;
  private holoRing2: THREE.Mesh;
  private particles: THREE.Points;
  private rafId = 0;
  private running = false;
  private disposed = false;
  private userRotY = 0;
  private targetCamZ = 3.88;
  private currentCamZ = 3.88;
  private dragging = false;
  private lastX = 0;
  private canvas: HTMLCanvasElement;
  private shadows: boolean;
  private currentCharacterId: CharacterId;
  private currentWeaponId: WeaponId;
  private currentSkinId = 'matte_black';
  private currentOverrides: OperatorBuildOverrides = {};
  private weaponLoadToken = 0;
  private startupMode = false;
  private currentHeightScale = 1.0;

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
    this.renderer.toneMappingExposure = 1.24;
    if (this.shadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);

    // Frame complete head-to-boots human operator with clean headroom below top bar and clearance above bottom bar
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.08, 60);
    this.camera.position.set(0, 1.06, this.currentCamZ);
    this.camera.lookAt(0, 0.96, 0);

    // Studio 3-Point Military Command Center Lighting (warm key, cool rim, clean front face fill)
    this.scene.add(new THREE.HemisphereLight(0xeef6ff, 0x1d2430, 1.25));

    const keyLight = new THREE.DirectionalLight(0xfff4e2, 2.8);
    keyLight.position.set(3.2, 5.4, 4.6);
    if (this.shadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(isUltra ? 2048 : 1024, isUltra ? 2048 : 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
    }
    this.scene.add(keyLight);

    const faceFill = new THREE.DirectionalLight(0xdbeafe, 1.15);
    faceFill.position.set(-2.4, 2.2, 3.8);
    this.scene.add(faceFill);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.85);
    rimLight.position.set(-3.6, 3.0, -3.2);
    this.scene.add(rimLight);

    const warmSpot = new THREE.PointLight(0xd4a64a, 2.1, 12);
    warmSpot.position.set(2.4, 2.6, -2.0);
    this.scene.add(warmSpot);

    // Brushed steel command pedestal with realistic floor contact shadow
    const floorTex = getSteelPlateTexture(4);
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: 0x202833,
      metalness: 0.78,
      roughness: 0.28,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.12, 0.08, 48), pedestalMat);
    pedestal.position.y = 0.06;
    pedestal.receiveShadow = this.shadows;
    this.scene.add(pedestal);

    this.holoRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.98, 0.011, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xd4a64a, transparent: true, opacity: 0.65 })
    );
    this.holoRing1.rotation.x = Math.PI / 2;
    this.holoRing1.position.y = 0.114;
    this.scene.add(this.holoRing1);

    this.holoRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.24, 0.007, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.34 })
    );
    this.holoRing2.rotation.x = Math.PI / 2;
    this.holoRing2.position.y = 0.116;
    this.scene.add(this.holoRing2);

    this.operatorRoot.position.y = 0.10;
    this.scene.add(this.operatorRoot);

    this.currentOverrides = {
      shadows: this.shadows,
    };
    this.rebuildOperator(opts.characterId, opts.weaponId, this.currentSkinId, this.currentOverrides);

    // Subtle distant military UAV patrol silhouettes overhead in hangar background
    const droneSpecs: Array<{ id: 'drone_scout' | 'drone_uav_large'; radius: number; height: number; speed: number; angle: number; scale: number }> = [
      { id: 'drone_scout', radius: 3.1, height: 2.35, speed: 0.38, angle: 0.5, scale: 0.42 },
      { id: 'drone_uav_large', radius: 4.5, height: 2.95, speed: -0.22, angle: 3.1, scale: 0.25 },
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

    const count = isLow ? 32 : isUltra ? 130 : 80;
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
      new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.022, transparent: true, opacity: 0.32 })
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

  /** Play any of the 12 realistic military/social emotes on the exact currently selected operator */
  playEmote(emoteId: EmoteId): void {
    const def = EMOTES.find((e) => e.id === emoteId);
    this.activeEmote = emoteId;
    this.emoteStartSec = this.clock.elapsedTime;
    this.emoteDurationSec = def?.durationSec || 2.6;
  }

  /** Immediately switch the displayed 3D operator (Male / Female / Special Gorilla) and equipped weapon/skin */
  async setCharacter(
    characterId: CharacterId,
    weaponId?: WeaponId,
    skinId?: string,
    _gender?: 'male' | 'female',
    _tint?: string,
    overrides?: OperatorBuildOverrides
  ): Promise<void> {
    this.currentCharacterId = characterId;
    if (weaponId) this.currentWeaponId = weaponId;
    if (skinId) this.currentSkinId = skinId;
    this.currentOverrides = { ...this.currentOverrides, ...(overrides || {}), shadows: this.shadows };
    this.rebuildOperator(this.currentCharacterId, this.currentWeaponId, this.currentSkinId, this.currentOverrides);
  }

  /** Backwards-compatible alias for older rig-preview callers */
  async loadOperatorModel(
    _modelId: string,
    _outfitTintHex?: string,
    characterId?: CharacterId,
    weaponId?: WeaponId,
    skinId?: string
  ): Promise<void> {
    await this.setCharacter(characterId || this.currentCharacterId, weaponId, skinId);
  }

  private rebuildOperator(
    characterId: CharacterId,
    weaponId: WeaponId,
    skinId: string,
    overrides: OperatorBuildOverrides
  ): void {
    if (this.disposed) return;
    while (this.operatorRoot.children.length > 0) {
      this.operatorRoot.remove(this.operatorRoot.children[0]);
    }

    const charDef = CHARACTERS.find((c) => c.id === characterId) || CHARACTERS[0];
    const rig = buildRealisticOperator3D(charDef, overrides);
    this.currentRig = rig;
    this.operatorRoot.add(rig.root);

    // Frame full head-to-boots with generous top/bottom HUD clearance for ALL operators (including 1.24x Gorilla suits!)
    const hScale = rig.isSpecialGorilla ? 1.24 : rig.isFemale ? 0.96 : 1.02;
    this.currentHeightScale = hScale;
    const idealZ = rig.isSpecialGorilla ? 4.85 : 4.18;
    this.targetCamZ = idealZ;
    this.currentCamZ = idealZ;

    // Mount the operator's currently equipped 3D weapon + colorful PBR skin directly in hands (ZERO floating gun!)
    const wDef = getWeaponById(weaponId);
    const isPistol = wDef.slot === 'primary';
    const token = ++this.weaponLoadToken;

    // Immediate procedural weapon fallback so operator NEVER stands empty-handed while GLB resolves
    const immediateWeapon = buildWeapon3D(weaponId, { skinId }, false).group;
    assetManager.applyWeaponPbrSkin(immediateWeapon, skinId, wDef.bodyColor);
    rig.setWeaponAttached(immediateWeapon, isPistol);

    void assetManager.loadWeaponGlb(weaponId, this.shadows).then((wGlb) => {
      if (!wGlb || this.disposed || token !== this.weaponLoadToken || this.currentRig !== rig) return;
      assetManager.applyWeaponPbrSkin(wGlb, skinId, wDef.bodyColor);
      rig.setWeaponAttached(wGlb, isPistol);
    });
  }

  /** Smooth camera zoom from close-up face inspection to full head-to-boots view */
  setZoomDelta(delta: number): void {
    const minZ = 1.35 * this.currentHeightScale;
    const maxZ = 5.4 * this.currentHeightScale;
    this.targetCamZ = Math.max(minZ, Math.min(maxZ, this.targetCamZ + delta));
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
    this.userRotY += (e.clientX - this.lastX) * 0.013;
    this.lastX = e.clientX;
  };
  private onUp = (): void => {
    this.dragging = false;
  };
  private onWheel = (e: WheelEvent): void => {
    this.setZoomDelta(e.deltaY > 0 ? 0.24 : -0.24);
  };

  private animate = (): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    const sec = this.clock.elapsedTime;

    if (this.currentRig) {
      let emoteArg: EmoteId | null = this.activeEmote;
      let emoteElapsed = 0;
      if (this.activeEmote) {
        emoteElapsed = sec - this.emoteStartSec;
        if (emoteElapsed >= this.emoteDurationSec) {
          this.activeEmote = null;
          emoteArg = null;
        }
      }
      this.currentRig.updateAnimation('idle', sec, dt, emoteArg, emoteElapsed, this.emoteDurationSec);
    }

    this.currentCamZ += (this.targetCamZ - this.currentCamZ) * Math.min(1, dt * 8);
    // Smoothly shift camera target up toward face/shoulders when zoomed in for close-up inspection!
    const hScale = this.currentHeightScale;
    const zoomT = Math.max(0, Math.min(1, (3.1 * hScale - this.currentCamZ) / (1.6 * hScale)));
    const camY = (1.02 + zoomT * 0.48) * hScale;
    const lookY = (0.94 + zoomT * 0.56) * hScale;
    this.camera.position.set(0, camY, this.currentCamZ);
    this.camera.lookAt(0, lookY, 0);

    this.operatorRoot.rotation.y = this.userRotY + (this.dragging ? 0 : Math.sin(sec * 0.36) * 0.08);

    this.holoRing1.rotation.z = sec * 0.25;
    this.holoRing2.rotation.z = -sec * 0.16;
    this.particles.rotation.y = sec * 0.025;

    for (const d of this.patrolDrones) {
      d.angle += d.speed * dt;
      d.group.position.set(
        Math.cos(d.angle) * d.radius,
        d.height + Math.sin(sec * 1.8 + d.angle) * 0.12,
        Math.sin(d.angle) * d.radius - 1.4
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
    this.renderer.dispose();
  }
}
