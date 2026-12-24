// Mobeen Strike AR — Animated 3D Sci-Fi Military Lobby Scene
// Created & Developed by Sardar Mobeen
// Renders a futuristic military hangar base with cinematic rim lighting, animated patrolling 3D drones,
// rotating holographic command rings, particles, and the player's rotatable 3D character + equipped weapon.

import * as THREE from 'three';
import type { CharacterId, GraphicsPreset, WeaponId } from '../types/game';
import { buildCharacter3D, buildDrone3D } from './ThreeAssetFactory';

export class ThreeLobbyScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private characterGroup: THREE.Group;
  private patrolDrones: Array<{ group: THREE.Group; angle: number; radius: number; height: number; speed: number }> = [];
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
    opts: { characterId: CharacterId; armorColor: string; weaponId: WeaponId; graphics: GraphicsPreset }
  ) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: opts.graphics !== 'low', powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(opts.graphics === 'low' ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x050a18, 0.085);

    this.camera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
    this.camera.position.set(0, 1.55, 4.15);
    this.camera.lookAt(0, 1.05, 0);

    // Cinematic Sci-Fi Military Lighting
    this.scene.add(new THREE.AmbientLight(0x4f74a8, 0.85));
    const keyLight = new THREE.DirectionalLight(0x00f0ff, 2.2);
    keyLight.position.set(3, 5, 4);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff2e63, 1.5);
    rimLight.position.set(-4, 3, -3);
    this.scene.add(rimLight);

    const underGlow = new THREE.PointLight(0x00ffd5, 2.2, 8);
    underGlow.position.set(0, 0.35, 0.5);
    this.scene.add(underGlow);

    // Futuristic Hangar Floor Grid + Pedestal
    const grid = new THREE.GridHelper(18, 28, 0x00f0ff, 0x122645);
    grid.position.y = 0;
    this.scene.add(grid);

    const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x0c182e, metalness: 0.85, roughness: 0.25 });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 0.12, 24), pedestalMat);
    pedestal.position.y = -0.05;
    this.scene.add(pedestal);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.65 });
    this.holoRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.018, 8, 48), ringMat);
    this.holoRing1.rotation.x = Math.PI / 2;
    this.holoRing1.position.y = 0.04;
    this.scene.add(this.holoRing1);

    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.35 });
    this.holoRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.012, 8, 48), ringMat2);
    this.holoRing2.rotation.x = Math.PI / 2;
    this.holoRing2.position.y = 0.06;
    this.scene.add(this.holoRing2);

    // Military Hangar Pillars in Background
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0c1426, metalness: 0.75, roughness: 0.35 });
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    for (const px of [-3.4, -1.9, 1.9, 3.4]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 4.8, 0.5), pillarMat);
      pillar.position.set(px, 2.2, -3.8);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.6, 0.52), stripMat);
      strip.position.set(px, 2.2, -3.79);
      this.scene.add(pillar, strip);
    }

    // Player's 3D Military Character holding equipped 3D weapon
    this.characterGroup = buildCharacter3D(opts.characterId, opts.armorColor, opts.weaponId);
    this.characterGroup.position.set(0, 0.02, 0);
    this.scene.add(this.characterGroup);

    // Animated Patrolling 3D Drones flying in background
    const droneSpecs = [
      { type: 'scout_drone' as const, color: '#00f0ff', radius: 2.6, height: 2.15, speed: 0.55, angle: 0.4 },
      { type: 'striker_drone' as const, color: '#ff2e63', radius: 3.3, height: 2.55, speed: -0.4, angle: 2.8 },
    ];
    for (const ds of droneSpecs) {
      const { group } = buildDrone3D(ds.type, ds.color, false);
      group.scale.setScalar(0.45);
      this.scene.add(group);
      this.patrolDrones.push({ group, angle: ds.angle, radius: ds.radius, height: ds.height, speed: ds.speed });
    }

    // Floating sci-fi dust particles
    const count = opts.graphics === 'low' ? 60 : 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = Math.random() * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x00f0ff, size: 0.035, transparent: true, opacity: 0.6 });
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

    // Gentle idle animation + user drag rotation
    this.characterGroup.rotation.y = this.userRotY + Math.sin(sec * 0.65) * 0.25;
    this.characterGroup.position.y = 0.02 + Math.sin(sec * 2.1) * 0.02;

    this.holoRing1.rotation.z = sec * 0.5;
    this.holoRing2.rotation.z = -sec * 0.35;
    this.particles.rotation.y = sec * 0.06;

    for (const d of this.patrolDrones) {
      d.angle += 0.008 * d.speed;
      d.group.position.set(
        Math.cos(d.angle) * d.radius,
        d.height + Math.sin(sec * 2 + d.angle) * 0.12,
        Math.sin(d.angle) * d.radius - 1.2
      );
      d.group.lookAt(0, 1.3, 0);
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
