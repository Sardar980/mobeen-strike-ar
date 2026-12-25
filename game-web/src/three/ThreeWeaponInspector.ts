// Mobeen Strike AR v6.0 — Interactive 360° CAD-Beveled 3D Weapon Showcase & 6-Slot Gunsmith Inspector
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Renders unique sculpted .glb weapons, real 512x512 multi-channel PBR weapon skins,
// live 6-slot modular 3D Gunsmith attachments, smooth touch/mouse 360° orbit, zoom & inspect animation.

import * as THREE from 'three';
import { getWeaponById } from '../data/catalog';
import type { GunsmithAttachmentId, WeaponCustomization, WeaponId } from '../types/game';
import { assetManager } from './AssetManager';
import { applyTacticalEnvironment, getSteelPlateTexture } from './PbrMaterials';
import { buildEquipment3D, buildWeapon3D } from './ThreeAssetFactory';

export class ThreeWeaponInspector {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pivot: THREE.Group;
  private weaponMount = new THREE.Group();
  private attachmentMount = new THREE.Group();
  private muzzleFlash: THREE.PointLight;
  private recoil = 0;
  private reloadTimer = 0;
  private inspectTimer = 0;
  private rotY = 0.72;
  private rotX = 0.08;
  private targetZoom = 1.65;
  private currentZoom = 1.65;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private rafId = 0;
  private running = false;
  private disposed = false;
  private loadToken = 0;
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, weaponId: WeaponId, custom?: Partial<WeaponCustomization>) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;

    this.scene = new THREE.Scene();
    applyTacticalEnvironment(this.renderer, this.scene);

    this.camera = new THREE.PerspectiveCamera(34, 1, 0.08, 30);
    this.camera.position.set(0, 0.16, this.currentZoom);
    this.camera.lookAt(0, 0.02, 0);

    // Studio Armory 3-Point PBR Lighting
    this.scene.add(new THREE.HemisphereLight(0xe2eeff, 0x1a2230, 1.0));
    const key = new THREE.DirectionalLight(0xfff5e4, 2.7);
    key.position.set(2.8, 3.8, 3.2);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 1.8);
    rim.position.set(-2.8, 1.4, -2.5);
    this.scene.add(rim);

    const fill = new THREE.DirectionalLight(0xf59e0b, 1.1);
    fill.position.set(1.6, -1.6, 2.2);
    this.scene.add(fill);

    this.muzzleFlash = new THREE.PointLight(0xffb74d, 0, 5);
    this.muzzleFlash.position.set(0, 0.06, -0.75);
    this.scene.add(this.muzzleFlash);

    // Sleek dark metallic turntable base
    const basePlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.80, 0.04, 40),
      new THREE.MeshStandardMaterial({
        map: getSteelPlateTexture(2),
        color: 0x1d232c,
        metalness: 0.84,
        roughness: 0.28,
      })
    );
    basePlate.position.y = -0.38;
    this.scene.add(basePlate);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.009, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0xd4a64a, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.35;
    this.scene.add(ring);

    this.pivot = new THREE.Group();
    this.pivot.add(this.weaponMount);
    this.pivot.add(this.attachmentMount);
    this.scene.add(this.pivot);

    void this.setWeapon(weaponId, custom);
    this.resize();
    window.addEventListener('resize', this.resize);
    this.canvas.addEventListener('pointerdown', this.onDown);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);

    this.running = true;
    this.animate(0);
  }

  async setWeapon(weaponId: WeaponId, custom?: Partial<WeaponCustomization>): Promise<void> {
    const token = ++this.loadToken;
    while (this.weaponMount.children.length > 0) this.weaponMount.remove(this.weaponMount.children[0]);
    while (this.attachmentMount.children.length > 0) this.attachmentMount.remove(this.attachmentMount.children[0]);

    const def = getWeaponById(weaponId);
    const isPistol = def.slot === 'primary';
    const glb = await assetManager.loadWeaponGlb(weaponId, true);
    if (this.disposed || token !== this.loadToken) return;
    if (!glb) {
      const fb = buildWeapon3D(weaponId, custom, false).group;
      assetManager.applyWeaponPbrSkin(fb, custom?.skinId || 'standard', def.bodyColor);
      const fbBox = new THREE.Box3().setFromObject(fb);
      const fbSize = new THREE.Vector3();
      fbBox.getSize(fbSize);
      const fbMax = Math.max(fbSize.x, fbSize.y, fbSize.z, 0.1);
      fb.scale.setScalar((isPistol ? 1.1 : 1.42) / fbMax);
      const fbCenter = new THREE.Vector3();
      new THREE.Box3().setFromObject(fb).getCenter(fbCenter);
      fb.position.sub(fbCenter);
      this.weaponMount.add(fb);
      return;
    }

    // Normalize & center weapon cleanly inside turntable frame (large, realistic, prominent in center!)
    const box = new THREE.Box3().setFromObject(glb);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z, 0.1);
    const targetSpan = isPistol ? 1.08 : 1.44;
    const sc = targetSpan / maxDim;
    glb.scale.setScalar(sc);

    const centered = new THREE.Box3().setFromObject(glb);
    const ctr = new THREE.Vector3();
    centered.getCenter(ctr);
    glb.position.sub(ctr);

    // Apply genuine 1024x1024 multi-channel PBR weapon skin texture directly to the 3D weapon!
    const skinKey = custom?.skinId || 'standard';
    assetManager.applyWeaponPbrSkin(glb, skinKey, custom?.primaryColor || def.bodyColor);
    this.weaponMount.add(glb);

    // Mount all equipped 8-slot 3D Gunsmith attachments directly onto weapon sockets!
    const attachList: Array<{ id: GunsmithAttachmentId; pos: [number, number, number]; scale: number }> = [];
    const opticId = custom?.optic || (custom?.optics ? 'optic_holo' : null);
    if (opticId) attachList.push({ id: opticId, pos: [0, isPistol ? 0.14 : 0.13, isPistol ? -0.02 : -0.05], scale: isPistol ? 1.45 : 1.15 });
    if (custom?.muzzle) attachList.push({ id: custom.muzzle, pos: [0, isPistol ? 0.09 : 0.06, isPistol ? -0.38 : -0.68], scale: isPistol ? 1.25 : 1.05 });
    if (custom?.barrel) attachList.push({ id: custom.barrel, pos: [0, isPistol ? 0.09 : 0.06, isPistol ? -0.26 : -0.48], scale: isPistol ? 1.15 : 1.05 });
    if (custom?.handguard && !isPistol) attachList.push({ id: custom.handguard, pos: [0, 0.05, -0.24], scale: 1.05 });
    if (custom?.underbarrel && !isPistol) attachList.push({ id: custom.underbarrel, pos: [0, -0.06, -0.26], scale: 1.05 });
    if (custom?.magazine) attachList.push({ id: custom.magazine, pos: [0, -0.04, isPistol ? 0.14 : -0.10], scale: isPistol ? 0.8 : 1.0 });
    if (custom?.stock && !isPistol) attachList.push({ id: custom.stock, pos: [0, 0.05, 0.34], scale: 1.05 });
    if (custom?.rail) attachList.push({ id: custom.rail, pos: [isPistol ? 0 : 0.06, isPistol ? 0.02 : 0.05, isPistol ? -0.20 : -0.34], scale: isPistol ? 0.9 : 1.05 });

    for (const att of attachList) {
      void assetManager.loadAttachmentGlb(att.id, true).then((attMesh) => {
        if (!attMesh || this.disposed || token !== this.loadToken) return;
        attMesh.position.set(att.pos[0], att.pos[1], att.pos[2]);
        attMesh.scale.setScalar(att.scale);
        this.attachmentMount.add(attMesh);
      });
    }
  }

  async setEquipment(equipmentId: string, glbId?: string): Promise<void> {
    const token = ++this.loadToken;
    while (this.weaponMount.children.length > 0) this.weaponMount.remove(this.weaponMount.children[0]);
    while (this.attachmentMount.children.length > 0) this.attachmentMount.remove(this.attachmentMount.children[0]);
    const resolvedGlb = (glbId || (equipmentId === 'flashbang' ? 'flash_grenade' : equipmentId === 'emp_pulse' ? 'emp_device' : equipmentId === 'decoy_device' ? 'decoy_grenade' : equipmentId)) as import('./AssetManager').ThrowableGlbId;
    const glb = await assetManager.loadThrowableGlb(resolvedGlb, true);
    if (this.disposed || token !== this.loadToken) return;
    if (glb) {
      const box = new THREE.Box3().setFromObject(glb);
      const sz = new THREE.Vector3();
      box.getSize(sz);
      const maxD = Math.max(sz.x, sz.y, sz.z, 0.1);
      glb.scale.setScalar(0.74 / maxD);
      const cBox = new THREE.Box3().setFromObject(glb);
      const ctr = new THREE.Vector3();
      cBox.getCenter(ctr);
      glb.position.sub(ctr);
      this.weaponMount.add(glb);
      return;
    }
    const eq = buildEquipment3D(equipmentId);
    eq.scale.setScalar(1.05);
    this.weaponMount.add(eq);
  }

  async setGear(gearId: import('./AssetManager').GearGlbId): Promise<void> {
    const token = ++this.loadToken;
    while (this.weaponMount.children.length > 0) this.weaponMount.remove(this.weaponMount.children[0]);
    while (this.attachmentMount.children.length > 0) this.attachmentMount.remove(this.attachmentMount.children[0]);
    const glb = await assetManager.loadGearGlb(gearId, true);
    if (this.disposed || token !== this.loadToken || !glb) return;
    const box = new THREE.Box3().setFromObject(glb);
    const sz = new THREE.Vector3();
    box.getSize(sz);
    const maxD = Math.max(sz.x, sz.y, sz.z, 0.1);
    glb.scale.setScalar(0.92 / maxD);
    const cBox = new THREE.Box3().setFromObject(glb);
    const ctr = new THREE.Vector3();
    cBox.getCenter(ctr);
    glb.position.sub(ctr);
    this.weaponMount.add(glb);
  }

  setZoomDelta(delta: number): void {
    this.targetZoom = Math.max(0.95, Math.min(2.6, this.targetZoom + delta));
  }

  triggerInspectAnimation(): void {
    this.inspectTimer = 1;
  }

  triggerTestFire(): void {
    this.recoil = 1;
    this.muzzleFlash.intensity = 7.5;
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
    this.rotX = Math.max(-0.65, Math.min(0.65, this.rotX + (e.clientY - this.lastY) * 0.01));
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };
  private onUp = (): void => {
    this.dragging = false;
  };
  private onWheel = (e: WheelEvent): void => {
    this.setZoomDelta(e.deltaY > 0 ? 0.18 : -0.18);
  };

  private animate = (t: number): void => {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);
    const sec = t * 0.001;

    if (!this.dragging) this.rotY += 0.004;
    this.currentZoom += (this.targetZoom - this.currentZoom) * 0.12;
    this.camera.position.set(0, 0.16, this.currentZoom);
    this.camera.lookAt(0, 0.02, 0);

    if (this.recoil > 0) {
      this.recoil = Math.max(0, this.recoil - 0.085);
      this.muzzleFlash.intensity = Math.max(0, this.muzzleFlash.intensity - 0.9);
    }
    if (this.reloadTimer > 0) this.reloadTimer = Math.max(0, this.reloadTimer - 0.024);
    if (this.inspectTimer > 0) this.inspectTimer = Math.max(0, this.inspectTimer - 0.012);

    const inspectWave = this.inspectTimer > 0 ? Math.sin(this.inspectTimer * Math.PI * 2) : 0;
    const reloadTilt = this.reloadTimer > 0 ? Math.sin(this.reloadTimer * Math.PI) : 0;

    this.pivot.rotation.y = this.rotY + inspectWave * 0.55;
    this.pivot.rotation.x = this.rotX + this.recoil * 0.14 - reloadTilt * 0.35 + inspectWave * 0.18;
    this.pivot.rotation.z = reloadTilt * 0.25 + inspectWave * 0.12;
    this.pivot.position.y = Math.sin(sec * 2.0) * 0.016;
    this.pivot.position.z = this.recoil * 0.11;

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
