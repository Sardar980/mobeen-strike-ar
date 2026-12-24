// Mobeen Strike AR — Interactive 360° 3D Weapon & Factory Workshop Inspector
// Created & Developed by Sardar Mobeen

import * as THREE from 'three';
import type { WeaponCustomization, WeaponId } from '../types/game';
import { buildWeapon3D } from './ThreeAssetFactory';

export class ThreeWeaponInspector {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pivot: THREE.Group;
  private energyMats: THREE.MeshStandardMaterial[] = [];
  private muzzleFlash: THREE.PointLight;
  private finishMode: WeaponCustomization['animatedFinish'] = 'none';
  private recoil = 0;
  private rotY = 0.65;
  private rotX = 0.12;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private rafId = 0;
  private running = false;
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, weaponId: WeaponId, custom?: Partial<WeaponCustomization>) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.3;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 30);
    this.camera.position.set(0, 0.25, 2.35);

    this.scene.add(new THREE.AmbientLight(0x64748b, 1.1));
    const key = new THREE.DirectionalLight(0x00f0ff, 2.2);
    key.position.set(2.5, 3, 3);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xfacc15, 1.4);
    rim.position.set(-2.5, -1, -2.5);
    this.scene.add(rim);

    this.muzzleFlash = new THREE.PointLight(0x00f0ff, 0, 5);
    this.scene.add(this.muzzleFlash);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.012, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.35 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.45;
    this.scene.add(ring);

    this.pivot = new THREE.Group();
    this.scene.add(this.pivot);

    this.setWeapon(weaponId, custom);
    this.resize();
    window.addEventListener('resize', this.resize);
    this.canvas.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);

    this.running = true;
    this.animate(0);
  }

  setWeapon(weaponId: WeaponId, custom?: Partial<WeaponCustomization>): void {
    while (this.pivot.children.length > 0) {
      this.pivot.remove(this.pivot.children[0]);
    }
    const built = buildWeapon3D(weaponId, custom, false);
    built.group.scale.setScalar(1.25);
    this.pivot.add(built.group);
    this.energyMats = built.energyMats;
    this.finishMode = custom?.animatedFinish || 'none';
    this.muzzleFlash.position.copy(built.muzzlePos);
    if (custom?.energyColor) {
      this.muzzleFlash.color = new THREE.Color(custom.energyColor);
    }
  }

  triggerTestFire(): void {
    this.recoil = 1;
    this.muzzleFlash.intensity = 6;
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
    this.lastY = e.clientY;
  };
  private onMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.rotY += (e.clientX - this.lastX) * 0.014;
    this.rotX = Math.max(-0.6, Math.min(0.6, this.rotX + (e.clientY - this.lastY) * 0.01));
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };
  private onUp = (): void => {
    this.dragging = false;
  };

  private animate = (t: number): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);
    const sec = t * 0.001;

    if (!this.dragging) this.rotY += 0.006;
    this.recoil = Math.max(0, this.recoil - 0.08);
    this.muzzleFlash.intensity = Math.max(0, this.muzzleFlash.intensity - 0.45);

    this.pivot.rotation.set(this.rotX - this.recoil * 0.14, this.rotY, 0);
    this.pivot.position.z = this.recoil * 0.14;
    this.pivot.position.y = Math.sin(sec * 2.2) * 0.03;

    // Animated cosmetic energy finish
    if (this.finishMode === 'plasma_pulse') {
      const p = 1.1 + Math.sin(sec * 5.5) * 0.9;
      this.energyMats.forEach((m) => (m.emissiveIntensity = p));
    } else if (this.finishMode === 'solar_flux') {
      const hue = (sec * 0.12) % 1;
      this.energyMats.forEach((m) => m.emissive.setHSL(0.08 + hue * 0.12, 1, 0.55));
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
