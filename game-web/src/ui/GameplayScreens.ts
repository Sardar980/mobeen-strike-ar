// Mobeen Strike AR — Arsenal, Missions & Challenges, Survival/Bosses, and Live AR Battle HUD
// Created & Developed by Sardar Mobeen

import { backend } from '../backend/GameBackend';
import {
  ABILITIES,
  ARMOR_SKINS,
  BOSS_DEFINITIONS,
  COMPANIONS,
  MISSIONS,
  WEAPON_SKINS,
  WEAPONS,
} from '../data/catalog';
import { t } from '../data/i18n';
import { ARCombatEngine, type HudSnapshot, type MatchSummaryPayload } from '../engine/ARCombatEngine';
import type { AbilityId, CompanionId, MatchLaunchConfig, WeaponId } from '../types/game';
import type { AppActions } from './AuthAndMenuScreens';
import {
  bindCommonNav,
  esc,
  renderBottomNav,
  renderBrandFooter,
  renderTopBar,
  showToast,
} from './helpers';

// ============================================================================
// 1. ARSENAL SCREEN (7 Weapons, Upgrades, Attachments, Skins, Abilities, Companions, Suit Armor/Shield)
// ============================================================================
export function renderArsenalScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'weapons' | 'abilities' | 'companions' | 'suit' = 'weapons';

  const draw = () => {
    const prof = backend.getProfile();
    const state = backend.getState();

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Futuristic Energy Arsenal')}
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'weapons' ? 'active' : ''}" data-atab="weapons">Blasters (7)</button>
            <button class="tab ${tab === 'abilities' ? 'active' : ''}" data-atab="abilities">Abilities (7)</button>
            <button class="tab ${tab === 'companions' ? 'active' : ''}" data-atab="companions">Drones (3)</button>
            <button class="tab ${tab === 'suit' ? 'active' : ''}" data-atab="suit">Armor & Skins</button>
          </div>

          ${
            tab === 'weapons'
              ? `
              <div class="card" style="padding:10px 12px;">
                <div style="font-size:12px;color:#cbd5e1;">
                  Primary: <b style="color:#00f0ff;">${esc(WEAPONS.find((w) => w.id === state.equippedPrimary)?.name)}</b> •
                  Secondary: <b style="color:#facc15;">${esc(WEAPONS.find((w) => w.id === state.equippedSecondary)?.name)}</b>
                </div>
              </div>
              ${WEAPONS.map((w) => {
                const unlocked = backend.isItemUnlocked('weapon', w.id);
                const ws = backend.getWeaponState(w.id);
                const lvl = ws?.upgrade_level || 1;
                const upg = backend.getWeaponDamageWithUpgrades(w.id);
                const isPrimary = state.equippedPrimary === w.id;
                const isSecondary = state.equippedSecondary === w.id;
                return `
                  <div class="card ${isPrimary || isSecondary ? 'card-neon' : ''}">
                    <div class="row-between">
                      <div>
                        <div style="font-weight:800;font-size:15px;color:${w.beamColor};">${esc(w.name)}</div>
                        <div style="font-size:11px;color:#94a3b8;">${esc(w.category)} • Fictional Energy Equipment</div>
                      </div>
                      <span class="pill ${unlocked ? 'pill-emerald' : 'pill-gold'}">${unlocked ? `LV ${lvl}/5` : `LV ${w.unlockLevel} • 🪙 ${w.unlockCost}`}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:8px 0;">${esc(w.description)}</div>
                    <div class="grid-3" style="margin-bottom:8px;">
                      <div class="stat-box"><div class="stat-val" style="font-size:14px;">${upg.damage}</div><div class="stat-lbl">Damage</div></div>
                      <div class="stat-box"><div class="stat-val" style="font-size:14px;">${upg.ammoCapacity}</div><div class="stat-lbl">Cell Cap</div></div>
                      <div class="stat-box"><div class="stat-val" style="font-size:14px;">${(upg.reloadMs / 1000).toFixed(1)}s</div><div class="stat-lbl">Reload</div></div>
                    </div>
                    ${
                      unlocked
                        ? `
                      <div class="row wrap" style="margin-bottom:8px;">
                        <button class="btn btn-sm ${isPrimary ? 'btn-primary' : 'btn-ghost'}" data-equip-p="${w.id}">${isPrimary ? '✓ Primary' : 'Set Primary'}</button>
                        <button class="btn btn-sm ${isSecondary ? 'btn-gold' : 'btn-ghost'}" data-equip-s="${w.id}">${isSecondary ? '✓ Secondary' : 'Set Secondary'}</button>
                        <button class="btn btn-sm btn-emerald" data-upgrade-w="${w.id}" ${lvl >= 5 ? 'disabled' : ''}>⬆ Upgrade (${lvl * 220}🪙)</button>
                      </div>
                      <div style="font-size:11px;color:#94a3b8;margin-bottom:4px;">Attachments (180🪙) & Skins:</div>
                      <div class="row wrap">
                        <button class="btn btn-sm ${ws?.attachments.optics ? 'btn-primary' : 'btn-ghost'}" data-att="${w.id}:optics">🔭 Optics ${ws?.attachments.optics ? '✓' : ''}</button>
                        <button class="btn btn-sm ${ws?.attachments.energyCore ? 'btn-primary' : 'btn-ghost'}" data-att="${w.id}:energyCore">🔋 Energy Core ${ws?.attachments.energyCore ? '✓' : ''}</button>
                        <button class="btn btn-sm ${ws?.attachments.coolingVent ? 'btn-primary' : 'btn-ghost'}" data-att="${w.id}:coolingVent">❄️ Cooling ${ws?.attachments.coolingVent ? '✓' : ''}</button>
                        ${WEAPON_SKINS.map(
                          (sk) => `<button class="btn btn-sm ${ws?.attachments.skin === sk.id ? 'btn-gold' : 'btn-ghost'}" data-wskin="${w.id}:${sk.id}" style="border-color:${sk.tint};">${esc(sk.name)}</button>`
                        ).join('')}
                      </div>
                    `
                        : `
                      <button class="btn btn-gold btn-block btn-sm" data-unlock-w="${w.id}:${w.unlockCost}:${w.unlockLevel}">🔓 Unlock (${w.unlockCost} 🪙 • Req LV ${w.unlockLevel})</button>
                    `
                    }
                  </div>
                `;
              }).join('')}
            `
              : tab === 'abilities'
              ? `
              <div class="card" style="padding:10px 12px;font-size:12px;color:#cbd5e1;">
                Equipped Slots: ${state.equippedAbilities
                  .map((aid, idx) => `<span class="pill" style="margin-right:4px;">#${idx + 1} ${esc(ABILITIES.find((a) => a.id === aid)?.name)}</span>`)
                  .join('')}
              </div>
              ${ABILITIES.map((a) => {
                const unlocked = backend.isItemUnlocked('ability', a.id);
                return `
                  <div class="card">
                    <div class="row-between">
                      <div style="font-weight:800;font-size:14px;color:${a.color};">${a.icon} ${esc(a.name)}</div>
                      <span class="pill">${a.cooldownSec}s CD</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0 10px;">${esc(a.description)}</div>
                    ${
                      unlocked
                        ? `
                      <div class="row">
                        <button class="btn btn-sm ${state.equippedAbilities[0] === a.id ? 'btn-primary' : 'btn-ghost'}" data-eq-ab="0:${a.id}">Slot 1</button>
                        <button class="btn btn-sm ${state.equippedAbilities[1] === a.id ? 'btn-primary' : 'btn-ghost'}" data-eq-ab="1:${a.id}">Slot 2</button>
                        <button class="btn btn-sm ${state.equippedAbilities[2] === a.id ? 'btn-primary' : 'btn-ghost'}" data-eq-ab="2:${a.id}">Slot 3</button>
                      </div>
                    `
                        : `<button class="btn btn-gold btn-sm btn-block" data-unlock-ab="${a.id}:${a.unlockCost}">🔓 Unlock (${a.unlockCost} 🪙)</button>`
                    }
                  </div>
                `;
              }).join('')}
            `
              : tab === 'companions'
              ? `
              ${COMPANIONS.map((c) => {
                const unlocked = backend.isItemUnlocked('companion', c.id);
                const active = prof?.active_companion === c.id;
                return `
                  <div class="card ${active ? 'card-neon' : ''}">
                    <div class="row-between">
                      <div style="font-weight:800;font-size:15px;color:${c.color};">🤖 ${esc(c.name)}</div>
                      <span class="pill">${esc(c.role)}</span>
                    </div>
                    <div style="font-size:12px;color:#cbd5e1;margin:6px 0 8px;">${esc(c.description)}</div>
                    <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Damage: ${c.damagePerShot} • Shield Regen Bonus: +${c.shieldRegenBonus}/s</div>
                    ${
                      unlocked
                        ? `<button class="btn btn-sm ${active ? 'btn-primary' : 'btn-ghost'} btn-block" data-eq-comp="${c.id}">${active ? '✓ Active Companion' : 'Deploy Companion'}</button>`
                        : `<button class="btn btn-gold btn-sm btn-block" data-unlock-comp="${c.id}:${c.unlockCost}">🔓 Unlock (${c.unlockCost} 🪙)</button>`
                    }
                  </div>
                `;
              }).join('')}
            `
              : `
              <div class="card card-neon">
                <div class="card-title">🛡️ Exosuit Armor & Shield Upgrades</div>
                <div class="grid-2">
                  <div class="stat-box">
                    <div class="stat-val">LV ${prof?.armor_level || 1}/10</div>
                    <div class="stat-lbl">Armor Plating (+${((prof?.armor_level || 1) - 1) * 14} HP)</div>
                    <button id="btn-upg-armor" class="btn btn-emerald btn-sm btn-block" style="margin-top:8px;">Upgrade (${(prof?.armor_level || 1) * 200}🪙)</button>
                  </div>
                  <div class="stat-box">
                    <div class="stat-val">LV ${prof?.shield_level || 1}/10</div>
                    <div class="stat-lbl">Energy Shield (+${((prof?.shield_level || 1) - 1) * 12} SHD)</div>
                    <button id="btn-upg-shield" class="btn btn-primary btn-sm btn-block" style="margin-top:8px;">Upgrade (${(prof?.shield_level || 1) * 200}🪙)</button>
                  </div>
                </div>
              </div>
              <div class="card">
                <div class="card-title">🎨 Character Armor Skins</div>
                <div class="grid-2">
                  ${ARMOR_SKINS.map((sk) => {
                    const unlocked = sk.cost === 0 || backend.isItemUnlocked('skin', sk.id);
                    const equipped = prof?.armor_skin === sk.id;
                    return `
                      <div class="stat-box" style="border-color:${sk.color};">
                        <div style="font-weight:800;color:${sk.color};margin-bottom:6px;">${esc(sk.name)}</div>
                        ${
                          unlocked
                            ? `<button class="btn btn-sm ${equipped ? 'btn-primary' : 'btn-ghost'} btn-block" data-eq-skin="${sk.id}">${equipped ? '✓ Equipped' : 'Equip'}</button>`
                            : `<button class="btn btn-sm btn-gold btn-block" data-unlock-skin="${sk.id}:${sk.cost}">Unlock (${sk.cost}🪙)</button>`
                        }
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('arsenal')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);

    root.querySelectorAll<HTMLElement>('[data-atab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-atab') as typeof tab;
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-equip-p]').forEach((b) => {
      b.addEventListener('click', () => {
        backend.equipWeapon('primary', b.getAttribute('data-equip-p') as WeaponId);
        showToast('Primary weapon equipped!');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-equip-s]').forEach((b) => {
      b.addEventListener('click', () => {
        backend.equipWeapon('secondary', b.getAttribute('data-equip-s') as WeaponId);
        showToast('Secondary weapon equipped!');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-upgrade-w]').forEach((b) => {
      b.addEventListener('click', async () => {
        const res = await backend.upgradeWeapon(b.getAttribute('data-upgrade-w') as WeaponId);
        showToast(res.ok ? 'Weapon upgraded!' : res.error || 'Upgrade failed');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-att]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [wid, att] = (b.getAttribute('data-att') || '').split(':');
        const res = await backend.toggleWeaponAttachment(wid as WeaponId, att as 'optics' | 'energyCore' | 'coolingVent');
        showToast(res.ok ? 'Attachment updated!' : res.error || 'Insufficient coins');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-wskin]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [wid, sk] = (b.getAttribute('data-wskin') || '').split(':');
        await backend.setWeaponSkin(wid as WeaponId, sk);
        showToast('Weapon skin applied!');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-unlock-w]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [id, cost, lvl] = (b.getAttribute('data-unlock-w') || '').split(':');
        const res = await backend.unlockItem('weapon', id, Number(cost), Number(lvl));
        showToast(res.ok ? 'Weapon unlocked!' : res.error || 'Unlock failed');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-unlock-ab]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [id, cost] = (b.getAttribute('data-unlock-ab') || '').split(':');
        const res = await backend.unlockItem('ability', id, Number(cost), 1);
        showToast(res.ok ? 'Ability unlocked!' : res.error || 'Unlock failed');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-eq-ab]').forEach((b) => {
      b.addEventListener('click', () => {
        const [slot, id] = (b.getAttribute('data-eq-ab') || '').split(':');
        backend.equipAbility(Number(slot) as 0 | 1 | 2, id as AbilityId);
        showToast('Ability equipped!');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-unlock-comp]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [id, cost] = (b.getAttribute('data-unlock-comp') || '').split(':');
        const res = await backend.unlockItem('companion', id, Number(cost), 1);
        showToast(res.ok ? 'Drone companion unlocked!' : res.error || 'Unlock failed');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-eq-comp]').forEach((b) => {
      b.addEventListener('click', async () => {
        await backend.equipCompanion(b.getAttribute('data-eq-comp') as CompanionId);
        showToast('Active companion deployed!');
        draw();
      });
    });

    root.querySelector('#btn-upg-armor')?.addEventListener('click', async () => {
      const res = await backend.upgradeSuit('armor');
      showToast(res.ok ? 'Armor upgraded!' : res.error || 'Failed');
      draw();
    });

    root.querySelector('#btn-upg-shield')?.addEventListener('click', async () => {
      const res = await backend.upgradeSuit('shield');
      showToast(res.ok ? 'Shield upgraded!' : res.error || 'Failed');
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-unlock-skin]').forEach((b) => {
      b.addEventListener('click', async () => {
        const [id, cost] = (b.getAttribute('data-unlock-skin') || '').split(':');
        const res = await backend.unlockItem('skin', id, Number(cost), 1);
        showToast(res.ok ? 'Armor skin unlocked!' : res.error || 'Failed');
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-eq-skin]').forEach((b) => {
      b.addEventListener('click', async () => {
        await backend.updateProfile({ armor_skin: b.getAttribute('data-eq-skin') || 'obsidian_neon' });
        showToast('Armor skin equipped!');
        draw();
      });
    });
  };

  draw();
}

// ============================================================================
// 2. CAMPAIGN MISSIONS + DAILY / WEEKLY / EVENTS / ACHIEVEMENTS
// ============================================================================
export function renderMissionsScreen(root: HTMLElement, actions: AppActions): void {
  let tab: 'campaign' | 'daily' | 'weekly' | 'achievements' = 'campaign';

  const draw = () => {
    const prof = backend.getProfile();
    const state = backend.getState();
    const playerLevel = prof?.level || 1;
    const totalStars = Object.values(state.missions).reduce((a, b) => a + (b.stars || 0), 0);

    const renderChallengeList = (types: string[]) => {
      const list = state.challenges.filter((c) => types.includes(c.type));
      return list
        .map((c) => {
          const pct = Math.min(100, Math.round((c.progress / Math.max(1, c.target)) * 100));
          const ready = c.progress >= c.target && !c.claimed;
          return `
            <div class="card ${ready ? 'card-neon' : ''}">
              <div class="row-between">
                <div style="font-weight:800;">${esc(c.title)}</div>
                <span class="pill pill-gold">+${c.xpReward} XP • +${c.coinReward}🪙</span>
              </div>
              <div style="font-size:12px;color:#94a3b8;margin:4px 0 8px;">${esc(c.description)}</div>
              <div class="bar-track" style="margin-bottom:8px;"><div class="bar-fill ${ready ? 'bar-fill-gold' : ''}" style="width:${pct}%"></div></div>
              <div class="row-between">
                <span style="font-size:11px;color:#cbd5e1;">Progress: ${c.progress} / ${c.target}</span>
                ${
                  c.claimed
                    ? `<span class="pill pill-emerald">✓ Claimed</span>`
                    : ready
                    ? `<button class="btn btn-gold btn-sm" data-claim="${c.id}">🎁 Claim Reward</button>`
                    : `<span style="font-size:11px;color:#64748b;">In Progress</span>`
                }
              </div>
            </div>
          `;
        })
        .join('');
    };

    root.innerHTML = `
      <div class="screen">
        ${renderTopBar('Missions & Challenges')}
        <div class="scroll-body">
          <div class="card card-neon" style="padding:10px 14px;">
            <div class="row-between">
              <div><b>Campaign Progress</b> • ${Object.values(state.missions).filter((m) => m.completed).length} / ${MISSIONS.length} Cleared</div>
              <span class="pill pill-gold">⭐ ${totalStars} / ${MISSIONS.length * 3}</span>
            </div>
          </div>

          <div class="tabs">
            <button class="tab ${tab === 'campaign' ? 'active' : ''}" data-mtab="campaign">Campaign (14)</button>
            <button class="tab ${tab === 'daily' ? 'active' : ''}" data-mtab="daily">Daily</button>
            <button class="tab ${tab === 'weekly' ? 'active' : ''}" data-mtab="weekly">Weekly & Events</button>
            <button class="tab ${tab === 'achievements' ? 'active' : ''}" data-mtab="achievements">Achievements</button>
          </div>

          ${
            tab === 'campaign'
              ? MISSIONS.map((m) => {
                  const rec = state.missions[m.id];
                  const unlocked = playerLevel >= m.requiredLevel;
                  const stars = rec?.stars || 0;
                  return `
                    <div class="card ${rec?.completed ? 'card-neon' : ''}">
                      <div class="row-between">
                        <div style="font-weight:800;font-size:14px;">${esc(m.title)}</div>
                        <span class="pill ${m.difficulty === 'Boss' ? 'pill-magenta' : m.difficulty === 'Elite' ? 'pill-gold' : ''}">${esc(m.difficulty)}</span>
                      </div>
                      <div style="font-size:12px;color:#cbd5e1;margin:5px 0;">${esc(m.description)}</div>
                      <div style="font-size:11px;color:#00f0ff;margin-bottom:8px;">Objective: <b>${esc(m.objectiveText)}</b> • Limit: ${m.timeLimitSec}s</div>
                      <div class="row-between">
                        <div>
                          <span style="font-size:14px;">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>
                          <span style="font-size:11px;color:#facc15;margin-left:8px;">+${m.xpReward} XP • +${m.coinReward}🪙</span>
                        </div>
                        <button class="btn btn-sm ${unlocked ? 'btn-primary' : 'btn-ghost'}" data-play-mission="${m.id}" ${unlocked ? '' : 'disabled'}>
                          ${unlocked ? (rec?.completed ? '🔁 Replay' : '▶ Launch') : `🔒 LV ${m.requiredLevel}`}
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')
              : tab === 'daily'
              ? renderChallengeList(['daily'])
              : tab === 'weekly'
              ? renderChallengeList(['weekly', 'event'])
              : renderChallengeList(['achievement'])
          }

          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('menu')}
      </div>
    `;

    bindCommonNav(root, actions.navigate);

    root.querySelectorAll<HTMLElement>('[data-mtab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.getAttribute('data-mtab') as typeof tab;
        draw();
      });
    });

    root.querySelectorAll<HTMLElement>('[data-play-mission]').forEach((b) => {
      b.addEventListener('click', () => {
        const mid = b.getAttribute('data-play-mission');
        const m = MISSIONS.find((x) => x.id === mid);
        if (!m) return;
        actions.launchMatch({
          mode: 'mission',
          title: m.title,
          mission: m,
          bossId: m.bossId,
        });
      });
    });

    root.querySelectorAll<HTMLElement>('[data-claim]').forEach((b) => {
      b.addEventListener('click', () => {
        const res = backend.claimChallenge(b.getAttribute('data-claim') || '');
        showToast(res.ok ? 'Reward claimed!' : res.error || 'Cannot claim yet');
        draw();
      });
    });
  };

  draw();
}

// ============================================================================
// 3. DRONE SURVIVAL, BOSS BATTLES & PRACTICE RANGE SCREEN
// ============================================================================
export function renderSurvivalScreen(root: HTMLElement, actions: AppActions): void {
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Survival, Bosses & Practice')}
      <div class="scroll-body">
        <div class="hero-card">
          <div class="row-between">
            <span class="pill">🛸 Endless Waves</span>
            <span class="pill pill-magenta">Boss every 5th wave</span>
          </div>
          <h3 style="margin:8px 0 4px;">DRONE SURVIVAL ARENA</h3>
          <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px;">
            Face Scout, Striker, Heavy Shield, EMP Disruptor, and Stealth Assassin drones in escalating real-camera waves with your active companion drone.
          </div>
          <button id="btn-start-survival" class="btn btn-primary btn-block">⚡ Start Drone Survival</button>
        </div>

        <div class="card">
          <div class="card-title">👑 Dedicated Boss Drone Battles (3 Combat Phases)</div>
          ${Object.values(BOSS_DEFINITIONS)
            .map(
              (b) => `
              <div class="card" style="background:rgba(6,11,24,0.85);border-color:${b.color};margin-bottom:10px;">
                <div class="row-between">
                  <div style="font-weight:900;color:${b.color};">${esc(b.name)}</div>
                  <span class="pill pill-gold">+${b.xpReward} XP • +${b.coinReward}🪙</span>
                </div>
                <div style="font-size:11px;color:#94a3b8;margin:2px 0 6px;">${esc(b.subtitle)} • HP ${b.maxHp} / Shield ${b.maxShield}</div>
                <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">${esc(b.description)}</div>
                <button class="btn btn-danger btn-sm btn-block" data-boss="${b.id}">⚔️ Challenge ${esc(b.name)}</button>
              </div>
            `
            )
            .join('')}
        </div>

        <div class="card">
          <div class="card-title">🎯 Practice Range & Training</div>
          <div class="grid-2">
            <button id="btn-practice-targets" class="btn btn-ghost">Holo Target Range</button>
            <button id="btn-practice-bots" class="btn btn-emerald">Practice vs Bots</button>
          </div>
          <button id="btn-launch-tut" class="btn btn-gold btn-block" style="margin-top:8px;">📘 Interactive AR Tutorial</button>
        </div>

        ${renderBrandFooter()}
      </div>
      ${renderBottomNav('menu')}
    </div>
  `;

  bindCommonNav(root, actions.navigate);

  root.querySelector('#btn-start-survival')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'drone_survival', title: 'AR Drone Survival' });
  });

  root.querySelectorAll<HTMLElement>('[data-boss]').forEach((b) => {
    b.addEventListener('click', () => {
      const bossId = b.getAttribute('data-boss') as 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie';
      actions.launchMatch({
        mode: 'boss_battle',
        title: `Boss Raid: ${BOSS_DEFINITIONS[bossId].name}`,
        bossId,
      });
    });
  });

  root.querySelector('#btn-practice-targets')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'practice_range', title: 'AR Practice Range', practiceBots: false });
  });

  root.querySelector('#btn-practice-bots')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'practice_range', title: 'Practice Range + Bots', practiceBots: true });
  });

  root.querySelector('#btn-launch-tut')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'tutorial', title: 'AR Training Tutorial' });
  });
}

// ============================================================================
// 4. LIVE AR BATTLE HUD OVER NATIVE CAMERA
// ============================================================================
export function mountBattleScreen(
  root: HTMLElement,
  config: MatchLaunchConfig,
  onComplete: (summary: MatchSummaryPayload) => void,
  onExit: () => void
): ARCombatEngine {
  const settings = backend.getSettings();
  const lang = settings.language;
  const equippedAbilities = backend.getState().equippedAbilities;

  root.innerHTML = `
    <div class="battle-root">
      <canvas id="ar-canvas"></canvas>
      <div class="hud-layer">
        <div class="hud-top">
          <div class="hud-pill-bar">
            <div style="font-size:11px;font-weight:800;color:#00f0ff;" id="hud-obj">${esc(config.title)}</div>
            <div class="row">
              <span class="pill" id="hud-timer">03:00</span>
              <button class="btn btn-sm btn-danger hud-interactive" id="hud-exit" style="min-height:28px;padding:4px 8px;">${t(lang, 'leave')}</button>
            </div>
          </div>

          <div class="row-between" style="font-size:10px;padding:0 4px;">
            <span class="pill" id="hud-ar-mode">Initializing AR...</span>
            <span class="pill pill-gold" id="hud-cover">Scanning cover...</span>
            <span class="pill" id="hud-net">FPS 60</span>
          </div>

          <div id="hud-boss-bar" style="display:none;" class="hud-pill-bar">
            <div style="width:100%;">
              <div class="row-between" style="font-size:11px;font-weight:900;color:#ff2e63;margin-bottom:3px;">
                <span id="hud-boss-name">BOSS</span>
                <span id="hud-boss-phase">PHASE 1</span>
              </div>
              <div class="bar-track" style="height:7px;margin-bottom:3px;"><div class="bar-fill bar-fill-danger" id="hud-boss-hp" style="width:100%"></div></div>
              <div class="bar-track" style="height:4px;"><div class="bar-fill" id="hud-boss-shd" style="width:100%"></div></div>
            </div>
          </div>

          <div id="hud-tutorial" style="display:none;" class="hud-pill-bar">
            <span style="font-size:12px;font-weight:800;color:#facc15;" id="hud-tutorial-txt"></span>
          </div>

          <div id="hud-killfeed" style="font-size:11px;color:#e2e8f0;text-shadow:0 1px 4px #000;padding:0 4px;"></div>
        </div>

        <div class="hud-bottom">
          <div id="hud-effects" class="row wrap" style="justify-content:center;"></div>

          <div class="hud-pill-bar">
            <div style="flex:1;">
              <div class="row-between" style="font-size:11px;margin-bottom:3px;">
                <span>❤️ HP <b id="hud-hp">100</b></span>
                <span>🛡️ SHD <b id="hud-shd">60</b></span>
                <span>🎯 <b id="hud-acc">100%</b> • K:<b id="hud-kills">0</b></span>
              </div>
              <div class="bar-track" style="height:6px;margin-bottom:3px;"><div class="bar-fill bar-fill-hp" id="hud-hp-bar" style="width:100%"></div></div>
              <div class="bar-track" style="height:5px;"><div class="bar-fill" id="hud-shd-bar" style="width:100%"></div></div>
            </div>
          </div>

          <div class="hud-controls ${settings.leftHanded ? 'left-handed' : ''}">
            <div class="hud-interactive" style="display:flex;flex-direction:column;gap:6px;">
              <div class="row">
                ${equippedAbilities
                  .map((aid) => {
                    const def = ABILITIES.find((a) => a.id === aid) || ABILITIES[0];
                    return `
                      <button class="ability-btn" data-ab-btn="${def.id}" title="${esc(def.name)}">
                        <span>${def.icon}</span>
                        <span class="ability-cd" id="ab-cd-${def.id}" style="display:none;">0</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              <div class="row">
                <button class="btn btn-sm btn-ghost" id="hud-swap">🔄 ${t(lang, 'swap')}</button>
                <button class="btn btn-sm btn-gold" id="hud-reload">🔋 ${t(lang, 'reload')}</button>
              </div>
              <div style="font-size:11px;font-weight:800;color:#00f0ff;text-shadow:0 1px 4px #000;" id="hud-weapon-ammo">
                Plasma Rifle • 28 / 28
              </div>
            </div>

            ${
              config.spectator
                ? `<div class="pill pill-gold hud-interactive" style="padding:10px 14px;">👁️ SPECTATOR MODE</div>`
                : `<button class="fire-btn hud-interactive" id="hud-fire">${t(lang, 'fire')}</button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = root.querySelector('#ar-canvas') as HTMLCanvasElement;

  const updateHudDom = (h: HudSnapshot) => {
    const mins = Math.floor(h.timeRemainingSec / 60);
    const secs = String(h.timeRemainingSec % 60).padStart(2, '0');
    const set = (id: string, txt: string) => {
      const el = root.querySelector(`#${id}`);
      if (el) el.textContent = txt;
    };
    set('hud-obj', h.objectiveBanner);
    set('hud-timer', `${mins}:${secs}`);
    set('hud-ar-mode', h.arModeLabel);
    set('hud-cover', h.coverStatus);
    set('hud-net', `${h.fps} FPS${h.pingMs > 0 ? ` • ${h.pingMs}ms` : ''}`);
    set('hud-hp', `${h.hp}/${h.maxHp}`);
    set('hud-shd', `${h.shield}/${h.maxShield}`);
    set('hud-acc', `${h.accuracy}%`);
    set('hud-kills', String(h.kills));
    set(
      'hud-weapon-ammo',
      h.reloading
        ? `${h.weaponName} • RELOADING ${Math.round(h.reloadProgress * 100)}%`
        : `${h.weaponName} • ${h.ammo} / ${h.maxAmmo}`
    );

    const hpBar = root.querySelector('#hud-hp-bar') as HTMLElement | null;
    if (hpBar) hpBar.style.width = `${Math.round((h.hp / Math.max(1, h.maxHp)) * 100)}%`;
    const shdBar = root.querySelector('#hud-shd-bar') as HTMLElement | null;
    if (shdBar) shdBar.style.width = `${Math.round((h.shield / Math.max(1, h.maxShield)) * 100)}%`;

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
      } else {
        bossBox.style.display = 'none';
      }
    }

    const tutBox = root.querySelector('#hud-tutorial') as HTMLElement | null;
    if (tutBox) {
      if (h.tutorialHint) {
        tutBox.style.display = 'flex';
        set('hud-tutorial-txt', h.tutorialHint);
      } else {
        tutBox.style.display = 'none';
      }
    }

    const kf = root.querySelector('#hud-killfeed');
    if (kf) kf.innerHTML = h.killFeed.map((l) => `<div>${esc(l)}</div>`).join('');

    const eff = root.querySelector('#hud-effects');
    if (eff) eff.innerHTML = h.activeEffects.map((e) => `<span class="pill">${esc(e)}</span>`).join('');

    for (const [aid, cd] of Object.entries(h.abilityCooldowns)) {
      const cdEl = root.querySelector(`#ab-cd-${aid}`) as HTMLElement | null;
      if (cdEl) {
        cdEl.style.display = cd > 0 ? 'flex' : 'none';
        cdEl.textContent = `${cd}s`;
      }
    }
  };

  const engine = new ARCombatEngine(canvas, config, updateHudDom, onComplete);
  engine.start();

  const fireBtn = root.querySelector('#hud-fire');
  fireBtn?.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    engine.setFiringHeld(true);
  });
  fireBtn?.addEventListener('pointerup', () => engine.setFiringHeld(false));
  fireBtn?.addEventListener('pointercancel', () => engine.setFiringHeld(false));
  fireBtn?.addEventListener('pointerleave', () => engine.setFiringHeld(false));

  root.querySelector('#hud-reload')?.addEventListener('click', () => engine.triggerReload());
  root.querySelector('#hud-swap')?.addEventListener('click', () => engine.swapWeapon());
  root.querySelector('#hud-exit')?.addEventListener('click', () => {
    engine.finishEarly();
    onExit();
  });

  root.querySelectorAll<HTMLElement>('[data-ab-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      engine.triggerAbility(btn.getAttribute('data-ab-btn') as AbilityId);
    });
  });

  return engine;
}
