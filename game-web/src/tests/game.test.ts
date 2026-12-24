import { beforeEach, describe, expect, it } from 'vitest';
import { computeLevelFromXp, computeRankTier, GameBackend } from '../backend/GameBackend';
import { sanitizeSafeChatText } from '../backend/MultiplayerSync';
import { ABILITIES, BOSS_DEFINITIONS, COMPANIONS, CREATOR_BRANDING, MISSIONS, WEAPONS } from '../data/catalog';

// Lightweight localStorage mock for Node test environment
const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
    clear: () => store.clear(),
  },
  configurable: true,
});

describe('Mobeen Strike AR — Core Catalog & Progression Tests', () => {
  beforeEach(() => {
    store.clear();
  });

  it('verifies exact creator branding and complete game catalog', () => {
    expect(CREATOR_BRANDING).toBe('Created & Developed by Sardar Mobeen');
    expect(WEAPONS.length).toBe(7);
    expect(ABILITIES.length).toBe(7);
    expect(COMPANIONS.length).toBe(3);
    expect(MISSIONS.length).toBeGreaterThanOrEqual(14);
    expect(Object.keys(BOSS_DEFINITIONS)).toEqual(['omega_sentinel', 'plasma_leviathan', 'cyber_valkyrie']);
  });

  it('computes player level and rank tiers deterministically', () => {
    expect(computeLevelFromXp(0)).toBe(1);
    expect(computeLevelFromXp(180)).toBe(2);
    expect(computeLevelFromXp(720)).toBe(3);
    expect(computeRankTier(1000)).toBe('Bronze I');
    expect(computeRankTier(1500)).toBe('Gold I');
    expect(computeRankTier(3300)).toBe('Apex Legend');
  });

  it('sanitizes lobby chat safely against markup and blocked words', () => {
    expect(sanitizeSafeChatText('<script>alert(1)</script> nice shot!')).toBe('scriptalert(1)/script nice shot!');
    expect(sanitizeSafeChatText('dont cheat bro')).toBe('dont *** bro');
  });

  it('persists guest session, weapon upgrades, and match history cleanly', async () => {
    const gb = new GameBackend();
    const guest = await gb.signInGuest('SardarTest');
    expect(guest.ok).toBe(true);
    expect(gb.getProfile()?.player_code).toMatch(/^MS-[A-Z0-9]{6}$/);

    const baseDmg = gb.getWeaponDamageWithUpgrades('plasma_rifle').damage;
    const upg = await gb.upgradeWeapon('plasma_rifle');
    expect(upg.ok).toBe(true);
    expect(gb.getWeaponDamageWithUpgrades('plasma_rifle').damage).toBeGreaterThan(baseDmg);

    const match = await gb.submitMatchResult({
      game_mode: 'mission',
      is_multiplayer: false,
      ar_mode: 'estimated_vision',
      duration_seconds: 48,
      outcome: 'win',
      kills: 8,
      deaths: 0,
      shots_fired: 14,
      shots_hit: 11,
      precision_hits: 4,
      damage_dealt: 620,
      mission_id: 'm01_basic_training',
      mission_stars: 3,
    });

    expect(match.outcome).toBe('win');
    expect(match.accuracy).toBeCloseTo(78.6, 1);
    expect(gb.getProfile()?.wins).toBe(1);
    expect(gb.getState().missions['m01_basic_training']?.stars).toBe(3);
    expect(gb.getState().matches.length).toBe(1);
  });

  it('rejects service_role keys in client cloud config', () => {
    const gb = new GameBackend();
    const res = gb.setCloudConfig('https://demo.supabase.co', 'eyJ_service_role_secret');
    expect(res.ok).toBe(false);
    expect(res.error).toContain('service_role');
  });
});
