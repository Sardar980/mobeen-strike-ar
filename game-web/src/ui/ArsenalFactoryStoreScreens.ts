// Mobeen Strike AR — Army (3D Weapon Inspector), Factory Workshop, Store, Battle Pass & Live 3D AR Battle HUD
// Created & Developed by Sardar Mobeen

import { soundEngine } from '../audio/SoundEngine';
import { voiceChat } from '../audio/VoiceChatManager';
import { backend } from '../backend/GameBackend';
import {
  ARMOR_SKINS,
  BACKPACK_SKINS,
  BATTLE_PASS_REWARDS,
  CHARACTERS,
  COMPANIONS,
  DRONE_SKINS,
  EMOTES,
  EQUIPMENT,
  getWeaponById,
  HAIRSTYLES,
  JACKET_SKINS,
  MASK_SKINS,
  OUTFIT_SKINS,
  RARITY_META,
  SKIN_TONES,
  STORE_BUNDLES,
  VEHICLE_SKINS,
  WEAPON_SKINS,
  WEAPONS,
} from '../data/catalog';
import {
  ARMOR_VESTS,
  BACKPACK_TIERS,
  GUNSMITH_ATTACHMENTS,
  GUNSMITH_SLOTS,
  HELMET_TIERS,
  HOLSTER_TYPES,
  PBR_WEAPON_SKINS,
  getAttachmentById,
  isAttachmentCompatible,
} from '../data/gunsmithCatalog';
import { ThreeAREngine, type HudSnapshot3D, type MatchSummaryPayload3D } from '../three/ThreeAREngine';
import { ThreeLobbyScene } from '../three/ThreeLobbyScene';
import { ThreeWeaponInspector } from '../three/ThreeWeaponInspector';
import type {
  AbilityId,
  ArmorVestId,
  BackpackTierId,
  CharacterId,
  CompanionId,
  CurrencyType,
  EmoteId,
  GrenadeId,
  GunsmithAttachmentId,
  GunsmithSlot,
  HelmetLevelId,
  HolsterTypeId,
  MatchLaunchConfig,
  TacticalId,
  WeaponCustomization,
  WeaponId,
} from '../types/game';
import {
  bindCommonNav,
  esc,
  rarityBadge,
  renderBottomNav,
  renderBrandFooter,
  renderCurrencyBadges,
  renderTopBar,
  showToast,
} from './helpers';
import type { AppActions } from './LobbyAndPlayScreens';

function formatPrice(cost: number, currency?: CurrencyType): string {
  return currency === 'elite_diamonds' ? `💎 ${cost} ED` : `🪙 ${cost} SC`;
}

// ============================================================================
// 1. ARMORY — 3D WEAPON, 24 REALISTIC OPERATORS & 12 EMOTES SHOWCASE (v8.0.0)
//    Slot 1 Primary (Pistols) | Slot 2 Secondary (Rifles/SMGs/Snipers/Shotguns/LMGs)
//    Slot 3 Field Kit (Grenades & Gear) | 24 Operators + 12 Emotes | Loadouts
// ============================================================================
export function renderArmyScreen(root: HTMLElement, actions: AppActions): () => void {
  let tab: 'primary' | 'secondary' | 'assault' | 'smgs' | 'pistols' | 'snipers' | 'shotguns' | 'melee' | 'tertiary' | 'skins' | 'accessories' | 'character' | 'loadouts' = 'primary';
  let weaponClassFilter: 'all' | 'assault' | 'smg' | 'shotgun' | 'sniper' | 'lmg' | 'dmr' | 'rpg' = 'all';
  let operatorGenderFilter: 'all' | 'male' | 'female' | 'civilian' | 'military' | 'special' = 'all';
  let previewWeaponId: WeaponId = backend.getActiveLoadout().secondary || 'm4a1';
  let previewEquipId: AbilityId = backend.getActiveLoadout().grenade || 'frag_grenade';
  let previewSkinOverride: string | null = null;
  let inspector: ThreeWeaponInspector | null = null;
  let operatorScene: ThreeLobbyScene | null = null;

  const matchesClassFilter = (w: (typeof WEAPONS)[number]): boolean => {
    if (weaponClassFilter === 'all') return true;
    const c = w.category.toLowerCase();
    if (weaponClassFilter === 'assault') return c.includes('assault') || c.includes('carbine') || c.includes('bullpup') || (c.includes('rifle') && !c.includes('sniper') && !c.includes('marksman'));
    if (weaponClassFilter === 'smg') return c.includes('smg') || c.includes('submachine') || c.includes('pdw');
    if (weaponClassFilter === 'shotgun') return c.includes('shotgun') || c.includes('scatter');
    if (weaponClassFilter === 'sniper') return c.includes('sniper') || c.includes('precision') || c.includes('dmr') || c.includes('marksman');
    if (weaponClassFilter === 'lmg') return c.includes('lmg') || c.includes('machine') || c.includes('cannon');
    if (weaponClassFilter === 'dmr') return c.includes('dmr') || c.includes('marksman');
    if (weaponClassFilter === 'rpg') return c.includes('rpg') || c.includes('launcher');
    return true;
  };

  const getWeaponsForTab = (t: typeof tab) => {
    if (t === 'pistols') return WEAPONS.filter((w) => w.slot === 'primary' && w.modelShape !== 'melee');
    if (t === 'melee') return WEAPONS.filter((w) => w.modelShape === 'melee');
    if (t === 'assault') return WEAPONS.filter((w) => {
      const c = w.category.toLowerCase();
      return c.includes('assault') || c.includes('carbine') || c.includes('bullpup');
    });
    if (t === 'smgs') return WEAPONS.filter((w) => {
      const c = w.category.toLowerCase();
      return c.includes('smg') || c.includes('submachine') || c.includes('pdw');
    });
    if (t === 'snipers') return WEAPONS.filter((w) => {
      const c = w.category.toLowerCase();
      return c.includes('sniper') || c.includes('precision') || c.includes('dmr') || c.includes('marksman');
    });
    if (t === 'shotguns') return WEAPONS.filter((w) => {
      const c = w.category.toLowerCase();
      return c.includes('shotgun') || c.includes('scatter');
    });
    if (t === 'primary') return WEAPONS.filter((w) => {
      if (w.slot !== 'secondary') return false;
      const c = w.category.toLowerCase();
      return !c.includes('sniper') && !c.includes('shotgun') && !c.includes('scatter') && !c.includes('rpg') && !c.includes('launcher');
    });
    if (t === 'secondary') return WEAPONS.filter((w) => w.slot === 'secondary' && matchesClassFilter(w));
    return [];
  };

  const disposeInspector = () => {
    inspector?.dispose();
    inspector = null;
    operatorScene?.dispose();
    operatorScene = null;
  };

  const draw = () => {
    disposeInspector();
    const prof = backend.getProfile()!;
    const state = backend.getState();
    const lo = backend.getActiveLoadout();
    const previewDef = getWeaponById(previewWeaponId);
    const previewStats = backend.getWeaponStats(previewWeaponId);
    const previewCustom = backend.getWeaponCustomization(previewWeaponId);
    const activeSkinId = previewSkinOverride || previewCustom.skinId || 'standard';
    const previewEquipDef = EQUIPMENT.find((e) => e.id === previewEquipId) || EQUIPMENT[0];
    const ownedCount = state.inventory.filter((i) => i.item_type === 'primary' || i.item_type === 'secondary').length;

    const isWeaponTab = tab === 'primary' || tab === 'secondary' || tab === 'assault' || tab === 'smgs' || tab === 'pistols' || tab === 'snipers' || tab === 'shotguns' || tab === 'melee';
    const show3DViewport = isWeaponTab || tab === 'skins' || tab === 'accessories' || tab === 'tertiary';
    const bgArt = tab === 'character' ? 'art/operator_hangar_bg.jpg' : 'art/armory_showcase_bg.jpg';

    root.innerHTML = `
      <div class="screen" style="background:linear-gradient(180deg,rgba(5,9,20,0.78),rgba(4,8,16,0.95)), url('${bgArt}') center/cover no-repeat;">
        ${renderTopBar('ARMORY • 3D Weapon Showroom & 54 Operators')}
        <div class="scroll-body">
          <div class="tabs" style="display:flex;flex-wrap:wrap;gap:6px;">
            <button class="tab ${tab === 'primary' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="primary">⚔️ Primary</button>
            <button class="tab ${tab === 'secondary' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="secondary">🎖️ Secondary</button>
            <button class="tab ${tab === 'assault' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="assault">🪖 Assault Rifles</button>
            <button class="tab ${tab === 'smgs' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="smgs">⚡ SMGs</button>
            <button class="tab ${tab === 'snipers' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="snipers">🎯 Sniper Rifles</button>
            <button class="tab ${tab === 'shotguns' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="shotguns">💥 Shotguns</button>
            <button class="tab ${tab === 'pistols' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="pistols">🔫 Pistols</button>
            <button class="tab ${tab === 'melee' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="melee">🗡️ Melee</button>
            <button class="tab ${tab === 'tertiary' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="tertiary">💣 Special Equipment</button>
            <button class="tab ${tab === 'skins' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="skins">🎨 Skins (18)</button>
            <button class="tab ${tab === 'accessories' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="accessories">🔧 Gunsmith</button>
            <button class="tab ${tab === 'character' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="character">🪖 Operators (54)</button>
            <button class="tab ${tab === 'loadouts' ? 'active' : ''}" style="flex:0 0 auto;white-space:nowrap;padding:7px 11px;" data-atab="loadouts">Loadouts</button>
          </div>

          ${
            tab === 'secondary'
              ? `<div class="row wrap" style="gap:6px;margin-bottom:8px;">
                  ${([
                    ['all', 'All Main Guns'],
                    ['assault', 'Assault Rifles'],
                    ['smg', 'SMGs'],
                    ['shotgun', 'Shotguns'],
                    ['sniper', 'Sniper Rifles'],
                    ['lmg', 'LMGs'],
                    ['dmr', 'DMRs'],
                    ['rpg', 'RPGs & Launchers'],
                  ] as const)
                    .map(
                      ([id, label]) =>
                        `<button class="btn btn-sm ${weaponClassFilter === id ? 'btn-primary' : 'btn-ghost'}" data-wclass="${id}">${label}</button>`
                    )
                    .join('')}
                </div>`
              : ''
          }

          ${
            show3DViewport
              ? `
              <div style="max-width:980px;margin:0 auto 14px;">
                <div>
                  <div class="card card-neon" style="padding:12px;background:rgba(6,11,24,0.9);">
                    <div class="row-between" style="margin-bottom:8px;flex-wrap:wrap;gap:6px;">
                      <div>
                        <b style="font-size:17px;color:${RARITY_META[tab === 'tertiary' ? previewEquipDef.rarity : previewDef.rarity].color};">${esc(tab === 'tertiary' ? previewEquipDef.name : previewDef.name)}</b>
                        <span style="margin-left:6px;">${rarityBadge(tab === 'tertiary' ? previewEquipDef.rarity : previewDef.rarity)}</span>
                        <span class="pill" style="margin-left:6px;font-size:10px;">${esc(tab === 'tertiary' ? previewEquipDef.kind.toUpperCase() : previewDef.category)}</span>
                      </div>
                      ${
                        tab === 'tertiary'
                          ? `<span class="pill pill-gold">${previewEquipDef.icon} ${previewEquipDef.kind.toUpperCase()}</span>`
                          : previewDef.category === 'Melee'
                          ? `<div class="row" style="gap:5px;">
                              <button id="btn-inspect-3d" class="btn btn-sm btn-ghost" style="min-height:30px;padding:2px 10px;">✨ Inspect</button>
                              <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;padding:2px 10px;">⚔️ Slash</button>
                            </div>`
                          : `<div class="row" style="gap:5px;">
                              <button id="btn-inspect-3d" class="btn btn-sm btn-ghost" style="min-height:30px;padding:2px 10px;">✨ Inspect</button>
                              <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;padding:2px 10px;">🔥 Fire</button>
                              <button id="btn-test-reload-3d" class="btn btn-sm btn-gold" style="min-height:30px;padding:2px 10px;">🔋 Reload</button>
                            </div>`
                      }
                    </div>
                    <div class="aaa-viewport-stage" style="height:clamp(260px,40vh,360px);">
                      <canvas id="army-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                      <button id="btn-weapon-prev" class="aaa-zoom-btn" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);width:38px;height:38px;font-size:18px;border-color:rgba(245,158,11,0.65);color:#facc15;" title="Previous Weapon">◀</button>
                      <button id="btn-weapon-next" class="aaa-zoom-btn" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);width:38px;height:38px;font-size:18px;border-color:rgba(245,158,11,0.65);color:#facc15;" title="Next Weapon">▶</button>
                      <div class="aaa-viewport-controls">
                        <button id="btn-army-zoom-in" class="aaa-zoom-btn" title="Zoom In">+</button>
                        <button id="btn-army-zoom-out" class="aaa-zoom-btn" title="Zoom Out">−</button>
                      </div>
                      <div style="position:absolute;bottom:8px;left:10px;font-size:11px;color:#cbd5e1;background:rgba(4,8,16,0.68);padding:2px 8px;border-radius:6px;">↔ Drag 360° • Zoom In/Out</div>
                      <div style="position:absolute;bottom:8px;right:10px;font-size:11px;color:#38bdf8;background:rgba(4,8,16,0.68);padding:2px 8px;border-radius:6px;">${tab === 'tertiary' ? `Field Kit: ${EQUIPMENT.length} Models` : `Arsenal: ${ownedCount}/${WEAPONS.length}`}</div>
                    </div>
                    ${
                      tab === 'tertiary'
                        ? `<div class="grid-3" style="margin-top:8px;">
                            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${previewEquipDef.cooldownSec}s</div><div class="stat-lbl">Cooldown</div></div>
                            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${previewEquipDef.durationSec}s</div><div class="stat-lbl">Duration</div></div>
                            <div class="stat-box"><div class="stat-val" style="font-size:14px;">x${previewEquipDef.maxChargesPerMatch}</div><div class="stat-lbl">Charges</div></div>
                          </div>`
                        : `<div class="grid-3" style="margin-top:8px;">
                            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${previewStats.damage}</div><div class="stat-lbl">Damage</div></div>
                            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${previewStats.accuracyStat}%</div><div class="stat-lbl">Accuracy</div></div>
                            <div class="stat-box"><div class="stat-val" style="font-size:14px;">${previewStats.ammoCapacity} • ${(previewStats.reloadMs / 1000).toFixed(1)}s</div><div class="stat-lbl">Mag / Reload</div></div>
                          </div>
                          <div style="margin-top:8px;">
                            <div style="font-size:10px;font-weight:800;color:#7dd3fc;margin-bottom:5px;letter-spacing:0.8px;">LIVE 18 COLORFUL 3D PBR WEAPON SKINS (TAP TO APPLY)</div>
                            <div class="skin-swatch-row">
                              ${PBR_WEAPON_SKINS.map((sk) => {
                                const isSel = activeSkinId === sk.id;
                                return `<button class="skin-swatch-btn ${isSel ? 'active' : ''}" data-army-skin="${sk.id}"><span class="skin-dot" style="background:${sk.swatch};"></span>${esc(sk.name.split(' ')[0])}</button>`;
                              }).join('')}
                            </div>
                          </div>
                          <div class="row" style="gap:6px;margin-top:8px;">
                            <button id="btn-try-range" class="btn btn-sm btn-emerald" style="flex:1;">🎯 Try in Range</button>
                            <button class="btn btn-sm btn-gold" data-nav="factory" style="flex:1;">🔧 Open Full Gunsmith</button>
                          </div>`
                    }
                  </div>
                </div>
                <div style="margin-top:10px;">
            `
              : ''
          }

          ${
            isWeaponTab
              ? getWeaponsForTab(tab)
                  .map((w) => {
                    const unlocked = backend.isItemUnlocked(w.slot, w.id);
                    const inv = backend.getInventoryItem(w.slot, w.id);
                    const lvl = inv?.upgrade_level || 1;
                    const equipped = (w.slot === 'primary' ? lo.primary : lo.secondary) === w.id;
                    const rMeta = RARITY_META[w.rarity];
                    const priceTag = formatPrice(w.unlockCost, w.currency);
                    return `
                      <div class="card" style="border-color:${previewWeaponId === w.id ? rMeta.color : 'rgba(148,163,184,0.16)'};">
                        <div class="row-between" data-preview-w="${w.id}" style="cursor:pointer;">
                          <div>
                            <div style="font-weight:900;font-size:15px;color:${rMeta.color};">${esc(w.name)}</div>
                            <div style="font-size:11px;color:#94a3b8;">${esc(w.category)} • ${unlocked ? `Upgrade LV ${lvl}/5 • Mastery ${inv?.mastery_xp || 0} XP` : `Unlock LV ${w.unlockLevel} • ${priceTag}`}</div>
                          </div>
                          ${rarityBadge(w.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:6px 0 8px;">${esc(w.description)}</div>
                        <div class="row wrap">
                          <button class="btn btn-sm btn-ghost" data-preview-w="${w.id}">👁️ 3D Inspect</button>
                          ${
                            unlocked
                              ? `
                            <button class="btn btn-sm ${equipped ? 'btn-primary' : 'btn-emerald'}" data-eq-w="${w.slot}:${w.id}">${equipped ? '✓ Equipped' : `Equip Slot ${w.slot === 'primary' ? '1' : '2'}`}</button>
                            <button class="btn btn-sm btn-gold" data-upg-w="${w.id}" ${lvl >= 5 ? 'disabled' : ''}>⬆ Upgrade (🪙 ${lvl * 220} SC)</button>
                            <button class="btn btn-sm btn-ghost" data-nav="factory">🔧 Gunsmith</button>
                          `
                              : `
                            <button class="btn btn-sm ${w.currency === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'}" data-buy-w="${w.id}">🔓 Unlock (${priceTag} • LV ${w.unlockLevel})</button>
                          `
                          }
                        </div>
                      </div>
                    `;
                  })
                  .join('')
              : tab === 'skins'
              ? `
                <div class="card card-neon">
                  <div class="card-title">🎨 18 Premium Colorful 3D PBR Skins — ${esc(previewDef.name)}</div>
                  <div class="grid-3" style="gap:8px;">
                    ${PBR_WEAPON_SKINS.map((sk) => {
                      const isEquipped = activeSkinId === sk.id;
                      const owned = sk.cost === 0 || backend.isItemUnlocked('weapon_skin', sk.id);
                      return `
                        <div class="card" style="margin:0;padding:8px;border-color:${isEquipped ? '#facc15' : 'rgba(148,163,184,0.2)'};">
                          <div class="row" style="gap:8px;margin-bottom:6px;">
                            <span style="width:28px;height:28px;border-radius:8px;background:${sk.swatch};border:2px solid rgba(255,255,255,0.35);flex-shrink:0;"></span>
                            <div>
                              <div style="font-weight:800;font-size:12px;">${esc(sk.name)}</div>
                              <div style="font-size:10px;color:#94a3b8;">${owned ? 'Unlocked' : formatPrice(sk.cost, sk.currency)}</div>
                            </div>
                          </div>
                          <button class="btn btn-sm ${isEquipped ? 'btn-primary' : owned ? 'btn-emerald' : 'btn-gold'} btn-block" data-army-skin="${sk.id}">
                            ${isEquipped ? '✓ Equipped' : owned ? 'Apply Skin' : `Preview / Unlock (${formatPrice(sk.cost, sk.currency)})`}
                          </button>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `
              : tab === 'accessories'
              ? `
                <div class="card card-neon">
                  <div class="card-title">🔧 Weapon Accessories &amp; Attachments — ${esc(previewDef.name)}</div>
                  ${GUNSMITH_SLOTS.map((sl) => {
                    const compat = GUNSMITH_ATTACHMENTS.filter((a) => a.slot === sl.id && isAttachmentCompatible(previewDef.slot, previewDef.category, a));
                    if (compat.length === 0) return '';
                    const curId = previewCustom[sl.id as keyof WeaponCustomization] as GunsmithAttachmentId | null | undefined;
                    return `
                      <div style="margin-bottom:10px;">
                        <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin-bottom:5px;">${sl.icon} ${esc(sl.label)}</div>
                        <div class="row wrap" style="gap:6px;">
                          <button class="btn btn-sm ${!curId ? 'btn-primary' : 'btn-ghost'}" data-army-att="${sl.id}:none">None</button>
                          ${compat
                            .map((att) => {
                              const owned = att.cost === 0 || backend.isItemUnlocked('attachment', att.id);
                              const eq = curId === att.id;
                              return `<button class="btn btn-sm ${eq ? 'btn-emerald' : 'btn-ghost'}" data-army-att="${sl.id}:${att.id}">${owned ? '' : '🔒 '}${esc(att.name)}${eq ? ' ✓' : owned ? '' : ` • ${formatPrice(att.cost, 'strike_coins')}`}</button>`;
                            })
                            .join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `
              : tab === 'tertiary'
              ? EQUIPMENT.map((eq) => {
                  const unlocked = backend.isItemUnlocked(eq.kind, eq.id);
                  const equipped = (eq.kind === 'tactical' ? lo.tactical : lo.grenade) === eq.id;
                  const priceTag = formatPrice(eq.unlockCost, eq.currency);
                  return `
                    <div class="card ${previewEquipId === eq.id ? 'card-neon' : ''}" style="border-color:${previewEquipId === eq.id ? eq.color : 'rgba(148,163,184,0.16)'};">
                      <div class="row-between" data-preview-eq="${eq.id}" style="cursor:pointer;">
                        <div style="font-weight:800;font-size:15px;color:${eq.color};">${eq.icon} ${esc(eq.name)} <span style="font-size:10px;color:#94a3b8;">(${eq.kind.toUpperCase()})</span></div>
                        ${rarityBadge(eq.rarity)}
                      </div>
                      <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${esc(eq.description)}</div>
                      <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Cooldown: ${eq.cooldownSec}s • Duration: ${eq.durationSec}s • Charges/Match: ${eq.maxChargesPerMatch}</div>
                      <div class="row wrap">
                        <button class="btn btn-sm btn-ghost" data-preview-eq="${eq.id}">👁️ 3D Model</button>
                        ${
                          unlocked
                            ? `<button class="btn btn-sm ${equipped ? 'btn-primary' : 'btn-emerald'}" style="flex:1;" data-eq-eq="${eq.kind}:${eq.id}">${equipped ? '✓ Equipped in Slot 3' : 'Equip Slot 3'}</button>`
                            : `<button class="btn btn-sm ${eq.currency === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'}" style="flex:1;" data-buy-eq="${eq.id}">🔓 Unlock (${priceTag})</button>`
                        }
                      </div>
                    </div>
                  `;
                }).join('')
              : tab === 'character'
              ? `
                <div style="max-width:980px;margin:0 auto;">
                  <div>
                    <div class="card card-neon" style="padding:12px;background:rgba(6,11,24,0.9);">
                      <div class="row-between" style="margin-bottom:6px;flex-wrap:wrap;gap:6px;">
                        <b style="color:#facc15;font-size:15px;">🪖 FULL-BODY 3D OPERATOR SHOWROOM (360° + ZOOM TO FACE)</b>
                        <span class="pill pill-emerald">54 Distinct 3D Operators</span>
                      </div>
                      <div class="aaa-viewport-stage" style="height:clamp(300px,46vh,420px);background:linear-gradient(180deg,rgba(5,9,20,0.22),rgba(5,9,20,0.75)), url('art/operator_hangar_bg.jpg') center/cover no-repeat;">
                        <canvas id="operator-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                        <div class="aaa-viewport-controls">
                          <button id="btn-op-zoom-in" class="aaa-zoom-btn" title="Zoom In to Face">+</button>
                          <button id="btn-op-zoom-out" class="aaa-zoom-btn" title="Zoom Out">−</button>
                        </div>
                        <div style="position:absolute;bottom:8px;left:10px;font-size:11px;color:#e2e8f0;background:rgba(4,8,16,0.68);padding:2px 8px;border-radius:6px;">↔ Drag 360° • Zoom In for Face &amp; Uniform Detail</div>
                      </div>
                      <div class="row wrap" style="gap:6px;margin-top:8px;">
                        <button class="btn btn-sm btn-primary" data-eq-char="vanguard_ops">🪖 Sgt. Alex (Military M)</button>
                        <button class="btn btn-sm btn-emerald" data-eq-char="valkyrie_prime">🪖 Capt. Sarah (Military F)</button>
                        <button class="btn btn-sm btn-ghost" data-eq-char="civ_tariq">👔 Tariq Vance (Civilian Suit)</button>
                        <button class="btn btn-sm btn-ghost" data-eq-char="civ_zoya">👗 Zoya Mirza (Civilian Blazer)</button>
                        <button class="btn btn-sm btn-gold" data-eq-char="gorilla_alpha">🦍 Titan Kong (Gorilla Suit)</button>
                      </div>
                    </div>
                  </div>
                  <div style="margin-top:10px;">
                <div class="card card-neon">
                  <div class="card-title">🪖 Full-Body 3D Operator, Appearance, Jackets &amp; Outfits</div>
                  <div class="row" style="margin-bottom:10px;">
                    <button class="btn btn-sm ${(prof.operator_gender || 'male') === 'male' ? 'btn-primary' : 'btn-ghost'}" style="flex:1;" data-op-gender="male">🪖 Male Operator</button>
                    <button class="btn btn-sm ${prof.operator_gender === 'female' ? 'btn-primary' : 'btn-ghost'}" style="flex:1;" data-op-gender="female">🪖 Female Operator</button>
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#fde68a;margin-bottom:6px;">SKIN TONE</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${SKIN_TONES.map((st) => {
                      const active = (prof.skin_tone || 'tan') === st.id;
                      return `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" data-skin-tone="${st.id}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${st.hex};border:1px solid #fff;margin-right:4px;vertical-align:middle;"></span>${esc(st.name)}${active ? ' ✓' : ''}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#c4b5fd;margin-bottom:6px;">HAIRSTYLE</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${HAIRSTYLES.map((hs) => {
                      const active = (prof.hairstyle || 'tactical_fade') === hs.id;
                      return `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" data-hairstyle="${hs.id}">${esc(hs.name)}${active ? ' ✓' : ''}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin-bottom:6px;">TACTICAL JACKETS (Separately Selectable)</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${JACKET_SKINS.map((jk) => {
                      const owned = jk.cost === 0 || backend.isItemUnlocked('jacket', jk.id);
                      const active = (prof.jacket_skin || 'field_parka') === jk.id;
                      return `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" style="border-color:${jk.color};" data-eq-jacket="${jk.id}">${owned ? '' : '🔒 '}${esc(jk.name)}${owned ? (active ? ' ✓' : '') : ` (${formatPrice(jk.cost, jk.currency)})`}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#6ee7b7;margin-bottom:6px;">COMBAT UNIFORMS &amp; OUTFITS</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${OUTFIT_SKINS.map((of) => {
                      const owned = of.cost === 0 || backend.isItemUnlocked('outfit', of.id);
                      const active = (prof.outfit_skin || 'urban_bdu') === of.id;
                      return `<button class="btn btn-sm ${active ? 'btn-emerald' : 'btn-ghost'}" style="border-color:${of.pantColor};" data-eq-outfit="${of.id}">${owned ? '' : '🔒 '}${esc(of.name)}${owned ? (active ? ' ✓' : '') : ` (${formatPrice(of.cost, of.currency)})`}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#f59e0b;margin-bottom:6px;">OPEN WORLD VEHICLE LIVERY SKINS</div>
                  <div class="row wrap" style="margin-bottom:10px;">
                    ${VEHICLE_SKINS.map((vs) => {
                      const owned = vs.cost === 0 || backend.isItemUnlocked('vehicle_skin', vs.id);
                      const active = (prof.vehicle_skin || 'olive_drab') === vs.id;
                      return `<button class="btn btn-sm ${active ? 'btn-gold' : 'btn-ghost'}" style="border-color:${vs.color};" data-eq-vskin="${vs.id}">${owned ? '' : '🔒 '}${esc(vs.name)}${owned ? (active ? ' ✓' : '') : ` (${formatPrice(vs.cost, vs.currency)})`}</button>`;
                    }).join('')}
                  </div>

                  <div class="grid-2">
                    <div class="field">
                      <label>Protective Mask / Visor</label>
                      <select class="select" id="arm-mask">
                        ${MASK_SKINS.map((mk) => `<option value="${mk.id}" ${(prof.mask_skin || 'ballistic_half') === mk.id ? 'selected' : ''}>${esc(mk.name)}${mk.cost > 0 && !backend.isItemUnlocked('mask', mk.id) ? ` (${formatPrice(mk.cost, mk.currency)})` : ''}</option>`).join('')}
                      </select>
                    </div>
                    <div class="field">
                      <label>Tactical Backpack Skin</label>
                      <select class="select" id="arm-pack">
                        ${BACKPACK_SKINS.map((bp) => `<option value="${bp.id}" ${(prof.backpack_skin || 'assault_pack') === bp.id ? 'selected' : ''}>${esc(bp.name)}${bp.cost > 0 && !backend.isItemUnlocked('backpack', bp.id) ? ` (${formatPrice(bp.cost, bp.currency)})` : ''}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Phase 8: Functional Combat Armor, Ballistic Helmets, Backpacks & Holsters (Accurate Effects!) -->
                <div class="card card-neon">
                  <div class="card-title">🦺 Functional Armor, Helmets, Backpacks &amp; Holsters</div>
                  <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">
                    Armor Vests reduce body damage with real durability. Helmets protect against headshots. Backpacks expand equipment capacity. Holsters speed weapon swapping ONLY (zero fake bullet protection).
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#34d399;margin-bottom:5px;">ARMOR VESTS (Body Damage Reduction + Durability)</div>
                  <div class="row wrap" style="margin-bottom:10px;gap:6px;">
                    ${ARMOR_VESTS.map((v) => {
                      const owned = v.cost === 0 || backend.isItemUnlocked('armor_vest', v.id);
                      const active = (prof.armor_vest || 'light_vest') === v.id;
                      return `<button class="btn btn-sm ${active ? 'btn-emerald' : 'btn-ghost'}" data-eq-vest="${v.id}">${owned ? '' : '🔒 '}${esc(v.name)} (${v.damageReductionPct}% / ${v.maxDurability} DUR)${active ? ' ✓' : owned ? '' : ` • 🪙 ${v.cost}`}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:5px;">BALLISTIC HELMETS (Headshot Protection + Durability)</div>
                  <div class="row wrap" style="margin-bottom:10px;gap:6px;">
                    ${HELMET_TIERS.map((h) => {
                      const owned = h.cost === 0 || backend.isItemUnlocked('helmet_tier', h.id);
                      const active = (prof.helmet_tier || 'helmet_lv1') === h.id;
                      return `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" data-eq-helmet="${h.id}">${owned ? '' : '🔒 '}${esc(h.name)} (-${h.headReductionPct}% HS / ${h.maxDurability} DUR)${active ? ' ✓' : owned ? '' : ` • 🪙 ${h.cost}`}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#facc15;margin-bottom:5px;">CARRY BACKPACKS (Extra Throwables &amp; Utility Capacity)</div>
                  <div class="row wrap" style="margin-bottom:10px;gap:6px;">
                    ${BACKPACK_TIERS.map((bp) => {
                      const owned = bp.cost === 0 || backend.isItemUnlocked('backpack_tier', bp.id);
                      const active = (prof.backpack_tier || 'pack_small') === bp.id;
                      return `<button class="btn btn-sm ${active ? 'btn-gold' : 'btn-ghost'}" data-eq-packtier="${bp.id}">${owned ? '' : '🔒 '}${esc(bp.name)} (+${bp.extraGrenadeSlots} Charges)${active ? ' ✓' : owned ? '' : ` • 🪙 ${bp.cost}`}</button>`;
                    }).join('')}
                  </div>

                  <div style="font-size:11px;font-weight:800;color:#c084fc;margin-bottom:5px;">SIDEARM HOLSTERS (Weapon Swap Speed Utility Only)</div>
                  <div class="row wrap" style="gap:6px;">
                    ${HOLSTER_TYPES.map((hl) => {
                      const owned = hl.cost === 0 || backend.isItemUnlocked('holster_type', hl.id);
                      const active = (prof.holster_type || 'standard_holster') === hl.id;
                      return `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" data-eq-holster="${hl.id}">${owned ? '' : '🔒 '}${esc(hl.name)} (${hl.swapDurationMs}ms Swap)${active ? ' ✓' : owned ? '' : ` • 🪙 ${hl.cost}`}</button>`;
                    }).join('')}
                  </div>
                </div>

                <div class="card card-neon">
                  <div class="card-title">🎭 12 Live Operator Emotes (Tap to Preview on 3D Operator)</div>
                  <div class="row wrap" style="gap:6px;">
                    ${EMOTES.map(
                      (em) =>
                        `<button class="btn btn-sm btn-ghost" data-op-emote="${em.id}" title="${esc(em.description)}">${em.icon} ${esc(em.name)}${em.supportsGroupSync ? ' 🤝' : ''}</button>`
                    ).join('')}
                  </div>
                </div>

                <div class="card">
                  <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap;gap:6px;">
                    <div class="card-title" style="margin:0;">🪖 54 Operators (25 Male &bull; 25 Female &bull; 10 Normal Clothing &bull; 40 Military &bull; 4 Gorilla)</div>
                    <div class="row wrap" style="gap:5px;">
                      <button class="btn btn-sm ${operatorGenderFilter === 'all' ? 'btn-gold' : 'btn-ghost'}" data-op-filter="all">All (54)</button>
                      <button class="btn btn-sm ${operatorGenderFilter === 'male' ? 'btn-primary' : 'btn-ghost'}" data-op-filter="male">Male (25)</button>
                      <button class="btn btn-sm ${operatorGenderFilter === 'female' ? 'btn-emerald' : 'btn-ghost'}" data-op-filter="female">Female (25)</button>
                      <button class="btn btn-sm ${operatorGenderFilter === 'civilian' ? 'btn-primary' : 'btn-ghost'}" data-op-filter="civilian">👕 Normal Clothing (10)</button>
                      <button class="btn btn-sm ${operatorGenderFilter === 'military' ? 'btn-emerald' : 'btn-ghost'}" data-op-filter="military">🎖️ Military / Tactical (40)</button>
                      <button class="btn btn-sm ${operatorGenderFilter === 'special' ? 'btn-gold' : 'btn-ghost'}" data-op-filter="special">🦍 Gorilla Operators (4)</button>
                    </div>
                  </div>
                  <div class="grid-2" style="gap:8px;">
                  ${CHARACTERS.filter((ch) => {
                    if (operatorGenderFilter === 'all') return true;
                    if (operatorGenderFilter === 'special') return ch.category === 'special';
                    if (operatorGenderFilter === 'civilian') return ch.outfitCategory === 'civilian';
                    if (operatorGenderFilter === 'military') return ch.category !== 'special' && ch.outfitCategory !== 'civilian';
                    return ch.category !== 'special' && ch.gender === operatorGenderFilter;
                  })
                    .map((ch) => {
                      const unlocked = ch.unlockCost === 0 || backend.isItemUnlocked('character', ch.id);
                      const active = prof.character_id === ch.id;
                      const reqLv = ch.unlockLevel || 1;
                      const traits = [
                        ch.category === 'special' ? '🦍 GORILLA TACTICAL SUIT' : ch.outfitCategory === 'civilian' ? '👕 NORMAL CLOTHING' : '🎖️ MILITARY',
                        ch.category === 'special' ? '' : ch.gender === 'female' ? 'FEMALE' : 'MALE',
                        ch.roleTag || '',
                        ch.hairStyle ? ch.hairStyle.replace(/_/g, ' ') : '',
                        ch.facialHair && ch.facialHair !== 'clean_shaven' ? ch.facialHair.replace(/_/g, ' ') : '',
                        ch.outfitStyle ? ch.outfitStyle.replace(/_/g, ' ') : '',
                      ]
                        .filter(Boolean)
                        .join(' • ');
                      return `
                        <div class="card" style="margin:0;background:rgba(8,12,20,0.9);border-color:${active ? ch.visorColor : 'rgba(148,163,184,0.18)'};">
                          <div class="row-between">
                            <div><b style="color:${ch.visorColor};">${esc(ch.name)}</b> <span style="font-size:11px;color:#94a3b8;">(${esc(ch.callsign)})</span></div>
                            ${rarityBadge(ch.rarity)}
                          </div>
                          ${traits ? `<div style="font-size:9px;color:#facc15;margin-top:3px;text-transform:uppercase;letter-spacing:0.6px;">${esc(traits)}</div>` : ''}
                          <div style="font-size:11px;color:#cbd5e1;margin:5px 0;">${esc(ch.description)}</div>
                          <div style="font-size:11px;color:#34d399;margin-bottom:8px;">Perk: ${esc(ch.bonusText)} &bull; ${unlocked ? 'Unlocked' : `LV ${reqLv} • ${formatPrice(ch.unlockCost, ch.currency)}`}</div>
                          <div class="row" style="gap:6px;">
                            <button class="btn btn-sm btn-ghost" data-prev-char="${ch.id}">👁️ 3D Preview</button>
                            ${
                              unlocked
                                ? `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-emerald'}" style="flex:1;" data-eq-char="${ch.id}">${active ? '✓ Equipped Operator' : 'Select Operator'}</button>`
                                : `<button class="btn btn-sm btn-gold" style="flex:1;" data-buy-char="${ch.id}">🔓 Unlock (${formatPrice(ch.unlockCost, ch.currency)})</button>`
                            }
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                  </div>
                </div>
                <div class="card">
                  <div class="card-title">🤖 Recon Drones &amp; Plate Carrier Upgrades</div>
                  <div class="grid-2" style="margin-bottom:10px;">
                    <div class="stat-box"><div class="stat-val">LV ${prof.armor_level}/10</div><div class="stat-lbl">Plate Carrier</div><button id="btn-arm-upg" class="btn btn-emerald btn-sm btn-block" style="margin-top:6px;">🪙 ${prof.armor_level * 200} SC</button></div>
                    <div class="stat-box"><div class="stat-val">LV ${prof.shield_level}/10</div><div class="stat-lbl">Energy Shield</div><button id="btn-shd-upg" class="btn btn-primary btn-sm btn-block" style="margin-top:6px;">🪙 ${prof.shield_level * 200} SC</button></div>
                  </div>
                  ${COMPANIONS.map((c) => {
                    const unlocked = c.unlockCost === 0 || backend.isItemUnlocked('companion', c.id);
                    const active = prof.active_companion === c.id;
                    return `
                      <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                        <div><b style="color:${c.color};">${esc(c.name)}</b><div style="font-size:11px;color:#94a3b8;">${esc(c.role)} • DMG ${c.damagePerShot} • Shield +${c.shieldRegenBonus}/s</div></div>
                        ${
                          unlocked
                            ? `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" data-eq-comp="${c.id}">${active ? '✓ Active' : 'Deploy'}</button>`
                            : `<button class="btn btn-sm btn-gold" data-buy-comp="${c.id}">${formatPrice(c.unlockCost, c.currency)}</button>`
                        }
                      </div>
                    `;
                  }).join('')}
                </div>
              `
              : `
                <div class="card card-neon">
                  <div class="card-title">🎒 Custom Combat Loadouts (3 Presets • Exact 3-Slot System)</div>
                  ${state.loadouts
                    .map(
                      (preset, idx) => `
                    <div class="card ${state.activeLoadoutIndex === idx ? 'card-neon' : ''}" style="background:rgba(6,11,24,0.85);">
                      <div class="row-between">
                        <b>#${idx + 1} ${esc(preset.name)}</b>
                        <button class="btn btn-sm ${state.activeLoadoutIndex === idx ? 'btn-primary' : 'btn-ghost'}" data-sel-lo="${idx}">${state.activeLoadoutIndex === idx ? '✓ Active' : 'Select'}</button>
                      </div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:6px;line-height:1.6;">
                        Slot 1 Primary (Pistol): <b>${esc(getWeaponById(preset.primary).name)}</b><br/>
                        Slot 2 Secondary (Main Gun): <b>${esc(getWeaponById(preset.secondary).name)}</b><br/>
                        Slot 3 Tertiary: <b>${esc(EQUIPMENT.find((e) => e.id === preset.grenade)?.name)}</b> &bull; <b>${esc(EQUIPMENT.find((e) => e.id === preset.tactical)?.name)}</b><br/>
                        Backup Special Weapon: <b>${esc(getWeaponById(preset.special || preset.secondary).name)}</b>
                      </div>
                    </div>
                  `
                    )
                    .join('')}
                  <div class="field" style="margin-top:8px;">
                    <label>Backup Special Weapon Slot (Active Loadout)</label>
                    <select class="select" id="sel-special-weapon">
                      ${WEAPONS.filter((w) => backend.isItemUnlocked(w.slot, w.id))
                        .map((w) => `<option value="${w.id}" ${(lo.special || lo.secondary) === w.id ? 'selected' : ''}>${esc(w.name)} (${w.slot === 'primary' ? 'PISTOL' : 'MAIN GUN'})</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>
              `
          }
          ${show3DViewport || tab === 'character' ? '</div></div>' : ''}
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('army')}
      </div>
    `;

    bindCommonNav(root, (s) => { disposeInspector(); actions.navigate(s); });

    if (show3DViewport) {
      const c = root.querySelector('#army-3d-canvas') as HTMLCanvasElement | null;
      if (c) {
        try {
          inspector = new ThreeWeaponInspector(c, previewWeaponId, {
            ...previewCustom,
            skinId: activeSkinId,
          });
          if (tab === 'tertiary') {
            inspector.setEquipment(previewEquipId);
          }
        } catch {
          // ignore WebGL error in headless
        }
      }
      root.querySelector('#btn-army-zoom-in')?.addEventListener('click', () => inspector?.setZoomDelta(-0.35));
      root.querySelector('#btn-army-zoom-out')?.addEventListener('click', () => inspector?.setZoomDelta(0.35));
      const stepWeaponPreview = (dir: -1 | 1) => {
        soundEngine.playUiClick();
        if (tab === 'tertiary') {
          const idx = EQUIPMENT.findIndex((e) => e.id === previewEquipId);
          const next = EQUIPMENT[(idx + dir + EQUIPMENT.length) % EQUIPMENT.length];
          if (next) previewEquipId = next.id;
        } else {
          const pool = isWeaponTab ? getWeaponsForTab(tab) : WEAPONS;
          if (pool.length > 0) {
            const idx = Math.max(0, pool.findIndex((w) => w.id === previewWeaponId));
            previewWeaponId = pool[(idx + dir + pool.length) % pool.length].id;
            previewSkinOverride = null;
          }
        }
        draw();
      };
      root.querySelector('#btn-weapon-prev')?.addEventListener('click', () => stepWeaponPreview(-1));
      root.querySelector('#btn-weapon-next')?.addEventListener('click', () => stepWeaponPreview(1));
      root.querySelector('#btn-inspect-3d')?.addEventListener('click', () => {
        soundEngine.playUiClick();
        inspector?.triggerInspectAnimation();
      });
      root.querySelector('#btn-test-fire-3d')?.addEventListener('click', () => {
        soundEngine.playWeaponFire(previewDef.soundType);
        inspector?.triggerTestFire();
      });
      root.querySelector('#btn-test-reload-3d')?.addEventListener('click', () => {
        soundEngine.playMagOut();
        setTimeout(() => soundEngine.playMagIn(), 360);
        setTimeout(() => soundEngine.playBoltRack(), 700);
        inspector?.triggerTestReload();
      });
      root.querySelector('#btn-try-range')?.addEventListener('click', () => {
        disposeInspector();
        actions.launchMatch({
          mode: 'training_ground',
          title: `TRY WEAPON: ${previewDef.name}`,
          mapId: 'urban_outpost',
          practiceBots: true,
          forceNonAr: true,
        });
      });
      root.querySelectorAll<HTMLElement>('[data-army-skin]').forEach((b) =>
        b.addEventListener('click', async () => {
          const sid = b.getAttribute('data-army-skin') || 'standard';
          previewSkinOverride = sid;
          const skDef = PBR_WEAPON_SKINS.find((s) => s.id === sid);
          if (backend.isItemUnlocked(previewDef.slot, previewWeaponId) && (!skDef || skDef.cost === 0 || backend.isItemUnlocked('weapon_skin', sid))) {
            await backend.saveWeaponCustomization(previewWeaponId, { skinId: sid });
            showToast(`Applied ${skDef?.name || sid} PBR skin!`);
          } else {
            showToast(`Previewing ${skDef?.name || sid} (Unlock in Gunsmith)`);
          }
          draw();
        })
      );
      root.querySelectorAll<HTMLElement>('[data-army-att]').forEach((b) =>
        b.addEventListener('click', async () => {
          const [slotStr, attVal] = (b.getAttribute('data-army-att') || '').split(':');
          const slot = slotStr as GunsmithSlot;
          if (!slot) return;
          if (attVal === 'none') {
            await backend.saveWeaponCustomization(previewWeaponId, { [slot]: null });
            showToast(`Removed ${slot} attachment`);
            draw();
            return;
          }
          const attId = attVal as GunsmithAttachmentId;
          const att = getAttachmentById(attId);
          if (!att) return;
          if (att.cost > 0 && !backend.isItemUnlocked('attachment', att.id)) {
            const res = await backend.purchaseItem({
              type: 'attachment',
              id: att.id,
              name: att.name,
              rarity: 'rare',
              cost: att.cost,
              currency: 'strike_coins',
            });
            if (!res.ok) return showToast(res.error || 'Insufficient balance');
          }
          await backend.saveWeaponCustomization(previewWeaponId, { [slot]: att.id });
          showToast(`Equipped ${att.name} on ${previewDef.name}`);
          draw();
        })
      );
    }

    if (tab === 'character') {
      const opCanvas = root.querySelector('#operator-3d-canvas') as HTMLCanvasElement | null;
      if (opCanvas) {
        const armorSkin = ARMOR_SKINS.find((s) => s.id === prof.armor_skin) || ARMOR_SKINS[0];
        const jacketDef = JACKET_SKINS.find((j) => j.id === (prof.jacket_skin || 'field_olive')) || JACKET_SKINS[0];
        const outfitDef = OUTFIT_SKINS.find((o) => o.id === (prof.outfit_skin || 'ranger_bdu')) || OUTFIT_SKINS[0];
        const settings = backend.getSettings();
        const opWeaponId = lo.secondary || lo.primary;
        const opSkinId = backend.getWeaponCustomization(opWeaponId).skinId || 'matte_black';
        try {
          operatorScene = new ThreeLobbyScene(opCanvas, {
            characterId: prof.character_id,
            armorColor: armorSkin.color,
            weaponId: opWeaponId,
            skinId: opSkinId,
            graphics: settings.graphics,
            outfit: {
              gender: prof.operator_gender || 'male',
              skinTone: prof.skin_tone || 'tan',
              hairstyle: prof.hairstyle || 'tactical_fade',
              jacketColor: jacketDef.color,
              pantColor: outfitDef.pantColor,
              bootColor: outfitDef.bootColor,
            },
          });
        } catch {
          // ignore WebGL error in headless
        }
      }
      root.querySelector('#btn-op-zoom-in')?.addEventListener('click', () => operatorScene?.setZoomDelta(-0.45));
      root.querySelector('#btn-op-zoom-out')?.addEventListener('click', () => operatorScene?.setZoomDelta(0.45));
      root.querySelectorAll<HTMLElement>('[data-op-filter]').forEach((b) =>
        b.addEventListener('click', () => {
          operatorGenderFilter = (b.getAttribute('data-op-filter') || 'all') as 'all' | 'male' | 'female' | 'civilian' | 'military' | 'special';
          draw();
        })
      );
      root.querySelectorAll<HTMLElement>('[data-op-emote]').forEach((b) =>
        b.addEventListener('click', () => {
          const emId = b.getAttribute('data-op-emote') as EmoteId;
          const em = EMOTES.find((x) => x.id === emId);
          operatorScene?.playEmote(emId);
          soundEngine.playUiClick();
          if (em) showToast(`${em.icon} Previewing Emote: ${em.name}`);
        })
      );
    }

    root.querySelectorAll<HTMLElement>('[data-atab]').forEach((b) =>
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-atab') as typeof tab;
        previewSkinOverride = null;
        if (tab === 'pistols') previewWeaponId = lo.primary && getWeaponById(lo.primary).modelShape !== 'melee' ? lo.primary : 'glock_17';
        else if (tab === 'primary' || tab === 'secondary') previewWeaponId = lo.secondary || 'm4a1';
        else if (tab === 'snipers' || tab === 'shotguns' || tab === 'melee') {
          const list = getWeaponsForTab(tab);
          if (list.length > 0) previewWeaponId = list[0].id;
        }
        if (tab === 'tertiary') previewEquipId = lo.grenade;
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-wclass]').forEach((b) =>
      b.addEventListener('click', () => {
        weaponClassFilter = (b.getAttribute('data-wclass') || 'all') as typeof weaponClassFilter;
        const first = WEAPONS.find((w) => w.slot === 'secondary' && matchesClassFilter(w));
        if (first) previewWeaponId = first.id;
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-preview-w]').forEach((b) =>
      b.addEventListener('click', () => {
        previewWeaponId = b.getAttribute('data-preview-w') as WeaponId;
        previewSkinOverride = null;
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-preview-eq]').forEach((b) =>
      b.addEventListener('click', () => {
        previewEquipId = b.getAttribute('data-preview-eq') as AbilityId;
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-w]').forEach((b) =>
      b.addEventListener('click', () => {
        const [slot, id] = (b.getAttribute('data-eq-w') || '').split(':');
        backend.updateActiveLoadout(slot === 'primary' ? { primary: id as WeaponId } : { secondary: id as WeaponId });
        showToast('Weapon equipped to active loadout!');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-upg-w]').forEach((b) =>
      b.addEventListener('click', async () => {
        const res = await backend.upgradeWeapon(b.getAttribute('data-upg-w') as WeaponId);
        showToast(res.ok ? 'Weapon upgraded!' : res.error || 'Upgrade failed');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-buy-w]').forEach((b) =>
      b.addEventListener('click', async () => {
        const w = WEAPONS.find((x) => x.id === b.getAttribute('data-buy-w'));
        if (!w) return;
        const res = await backend.purchaseItem({ type: w.slot, id: w.id, name: w.name, rarity: w.rarity, cost: w.unlockCost, currency: w.currency, requiredLevel: w.unlockLevel });
        showToast(res.ok ? `${w.name} unlocked!` : res.error || 'Locked');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-eq]').forEach((b) =>
      b.addEventListener('click', () => {
        const [kind, id] = (b.getAttribute('data-eq-eq') || '').split(':');
        backend.updateActiveLoadout(kind === 'tactical' ? { tactical: id as TacticalId } : { grenade: id as GrenadeId });
        showToast('Tertiary equipment equipped!');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-buy-eq]').forEach((b) =>
      b.addEventListener('click', async () => {
        const eq = EQUIPMENT.find((x) => x.id === b.getAttribute('data-buy-eq'));
        if (!eq) return;
        const res = await backend.purchaseItem({ type: eq.kind, id: eq.id, name: eq.name, rarity: eq.rarity, cost: eq.unlockCost, currency: eq.currency });
        showToast(res.ok ? `${eq.name} unlocked!` : res.error || 'Insufficient balance');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-op-gender]').forEach((b) =>
      b.addEventListener('click', async () => {
        const g = b.getAttribute('data-op-gender') as 'male' | 'female';
        await backend.updateProfile({ operator_gender: g });
        showToast(`Switched to ${g === 'female' ? 'Female' : 'Male'} Tactical Operator!`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-skin-tone]').forEach((b) =>
      b.addEventListener('click', async () => {
        const st = b.getAttribute('data-skin-tone') || 'tan';
        await backend.updateProfile({ skin_tone: st });
        showToast('Operator skin tone updated!');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-hairstyle]').forEach((b) =>
      b.addEventListener('click', async () => {
        const hs = b.getAttribute('data-hairstyle') || 'tactical_fade';
        await backend.updateProfile({ hairstyle: hs });
        showToast('Operator hairstyle updated!');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-vskin]').forEach((b) =>
      b.addEventListener('click', async () => {
        const vs = VEHICLE_SKINS.find((x) => x.id === b.getAttribute('data-eq-vskin'));
        if (!vs) return;
        if (vs.cost > 0 && !backend.isItemUnlocked('vehicle_skin', vs.id)) {
          const r = await backend.purchaseItem({ type: 'vehicle_skin', id: vs.id, name: vs.name, rarity: vs.rarity, cost: vs.cost, currency: vs.currency });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        await backend.updateProfile({ vehicle_skin: vs.id });
        showToast(`Vehicle skin equipped: ${vs.name}`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-jacket]').forEach((b) =>
      b.addEventListener('click', async () => {
        const jk = JACKET_SKINS.find((x) => x.id === b.getAttribute('data-eq-jacket'));
        if (!jk) return;
        if (jk.cost > 0 && !backend.isItemUnlocked('jacket', jk.id)) {
          const r = await backend.purchaseItem({ type: 'jacket', id: jk.id, name: jk.name, rarity: jk.rarity, cost: jk.cost, currency: jk.currency });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        await backend.updateProfile({ jacket_skin: jk.id });
        showToast(`Jacket equipped: ${jk.name}`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-outfit]').forEach((b) =>
      b.addEventListener('click', async () => {
        const of = OUTFIT_SKINS.find((x) => x.id === b.getAttribute('data-eq-outfit'));
        if (!of) return;
        if (of.cost > 0 && !backend.isItemUnlocked('outfit', of.id)) {
          const r = await backend.purchaseItem({ type: 'outfit', id: of.id, name: of.name, rarity: of.rarity, cost: of.cost, currency: of.currency });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        await backend.updateProfile({ outfit_skin: of.id });
        showToast(`Combat outfit equipped: ${of.name}`);
        draw();
      })
    );
    root.querySelector('#arm-mask')?.addEventListener('change', async (e) => {
      const id = (e.target as HTMLSelectElement).value;
      const mk = MASK_SKINS.find((x) => x.id === id);
      if (mk && mk.cost > 0 && !backend.isItemUnlocked('mask', mk.id)) {
        const r = await backend.purchaseItem({ type: 'mask', id: mk.id, name: mk.name, rarity: mk.rarity, cost: mk.cost, currency: mk.currency });
        if (!r.ok) { showToast(r.error || 'Insufficient balance'); draw(); return; }
      }
      await backend.updateProfile({ mask_skin: id });
      showToast('Protective mask equipped!');
      draw();
    });
    root.querySelector('#arm-pack')?.addEventListener('change', async (e) => {
      const id = (e.target as HTMLSelectElement).value;
      const bp = BACKPACK_SKINS.find((x) => x.id === id);
      if (bp && bp.cost > 0 && !backend.isItemUnlocked('backpack', bp.id)) {
        const r = await backend.purchaseItem({ type: 'backpack', id: bp.id, name: bp.name, rarity: bp.rarity, cost: bp.cost, currency: bp.currency });
        if (!r.ok) { showToast(r.error || 'Insufficient balance'); draw(); return; }
      }
      await backend.updateProfile({ backpack_skin: id });
      showToast('Tactical backpack equipped!');
      draw();
    });
    root.querySelectorAll<HTMLElement>('[data-eq-vest]').forEach((b) =>
      b.addEventListener('click', async () => {
        const v = ARMOR_VESTS.find((x) => x.id === b.getAttribute('data-eq-vest'));
        if (!v) return;
        if (v.cost > 0 && !backend.isItemUnlocked('armor_vest', v.id)) {
          const r = await backend.purchaseItem({ type: 'armor_vest', id: v.id, name: v.name, rarity: 'rare', cost: v.cost, currency: 'strike_coins' });
          if (!r.ok) return showToast(r.error || 'Insufficient Strike Coins');
        }
        await backend.updateProfile({ armor_vest: v.id as ArmorVestId });
        showToast(`Equipped ${v.name} (${v.damageReductionPct}% body protection)`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-helmet]').forEach((b) =>
      b.addEventListener('click', async () => {
        const h = HELMET_TIERS.find((x) => x.id === b.getAttribute('data-eq-helmet'));
        if (!h) return;
        if (h.cost > 0 && !backend.isItemUnlocked('helmet_tier', h.id)) {
          const r = await backend.purchaseItem({ type: 'helmet_tier', id: h.id, name: h.name, rarity: 'rare', cost: h.cost, currency: 'strike_coins' });
          if (!r.ok) return showToast(r.error || 'Insufficient Strike Coins');
        }
        await backend.updateProfile({ helmet_tier: h.id as HelmetLevelId });
        showToast(`Equipped ${h.name} (-${h.headReductionPct}% headshot damage)`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-packtier]').forEach((b) =>
      b.addEventListener('click', async () => {
        const bp = BACKPACK_TIERS.find((x) => x.id === b.getAttribute('data-eq-packtier'));
        if (!bp) return;
        if (bp.cost > 0 && !backend.isItemUnlocked('backpack_tier', bp.id)) {
          const r = await backend.purchaseItem({ type: 'backpack_tier', id: bp.id, name: bp.name, rarity: 'uncommon', cost: bp.cost, currency: 'strike_coins' });
          if (!r.ok) return showToast(r.error || 'Insufficient Strike Coins');
        }
        await backend.updateProfile({ backpack_tier: bp.id as BackpackTierId });
        showToast(`Equipped ${bp.name} (+${bp.extraGrenadeSlots} extra throwables/charges)`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-holster]').forEach((b) =>
      b.addEventListener('click', async () => {
        const hl = HOLSTER_TYPES.find((x) => x.id === b.getAttribute('data-eq-holster'));
        if (!hl) return;
        if (hl.cost > 0 && !backend.isItemUnlocked('holster_type', hl.id)) {
          const r = await backend.purchaseItem({ type: 'holster_type', id: hl.id, name: hl.name, rarity: 'rare', cost: hl.cost, currency: 'strike_coins' });
          if (!r.ok) return showToast(r.error || 'Insufficient Strike Coins');
        }
        await backend.updateProfile({ holster_type: hl.id as HolsterTypeId });
        showToast(`Equipped ${hl.name} (${hl.swapDurationMs}ms quick swap — utility only)`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-prev-char]').forEach((b) =>
      b.addEventListener('click', () => {
        const cid = b.getAttribute('data-prev-char') as CharacterId;
        const ch = CHARACTERS.find((x) => x.id === cid);
        operatorScene?.setCharacter(cid, lo.secondary || lo.primary, undefined, ch?.gender);
        showToast(`3D Previewing ${ch?.name || cid}`);
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-char]').forEach((b) =>
      b.addEventListener('click', async () => {
        const cid = b.getAttribute('data-eq-char') as CharacterId;
        const ch = CHARACTERS.find((x) => x.id === cid);
        backend.updateActiveLoadout({ character: cid });
        await backend.updateProfile({ character_id: cid, operator_gender: ch?.gender || 'male' });
        showToast(`3D Operator equipped: ${ch?.name || cid}`);
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-buy-char]').forEach((b) =>
      b.addEventListener('click', async () => {
        const ch = CHARACTERS.find((x) => x.id === b.getAttribute('data-buy-char'));
        if (!ch) return;
        const res = await backend.purchaseItem({
          type: 'character',
          id: ch.id,
          name: ch.name,
          rarity: ch.rarity,
          cost: ch.unlockCost,
          currency: ch.currency,
          requiredLevel: ch.unlockLevel,
        });
        showToast(res.ok ? `${ch.name} unlocked!` : res.error || 'Locked');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-eq-comp]').forEach((b) =>
      b.addEventListener('click', async () => {
        await backend.updateProfile({ active_companion: b.getAttribute('data-eq-comp') as CompanionId });
        showToast('Recon drone deployed!');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-buy-comp]').forEach((b) =>
      b.addEventListener('click', async () => {
        const c = COMPANIONS.find((x) => x.id === b.getAttribute('data-buy-comp'));
        if (!c) return;
        const res = await backend.purchaseItem({ type: 'companion', id: c.id, name: c.name, rarity: c.rarity, cost: c.unlockCost, currency: c.currency });
        showToast(res.ok ? `${c.name} unlocked!` : res.error || 'Insufficient balance');
        draw();
      })
    );
    root.querySelector('#btn-arm-upg')?.addEventListener('click', async () => { const r = await backend.upgradeSuit('armor'); showToast(r.ok ? 'Plate carrier upgraded!' : r.error || ''); draw(); });
    root.querySelector('#btn-shd-upg')?.addEventListener('click', async () => { const r = await backend.upgradeSuit('shield'); showToast(r.ok ? 'Shield upgraded!' : r.error || ''); draw(); });
    root.querySelectorAll<HTMLElement>('[data-sel-lo]').forEach((b) =>
      b.addEventListener('click', () => { backend.selectLoadout(Number(b.getAttribute('data-sel-lo'))); showToast('Active loadout switched!'); draw(); })
    );
    root.querySelector('#sel-special-weapon')?.addEventListener('change', (e) => {
      backend.updateActiveLoadout({ special: (e.target as HTMLSelectElement).value as WeaponId });
      showToast('Backup special weapon slot updated!');
      draw();
    });
  };

  draw();
  return disposeInspector;
}

// ============================================================================
// 2. GUNSMITH & FACTORY — 6-SLOT 3D ATTACHMENTS & 10-SET PBR WEAPON SKINS (v6.0)
// ============================================================================
export function renderFactoryScreen(root: HTMLElement, actions: AppActions): () => void {
  const unlockedWeapons = WEAPONS.filter((w) => backend.isItemUnlocked(w.slot, w.id));
  let selectedWeapon: WeaponId = backend.getActiveLoadout().secondary || unlockedWeapons[0]?.id || 'm4a1';
  let activeSlot: GunsmithSlot = 'optic';
  let previewAttachmentId: GunsmithAttachmentId | null = null;
  let previewSkinId: string | null = null;
  let inspector: ThreeWeaponInspector | null = null;

  const dispose = () => {
    inspector?.dispose();
    inspector = null;
  };

  const draw = () => {
    dispose();
    const prof = backend.getProfile()!;
    const cust = backend.getWeaponCustomization(selectedWeapon);
    const wDef = getWeaponById(selectedWeapon);
    const baseStats = backend.getWeaponStats(selectedWeapon);

    // Build live preview customization (allows Preview Before Purchase on the real 3D weapon!)
    const effectiveCust: WeaponCustomization = {
      ...cust,
      skinId: previewSkinId || cust.skinId || 'standard',
      ...(previewAttachmentId ? { [activeSlot]: previewAttachmentId } : {}),
    };

    const equippedSlotId = cust[activeSlot] || null;
    const previewAtt = previewAttachmentId ? getAttachmentById(previewAttachmentId) : undefined;
    const equippedAtt = equippedSlotId ? getAttachmentById(equippedSlotId) : undefined;
    const deltaDmg = (previewAtt?.damageDelta || 0) - (previewAttachmentId ? equippedAtt?.damageDelta || 0 : 0);
    const deltaAcc = (previewAtt?.accuracyDelta || 0) - (previewAttachmentId ? equippedAtt?.accuracyDelta || 0 : 0);
    const deltaMag = (previewAtt?.ammoDelta || 0) - (previewAttachmentId ? equippedAtt?.ammoDelta || 0 : 0);
    const deltaRel = (previewAtt?.reloadDeltaMs || 0) - (previewAttachmentId ? equippedAtt?.reloadDeltaMs || 0 : 0);

    const fmtDelta = (val: number, suffix = '', invertGood = false) => {
      if (!val) return '';
      const good = invertGood ? val < 0 : val > 0;
      return `<span class="${good ? 'stat-delta-pos' : 'stat-delta-neg'}"> (${val > 0 ? '+' : ''}${val}${suffix})</span>`;
    };

    const slotAttachments = GUNSMITH_ATTACHMENTS.filter((a) => a.slot === activeSlot);

    root.innerHTML = `
      <div class="screen" style="background:linear-gradient(180deg,rgba(5,9,20,0.78),rgba(4,8,16,0.96)), url('art/gunsmith_bench_bg.jpg') center/cover no-repeat;">
        ${renderTopBar('GUNSMITH • 8-Slot 3D Weapon Bench')}
        <div class="scroll-body">
          <div class="aaa-showcase-split">
            <!-- Left / Top Sticky 3D Gunsmith Bench Viewport -->
            <div class="aaa-showcase-sticky">
              <div class="card card-neon" style="padding:10px;background:rgba(6,11,24,0.9);">
                <div class="row-between" style="margin-bottom:6px;gap:6px;">
                  <select class="select" id="fac-weapon" style="flex:1;min-height:34px;">
                    ${unlockedWeapons.map((w) => `<option value="${w.id}" ${w.id === selectedWeapon ? 'selected' : ''}>${esc(w.name)} (${w.slot === 'primary' ? 'PISTOL' : 'MAIN GUN'})</option>`).join('')}
                  </select>
                  <button id="fac-inspect" class="btn btn-sm btn-ghost" style="min-height:32px;">✨</button>
                  <button id="fac-fire" class="btn btn-sm btn-danger" style="min-height:32px;">🔥</button>
                  <button id="fac-reload" class="btn btn-sm btn-gold" style="min-height:32px;">🔋</button>
                </div>

                <div class="aaa-viewport-stage">
                  <canvas id="factory-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                  <div class="aaa-viewport-controls">
                    <button id="fac-zoom-in" class="aaa-zoom-btn" title="Zoom In">+</button>
                    <button id="fac-zoom-out" class="aaa-zoom-btn" title="Zoom Out">−</button>
                  </div>
                  <div style="position:absolute;bottom:6px;left:8px;font-size:10px;color:#cbd5e1;">
                    ↔ Drag 360° &bull; ${previewAttachmentId ? `Previewing: ${esc(previewAtt?.name || '')}` : `Optic: ${esc(baseStats.opticName || 'Iron Sights')}`}
                  </div>
                </div>

                <!-- Live Weapon Statistics with Preview Deltas -->
                <div class="grid-2" style="margin-top:8px;gap:6px;">
                  <div class="stat-box" style="padding:6px;">
                    <div class="stat-val" style="font-size:14px;">${baseStats.damage + deltaDmg}${fmtDelta(deltaDmg)}</div>
                    <div class="stat-lbl">Damage</div>
                  </div>
                  <div class="stat-box" style="padding:6px;">
                    <div class="stat-val" style="font-size:14px;">${Math.min(99, baseStats.accuracyStat + deltaAcc)}%${fmtDelta(deltaAcc, '%')}</div>
                    <div class="stat-lbl">Accuracy</div>
                  </div>
                  <div class="stat-box" style="padding:6px;">
                    <div class="stat-val" style="font-size:14px;">${baseStats.ammoCapacity + deltaMag}${fmtDelta(deltaMag)}</div>
                    <div class="stat-lbl">Magazine</div>
                  </div>
                  <div class="stat-box" style="padding:6px;">
                    <div class="stat-val" style="font-size:14px;">${((baseStats.reloadMs + deltaRel) / 1000).toFixed(2)}s${fmtDelta(deltaRel, 'ms', true)}</div>
                    <div class="stat-lbl">Reload Speed</div>
                  </div>
                </div>

                <!-- Current 8-Slot Build Indicator -->
                <div style="margin-top:8px;padding:8px;border-radius:10px;background:rgba(15,23,42,0.72);border:1px solid rgba(250,204,21,0.22);font-size:11px;">
                  <div style="font-weight:800;color:#facc15;margin-bottom:4px;">CURRENT 8-SLOT BUILD</div>
                  <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:3px 8px;color:#cbd5e1;">
                    ${GUNSMITH_SLOTS.map((sl) => {
                      const eqId = cust[sl.id];
                      const eqDef = getAttachmentById(eqId);
                      return `<div>${sl.icon} <b>${sl.label}:</b> <span style="color:${eqDef ? '#34d399' : '#64748b'};">${eqDef ? esc(eqDef.name.split(' ')[0] + ' ' + (eqDef.name.split(' ')[1] || '')) : 'Stock'}</span></div>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            </div>

            <!-- Right / Bottom 8-Slot Attachments, 14 HD PBR Skins & Operator Cosmetics -->
            <div>
              <div class="card card-neon">
                <div class="card-title">🔧 8-Slot Modular 3D Gunsmith (23 Attachments • Compatibility Checked)</div>
                <div class="gunsmith-slot-bar">
                  ${GUNSMITH_SLOTS.map((sl) => {
                    const hasEq = Boolean(cust[sl.id]);
                    return `<button class="gunsmith-slot-pill ${activeSlot === sl.id ? 'active' : ''}" data-gslot="${sl.id}">
                      <div>${sl.icon}</div>
                      <div>${sl.label}${hasEq ? ' ✓' : ''}</div>
                    </button>`;
                  }).join('')}
                </div>

                ${slotAttachments
                  .map((att) => {
                    const compatible = isAttachmentCompatible(wDef.slot, wDef.category, att);
                    const owned = att.cost === 0 || backend.isItemUnlocked('attachment', att.id);
                    const equipped = cust[activeSlot] === att.id;
                    const isPreview = previewAttachmentId === att.id;
                    const statTags = [
                      att.zoomFov ? `ADS ${att.zoomFov}° FOV` : '',
                      att.damageDelta ? `${att.damageDelta > 0 ? '+' : ''}${att.damageDelta} DMG` : '',
                      att.accuracyDelta ? `${att.accuracyDelta > 0 ? '+' : ''}${att.accuracyDelta}% ACC` : '',
                      att.ammoDelta ? `+${att.ammoDelta} MAG` : '',
                      att.reloadDeltaMs ? `${att.reloadDeltaMs > 0 ? '+' : ''}${att.reloadDeltaMs}ms REL` : '',
                    ]
                      .filter(Boolean)
                      .join(' • ');
                    return `
                      <div class="card" style="padding:10px;opacity:${compatible ? 1 : 0.55};background:rgba(6,11,24,0.84);border-color:${equipped ? '#10b981' : isPreview ? '#facc15' : 'rgba(148,163,184,0.18)'};">
                        <div class="row-between">
                          <b style="font-size:13px;color:${equipped ? '#34d399' : '#e2e8f0'};">${esc(att.name)}</b>
                          <span class="pill ${!compatible ? 'pill-magenta' : owned ? 'pill-emerald' : 'pill-gold'}">${!compatible ? 'RIFLES ONLY' : owned ? (equipped ? 'EQUIPPED' : 'OWNED') : `🪙 ${att.cost} SC`}</span>
                        </div>
                        <div style="font-size:11px;color:#94a3b8;margin:3px 0;">${esc(att.description)}</div>
                        <div style="font-size:11px;color:#38bdf8;font-weight:700;margin-bottom:7px;">${esc(statTags || 'Visual Tactical Upgrade')}</div>
                        <div class="row wrap" style="gap:6px;">
                          <button class="btn btn-sm btn-ghost" data-gatt-prev="${att.id}" ${compatible ? '' : 'disabled'}>👁️ 3D Preview</button>
                          ${
                            !compatible
                              ? `<span style="font-size:10px;color:#fda4af;align-self:center;">Incompatible with ${esc(wDef.slot === 'primary' ? 'Pistols' : 'this class')}</span>`
                              : equipped
                              ? `<button class="btn btn-sm btn-danger" data-gatt-rem="${activeSlot}">✕ Remove</button>`
                              : owned
                              ? `<button class="btn btn-sm btn-emerald" data-gatt-eq="${att.id}">✓ Equip on ${esc(wDef.name.split(' ')[0])}</button>`
                              : `<button class="btn btn-sm btn-gold" data-gatt-buy="${att.id}">🔓 Unlock &amp; Equip (🪙 ${att.cost} SC)</button>`
                          }
                        </div>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <div class="card">
                <div class="card-title">🎨 14 Full-HD 1024×1024 PBR Weapon Skins (Applied Directly to 3D Mesh)</div>
                <div class="skin-swatch-row" style="margin-bottom:10px;">
                  ${PBR_WEAPON_SKINS.map((sk) => {
                    const owned = sk.cost === 0 || backend.isItemUnlocked('weapon_skin', sk.id);
                    const active = (cust.skinId || 'matte_black') === sk.id;
                    return `<button class="skin-swatch-btn ${active || previewSkinId === sk.id ? 'active' : ''}" data-pbr-skin="${sk.id}">
                      <span class="skin-dot" style="background:${sk.swatch};"></span>
                      <span>${owned ? '' : '🔒 '}${esc(sk.name)}${active ? ' ✓' : owned ? '' : ` (${formatPrice(sk.cost, sk.currency)})`}</span>
                    </button>`;
                  }).join('')}
                </div>
                <div class="grid-2">
                  <div class="field"><label>Custom Chassis Tint</label><input type="color" id="fac-body-col" value="${cust.primaryColor}" style="width:100%;height:34px;border-radius:8px;border:none;" /></div>
                  <div class="field"><label>Optic / Accent Glow</label><input type="color" id="fac-en-col" value="${cust.energyColor}" style="width:100%;height:34px;border-radius:8px;border:none;" /></div>
                </div>
              </div>

              <div class="card">
                <div class="card-title">🤖 Drone &amp; Operator Gear Cosmetics</div>
                <div class="row wrap" style="margin-bottom:8px;">
                  ${DRONE_SKINS.map((ds) => {
                    const owned = ds.cost === 0 || backend.isItemUnlocked('drone_skin', ds.id);
                    return `<button class="btn btn-sm ${prof.drone_skin === ds.id ? 'btn-primary' : 'btn-ghost'}" style="border-color:${ds.color};" data-dskin="${ds.id}">${owned ? '' : '🔒 '}Drone: ${esc(ds.name)}</button>`;
                  }).join('')}
                </div>
                <div class="row wrap" style="margin-bottom:10px;">
                  ${ARMOR_SKINS.map((as) => {
                    const owned = as.cost === 0 || backend.isItemUnlocked('skin', as.id);
                    return `<button class="btn btn-sm ${prof.armor_skin === as.id ? 'btn-emerald' : 'btn-ghost'}" style="border-color:${as.color};" data-askin="${as.id}">${owned ? '' : '🔒 '}Armor: ${esc(as.name)}</button>`;
                  }).join('')}
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label>Tactical Helmet</label>
                    <select class="select" id="fac-helmet">
                      <option value="vanguard_visor" ${(prof.helmet_skin || 'vanguard_visor') === 'vanguard_visor' ? 'selected' : ''}>Vanguard Visor</option>
                      <option value="recon_optic" ${prof.helmet_skin === 'recon_optic' ? 'selected' : ''}>Recon Optic Hood</option>
                      <option value="titan_helm" ${prof.helmet_skin === 'titan_helm' ? 'selected' : ''}>Titan Assault Helm</option>
                      <option value="apex_gold_helm" ${prof.helmet_skin === 'apex_gold_helm' ? 'selected' : ''}>Apex Gold Crest</option>
                    </select>
                  </div>
                  <div class="field">
                    <label>Combat Gloves</label>
                    <select class="select" id="fac-gloves">
                      <option value="carbon_grip" ${(prof.gloves_skin || 'carbon_grip') === 'carbon_grip' ? 'selected' : ''}>Carbon Tactical Grip</option>
                      <option value="plasma_knuckle" ${prof.gloves_skin === 'plasma_knuckle' ? 'selected' : ''}>Plasma Knuckle</option>
                      <option value="stealth_weave" ${prof.gloves_skin === 'stealth_weave' ? 'selected' : ''}>Stealth Weave</option>
                      <option value="gold_command" ${prof.gloves_skin === 'gold_command' ? 'selected' : ''}>Gold Command</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('factory')}
      </div>
    `;

    bindCommonNav(root, (s) => { dispose(); actions.navigate(s); });

    const canvas = root.querySelector('#factory-3d-canvas') as HTMLCanvasElement | null;
    if (canvas) {
      try {
        inspector = new ThreeWeaponInspector(canvas, selectedWeapon, effectiveCust);
      } catch {
        // ignore headless WebGL
      }
    }

    root.querySelector('#fac-weapon')?.addEventListener('change', (e) => {
      selectedWeapon = (e.target as HTMLSelectElement).value as WeaponId;
      previewAttachmentId = null;
      previewSkinId = null;
      draw();
    });
    root.querySelector('#fac-zoom-in')?.addEventListener('click', () => inspector?.setZoomDelta(-0.35));
    root.querySelector('#fac-zoom-out')?.addEventListener('click', () => inspector?.setZoomDelta(0.35));
    root.querySelector('#fac-inspect')?.addEventListener('click', () => {
      soundEngine.playUiClick();
      inspector?.triggerInspectAnimation();
    });
    root.querySelector('#fac-fire')?.addEventListener('click', () => {
      soundEngine.playWeaponFire(wDef.soundType);
      inspector?.triggerTestFire();
    });
    root.querySelector('#fac-reload')?.addEventListener('click', () => {
      soundEngine.playMagOut();
      setTimeout(() => soundEngine.playMagIn(), 360);
      setTimeout(() => soundEngine.playBoltRack(), 700);
      inspector?.triggerTestReload();
    });
    root.querySelector('#fac-body-col')?.addEventListener('change', async (e) => {
      await backend.saveWeaponCustomization(selectedWeapon, { primaryColor: (e.target as HTMLInputElement).value });
      draw();
    });
    root.querySelector('#fac-en-col')?.addEventListener('change', async (e) => {
      await backend.saveWeaponCustomization(selectedWeapon, { energyColor: (e.target as HTMLInputElement).value });
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-gslot]').forEach((b) =>
      b.addEventListener('click', () => {
        activeSlot = b.getAttribute('data-gslot') as GunsmithSlot;
        previewAttachmentId = null;
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-gatt-prev]').forEach((b) =>
      b.addEventListener('click', () => {
        previewAttachmentId = b.getAttribute('data-gatt-prev') as GunsmithAttachmentId;
        soundEngine.playUiClick();
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-gatt-eq]').forEach((b) =>
      b.addEventListener('click', async () => {
        const id = b.getAttribute('data-gatt-eq') as GunsmithAttachmentId;
        const att = getAttachmentById(id);
        if (!att) return;
        await backend.saveWeaponCustomization(selectedWeapon, { [att.slot]: id });
        previewAttachmentId = null;
        showToast(`Equipped ${att.name} on ${wDef.name}!`);
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-gatt-rem]').forEach((b) =>
      b.addEventListener('click', async () => {
        const sl = b.getAttribute('data-gatt-rem') as GunsmithSlot;
        await backend.saveWeaponCustomization(selectedWeapon, { [sl]: null });
        previewAttachmentId = null;
        showToast(`Removed ${sl} attachment.`);
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-gatt-buy]').forEach((b) =>
      b.addEventListener('click', async () => {
        const id = b.getAttribute('data-gatt-buy') as GunsmithAttachmentId;
        const att = getAttachmentById(id);
        if (!att) return;
        const r = await backend.purchaseItem({
          type: 'attachment',
          id: att.id,
          name: att.name,
          rarity: att.cost >= 500 ? 'epic' : att.cost >= 300 ? 'rare' : 'uncommon',
          cost: att.cost,
          currency: 'strike_coins',
        });
        if (!r.ok) return showToast(r.error || 'Insufficient Strike Coins');
        await backend.saveWeaponCustomization(selectedWeapon, { [att.slot]: att.id });
        previewAttachmentId = null;
        showToast(`Unlocked & equipped ${att.name}!`);
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-pbr-skin]').forEach((b) =>
      b.addEventListener('click', async () => {
        const sid = b.getAttribute('data-pbr-skin') || 'standard';
        const sk = PBR_WEAPON_SKINS.find((x) => x.id === sid);
        if (!sk) return;
        if (sk.cost > 0 && !backend.isItemUnlocked('weapon_skin', sk.id)) {
          if (previewSkinId !== sk.id) {
            previewSkinId = sk.id;
            showToast(`Previewing ${sk.name} — tap again to unlock (${formatPrice(sk.cost, sk.currency)})`);
            draw();
            return;
          }
          const r = await backend.purchaseItem({
            type: 'weapon_skin',
            id: sk.id,
            name: sk.name,
            rarity: sk.rarity,
            cost: sk.cost,
            currency: sk.currency,
          });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        previewSkinId = null;
        await backend.saveWeaponCustomization(selectedWeapon, { skinId: sk.id, primaryColor: sk.swatch });
        showToast(`${sk.name} PBR skin equipped!`);
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-dskin]').forEach((b) =>
      b.addEventListener('click', async () => {
        const ds = DRONE_SKINS.find((x) => x.id === b.getAttribute('data-dskin'));
        if (!ds) return;
        if (ds.cost > 0 && !backend.isItemUnlocked('drone_skin', ds.id)) {
          const r = await backend.purchaseItem({ type: 'drone_skin', id: ds.id, name: ds.name, rarity: ds.rarity, cost: ds.cost, currency: ds.currency });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        await backend.updateProfile({ drone_skin: ds.id });
        showToast(`Drone skin ${ds.name} applied!`);
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-askin]').forEach((b) =>
      b.addEventListener('click', async () => {
        const as = ARMOR_SKINS.find((x) => x.id === b.getAttribute('data-askin'));
        if (!as) return;
        if (as.cost > 0 && !backend.isItemUnlocked('skin', as.id)) {
          const r = await backend.purchaseItem({ type: 'skin', id: as.id, name: as.name, rarity: as.rarity, cost: as.cost });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        await backend.updateProfile({ armor_skin: as.id });
        showToast(`Armor skin ${as.name} applied!`);
        draw();
      })
    );

    root.querySelectorAll('#fac-helmet,#fac-gloves').forEach((el) =>
      el.addEventListener('change', async () => {
        await backend.updateProfile({
          helmet_skin: (root.querySelector('#fac-helmet') as HTMLSelectElement).value,
          gloves_skin: (root.querySelector('#fac-gloves') as HTMLSelectElement).value,
        });
        showToast('Operator gear customization saved!');
      })
    );
  };

  draw();
  return dispose;
}

// ============================================================================
// 3. STORE & ECONOMY — Dual Currency: Strike Coins (SC) & Elite Diamonds (ED)
// ============================================================================
export function renderStoreScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'featured' | 'weapons' | 'outfits' | 'tactical' | 'skins' | 'history' = 'featured';

  const draw = () => {
    const prof = backend.getProfile()!;
    const state = backend.getState();
    const today = new Date().toISOString().slice(0, 10);
    const dailyClaimed = prof.last_daily_claim_date === today;

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Armory Store • Dual Currency')}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px 12px;">
            <div class="row-between" style="margin-bottom:6px;">
              <b style="font-size:12px;color:#7dd3fc;">YOUR DUAL-CURRENCY WALLET</b>
              <div class="row" style="gap:5px;">${renderCurrencyBadges(false)}</div>
            </div>
            <div style="font-size:11px;color:#94a3b8;">
              <b>🪙 Strike Coins (SC):</b> Earned from matches, Open World caches &amp; missions.<br/>
              <b>💎 Elite Diamonds (ED):</b> Premium currency for mythic outfits, animated weapon skins &amp; elite gear. Private rooms are 100% FREE.
            </div>
          </div>

          <div class="hero-card" style="padding:12px 14px;">
            <div class="row-between">
              <div>
                <div style="font-weight:900;color:#7dd3fc;">🎁 DAILY LOGIN REWARD (Day ${prof.daily_login_streak})</div>
                <div style="font-size:11px;color:#cbd5e1;">Claim daily Strike Coins + Elite Diamond milestone bonus!</div>
              </div>
              <button id="btn-daily-claim" class="btn btn-primary btn-sm" ${dailyClaimed ? 'disabled' : ''}>${dailyClaimed ? '✓ Claimed' : `Claim +${150 + Math.min(6, prof.daily_login_streak) * 50} SC`}</button>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${tab === 'featured' ? 'active' : ''}" data-st="featured">Bundles</button>
            <button class="tab ${tab === 'weapons' ? 'active' : ''}" data-st="weapons">Weapons</button>
            <button class="tab ${tab === 'outfits' ? 'active' : ''}" data-st="outfits">Jackets &amp; Outfits</button>
            <button class="tab ${tab === 'tactical' ? 'active' : ''}" data-st="tactical">Grenades &amp; Gear</button>
            <button class="tab ${tab === 'skins' ? 'active' : ''}" data-st="skins">Skins &amp; Vehicles</button>
            <button class="tab ${tab === 'history' ? 'active' : ''}" data-st="history">History</button>
          </div>

          ${
            tab === 'featured'
              ? `
                ${STORE_BUNDLES.map(
                  (b) => `
                  <div class="card card-neon">
                    <div class="row-between"><b>${esc(b.name)}</b>${rarityBadge(b.rarity)}</div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0;">${esc(b.description)}</div>
                    <div class="row-between">
                      <div><s style="color:#64748b;font-size:11px;">${formatPrice(b.originalCost, b.currency)}</s> <b style="color:${b.currency === 'elite_diamonds' ? '#38bdf8' : '#fbbf24'};font-size:15px;">${formatPrice(b.cost, b.currency)}</b></div>
                      <button class="btn ${b.currency === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-buy-bundle="${b.id}">Acquire Bundle</button>
                    </div>
                  </div>
                `
                ).join('')}
                <div class="card">
                  <div class="card-title">💎 Fair-Play Dual-Currency Policy</div>
                  <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
                    Standard weapons, jackets, outfits, grenades, and the Season 1 Battle Pass unlock via earned <b>Strike Coins (SC)</b>. Special mythic skins and elite cosmetics use <b>Elite Diamonds (ED)</b> with strict server-checked balances. Private multiplayer rooms and Open World exploration are always 100% free.
                  </div>
                </div>
              `
              : tab === 'weapons'
              ? WEAPONS.filter((w) => w.unlockCost > 0)
                  .map((w) => {
                    const owned = backend.isItemUnlocked(w.slot, w.id);
                    const curr = w.currency || 'strike_coins';
                    return `
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;color:${RARITY_META[w.rarity].color};">${esc(w.name)} ${rarityBadge(w.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${w.slot === 'primary' ? 'SLOT 1 PISTOL' : 'SLOT 2 MAIN GUN'} • DMG ${w.damage} • ACC ${w.accuracyStat}% • Req LV ${w.unlockLevel}</div>
                        </div>
                        ${
                          owned
                            ? `<span class="pill pill-emerald">Owned</span>`
                            : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="${w.slot}|${w.id}|${w.unlockCost}|${curr}|${w.rarity}|${w.unlockLevel}|${esc(w.name)}">${formatPrice(w.unlockCost, curr)}</button>`
                        }
                      </div>
                    `;
                  })
                  .join('')
              : tab === 'outfits'
              ? `
                <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin:4px 0 6px;">🧥 TACTICAL JACKETS</div>
                ${JACKET_SKINS.filter((j) => j.cost > 0).map((j) => {
                  const owned = backend.isItemUnlocked('jacket', j.id);
                  const curr = j.currency || 'strike_coins';
                  return `<div class="card row-between"><div><b style="color:${j.color};">${esc(j.name)}</b> ${rarityBadge(j.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="jacket|${j.id}|${j.cost}|${curr}|${j.rarity}|1|${esc(j.name)}">${formatPrice(j.cost, curr)}</button>`}</div>`;
                }).join('')}
                <div style="font-size:11px;font-weight:800;color:#6ee7b7;margin:8px 0 6px;">🪖 COMBAT UNIFORMS &amp; OUTFITS</div>
                ${OUTFIT_SKINS.filter((o) => o.cost > 0).map((o) => {
                  const owned = backend.isItemUnlocked('outfit', o.id);
                  const curr = o.currency || 'strike_coins';
                  return `<div class="card row-between"><div><b style="color:${o.pantColor};">${esc(o.name)}</b> ${rarityBadge(o.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="outfit|${o.id}|${o.cost}|${curr}|${o.rarity}|1|${esc(o.name)}">${formatPrice(o.cost, curr)}</button>`}</div>`;
                }).join('')}
                <div style="font-size:11px;font-weight:800;color:#e0f2fe;margin:8px 0 6px;">🎭 MASKS &amp; 🎒 BACKPACKS</div>
                ${MASK_SKINS.filter((m) => m.cost > 0).map((m) => {
                  const owned = backend.isItemUnlocked('mask', m.id);
                  const curr = m.currency || 'strike_coins';
                  return `<div class="card row-between"><div><b>${esc(m.name)}</b> (Mask) ${rarityBadge(m.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="mask|${m.id}|${m.cost}|${curr}|${m.rarity}|1|${esc(m.name)}">${formatPrice(m.cost, curr)}</button>`}</div>`;
                }).join('')}
                ${BACKPACK_SKINS.filter((b) => b.cost > 0).map((b) => {
                  const owned = backend.isItemUnlocked('backpack', b.id);
                  const curr = b.currency || 'strike_coins';
                  return `<div class="card row-between"><div><b>${esc(b.name)}</b> (Backpack) ${rarityBadge(b.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="backpack|${b.id}|${b.cost}|${curr}|${b.rarity}|1|${esc(b.name)}">${formatPrice(b.cost, curr)}</button>`}</div>`;
                }).join('')}
              `
              : tab === 'tactical'
              ? EQUIPMENT.filter((e) => e.unlockCost > 0)
                  .map((e) => {
                    const owned = backend.isItemUnlocked(e.kind, e.id);
                    const curr = e.currency || 'strike_coins';
                    return `
                      <div class="card row-between">
                        <div>
                          <div style="font-weight:800;">${e.icon} ${esc(e.name)} ${rarityBadge(e.rarity)}</div>
                          <div style="font-size:11px;color:#94a3b8;">${esc(e.description)}</div>
                        </div>
                        ${
                          owned
                            ? `<span class="pill pill-emerald">Owned</span>`
                            : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="${e.kind}|${e.id}|${e.unlockCost}|${curr}|${e.rarity}|1|${esc(e.name)}">${formatPrice(e.unlockCost, curr)}</button>`
                        }
                      </div>
                    `;
                  })
                  .join('')
              : tab === 'skins'
              ? `
                <div style="font-size:11px;font-weight:800;color:#f59e0b;margin:4px 0 6px;">🎨 3D WEAPON SKINS</div>
                ${WEAPON_SKINS.filter((s) => s.cost > 0).map((s) => {
                  const owned = backend.isItemUnlocked('weapon_skin', s.id);
                  const curr = s.currency || 'strike_coins';
                  return `<div class="card row-between"><div><b style="color:${s.energy};">${esc(s.name)}</b> ${rarityBadge(s.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="weapon_skin|${s.id}|${s.cost}|${curr}|${s.rarity}|1|${esc(s.name)}">${formatPrice(s.cost, curr)}</button>`}</div>`;
                }).join('')}
                <div style="font-size:11px;font-weight:800;color:#7dd3fc;margin:8px 0 6px;">🚙 OPEN WORLD VEHICLE SKINS</div>
                ${VEHICLE_SKINS.filter((v) => v.cost > 0).map((v) => {
                  const owned = backend.isItemUnlocked('vehicle_skin', v.id);
                  const curr = v.currency || 'strike_coins';
                  return `<div class="card row-between"><div><b style="color:${v.color};">${esc(v.name)}</b> ${rarityBadge(v.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="vehicle_skin|${v.id}|${v.cost}|${curr}|${v.rarity}|1|${esc(v.name)}">${formatPrice(v.cost, curr)}</button>`}</div>`;
                }).join('')}
                <div style="font-size:11px;font-weight:800;color:#34d399;margin:8px 0 6px;">🛡️ ARMOR &amp; DRONE COSMETICS</div>
                ${ARMOR_SKINS.filter((s) => s.cost > 0).map((s) => {
                  const owned = backend.isItemUnlocked('skin', s.id);
                  const curr: CurrencyType = ('currency' in s && s.currency === 'elite_diamonds') ? 'elite_diamonds' : 'strike_coins';
                  return `<div class="card row-between"><div><b style="color:${s.color};">${esc(s.name)}</b> (Armor) ${rarityBadge(s.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="skin|${s.id}|${s.cost}|${curr}|${s.rarity}|1|${esc(s.name)}">${formatPrice(s.cost, curr)}</button>`}</div>`;
                }).join('')}
                ${DRONE_SKINS.filter((s) => s.cost > 0).map((s) => {
                  const owned = backend.isItemUnlocked('drone_skin', s.id);
                  const curr: CurrencyType = ('currency' in s && s.currency === 'elite_diamonds') ? 'elite_diamonds' : 'strike_coins';
                  return `<div class="card row-between"><div><b style="color:${s.color};">${esc(s.name)}</b> (Drone) ${rarityBadge(s.rarity)}</div>${owned ? `<span class="pill pill-emerald">Owned</span>` : `<button class="btn ${curr === 'elite_diamonds' ? 'btn-primary' : 'btn-gold'} btn-sm" data-st-buy="drone_skin|${s.id}|${s.cost}|${curr}|${s.rarity}|1|${esc(s.name)}">${formatPrice(s.cost, curr)}</button>`}</div>`;
                }).join('')}
              `
              : `
                <div class="card">
                  <div class="card-title">🧾 Dual-Currency Transaction Ledger</div>
                  ${
                    state.transactions.length > 0
                      ? state.transactions
                          .map((t) => {
                            const isEd = t.currency === 'elite_diamonds';
                            const earned = isEd ? (t.diamonds_earned || 0) : t.coins_earned;
                            const spent = isEd ? (t.diamonds_spent || 0) : t.coins_spent;
                            const sym = isEd ? '💎 ED' : '🪙 SC';
                            return `<div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                              <div><b>${esc(t.item_name)}</b><div style="font-size:10px;color:#94a3b8;">${new Date(t.created_at).toLocaleString()}</div></div>
                              <span style="color:${earned > 0 ? '#10b981' : isEd ? '#38bdf8' : '#fbbf24'};font-weight:800;">${earned > 0 ? `+${earned}` : `-${spent}`} ${sym}</span>
                            </div>`;
                          })
                          .join('')
                      : `<div class="empty-state">No store transactions yet.</div>`
                  }
                </div>
              `
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('store')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-st]').forEach((b) => b.addEventListener('click', () => { tab = b.getAttribute('data-st') as typeof tab; draw(); }));
    root.querySelector('#btn-daily-claim')?.addEventListener('click', async () => {
      const r = await backend.claimDailyLoginReward();
      showToast(r.ok ? `Claimed +${r.coins} Strike Coins!` : r.error || 'Already claimed');
      draw();
    });
    root.querySelectorAll<HTMLElement>('[data-buy-bundle]').forEach((b) =>
      b.addEventListener('click', async () => {
        if (!window.confirm('Confirm bundle purchase?')) return;
        const r = await backend.purchaseBundle(b.getAttribute('data-buy-bundle') || '');
        showToast(r.ok ? 'Bundle unlocked & added to your Army!' : r.error || 'Purchase failed');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-st-buy]').forEach((b) =>
      b.addEventListener('click', async () => {
        const [type, id, cost, curr, rarity, lvl, name] = (b.getAttribute('data-st-buy') || '').split('|');
        const label = curr === 'elite_diamonds' ? `${cost} Elite Diamonds` : `${cost} Strike Coins`;
        if (!window.confirm(`Unlock ${name} for ${label}?`)) return;
        const r = await backend.purchaseItem({
          type: type as 'primary' | 'secondary' | 'tactical' | 'grenade' | 'skin' | 'weapon_skin' | 'drone_skin' | 'jacket' | 'outfit' | 'mask' | 'backpack' | 'vehicle_skin',
          id,
          name,
          rarity: rarity as 'common' | 'rare',
          cost: Number(cost),
          currency: (curr as CurrencyType) || 'strike_coins',
          requiredLevel: Number(lvl),
        });
        showToast(r.ok ? `Unlocked ${name}!` : r.error || 'Purchase failed');
        draw();
      })
    );
  };
  draw();
}

// ============================================================================
// 4. FREE SEASON 1 BATTLE PASS + CHALLENGES
// ============================================================================
export function renderBattlePassScreen(root: HTMLElement, actions: AppActions): void {
  const draw = () => {
    const prof = backend.getProfile()!;
    const state = backend.getState();
    const tierPct = Math.round(((prof.battle_pass_xp % 450) / 450) * 100);

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Season 1 Battle Pass (FREE)')}
        <div class="scroll-body">
          <div class="hero-card">
            <div class="row-between"><span class="pill pill-emerald">100% FREE TRACK</span><span class="pill pill-diamond">Tier ${prof.battle_pass_tier} / 15</span></div>
            <h3 style="margin:6px 0 4px;">SEASON 1: CYBER VANGUARD</h3>
            <div class="bar-track" style="margin:8px 0 4px;"><div class="bar-fill bar-fill-gold" style="width:${tierPct}%"></div></div>
            <div style="font-size:11px;color:#cbd5e1;">Pass XP: ${prof.battle_pass_xp} • Next Tier at ${prof.battle_pass_tier * 450} XP</div>
          </div>

          <div class="card">
            <div class="card-title">🎁 Milestone Rewards (Unlock Onyx Pistol at Tier 7!)</div>
            ${BATTLE_PASS_REWARDS.map((r) => {
              const unlocked = prof.battle_pass_tier >= r.tier;
              const claimed = state.claimedBattlePassTiers.includes(r.tier);
              return `
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                  <div>
                    <span class="pill" style="margin-right:6px;">T${r.tier}</span>
                    <b>${r.icon} ${esc(r.title)}</b> ${rarityBadge(r.rarity)}
                  </div>
                  ${
                    claimed
                      ? `<span class="pill pill-emerald">✓ Claimed</span>`
                      : unlocked
                      ? `<button class="btn btn-primary btn-sm" data-bp-claim="${r.tier}">Claim</button>`
                      : `<span style="font-size:11px;color:#64748b;">🔒 T${r.tier}</span>`
                  }
                </div>
              `;
            }).join('')}
          </div>

          <div class="card">
            <div class="card-title">📋 Daily, Weekly &amp; Collection Missions</div>
            ${state.challenges
              .map((c) => {
                const ready = c.progress >= c.target && !c.claimed;
                return `
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <b>${esc(c.title)}</b> <span style="font-size:10px;color:#94a3b8;">(${c.progress}/${c.target})</span>
                      <div style="font-size:11px;color:#94a3b8;">${esc(c.description)}</div>
                    </div>
                    ${
                      c.claimed
                        ? `<span class="pill pill-emerald">Done</span>`
                        : ready
                        ? `<button class="btn btn-primary btn-sm" data-ch-claim="${c.id}">+🪙 ${c.coinReward} SC</button>`
                        : `<span class="pill">+${c.xpReward} XP</span>`
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('lobby')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);
    root.querySelectorAll<HTMLElement>('[data-bp-claim]').forEach((b) =>
      b.addEventListener('click', async () => {
        const r = await backend.claimBattlePassTier(Number(b.getAttribute('data-bp-claim')));
        showToast(r.ok ? r.message || 'Claimed!' : r.error || 'Locked');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-ch-claim]').forEach((b) =>
      b.addEventListener('click', () => {
        const r = backend.claimChallenge(b.getAttribute('data-ch-claim') || '');
        showToast(r.ok ? 'Challenge reward claimed!' : r.error || '');
        draw();
      })
    );
  };
  draw();
}

// ============================================================================
// 5. LIVE 3D THREE.JS OPEN WORLD + FPS + AR BATTLE HUD OVER NATIVE CAMERAX
// ============================================================================
export function mountBattleScreen3D(
  root: HTMLElement,
  config: MatchLaunchConfig,
  onComplete: (summary: MatchSummaryPayload3D) => void
): ThreeAREngine {
  const settings = backend.getSettings();
  const lo = backend.getActiveLoadout();
  const tactDef = EQUIPMENT.find((e) => e.id === lo.tactical) || EQUIPMENT[3];
  const grenDef = EQUIPMENT.find((e) => e.id === lo.grenade) || EQUIPMENT[0];
  const btnScale = settings.buttonSize || 1;

  const wrappedOnComplete = (summary: MatchSummaryPayload3D) => {
    voiceChat.stopAll();
    onComplete(summary);
  };

  root.innerHTML = `
    <div class="battle-root">
      <canvas id="ar-canvas"></canvas>

      <!-- Center Tactical Crosshair, Adjustable Scale & Anatomical Hit-Zone Feedback -->
      <div id="hud-crosshair" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(${settings.crosshairSize || 1.15});pointer-events:none;z-index:4;">
        <svg width="52" height="52" viewBox="0 0 52 52">
          <circle cx="26" cy="26" r="12" fill="none" stroke="${settings.crosshairColor}" stroke-width="2" opacity="0.88"/>
          <line x1="26" y1="5" x2="26" y2="16" stroke="${settings.crosshairColor}" stroke-width="2.2"/>
          <line x1="26" y1="36" x2="26" y2="47" stroke="${settings.crosshairColor}" stroke-width="2.2"/>
          <line x1="5" y1="26" x2="16" y2="26" stroke="${settings.crosshairColor}" stroke-width="2.2"/>
          <line x1="36" y1="26" x2="47" y2="26" stroke="${settings.crosshairColor}" stroke-width="2.2"/>
          <circle cx="26" cy="26" r="2.4" fill="${settings.crosshairColor}"/>
          <g id="hud-hitx" opacity="0">
            <line x1="16" y1="16" x2="22" y2="22" stroke="#facc15" stroke-width="2.8"/>
            <line x1="36" y1="16" x2="30" y2="22" stroke="#facc15" stroke-width="2.8"/>
            <line x1="16" y1="36" x2="22" y2="30" stroke="#facc15" stroke-width="2.8"/>
            <line x1="36" y1="36" x2="30" y2="30" stroke="#facc15" stroke-width="2.8"/>
          </g>
        </svg>
      </div>
      <div id="hud-hitzone" style="display:none;position:absolute;left:50%;top:calc(50% + 36px);transform:translateX(-50%);pointer-events:none;z-index:5;font-size:10px;font-weight:900;letter-spacing:1.2px;color:#facc15;text-shadow:0 1px 6px #000;"></div>

      <!-- Gameplay Quick Emote Wheel Popover (6 Equipped Emotes + Group Sync) -->
      <div id="hud-emote-wheel" class="emote-wheel-popover">
        ${EMOTES.slice(0, 6)
          .map(
            (em) =>
              `<button class="btn btn-sm btn-ghost" data-game-emote="${em.id}" style="min-height:34px;font-size:10px;padding:4px 6px;">${em.icon} ${esc(em.name.split(' ')[0])}</button>`
          )
          .join('')}
      </div>

      <!-- Magnified Scope Reticle Overlay (Shown ONLY when aiming down 2x/3x/4x/6x/8x scopes) -->
      <div id="hud-scope-overlay" style="display:none;position:absolute;inset:0;pointer-events:none;z-index:4;background:radial-gradient(circle at 50% 50%, transparent 28%, rgba(2,6,14,0.92) 32%);">
        <div style="position:absolute;left:50%;top:50%;width:58vmin;height:58vmin;transform:translate(-50%,-50%);border:2px solid rgba(56,189,248,0.65);border-radius:50%;"></div>
        <div style="position:absolute;left:50%;top:21%;bottom:21%;width:1px;background:rgba(56,189,248,0.55);"></div>
        <div style="position:absolute;top:50%;left:21%;right:21%;height:1px;background:rgba(56,189,248,0.55);"></div>
        <div id="hud-scope-label" style="position:absolute;left:50%;bottom:24%;transform:translateX(-50%);font-size:11px;font-weight:900;color:#38bdf8;letter-spacing:1.4px;text-shadow:0 1px 6px #000;">4x ACOG</div>
      </div>

      <!-- v8.1.2 Controllable Military Drone Tactical Overlay (Edge-only telemetry & flight/lock/strike/recall controls) -->
      <div id="hud-drone-overlay" style="display:none;position:absolute;inset:0;pointer-events:none;z-index:4;box-shadow:inset 0 0 0 2px rgba(16,185,129,0.55);">
        <div style="position:absolute;top:46px;left:50%;transform:translateX(-50%);display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:6px;padding:5px 10px;border-radius:12px;background:rgba(4,12,18,0.86);border:1px solid rgba(16,185,129,0.65);pointer-events:auto;max-width:94vw;">
          <span style="font-size:10px;font-weight:900;color:#34d399;letter-spacing:0.9px;">🛸 DRONE &bull; ALT <b id="hud-drone-alt">3.5m</b> &bull; 🔋 <b id="hud-drone-bat">100%</b> &bull; 🚀 <b id="hud-drone-msl">4</b></span>
          <span id="hud-drone-lock-txt" style="font-size:10px;font-weight:800;color:#fbbf24;">SCANNING HOSTILES...</span>
        </div>
        <div style="position:absolute;bottom:86px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:12px;background:rgba(4,12,18,0.88);border:1px solid rgba(56,189,248,0.55);pointer-events:auto;">
          <button type="button" id="btn-drone-up" class="btn btn-sm btn-ghost" style="min-height:30px;padding:2px 9px;font-size:10px;">▲ ALT+</button>
          <button type="button" id="btn-drone-down" class="btn btn-sm btn-ghost" style="min-height:30px;padding:2px 9px;font-size:10px;">▼ ALT-</button>
          <button type="button" id="btn-drone-lock" class="btn btn-sm btn-gold" style="min-height:30px;padding:2px 9px;font-size:10px;">🎯 LOCK</button>
          <button type="button" id="btn-drone-strike" class="btn btn-sm btn-danger" style="min-height:30px;padding:2px 10px;font-size:10px;font-weight:900;">🚀 STRIKE</button>
          <button type="button" id="btn-drone-zoom" class="btn btn-sm btn-ghost" style="min-height:30px;padding:2px 8px;font-size:10px;">🔍 1x</button>
          <button type="button" id="btn-drone-exit" class="btn btn-sm btn-primary" style="min-height:30px;padding:2px 9px;font-size:10px;">↩ RECALL</button>
        </div>
        <div style="position:absolute;top:16%;left:16%;width:22px;height:22px;border-top:2px solid #34d399;border-left:2px solid #34d399;opacity:0.75;"></div>
        <div style="position:absolute;top:16%;right:16%;width:22px;height:22px;border-top:2px solid #34d399;border-right:2px solid #34d399;opacity:0.75;"></div>
        <div style="position:absolute;bottom:22%;left:16%;width:22px;height:22px;border-bottom:2px solid #34d399;border-left:2px solid #34d399;opacity:0.75;"></div>
        <div style="position:absolute;bottom:22%;right:16%;width:22px;height:22px;border-bottom:2px solid #34d399;border-right:2px solid #34d399;opacity:0.75;"></div>
      </div>

      <!-- Screen Damage / Flashbang Overlay -->
      <div id="hud-vignette" style="position:absolute;inset:0;pointer-events:none;z-index:3;transition:box-shadow 0.12s,background 0.12s;"></div>

      <!-- Target-Locked Enemy Nameplate & Mini HP Bar (Floating ABOVE targeted enemy only — NEVER in center reticle) -->
      <div id="hud-enemy-tag" class="hud-enemy-tag" style="display:none;left:50%;top:28%;">
        <div class="row-between" style="font-size:10px;font-weight:800;color:#fda4af;margin-bottom:3px;gap:6px;">
          <span id="hud-enemy-name" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">TARGET</span>
          <span id="hud-enemy-pct">100%</span>
        </div>
        <div class="bar-track" style="height:4px;margin-bottom:2px;"><div class="bar-fill bar-fill-danger" id="hud-enemy-hp" style="width:100%"></div></div>
        <div class="bar-track" id="hud-enemy-shd-wrap" style="height:3px;display:none;"><div class="bar-fill" id="hud-enemy-shd" style="width:100%"></div></div>
      </div>

      <div class="hud-layer" style="z-index:5;opacity:${settings.hudOpacity};">
        <div class="hud-top">
          <div class="hud-pill-bar">
            <div style="font-size:11px;font-weight:900;color:#00f0ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" id="hud-obj">${esc(config.title)}</div>
            <div class="row" style="gap:4px;flex-shrink:0;">
              <button class="btn btn-sm btn-emerald hud-interactive" id="hud-ar-surface" style="display:none;min-height:26px;padding:2px 7px;font-size:10px;" title="Place AR Surface Anchor">📍 AR Surface</button>
              <button class="btn btn-sm btn-emerald hud-interactive" id="hud-drone-cam" style="display:none;min-height:26px;padding:2px 7px;font-size:10px;" title="Deploy Controllable Military Drone">🛸 DRONE</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-cam-toggle" style="min-height:26px;padding:2px 7px;font-size:10px;" title="Toggle First-Person / Third-Person (V)">👁️ ${(settings.cameraMode || 'fp').toUpperCase()}</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-voice-btn" style="min-height:26px;padding:2px 7px;font-size:10px;" title="WebRTC Voice Chat (Muted / PTT / Open)">🎤 OFF</button>
              ${config.room ? `<button class="btn btn-sm btn-ghost hud-interactive" id="hud-friend-cam-btn" style="min-height:26px;padding:2px 7px;font-size:10px;" title="Opt-In Friend Video Cam (Separate from Drone Cam)">📹 CAM OFF</button>` : ''}
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-weather-btn" style="display:none;min-height:26px;padding:2px 7px;font-size:10px;" title="Cycle Open World Weather">🌦️ DAY</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-flashlight-btn" style="min-height:26px;padding:2px 7px;font-size:10px;" title="Toggle Tactical Flashlight (L)">🔦 OFF</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-emote-btn" style="min-height:26px;padding:2px 7px;font-size:10px;" title="Operator Emotes">🎭</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-cal" style="min-height:26px;padding:2px 7px;font-size:10px;" title="Recenter AR 6DoF Anchor">🧭 AR</button>
              <span class="pill" id="hud-timer">03:00</span>
              <button class="btn btn-sm btn-gold hud-interactive" id="hud-pause" style="min-height:26px;padding:2px 8px;font-size:10px;">⏸ PAUSE</button>
            </div>
          </div>

          <!-- Tactical Compass Strip + Zone / Vehicle Telemetry -->
          <div id="hud-compass" class="hud-compass">
            <span id="hud-compass-dir">N • 000°</span>
            <span style="opacity:0.45;">|</span>
            <span id="hud-acoustics" style="color:#7dd3fc;">OUTDOOR</span>
            <span id="hud-zone-sep" style="display:none;opacity:0.45;">|</span>
            <span id="hud-zone-name" style="display:none;color:#fbbf24;font-weight:800;">FRONTIER</span>
          </div>

          <div class="row-between" style="font-size:10px;padding:0 4px;align-items:flex-start;">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div class="row wrap" style="gap:4px;">
                <span class="pill" id="hud-ar-mode">3D AR Initializing...</span>
                <span class="pill pill-gold" id="hud-cover">Scanning...</span>
                <span class="pill" id="hud-net" style="background:rgba(4,9,18,0.78);border:1px solid rgba(56,189,248,0.48);color:#e0f2fe;">60 FPS</span>
                <span class="pill pill-emerald" id="hud-voice-peers" style="display:none;">🔊 VOICE</span>
                <span class="pill pill-gold" id="hud-vehicle-hud" style="display:none;">🚗 0 km/h</span>
              </div>
              <div id="hud-cam-fallback" class="row hud-interactive" style="display:none;gap:6px;align-items:center;">
                <span class="pill pill-magenta" style="font-size:10px;">⚠️ NON-AR TACTICAL MAP (CAMERA OFF)</span>
                <button id="btn-retry-cam" class="btn btn-sm btn-emerald" style="min-height:24px;padding:2px 8px;font-size:10px;">📷 Enable Camera</button>
              </div>
              <div id="hud-event-banner" class="pill pill-magenta" style="display:none;font-weight:900;width:fit-content;"></div>
              <!-- Live Connected Players Status Panel (Multiplayer Rooms Only — keeps Solo HUD uncluttered!) -->
              <div id="hud-players-panel" style="display:${config.room ? 'flex' : 'none'};flex-direction:column;gap:2px;max-width:210px;background:rgba(4,9,20,0.68);border:1px solid rgba(56,189,248,0.22);border-radius:8px;padding:4px 6px;"></div>
              <div id="hud-killfeed" style="font-size:11px;color:#e2e8f0;text-shadow:0 1px 4px #000;padding:0 2px;"></div>
            </div>

            <!-- Phase 13: Live Synchronized 2D Tactical Minimap (Tap to Expand + N-Up / Rotate toggle) -->
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;">
              <div class="radar-box hud-interactive" id="hud-radar" aria-label="Tactical Radar" title="Tap to Expand Full Tactical Map" style="cursor:pointer;">
                <div style="position:absolute;top:2px;left:50%;transform:translateX(-50%);font-size:8px;font-weight:900;color:#facc15;" id="hud-radar-north">N</div>
                <div style="position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#00f0ff;transform:translate(-50%,-50%);box-shadow:0 0 8px #00f0ff;"></div>
                <div id="hud-radar-blips" style="position:absolute;inset:0;"></div>
              </div>
              <button id="hud-radar-mode" class="btn btn-sm btn-ghost hud-interactive" style="min-height:20px;padding:1px 6px;font-size:9px;">${settings.minimapNorthUp ? '🧭 N-UP' : '🔄 ROT'}</button>
            </div>
          </div>

          <div id="hud-boss-bar" style="display:none;" class="hud-pill-bar">
            <div style="width:100%;">
              <div class="row-between" style="font-size:11px;font-weight:900;color:#ff2e63;margin-bottom:3px;">
                <span id="hud-boss-name">BOSS</span><span id="hud-boss-phase">PHASE 1/3</span>
              </div>
              <div class="bar-track" style="height:7px;margin-bottom:3px;"><div class="bar-fill bar-fill-danger" id="hud-boss-hp" style="width:100%"></div></div>
              <div class="bar-track" style="height:4px;"><div class="bar-fill" id="hud-boss-shd" style="width:100%"></div></div>
            </div>
          </div>
        </div>

        <div class="hud-bottom">
          <!-- Phase 11: Spectator Mode Switcher Overlay (Shown when eliminated) -->
          <div id="hud-spectator-bar" class="row hud-interactive" style="display:none;justify-content:center;gap:8px;margin-bottom:4px;padding:5px 10px;border-radius:10px;background:rgba(4,8,20,0.86);border:1px solid #facc15;width:fit-content;margin-left:auto;margin-right:auto;">
            <button id="btn-spec-prev" class="btn btn-sm btn-ghost" style="min-height:28px;">◀ Prev</button>
            <span style="font-size:12px;font-weight:900;color:#facc15;">👁️ SPECTATING: <b id="hud-spec-name">Survivor</b></span>
            <button id="btn-spec-next" class="btn btn-sm btn-ghost" style="min-height:28px;">Next ▶</button>
          </div>

          <!-- Contextual Action Prompts (Only visible when actively triggered — keeps center crosshair 100% clear!) -->
          <div class="row wrap hud-interactive" style="justify-content:center;gap:6px;margin-bottom:2px;">
            <span id="hud-spawn-prot" class="pill pill-emerald" style="display:none;font-weight:900;">🛡️ SPAWN PROTECTION</span>
            <span id="hud-mp-coin-alert" class="pill pill-gold" style="display:none;font-weight:900;">🪙 BONUS COIN</span>
            <button id="hud-revive-btn" class="btn btn-sm btn-emerald" style="display:none;min-height:32px;padding:3px 10px;font-weight:900;">🩹 REVIVE TEAMMATE</button>
            <button id="hud-vehicle-btn" class="btn btn-sm btn-gold" style="display:none;min-height:32px;padding:3px 10px;font-weight:900;">🚗 DRIVE VEHICLE</button>
            <button id="hud-interact-btn" class="btn btn-sm btn-emerald" style="display:none;min-height:32px;padding:3px 10px;font-weight:900;">🚪 INTERACT</button>
            <button id="hud-ptt-btn" class="btn btn-sm btn-primary" style="display:none;min-height:32px;padding:3px 10px;font-weight:900;">🎙️ HOLD TO TALK (TEAM)</button>
            ${
              config.room
                ? `<button class="btn btn-sm btn-ghost" data-radio="voice_cover_me" style="min-height:22px;padding:2px 6px;font-size:9px;">📻 Cover</button>
            <button class="btn btn-sm btn-ghost" data-radio="voice_need_backup" style="min-height:22px;padding:2px 6px;font-size:9px;">📻 Backup</button>`
                : ''
            }
          </div>

          <div id="hud-effects" class="row wrap" style="justify-content:flex-start;padding-left:2px;"></div>

          ${
            settings.controlPreset === 'three_finger' || settings.controlPreset === 'four_finger'
              ? `<div class="hud-interactive" style="position:fixed;top:92px;left:12px;z-index:16;">
                  <button class="fire-btn" id="hud-fire-claw" style="width:64px;height:64px;font-size:11px;opacity:${settings.fireButtonOpacity ?? 0.94};">🔥 L-FIRE</button>
                </div>`
              : ''
          }
          ${
            settings.controlPreset === 'four_finger'
              ? `<div class="hud-interactive" style="position:fixed;top:92px;right:12px;z-index:16;display:flex;gap:6px;">
                  <button class="aim-btn" id="hud-ads-claw" style="width:52px;height:52px;opacity:${settings.aimButtonOpacity ?? 0.94};">🎯 ADS</button>
                  <button class="stance-btn" id="hud-jump-claw" style="min-width:46px;min-height:46px;">⬆</button>
                </div>`
              : ''
          }

          <div class="hud-controls ${settings.leftHanded ? 'left-handed' : ''}">
            <div class="hud-interactive" style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;">
              <!-- Bottom-Left Segmented Player Health + Functional Vest & Helmet Durability Pod (NO CENTER HEALTH LINE!) -->
              <div id="hud-health-pod" class="hud-health-pod">
                <div class="row-between" style="font-size:11px;font-weight:900;">
                  <span style="color:#34d399;">❤️ <b id="hud-hp-pct">100%</b></span>
                  <span style="font-size:10px;color:#7dd3fc;">🛡️ <b id="hud-shd">50</b></span>
                  <span style="font-size:10px;color:#cbd5e1;">K:<b id="hud-kills">0</b> &bull; <b id="hud-acc">100%</b></span>
                </div>
                <div id="hud-hp-segs" class="hp-segs" aria-label="Health Segments">
                  ${Array.from({ length: 10 }, () => `<span class="hp-seg on"></span>`).join('')}
                </div>
                <div id="hud-shd-segs" class="shd-segs" aria-label="Shield Segments">
                  ${Array.from({ length: 6 }, () => `<span class="shd-seg on"></span>`).join('')}
                </div>
                <div class="row-between" style="font-size:9px;color:#cbd5e1;margin-top:2px;">
                  <span>🦺 <b id="hud-vest-dur">60/60</b></span>
                  <span>🪖 <b id="hud-helm-dur">45/45</b></span>
                </div>
                <div id="hud-team-score" style="display:none;font-size:10px;color:#facc15;font-weight:800;">A:0 - O:0</div>
              </div>

              <div class="row" style="align-items:flex-end;gap:10px;">
                <!-- Virtual FPS / Open World / Vehicle Movement Thumbstick -->
                <div id="hud-joystick" class="hud-joystick" aria-label="Move Joystick" style="display:none;transform:translate(${settings.joystickOffsetX || 0}px, ${settings.joystickOffsetY || 0}px);">
                  <div id="hud-joystick-knob" class="hud-joystick-knob"></div>
                </div>

                <div style="display:flex;flex-direction:column;gap:5px;transform:scale(${btnScale});transform-origin:bottom left;">
                  <!-- 3-Weapon-Slot Tactical Switcher -->
                  <div class="row" style="gap:4px;">
                    <button class="slot-pill active" id="slot-primary" data-wslot="primary">1: PISTOL</button>
                    <button class="slot-pill" id="slot-secondary" data-wslot="secondary">2: RIFLE</button>
                    <button class="slot-pill" id="slot-special" data-wslot="special">3: SPC</button>
                  </div>
                  <div class="row" style="gap:5px;">
                    <button class="ability-btn" data-ab="${tactDef.id}" title="${esc(tactDef.name)}">
                      <span>${tactDef.icon}</span>
                      <span style="font-size:9px;color:#00f0ff;" id="ab-ch-${tactDef.id}">x${tactDef.maxChargesPerMatch}</span>
                      <span class="ability-cd" id="ab-cd-${tactDef.id}" style="display:none;">0</span>
                    </button>
                    <button class="ability-btn" data-ab="${grenDef.id}" title="${esc(grenDef.name)}">
                      <span>${grenDef.icon}</span>
                      <span style="font-size:9px;color:#facc15;" id="ab-ch-${grenDef.id}">x${grenDef.maxChargesPerMatch}</span>
                      <span class="ability-cd" id="ab-cd-${grenDef.id}" style="display:none;">0</span>
                    </button>
                    <button class="btn btn-sm btn-ghost" id="hud-swap" style="min-height:42px;padding:4px 8px;" title="Switch Weapon">🔄</button>
                    <button class="btn btn-sm btn-gold" id="hud-reload" style="min-height:42px;padding:4px 8px;transform:translateY(${settings.reloadButtonOffsetY || 0}px);" title="Reload Magazine">🔋</button>
                  </div>
                  <div style="font-size:11px;font-weight:800;color:#00f0ff;text-shadow:0 1px 4px #000;" id="hud-ammo">30 / 30</div>
                </div>
              </div>
            </div>

            ${
              config.spectator
                ? `<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR</div>`
                : `
                <div class="hud-interactive" id="hud-fire-cluster" style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;transform:scale(${Math.min(1.06, Math.max(0.84, btnScale))});transform-origin:bottom right;">
                  <div class="row" style="gap:6px;">
                    <button class="btn btn-sm btn-emerald" id="hud-extra-btn-1" style="min-height:28px;padding:2px 8px;font-size:10px;font-weight:900;border-color:rgba(16,185,129,0.7);" title="Custom Action 1 (Configure in Settings)">🛸 DRONE</button>
                    <button class="btn btn-sm btn-gold" id="hud-extra-btn-2" style="min-height:28px;padding:2px 8px;font-size:10px;font-weight:900;border-color:rgba(245,158,11,0.7);" title="Custom Action 2 (Configure in Settings)">🔦 LIGHT</button>
                  </div>
                  <div class="row" style="gap:6px;">
                    <button class="stance-btn" id="hud-jump" title="Jump (Space)">⬆</button>
                    <button class="stance-btn" id="hud-sprint" title="Toggle Sprint (Shift)">🏃</button>
                    <button class="stance-btn" id="hud-crouch" title="Toggle Crouch (C)">🧎</button>
                  </div>
                  <div class="row" style="align-items:center;gap:18px;padding-bottom:2px;">
                    <button class="aim-btn" id="hud-ads" title="Aim / Scope (ADS)" style="opacity:${settings.aimButtonOpacity ?? 0.94};transform:translate(${Math.max(-24, Math.min(0, settings.aimButtonOffsetX || 0))}px, ${Math.max(-24, Math.min(0, settings.adsButtonOffsetY || 0))}px);"><span>🎯</span><span>AIM</span></button>
                    <button class="fire-btn" id="hud-fire" style="opacity:${settings.fireButtonOpacity ?? 0.94};transform:translate(${Math.max(-20, Math.min(0, settings.fireButtonOffsetX || 0))}px, ${Math.max(-28, Math.min(0, settings.fireButtonOffsetY || 0))}px);">FIRE</button>
                  </div>
                </div>
                `
            }
          </div>
        </div>
      </div>

      <!-- Phase 13: Expandable Full Tactical Map Overlay -->
      <div id="hud-map-modal" style="display:none;position:absolute;inset:0;z-index:19;background:rgba(4,8,20,0.88);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:18px;">
        <div class="card card-neon" style="width:min(360px,90vw);text-align:center;">
          <div class="row-between" style="margin-bottom:8px;">
            <b style="color:#00f0ff;font-size:13px;">🗺️ EXPANDED TACTICAL MINIMAP</b>
            <button id="btn-close-map" class="btn btn-sm btn-ghost">✕</button>
          </div>
          <div style="position:relative;width:100%;aspect-ratio:1/1;border-radius:12px;background:radial-gradient(circle,#0f2036 0%,#060d1a 100%);border:1.5px solid rgba(0,240,255,0.45);overflow:hidden;">
            <div style="position:absolute;inset:25%;border:1px dashed rgba(56,189,248,0.28);border-radius:50%;"></div>
            <div style="position:absolute;left:50%;top:50%;width:10px;height:10px;border-radius:50%;background:#00f0ff;transform:translate(-50%,-50%);box-shadow:0 0 12px #00f0ff;"></div>
            <div id="hud-fullmap-blips" style="position:absolute;inset:0;"></div>
          </div>
          <div style="font-size:10px;color:#94a3b8;margin-top:6px;">Cyan = You • Green = Squad • Red = Hostile • Gold = Boss</div>
        </div>
      </div>

      <!-- Fullscreen Pause Menu Overlay with Resume & Quit Confirmation -->
      <div id="hud-pause-modal" style="display:none;position:absolute;inset:0;z-index:20;background:rgba(4,8,20,0.86);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:18px;">
        <div class="card card-neon" style="width:100%;max-width:340px;text-align:center;">
          <div class="aaa-subtitle" style="font-size:10px;">COMBAT SUSPENDED</div>
          <h3 style="margin:4px 0 12px;color:#00f0ff;">MATCH PAUSED</h3>
          <div id="pause-main-actions" style="display:flex;flex-direction:column;gap:8px;">
            <button id="btn-pause-resume" class="btn btn-primary btn-block">▶ Resume Combat</button>
            <button id="btn-pause-cam" class="btn btn-ghost btn-block btn-sm">👁️ Switch FP / TP Camera</button>
            <button id="btn-pause-cal" class="btn btn-ghost btn-block btn-sm">🧭 Recenter AR 6DoF Anchor</button>
            <button id="btn-pause-mute" class="btn btn-ghost btn-block btn-sm">🔊 Toggle Audio Mute</button>
            <button id="btn-pause-quit-ask" class="btn btn-danger btn-block btn-sm">🚪 End &amp; Quit Match</button>
          </div>
          <div id="pause-quit-confirm" style="display:none;flex-direction:column;gap:8px;">
            <div style="font-size:12px;color:#fca5a5;margin-bottom:4px;">Quit this match now? Cancelled matches are not counted as wins or losses.</div>
            <div class="row">
              <button id="btn-quit-cancel" class="btn btn-ghost btn-sm" style="flex:1;">Cancel</button>
              <button id="btn-quit-confirm" class="btn btn-danger btn-sm" style="flex:1;">Confirm Quit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const cardinals = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

  const canvas = root.querySelector('#ar-canvas') as HTMLCanvasElement;
  const engine = new ThreeAREngine(
    canvas,
    config,
    (h: HudSnapshot3D) => {
      const m = Math.floor(h.timeRemainingSec / 60);
      const s = String(h.timeRemainingSec % 60).padStart(2, '0');
      const set = (id: string, txt: string) => { const el = root.querySelector(`#${id}`); if (el) el.textContent = txt; };
      set('hud-obj', h.objectiveBanner);
      set('hud-timer', `${m}:${s}`);
      const arPill = root.querySelector('#hud-ar-mode') as HTMLElement | null;
      const covPill = root.querySelector('#hud-cover') as HTMLElement | null;
      if (arPill) {
        arPill.style.display = h.isRoomScaleAr ? 'inline-flex' : 'none';
        if (h.isRoomScaleAr) arPill.textContent = h.arTrackingState ? `${h.arModeLabel} • ${h.arTrackingState}` : h.arModeLabel;
      }
      if (covPill) {
        covPill.style.display = h.isRoomScaleAr ? 'inline-flex' : 'none';
        if (h.isRoomScaleAr) covPill.textContent = h.coverStatus;
      }
      set('hud-net', `${h.fps} FPS${h.pingMs > 0 ? ` • ${h.pingMs}ms` : ''}`);
      set('hud-cam-toggle', `👁️ ${h.cameraMode.toUpperCase()}`);
      const hpPct = Math.max(0, Math.min(100, Math.round((h.hp / Math.max(1, h.maxHp)) * 100)));
      set('hud-hp-pct', `${hpPct}%`);
      set('hud-shd', `${h.shield}`);
      set('hud-vest-dur', `${h.vestDurability}/${h.vestMaxDurability}`);
      set('hud-helm-dur', `${h.helmetDurability}/${h.helmetMaxDurability}`);
      set('hud-acc', `${h.accuracy}%`);
      set('hud-kills', String(h.kills));
      set('hud-ammo', h.reloading ? `${h.weaponName} • RELOAD ${Math.round(h.reloadProgress * 100)}%` : `${h.weaponName} • ${h.ammo}/${h.maxAmmo} (RES ${h.reserveAmmo})`);

      // Phase 2A: Show AR Surface Anchor placement button ONLY in live CameraX/AR mode
      const arSurfBtn = root.querySelector('#hud-ar-surface') as HTMLElement | null;
      if (arSurfBtn) {
        arSurfBtn.style.display = h.isRoomScaleAr ? 'inline-flex' : 'none';
        arSurfBtn.textContent = h.arSurfaceLocked ? '📍 AR Locked' : '📍 Set AR Surface';
      }

      // v8.1.2: Controllable Military Drone (Solo Open World, Missions & Permitted Multiplayer)
      const droneCamBtn = root.querySelector('#hud-drone-cam') as HTMLElement | null;
      if (droneCamBtn) {
        droneCamBtn.style.display = h.canUseDroneCamera ? 'inline-flex' : 'none';
        droneCamBtn.textContent = h.droneCameraActive ? '↩ RECALL' : `🛸 DRONE ${h.droneBatteryPct}%`;
      }
      const droneOv = root.querySelector('#hud-drone-overlay') as HTMLElement | null;
      if (droneOv) {
        droneOv.style.display = h.droneCameraActive ? 'block' : 'none';
        if (h.droneCameraActive) {
          set('hud-drone-alt', `${h.droneAltitudeM.toFixed(1)}m`);
          set('hud-drone-bat', `${h.droneBatteryPct}%`);
          set('hud-drone-msl', `${h.droneMissiles}`);
          set('hud-drone-lock-txt', h.droneLockedTarget ? `🎯 LOCKED: ${h.droneLockedTarget}` : '🎯 NO HOSTILE LOCKED — TAP LOCK');
          set('btn-drone-zoom', h.droneCameraZoom2x ? '🔍 2x' : '🔍 1x');
        }
      }
      // Update dynamic availability of Extra Action Button 1 & 2 (hide/disable when action unavailable!)
      const extraMeta: Record<string, { label: string; available: boolean }> = {
        drone: { label: h.droneCameraActive ? '↩ RECALL' : '🛸 DRONE', available: h.canUseDroneCamera },
        flashlight: { label: '🔦 LIGHT', available: !h.spectator },
        medkit: { label: '🩹 MEDKIT', available: !h.spectator && h.hp < h.maxHp },
        grenade: { label: '💣 GRENADE', available: !h.spectator },
        reload: { label: '🔋 RELOAD', available: !h.spectator && !h.reloading },
        crouch: { label: h.crouching ? '🧍 STAND' : '🧎 CROUCH', available: !h.spectator },
        emote: { label: '🎭 EMOTE', available: !h.spectator },
        vehicle: { label: h.activeVehicleName ? '🚪 EXIT VEH' : '🚗 VEHICLE', available: Boolean(h.activeVehicleName || h.nearbyVehiclePrompt) },
        melee_swap: { label: '🔄 SWAP', available: !h.spectator },
      };
      const ex1Key = settings.extraAction1 || 'drone';
      const ex2Key = settings.extraAction2 || 'flashlight';
      for (const [id, key] of [['hud-extra-btn-1', ex1Key], ['hud-extra-btn-2', ex2Key]] as const) {
        const el = root.querySelector(`#${id}`) as HTMLButtonElement | null;
        if (!el) continue;
        const m = extraMeta[key] || extraMeta.flashlight;
        el.textContent = m.label;
        el.disabled = !m.available;
        el.style.opacity = m.available ? '1' : '0.38';
      }
      const compassEl = root.querySelector('#hud-compass') as HTMLElement | null;
      if (compassEl) {
        compassEl.style.display = h.droneCameraActive ? 'none' : 'inline-flex';
      }

      // Phase 6: Show magnified scope reticle overlay when aiming down 2x..8x optics
      const scopeEl = root.querySelector('#hud-scope-overlay') as HTMLElement | null;
      if (scopeEl) {
        const showScope = h.ads && h.activeOpticZoomFov <= 38 && !h.reloading && !h.spectator && !h.droneCameraActive;
        scopeEl.style.display = showScope ? 'block' : 'none';
        if (showScope) set('hud-scope-label', h.activeOpticName.toUpperCase());
      }

      // Phase 11: Spectator Bar when eliminated
      const specBar = root.querySelector('#hud-spectator-bar') as HTMLElement | null;
      if (specBar) {
        specBar.style.display = h.spectator ? 'flex' : 'none';
        if (h.spectatingName) set('hud-spec-name', h.spectatingName);
      }
      const fireCluster = root.querySelector('#hud-fire-cluster') as HTMLElement | null;
      if (fireCluster) fireCluster.style.display = h.spectator ? 'none' : 'flex';

      // Phase 12: Live All-Connected-Players Status Panel
      const playersPanel = root.querySelector('#hud-players-panel') as HTMLElement | null;
      if (playersPanel) {
        const teamColors: Record<string, string> = {
          alpha: '#10b981',
          omega: '#ff2e63',
          delta: '#facc15',
          bravo: '#38bdf8',
          echo: '#a855f7',
          foxtrot: '#f97316',
          ffa: '#cbd5e1',
          enemy: '#ff2e63',
        };
        playersPanel.innerHTML = (h.connectedPlayers || [])
          .slice(0, 6)
          .map((cp) => {
            const pct = Math.max(0, Math.min(100, Math.round((cp.hp / Math.max(1, cp.maxHp)) * 100)));
            const tc = teamColors[cp.team] || '#38bdf8';
            return `<div style="display:flex;align-items:center;gap:5px;font-size:9px;opacity:${cp.alive ? 1 : 0.45};">
              <span style="width:6px;height:6px;border-radius:50%;background:${tc};flex-shrink:0;"></span>
              <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${cp.isSelf ? '#00f0ff' : '#e2e8f0'};font-weight:${cp.isSelf ? 900 : 600};">${esc(cp.name)}</span>
              <span style="color:${cp.alive ? '#34d399' : '#f87171'};font-weight:800;">${cp.alive ? `❤️${cp.hp}` : 'DEAD'}</span>
              <div style="width:30px;height:4px;background:rgba(148,163,184,0.22);border-radius:2px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:${cp.alive ? tc : '#ef4444'};"></div></div>
            </div>`;
          })
          .join('');
      }

      // Compass, indoor/outdoor acoustics, swimming & Open World biome zone
      const cIdx = Math.round(h.headingDeg / 45) % 8;
      set('hud-compass-dir', `${cardinals[cIdx]} • ${String(h.headingDeg).padStart(3, '0')}°`);
      set('hud-acoustics', h.swimming ? '🏊 SWIMMING' : h.isOpenWorld ? 'OPEN WORLD' : h.isTacticalMap ? (h.indoor ? 'INDOOR ECHO' : 'OUTDOOR') : 'AR LIVE');

      const zSep = root.querySelector('#hud-zone-sep') as HTMLElement | null;
      const zEl = root.querySelector('#hud-zone-name') as HTMLElement | null;
      if (zSep && zEl) {
        const showZ = Boolean(h.isOpenWorld && h.zoneName);
        zSep.style.display = showZ ? 'inline' : 'none';
        zEl.style.display = showZ ? 'inline' : 'none';
        if (h.zoneName) zEl.textContent = h.zoneName;
      }

      const wBtn = root.querySelector('#hud-weather-btn') as HTMLElement | null;
      if (wBtn) {
        wBtn.style.display = h.isOpenWorld ? 'inline-flex' : 'none';
        if (h.weatherMode) wBtn.textContent = `🌦️ ${h.weatherMode.toUpperCase()}`;
      }

      const vHud = root.querySelector('#hud-vehicle-hud') as HTMLElement | null;
      if (vHud) {
        if (h.activeVehicleName) {
          vHud.style.display = 'inline-flex';
          vHud.textContent = `🚗 ${h.activeVehicleName} • ${h.activeVehicleSpeedKmh ?? 0} km/h • HP ${h.activeVehicleHpPct ?? 100}%`;
        } else {
          vHud.style.display = 'none';
        }
      }

      const vBtn = root.querySelector('#hud-vehicle-btn') as HTMLElement | null;
      if (vBtn) {
        if (h.nearbyVehiclePrompt) {
          vBtn.style.display = 'inline-flex';
          vBtn.textContent = h.activeVehicleName ? `🚪 ${h.nearbyVehiclePrompt}` : `🚗 ${h.nearbyVehiclePrompt}`;
        } else {
          vBtn.style.display = 'none';
        }
      }

      const iBtn = root.querySelector('#hud-interact-btn') as HTMLElement | null;
      if (iBtn) {
        if (h.nearbyInteractPrompt) {
          iBtn.style.display = 'inline-flex';
          iBtn.textContent = `⚡ ${h.nearbyInteractPrompt}`;
        } else {
          iBtn.style.display = 'none';
        }
      }

      // Update 10 discrete bottom-left Health segments & 6 Shield segments
      const activeHpSegs = Math.ceil((hpPct / 100) * 10);
      const hpSegClass = hpPct <= 30 ? 'crit' : hpPct <= 60 ? 'warn' : 'on';
      root.querySelectorAll('#hud-hp-segs .hp-seg').forEach((seg, idx) => {
        seg.className = idx < activeHpSegs ? `hp-seg ${hpSegClass}` : 'hp-seg';
      });
      const activeShdSegs = Math.ceil((h.shield / Math.max(1, h.maxShield)) * 6);
      root.querySelectorAll('#hud-shd-segs .shd-seg').forEach((seg, idx) => {
        seg.className = idx < activeShdSegs ? 'shd-seg on' : 'shd-seg';
      });

      // Floating target-locked enemy nameplate & mini HP bar (above targeted enemy, NEVER in center reticle)
      const etag = root.querySelector('#hud-enemy-tag') as HTMLElement | null;
      if (etag) {
        if (h.targetedEnemy) {
          etag.style.display = 'block';
          etag.style.left = `${h.targetedEnemy.screenX}%`;
          etag.style.top = `${h.targetedEnemy.screenY}%`;
          set('hud-enemy-name', h.targetedEnemy.name);
          set('hud-enemy-pct', `${h.targetedEnemy.hpPct}%`);
          const ehp = root.querySelector('#hud-enemy-hp') as HTMLElement | null;
          if (ehp) ehp.style.width = `${h.targetedEnemy.hpPct}%`;
          const esw = root.querySelector('#hud-enemy-shd-wrap') as HTMLElement | null;
          const esh = root.querySelector('#hud-enemy-shd') as HTMLElement | null;
          if (esw && esh) {
            esw.style.display = h.targetedEnemy.shieldPct > 0 ? 'block' : 'none';
            esh.style.width = `${h.targetedEnemy.shieldPct}%`;
          }
        } else {
          etag.style.display = 'none';
        }
      }

      const ts = root.querySelector('#hud-team-score') as HTMLElement | null;
      if (ts) {
        if (config.room || h.scoreAlpha > 0 || h.scoreOmega > 0) {
          ts.style.display = 'block';
          ts.textContent = `ALPHA ${h.scoreAlpha}  —  ${h.scoreOmega} OMEGA`;
        } else ts.style.display = 'none';
      }

      // 3-slot weapon indicator highlight (hide slot 3 when no distinct special weapon is equipped)
      (['primary', 'secondary', 'special'] as const).forEach((sl, idx) => {
        const el = root.querySelector(`#slot-${sl}`) as HTMLElement | null;
        if (el) {
          if (sl === 'special' && h.slotNames.special === h.slotNames.secondary) {
            el.style.display = 'none';
          } else {
            el.style.display = 'inline-flex';
            el.classList.toggle('active', h.activeSlot === sl);
            el.textContent = `${idx + 1}: ${h.slotNames[sl].split(' ')[0]}`;
          }
        }
      });

      const joyEl = root.querySelector('#hud-joystick') as HTMLElement | null;
      if (joyEl) joyEl.style.display = !h.isRoomScaleAr && (h.isTacticalMap || h.isOpenWorld) && !h.spectator ? 'block' : 'none';
      root.querySelector('#hud-ads')?.classList.toggle('active', h.ads);
      root.querySelector('#hud-crouch')?.classList.toggle('active', h.crouching);
      root.querySelector('#hud-sprint')?.classList.toggle('active', h.sprinting);

      const camFb = root.querySelector('#hud-cam-fallback') as HTMLElement | null;
      if (camFb) camFb.style.display = h.cameraFailed && !config.forceNonAr ? 'flex' : 'none';

      // Dynamic combat event banner
      const evEl = root.querySelector('#hud-event-banner') as HTMLElement | null;
      if (evEl) {
        if (h.dynamicEventBanner) {
          evEl.style.display = 'inline-flex';
          evEl.textContent = `⚡ ${h.dynamicEventBanner}`;
        } else {
          evEl.style.display = 'none';
        }
      }

      // 2D Tactical Radar blips + Expandable Full Map blips
      const blipHtml = h.radarBlips
        .map((b) => {
          const left = Math.max(8, Math.min(92, 50 + b.x * 42));
          const top = Math.max(8, Math.min(92, 50 + b.z * 42));
          const sz = b.isBoss ? 8 : 5;
          return `<span style="position:absolute;left:${left.toFixed(1)}%;top:${top.toFixed(1)}%;width:${sz}px;height:${sz}px;border-radius:50%;background:${b.color};transform:translate(-50%,-50%);box-shadow:0 0 6px ${b.color};"></span>`;
        })
        .join('');
      const blipsEl = root.querySelector('#hud-radar-blips');
      if (blipsEl) blipsEl.innerHTML = blipHtml;
      const fullBlipsEl = root.querySelector('#hud-fullmap-blips');
      if (fullBlipsEl) fullBlipsEl.innerHTML = blipHtml;

      const hitx = root.querySelector('#hud-hitx');
      if (hitx) hitx.setAttribute('opacity', h.hitMarker === 'none' ? '0' : '1');
      const hzEl = root.querySelector('#hud-hitzone') as HTMLElement | null;
      if (hzEl) {
        if (h.hitZoneLabel) {
          hzEl.style.display = 'block';
          hzEl.textContent = h.hitZoneLabel;
          hzEl.style.color = h.hitZoneLabel.includes('HEAD') || h.hitZoneLabel.includes('CORE') ? '#facc15' : '#38bdf8';
        } else {
          hzEl.style.display = 'none';
        }
      }

      const spEl = root.querySelector('#hud-spawn-prot') as HTMLElement | null;
      if (spEl) {
        if (h.respawnSec) {
          spEl.style.display = 'inline-flex';
          spEl.textContent = `⏱️ RESPAWNING IN ${h.respawnSec}s`;
        } else if (h.spawnProtected) {
          spEl.style.display = 'inline-flex';
          spEl.textContent = '🛡️ SPAWN PROTECTION';
        } else {
          spEl.style.display = 'none';
        }
      }

      const mpCoinEl = root.querySelector('#hud-mp-coin-alert') as HTMLElement | null;
      if (mpCoinEl) {
        if (h.mpCoinAlert) {
          mpCoinEl.style.display = 'inline-flex';
          mpCoinEl.textContent = h.mpCoinAlert;
        } else {
          mpCoinEl.style.display = 'none';
        }
      }

      const revBtn = root.querySelector('#hud-revive-btn') as HTMLElement | null;
      if (revBtn) {
        revBtn.style.display = h.nearbyRevivePrompt ? 'inline-flex' : 'none';
      }

      const vig = root.querySelector('#hud-vignette') as HTMLElement | null;
      if (vig) {
        vig.style.boxShadow = h.damageFlash ? 'inset 0 0 65px rgba(255,46,99,0.75)' : 'none';
        vig.style.background = h.flashbangActive ? 'rgba(255,255,255,0.45)' : 'transparent';
      }

      const bossBox = root.querySelector('#hud-boss-bar') as HTMLElement | null;
      if (bossBox) {
        if (h.bossName) {
          bossBox.style.display = 'flex';
          set('hud-boss-name', `👑 ${h.bossName}`);
          set('hud-boss-phase', `PHASE ${h.bossPhase || 1}/3`);
          const bh = root.querySelector('#hud-boss-hp') as HTMLElement | null;
          if (bh) bh.style.width = `${h.bossHpPct ?? 0}%`;
          const bs = root.querySelector('#hud-boss-shd') as HTMLElement | null;
          if (bs) bs.style.width = `${h.bossShieldPct ?? 0}%`;
        } else bossBox.style.display = 'none';
      }

      const kf = root.querySelector('#hud-killfeed');
      if (kf) kf.innerHTML = h.killFeed.map((l) => `<div>${esc(l)}</div>`).join('');

      const eff = root.querySelector('#hud-effects');
      if (eff) eff.innerHTML = h.activeEffects.map((e) => `<span class="pill">${esc(e)}</span>`).join('');

      for (const id of [tactDef.id, grenDef.id]) {
        const cdEl = root.querySelector(`#ab-cd-${id}`) as HTMLElement | null;
        const cd = h.abilityCooldowns[id] || 0;
        if (cdEl) { cdEl.style.display = cd > 0 ? 'flex' : 'none'; cdEl.textContent = `${cd}s`; }
        set(`ab-ch-${id}`, `x${h.abilityCharges[id] ?? 0}`);
      }
    },
    wrappedOnComplete
  );

  engine.start();

  // Phase 2A, 11, 13, 18 & v8.0.0 Interactive HUD Bindings
  root.querySelector('#hud-ar-surface')?.addEventListener('click', () => {
    engine.placeArSurfaceAnchor();
    showToast('AR Surface Anchor locked in front of camera!');
  });
  root.querySelector('#hud-revive-btn')?.addEventListener('click', () => {
    engine.reviveNearbyTeammate();
  });
  const emoteWheelEl = root.querySelector('#hud-emote-wheel') as HTMLElement | null;
  root.querySelector('#hud-emote-btn')?.addEventListener('click', () => {
    if (!emoteWheelEl) return;
    emoteWheelEl.style.display = emoteWheelEl.style.display === 'grid' ? 'none' : 'grid';
  });
  root.querySelectorAll<HTMLElement>('[data-game-emote]').forEach((b) =>
    b.addEventListener('click', () => {
      const emId = b.getAttribute('data-game-emote') as EmoteId;
      engine.triggerGameplayEmote(emId);
      if (emoteWheelEl) emoteWheelEl.style.display = 'none';
    })
  );
  root.querySelector('#btn-spec-prev')?.addEventListener('click', () => engine.spectateCycle(-1));
  root.querySelector('#btn-spec-next')?.addEventListener('click', () => engine.spectateCycle(1));
  root.querySelectorAll<HTMLElement>('[data-radio]').forEach((b) =>
    b.addEventListener('click', () => {
      engine.triggerRadioCallout(b.getAttribute('data-radio') as import('../audio/SoundEngine').VoiceCalloutId);
    })
  );
  const mapModal = root.querySelector('#hud-map-modal') as HTMLElement | null;
  root.querySelector('#hud-radar')?.addEventListener('click', () => {
    if (mapModal) mapModal.style.display = 'flex';
  });
  root.querySelector('#btn-close-map')?.addEventListener('click', () => {
    if (mapModal) mapModal.style.display = 'none';
  });
  root.querySelector('#hud-radar-mode')?.addEventListener('click', () => {
    const next = !backend.getSettings().minimapNorthUp;
    backend.updateSettings({ minimapNorthUp: next });
    const btn = root.querySelector('#hud-radar-mode');
    if (btn) btn.textContent = next ? '🧭 N-UP' : '🔄 ROT';
    showToast(next ? 'Minimap: North-Up Fixed' : 'Minimap: Rotating with Heading');
  });

  // WebRTC Voice Chat live HUD bindings (requests mic ONLY when user taps Voice button!)
  const updateVoiceUi = () => {
    const vst = voiceChat.getStatus();
    const vBtn = root.querySelector('#hud-voice-btn') as HTMLElement | null;
    const pttBtn = root.querySelector('#hud-ptt-btn') as HTMLElement | null;
    const peersPill = root.querySelector('#hud-voice-peers') as HTMLElement | null;
    if (vBtn) {
      vBtn.textContent = vst.mode === 'muted' ? '🎤 OFF' : vst.mode === 'ptt' ? '🎙️ PTT' : '🔊 OPEN';
      vBtn.className = `btn btn-sm ${vst.micActive ? 'btn-emerald' : vst.mode === 'muted' ? 'btn-ghost' : 'btn-primary'} hud-interactive`;
    }
    if (pttBtn) {
      pttBtn.style.display = vst.mode === 'ptt' ? 'inline-flex' : 'none';
      pttBtn.textContent = vst.pttPressed ? '🔴 TALKING (RELEASE)' : `🎙️ HOLD TO TALK (${vst.route.toUpperCase()})`;
    }
    if (peersPill) {
      const spk = vst.speakingPeers.length;
      if (vst.mode !== 'muted') {
        peersPill.style.display = 'inline-flex';
        peersPill.textContent = spk > 0 ? `🔊 ${spk} SPEAKING` : vst.localSpeaking ? '🎙️ TX LIVE' : `🎤 ${vst.connectedPeers.length} PEERS`;
      } else {
        peersPill.style.display = 'none';
      }
    }
  };
  const unsubVoice = voiceChat.subscribe(updateVoiceUi);
  updateVoiceUi();

  root.querySelector('#hud-voice-btn')?.addEventListener('click', async () => {
    const cur = voiceChat.getStatus().mode;
    const next = cur === 'muted' ? 'ptt' : cur === 'ptt' ? 'open' : 'muted';
    const res = await voiceChat.setMode(next);
    if (!res.ok) {
      showToast(res.error || 'Microphone permission denied — Voice Chat remains muted.');
    } else {
      showToast(next === 'muted' ? 'Voice Chat Muted' : next === 'ptt' ? 'Voice Chat: Push-to-Talk Active (WebRTC)' : 'Voice Chat: Open Mic Active (WebRTC)');
    }
    updateVoiceUi();
  });

  const pttEl = root.querySelector('#hud-ptt-btn');
  pttEl?.addEventListener('pointerdown', (e) => { e.preventDefault(); voiceChat.setPushToTalk(true); });
  pttEl?.addEventListener('pointerup', () => voiceChat.setPushToTalk(false));
  pttEl?.addEventListener('pointercancel', () => voiceChat.setPushToTalk(false));
  pttEl?.addEventListener('pointerleave', () => voiceChat.setPushToTalk(false));

  // FP/TP Camera Toggle + Controllable Military Drone (Deploy/Alt/Lock/Strike/Recall) + Extra Action Buttons + Opt-In MP Friend Cam
  const toggleDroneCamUi = () => {
    const active = engine.toggleDroneCamera();
    showToast(active ? '🛸 Military Drone Deployed — Fly, Lock Hostile & Strike!' : '↩ Drone Recalled to Operator');
  };
  root.querySelector('#hud-drone-cam')?.addEventListener('click', toggleDroneCamUi);
  root.querySelector('#btn-drone-exit')?.addEventListener('click', () => {
    engine.recallDrone();
    showToast('↩ Drone Recalled — Recharging');
  });
  root.querySelector('#btn-drone-zoom')?.addEventListener('click', () => engine.toggleDroneCameraZoom());
  root.querySelector('#btn-drone-lock')?.addEventListener('click', () => engine.cycleDroneTarget());
  root.querySelector('#btn-drone-strike')?.addEventListener('click', () => engine.fireDroneStrike());
  const bindAltHold = (sel: string, dir: -1 | 1) => {
    const el = root.querySelector(sel);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); engine.setDroneAltitudeInput(dir); });
    const stop = () => engine.setDroneAltitudeInput(0);
    el.addEventListener('pointerup', stop);
    el.addEventListener('pointercancel', stop);
    el.addEventListener('pointerleave', stop);
  };
  bindAltHold('#btn-drone-up', 1);
  bindAltHold('#btn-drone-down', -1);

  const executeExtraAction = (actionKey: string) => {
    soundEngine.playUiClick();
    if (actionKey === 'drone') {
      toggleDroneCamUi();
    } else if (actionKey === 'flashlight') {
      const on = engine.toggleFlashlight();
      const flBtn = root.querySelector('#hud-flashlight-btn');
      if (flBtn) flBtn.textContent = on ? '🔦 ON' : '🔦 OFF';
      showToast(on ? '🔦 Tactical Flashlight ON' : '🔦 Tactical Flashlight OFF');
    } else if (actionKey === 'medkit') {
      engine.triggerAbility('repair_module');
    } else if (actionKey === 'grenade') {
      engine.triggerAbility(grenDef.id);
    } else if (actionKey === 'reload') {
      engine.triggerReload();
    } else if (actionKey === 'crouch') {
      engine.toggleCrouch();
    } else if (actionKey === 'emote') {
      const ew = root.querySelector('#hud-emote-wheel') as HTMLElement | null;
      if (ew) ew.style.display = ew.style.display === 'none' ? 'grid' : 'none';
    } else if (actionKey === 'vehicle') {
      engine.toggleVehicle();
    } else if (actionKey === 'melee_swap') {
      engine.swapWeapon();
    }
  };
  root.querySelector('#hud-extra-btn-1')?.addEventListener('click', () => executeExtraAction(settings.extraAction1 || 'drone'));
  root.querySelector('#hud-extra-btn-2')?.addEventListener('click', () => executeExtraAction(settings.extraAction2 || 'flashlight'));

  // Opt-In Friend Camera Control for Multiplayer (strictly opt-in, never silently activated, separate from Drone Cam)
  let friendCamStream: MediaStream | null = null;
  root.querySelector('#hud-friend-cam-btn')?.addEventListener('click', async () => {
    const camBtn = root.querySelector('#hud-friend-cam-btn') as HTMLElement | null;
    if (friendCamStream) {
      friendCamStream.getTracks().forEach((t) => t.stop());
      friendCamStream = null;
      if (camBtn) {
        camBtn.textContent = '📹 CAM OFF';
        camBtn.className = 'btn btn-sm btn-ghost hud-interactive';
      }
      showToast('📹 Friend Camera turned OFF');
      return;
    }
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera unavailable on this browser');
      friendCamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 240 }, audio: false });
      if (camBtn) {
        camBtn.textContent = '🔴 CAM LIVE';
        camBtn.className = 'btn btn-sm btn-emerald hud-interactive';
      }
      showToast('📹 Opt-in Friend Camera Active (Tap again to stop)');
    } catch {
      showToast('Camera permission denied or unavailable — Friend Cam remains OFF.');
    }
  });
  root.querySelector('#hud-cam-toggle')?.addEventListener('click', () => {
    const m = engine.toggleCameraMode();
    showToast(m === 'tp' ? 'Third-Person Full-Body Operator View (TP)' : 'First-Person Tactical View (FP)');
  });
  root.querySelector('#hud-weather-btn')?.addEventListener('click', () => {
    engine.cycleOpenWorldWeather();
  });
  root.querySelector('#hud-vehicle-btn')?.addEventListener('click', () => {
    engine.toggleVehicle();
  });
  root.querySelector('#hud-interact-btn')?.addEventListener('click', () => {
    engine.interactWorld();
  });

  // Virtual FPS Joystick pointer handling (multi-touch safe via pointerId)
  const joy = root.querySelector('#hud-joystick') as HTMLElement | null;
  const knob = root.querySelector('#hud-joystick-knob') as HTMLElement | null;
  let joyPointerId: number | null = null;
  const updateJoystick = (clientX: number, clientY: number) => {
    if (!joy || !knob) return;
    const rect = joy.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR && dist > 0) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    engine.setMoveInput(dx / maxR, -dy / maxR);
  };
  const resetJoystick = () => {
    joyPointerId = null;
    if (knob) knob.style.transform = 'translate(0px, 0px)';
    engine.setMoveInput(0, 0);
  };
  joy?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    joyPointerId = e.pointerId;
    joy.setPointerCapture?.(e.pointerId);
    updateJoystick(e.clientX, e.clientY);
  });
  joy?.addEventListener('pointermove', (e) => {
    if (joyPointerId !== e.pointerId) return;
    e.preventDefault();
    updateJoystick(e.clientX, e.clientY);
  });
  joy?.addEventListener('pointerup', (e) => { if (joyPointerId === e.pointerId) resetJoystick(); });
  joy?.addEventListener('pointercancel', (e) => { if (joyPointerId === e.pointerId) resetJoystick(); });

  // Strict per-pointerId multi-touch isolation on Fire button + PUBG/CODM drag-to-aim while firing!
  const bindFireBtn = (el: Element | null) => {
    if (!el) return;
    let firePtrId: number | null = null;
    let lastFireX = 0;
    let lastFireY = 0;
    el.addEventListener('pointerdown', (e) => {
      const pe = e as PointerEvent;
      pe.preventDefault();
      pe.stopPropagation();
      soundEngine.unlock();
      firePtrId = pe.pointerId;
      lastFireX = pe.clientX;
      lastFireY = pe.clientY;
      (el as HTMLElement).setPointerCapture?.(pe.pointerId);
      engine.setFiringHeld(true);
    });
    el.addEventListener('pointermove', (e) => {
      const pe = e as PointerEvent;
      if (firePtrId === null || pe.pointerId !== firePtrId) return;
      const dx = pe.clientX - lastFireX;
      const dy = pe.clientY - lastFireY;
      lastFireX = pe.clientX;
      lastFireY = pe.clientY;
      engine.applyLookDelta(dx, dy);
    });
    const endFire = (e: Event) => {
      const pe = e as PointerEvent;
      if (firePtrId !== null && pe.pointerId !== undefined && pe.pointerId !== firePtrId) return;
      firePtrId = null;
      engine.setFiringHeld(false);
    };
    el.addEventListener('pointerup', endFire);
    el.addEventListener('pointercancel', endFire);
  };
  bindFireBtn(root.querySelector('#hud-fire'));
  bindFireBtn(root.querySelector('#hud-fire-claw'));

  root.querySelector('#hud-jump')?.addEventListener('click', () => engine.triggerJump());
  root.querySelector('#hud-jump-claw')?.addEventListener('click', () => engine.triggerJump());
  root.querySelector('#hud-ads')?.addEventListener('click', () => engine.toggleAds());
  root.querySelector('#hud-ads-claw')?.addEventListener('click', () => engine.toggleAds());
  root.querySelector('#hud-crouch')?.addEventListener('click', () => engine.toggleCrouch());
  root.querySelector('#hud-sprint')?.addEventListener('click', () => engine.toggleSprint());
  root.querySelector('#hud-reload')?.addEventListener('click', () => engine.triggerReload());
  root.querySelector('#hud-swap')?.addEventListener('click', () => engine.swapWeapon());
  root.querySelectorAll<HTMLElement>('[data-wslot]').forEach((b) =>
    b.addEventListener('click', () => engine.selectWeaponSlot(b.getAttribute('data-wslot') as 'primary' | 'secondary' | 'special'))
  );
  root.querySelector('#hud-cal')?.addEventListener('click', () => { engine.recenterArOrigin(); showToast('AR 6DoF Anchor & Horizon Recentered!'); });
  root.querySelector('#hud-flashlight-btn')?.addEventListener('click', () => {
    const isOn = engine.toggleFlashlight();
    const btn = root.querySelector('#hud-flashlight-btn');
    if (btn) btn.textContent = isOn ? '🔦 ON' : '🔦 OFF';
    showToast(isOn ? '🔦 Tactical Flashlight ON' : '🔦 Tactical Flashlight OFF');
  });
  root.querySelector('#btn-retry-cam')?.addEventListener('click', async () => {
    const ok = await engine.retryCamera();
    showToast(ok ? 'Live Rear Camera AR Activated!' : 'Camera permission denied — staying in Non-AR Tactical Map.');
  });
  root.querySelectorAll<HTMLElement>('[data-ab]').forEach((b) => b.addEventListener('click', () => engine.triggerAbility(b.getAttribute('data-ab') as AbilityId)));

  // Pause overlay & Quit confirmation
  const pauseModal = root.querySelector('#hud-pause-modal') as HTMLElement | null;
  const pauseMain = root.querySelector('#pause-main-actions') as HTMLElement | null;
  const pauseQuit = root.querySelector('#pause-quit-confirm') as HTMLElement | null;
  let mutedLocal = settings.masterVolume === 0;

  const openPause = () => {
    engine.setPaused(true);
    if (pauseModal) pauseModal.style.display = 'flex';
    if (pauseMain) pauseMain.style.display = 'flex';
    if (pauseQuit) pauseQuit.style.display = 'none';
  };
  const closePause = () => {
    if (pauseModal) pauseModal.style.display = 'none';
    engine.setPaused(false);
  };

  root.querySelector('#hud-pause')?.addEventListener('click', openPause);
  root.querySelector('#btn-pause-resume')?.addEventListener('click', closePause);
  root.querySelector('#btn-pause-cam')?.addEventListener('click', () => {
    const m = engine.toggleCameraMode();
    showToast(`Switched to ${m === 'tp' ? 'Third-Person (TP)' : 'First-Person (FP)'} camera.`);
    closePause();
  });
  root.querySelector('#btn-pause-cal')?.addEventListener('click', () => {
    engine.recenterArOrigin();
    showToast('AR 6DoF Anchor Recentered!');
    closePause();
  });
  root.querySelector('#btn-pause-mute')?.addEventListener('click', () => {
    mutedLocal = !mutedLocal;
    soundEngine.configure(mutedLocal ? 0 : settings.masterVolume || 0.85, settings.sfxVolume, settings.musicVolume, settings.voiceVolume);
    showToast(mutedLocal ? 'Audio Muted' : 'Audio Unmuted');
  });
  root.querySelector('#btn-pause-quit-ask')?.addEventListener('click', () => {
    if (pauseMain) pauseMain.style.display = 'none';
    if (pauseQuit) pauseQuit.style.display = 'flex';
  });
  root.querySelector('#btn-quit-cancel')?.addEventListener('click', () => {
    if (pauseQuit) pauseQuit.style.display = 'none';
    if (pauseMain) pauseMain.style.display = 'flex';
  });
  root.querySelector('#btn-quit-confirm')?.addEventListener('click', () => {
    if (pauseModal) pauseModal.style.display = 'none';
    if (friendCamStream) {
      friendCamStream.getTracks().forEach((t) => t.stop());
      friendCamStream = null;
    }
    unsubVoice();
    voiceChat.stopAll();
    engine.setPaused(false);
    engine.finishEarly();
  });

  return engine;
}
