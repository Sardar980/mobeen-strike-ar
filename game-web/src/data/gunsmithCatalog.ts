// Mobeen Strike AR v6.0 — 6-Slot 3D Gunsmith Attachments & 10-Set PBR Weapon Skin Catalog
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production

import type { CurrencyType, GunsmithAttachmentDef, GunsmithAttachmentId, GunsmithSlot, RarityTier } from '../types/game';

export const GUNSMITH_SLOTS: Array<{ id: GunsmithSlot; label: string; icon: string }> = [
  { id: 'optic', label: 'Optics', icon: '🔭' },
  { id: 'muzzle', label: 'Muzzle', icon: '🔇' },
  { id: 'barrel', label: 'Barrel', icon: '🔩' },
  { id: 'handguard', label: 'Handguard', icon: '🛡️' },
  { id: 'magazine', label: 'Magazine', icon: '🔋' },
  { id: 'stock', label: 'Stock', icon: '📐' },
];

export const GUNSMITH_ATTACHMENTS: GunsmithAttachmentDef[] = [
  { id: 'optic_red_dot', slot: 'optic', name: 'Reflex Red-Dot Sight', description: 'Crisp close-quarters illuminated dot optic.', cost: 0, damageDelta: 0, accuracyDelta: 6, ammoDelta: 0, reloadDeltaMs: 0 },
  { id: 'optic_holo', slot: 'optic', name: 'Holographic EOTech Optic', description: 'Wide-window tactical holographic reticle.', cost: 220, damageDelta: 0, accuracyDelta: 10, ammoDelta: 0, reloadDeltaMs: 0 },
  { id: 'optic_acog_4x', slot: 'optic', name: '4x ACOG Tactical Scope', description: 'Mid-range magnified precision optical scope.', cost: 420, damageDelta: 3, accuracyDelta: 14, ammoDelta: 0, reloadDeltaMs: 40 },
  { id: 'optic_sniper_8x', slot: 'optic', name: '8x Long-Range Marksman Scope', description: 'Ballistic rangefinder scope for extreme precision.', cost: 650, damageDelta: 6, accuracyDelta: 18, ammoDelta: 0, reloadDeltaMs: 80 },

  { id: 'muzzle_suppressor', slot: 'muzzle', name: 'Tactical Sound Suppressor', description: 'Dampens muzzle flash and recoil climb.', cost: 260, damageDelta: 2, accuracyDelta: 8, ammoDelta: 0, reloadDeltaMs: 0 },
  { id: 'muzzle_brake', slot: 'muzzle', name: 'Ported Muzzle Brake', description: 'Redirects gas pressure for high stability.', cost: 180, damageDelta: 4, accuracyDelta: 6, ammoDelta: 0, reloadDeltaMs: 0 },

  { id: 'barrel_extended', slot: 'barrel', name: 'Heavy Match-Grade Barrel', description: 'Extended fluted steel barrel boosting velocity & damage.', cost: 340, damageDelta: 7, accuracyDelta: 9, ammoDelta: 0, reloadDeltaMs: 60 },
  { id: 'barrel_cqb', slot: 'barrel', name: 'CQB Short Tactical Barrel', description: 'Lightweight compact barrel for faster handling.', cost: 240, damageDelta: 2, accuracyDelta: 4, ammoDelta: 0, reloadDeltaMs: -140 },

  { id: 'handguard_quadrail', slot: 'handguard', name: 'Picatinny Quad-Rail Handguard', description: 'Machined aluminum rail shroud improving control.', cost: 200, damageDelta: 1, accuracyDelta: 7, ammoDelta: 0, reloadDeltaMs: 0 },
  { id: 'handguard_carbon', slot: 'handguard', name: 'Carbon-Fiber M-LOK Shroud', description: 'Ultralight ventilated carbon handguard.', cost: 360, damageDelta: 2, accuracyDelta: 11, ammoDelta: 0, reloadDeltaMs: -100 },

  { id: 'mag_extended', slot: 'magazine', name: 'Extended Tactical Magazine', description: '+8 round capacity polymer magazine.', cost: 280, damageDelta: 0, accuracyDelta: 0, ammoDelta: 8, reloadDeltaMs: 70 },
  { id: 'mag_drum', slot: 'magazine', name: 'High-Capacity Drum Mag', description: '+20 round cylindrical drum magazine.', cost: 540, damageDelta: 0, accuracyDelta: -2, ammoDelta: 20, reloadDeltaMs: 180 },

  { id: 'stock_tactical', slot: 'stock', name: 'Adjustable Combat Stock', description: 'Ergonomic cheek-weld stock reducing vertical recoil.', cost: 220, damageDelta: 0, accuracyDelta: 9, ammoDelta: 0, reloadDeltaMs: -40 },
  { id: 'stock_skeleton', slot: 'stock', name: 'Ultralight Skeleton Stock', description: 'Fast ADS titanium-alloy skeletonized stock.', cost: 340, damageDelta: 0, accuracyDelta: 6, ammoDelta: 0, reloadDeltaMs: -120 },
];

export function getAttachmentById(id: GunsmithAttachmentId | null | undefined): GunsmithAttachmentDef | undefined {
  if (!id) return undefined;
  return GUNSMITH_ATTACHMENTS.find((a) => a.id === id);
}

export type WeaponSkinPbrId =
  | 'standard'
  | 'military'
  | 'desert'
  | 'woodland'
  | 'urban'
  | 'arctic'
  | 'carbon'
  | 'metallic'
  | 'plasma_animated'
  | 'legendary_gold';

export interface PbrWeaponSkinDef {
  id: WeaponSkinPbrId;
  name: string;
  rarity: RarityTier;
  cost: number;
  currency: CurrencyType;
  swatch: string;
  metalness: number;
  roughness: number;
  animated?: boolean;
}

export const PBR_WEAPON_SKINS: PbrWeaponSkinDef[] = [
  { id: 'standard', name: 'Standard Gunmetal', rarity: 'common', cost: 0, currency: 'strike_coins', swatch: '#2b323d', metalness: 0.85, roughness: 0.30 },
  { id: 'military', name: 'Military Olive OD', rarity: 'common', cost: 220, currency: 'strike_coins', swatch: '#4a563d', metalness: 0.35, roughness: 0.56 },
  { id: 'desert', name: 'Desert Coyote Tan', rarity: 'uncommon', cost: 320, currency: 'strike_coins', swatch: '#b99b6b', metalness: 0.28, roughness: 0.62 },
  { id: 'woodland', name: 'Woodland Recon Camo', rarity: 'uncommon', cost: 360, currency: 'strike_coins', swatch: '#354c2e', metalness: 0.28, roughness: 0.60 },
  { id: 'urban', name: 'Urban Digital Hex', rarity: 'rare', cost: 480, currency: 'strike_coins', swatch: '#525f70', metalness: 0.45, roughness: 0.46 },
  { id: 'arctic', name: 'Arctic Frost Camo', rarity: 'rare', cost: 520, currency: 'strike_coins', swatch: '#dbe6f2', metalness: 0.32, roughness: 0.48 },
  { id: 'carbon', name: '2x2 Carbon Fiber', rarity: 'epic', cost: 680, currency: 'strike_coins', swatch: '#1c222b', metalness: 0.62, roughness: 0.26 },
  { id: 'metallic', name: 'Brushed Chrome Steel', rarity: 'epic', cost: 780, currency: 'strike_coins', swatch: '#c5d2e0', metalness: 0.96, roughness: 0.14 },
  { id: 'plasma_animated', name: 'Cyber Plasma Pulse', rarity: 'legendary', cost: 45, currency: 'elite_diamonds', swatch: '#00d8ff', metalness: 0.72, roughness: 0.22, animated: true },
  { id: 'legendary_gold', name: '24K Engraved Gold', rarity: 'mythic', cost: 65, currency: 'elite_diamonds', swatch: '#f0c44d', metalness: 0.96, roughness: 0.14, animated: true },
];
