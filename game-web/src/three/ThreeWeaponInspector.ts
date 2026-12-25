// Mobeen Strike AR — Interactive 360° Realistic PBR 3D Weapon & Armory Inspector
// Created & Designed by Sardar Mobeen — A Mobeen Digital Studios Production

import * as THREE from 'three';
import type { WeaponCustomization, WeaponId } from '../types/game';
import { applyTacticalEnvironment, getSteelPlateTexture } from './PbrMaterials';
import { buildEquipment3D, buildWeapon3D } from './ThreeAssetFactory';

export class ThreeWeaponInspector {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pivot: THREE.Group;
  private energyMats: THREE.MeshStandardMaterial[] = [];
  private boltGroup: THREE.Group | null = null;
  private magazineGroup: THREE.Group | null = null;
  private boltRestZ = 0;
  private magRestY = 0;
  private muzzleFlash: THREE.PointLight;
  private finishMode: WeaponCustomization['animatedFinish'] = 'none';
  private recoil = 0;
  private reloadTimer = 0;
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
    this.renderer.toneMappingExposure = 1.24;

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
    this.camera.position.set(0, 0.22, 2.25);

    // Studio Armory 3-Point Lighting for crisp metallic PBR reflections
    this.scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9));
    const key = new THREE.DirectionalLight(0xfff5e4, 2.4);
    key.position.set(2.8, 3.6, 3.2);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 1.6);
    rim.position.set(-2.8, 1.2, -2.5);
    this.scene.add(rim);

    const fill = new THREE.DirectionalLight(0xf59e0b, 0.85);
    fill.position.set(1.5, -1.8, 2.0);
    this.scene.add(fill);

    this.muzzleFlash = new THREE.PointLight(0xffb74d, 0, 5);
    this.scene.add(this.muzzleFlash);

    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.94, 0.05, 32),
      new THREE.MeshStandardMaterial({
        map: getSteelPlateTexture(2),
        color: 0x222933,
        metalness: 0.78,
        roughness: 0.35,
      })
    );
    basePlate.position.y = -0.48;
    this.scene.add(basePlate);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.01, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0xd4a64a, transparent: true, opacity: 0.45 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.44;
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
    built.group.scale.setScalar(1.28);
    this.pivot.add(built.group);
    this.energyMats = built.energyMats;
    this.boltGroup = built.boltGroup;
    this.magazineGroup = built.magazineGroup;
    this.boltRestZ = built.boltGroup.position.z;
    this.magRestY = built.magazineGroup.position.y;
    this.finishMode = custom?.animatedFinish || 'none';
    this.muzzleFlash.position.copy(built.muzzlePos);
    if (custom?.energyColor) {
      this.muzzleFlash.color = new THREE.Color(custom.energyColor);
    }
  }

  setEquipment(equipmentId: string): void {
    while (this.pivot.children.length > 0) {
      this.pivot.remove(this.pivot.children[0]);
    }
    const eq = buildEquipment3D(equipmentId);
    eq.scale.setScalar(1.15);
    this.pivot.add(eq);
    this.energyMats = [];
    this.boltGroup = null;
    this.magazineGroup = null;
    this.finishMode = 'none';
  }

  triggerTestFire(): void {
    this.recoil = 1;
    this.muzzleFlash.intensity = 6.5;
  }

  triggerTestReload(): void {
    this.reloadTimer = 1;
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

    if (!this.dragging) this.rotY += 0.0055;
    this.recoil = Math.max(0, this.recoil - 0.085);
    this.muzzleFlash.intensity = Math.max(0, this.muzzleFlash.intensity - 0.5);

    // Realistic bolt/slide blowback on Test Fire
    if (this.boltGroup) {
      this.boltGroup.position.z = this.boltRestZ + this.recoil * 0.11;
    }

    // Realistic magazine drop/reinsert + bolt rack animation on Test Reload
    let reloadTilt = 0;
    if (this.reloadTimer > 0) {
      this.reloadTimer = Math.max(0, this.reloadTimer - 0.018);
      const p = 1 - this.reloadTimer; // 0 -> 1
      reloadTilt = Math.sin(p * Math.PI) * 0.28;
      if (this.magazineGroup) {
        if (p < 0.45) {
          this.magazineGroup.position.y = this.magRestY - (p / 0.45) * 0.34;
        } else if (p < 0.78) {
          this.magazineGroup.position.y = this.magRestY - (1 - (p - 0.45) / 0.33) * 0.34;
        } else {
          this.magazineGroup.position.y = this.magRestY;
        }
      }
      if (this.boltGroup && p >= 0.78) {
        const bp = (p - 0.78) / 0.22;
        this.boltGroup.position.z = this.boltRestZ + Math.sin(bp * Math.PI) * 0.13;
      }
    } else if (this.magazineGroup) {
      this.magazineGroup.position.y = this.magRestY;
    }

    this.pivot.rotation.set(this.rotX - this.recoil * 0.14 - reloadTilt * 0.5, this.rotY, reloadTilt);
    this.pivot.position.z = this.recoil * 0.14;
    this.pivot.position.y = Math.sin(sec * 2.0) * 0.025;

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
