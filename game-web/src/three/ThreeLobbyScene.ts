// Mobeen Strike AR — Realistic 3D Military Command Hangar Lobby Scene
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production
// Renders a PBR-lit tactical military hangar with PMREM IBL reflections, soft shadows,
// reinforced concrete columns, armored crates, patrolling recon drones, and the player's 3D operator.

import * as THREE from 'three';
import type { CharacterId, GraphicsPreset, WeaponId } from '../types/game';
import {
  applyTacticalEnvironment,
  getConcreteTexture,
  getSteelPlateTexture,
} from './PbrMaterials';
import { buildCharacter3D, buildDrone3D, type CharacterOutfitOptions } from './ThreeAssetFactory';

export class ThreeLobbyScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private characterGroup: THREE.Group;
  private patrolDrones: Array<{ group: THREE.Group; rotors: THREE.Object3D[]; angle: number; radius: number; height: number; speed: number }> = [];
  private holoRing1: THREE.Mesh;
  private holoRing2: THREE.Mesh;
  private particles: THREE.Points;
  private rafId = 0;
  private running = false;
  private userRotY = 0;
  private dragging = false;
  private lastX = 0;
  private canvas: HTMLCanvasElement;

  constructor(
    canvas: HTMLCanvasElement,
    opts: { characterId: CharacterId; armorColor: string; weaponId: WeaponId; graphics: GraphicsPreset; outfit?: CharacterOutfitOptions }
  ) {
    this.canvas = canvas;
    const shadows = opts.graphics !== 'low';
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: shadows, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(opts.graphics === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    if (shadows) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);

    // Frame complete head-to-toe 3D operator cleanly inside mobile & desktop viewports
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    this.camera.position.set(0, 1.08, 3.65);
    this.camera.lookAt(0, 0.96, 0);

    // Tactical Hangar 3-Point Cinematic Lighting matching lobby_hangar_bg.jpg
    this.scene.add(new THREE.HemisphereLight(0xbcd4f0, 0x161c24, 0.85));

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.5);
    keyLight.position.set(3.2, 5.8, 4.2);
    if (shadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
    }
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.9);
    rimLight.position.set(-3.8, 3.0, -3.2);
    this.scene.add(rimLight);

    const warmBackSpot = new THREE.PointLight(0xf59e0b, 2.1, 10);
    warmBackSpot.position.set(2.4, 2.4, -2.2);
    this.scene.add(warmBackSpot);

    const floorTex = getSteelPlateTexture(4);
    void getConcreteTexture;

    // Low-profile metallic turntable pedestal directly beneath operator's boots (alpha background reveals AAA hangar artwork!)
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: 0x1e2631,
      metalness: 0.82,
      roughness: 0.28,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.12, 0.08, 32), pedestalMat);
    pedestal.position.y = -0.04;
    pedestal.receiveShadow = shadows;
    this.scene.add(pedestal);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xd4a64a, transparent: true, opacity: 0.62 });
    this.holoRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.012, 8, 48), ringMat);
    this.holoRing1.rotation.x = Math.PI / 2;
    this.holoRing1.position.y = 0.015;
    this.scene.add(this.holoRing1);

    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 });
    this.holoRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.008, 8, 48), ringMat2);
    this.holoRing2.rotation.x = Math.PI / 2;
    this.holoRing2.position.y = 0.018;
    this.scene.add(this.holoRing2);

    // Player's Realistic 3D Tactical Military Operator holding equipped 3D weapon
    this.characterGroup = buildCharacter3D(opts.characterId, opts.armorColor, opts.weaponId, opts.outfit);
    this.characterGroup.position.set(0, 0.02, 0);
    this.characterGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = shadows;
        obj.receiveShadow = shadows;
      }
    });
    this.scene.add(this.characterGroup);

    // Animated Patrolling Realistic Multi-Rotor Recon Drones
    const droneSpecs = [
      { type: 'scout_drone' as const, color: '#38bdf8', radius: 2.75, height: 2.25, speed: 0.48, angle: 0.4 },
      { type: 'striker_drone' as const, color: '#f59e0b', radius: 3.4, height: 2.65, speed: -0.35, angle: 2.9 },
    ];
    for (const ds of droneSpecs) {
      const { group, rotors } = buildDrone3D(ds.type, ds.color, false);
      group.scale.setScalar(0.55);
      this.scene.add(group);
      this.patrolDrones.push({ group, rotors, angle: ds.angle, radius: ds.radius, height: ds.height, speed: ds.speed });
    }

    // Subtle atmospheric hangar dust motes
    const count = opts.graphics === 'low' ? 50 : 120;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.5;
      pos[i * 3 + 1] = 0.2 + Math.random() * 4.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.028, transparent: true, opacity: 0.42 });
    this.particles = new THREE.Points(pGeo, pMat);
    this.scene.add(this.particles);

    this.resize();
    window.addEventListener('resize', this.resize);
    this.canvas.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);

    this.running = true;
    this.animate(0);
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

  private animate = (t: number): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);
    const sec = t * 0.001;

    // Subtle tactical breathing stance + interactive drag rotation
    this.characterGroup.rotation.y = this.userRotY + Math.sin(sec * 0.55) * 0.18;
    this.characterGroup.position.y = 0.02 + Math.sin(sec * 1.9) * 0.014;

    this.holoRing1.rotation.z = sec * 0.35;
    this.holoRing2.rotation.z = -sec * 0.25;
    this.particles.rotation.y = sec * 0.04;

    for (const d of this.patrolDrones) {
      d.angle += 0.007 * d.speed;
      d.group.position.set(
        Math.cos(d.angle) * d.radius,
        d.height + Math.sin(sec * 2 + d.angle) * 0.1,
        Math.sin(d.angle) * d.radius - 1.3
      );
      d.group.lookAt(0, 1.3, 0);
      d.rotors.forEach((r, idx) => { r.rotation.y += idx % 2 === 0 ? 0.55 : -0.55; });
    }

    this.renderer.render(this.scene, this.camera);
  };

  dispose(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resize);
    this.canvas.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    this.renderer.dispose();
  }
}
