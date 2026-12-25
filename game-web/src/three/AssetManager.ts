// Mobeen Strike AR v5.1 — Unified Original PBR Texture & GLTF 2.0 (.glb) 3D Asset Loader
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Loads all 12 PBR material sets (Albedo/Normal/Roughness/Metallic) respecting Android Texture Quality
// and all 16 binary GLTF 2.0 (.glb) 3D meshes via Three.js GLTFLoader.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export type PbrMaterialId =
  | 'asphalt_road'
  | 'concrete_military'
  | 'desert_sand'
  | 'forest_terrain'
  | 'mountain_rock'
  | 'industrial_steel'
  | 'gunmetal_weapon'
  | 'wood_stock'
  | 'tactical_camo'
  | 'carbon_fiber'
  | 'interior_floor'
  | 'water_surface';

export type GlbModelId =
  | 'watchtower'
  | 'radar_dome'
  | 'hangar_arch'
  | 'shipping_container'
  | 'tactical_bunker'
  | 'command_desk'
  | 'server_rack'
  | 'supply_crate'
  | 'pine_tree'
  | 'alpine_boulder'
  | 'street_lamp'
  | 'military_barricade'
  | 'helipad_beacon'
  | 'armored_apc_hull'
  | 'patrol_boat_hull'
  | 'recon_drone_chassis';

export const ALL_PBR_MATERIALS: Array<{ id: PbrMaterialId; hasMetallic: boolean }> = [
  { id: 'asphalt_road', hasMetallic: false },
  { id: 'concrete_military', hasMetallic: false },
  { id: 'desert_sand', hasMetallic: false },
  { id: 'forest_terrain', hasMetallic: false },
  { id: 'mountain_rock', hasMetallic: false },
  { id: 'industrial_steel', hasMetallic: true },
  { id: 'gunmetal_weapon', hasMetallic: true },
  { id: 'wood_stock', hasMetallic: false },
  { id: 'tactical_camo', hasMetallic: false },
  { id: 'carbon_fiber', hasMetallic: true },
  { id: 'interior_floor', hasMetallic: false },
  { id: 'water_surface', hasMetallic: false },
];

export const ALL_GLB_MODELS: GlbModelId[] = [
  'watchtower',
  'radar_dome',
  'hangar_arch',
  'shipping_container',
  'tactical_bunker',
  'command_desk',
  'server_rack',
  'supply_crate',
  'pine_tree',
  'alpine_boulder',
  'street_lamp',
  'military_barricade',
  'helipad_beacon',
  'armored_apc_hull',
  'patrol_boat_hull',
  'recon_drone_chassis',
];

class V51AssetManager {
  private texLoader: THREE.TextureLoader | null = null;
  private gltfLoader: GLTFLoader | null = null;
  private pbrMatCache = new Map<string, THREE.MeshStandardMaterial>();
  private glbCache = new Map<GlbModelId, THREE.Group>();
  private glbInFlight = new Map<GlbModelId, Promise<THREE.Group | null>>();
  private textureQuality: 'low' | 'medium' | 'high' = 'medium';
  private loadedAssets = new Set<string>();

  setTextureQuality(quality: 'low' | 'medium' | 'high'): void {
    this.textureQuality = quality;
    const aniso = quality === 'high' ? 8 : quality === 'medium' ? 4 : 1;
    this.pbrMatCache.forEach((mat) => {
      if (mat.map) { mat.map.anisotropy = aniso; mat.map.needsUpdate = true; }
      if (mat.normalMap) { mat.normalMap.anisotropy = aniso; mat.normalMap.needsUpdate = true; }
      if (mat.roughnessMap) { mat.roughnessMap.anisotropy = aniso; mat.roughnessMap.needsUpdate = true; }
    });
  }

  getLoadedAssetCount(): number {
    return this.loadedAssets.size;
  }

  private canLoadNetworkAssets(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined' && typeof Image !== 'undefined';
  }

  private loadTexture(url: string, repeatX: number, repeatY: number, isColor: boolean): THREE.Texture | null {
    if (!this.canLoadNetworkAssets()) return null;
    if (!this.texLoader) this.texLoader = new THREE.TextureLoader();
    const tex = this.texLoader.load(url, () => {
      this.loadedAssets.add(url);
    });
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = this.textureQuality === 'high' ? 8 : this.textureQuality === 'medium' ? 4 : 1;
    if (isColor) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    return tex;
  }

  /**
   * Returns a real multi-channel PBR MeshStandardMaterial backed by our genuine
   * `textures/pbr/<id>_{albedo,normal,roughness,metallic}.png` maps.
   */
  getPbrMaterial(
    id: PbrMaterialId,
    opts?: { repeat?: number; repeatY?: number; tint?: string | number; roughness?: number; metalness?: number; transparent?: boolean; opacity?: number }
  ): THREE.MeshStandardMaterial {
    const rx = opts?.repeat ?? 2;
    const ry = opts?.repeatY ?? rx;
    const key = `${id}_${rx}_${ry}_${opts?.tint ?? 'none'}_${this.textureQuality}_${opts?.opacity ?? 1}`;
    const hit = this.pbrMatCache.get(key);
    if (hit) return hit;

    const spec = ALL_PBR_MATERIALS.find((m) => m.id === id) || ALL_PBR_MATERIALS[0];
    const base = `textures/pbr/${id}`;
    const map = this.loadTexture(`${base}_albedo.png`, rx, ry, true);
    const useDetailMaps = this.textureQuality !== 'low';
    const normalMap = useDetailMaps ? this.loadTexture(`${base}_normal.png`, rx, ry, false) : null;
    const roughnessMap = useDetailMaps ? this.loadTexture(`${base}_roughness.png`, rx, ry, false) : null;
    const metalnessMap = useDetailMaps && spec.hasMetallic ? this.loadTexture(`${base}_metallic.png`, rx, ry, false) : null;

    const mat = new THREE.MeshStandardMaterial({
      color: opts?.tint !== undefined ? new THREE.Color(opts.tint) : new THREE.Color(0xffffff),
      ...(map ? { map } : {}),
      ...(normalMap ? { normalMap, normalScale: new THREE.Vector2(1.0, 1.0) } : {}),
      ...(roughnessMap ? { roughnessMap } : {}),
      ...(metalnessMap ? { metalnessMap } : {}),
      roughness: opts?.roughness ?? (spec.hasMetallic ? 0.55 : 0.88),
      metalness: opts?.metalness ?? (spec.hasMetallic ? 0.85 : 0.08),
      transparent: opts?.transparent ?? false,
      opacity: opts?.opacity ?? 1,
    });

    this.pbrMatCache.set(key, mat);
    return mat;
  }

  /**
   * Asynchronously loads a genuine binary GLTF 2.0 (.glb) 3D model from `models/<id>.glb`,
   * caches the master scene, and returns a fresh `.clone(true)` for placement in the world.
   */
  async loadGlbClone(id: GlbModelId, shadows = true): Promise<THREE.Group | null> {
    if (!this.canLoadNetworkAssets()) return null;
    const cached = this.glbCache.get(id);
    if (cached) return cached.clone(true);

    let pending = this.glbInFlight.get(id);
    if (!pending) {
      if (!this.gltfLoader) this.gltfLoader = new GLTFLoader();
      const url = `models/${id}.glb`;
      pending = new Promise<THREE.Group | null>((resolve) => {
        this.gltfLoader!.load(
          url,
          (gltf) => {
            const grp = new THREE.Group();
            grp.name = `glb_${id}`;
            gltf.scene.traverse((obj) => {
              const mesh = obj as THREE.Mesh;
              if (mesh.isMesh) {
                mesh.castShadow = shadows;
                mesh.receiveShadow = shadows;
              }
            });
            grp.add(gltf.scene);
            this.glbCache.set(id, grp);
            this.loadedAssets.add(url);
            resolve(grp);
          },
          undefined,
          () => resolve(null)
        );
      });
      this.glbInFlight.set(id, pending);
    }

    const master = await pending;
    return master ? master.clone(true) : null;
  }

  /**
   * Non-blocking helper that mounts a genuine `.glb` model into a parent Three.js container
   * as soon as it finishes streaming from APK assets/web CDN.
   */
  mountGlbInto(
    parent: THREE.Object3D,
    id: GlbModelId,
    pos: [number, number, number],
    rotY = 0,
    scale = 1,
    shadows = true
  ): void {
    void this.loadGlbClone(id, shadows).then((clone) => {
      if (!clone) return;
      clone.position.set(pos[0], pos[1], pos[2]);
      clone.rotation.y = rotY;
      clone.scale.setScalar(scale);
      parent.add(clone);
    });
  }

  /** Pre-warms all 16 GLB models so subsequent instances mount instantaneously */
  preloadAllGlbs(shadows = true): void {
    if (!this.canLoadNetworkAssets()) return;
    for (const id of ALL_GLB_MODELS) {
      void this.loadGlbClone(id, shadows);
    }
  }
}

export const assetManager = new V51AssetManager();
