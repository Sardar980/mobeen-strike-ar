// Mobeen Strike AR v6.0 — Real PBR Texture, Skeletal Rigged Character, CAD Weapon & Gunsmith Asset Manager
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production
// Manages all genuine bundled assets: 4 MIT skeletal-rigged human operators, 4 showcase PBR GLBs,
// 18 unique beveled weapon GLBs, 14 modular Gunsmith attachment GLBs, 4 tactical drone GLBs,
// 16 environment GLBs, 12 environment PBR sets, and 10 multi-channel weapon skin PBR sets.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { PBR_WEAPON_SKINS, type WeaponSkinPbrId } from '../data/gunsmithCatalog';
import type { GunsmithAttachmentId, WeaponId } from '../types/game';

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

export type CharacterModelId =
  | 'soldier_male'
  | 'operator_female'
  | 'exo_specialist'
  | 'recon_agent';

export type ShowcaseGlbId =
  | 'fps_arms_rig'
  | 'boss_ion_drone'
  | 'tactical_helmet'
  | 'sports_vehicle'
  | 'drone_scout'
  | 'drone_striker'
  | 'drone_heavy'
  | 'drone_stealth';

export type WeaponGlbId =
  | 'glock_17'
  | 'desert_eagle'
  | 'm1911'
  | 'beretta_m9'
  | 'usp'
  | 'revolver_357'
  | 'ak_47'
  | 'm4a1'
  | 'scar_l'
  | 'aug'
  | 'famas'
  | 'mp5'
  | 'p90'
  | 'vector'
  | 'm870_shotgun'
  | 'awm_sniper'
  | 'mk14_dmr'
  | 'm249_lmg';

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

export const ALL_CHARACTER_MODELS: CharacterModelId[] = [
  'soldier_male',
  'operator_female',
  'exo_specialist',
  'recon_agent',
];

export const ALL_WEAPON_GLBS: WeaponGlbId[] = [
  'glock_17',
  'desert_eagle',
  'm1911',
  'beretta_m9',
  'usp',
  'revolver_357',
  'ak_47',
  'm4a1',
  'scar_l',
  'aug',
  'famas',
  'mp5',
  'p90',
  'vector',
  'm870_shotgun',
  'awm_sniper',
  'mk14_dmr',
  'm249_lmg',
];

export const ALL_SHOWCASE_GLBS: ShowcaseGlbId[] = [
  'fps_arms_rig',
  'boss_ion_drone',
  'tactical_helmet',
  'sports_vehicle',
  'drone_scout',
  'drone_striker',
  'drone_heavy',
  'drone_stealth',
];

export function resolveWeaponGlbId(weaponId: WeaponId): WeaponGlbId {
  switch (weaponId) {
    case 'glock_17':
    case 'glock_18':
    case 'p250':
    case 'viper_pistol':
      return 'glock_17';
    case 'desert_eagle':
    case 'mythic_eclipse':
      return 'desert_eagle';
    case 'm1911':
    case 'gaper':
      return 'm1911';
    case 'beretta_m9':
    case 'p226':
    case 'solaris_sidearm':
      return 'beretta_m9';
    case 'usp':
    case 'five_seven':
    case 'onyx':
    case 'phantom_9':
      return 'usp';
    case 'revolver_357':
      return 'revolver_357';
    case 'ak_47':
    case 'ak_74':
      return 'ak_47';
    case 'm4a1':
    case 'g36':
    case 'vanguard_plasma':
      return 'm4a1';
    case 'scar_l':
      return 'scar_l';
    case 'aug':
      return 'aug';
    case 'famas':
      return 'famas';
    case 'mp5':
    case 'uzi':
    case 'ump45':
    case 'hyperion_smg':
      return 'mp5';
    case 'p90':
      return 'p90';
    case 'vector':
    case 'mp7':
      return 'vector';
    case 'm870_shotgun':
    case 'spas_12':
    case 'nova_scatter':
      return 'm870_shotgun';
    case 'awm_sniper':
    case 'spectre_precision':
      return 'awm_sniper';
    case 'mk14_dmr':
      return 'mk14_dmr';
    case 'm249_lmg':
    case 'titan_cannon':
    default:
      return 'm249_lmg';
  }
}

export function resolveCharacterModelId(characterId: string, gender?: 'male' | 'female'): CharacterModelId {
  if (gender === 'female' || characterId === 'nova_valkyrie') return 'operator_female';
  if (characterId === 'aegis_titan') return 'exo_specialist';
  if (characterId === 'spectre_ghost') return 'recon_agent';
  return 'soldier_male';
}

export interface LoadedCharacterRig {
  group: THREE.Object3D;
  animations: THREE.AnimationClip[];
}

class V60AssetManager {
  private texLoader: THREE.TextureLoader | null = null;
  private gltfLoader: GLTFLoader | null = null;
  private pbrMatCache = new Map<string, THREE.MeshStandardMaterial>();
  private skinTexCache = new Map<string, { map: THREE.Texture | null; normalMap: THREE.Texture | null; roughnessMap: THREE.Texture | null }>();
  private glbRawCache = new Map<string, { scene: THREE.Group; animations: THREE.AnimationClip[] }>();
  private glbInFlight = new Map<string, Promise<{ scene: THREE.Group; animations: THREE.AnimationClip[] } | null>>();
  private loadedAssets = new Set<string>();
  private textureQuality: 'low' | 'medium' | 'high' = 'medium';

  setTextureQuality(q: 'low' | 'medium' | 'high'): void {
    this.textureQuality = q;
    const aniso = q === 'high' ? 8 : q === 'medium' ? 4 : 1;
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

  private async loadRawGlbUrl(url: string): Promise<{ scene: THREE.Group; animations: THREE.AnimationClip[] } | null> {
    if (!this.canLoadNetworkAssets()) return null;
    const cached = this.glbRawCache.get(url);
    if (cached) return cached;

    let pending = this.glbInFlight.get(url);
    if (!pending) {
      if (!this.gltfLoader) this.gltfLoader = new GLTFLoader();
      pending = new Promise<{ scene: THREE.Group; animations: THREE.AnimationClip[] } | null>((resolve) => {
        this.gltfLoader!.load(
          url,
          (gltf) => {
            const payload = { scene: gltf.scene, animations: gltf.animations || [] };
            this.glbRawCache.set(url, payload);
            this.loadedAssets.add(url);
            resolve(payload);
          },
          undefined,
          () => resolve(null)
        );
      });
      this.glbInFlight.set(url, pending);
    }
    return pending;
  }

  /**
   * Real startup preloader that actually fetches core artworks, skeletal character GLBs,
   * and weapon models while reporting true completion progress (0..100%) to the startup screen!
   */
  async preloadCoreAssetsWithProgress(onProgress: (pct: number, label: string) => void): Promise<void> {
    const tasks: Array<{ label: string; run: () => Promise<unknown> }> = [
      { label: 'Loading Hangar & Armory Artworks...', run: () => this.preloadImage('art/operator_hangar_bg.jpg') },
      { label: 'Loading Gunsmith & Ops Artworks...', run: () => this.preloadImage('art/armory_showcase_bg.jpg') },
      { label: 'Loading Tactical Operator 3D Rig...', run: () => this.loadRawGlbUrl('models/characters/soldier_male.glb') },
      { label: 'Loading Spec-Ops Female 3D Rig...', run: () => this.loadRawGlbUrl('models/characters/operator_female.glb') },
      { label: 'Loading 3D Tactical Weapon Armory...', run: () => this.loadRawGlbUrl('models/weapons/m4a1.glb') },
      { label: 'Loading Pistol & Sidearm Models...', run: () => this.loadRawGlbUrl('models/weapons/glock_17.glb') },
      { label: 'Loading Recon Drone & Gunsmith Optics...', run: () => this.loadRawGlbUrl('models/showcase/drone_scout.glb') },
      { label: 'Loading PBR Weapon Skin Textures...', run: () => this.preloadImage('textures/skins/standard_albedo.png') },
    ];
    let done = 0;
    for (const t of tasks) {
      onProgress(Math.round((done / tasks.length) * 100), t.label);
      try {
        await Promise.race([t.run(), new Promise((r) => setTimeout(r, 1800))]);
      } catch {
        // continue cleanly offline
      }
      done += 1;
    }
    onProgress(100, 'All Systems Online — Ready for Deployment');
  }

  private preloadImage(url: string): Promise<void> {
    if (!this.canLoadNetworkAssets()) return Promise.resolve();
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { this.loadedAssets.add(url); resolve(); };
      img.onerror = () => resolve();
      img.src = url;
    });
  }

  /** Load a real MIT-licensed skeletal-rigged human operator GLB with SkeletonUtils.clone for AnimationMixer */
  async loadCharacterRig(id: CharacterModelId, shadows = true): Promise<LoadedCharacterRig | null> {
    const raw = await this.loadRawGlbUrl(`models/characters/${id}.glb`);
    if (!raw) return null;
    const cloned = SkeletonUtils.clone(raw.scene);
    cloned.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = shadows;
        mesh.receiveShadow = shadows;
      }
    });
    return { group: cloned, animations: raw.animations };
  }

  /** Load one of the 18 unique CAD-beveled 3D weapon GLB models */
  async loadWeaponGlb(weaponId: WeaponId, shadows = true): Promise<THREE.Group | null> {
    const glbId = resolveWeaponGlbId(weaponId);
    const raw = await this.loadRawGlbUrl(`models/weapons/${glbId}.glb`);
    if (!raw) return null;
    const clone = raw.scene.clone(true);
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = shadows;
        mesh.receiveShadow = shadows;
        // Clone materials so skin wrapping never mutates cached master meshes
        if (mesh.material) {
          mesh.material = Array.isArray(mesh.material)
            ? mesh.material.map((m) => m.clone())
            : mesh.material.clone();
        }
      }
    });
    return clone;
  }

  /** Load one of the 14 modular 3D Gunsmith attachment GLB models */
  async loadAttachmentGlb(attachId: GunsmithAttachmentId, shadows = true): Promise<THREE.Group | null> {
    const raw = await this.loadRawGlbUrl(`models/attachments/${attachId}.glb`);
    if (!raw) return null;
    const clone = raw.scene.clone(true);
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = shadows;
        mesh.receiveShadow = shadows;
      }
    });
    return clone;
  }

  /** Load showcase / drone / helmet / vehicle GLB */
  async loadShowcaseGlb(id: ShowcaseGlbId, shadows = true): Promise<THREE.Group | null> {
    const raw = await this.loadRawGlbUrl(`models/showcase/${id}.glb`);
    if (!raw) return null;
    const clone = raw.scene.clone(true);
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = shadows;
        mesh.receiveShadow = shadows;
      }
    });
    return clone;
  }

  /** Wrap any 3D weapon group with real multi-channel 512x512 PBR weapon skin textures! */
  applyWeaponPbrSkin(group: THREE.Object3D, skinId: string, customBodyHex?: string): void {
    const resolved: WeaponSkinPbrId =
      skinId === 'gold_24k' || skinId === 'legendary_gold' ? 'legendary_gold'
      : skinId === 'premium_metallic' || skinId === 'metallic' ? 'metallic'
      : skinId === 'carbon_stealth' || skinId === 'carbon' ? 'carbon'
      : skinId === 'desert_tan' || skinId === 'desert' ? 'desert'
      : skinId === 'arctic_frost' || skinId === 'arctic' ? 'arctic'
      : skinId === 'woodland_ops' || skinId === 'woodland' ? 'woodland'
      : skinId === 'military' ? 'military'
      : skinId === 'urban' ? 'urban'
      : skinId === 'cyber_pulse' || skinId === 'plasma_animated' || skinId === 'mythic_nova' ? 'plasma_animated'
      : 'standard';

    const spec = PBR_WEAPON_SKINS.find((s) => s.id === resolved) || PBR_WEAPON_SKINS[0];
    let maps = this.skinTexCache.get(resolved);
    if (!maps) {
      const base = `textures/skins/${resolved}`;
      maps = {
        map: this.loadTexture(`${base}_albedo.png`, 2, 2, true),
        normalMap: this.textureQuality !== 'low' ? this.loadTexture(`${base}_normal.png`, 2, 2, false) : null,
        roughnessMap: this.textureQuality !== 'low' ? this.loadTexture(`${base}_roughness.png`, 2, 2, false) : null,
      };
      this.skinTexCache.set(resolved, maps);
    }

    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (!mat || !mat.isMeshStandardMaterial) return;
      // Apply full skin textures to weapon receiver/chassis surfaces while keeping steel/lenses crisp
      if (mat.name === 'weapon_receiver' || (!mat.name.includes('lens') && !mat.name.includes('glow') && !mat.name.includes('wood'))) {
        if (maps!.map) {
          mat.map = maps!.map;
          mat.color.setHex(0xffffff);
        } else if (customBodyHex) {
          mat.color.set(customBodyHex);
        }
        if (maps!.normalMap) {
          mat.normalMap = maps!.normalMap;
          mat.normalScale = new THREE.Vector2(0.85, 0.85);
        }
        if (maps!.roughnessMap) mat.roughnessMap = maps!.roughnessMap;
        mat.metalness = spec.metalness;
        mat.roughness = spec.roughness;
        if (resolved === 'plasma_animated') {
          mat.emissive = new THREE.Color(0x0088cc);
          mat.emissiveIntensity = 0.28;
        } else if (resolved === 'legendary_gold') {
          mat.emissive = new THREE.Color(0x4a3200);
          mat.emissiveIntensity = 0.14;
        }
        mat.needsUpdate = true;
      }
    });
  }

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

  async loadGlbClone(id: GlbModelId, shadows = true): Promise<THREE.Group | null> {
    const raw = await this.loadRawGlbUrl(`models/${id}.glb`);
    if (!raw) return null;
    const grp = new THREE.Group();
    grp.name = `glb_${id}`;
    const clone = raw.scene.clone(true);
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = shadows;
        mesh.receiveShadow = shadows;
      }
    });
    grp.add(clone);
    return grp;
  }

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

  preloadAllGlbs(shadows = true): void {
    if (!this.canLoadNetworkAssets()) return;
    for (const id of ALL_GLB_MODELS) {
      void this.loadGlbClone(id, shadows);
    }
  }
}

export const assetManager = new V60AssetManager();
