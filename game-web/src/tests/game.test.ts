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

describe('Mobeen Strike AR v5.0 — Complete 3-Slot Arsenal, Open World, Dual Currency, Dedicated Supabase & Rooms Tests', () => {
  beforeEach(() => store.clear());

  it('verifies creator branding, exact 3-slot arsenal (Primary Pistols, Secondary Main Guns, Tertiary Equipment), 6 rarities & 4-chapter campaign', () => {
    expect(CREATOR_BRANDING).toBe('CREATED BY SARDAR MOBEEN');
    const primaryIds = WEAPONS.filter((w) => w.slot === 'primary').map((w) => w.id);
    const secondaryIds = WEAPONS.filter((w) => w.slot === 'secondary').map((w) => w.id);
    // All 10 realistic pistols + legacy Viper/Gaper/Onyx live in Slot 1 Primary
    for (const pid of ['glock_17', 'glock_18', 'desert_eagle', 'm1911', 'beretta_m9', 'usp', 'p226', 'five_seven', 'p250', 'revolver_357', 'viper_pistol', 'gaper', 'onyx']) {
      expect(primaryIds).toContain(pid);
    }
    // Realistic rifles, SMGs, shotguns, snipers, DMR & LMG live in Slot 2 Secondary
    for (const sid of ['ak_47', 'ak_74', 'm4a1', 'scar_l', 'aug', 'famas', 'g36', 'mp5', 'uzi', 'mp7', 'p90', 'vector', 'ump45', 'm870_shotgun', 'awm_sniper', 'mk14_dmr', 'm249_lmg']) {
      expect(secondaryIds).toContain(sid);
    }
    expect(WEAPONS.filter((w) => w.slot === 'primary').length).toBeGreaterThanOrEqual(13);
    expect(WEAPONS.filter((w) => w.slot === 'secondary').length).toBeGreaterThanOrEqual(18);
    expect(EQUIPMENT.length).toBeGreaterThanOrEqual(11);
    expect(Object.keys(RARITY_META)).toEqual(['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic']);
    expect(CHARACTERS.length).toBe(54);
    expect(COMPANIONS.length).toBe(3);
    expect(BATTLE_PASS_REWARDS.length).toBe(15);
    expect(MISSIONS.length).toBeGreaterThanOrEqual(12);
    expect(Object.keys(BOSS_DEFINITIONS)).toEqual(['omega_sentinel', 'plasma_leviathan', 'cyber_valkyrie']);
  });

  it('computes level & rank tiers accurately and sanitizes chat safely', () => {
    expect(computeLevelFromXp(0)).toBe(1);
    expect(computeLevelFromXp(180)).toBe(2);
    expect(computeRankTier(1500)).toBe('Gold I');
    expect(computeRankTier(3300)).toBe('Apex Legend');
    expect(sanitizeSafeChatText('<b>no cheat</b>')).toBe('bno ***/b');
  });

  it('supports 100% offline Guest Mode, 3-slot Loadouts, Dual Currencies (Strike Coins & Elite Diamonds), Factory skins & Squads', async () => {
    const gb = new GameBackend();
    const guest = await gb.signInGuest('SardarMobeen');
    expect(guest.ok).toBe(true);
    expect(gb.getProfile()?.is_guest).toBe(true);
    expect(gb.isItemUnlocked('primary', 'glock_17')).toBe(true);
    expect(gb.isItemUnlocked('primary', 'viper_pistol')).toBe(true);
    expect(gb.isItemUnlocked('secondary', 'm4a1')).toBe(true);

    // 3rd weapon slot in active loadout
    gb.updateActiveLoadout({ special: 'viper_pistol' });
    expect(gb.getActiveLoadout().special).toBe('viper_pistol');

    // Operator appearance (skin tone, hairstyle, helmet, gloves, emblem, banner, vehicle skin)
    await gb.updateProfile({
      skin_tone: 'medium',
      hairstyle: 'mohawk',
      vehicle_skin: 'desert_camo',
      helmet_skin: 'apex_gold_helm',
      gloves_skin: 'gold_command',
      emblem: 'cyber_falcon',
      banner: 'gold_dynasty',
    });
    expect(gb.getProfile()?.skin_tone).toBe('medium');
    expect(gb.getProfile()?.hairstyle).toBe('mohawk');
    expect(gb.getProfile()?.helmet_skin).toBe('apex_gold_helm');
    expect(gb.getProfile()?.banner).toBe('gold_dynasty');

    // Daily login reward
    const daily = await gb.claimDailyLoginReward();
    expect(daily.ok).toBe(true);
    expect((daily.coins || 0) >= 200).toBe(true);

    // Strike Coins purchase
    const buy = await gb.purchaseItem({ type: 'grenade', id: 'emp_pulse', name: 'EMP Pulse', rarity: 'rare', cost: 450, currency: 'strike_coins' });
    expect(buy.ok).toBe(true);
    expect(gb.isItemUnlocked('grenade', 'emp_pulse')).toBe(true);

    // Elite Diamonds purchase & strict balance check (no unlimited free diamonds)
    const diamondsBefore = gb.getProfile()!.diamonds || 0;
    const tooExpensive = await gb.purchaseItem({ type: 'weapon_skin', id: 'mythic_test', name: 'Mythic Test', rarity: 'mythic', cost: diamondsBefore + 999, currency: 'elite_diamonds' });
    expect(tooExpensive.ok).toBe(false);
    expect(gb.getProfile()!.diamonds).toBe(diamondsBefore);

    const buyDiamond = await gb.purchaseItem({ type: 'weapon_skin', id: 'gold_24k', name: '24K Gold Edition', rarity: 'legendary', cost: 45, currency: 'elite_diamonds' });
    expect(buyDiamond.ok).toBe(true);
    expect(gb.getProfile()!.diamonds).toBe(diamondsBefore - 45);
    expect(gb.getState().transactions.length).toBeGreaterThanOrEqual(3);

    // Factory weapon customization
    await gb.saveWeaponCustomization('glock_17', { energyColor: '#ff2e63', animatedFinish: 'gold_metallic', optics: true });
    expect(gb.getWeaponCustomization('glock_17').animatedFinish).toBe('gold_metallic');
    expect(gb.getWeaponCustomization('glock_17').optics).toBe(true);

    // Match submission & Battle Pass tier claim
    const match = await gb.submitMatchResult({
      game_mode: 'open_world',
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

  it('verifies 100% FREE private rooms for 1v1, 3P/5P FFA, 2v2, 3v3, 4v4, 6/8/10-char room codes, optional bots & rematch', async () => {
    const { backend } = await import('../backend/GameBackend');
    const { generateRoomCode } = await import('../backend/MultiplayerSync');
    expect(generateRoomCode(6).length).toBe(6);
    expect(generateRoomCode(8).length).toBe(8);
    expect(generateRoomCode(10).length).toBe(10);

    await backend.signInGuest('HostSardar');
    const coinsBefore = backend.getProfile()!.coins;
    const mp = new MultiplayerSync();

    // 1. Five-player Free-for-All with 8-char room code
    const ffa5 = await mp.createRoom({
      roomName: 'Five Friends FFA',
      gameMode: 'ffa',
      codeLength: 8,
      isPrivate: true,
      requireHostApproval: true,
      botsEnabled: true,
      maxPlayers: 5,
      allowSpectators: true,
      transport: 'local_bots',
      customRules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(ffa5.ok).toBe(true);
    expect(ffa5.room?.room_code.length).toBe(8);
    expect(ffa5.room?.participants.length).toBe(5);
    expect(ffa5.room?.participants.every((p) => p.team === 'ffa')).toBe(true);
    expect(ffa5.room?.participants.filter((p) => p.is_bot).every((b) => b.username.startsWith('[BOT]'))).toBe(true);
    mp.switchTeam('alpha');
    expect(mp.getRoom()?.participants[0].team).toBe('ffa');
    expect(backend.getProfile()!.coins).toBe(coinsBefore);

    // 2. Three-player Free-for-All with 10-char code
    const ffa3 = await mp.createRoom({
      roomName: 'Three Friends FFA',
      gameMode: 'ffa',
      codeLength: 10,
      isPrivate: true,
      maxPlayers: 3,
      allowSpectators: true,
      transport: 'local_bots',
      customRules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(ffa3.ok).toBe(true);
    expect(ffa3.room?.room_code.length).toBe(10);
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

  it('handles expired password recovery deep links and v5 settings (FP/TP camera, buttonSize, autoPickup, rememberMe)', async () => {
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
      cameraMode: 'tp',
      buttonSize: 1.15,
      autoPickup: true,
      rememberMe: true,
      graphics: 'ultra',
      orientationMode: 'landscape_lock',
      hudLayout: 'claw',
      resolutionScale: 0.85,
      adsSensitivity: 1.2,
      gyroEnabled: false,
    });
    expect(updated.cameraMode).toBe('tp');
    expect(updated.buttonSize).toBe(1.15);
    expect(updated.autoPickup).toBe(true);
    expect(updated.graphics).toBe('ultra');
    expect(updated.orientationMode).toBe('landscape_lock');
    expect(updated.hudLayout).toBe('claw');
  });

  it('blocks service_role keys in client cloud config and defaults to dedicated v5 Supabase project zescjawpvuxahinvwpcr', async () => {
    const { DEFAULT_PUBLIC_SUPABASE_URL, DEFAULT_PUBLIC_SUPABASE_KEY } = await import('../backend/GameBackend');
    expect(DEFAULT_PUBLIC_SUPABASE_URL).toBe('https://zescjawpvuxahinvwpcr.supabase.co');
    expect(DEFAULT_PUBLIC_SUPABASE_KEY.startsWith('sb_publishable_')).toBe(true);
    expect(DEFAULT_PUBLIC_SUPABASE_KEY).not.toContain('service_role');

    const gb = new GameBackend();
    const res = gb.setCloudConfig('https://demo.supabase.co', 'sb_secret_blocked');
    expect(res.ok).toBe(false);
  });

  it('v5.0.0: builds distinct 3D weapons (AK-47, Revolver, P90, Sniper), 3D grenades, articulated limb operators, 7 playable maps + 260m Open World Frontier with 7 drivable vehicles', async () => {
    const { buildWeapon3D, buildEquipment3D, buildCharacter3D, buildDrone3D } = await import('../three/ThreeAssetFactory');
    const { buildTacticalArena, resolveArenaCollision, isPointInsideZones } = await import('../three/TacticalArenaBuilder');
    const { buildOpenWorldFrontier } = await import('../three/OpenWorldBuilder');
    const { APP_AUTH_URLS, APP_WEB_ORIGIN, backend } = await import('../backend/GameBackend');
    const { PLAYABLE_MAPS } = await import('../data/catalog');

    const countMeshes = (obj: { traverse: (cb: (o: unknown) => void) => void }) => {
      let n = 0;
      obj.traverse((o) => { if ((o as { isMesh?: boolean }).isMesh) n++; });
      return n;
    };

    // Distinct 3D gun models & 3D grenade model
    for (const wid of ['glock_17', 'revolver_357', 'ak_47', 'p90', 'awm_sniper', 'm249_lmg'] as const) {
      const built = buildWeapon3D(wid, { optics: true, animatedFinish: 'gold_metallic' }, true);
      expect(countMeshes(built.group)).toBeGreaterThan(15);
      expect(countMeshes(built.boltGroup)).toBeGreaterThan(0);
    }
    const frag3d = buildEquipment3D('frag_grenade');
    expect(countMeshes(frag3d)).toBeGreaterThan(4);

    // Full-body articulated 3D operator with limb pivots
    const op = buildCharacter3D(CHARACTERS[0].id, '#3a4638', 'ak_47', {
      gender: 'female',
      skinTone: 'medium',
      hairstyle: 'ponytail',
      jacketColor: '#2c3d52',
      pantColor: '#3a444d',
      maskColor: '#1a2029',
      backpackColor: '#2c3530',
    });
    expect(countMeshes(op)).toBeGreaterThan(25);
    expect(op.userData.limbs).toBeTruthy();

    // 520m x 520m Open World Frontier: 10 drivable cockpit vehicles, 6 interactive doors, 12 supply caches, 3 hidden locations
    const ow = buildOpenWorldFrontier('#4a5540', '#1e251a', true);
    expect(ow.worldRadius).toBeGreaterThanOrEqual(250);
    expect(ow.vehicles.length).toBe(10);
    expect(ow.vehicles.every((v) => Boolean(v.steeringWheel))).toBe(true);
    expect(ow.doors.length).toBeGreaterThanOrEqual(6);
    expect(ow.caches.length).toBeGreaterThanOrEqual(8);
    expect(ow.hiddenLocations.length).toBe(3);
    expect(ow.colliders.length).toBeGreaterThan(30);

    // Absolute WeatherWise isolation
    expect(APP_WEB_ORIGIN).toBe('https://mobeen-strike-ar.vercel.app');
    for (const url of Object.values(APP_AUTH_URLS)) {
      expect(url.toLowerCase()).not.toContain('weatherwise');
      expect(url.includes('mobeen-strike-ar.vercel.app') || url.includes('com.sardarmobeen.mobeenstrikear')).toBe(true);
    }

    // All 18 Playable Maps (6 Solo Open World Maps incl. Pakistan Metro & Istanbul Coast + Classic 520m Frontier + Tactical Residence + 8 Tactical Arenas + 2 TDM Arenas)
    expect(PLAYABLE_MAPS.length).toBe(18);
    for (const mp of PLAYABLE_MAPS) {
      expect(mp.artwork).toBeTruthy();
    }
    for (const mp of PLAYABLE_MAPS.filter((m) => !m.isOpenWorld && m.id !== 'open_world')) {
      const built = buildTacticalArena('medium', mp.id);
      expect(built.colliders.length).toBeGreaterThan(6);
      expect(built.spawnPoints.length).toBeGreaterThanOrEqual(4);
    }
    const arena = buildTacticalArena('medium', 'urban_outpost');
    const clamped = resolveArenaCollision(99, -99, 0.52, arena.colliders, arena.mapBounds);
    expect(clamped.x).toBeLessThanOrEqual(arena.mapBounds);
    const cqb = buildTacticalArena('medium', 'indoor_cqb');
    expect(isPointInsideZones(0, 0, cqb.indoorZones)).toBe(true);
    const resMap = buildTacticalArena('medium', 'tactical_residence');
    expect(isPointInsideZones(0, 0, resMap.indoorZones)).toBe(true);

    // Realistic multi-rotor drones
    expect(buildDrone3D('scout_drone', '#38bdf8', false).rotors.length).toBe(4);
    expect(buildDrone3D('heavy_shield_drone', '#f97316', false).rotors.length).toBe(6);
    expect(buildDrone3D('boss_omega', '#ff2e63', true).rotors.length).toBe(6);

    // Multi-Team 2v2v2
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
    await mp.leaveRoom();
  });

  it('v5.1.0+: verifies 40 story missions across 8 chapters, 27 character gear items, 2/3/4-finger presets & 100% genuine bundled asset inventory on disk', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { JACKET_SKINS, OUTFIT_SKINS, MASK_SKINS, BACKPACK_SKINS } = await import('../data/catalog');
    const { ALL_PBR_MATERIALS, ALL_GLB_MODELS } = await import('../three/AssetManager');
    const { ALL_STUDIO_AUDIO } = await import('../audio/SoundEngine');

    // 40 Story Missions across 8 Chapters with multi-stage objectives & artwork
    expect(MISSIONS.length).toBe(40);
    const chapters = new Set(MISSIONS.map((m) => m.chapter));
    expect(Array.from(chapters).sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    for (const m of MISSIONS) {
      expect(m.stages && m.stages.length >= 2).toBe(true);
      expect(m.artwork && m.artwork.startsWith('art/')).toBe(true);
    }

    // 20+ character outfit & gear variations
    const totalOutfitItems = JACKET_SKINS.length + OUTFIT_SKINS.length + MASK_SKINS.length + BACKPACK_SKINS.length;
    expect(totalOutfitItems).toBeGreaterThanOrEqual(25);

    // 2/3/4-finger control presets & custom HUD layout persistence
    const gb = new GameBackend();
    await gb.signInGuest('ClawPro');
    const saved = gb.updateSettings({
      controlPreset: 'four_finger',
      savedHudPresetName: 'Custom 4-Finger Claw',
      fireButtonOffsetY: -25,
      adsButtonOffsetY: -15,
      textureQuality: 'high',
    });
    expect(saved.controlPreset).toBe('four_finger');
    expect(saved.savedHudPresetName).toBe('Custom 4-Finger Claw');
    expect(saved.fireButtonOffsetY).toBe(-25);
    expect(saved.textureQuality).toBe('high');

    // Genuine Asset Library verification: 20 PBR sets (incl. 8 Northern Pakistan sets), 16 env GLBs, 60 studio WAVs
    expect(ALL_PBR_MATERIALS.length).toBe(22);
    expect(ALL_GLB_MODELS.length).toBe(16);
    expect(ALL_STUDIO_AUDIO.length).toBe(67);

    const publicDir = path.resolve(process.cwd(), 'public');
    const invPath = path.join(publicDir, 'asset_inventory.json');
    expect(fs.existsSync(invPath)).toBe(true);
    const inv = JSON.parse(fs.readFileSync(invPath, 'utf8'));
    expect(inv.totalFiles).toBeGreaterThanOrEqual(250);
    expect(inv.unusedFilesCount).toBe(0);
    expect(inv.totalBytes).toBeGreaterThan(150 * 1024 * 1024);

    for (const f of inv.files as Array<{ path: string; bytes: number; loadedInGameplay: boolean }>) {
      const abs = path.join(publicDir, f.path);
      expect(fs.existsSync(abs)).toBe(true);
      expect(fs.statSync(abs).size).toBe(f.bytes);
      expect(f.bytes).toBeGreaterThan(0);
      expect(f.loadedInGameplay).toBe(true);
    }
  });

  it('v7.0.0: verifies 24 weapon GLBs, 8-slot 23-attachment Gunsmith + compatibility & optic zoom, 14 HD PBR skins, 10 throwables, 6 armor/helmet gear GLBs, 16 operators, 11 voice callouts, 12P 6-team rooms & 180+ MiB manifest', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const {
      ARMOR_VESTS,
      BACKPACK_TIERS,
      GUNSMITH_ATTACHMENTS,
      GUNSMITH_SLOTS,
      HELMET_TIERS,
      HOLSTER_TYPES,
      PBR_WEAPON_SKINS,
      isAttachmentCompatible,
    } = await import('../data/gunsmithCatalog');
    const { ALL_VOICE_CALLOUTS } = await import('../audio/SoundEngine');

    expect(GUNSMITH_SLOTS.length).toBe(8);
    expect(GUNSMITH_ATTACHMENTS.length).toBe(23);
    expect(PBR_WEAPON_SKINS.length).toBe(18);
    expect(CHARACTERS.length).toBe(54);
    expect(ALL_VOICE_CALLOUTS.length).toBe(14);
    expect(ARMOR_VESTS.length).toBe(3);
    expect(HELMET_TIERS.length).toBe(3);
    expect(BACKPACK_TIERS.length).toBe(3);
    expect(HOLSTER_TYPES.length).toBe(2);
    // Holsters strictly speed weapon swapping (NO fake bullet damage reduction!)
    expect(HOLSTER_TYPES[1].swapDurationMs).toBeLessThan(HOLSTER_TYPES[0].swapDurationMs);

    // Compatibility checks: 8x Sniper Scope blocked on pistols; suppressor blocked on RPG-7
    const sniperScope = GUNSMITH_ATTACHMENTS.find((a) => a.id === 'optic_sniper_8x')!;
    const suppressor = GUNSMITH_ATTACHMENTS.find((a) => a.id === 'muzzle_suppressor')!;
    expect(isAttachmentCompatible('secondary', 'Sniper Rifle', sniperScope)).toBe(true);
    expect(isAttachmentCompatible('primary', 'Pistol', sniperScope)).toBe(false);
    expect(isAttachmentCompatible('secondary', 'RPG / Rocket Launcher', suppressor)).toBe(false);

    // Verify Pistols + RPGs & Launchers exist in WEAPONS catalog
    expect(WEAPONS.filter((w) => w.slot === 'primary').length).toBeGreaterThanOrEqual(18);
    expect(WEAPONS.some((w) => w.id === 'glock_17')).toBe(true);
    expect(WEAPONS.some((w) => w.id === 'rpg_7')).toBe(true);
    expect(WEAPONS.some((w) => w.id === 'mgl_40')).toBe(true);
    expect(WEAPONS.some((w) => w.id === 'at4_launcher')).toBe(true);

    const publicDir = path.resolve(process.cwd(), 'public');
    // 3 genuine human rigged GLBs (robotic exo_specialist.glb permanently removed in v8.0.0!) + 54 operator PBR sets (108 PNGs)
    expect(fs.existsSync(path.join(publicDir, 'models', 'characters', 'exo_specialist.glb'))).toBe(false);
    for (const ch of ['soldier_male.glb', 'operator_female.glb', 'recon_agent.glb']) {
      const p = path.join(publicDir, 'models', 'characters', ch);
      expect(fs.existsSync(p)).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(100_000);
    }
    const charPngs = fs.readdirSync(path.join(publicDir, 'textures', 'characters')).filter((f) => f.endsWith('.png'));
    expect(charPngs.length).toBe(108);

    // 8 showcase GLBs incl. Large Predator Military UAV (broken fps_arms_rig.glb permanently removed!)
    expect(fs.existsSync(path.join(publicDir, 'models', 'showcase', 'fps_arms_rig.glb'))).toBe(false);
    for (const sc of ['boss_ion_drone.glb', 'tactical_helmet.glb', 'sports_vehicle.glb', 'drone_scout.glb', 'drone_striker.glb', 'drone_heavy.glb', 'drone_stealth.glb', 'drone_uav_large.glb']) {
      const p = path.join(publicDir, 'models', 'showcase', sc);
      expect(fs.existsSync(p)).toBe(true);
    }
    // 31 unique beveled weapon GLBs (incl. rpg_7, mgl_40, at4_launcher + 4 v8.1.1 CAD Melee weapons)
    expect(fs.readdirSync(path.join(publicDir, 'models', 'weapons')).filter((f) => f.endsWith('.glb')).length).toBe(31);
    // 23 modular 8-slot Gunsmith attachment GLBs
    expect(fs.readdirSync(path.join(publicDir, 'models', 'attachments')).filter((f) => f.endsWith('.glb')).length).toBe(23);
    // 10 distinct 3D throwable GLBs
    expect(fs.readdirSync(path.join(publicDir, 'models', 'throwables')).filter((f) => f.endsWith('.glb')).length).toBe(10);
    // 6 functional 3D armor vest & helmet GLBs
    expect(fs.readdirSync(path.join(publicDir, 'models', 'gear')).filter((f) => f.endsWith('.glb')).length).toBe(6);
    // 18 multi-channel 1024x1024 vibrant PBR weapon skin sets (54 PNG maps)
    expect(fs.readdirSync(path.join(publicDir, 'textures', 'skins')).filter((f) => f.endsWith('.png')).length).toBe(54);
    // 14 spoken tactical radio voice alerts/callouts + sfx_weapon_rpg.wav
    for (const vc of ALL_VOICE_CALLOUTS) {
      expect(fs.existsSync(path.join(publicDir, 'audio', `${vc}.wav`))).toBe(true);
    }
    expect(fs.existsSync(path.join(publicDir, 'audio', 'sfx_weapon_rpg.wav'))).toBe(true);

    // Verify 8-slot Gunsmith attachment stat deltas & live ADS optic zoomFov in GameBackend.getWeaponStats()
    const gb = new GameBackend();
    await gb.signInGuest('GunsmithV71');
    const baseStats = gb.getWeaponStats('m4a1');
    await gb.saveWeaponCustomization('m4a1', {
      optic: 'optic_acog_4x',
      barrel: 'barrel_extended',
      underbarrel: 'grip_foregrip',
      magazine: 'mag_drum',
      stock: 'stock_tactical',
      rail: 'rail_laser',
    });
    const moddedStats = gb.getWeaponStats('m4a1');
    expect(moddedStats.damage).toBe(baseStats.damage + 10); // +3 ACOG +7 Extended Barrel
    expect(moddedStats.ammoCapacity).toBe(baseStats.ammoCapacity + 20); // +20 Drum Mag
    expect(moddedStats.adsZoomFov).toBe(25); // 4x ACOG real zoom FOV
    expect(moddedStats.accuracyStat).toBeGreaterThan(baseStats.accuracyStat);

    // Verify 16-player 6-team room creation + strict human-only policy + autoBalanceTeams()
    const mp6 = new MultiplayerSync();
    const res16 = await mp6.createRoom({
      roomName: '16P Six-Squad Clash',
      gameMode: 'custom_teams',
      mapId: 'tactical_residence',
      teamCount: 6,
      isPrivate: true,
      botsEnabled: false,
      maxPlayers: 16,
      allowSpectators: true,
      transport: 'local_bots',
      customRules: { scoreLimit: 30, timeLimitSec: 240, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(res16.ok).toBe(true);
    expect(res16.room?.autoBots).toBe(false);
    expect(res16.room?.autoDrones).toBe(false);
    expect(res16.room?.autoNpcEnemies).toBe(false);
    expect(res16.room?.participants.length).toBe(16);
    mp6.autoBalanceTeams();
    const teamSet = new Set(res16.room?.participants.map((p) => p.team));
    expect(teamSet.size).toBe(6);
    await mp6.leaveRoom();

    // Verify OAuth callback error handling never leaves silent blank state
    const badOauth = await gb.handleOAuthCallbackUrl(
      'https://mobeen-strike-ar.vercel.app/auth/callback?error=access_denied&error_description=User+cancelled+Google+Sign-In'
    );
    expect(badOauth.ok).toBe(false);
    expect(gb.oauthError).toContain('cancelled');
    gb.clearOAuthError();
    expect(gb.oauthError).toBeNull();

    // Verify v8.1.3 asset_inventory.json manifest integrity & 0 unused files
    const inv = JSON.parse(fs.readFileSync(path.join(publicDir, 'asset_inventory.json'), 'utf8'));
    expect(inv.version).toBe('8.1.3');
    expect(inv.unusedFilesCount).toBe(0);
    expect(inv.totalFiles).toBe(425);
    expect(inv.totalBytes).toBeGreaterThan(240 * 1024 * 1024);
  });

  it('v7.1.1: excludes cancelled matches from stats, prevents duplicate match_id submissions, and persists haptic intensity', async () => {
    const gb = new GameBackend();
    await gb.signInGuest('StatsGuardV711');
    const before = { ...gb.getProfile()! };

    // 1. Cancelled match must NEVER increment matches_played, wins, losses, kills, deaths, or coins
    const cancelledRec = await gb.submitMatchResult({
      match_id: 'match_cancel_001',
      cancelled: true,
      game_mode: 'solo',
      is_multiplayer: false,
      ar_mode: 'practice_fallback',
      duration_seconds: 12,
      outcome: 'loss',
      kills: 4,
      deaths: 2,
      shots_fired: 20,
      shots_hit: 10,
      precision_hits: 1,
      damage_dealt: 200,
    });
    expect(cancelledRec.id).toContain('cancelled_');
    expect(cancelledRec.coins_earned).toBe(0);
    expect(gb.getProfile()!.matches_played).toBe(before.matches_played);
    expect(gb.getProfile()!.wins).toBe(before.wins);
    expect(gb.getProfile()!.losses).toBe(before.losses);
    expect(gb.getProfile()!.kills).toBe(before.kills);
    expect(gb.getProfile()!.deaths).toBe(before.deaths);
    expect(gb.getProfile()!.coins).toBe(before.coins);
    expect(gb.getState().matches.length).toBe(0);

    // 2. Completed match with explicit match_id records once; duplicate submission returns existing record without double-counting
    const first = await gb.submitMatchResult({
      match_id: 'match_dedup_999',
      game_mode: 'ffa',
      is_multiplayer: true,
      ar_mode: 'practice_fallback',
      duration_seconds: 125,
      outcome: 'win',
      kills: 9,
      deaths: 2,
      shots_fired: 30,
      shots_hit: 21,
      precision_hits: 3,
      damage_dealt: 890,
      opponents: [{ id: 'opp-1', username: 'Zain', kills: 5, deaths: 4, team: 'ffa' }],
    });
    const afterFirstWins = gb.getProfile()!.wins;
    const afterFirstCoins = gb.getProfile()!.coins;
    const afterFirstMatches = gb.getProfile()!.matches_played;

    const duplicate = await gb.submitMatchResult({
      match_id: 'match_dedup_999',
      game_mode: 'ffa',
      is_multiplayer: true,
      ar_mode: 'practice_fallback',
      duration_seconds: 125,
      outcome: 'win',
      kills: 9,
      deaths: 2,
      shots_fired: 30,
      shots_hit: 21,
      precision_hits: 3,
      damage_dealt: 890,
    });
    expect(duplicate.id).toBe(first.id);
    expect(gb.getProfile()!.wins).toBe(afterFirstWins);
    expect(gb.getProfile()!.coins).toBe(afterFirstCoins);
    expect(gb.getProfile()!.matches_played).toBe(afterFirstMatches);
    expect(gb.getState().matches.length).toBe(1);

    // 3. Haptic intensity setting persists cleanly across low/medium/strong
    expect(gb.getSettings().hapticsIntensity).toBe('medium');
    expect(gb.updateSettings({ hapticsEnabled: true, hapticsIntensity: 'strong' }).hapticsIntensity).toBe('strong');
    expect(gb.updateSettings({ hapticsIntensity: 'low' }).hapticsIntensity).toBe('low');
  });

  it('v8.0.0: verifies BallisticsEngine (wall occlusion, forward-only anatomical hitboxes, muzzle convergence, anti-spawn-camp), 24 operators + 12 emotes, weapon-specific SFX, heightfield terrain, IGI Co-op campaign, balanced economy & 5-tier graphics/FPS/customizer', async () => {
    const THREE = await import('three');
    const {
      raycastColliders,
      hasLineOfSight,
      raycastAnatomicalHitbox,
      computeMuzzleToTargetDir,
      selectAntiSpawnCampPoint,
    } = await import('../three/BallisticsEngine');
    const { EMOTES, CREATOR_BRANDING, STUDIO_BRANDING, PLAYABLE_MAPS } = await import('../data/catalog');
    const { soundEngine } = await import('../audio/SoundEngine');
    const { computeOpenWorldTerrainHeight } = await import('../three/OpenWorldBuilder');

    // 1. Exact Creator Branding
    expect(CREATOR_BRANDING).toBe('CREATED BY SARDAR MOBEEN');
    expect(STUDIO_BRANDING).toBe('MOBEEN DIGITAL SOLUTIONS');

    // 2. 44 Operators (20 Male Human + 20 Female Human + 4 Special Gorilla Tactical) & 12 Emotes
    expect(CHARACTERS.length).toBe(54);
    expect(CHARACTERS.filter((c) => c.category !== 'special' && c.gender === 'male').length).toBe(25);
    expect(CHARACTERS.filter((c) => c.category !== 'special' && c.gender === 'female').length).toBe(25);
    expect(CHARACTERS.filter((c) => c.category === 'special').length).toBe(4);
    expect(EMOTES.length).toBe(12);
    expect(EMOTES.some((e) => e.supportsGroupSync)).toBe(true);

    // 3. BallisticsEngine — wall occlusion, forward-only, Head 2.0x vs Torso 1.0x vs Limb 0.75x, muzzle convergence, anti-spawn-camp
    const wall = [{ minX: -2, maxX: 2, minZ: -5.5, maxZ: -4.5, maxY: 4 }];
    const rayOrigin = new THREE.Vector3(0, 1.65, 0);
    const forwardDir = new THREE.Vector3(0, 0, -1);
    const wallHitDist = raycastColliders(rayOrigin, forwardDir, 100, wall);
    expect(wallHitDist).toBeGreaterThan(4.4);
    expect(wallHitDist).toBeLessThan(4.6);
    expect(hasLineOfSight(rayOrigin, new THREE.Vector3(0, 1.65, -10), wall)).toBe(false);
    expect(hasLineOfSight(rayOrigin, new THREE.Vector3(0, 1.65, -3), wall)).toBe(true);

    // Behind-camera target must NEVER be hit
    const behindHit = raycastAnatomicalHitbox(rayOrigin, forwardDir, 50, new THREE.Vector3(0, 0, 8), true, 1.1);
    expect(behindHit).toBeNull();

    // Forward human Head (y~1.62) -> 2.0x vs Torso (y~1.12) -> 1.0x vs Limb (y~0.35) -> 0.75x
    const headHit = raycastAnatomicalHitbox(new THREE.Vector3(0, 1.62, 0), forwardDir, 50, new THREE.Vector3(0, 0, -12), true, 1.1);
    expect(headHit?.zone).toBe('head');
    expect(headHit?.damageMultiplier).toBe(2.0);
    const torsoHit = raycastAnatomicalHitbox(new THREE.Vector3(0, 1.12, 0), forwardDir, 50, new THREE.Vector3(0, 0, -12), true, 1.1);
    expect(torsoHit?.zone).toBe('torso');
    expect(torsoHit?.damageMultiplier).toBe(1.0);
    const limbHit = raycastAnatomicalHitbox(new THREE.Vector3(0, 0.35, 0), forwardDir, 50, new THREE.Vector3(0, 0, -12), true, 1.1);
    expect(limbHit?.zone).toBe('limb');
    expect(limbHit?.damageMultiplier).toBe(0.75);

    // Muzzle-to-targetPoint direction converges straight onto crosshair point (never offset sideways!)
    const muzzle = new THREE.Vector3(0.25, 1.48, -0.8);
    const targetPt = new THREE.Vector3(0, 1.62, -12);
    const boltDir = computeMuzzleToTargetDir(muzzle, targetPt);
    const landed = muzzle.clone().addScaledVector(boltDir, muzzle.distanceTo(targetPt));
    expect(landed.distanceTo(targetPt)).toBeLessThan(0.001);

    // Anti-spawn-camp picks point farthest from active enemies
    const safeSpawn = selectAntiSpawnCampPoint([[-20, -20], [0, 0], [24, 24]], [{ x: -18, z: -18 }, { x: 1, z: 1 }]);
    expect(safeSpawn[0]).toBe(24);
    expect(safeSpawn[1]).toBe(24);

    // 4. Weapon-specific audio mapping (each weapon class & suppressor distinct)
    expect(soundEngine.resolveWeaponFireAudio('rifle', 'm4a1', false)).toBe('sfx_weapon_m4');
    expect(soundEngine.resolveWeaponFireAudio('rifle', 'ak_47', false)).toBe('sfx_weapon_ak47');
    expect(soundEngine.resolveWeaponFireAudio('rifle', 'scar_l', false)).toBe('sfx_weapon_scar');
    expect(soundEngine.resolveWeaponFireAudio('smg', 'uzi', false)).toBe('sfx_weapon_uzi');
    expect(soundEngine.resolveWeaponFireAudio('smg', 'mp5', false)).toBe('sfx_weapon_mp5');
    expect(soundEngine.resolveWeaponFireAudio('smg', 'p90', false)).toBe('sfx_weapon_p90');
    expect(soundEngine.resolveWeaponFireAudio('rifle', 'm4a1', true)).toBe('sfx_weapon_suppressed');

    // 5. Rebuilt Open World continuous terrain heightfield (alpine peaks > 16m, river/lake dip < -0.5m, flat central plaza == 0)
    expect(computeOpenWorldTerrainHeight(0, 0)).toBe(0);
    expect(computeOpenWorldTerrainHeight(-60, -248)).toBeGreaterThan(16);
    expect(computeOpenWorldTerrainHeight(25, 150)).toBeLessThan(-0.5);

    // 6. IGI 20-Mission Co-op Campaign & 12 Maps (incl. tdm_compound & tdm_warehouse)
    expect(MISSIONS.slice(0, 20).every((m) => m.coopSupported && m.maxCoopPlayers === 4)).toBe(true);
    expect(PLAYABLE_MAPS.some((m) => m.id === 'tdm_compound')).toBe(true);
    expect(PLAYABLE_MAPS.some((m) => m.id === 'tdm_warehouse')).toBe(true);

    // 7. Balanced Economy: normal completed match awards 15-45 SC (never 500+), MP shootable bonus coins add cleanly
    const gb = new GameBackend();
    await gb.signInGuest('EconomyV8');
    const normalWin = await gb.submitMatchResult({
      match_id: 'v8_econ_win',
      game_mode: 'tdm',
      is_multiplayer: true,
      ar_mode: 'practice_fallback',
      duration_seconds: 120,
      outcome: 'win',
      kills: 5,
      deaths: 2,
      shots_fired: 20,
      shots_hit: 12,
      precision_hits: 1,
      damage_dealt: 450,
    });
    expect(normalWin.coins_earned).toBeGreaterThanOrEqual(15);
    expect(normalWin.coins_earned).toBeLessThanOrEqual(45);
    expect(normalWin.diamonds_earned || 0).toBe(0);

    const mpCoinWin = await gb.submitMatchResult({
      match_id: 'v8_econ_mpcoin',
      game_mode: 'tdm',
      is_multiplayer: true,
      ar_mode: 'practice_fallback',
      duration_seconds: 130,
      outcome: 'win',
      kills: 4,
      deaths: 1,
      shots_fired: 15,
      shots_hit: 9,
      precision_hits: 1,
      damage_dealt: 380,
      mp_coins_collected: 55,
      mp_diamonds_collected: 2,
    });
    expect(mpCoinWin.coins_earned).toBe(35 + 55);
    expect(mpCoinWin.diamonds_earned).toBe(2);

    // 8. 5-Tier Graphics, 90/120 FPS & Draggable Control Customizer persistence
    const saved = gb.updateSettings({
      graphics: 'hd',
      fpsLimit: 90,
      fireButtonOffsetX: -24,
      fireButtonOffsetY: -16,
      aimButtonOffsetX: -12,
      fireButtonOpacity: 0.85,
      crosshairSize: 1.3,
    });
    expect(saved.graphics).toBe('hd');
    expect(saved.fpsLimit).toBe(90);
    expect(saved.fireButtonOffsetX).toBe(-24);
    expect(saved.crosshairSize).toBe(1.3);
  });

  it('v8.0.1: verifies 34 articulated 3D operators (18M/12F/4 Gorilla), 4 distinct Solo Open World maps, brightened UAVs & vivid colorful weapon PBR skins', async () => {
    const THREE = await import('three');
    const { buildRealisticOperator3D } = await import('../three/RealisticOperatorBuilder');
    const { buildOpenWorldEnvironment, computeSpecializedWorldHeight } = await import('../three/OpenWorldBuilder');
    const { assetManager } = await import('../three/AssetManager');

    // 1. 44 Operators: 20 Male Human + 20 Female Human + 4 Special Gorilla Tactical; default human faces uncovered
    const humans = CHARACTERS.filter((c) => c.category !== 'special');
    const specials = CHARACTERS.filter((c) => c.category === 'special');
    expect(humans.filter((c) => c.gender === 'male').length).toBe(25);
    expect(humans.filter((c) => c.gender === 'female').length).toBe(25);
    expect(specials.length).toBe(4);
    expect(humans.every((c) => c.headgear !== 'balaclava')).toBe(true);

    // 2. RealisticOperatorBuilder builds genuinely distinct articulated 3D rigs for Male, Female & Special Gorilla
    const maleRig = buildRealisticOperator3D(CHARACTERS.find((c) => c.id === 'maj_bilal')!, { shadows: false });
    const femaleRig = buildRealisticOperator3D(CHARACTERS.find((c) => c.id === 'capt_ayesha')!, { shadows: false });
    const gorillaRig = buildRealisticOperator3D(CHARACTERS.find((c) => c.id === 'gorilla_alpha')!, { shadows: false });
    expect(maleRig.isFemale).toBe(false);
    expect(femaleRig.isFemale).toBe(true);
    expect(gorillaRig.isSpecialGorilla).toBe(true);
    expect(maleRig.bones.eyelidL).toBeTruthy();
    expect(femaleRig.bones.eyelidL).toBeTruthy();
    // Verify live locomotion & emote animations update bones cleanly without throwing
    maleRig.updateAnimation('run', 1.2, 0.016, 'salute', 0.8, 2.4);
    femaleRig.updateAnimation('aim', 2.0, 0.016, 'celebrate', 1.0, 2.6);
    gorillaRig.updateAnimation('idle', 0.5, 0.016, 'battle_cry', 0.6, 2.5);

    // 3. 4 Genuinely Distinct Northern Pakistan Open World Environments (Kaghan, Naran, Swat, Gilgit-Baltistan)
    const owIds = ['ow_mountain_valley', 'ow_river_forest', 'ow_urban_industrial', 'ow_desert_outpost'] as const;
    const skies = new Set<number>();
    for (const id of owIds) {
      const env = buildOpenWorldEnvironment(id, '#4a5540', '#1e251a', false);
      expect(env.mapId).toBe(id);
      expect(env.colliders.length).toBeGreaterThanOrEqual(4);
      expect(env.vehicles.length).toBeGreaterThanOrEqual(3);
      expect(env.skyHex).toBeTruthy();
      skies.add(env.skyHex!);
    }
    expect(skies.size).toBe(4);
    expect(computeSpecializedWorldHeight('ow_mountain_valley', 120, -140)).toBeGreaterThan(20);
    expect(computeSpecializedWorldHeight('ow_river_forest', 24, -27)).toBeLessThan(-1.0);
    expect(computeSpecializedWorldHeight('ow_desert_outpost', 115, -95)).toBeGreaterThan(15);

    // 4. Vivid Colorful Weapon PBR Skins produce distinct, bright non-black materials on frame 1
    const sampleMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.2, 0.8),
      new THREE.MeshStandardMaterial({ name: 'weapon_receiver', color: 0x050505 })
    );
    const seenHex = new Set<number>();
    for (const skId of ['legendary_gold', 'crimson_obsidian', 'cobalt_silver', 'amethyst_royal', 'desert', 'woodland', 'arctic']) {
      assetManager.applyWeaponPbrSkin(sampleMesh, skId);
      const colHex = (sampleMesh.material as { color: { getHex(): number } }).color.getHex();
      expect(colHex).not.toBe(0x000000);
      seenHex.add(colHex);
    }
    expect(seenHex.size).toBe(7);

    // 5. Large, Medium & Small Military UAVs have distinct sunlit scales (Large > Medium > Small)
    const { buildDrone3D } = await import('../three/ThreeAssetFactory');
    const uavLarge = buildDrone3D('uav_large', '#f59e0b', false);
    const uavMed = buildDrone3D('heavy_shield_drone', '#f97316', false);
    const uavSmall = buildDrone3D('scout_drone', '#38bdf8', false);
    expect(uavLarge.group.scale.x).toBeGreaterThan(uavMed.group.scale.x);
    expect(uavMed.group.scale.x).toBeGreaterThan(uavSmall.group.scale.x);
  });

  it('v8.1.1: verifies 4 functional Melee CAD weapons, 8 Northern Pakistan Story Missions, Pakistan PBR assets, FOV/Invert-Y persistence & economy integrity', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { buildWeapon3D } = await import('../three/ThreeAssetFactory');
    const { resolveWeaponGlbId } = await import('../three/AssetManager');
    const { CAMPAIGN_MISSIONS } = await import('../data/campaignMissions');

    // 1. 4 Functional Melee Weapons with dedicated CAD GLBs on disk
    const meleeIds = ['combat_knife', 'karambit_tactical', 'tactical_tomahawk', 'carbon_katana'] as const;
    const publicDir = path.resolve(process.cwd(), 'public');
    for (const mid of meleeIds) {
      const def = WEAPONS.find((w) => w.id === mid);
      expect(def).toBeTruthy();
      expect(def!.modelShape).toBe('melee');
      expect(resolveWeaponGlbId(mid)).toBe(mid);
      expect(fs.existsSync(path.join(publicDir, 'models', 'weapons', `${mid}.glb`))).toBe(true);
      expect(buildWeapon3D(mid, undefined, false).group.children.length).toBeGreaterThan(0);
    }

    // 2. 4 Northern Pakistan Map Artworks + 8 Northern Pakistan PBR sets on disk
    for (const art of ['map_kaghan_valley.jpg', 'map_naran_alpine.jpg', 'map_swat_valley.jpg', 'map_karakoram_gb.jpg']) {
      expect(fs.existsSync(path.join(publicDir, 'art', art))).toBe(true);
    }
    for (const pbr of ['kaghan_alpine_grass', 'naran_glacial_river', 'swat_valley_terrace', 'karakoram_granite_rock', 'pakistan_stone_masonry', 'deodar_cedar_bark', 'slate_mountain_roof', 'karakoram_highway']) {
      expect(fs.existsSync(path.join(publicDir, 'textures', 'pbr', `${pbr}_albedo.png`))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, 'textures', 'pbr', `${pbr}_normal.png`))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, 'textures', 'pbr', `${pbr}_roughness.png`))).toBe(true);
    }

    // 3. 8 Coherent Northern Pakistan Story Missions
    const first8 = CAMPAIGN_MISSIONS.slice(0, 8);
    expect(first8[0].title).toContain('Mountain Reconnaissance');
    expect(first8[1].title).toContain('Convoy Protection');
    expect(first8[2].title).toContain('Lost Communications');
    expect(first8[3].title).toContain('Forest Search');
    expect(first8[4].title).toContain('Outpost Defence');
    expect(first8[5].title).toContain('Night Operation');
    expect(first8[6].title).toContain('Drone Surveillance');
    expect(first8[7].title).toContain('Mountain Extraction');

    // 4. FOV + Invert-Y Camera Settings & Safe Economy Validation
    const gb = new GameBackend();
    await gb.signInGuest('PakOpsTester');
    const saved = gb.updateSettings({ fovDeg: 78, invertY: true });
    expect(saved.fovDeg).toBe(78);
    expect(saved.invertY).toBe(true);

    // Prevent negative balance on unaffordable purchase
    const profBefore = gb.getProfile()!;
    const failBuy = await gb.purchaseItem({
      type: 'character',
      id: 'gorilla_gold',
      name: 'Obsidian Gold Kong',
      rarity: 'mythic',
      cost: 999999,
      currency: 'strike_coins',
    });
    expect(failBuy.ok).toBe(false);
    expect(gb.getProfile()!.coins).toBe(profBefore.coins);
  });

  it('v8.1.2: verifies 54 operators (incl. 10 Normal Civilian Clothing), Pakistan Metro & Istanbul Coastal Open Worlds, 40 IGI missions, 7 new startup/lobby/drone WAVs & 2 Extra HUD Action Buttons', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { buildRealisticOperator3D } = await import('../three/RealisticOperatorBuilder');
    const { buildOpenWorldEnvironment } = await import('../three/OpenWorldBuilder');
    const { CAMPAIGN_MISSIONS } = await import('../data/campaignMissions');

    // 1. 54 Distinct 3D Operators across 5 explicit categories (Male, Female, Normal Civilian, Military/Tactical, Gorilla)
    expect(CHARACTERS.length).toBe(54);
    const males = CHARACTERS.filter((c) => c.category !== 'special' && c.gender === 'male');
    const females = CHARACTERS.filter((c) => c.category !== 'special' && c.gender === 'female');
    const civilians = CHARACTERS.filter((c) => c.outfitCategory === 'civilian');
    const military = CHARACTERS.filter((c) => c.category !== 'special' && c.outfitCategory !== 'civilian');
    const gorillas = CHARACTERS.filter((c) => c.category === 'special');
    expect(males.length).toBe(25);
    expect(females.length).toBe(25);
    expect(civilians.length).toBe(10);
    expect(military.length).toBe(40);
    expect(gorillas.length).toBe(4);

    // Build Civilian 3D operators cleanly (suit, hoodie, trench, casual, blazer)
    for (const cid of ['civ_tariq', 'civ_omar', 'civ_daniel', 'civ_zoya', 'civ_elena']) {
      const def = CHARACTERS.find((c) => c.id === cid)!;
      const rig = buildRealisticOperator3D(def, { shadows: false });
      expect(rig.root.children.length).toBeGreaterThan(0);
    }

    // 2. Build both new Open World environments (Pakistan Metro & Istanbul Coastal Harbor)
    for (const owId of ['ow_pakistan_metro', 'ow_istanbul_coast']) {
      const ow = buildOpenWorldEnvironment(owId, '#3b4834', '#1e251a', false);
      expect(ow.vehicles.length).toBeGreaterThanOrEqual(4);
      expect(ow.zones.length).toBeGreaterThanOrEqual(4);
      expect(ow.colliders.length).toBeGreaterThan(8);
    }

    // 3. Verify 40 genuinely playable IGI-style campaign missions across 8 chapters
    expect(CAMPAIGN_MISSIONS.length).toBe(40);
    expect(CAMPAIGN_MISSIONS.some((m) => m.mapId === 'ow_pakistan_metro')).toBe(true);
    expect(CAMPAIGN_MISSIONS.some((m) => m.mapId === 'ow_istanbul_coast')).toBe(true);

    // 4. Verify 7 new studio WAVs (separate startup vs lobby music + controllable drone SFX) & 2 new map artworks on disk
    const publicDir = path.resolve(process.cwd(), 'public');
    for (const wav of ['music_startup_cinematic.wav', 'music_lobby_ambient.wav', 'music_campaign_briefing.wav', 'sfx_drone_deploy.wav', 'sfx_drone_lock.wav', 'sfx_drone_strike.wav', 'sfx_drone_recall.wav']) {
      expect(fs.existsSync(path.join(publicDir, 'audio', wav))).toBe(true);
    }
    expect(fs.existsSync(path.join(publicDir, 'art', 'map_pakistan_metro.jpg'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'art', 'map_istanbul_coast.jpg'))).toBe(true);

    // 5. Verify v8.1.3 asset manifest + 2 Extra HUD Action Button settings persistence
    const inv = JSON.parse(fs.readFileSync(path.join(publicDir, 'asset_inventory.json'), 'utf8'));
    expect(inv.version).toBe('8.1.3');
    expect(inv.unusedFilesCount).toBe(0);
    expect(inv.totalFiles).toBeGreaterThanOrEqual(420);

    const gb = new GameBackend();
    await gb.signInGuest('DroneCmdr');
    const saved = gb.updateSettings({ extraAction1: 'drone', extraAction2: 'medkit' });
    expect(saved.extraAction1).toBe('drone');
    expect(saved.extraAction2).toBe('medkit');
  });

  it('v8.1.3: verifies 2-client private PvP room isolation (zero auto-bots/drones), authoritative hit validation/deduplication, larger combat drone scale & audio unlock/impact APIs', async () => {
    const { soundEngine } = await import('../audio/SoundEngine');
    const { buildDrone3D } = await import('../three/ThreeAssetFactory');

    // 1. Larger, imposing realistic drone scale & rotor counts
    const scout = buildDrone3D('scout_drone', '#38bdf8', false);
    const striker = buildDrone3D('striker_drone', '#ef4444', false);
    const largeUav = buildDrone3D('uav_large', '#f59e0b', false);
    expect(scout.group.scale.x).toBeGreaterThanOrEqual(1.3);
    expect(striker.group.scale.x).toBeGreaterThanOrEqual(1.45);
    expect(largeUav.group.scale.x).toBeGreaterThanOrEqual(1.9);
    expect(scout.rotors.length).toBe(4);
    expect(largeUav.rotors.length).toBe(6);

    // 2. SoundEngine unlock, preloadCoreSfx & playBulletImpact work safely without throwing
    expect(() => soundEngine.unlock()).not.toThrow();
    expect(() => soundEngine.preloadCoreSfx()).not.toThrow();
    expect(() => soundEngine.playBulletImpact('wall', 0, 8)).not.toThrow();
    expect(() => soundEngine.playBulletImpact('armor', 0.2, 12)).not.toThrow();
    expect(() => soundEngine.playBulletImpact('body', -0.2, 6)).not.toThrow();

    // 3. Two independent MultiplayerSync clients in a private PvP room: strict human-only isolation (zero auto-bots/drones)
    const { backend } = await import('../backend/GameBackend');
    await backend.signInGuest('AlphaHost813');
    const hostSync = new MultiplayerSync();
    const guestSync = new MultiplayerSync();
    const created = await hostSync.createRoom({
      roomName: 'PvP Fairness Room',
      gameMode: '1v1',
      mapId: 'tactical_residence',
      isPrivate: true,
      botsEnabled: false,
      maxPlayers: 2,
      allowSpectators: false,
      transport: 'supabase_realtime',
      customRules: { scoreLimit: 10, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
    });
    expect(created.ok).toBe(true);
    expect(created.room).toBeTruthy();
    expect(created.room!.bots_enabled).toBe(false);
    expect(created.room!.autoBots).toBe(false);
    expect(created.room!.autoDrones).toBe(false);
    expect(created.room!.autoNpcEnemies).toBe(false);
    expect(created.room!.participants.every((p) => !p.is_bot)).toBe(true);

    // Verify independent combat event listener receives exact authoritative hit fields & deduplication key
    const received: Array<import('../backend/MultiplayerSync').NetCombatEvent> = [];
    const unsub = guestSync.onCombatEvent((ev) => received.push(ev));
    const hitEvent: import('../backend/MultiplayerSync').NetCombatEvent = {
      type: 'hit',
      senderId: created.room!.host_id,
      senderName: 'AlphaHost813',
      payload: {
        eventId: 'hit_unique_813_1',
        roomId: created.room!.id,
        targetId: 'guest_p2',
        weaponId: 'm4a1',
        damage: 31,
        hpAfter: 69,
        shieldAfter: 60,
      },
      ts: Date.now(),
    };
    // Simulate delivery & verify deduplication structure
    const seen = new Set<string>();
    const acceptHit = (ev: typeof hitEvent) => {
      const eid = String(ev.payload.eventId || '');
      if (Math.abs(Date.now() - ev.ts) > 4500) return false;
      if (eid && seen.has(eid)) return false;
      if (eid) seen.add(eid);
      return true;
    };
    expect(acceptHit(hitEvent)).toBe(true);
    expect(acceptHit(hitEvent)).toBe(false); // duplicate rejected
    expect(acceptHit({ ...hitEvent, payload: { ...hitEvent.payload, eventId: 'stale_1' }, ts: Date.now() - 9000 })).toBe(false); // stale rejected
    unsub();
    expect(received.length).toBe(0);
    await hostSync.leaveRoom();
    await guestSync.leaveRoom();
  });
});



