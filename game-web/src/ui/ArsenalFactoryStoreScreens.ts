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
import { ThreeAREngine, type HudSnapshot3D, type MatchSummaryPayload3D } from '../three/ThreeAREngine';
import { ThreeWeaponInspector } from '../three/ThreeWeaponInspector';
import type {
  AbilityId,
  CharacterId,
  CompanionId,
  CurrencyType,
  GrenadeId,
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
// 1. ARMY SCREEN — Exact 3-Slot Arsenal:
//    Slot 1 Primary (Pistols) | Slot 2 Secondary (Rifles/SMGs/Snipers/Shotguns/LMGs)
//    Slot 3 Tertiary (Grenades & Tactical Equipment with 3D Preview) | Character | Loadouts
// ============================================================================
export function renderArmyScreen(root: HTMLElement, actions: AppActions): () => void {
  let tab: 'primary' | 'secondary' | 'tertiary' | 'character' | 'loadouts' = 'primary';
  let previewWeaponId: WeaponId = backend.getActiveLoadout().primary || 'glock_17';
  let previewEquipId: AbilityId = backend.getActiveLoadout().grenade || 'frag_grenade';
  let inspector: ThreeWeaponInspector | null = null;

  const disposeInspector = () => {
    inspector?.dispose();
    inspector = null;
  };

  const draw = () => {
    disposeInspector();
    const prof = backend.getProfile()!;
    const state = backend.getState();
    const lo = backend.getActiveLoadout();
    const previewDef = getWeaponById(previewWeaponId);
    const previewStats = backend.getWeaponStats(previewWeaponId);
    const previewEquipDef = EQUIPMENT.find((e) => e.id === previewEquipId) || EQUIPMENT[0];
    const ownedCount = state.inventory.filter((i) => i.item_type === 'primary' || i.item_type === 'secondary').length;

    const show3DViewport = tab === 'primary' || tab === 'secondary' || tab === 'tertiary';

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('ARMY • 3D Tactical Arsenal')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'primary' ? 'active' : ''}" data-atab="primary">1. Pistols</button>
            <button class="tab ${tab === 'secondary' ? 'active' : ''}" data-atab="secondary">2. Main Guns</button>
            <button class="tab ${tab === 'tertiary' ? 'active' : ''}" data-atab="tertiary">3. Grenades &amp; Gear</button>
            <button class="tab ${tab === 'character' ? 'active' : ''}" data-atab="character">Operator</button>
            <button class="tab ${tab === 'loadouts' ? 'active' : ''}" data-atab="loadouts">Loadouts</button>
          </div>

          ${
            show3DViewport
              ? `
              <div class="card card-neon" style="padding:10px;">
                <div class="row-between" style="margin-bottom:4px;">
                  <div>
                    <b style="font-size:15px;color:${RARITY_META[tab === 'tertiary' ? previewEquipDef.rarity : previewDef.rarity].color};">${esc(tab === 'tertiary' ? previewEquipDef.name : previewDef.name)}</b>
                    <span style="margin-left:6px;">${rarityBadge(tab === 'tertiary' ? previewEquipDef.rarity : previewDef.rarity)}</span>
                  </div>
                  ${
                    tab === 'tertiary'
                      ? `<span class="pill pill-gold">${previewEquipDef.icon} ${previewEquipDef.kind.toUpperCase()}</span>`
                      : `<div class="row" style="gap:5px;">
                          <button id="btn-test-fire-3d" class="btn btn-sm btn-danger" style="min-height:30px;">🔥 Fire</button>
                          <button id="btn-test-reload-3d" class="btn btn-sm btn-gold" style="min-height:30px;">🔋 Reload</button>
                        </div>`
                  }
                </div>
                <div style="position:relative;height:185px;border-radius:12px;background:radial-gradient(circle,#122444 0%,#060b18 80%);overflow:hidden;border:1px solid rgba(0,240,255,0.22);">
                  <canvas id="army-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
                  <div style="position:absolute;bottom:6px;left:8px;font-size:10px;color:#94a3b8;">↔ Drag to rotate 360° 3D model</div>
                  <div style="position:absolute;bottom:6px;right:8px;font-size:10px;color:#00f0ff;">${tab === 'tertiary' ? `Equipment: ${EQUIPMENT.length} Models` : `Arsenal: ${ownedCount}/${WEAPONS.length}`}</div>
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
                      </div>`
                }
              </div>
            `
              : ''
          }

          ${
            tab === 'primary' || tab === 'secondary'
              ? WEAPONS.filter((w) => w.slot === tab)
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
                            <button class="btn btn-sm btn-ghost" data-nav="factory">🏭 Skins</button>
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
                <div class="card card-neon">
                  <div style="position:relative;height:148px;border-radius:12px;overflow:hidden;margin-bottom:10px;border:1px solid rgba(212,166,74,0.4);background:linear-gradient(90deg,rgba(4,8,18,0.86) 0%,rgba(4,8,18,0.28) 65%), url('${prof.operator_gender === 'female' ? 'art/char_valkyrie_showcase.jpg' : 'art/char_vanguard_showcase.jpg'}') center/cover no-repeat;display:flex;flex-direction:column;justify-content:flex-end;padding:12px;">
                    <div style="font-size:10px;letter-spacing:1.6px;color:#facc15;font-weight:900;">${prof.operator_gender === 'female' ? 'VALKYRIE SPEC-OPS UNIT' : 'VANGUARD STRIKE UNIT'}</div>
                    <div style="font-size:16px;font-weight:900;color:#fff;">3D OPERATOR SHOWCASE &bull; 27 OUTFIT &amp; GEAR STYLES</div>
                  </div>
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
                      <label>Tactical Backpack</label>
                      <select class="select" id="arm-pack">
                        ${BACKPACK_SKINS.map((bp) => `<option value="${bp.id}" ${(prof.backpack_skin || 'assault_pack') === bp.id ? 'selected' : ''}>${esc(bp.name)}${bp.cost > 0 && !backend.isItemUnlocked('backpack', bp.id) ? ` (${formatPrice(bp.cost, bp.currency)})` : ''}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                </div>
                <div class="card">
                  <div class="card-title">🪖 3D Military Operators</div>
                  ${CHARACTERS.map((ch) => {
                    const unlocked = ch.unlockCost === 0 || backend.isItemUnlocked('character', ch.id);
                    const active = prof.character_id === ch.id;
                    return `
                      <div class="card" style="background:rgba(6,11,24,0.85);border-color:${active ? ch.visorColor : 'rgba(148,163,184,0.16)'};">
                        <div class="row-between">
                          <div><b style="color:${ch.visorColor};">${esc(ch.name)}</b> <span style="font-size:11px;color:#94a3b8;">(${esc(ch.callsign)})</span></div>
                          ${rarityBadge(ch.rarity)}
                        </div>
                        <div style="font-size:12px;color:#cbd5e1;margin:4px 0;">${esc(ch.description)}</div>
                        <div style="font-size:11px;color:#34d399;margin-bottom:8px;">Perk: ${esc(ch.bonusText)}</div>
                        ${
                          unlocked
                            ? `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'} btn-block" data-eq-char="${ch.id}">${active ? '✓ Active 3D Character' : 'Select Operator'}</button>`
                            : `<button class="btn btn-sm btn-gold btn-block" data-buy-char="${ch.id}">🔓 Unlock (${formatPrice(ch.unlockCost, ch.currency)})</button>`
                        }
                      </div>
                    `;
                  }).join('')}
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
          inspector = new ThreeWeaponInspector(c, previewWeaponId, backend.getWeaponCustomization(previewWeaponId));
          if (tab === 'tertiary') {
            inspector.setEquipment(previewEquipId);
          }
        } catch {
          // ignore WebGL error in headless
        }
      }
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
    }

    root.querySelectorAll<HTMLElement>('[data-atab]').forEach((b) =>
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-atab') as typeof tab;
        if (tab === 'primary') previewWeaponId = lo.primary;
        if (tab === 'secondary') previewWeaponId = lo.secondary;
        if (tab === 'tertiary') previewEquipId = lo.grenade;
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-preview-w]').forEach((b) =>
      b.addEventListener('click', () => {
        previewWeaponId = b.getAttribute('data-preview-w') as WeaponId;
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
    root.querySelectorAll<HTMLElement>('[data-eq-char]').forEach((b) =>
      b.addEventListener('click', async () => {
        const cid = b.getAttribute('data-eq-char') as CharacterId;
        backend.updateActiveLoadout({ character: cid });
        await backend.updateProfile({ character_id: cid });
        showToast('3D Character equipped!');
        draw();
      })
    );
    root.querySelectorAll<HTMLElement>('[data-buy-char]').forEach((b) =>
      b.addEventListener('click', async () => {
        const ch = CHARACTERS.find((x) => x.id === b.getAttribute('data-buy-char'));
        if (!ch) return;
        const res = await backend.purchaseItem({ type: 'character', id: ch.id, name: ch.name, rarity: ch.rarity, cost: ch.unlockCost, currency: ch.currency });
        showToast(res.ok ? `${ch.name} unlocked!` : res.error || 'Insufficient balance');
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
// 2. FACTORY — 3D WEAPON & SKIN WORKSHOP
// ============================================================================
export function renderFactoryScreen(root: HTMLElement, actions: AppActions): () => void {
  const unlockedWeapons = WEAPONS.filter((w) => backend.isItemUnlocked(w.slot, w.id));
  let selectedWeapon: WeaponId = unlockedWeapons[0]?.id || 'viper_pistol';
  let inspector: ThreeWeaponInspector | null = null;

  const dispose = () => { inspector?.dispose(); inspector = null; };

  const draw = () => {
    dispose();
    const prof = backend.getProfile()!;
    const cust = backend.getWeaponCustomization(selectedWeapon);
    const wDef = getWeaponById(selectedWeapon);

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('FACTORY • 3D Skin Workshop')}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px;">
            <div class="row-between" style="margin-bottom:6px;">
              <select class="select" id="fac-weapon" style="flex:1;min-height:36px;">
                ${unlockedWeapons.map((w) => `<option value="${w.id}" ${w.id === selectedWeapon ? 'selected' : ''}>${esc(w.name)} (${w.slot.toUpperCase()})</option>`).join('')}
              </select>
              <button id="fac-fire" class="btn btn-sm btn-danger">🔥 Fire</button>
              <button id="fac-reload" class="btn btn-sm btn-gold">🔋 Reload</button>
            </div>
            <div style="height:200px;border-radius:12px;background:radial-gradient(circle,#162a4d 0%,#050915 80%);border:1px solid rgba(0,240,255,0.28);overflow:hidden;">
              <canvas id="factory-3d-canvas" style="width:100%;height:100%;display:block;"></canvas>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🎨 3D Weapon Skins &amp; Material Finishes</div>
            <div class="row wrap" style="margin-bottom:10px;">
              ${WEAPON_SKINS.map((sk) => {
                const owned = sk.cost === 0 || backend.isItemUnlocked('weapon_skin', sk.id);
                const active = cust.skinId === sk.id;
                return `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'}" style="border-color:${sk.energy};" data-fskin="${sk.id}">${owned ? '' : '🔒 '}${esc(sk.name)} ${owned ? '' : `(${formatPrice(sk.cost, sk.currency)})`}</button>`;
              }).join('')}
            </div>

            <div class="grid-2" style="margin-bottom:10px;">
              <div class="field"><label>Custom Chassis Colour</label><input type="color" id="fac-body-col" value="${cust.primaryColor}" style="width:100%;height:38px;border-radius:8px;border:none;" /></div>
              <div class="field"><label>Accent / Optic Glow Colour</label><input type="color" id="fac-en-col" value="${cust.energyColor}" style="width:100%;height:38px;border-radius:8px;border:none;" /></div>
            </div>

            <div class="field">
              <label>3D Material &amp; Animated Finish</label>
              <select class="select" id="fac-finish">
                <option value="none" ${cust.animatedFinish === 'none' ? 'selected' : ''}>Matte Black Tactical Alloy</option>
                <option value="carbon_weave" ${cust.animatedFinish === 'carbon_weave' ? 'selected' : ''}>Carbon Fiber Weave</option>
                <option value="gold_metallic" ${cust.animatedFinish === 'gold_metallic' ? 'selected' : ''}>24K Brushed Gold Metallic</option>
                <option value="camo_desert" ${cust.animatedFinish === 'camo_desert' ? 'selected' : ''}>Desert Tan Camouflage</option>
                <option value="camo_arctic" ${cust.animatedFinish === 'camo_arctic' ? 'selected' : ''}>Arctic White Camouflage</option>
                <option value="camo_woodland" ${cust.animatedFinish === 'camo_woodland' ? 'selected' : ''}>Woodland Tactical Camo</option>
                <option value="plasma_pulse" ${cust.animatedFinish === 'plasma_pulse' ? 'selected' : ''}>Animated Plasma Pulse</option>
                <option value="holo_grid" ${cust.animatedFinish === 'holo_grid' ? 'selected' : ''}>Holographic Cyber Grid</option>
                <option value="solar_flux" ${cust.animatedFinish === 'solar_flux' ? 'selected' : ''}>Solar Flux Thermal Shift</option>
              </select>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🔧 3D Visual Attachments (🪙 180 SC unlock)</div>
            <div class="row wrap">
              <button class="btn btn-sm ${cust.optics ? 'btn-primary' : 'btn-ghost'}" data-fatt="optics">🔭 Holo Optics Scope ${cust.optics ? '✓' : ''}</button>
              <button class="btn btn-sm ${cust.energyCore ? 'btn-primary' : 'btn-ghost'}" data-fatt="energyCore">🔋 Tactical Rail Module ${cust.energyCore ? '✓' : ''}</button>
              <button class="btn btn-sm ${cust.coolingVent ? 'btn-primary' : 'btn-ghost'}" data-fatt="coolingVent">❄️ Barrel Shroud / Vents ${cust.coolingVent ? '✓' : ''}</button>
            </div>
          </div>

          <div class="card">
            <div class="card-title">🤖 Drone &amp; Character Cosmetics</div>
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
              <div class="field">
                <label>Commander Emblem</label>
                <select class="select" id="fac-emblem">
                  <option value="strike_crest" ${(prof.emblem || 'strike_crest') === 'strike_crest' ? 'selected' : ''}>⚡ Strike Crest</option>
                  <option value="cyber_falcon" ${prof.emblem === 'cyber_falcon' ? 'selected' : ''}>🦅 Cyber Falcon</option>
                  <option value="omega_skull" ${prof.emblem === 'omega_skull' ? 'selected' : ''}>👑 Omega Crown</option>
                  <option value="titan_shield" ${prof.emblem === 'titan_shield' ? 'selected' : ''}>🛡️ Titan Shield</option>
                </select>
              </div>
              <div class="field">
                <label>Lobby Banner</label>
                <select class="select" id="fac-banner">
                  <option value="neon_vanguard" ${(prof.banner || 'neon_vanguard') === 'neon_vanguard' ? 'selected' : ''}>Neon Vanguard</option>
                  <option value="solar_citadel" ${prof.banner === 'solar_citadel' ? 'selected' : ''}>Solar Citadel</option>
                  <option value="obsidian_ops" ${prof.banner === 'obsidian_ops' ? 'selected' : ''}>Obsidian Ops</option>
                  <option value="gold_dynasty" ${prof.banner === 'gold_dynasty' ? 'selected' : ''}>Gold Dynasty</option>
                </select>
              </div>
            </div>
          </div>

          <div class="card" style="opacity:0.78;">
            <div class="card-title"><span>🧪 Future Workshop Modules</span><span class="pill pill-gold">UPCOMING</span></div>
            <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
              • <b>Custom Decal Layer Painter</b> — UPCOMING (Season 2)<br/>
              • <b>Physics Weapon Charms & Kill-Counter Holograms</b> — UPCOMING (Season 2)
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
        inspector = new ThreeWeaponInspector(canvas, selectedWeapon, cust);
      } catch {
        // ignore
      }
    }

    root.querySelector('#fac-weapon')?.addEventListener('change', (e) => {
      selectedWeapon = (e.target as HTMLSelectElement).value as WeaponId;
      draw();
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
    root.querySelector('#fac-finish')?.addEventListener('change', async (e) => {
      await backend.saveWeaponCustomization(selectedWeapon, { animatedFinish: (e.target as HTMLSelectElement).value as WeaponCustomization['animatedFinish'] });
      showToast('3D material finish applied!');
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-fskin]').forEach((b) =>
      b.addEventListener('click', async () => {
        const sk = WEAPON_SKINS.find((x) => x.id === b.getAttribute('data-fskin'));
        if (!sk) return;
        if (sk.cost > 0 && !backend.isItemUnlocked('weapon_skin', sk.id)) {
          const r = await backend.purchaseItem({ type: 'weapon_skin', id: sk.id, name: sk.name, rarity: sk.rarity, cost: sk.cost, currency: sk.currency });
          if (!r.ok) return showToast(r.error || 'Insufficient balance');
        }
        await backend.saveWeaponCustomization(selectedWeapon, { skinId: sk.id, primaryColor: sk.body, energyColor: sk.energy, animatedFinish: sk.finish });
        showToast(`${sk.name} skin equipped!`);
        draw();
      })
    );

    root.querySelectorAll<HTMLElement>('[data-fatt]').forEach((b) =>
      b.addEventListener('click', async () => {
        const key = b.getAttribute('data-fatt') as 'optics' | 'energyCore' | 'coolingVent';
        const current = Boolean(cust[key]);
        if (!current) {
          const p = backend.getProfile()!;
          if (p.coins < 180) return showToast('Need 180 Strike Coins to install attachment');
          await backend.updateProfile({ coins: p.coins - 180 });
        }
        await backend.saveWeaponCustomization(selectedWeapon, { [key]: !current });
        showToast(current ? 'Attachment removed' : '3D Attachment installed!');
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
          if (!r.ok) return showToast(r.error || 'Need more Tactical Points');
        }
        await backend.updateProfile({ armor_skin: as.id });
        showToast(`Armor skin ${as.name} applied!`);
        draw();
      })
    );
    root.querySelectorAll('#fac-helmet,#fac-gloves,#fac-emblem,#fac-banner').forEach((el) =>
      el.addEventListener('change', async () => {
        await backend.updateProfile({
          helmet_skin: (root.querySelector('#fac-helmet') as HTMLSelectElement).value,
          gloves_skin: (root.querySelector('#fac-gloves') as HTMLSelectElement).value,
          emblem: (root.querySelector('#fac-emblem') as HTMLSelectElement).value,
          banner: (root.querySelector('#fac-banner') as HTMLSelectElement).value,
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

      <!-- Center Tactical Crosshair & Hitmarker -->
      <div id="hud-crosshair" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:4;">
        <svg width="48" height="48" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="11" fill="none" stroke="${settings.crosshairColor}" stroke-width="1.8" opacity="0.85"/>
          <line x1="24" y1="6" x2="24" y2="15" stroke="${settings.crosshairColor}" stroke-width="2"/>
          <line x1="24" y1="33" x2="24" y2="42" stroke="${settings.crosshairColor}" stroke-width="2"/>
          <line x1="6" y1="24" x2="15" y2="24" stroke="${settings.crosshairColor}" stroke-width="2"/>
          <line x1="33" y1="24" x2="42" y2="24" stroke="${settings.crosshairColor}" stroke-width="2"/>
          <circle cx="24" cy="24" r="2.2" fill="${settings.crosshairColor}"/>
          <g id="hud-hitx" opacity="0">
            <line x1="15" y1="15" x2="20" y2="20" stroke="#facc15" stroke-width="2.6"/>
            <line x1="33" y1="15" x2="28" y2="20" stroke="#facc15" stroke-width="2.6"/>
            <line x1="15" y1="33" x2="20" y2="28" stroke="#facc15" stroke-width="2.6"/>
            <line x1="33" y1="33" x2="28" y2="28" stroke="#facc15" stroke-width="2.6"/>
          </g>
        </svg>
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
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-cam-toggle" style="min-height:26px;padding:2px 7px;font-size:10px;" title="Toggle First-Person / Third-Person (V)">👁️ ${(settings.cameraMode || 'fp').toUpperCase()}</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-voice-btn" style="min-height:26px;padding:2px 7px;font-size:10px;" title="WebRTC Voice Chat (Muted / PTT / Open)">🎤 OFF</button>
              <button class="btn btn-sm btn-ghost hud-interactive" id="hud-weather-btn" style="display:none;min-height:26px;padding:2px 7px;font-size:10px;" title="Cycle Open World Weather">🌦️ DAY</button>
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
                <span class="pill" id="hud-net">60 FPS</span>
                <span class="pill pill-emerald" id="hud-voice-peers" style="display:none;">🔊 VOICE</span>
                <span class="pill pill-gold" id="hud-vehicle-hud" style="display:none;">🚗 0 km/h</span>
              </div>
              <div id="hud-cam-fallback" class="row hud-interactive" style="display:none;gap:6px;align-items:center;">
                <span class="pill pill-magenta" style="font-size:10px;">⚠️ NON-AR TACTICAL MAP (CAMERA OFF)</span>
                <button id="btn-retry-cam" class="btn btn-sm btn-emerald" style="min-height:24px;padding:2px 8px;font-size:10px;">📷 Enable Camera</button>
              </div>
              <div id="hud-event-banner" class="pill pill-magenta" style="display:none;font-weight:900;width:fit-content;"></div>
              <div id="hud-killfeed" style="font-size:11px;color:#e2e8f0;text-shadow:0 1px 4px #000;padding:0 2px;"></div>
            </div>

            <!-- Live 2D Tactical Radar Mini-Map -->
            <div class="radar-box" id="hud-radar" aria-label="Tactical Radar">
              <div style="position:absolute;left:50%;top:50%;width:6px;height:6px;border-radius:50%;background:#00f0ff;transform:translate(-50%,-50%);box-shadow:0 0 8px #00f0ff;"></div>
              <div id="hud-radar-blips" style="position:absolute;inset:0;"></div>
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
          <!-- Open World Contextual Action Prompts (Vehicles / Doors / Mission NPC / Push-to-Talk) -->
          <div class="row wrap hud-interactive" style="justify-content:center;gap:8px;margin-bottom:6px;">
            <button id="hud-vehicle-btn" class="btn btn-sm btn-gold" style="display:none;min-height:36px;padding:4px 12px;font-weight:900;">🚗 DRIVE VEHICLE</button>
            <button id="hud-interact-btn" class="btn btn-sm btn-emerald" style="display:none;min-height:36px;padding:4px 12px;font-weight:900;">🚪 INTERACT</button>
            <button id="hud-ptt-btn" class="btn btn-sm btn-primary" style="display:none;min-height:36px;padding:4px 12px;font-weight:900;">🎙️ HOLD TO TALK (TEAM)</button>
          </div>

          <div id="hud-effects" class="row wrap" style="justify-content:flex-start;padding-left:2px;"></div>

          ${
            settings.controlPreset === 'three_finger' || settings.controlPreset === 'four_finger'
              ? `<div class="hud-interactive" style="position:fixed;top:92px;left:12px;z-index:16;">
                  <button class="fire-btn" id="hud-fire-claw" style="width:64px;height:64px;font-size:11px;opacity:0.9;">🔥 L-FIRE</button>
                </div>`
              : ''
          }
          ${
            settings.controlPreset === 'four_finger'
              ? `<div class="hud-interactive" style="position:fixed;top:92px;right:12px;z-index:16;display:flex;gap:6px;">
                  <button class="stance-btn" id="hud-ads-claw" style="min-width:50px;min-height:46px;">🎯 ADS</button>
                  <button class="stance-btn" id="hud-jump-claw" style="min-width:46px;min-height:46px;">⬆</button>
                </div>`
              : ''
          }

          <div class="hud-controls ${settings.leftHanded ? 'left-handed' : ''}">
            <div class="hud-interactive" style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;">
              <!-- Bottom-Left Segmented Player Health Pod (Heart + Numerical % + 10 Segmented Pips — NO CENTER HEALTH LINE!) -->
              <div id="hud-health-pod" class="hud-health-pod">
                <div class="row-between" style="font-size:11px;font-weight:900;">
                  <span style="color:#34d399;">❤️ <b id="hud-hp-pct">100%</b></span>
                  <span style="font-size:10px;color:#7dd3fc;">🛡️ <b id="hud-shd">60</b></span>
                  <span style="font-size:10px;color:#cbd5e1;">K:<b id="hud-kills">0</b> &bull; <b id="hud-acc">100%</b></span>
                </div>
                <div id="hud-hp-segs" class="hp-segs" aria-label="Health Segments">
                  ${Array.from({ length: 10 }, () => `<span class="hp-seg on"></span>`).join('')}
                </div>
                <div id="hud-shd-segs" class="shd-segs" aria-label="Shield Segments">
                  ${Array.from({ length: 6 }, () => `<span class="shd-seg on"></span>`).join('')}
                </div>
                <div id="hud-team-score" style="display:none;font-size:10px;color:#facc15;font-weight:800;">A:0 - O:0</div>
              </div>

              <div class="row" style="align-items:flex-end;gap:10px;">
                <!-- Virtual FPS / Open World / Vehicle Movement Thumbstick -->
                <div id="hud-joystick" class="hud-joystick" aria-label="Move Joystick" style="display:none;">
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
                    <button class="btn btn-sm btn-gold" id="hud-reload" style="min-height:42px;padding:4px 8px;" title="Reload Magazine">🔋</button>
                  </div>
                  <div style="font-size:11px;font-weight:800;color:#00f0ff;text-shadow:0 1px 4px #000;" id="hud-ammo">30 / 30</div>
                </div>
              </div>
            </div>

            ${
              config.spectator
                ? `<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR</div>`
                : `
                <div class="hud-interactive" style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;transform:scale(${btnScale});transform-origin:bottom right;">
                  <div class="row" style="gap:5px;transform:translateY(${settings.adsButtonOffsetY || 0}px);">
                    <button class="stance-btn" id="hud-jump" title="Jump (Space)">⬆</button>
                    <button class="stance-btn" id="hud-sprint" title="Toggle Sprint (Shift)">🏃</button>
                    <button class="stance-btn" id="hud-crouch" title="Toggle Crouch (C)">🧎</button>
                    <button class="stance-btn" id="hud-ads" title="Aim Down Sights">🎯 ADS</button>
                  </div>
                  <button class="fire-btn" id="hud-fire" style="transform:translateY(${settings.fireButtonOffsetY || 0}px);">FIRE</button>
                </div>
                `
            }
          </div>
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
            <div style="font-size:12px;color:#fca5a5;margin-bottom:4px;">Confirm ending this match now? Progress &amp; stats earned so far will be recorded.</div>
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
      set('hud-ar-mode', h.arTrackingState ? `${h.arModeLabel} • ${h.arTrackingState}` : h.arModeLabel);
      set('hud-cover', h.coverStatus);
      set('hud-net', `${h.fps} FPS${h.pingMs > 0 ? ` • ${h.pingMs}ms` : ''}`);
      set('hud-cam-toggle', `👁️ ${h.cameraMode.toUpperCase()}`);
      const hpPct = Math.max(0, Math.min(100, Math.round((h.hp / Math.max(1, h.maxHp)) * 100)));
      set('hud-hp-pct', `${hpPct}%`);
      set('hud-shd', `${h.shield}`);
      set('hud-acc', `${h.accuracy}%`);
      set('hud-kills', String(h.kills));
      set('hud-ammo', h.reloading ? `${h.weaponName} • RELOAD ${Math.round(h.reloadProgress * 100)}%` : `${h.weaponName} • ${h.ammo}/${h.maxAmmo}`);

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

      // 3-slot weapon indicator highlight
      (['primary', 'secondary', 'special'] as const).forEach((sl, idx) => {
        const el = root.querySelector(`#slot-${sl}`);
        if (el) {
          el.classList.toggle('active', h.activeSlot === sl);
          el.textContent = `${idx + 1}: ${h.slotNames[sl].split(' ')[0]}`;
        }
      });

      const joyEl = root.querySelector('#hud-joystick') as HTMLElement | null;
      if (joyEl) joyEl.style.display = (h.isTacticalMap || h.isOpenWorld) && !h.spectator ? 'block' : 'none';
      root.querySelector('#hud-ads')?.classList.toggle('active', h.ads);
      root.querySelector('#hud-crouch')?.classList.toggle('active', h.crouching);
      root.querySelector('#hud-sprint')?.classList.toggle('active', h.sprinting);

      const camFb = root.querySelector('#hud-cam-fallback') as HTMLElement | null;
      if (camFb) camFb.style.display = h.cameraFailed ? 'flex' : 'none';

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

      // 2D Tactical Radar blips
      const blipsEl = root.querySelector('#hud-radar-blips');
      if (blipsEl) {
        blipsEl.innerHTML = h.radarBlips
          .map((b) => {
            const left = Math.max(8, Math.min(92, 50 + b.x * 42));
            const top = Math.max(8, Math.min(92, 50 + b.z * 42));
            const sz = b.isBoss ? 8 : 5;
            return `<span style="position:absolute;left:${left.toFixed(1)}%;top:${top.toFixed(1)}%;width:${sz}px;height:${sz}px;border-radius:50%;background:${b.color};transform:translate(-50%,-50%);box-shadow:0 0 6px ${b.color};"></span>`;
          })
          .join('');
      }

      const hitx = root.querySelector('#hud-hitx');
      if (hitx) hitx.setAttribute('opacity', h.hitMarker === 'none' ? '0' : '1');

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

  // FP/TP Camera Toggle + Open World Vehicle / Interact / Weather controls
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

  const bindFireBtn = (el: Element | null) => {
    el?.addEventListener('pointerdown', (e) => { e.preventDefault(); engine.setFiringHeld(true); });
    el?.addEventListener('pointerup', () => engine.setFiringHeld(false));
    el?.addEventListener('pointercancel', () => engine.setFiringHeld(false));
    el?.addEventListener('pointerleave', () => engine.setFiringHeld(false));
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
    unsubVoice();
    voiceChat.stopAll();
    engine.setPaused(false);
    engine.finishEarly();
  });

  return engine;
}
