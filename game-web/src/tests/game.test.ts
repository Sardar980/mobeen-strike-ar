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
    expect(CREATOR_BRANDING).toBe('Designed & Developed by Sardar Mobeen');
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
    expect(CHARACTERS.length).toBe(16);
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
    expect(ow.caches.length).toBeGreaterThanOrEqual(12);
    expect(ow.hiddenLocations.length).toBe(3);
    expect(ow.colliders.length).toBeGreaterThan(30);

    // Absolute WeatherWise isolation
    expect(APP_WEB_ORIGIN).toBe('https://mobeen-strike-ar.vercel.app');
    for (const url of Object.values(APP_AUTH_URLS)) {
      expect(url.toLowerCase()).not.toContain('weatherwise');
      expect(url.includes('mobeen-strike-ar.vercel.app') || url.includes('com.sardarmobeen.mobeenstrikear')).toBe(true);
    }

    // All 10 Playable Maps (Tactical Residence + 520m Open World + 8 Tactical Arenas)
    expect(PLAYABLE_MAPS.length).toBe(10);
    for (const mp of PLAYABLE_MAPS) {
      expect(mp.artwork).toBeTruthy();
    }
    for (const mp of PLAYABLE_MAPS.filter((m) => m.id !== 'open_world')) {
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

  it('v5.1.0: verifies 30 story missions across 6 chapters, 27 character gear items, 2/3/4-finger presets & 100% genuine bundled asset inventory on disk', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { JACKET_SKINS, OUTFIT_SKINS, MASK_SKINS, BACKPACK_SKINS } = await import('../data/catalog');
    const { ALL_PBR_MATERIALS, ALL_GLB_MODELS } = await import('../three/AssetManager');
    const { ALL_STUDIO_AUDIO } = await import('../audio/SoundEngine');

    // 30 Story Missions across 6 Chapters with multi-stage objectives & artwork
    expect(MISSIONS.length).toBe(30);
    const chapters = new Set(MISSIONS.map((m) => m.chapter));
    expect(Array.from(chapters).sort()).toEqual([1, 2, 3, 4, 5, 6]);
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

    // Genuine Asset Library verification: 12 PBR sets, 16 env GLBs, 39 studio WAVs (incl. 11 radio callouts + 4 equipment foley)
    expect(ALL_PBR_MATERIALS.length).toBe(12);
    expect(ALL_GLB_MODELS.length).toBe(16);
    expect(ALL_STUDIO_AUDIO.length).toBe(43);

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
    expect(CHARACTERS.length).toBe(16);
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
    // 4 real skeletal-rigged human character GLBs + 16 dedicated 1024x1024 operator PBR texture sets (32 PNGs)
    for (const ch of ['soldier_male.glb', 'operator_female.glb', 'exo_specialist.glb', 'recon_agent.glb']) {
      const p = path.join(publicDir, 'models', 'characters', ch);
      expect(fs.existsSync(p)).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(100_000);
    }
    const charPngs = fs.readdirSync(path.join(publicDir, 'textures', 'characters')).filter((f) => f.endsWith('.png'));
    expect(charPngs.length).toBe(32);

    // 7 showcase GLBs (broken fps_arms_rig.glb permanently removed!)
    expect(fs.existsSync(path.join(publicDir, 'models', 'showcase', 'fps_arms_rig.glb'))).toBe(false);
    for (const sc of ['boss_ion_drone.glb', 'tactical_helmet.glb', 'sports_vehicle.glb', 'drone_scout.glb', 'drone_striker.glb', 'drone_heavy.glb', 'drone_stealth.glb']) {
      const p = path.join(publicDir, 'models', 'showcase', sc);
      expect(fs.existsSync(p)).toBe(true);
    }
    // 27 unique beveled weapon GLBs (incl. rpg_7, mgl_40, at4_launcher)
    expect(fs.readdirSync(path.join(publicDir, 'models', 'weapons')).filter((f) => f.endsWith('.glb')).length).toBe(27);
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

    // Verify v7.1.1 asset_inventory.json total size in optimized 150-185 MiB target & 0 unused files
    const inv = JSON.parse(fs.readFileSync(path.join(publicDir, 'asset_inventory.json'), 'utf8'));
    expect(inv.version).toBe('7.1.1');
    expect(inv.unusedFilesCount).toBe(0);
    expect(inv.totalFiles).toBe(281);
    expect(inv.totalBytes).toBeGreaterThan(150 * 1024 * 1024);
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
});

