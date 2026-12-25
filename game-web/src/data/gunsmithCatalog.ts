// Mobeen Strike AR v7.0 — 8-Slot 3D Gunsmith (23 Attachments + Compatibility), 14 PBR Skins & Functional Armor/Gear Catalog
// Designed & Developed by Sardar Mobeen — A Mobeen Digital Studios Production

import type {
  ArmorVestId,
  BackpackTierId,
  CurrencyType,
  GunsmithAttachmentDef,
  GunsmithAttachmentId,
  GunsmithSlot,
  HelmetLevelId,
  HolsterTypeId,
  RarityTier,
  WeaponSlotCategory,
} from '../types/game';

export const GUNSMITH_SLOTS: Array<{ id: GunsmithSlot; label: string; icon: string }> = [
  { id: 'optic', label: 'Optics', icon: '🔭' },
  { id: 'muzzle', label: 'Muzzle', icon: '🔇' },
  { id: 'barrel', label: 'Barrel', icon: '🔩' },
  { id: 'handguard', label: 'Handguard', icon: '🛡️' },
  { id: 'underbarrel', label: 'Grip', icon: '✊' },
  { id: 'magazine', label: 'Magazine', icon: '🔋' },
  { id: 'stock', label: 'Stock', icon: '📐' },
  { id: 'rail', label: 'Rail', icon: '🔦' },
];

export const GUNSMITH_ATTACHMENTS: GunsmithAttachmentDef[] = [
  // Optics (with real ADS zoomFov scaling in gameplay!)
  { id: 'optic_red_dot', slot: 'optic', name: 'Reflex Red-Dot Sight', description: 'Crisp close-quarters illuminated dot optic (1.2x).', cost: 0, damageDelta: 0, accuracyDelta: 6, ammoDelta: 0, reloadDeltaMs: 0, zoomFov: 50, compatibleSlots: ['primary', 'secondary'] },
  { id: 'optic_holo', slot: 'optic', name: 'Holographic EOTech Optic', description: 'Wide-window tactical holographic reticle (1.4x).', cost: 220, damageDelta: 0, accuracyDelta: 10, ammoDelta: 0, reloadDeltaMs: 0, zoomFov: 46, compatibleSlots: ['primary', 'secondary'] },
  { id: 'optic_2x', slot: 'optic', name: '2x Tactical Prism Sight', description: 'Compact 2x combat optic for fast mid-range tracking.', cost: 290, damageDelta: 1, accuracyDelta: 11, ammoDelta: 0, reloadDeltaMs: 20, zoomFov: 38, compatibleSlots: ['secondary'] },
  { id: 'optic_3x', slot: 'optic', name: '3x Mid-Range Combat Scope', description: 'Illuminated chevron 3x magnification scope.', cost: 360, damageDelta: 2, accuracyDelta: 13, ammoDelta: 0, reloadDeltaMs: 30, zoomFov: 31, compatibleSlots: ['secondary'] },
  { id: 'optic_acog_4x', slot: 'optic', name: '4x ACOG Tactical Scope', description: 'Mid-range magnified precision optical scope (4x).', cost: 420, damageDelta: 3, accuracyDelta: 14, ammoDelta: 0, reloadDeltaMs: 40, zoomFov: 25, compatibleSlots: ['secondary'] },
  { id: 'optic_6x', slot: 'optic', name: '6x Variable Marksman Scope', description: 'High-clarity long-range 6x variable scope.', cost: 540, damageDelta: 5, accuracyDelta: 16, ammoDelta: 0, reloadDeltaMs: 60, zoomFov: 19, compatibleSlots: ['secondary'] },
  { id: 'optic_sniper_8x', slot: 'optic', name: '8x Long-Range Sniper Scope', description: 'Ballistic rangefinder scope for extreme long-range precision (8x).', cost: 650, damageDelta: 6, accuracyDelta: 18, ammoDelta: 0, reloadDeltaMs: 80, zoomFov: 14, compatibleSlots: ['secondary'] },

  // Muzzles
  { id: 'muzzle_suppressor', slot: 'muzzle', name: 'Tactical Sound Suppressor', description: 'Dampens muzzle flash and recoil climb.', cost: 260, damageDelta: 2, accuracyDelta: 8, ammoDelta: 0, reloadDeltaMs: 0, compatibleSlots: ['primary', 'secondary'] },
  { id: 'muzzle_brake', slot: 'muzzle', name: 'Ported Muzzle Brake', description: 'Redirects gas pressure for horizontal stability.', cost: 180, damageDelta: 4, accuracyDelta: 6, ammoDelta: 0, reloadDeltaMs: 0, compatibleSlots: ['primary', 'secondary'] },
  { id: 'muzzle_compensator', slot: 'muzzle', name: 'Precision Compensator', description: 'Counteracts vertical climb during sustained fire.', cost: 240, damageDelta: 3, accuracyDelta: 10, ammoDelta: 0, reloadDeltaMs: 0, compatibleSlots: ['primary', 'secondary'] },

  // Barrels
  { id: 'barrel_extended', slot: 'barrel', name: 'Heavy Match-Grade Barrel', description: 'Extended fluted steel barrel boosting velocity & damage.', cost: 340, damageDelta: 7, accuracyDelta: 9, ammoDelta: 0, reloadDeltaMs: 60, compatibleSlots: ['secondary'] },
  { id: 'barrel_cqb', slot: 'barrel', name: 'CQB Short Tactical Barrel', description: 'Lightweight compact barrel for faster handling.', cost: 240, damageDelta: 2, accuracyDelta: 4, ammoDelta: 0, reloadDeltaMs: -140, compatibleSlots: ['secondary'] },

  // Handguards
  { id: 'handguard_quadrail', slot: 'handguard', name: 'Picatinny Quad-Rail Handguard', description: 'Machined aluminum rail shroud improving stability.', cost: 200, damageDelta: 1, accuracyDelta: 7, ammoDelta: 0, reloadDeltaMs: 0, compatibleSlots: ['secondary'] },
  { id: 'handguard_carbon', slot: 'handguard', name: 'Carbon-Fiber M-LOK Shroud', description: 'Ultralight ventilated carbon handguard.', cost: 360, damageDelta: 2, accuracyDelta: 11, ammoDelta: 0, reloadDeltaMs: -100, compatibleSlots: ['secondary'] },

  // Underbarrel Grips
  { id: 'grip_foregrip', slot: 'underbarrel', name: 'Vertical Tactical Foregrip', description: 'Improves full-auto recoil recovery and handling.', cost: 220, damageDelta: 0, accuracyDelta: 9, ammoDelta: 0, reloadDeltaMs: -50, compatibleSlots: ['secondary'] },
  { id: 'grip_tactical', slot: 'underbarrel', name: 'Angled Spec-Ops Grip', description: 'Ergonomic angled grip for faster target transitions.', cost: 280, damageDelta: 1, accuracyDelta: 11, ammoDelta: 0, reloadDeltaMs: -80, compatibleSlots: ['secondary'] },

  // Magazines
  { id: 'mag_extended', slot: 'magazine', name: 'Extended Tactical Magazine', description: '+8 round capacity polymer magazine.', cost: 280, damageDelta: 0, accuracyDelta: 0, ammoDelta: 8, reloadDeltaMs: 70, compatibleSlots: ['primary', 'secondary'] },
  { id: 'mag_quick', slot: 'magazine', name: 'Quick-Reload Magwell', description: 'Flared quick-pull baseplate cutting reload time by 280ms.', cost: 320, damageDelta: 0, accuracyDelta: 2, ammoDelta: 2, reloadDeltaMs: -280, compatibleSlots: ['primary', 'secondary'] },
  { id: 'mag_drum', slot: 'magazine', name: 'High-Capacity Drum Mag', description: '+20 round cylindrical drum magazine (Main Guns).', cost: 540, damageDelta: 0, accuracyDelta: -2, ammoDelta: 20, reloadDeltaMs: 180, compatibleSlots: ['secondary'] },

  // Stocks
  { id: 'stock_tactical', slot: 'stock', name: 'Adjustable Combat Stock', description: 'Ergonomic cheek-weld stock reducing vertical recoil.', cost: 220, damageDelta: 0, accuracyDelta: 9, ammoDelta: 0, reloadDeltaMs: -40, compatibleSlots: ['secondary'] },
  { id: 'stock_skeleton', slot: 'stock', name: 'Ultralight Skeleton Stock', description: 'Fast ADS titanium-alloy skeletonized stock.', cost: 340, damageDelta: 0, accuracyDelta: 6, ammoDelta: 0, reloadDeltaMs: -120, compatibleSlots: ['secondary'] },

  // Rail Accessories
  { id: 'rail_laser', slot: 'rail', name: 'PEQ-15 Tactical Laser', description: 'Tightens hip-fire dispersion with visible laser module.', cost: 260, damageDelta: 0, accuracyDelta: 8, ammoDelta: 0, reloadDeltaMs: 0, compatibleSlots: ['primary', 'secondary'] },
  { id: 'rail_flashlight', slot: 'rail', name: 'High-Lumen Tactical Flashlight', description: 'Illuminates dark interiors and night-ops sectors.', cost: 180, damageDelta: 0, accuracyDelta: 4, ammoDelta: 0, reloadDeltaMs: 0, compatibleSlots: ['primary', 'secondary'] },
];

export function getAttachmentById(id: GunsmithAttachmentId | null | undefined): GunsmithAttachmentDef | undefined {
  if (!id) return undefined;
  return GUNSMITH_ATTACHMENTS.find((a) => a.id === id);
}

export function isAttachmentCompatible(weaponSlot: WeaponSlotCategory, weaponCategory: string, att: GunsmithAttachmentDef): boolean {
  if (att.compatibleSlots && !att.compatibleSlots.includes(weaponSlot)) return false;
  const cat = weaponCategory.toLowerCase();
  // Launchers / RPGs only accept optics (<=4x) and rail accessories, never silencers/drum mags/barrels/stocks
  if (cat.includes('rpg') || cat.includes('launcher')) {
    if (att.slot === 'optic' && att.id !== 'optic_6x' && att.id !== 'optic_sniper_8x') return true;
    if (att.slot === 'rail') return true;
    return false;
  }
  // Prevent 6x/8x sniper scopes on shotguns or pistols
  if ((att.id === 'optic_6x' || att.id === 'optic_sniper_8x') && (cat.includes('shotgun') || cat.includes('pistol') || cat.includes('revolver'))) {
    return false;
  }
  return true;
}

export type WeaponSkinPbrId =
  | 'standard'
  | 'matte_black'
  | 'tactical_black'
  | 'military'
  | 'desert'
  | 'woodland'
  | 'arctic'
  | 'digital_camo'
  | 'urban'
  | 'carbon'
  | 'metallic'
  | 'silver_chrome'
  | 'crimson_obsidian'
  | 'cobalt_silver'
  | 'amethyst_royal'
  | 'neon_cyber'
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
  { id: 'matte_black', name: 'Matte Black Spec-Ops', rarity: 'common', cost: 180, currency: 'strike_coins', swatch: '#181b20', metalness: 0.42, roughness: 0.68 },
  { id: 'tactical_black', name: 'Tactical Black Hex', rarity: 'common', cost: 240, currency: 'strike_coins', swatch: '#1e232c', metalness: 0.74, roughness: 0.38 },
  { id: 'military', name: 'Military Green OD', rarity: 'common', cost: 220, currency: 'strike_coins', swatch: '#4a563d', metalness: 0.35, roughness: 0.56 },
  { id: 'desert', name: 'Desert Tan Camo', rarity: 'uncommon', cost: 320, currency: 'strike_coins', swatch: '#b99b6b', metalness: 0.28, roughness: 0.62 },
  { id: 'woodland', name: 'Woodland Recon Camo', rarity: 'uncommon', cost: 360, currency: 'strike_coins', swatch: '#354c2e', metalness: 0.28, roughness: 0.60 },
  { id: 'arctic', name: 'Arctic White Frost', rarity: 'rare', cost: 480, currency: 'strike_coins', swatch: '#dbe6f2', metalness: 0.32, roughness: 0.48 },
  { id: 'digital_camo', name: 'Digital Tactical Camo', rarity: 'rare', cost: 520, currency: 'strike_coins', swatch: '#5c6660', metalness: 0.38, roughness: 0.52 },
  { id: 'urban', name: 'Urban Hex Grid', rarity: 'rare', cost: 540, currency: 'strike_coins', swatch: '#525f70', metalness: 0.45, roughness: 0.46 },
  { id: 'crimson_obsidian', name: 'Crimson Red & Black', rarity: 'rare', cost: 580, currency: 'strike_coins', swatch: '#dc2626', metalness: 0.64, roughness: 0.30 },
  { id: 'cobalt_silver', name: 'Cobalt Blue & Silver', rarity: 'rare', cost: 620, currency: 'strike_coins', swatch: '#2563eb', metalness: 0.82, roughness: 0.20 },
  { id: 'carbon', name: '2x2 Carbon Fiber', rarity: 'epic', cost: 680, currency: 'strike_coins', swatch: '#1c222b', metalness: 0.62, roughness: 0.26 },
  { id: 'metallic', name: 'Steel Grey Metallic', rarity: 'epic', cost: 740, currency: 'strike_coins', swatch: '#c5d2e0', metalness: 0.96, roughness: 0.14 },
  { id: 'silver_chrome', name: 'Polished Silver Finish', rarity: 'epic', cost: 820, currency: 'strike_coins', swatch: '#dde5ef', metalness: 0.98, roughness: 0.10 },
  { id: 'amethyst_royal', name: 'Royal Amethyst Purple', rarity: 'epic', cost: 880, currency: 'strike_coins', swatch: '#9333ea', metalness: 0.72, roughness: 0.24 },
  { id: 'neon_cyber', name: 'Neon Cyber Circuit', rarity: 'legendary', cost: 1150, currency: 'strike_coins', swatch: '#ec4899', metalness: 0.55, roughness: 0.20, animated: true },
  { id: 'plasma_animated', name: 'Cyber Plasma Pulse', rarity: 'legendary', cost: 45, currency: 'elite_diamonds', swatch: '#00d8ff', metalness: 0.72, roughness: 0.22, animated: true },
  { id: 'legendary_gold', name: '24K Engraved Gold', rarity: 'mythic', cost: 65, currency: 'elite_diamonds', swatch: '#f0c44d', metalness: 0.96, roughness: 0.14, animated: true },
];

// ============================================================================
// PHASE 8: FUNCTIONAL ARMOR, HELMETS, BACKPACKS & HOLSTERS (ACCURATE EFFECTS!)
// ============================================================================
export interface ArmorVestDef {
  id: ArmorVestId;
  name: string;
  glbId: 'vest_light' | 'vest_medium' | 'vest_heavy';
  damageReductionPct: number; // Reduces incoming body damage
  maxDurability: number;
  cost: number;
  unlockLevel: number;
  description: string;
}

export const ARMOR_VESTS: ArmorVestDef[] = [
  { id: 'light_vest', name: 'Light Tactical Vest (Lv.1)', glbId: 'vest_light', damageReductionPct: 20, maxDurability: 60, cost: 0, unlockLevel: 1, description: 'Reduces incoming body damage by 20% while durability lasts (60 AP).' },
  { id: 'medium_vest', name: 'Medium Bullet-Resistant Vest (Lv.2)', glbId: 'vest_medium', damageReductionPct: 35, maxDurability: 100, cost: 480, unlockLevel: 2, description: 'Ceramic trauma plates reduce body damage by 35% (100 AP durability).' },
  { id: 'heavy_vest', name: 'Heavy Ballistic Armor Vest (Lv.3)', glbId: 'vest_heavy', damageReductionPct: 50, maxDurability: 150, cost: 920, unlockLevel: 4, description: 'Full ballistic plate carrier reduces body damage by 50% (150 AP durability).' },
];

export interface HelmetTierDef {
  id: HelmetLevelId;
  name: string;
  glbId: 'helmet_lv1' | 'helmet_lv2' | 'helmet_lv3';
  headReductionPct: number; // Reduces precision/headshot damage specifically
  maxDurability: number;
  cost: number;
  unlockLevel: number;
  description: string;
}

export const HELMET_TIERS: HelmetTierDef[] = [
  { id: 'helmet_lv1', name: 'Standard Kevlar Helmet (Lv.1)', glbId: 'helmet_lv1', headReductionPct: 20, maxDurability: 45, cost: 0, unlockLevel: 1, description: 'Reduces incoming precision/headshot damage by 20% (45 durability).' },
  { id: 'helmet_lv2', name: 'Spec-Ops Ballistic Helmet (Lv.2)', glbId: 'helmet_lv2', headReductionPct: 35, maxDurability: 75, cost: 420, unlockLevel: 2, description: 'Rail-mounted composite helmet reducing headshot damage by 35% (75 durability).' },
  { id: 'helmet_lv3', name: 'Heavy Visor Assault Helmet (Lv.3)', glbId: 'helmet_lv3', headReductionPct: 50, maxDurability: 110, cost: 860, unlockLevel: 4, description: 'Ballistic visor helmet reducing headshot damage by 50% (110 durability).' },
];

export interface BackpackTierDef {
  id: BackpackTierId;
  name: string;
  extraGrenadeSlots: number;
  extraReserveMags: number;
  cost: number;
  description: string;
}

export const BACKPACK_TIERS: BackpackTierDef[] = [
  { id: 'pack_small', name: 'Compact Recon Pack (Lv.1)', extraGrenadeSlots: 0, extraReserveMags: 0, cost: 0, description: 'Standard carry capacity (base throwables & reserve ammo).' },
  { id: 'pack_tactical', name: 'Tactical Assault Pack (Lv.2)', extraGrenadeSlots: 2, extraReserveMags: 2, cost: 360, description: '+2 throwable charges & +2 reserve magazine capacity.' },
  { id: 'pack_heavy', name: 'Heavy Expedition Rucksack (Lv.3)', extraGrenadeSlots: 4, extraReserveMags: 4, cost: 720, description: '+4 throwable charges & +4 reserve magazine capacity.' },
];

export interface HolsterTypeDef {
  id: HolsterTypeId;
  name: string;
  swapDurationMs: number;
  cost: number;
  description: string;
}

export const HOLSTER_TYPES: HolsterTypeDef[] = [
  { id: 'standard_holster', name: 'Standard Drop-Leg Holster', swapDurationMs: 340, cost: 0, description: 'Standard secondary weapon draw speed (340ms). Cosmetic/utility only — zero armor protection.' },
  { id: 'quickdraw_holster', name: 'Quick-Draw Tactical Holster', swapDurationMs: 160, cost: 340, description: 'Cuts secondary pistol draw/swap time in half (160ms). Utility only — does NOT reduce bullet damage.' },
];
