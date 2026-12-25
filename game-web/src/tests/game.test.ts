import { beforeEach, describe, expect, it } from 'vitest';
import { computeLevelFromXp, computeRankTier, GameBackend } from '../backend/GameBackend';
import { MultiplayerSync, sanitizeSafeChatText } from '../backend/MultiplayerSync';
import {
  BATTLE_PASS_REWARDS,
  BOSS_DEFINITIONS,
  CHARACTERS,
  COMPANIONS,
  CREATOR_BRANDING,
  EQUIPMENT,
  MISSIONS,
  RARITY_META,
  WEAPONS,
} from '../data/catalog';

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

describe('Mobeen Strike AR v2.1 — Complete Arsenal, Auth Recovery, Rooms, Loadouts & Settings Tests', () => {
  beforeEach(() => store.clear());

  it('verifies creator branding, Viper Pistol / Gaper / Onyx progression, 6 rarities & full catalog', () => {
    expect(CREATOR_BRANDING).toBe('Created & Developed by Sardar Mobeen');
    const secNames = WEAPONS.filter((w) => w.slot === 'secondary').map((w) => w.name);
    expect(secNames).toContain('Viper Pistol');
    expect(secNames).toContain('Gaper');
    expect(secNames).toContain('Onyx');
    expect(WEAPONS.filter((w) => w.slot === 'primary').length).toBeGreaterThanOrEqual(7);
    expect(EQUIPMENT.length).toBe(8);
    expect(Object.keys(RARITY_META)).toEqual(['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic']);
    expect(CHARACTERS.length).toBe(4);
    expect(COMPANIONS.length).toBe(3);
    expect(BATTLE_PASS_REWARDS.length).toBe(15);
    expect(MISSIONS.length).toBeGreaterThanOrEqual(11);
    expect(Object.keys(BOSS_DEFINITIONS)).toEqual(['omega_sentinel', 'plasma_leviathan', 'cyber_valkyrie']);
  });

  it('computes level & rank tiers accurately and sanitizes chat safely', () => {
    expect(computeLevelFromXp(0)).toBe(1);
    expect(computeLevelFromXp(180)).toBe(2);
    expect(computeRankTier(1500)).toBe('Gold I');
    expect(computeRankTier(3300)).toBe('Apex Legend');
    expect(sanitizeSafeChatText('<b>no cheat</b>')).toBe('bno ***/b');
  });

  it('supports 100% offline Guest Mode, 3-slot Loadouts, Daily Rewards, Factory customization, Store & Squads', async () => {
    const gb = new GameBackend();
    const guest = await gb.signInGuest('SardarMobeen');
    expect(guest.ok).toBe(true);
    expect(gb.getProfile()?.is_guest).toBe(true);
    expect(gb.isItemUnlocked('secondary', 'viper_pistol')).toBe(true);
    expect(gb.isItemUnlocked('primary', 'vanguard_plasma')).toBe(true);

    // 3rd weapon slot in active loadout
    gb.updateActiveLoadout({ special: 'viper_pistol' });
    expect(gb.getActiveLoadout().special).toBe('viper_pistol');

    // Operator helmet / gloves / emblem / banner persistence
    await gb.updateProfile({ helmet_skin: 'apex_gold_helm', gloves_skin: 'gold_command', emblem: 'cyber_falcon', banner: 'gold_dynasty' });
    expect(gb.getProfile()?.helmet_skin).toBe('apex_gold_helm');
    expect(gb.getProfile()?.banner).toBe('gold_dynasty');

    // Daily login reward
    const daily = await gb.claimDailyLoginReward();
    expect(daily.ok).toBe(true);
    expect((daily.coins || 0) >= 200).toBe(true);

    // Purchase EMP Pulse in Store
    const buy = await gb.purchaseItem({ type: 'grenade', id: 'emp_pulse', name: 'EMP Pulse', rarity: 'rare', cost: 450 });
    expect(buy.ok).toBe(true);
    expect(gb.isItemUnlocked('grenade', 'emp_pulse')).toBe(true);
    expect(gb.getState().transactions.length).toBeGreaterThanOrEqual(2);

    // Factory weapon customization
    await gb.saveWeaponCustomization('viper_pistol', { energyColor: '#ff2e63', animatedFinish: 'plasma_pulse', optics: true });
    expect(gb.getWeaponCustomization('viper_pistol').animatedFinish).toBe('plasma_pulse');
    expect(gb.getWeaponCustomization('viper_pistol').optics).toBe(true);

    // Match submission & Battle Pass tier claim
    const match = await gb.submitMatchResult({
      game_mode: 'capture_core',
      is_multiplayer: false,
      ar_mode: 'estimated_vision',
      duration_seconds: 55,
      outcome: 'win',
      kills: 10,
      deaths: 0,
      shots_fired: 16,
      shots_hit: 13,
      precision_hits: 5,
      damage_dealt: 840,
      mission_id: 'm01_basic_training',
      mission_stars: 3,
    });
    expect(match.outcome).toBe('win');
    expect(gb.getProfile()?.wins).toBe(1);

    const bp1 = await gb.claimBattlePassTier(1);
    expect(bp1.ok).toBe(true);

    // Squad creation
    const sq = await gb.createSquad('Cyber Falcons', 'FLCN', 'shield_apex');
    expect(sq.ok).toBe(true);
    expect(gb.getProfile()?.squad_tag).toBe('FLCN');
  });

  it('verifies 100% FREE private rooms for 1v1 (2P), 3P FFA, 5P FFA (no forced teams), 2v2 (4P), 3v3 (6P), 4v4 (8P), optional bots & rematch', async () => {
    const { backend } = await import('../backend/GameBackend');
    await backend.signInGuest('HostSardar');
    const coinsBefore = backend.getProfile()!.coins;
    const mp = new MultiplayerSync();

    // 1. Five-player Free-for-All: 5 friends compete individually, never forced into 2 teams
    const ffa5 = await mp.createRoom({
      roomName: 'Five Friends FFA',
      gameMode: 'ffa',
      isPrivate: true,
      requireHostApproval: true,
      botsEnabled: true,
      maxPlayers: 5,
      allowSpectators: true,
      transport: 'local_bots',
      customRules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(ffa5.ok).toBe(true);
    expect(ffa5.room?.participants.length).toBe(5);
    expect(ffa5.room?.participants.every((p) => p.team === 'ffa')).toBe(true);
    expect(ffa5.room?.participants.filter((p) => p.is_bot).every((b) => b.username.startsWith('[BOT]'))).toBe(true);
    // Attempting to switch to Alpha in FFA must NOT force FFA into teams
    mp.switchTeam('alpha');
    expect(mp.getRoom()?.participants[0].team).toBe('ffa');
    // Zero coins deducted — 100% FREE!
    expect(backend.getProfile()!.coins).toBe(coinsBefore);

    // 2. Three-player Free-for-All
    const ffa3 = await mp.createRoom({
      roomName: 'Three Friends FFA',
      gameMode: 'ffa',
      isPrivate: true,
      maxPlayers: 3,
      allowSpectators: true,
      transport: 'local_bots',
      customRules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(ffa3.ok).toBe(true);
    expect(ffa3.room?.participants.length).toBe(3);

    // 3. 1v1 (2P), 2v2 (4P), 3v3 (6P), 4v4 (8P) Team Battles + team switching + synced launch + rematch
    for (const [mode, expectedCount] of [
      ['1v1', 2],
      ['2v2', 4],
      ['3v3', 6],
      ['4v4', 8],
    ] as const) {
      const rm = await mp.createRoom({
        roomName: `${mode} Arena`,
        gameMode: mode,
        isPrivate: true,
        requireHostApproval: true,
        maxPlayers: expectedCount,
        allowSpectators: true,
        transport: 'local_bots',
        customRules: { scoreLimit: 20, timeLimitSec: 210, friendlyFire: false, abilitiesEnabled: true },
      });
      expect(rm.ok).toBe(true);
      expect(rm.room?.participants.length).toBe(expectedCount);
      mp.switchTeam('omega');
      expect(mp.getRoom()?.participants[0].team).toBe('omega');
      mp.toggleReady();
      const started = await mp.startMatchBroadcast();
      expect(started.matchId.length).toBeGreaterThan(5);
      expect(mp.getRoom()?.status).toBe('in_progress');
      mp.voteRematch();
      expect(mp.getRoom()?.rematch_votes.length).toBe(1);
    }

    const waText = mp.buildWhatsAppInviteMessage();
    expect(waText).toContain('FREE PRIVATE ROOM INVITE');
    expect(waText).toContain('https://mobeen-strike-ar.vercel.app/?join=');
    expect(waText.toLowerCase()).not.toContain('weatherwise');
    await mp.leaveRoom();
  });

  it('handles expired password recovery deep links and advanced settings', async () => {
    const gb = new GameBackend();
    await gb.signInGuest('CommanderTest');

    const rec = await gb.handleOAuthCallbackUrl(
      'com.sardarmobeen.mobeenstrikear://auth/callback?type=recovery&error=access_denied&error_description=Email+link+is+invalid+or+has+expired'
    );
    expect(rec.ok).toBe(false);
    expect(gb.isPasswordRecoveryActive).toBe(true);
    expect(gb.recoveryError).toContain('expired');
    gb.clearPasswordRecovery();
    expect(gb.isPasswordRecoveryActive).toBe(false);

    const updated = gb.updateSettings({
      graphics: 'ultra',
      orientationMode: 'landscape_lock',
      hudLayout: 'claw',
      resolutionScale: 0.85,
      adsSensitivity: 1.2,
      gyroEnabled: false,
    });
    expect(updated.graphics).toBe('ultra');
    expect(updated.orientationMode).toBe('landscape_lock');
    expect(updated.hudLayout).toBe('claw');
  });

  it('blocks service_role keys in client cloud config', () => {
    const gb = new GameBackend();
    const res = gb.setCloudConfig('https://demo.supabase.co', 'sb_secret_blocked');
    expect(res.ok).toBe(false);
  });

  it('v3.0.0: builds realistic articulated 3D weapons (bolt + magazine) & tactical operators, and enforces AABB building/boundary collision with walkable doorways', async () => {
    const { buildWeapon3D, buildCharacter3D } = await import('../three/ThreeAssetFactory');
    const { buildTacticalArena, resolveArenaCollision } = await import('../three/TacticalArenaBuilder');

    const countMeshes = (obj: { traverse: (cb: (o: unknown) => void) => void }) => {
      let n = 0;
      obj.traverse((o) => { if ((o as { isMesh?: boolean }).isMesh) n++; });
      return n;
    };

    const rifle = buildWeapon3D('vanguard_plasma', { optics: true, energyCore: true, coolingVent: true }, true);
    expect(countMeshes(rifle.group)).toBeGreaterThan(20);
    expect(countMeshes(rifle.boltGroup)).toBeGreaterThan(0);
    expect(countMeshes(rifle.magazineGroup)).toBeGreaterThan(0);

    const pistol = buildWeapon3D('viper_pistol', undefined, true);
    expect(countMeshes(pistol.group)).toBeGreaterThan(15);
    expect(countMeshes(pistol.boltGroup)).toBeGreaterThan(0);
    expect(countMeshes(pistol.magazineGroup)).toBeGreaterThan(0);

    const op = buildCharacter3D(CHARACTERS[0].id, '#3a4638', 'vanguard_plasma', {
      gender: 'female',
      jacketColor: '#2c3d52',
      pantColor: '#3a444d',
      maskColor: '#1a2029',
      backpackColor: '#2c3530',
    });
    expect(countMeshes(op)).toBeGreaterThan(25);

    const arena = buildTacticalArena('medium', 'urban_outpost');
    expect(arena.colliders.length).toBeGreaterThan(15);

    // Boundary clamp keeps player inside playable compound (±21.2m)
    const clamped = resolveArenaCollision(99, -99, 0.52, arena.colliders, arena.mapBounds);
    expect(clamped.x).toBeLessThanOrEqual(arena.mapBounds);
    expect(clamped.z).toBeGreaterThanOrEqual(-arena.mapBounds);

    // Command building front doorway (x = -9.0, z = -8.0) is open & walkable
    const throughDoor = resolveArenaCollision(-9.0, -8.0, 0.52, arena.colliders, arena.mapBounds);
    expect(Math.abs(throughDoor.x - -9.0)).toBeLessThan(0.05);
    expect(Math.abs(throughDoor.z - -8.0)).toBeLessThan(0.05);

    // Solid command building wall (x = -12.0, z = -8.0) pushes player out cleanly
    const blockedWall = resolveArenaCollision(-12.0, -8.0, 0.52, arena.colliders, arena.mapBounds);
    expect(Math.abs(blockedWall.z - -8.0)).toBeGreaterThan(0.4);
  });

  it('v4.0.0: enforces absolute WeatherWise isolation, 6 playable maps with indoor acoustics, realistic multi-rotor drones, 3-team 2v2v2 rooms, and authentic 20/30/50/100 PT + Diamond/Platinum rewards', async () => {
    const { APP_AUTH_URLS, APP_WEB_ORIGIN, backend } = await import('../backend/GameBackend');
    const { buildDrone3D } = await import('../three/ThreeAssetFactory');
    const { buildTacticalArena, isPointInsideZones } = await import('../three/TacticalArenaBuilder');
    const { PLAYABLE_MAPS } = await import('../data/catalog');

    // 1. Absolute WeatherWise Isolation in dedicated auth routes
    expect(APP_WEB_ORIGIN).toBe('https://mobeen-strike-ar.vercel.app');
    for (const url of Object.values(APP_AUTH_URLS)) {
      expect(url.toLowerCase()).not.toContain('weatherwise');
      expect(url.includes('mobeen-strike-ar.vercel.app') || url.includes('com.sardarmobeen.mobeenstrikear')).toBe(true);
    }

    // 2. All 6 Playable Maps build with real AABB colliders, spawnPoints & indoor zones
    expect(PLAYABLE_MAPS.length).toBe(6);
    for (const mp of PLAYABLE_MAPS) {
      const built = buildTacticalArena('medium', mp.id);
      expect(built.colliders.length).toBeGreaterThan(6);
      expect(built.spawnPoints.length).toBeGreaterThanOrEqual(4);
      expect(built.indoorZones.length).toBeGreaterThanOrEqual(1);
    }
    const cqb = buildTacticalArena('medium', 'indoor_cqb');
    expect(isPointInsideZones(0, 0, cqb.indoorZones)).toBe(true);

    // 3. Realistic multi-rotor 3D drones (4 rotors for quadcopter, 6 for heavy/boss hexacopter)
    const recon = buildDrone3D('scout_drone', '#38bdf8', false);
    expect(recon.rotors.length).toBe(4);
    const heavy = buildDrone3D('heavy_shield_drone', '#f97316', false);
    expect(heavy.rotors.length).toBe(6);
    const boss = buildDrone3D('boss_omega', '#ff2e63', true);
    expect(boss.rotors.length).toBe(6);

    // 4. Multi-Team 2v2v2 (3 Teams: Alpha / Omega / Delta) + 4-Team Custom
    await backend.signInGuest('TriSquadHost');
    const mp = new MultiplayerSync();
    const tri = await mp.createRoom({
      roomName: 'Tri-Squad 2v2v2',
      gameMode: '2v2v2',
      mapId: 'desert_outpost',
      teamCount: 3,
      botDifficulty: 'hard',
      isPrivate: true,
      botsEnabled: true,
      maxPlayers: 6,
      allowSpectators: true,
      transport: 'local_bots',
      customRules: { scoreLimit: 20, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(tri.ok).toBe(true);
    expect(tri.room?.participants.length).toBe(6);
    expect(tri.room?.participants.filter((p) => p.team === 'alpha').length).toBe(2);
    expect(tri.room?.participants.filter((p) => p.team === 'omega').length).toBe(2);
    expect(tri.room?.participants.filter((p) => p.team === 'delta').length).toBe(2);
    mp.switchTeam('delta');
    expect(mp.getRoom()?.participants[0].team).toBe('delta');
    await mp.leaveRoom();

    // 5. Authentic tiered completed-match rewards (20/30/50/100 PT + Diamonds & Platinum)
    const gb = new GameBackend();
    await gb.signInGuest('RewardTester');
    const mWin = await gb.submitMatchResult({
      game_mode: 'solo',
      is_multiplayer: false,
      ar_mode: 'practice_fallback',
      duration_seconds: 95,
      outcome: 'win',
      kills: 14,
      deaths: 1,
      shots_fired: 22,
      shots_hit: 18,
      precision_hits: 6,
      damage_dealt: 1200,
    });
    expect([20, 30, 50, 100]).toContain(mWin.coins_earned);
    expect((mWin.diamonds_earned || 0) > 0).toBe(true);
    expect((mWin.platinum_earned || 0) > 0).toBe(true);
  });
});
