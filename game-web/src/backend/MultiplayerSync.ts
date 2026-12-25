// Mobeen Strike AR — Free Private Rooms, Real-Time Friends Multiplayer (Supabase Realtime + LAN)
// Created & Developed by Sardar Mobeen

import type { RealtimeChannel } from '@supabase/supabase-js';
import { nativeBridge } from '../native/NativeBridge';
import type {
  GameModeId,
  LobbyChatMessage,
  MultiplayerRoom,
  RoomParticipant,
  RoomRules,
} from '../types/game';
import { backend } from './GameBackend';

export interface NetCombatEvent {
  type:
    | 'state'
    | 'shot'
    | 'hit'
    | 'kill'
    | 'chat'
    | 'ready'
    | 'team'
    | 'start'
    | 'match_end'
    | 'rematch'
    | 'host_changed'
    | 'room_meta'
    | 'coin_pickup_spawn'
    | 'coin_pickup_claim'
    | 'emote'
    | 'revive'
    | 'respawn'
    | 'voice_offer'
    | 'voice_answer'
    | 'voice_ice'
    | 'voice_state'
    | 'ping'
    | 'pong';
  senderId: string;
  senderName: string;
  payload: Record<string, unknown>;
  ts: number;
}

const BLOCKED_WORDS = ['badword', 'hack', 'cheat', 'scam'];

export function sanitizeSafeChatText(raw: string): string {
  let clean = raw.replace(/[<>]/g, '').trim().slice(0, 180);
  for (const w of BLOCKED_WORDS) clean = clean.replace(new RegExp(w, 'gi'), '***');
  return clean;
}

export function generateRoomCode(length: 6 | 8 | 10 = 6): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const len = length === 8 || length === 10 ? length : 6;
  let out = '';
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function generateMatchId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `match_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export class MultiplayerSync {
  private activeRoom: MultiplayerRoom | null = null;
  private pendingApproval: { roomCode: string; password: string; message: string } | null = null;
  private channel: RealtimeChannel | null = null;
  private chatMessages: LobbyChatMessage[] = [];
  private pingMs = 0;
  private pingTimer: number | null = null;
  private connectionState: 'idle' | 'connecting' | 'connected' | 'reconnecting' = 'idle';
  private listeners = new Set<() => void>();
  private eventListeners = new Set<(ev: NetCombatEvent) => void>();
  private unsubLan: (() => void) | null = null;

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  onCombatEvent(fn: (ev: NetCombatEvent) => void): () => void {
    this.eventListeners.add(fn);
    return () => this.eventListeners.delete(fn);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  private emitEvent(ev: NetCombatEvent): void {
    this.eventListeners.forEach((fn) => fn(ev));
  }

  getRoom(): MultiplayerRoom | null {
    return this.activeRoom;
  }

  getPendingApproval(): { roomCode: string; password: string; message: string } | null {
    return this.pendingApproval;
  }

  clearPendingApproval(): void {
    this.pendingApproval = null;
    this.emit();
  }

  getChat(): LobbyChatMessage[] {
    return this.chatMessages;
  }

  getPingMs(): number {
    return this.pingMs;
  }

  getConnectionState(): string {
    return this.connectionState;
  }

  /**
   * 100% FREE private/friends room creation — zero coins, zero pass, zero purchases required.
   * Supports Free-for-All (2–24 individual players, including 3, 5, 6, 10 friends) and Team Battles (1v1..4v4, 2v2v2 & custom).
   */
  async createRoom(opts: {
    roomName: string;
    gameMode: GameModeId;
    mapId?: import('../types/game').MapId;
    teamCount?: number;
    teamSizes?: string;
    codeLength?: 6 | 8 | 10;
    botDifficulty?: import('../types/game').BotDifficulty;
    isPrivate: boolean;
    requireHostApproval?: boolean;
    botsEnabled?: boolean;
    password?: string;
    maxPlayers: number;
    allowSpectators: boolean;
    transport: 'supabase_realtime' | 'lan_wifi' | 'local_bots';
    customRules: RoomRules;
  }): Promise<{ ok: boolean; room?: MultiplayerRoom; error?: string }> {
    const profile = backend.getProfile();
    if (!profile) return { ok: false, error: 'Sign in required' };

    await this.leaveRoom();
    this.pendingApproval = null;

    const clampedMax = Math.max(2, Math.min(24, Math.round(opts.maxPlayers || 12)));
    const roomCode = generateRoomCode(opts.codeLength || 6);
    const isFfa = opts.gameMode === 'ffa';
    const resolvedTeamCount = isFfa
      ? 0
      : opts.teamCount
      ? Math.max(2, Math.min(6, opts.teamCount))
      : opts.gameMode === '2v2v2' || opts.gameMode === '3v3v2'
      ? 3
      : 2;
    const resolvedMap = opts.mapId || opts.customRules.mapId || 'tactical_residence';
    const resolvedBotDiff = opts.botDifficulty || opts.customRules.botDifficulty || 'normal';
    const mergedRules: RoomRules = {
      ...opts.customRules,
      mapId: resolvedMap,
      teamCount: resolvedTeamCount,
      teamSizes: opts.teamSizes || opts.gameMode,
      botDifficulty: resolvedBotDiff,
    };

    const selfPart: RoomParticipant = {
      user_id: profile.id,
      username: profile.username,
      player_code: profile.player_code,
      avatar_id: profile.avatar_id || 'cyber_striker',
      online_status: 'online',
      team: isFfa ? 'ffa' : 'alpha',
      is_ready: true,
      is_connected: true,
      ping_ms: 0,
      is_bot: false,
    };

    let roomId = `room_${Date.now()}`;
    let lanIp: string | undefined;
    let lanPort: number | undefined;
    const expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();

    if (opts.transport === 'lan_wifi') {
      const lan = nativeBridge.startLanHost(roomCode, profile.username, opts.gameMode);
      if (!lan.ok) return { ok: false, error: lan.error || 'LAN Wi-Fi host unavailable' };
      lanIp = lan.ip;
      lanPort = lan.port;
    } else if (opts.transport === 'supabase_realtime') {
      if (!backend.client) {
        return {
          ok: false,
          error: 'Cloud connection unavailable — choose Local Wi-Fi LAN or Practice Bots.',
        };
      }
      if (backend.isSignedInCloud) {
        try {
          let passwordHash: string | null = null;
          if (opts.password?.trim()) {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${roomCode}:${opts.password.trim()}`));
            passwordHash = Array.from(new Uint8Array(buf))
              .map((b) => b.toString(16).padStart(2, '0'))
              .join('');
          }
          const { data, error } = await backend.client
            .from('msar_rooms')
            .insert({
              room_code: roomCode,
              host_id: profile.id,
              room_name: opts.roomName.trim() || `${profile.username}'s Arena`,
              game_mode: opts.gameMode,
              is_private: opts.isPrivate,
              require_host_approval: Boolean(opts.requireHostApproval),
              expires_at: expiresAt,
              password_hash: passwordHash,
              max_players: clampedMax,
              allow_spectators: opts.allowSpectators,
              custom_rules: mergedRules,
              status: 'waiting',
            })
            .select('id')
            .single();

          if (!error && data) {
            roomId = data.id;
            await backend.client.from('msar_room_participants').upsert(
              { room_id: roomId, user_id: profile.id, team: selfPart.team, is_ready: true, is_connected: true },
              { onConflict: 'room_id,user_id' }
            );
          }
        } catch {
          // Graceful fallback: live Supabase Realtime Broadcast+Presence channel works immediately even before DB migration
        }
      }
    }

    // v7.1 Strict Human-Only Multiplayer Default Policy: zero auto-bots, zero auto-drones, zero NPC enemies!
    const useBots = opts.transport === 'local_bots' ? true : false;

    this.activeRoom = {
      id: roomId,
      room_code: roomCode,
      host_id: profile.id,
      room_name: opts.roomName.trim() || `${profile.username}'s Arena`,
      game_mode: opts.gameMode,
      map_id: resolvedMap,
      team_count: resolvedTeamCount,
      team_sizes: opts.teamSizes || opts.gameMode,
      is_private: opts.isPrivate,
      has_password: Boolean(opts.password?.trim()),
      require_host_approval: Boolean(opts.requireHostApproval),
      bots_enabled: useBots,
      autoBots: false,
      autoDrones: false,
      autoNpcEnemies: false,
      bot_difficulty: resolvedBotDiff,
      expires_at: expiresAt,
      max_players: clampedMax,
      allow_spectators: opts.allowSpectators,
      custom_rules: mergedRules,
      status: 'waiting',
      transport: opts.transport,
      lan_ip: lanIp,
      lan_port: lanPort,
      participants: [selfPart],
      pending_requests: [],
      rematch_votes: [],
    };
    this.chatMessages = [
      {
        id: `sys_${Date.now()}`,
        sender_id: 'system',
        sender_name: 'COMMAND',
        body: `FREE Human-Only Room ${roomCode} created (${isFfa ? 'Free-for-All Individual' : `${opts.gameMode.toUpperCase()} • ${resolvedTeamCount} Teams`} • Map: ${resolvedMap.replace(/_/g, ' ')} • Max ${clampedMax} Players • Friendly Fire: ${mergedRules.friendlyFire ? 'ON' : 'OFF'}).`,
        created_at: new Date().toISOString(),
      },
    ];

    if (useBots) this.populateOptionalBots();
    if (opts.transport === 'supabase_realtime') this.connectRealtimeChannel(roomCode);
    else if (opts.transport === 'lan_wifi') this.bindLanListener();

    this.emit();
    return { ok: true, room: this.activeRoom };
  }

  setBotsEnabled(enabled: boolean): void {
    if (!this.activeRoom) return;
    this.activeRoom.bots_enabled = enabled;
    this.activeRoom.participants = this.activeRoom.participants.filter((p) => !p.is_bot);
    if (enabled) this.populateOptionalBots();
    this.emit();
  }

  buildWhatsAppInviteMessage(): string {
    if (!this.activeRoom) return '';
    const r = this.activeRoom;
    const webLink = `https://mobeen-strike-ar.vercel.app/?join=${r.room_code}`;
    const modeLabel =
      r.game_mode === 'ffa'
        ? `FREE-FOR-ALL (Up to ${r.max_players} Players)`
        : `${r.game_mode.toUpperCase()} (${r.team_count || 2} Teams • Up to ${r.max_players} Players)`;
    return [
      `⚡ MOBEEN STRIKE AR — FREE PRIVATE ROOM INVITE`,
      `Mode: ${modeLabel}`,
      `Map: ${(r.map_id || 'urban_outpost').replace(/_/g, ' ').toUpperCase()}`,
      `Room: ${r.room_name}`,
      `Room Code: ${r.room_code}`,
      r.lan_ip ? `Wi-Fi LAN Host: ${r.lan_ip}:${r.lan_port}` : `Tap to Open in Mobeen Strike AR: ${webLink}`,
    ].join('\n');
  }

  async syncRoomStateFromServer(): Promise<void> {
    if (!this.activeRoom || !backend.isSignedInCloud || !backend.client || this.activeRoom.transport !== 'supabase_realtime') return;
    const { data, error } = await backend.client.functions.invoke('msar-room-action', {
      body: { action: 'get_room_state', room_id: this.activeRoom.id },
    });
    if (error || !data?.room) return;
    this.activeRoom.host_id = data.room.host_id;
    this.activeRoom.status = data.room.status;
    this.activeRoom.rematch_votes = data.room.rematch_votes || [];
    if (Array.isArray(data.pending_requests)) {
      this.activeRoom.pending_requests = data.pending_requests;
    }
    if (Array.isArray(data.participants) && data.participants.length > 0) {
      const bots = this.activeRoom.participants.filter((p) => p.is_bot);
      const merged: RoomParticipant[] = (data.participants as RoomParticipant[]).map((srv) => {
        const local = this.activeRoom?.participants.find((x) => x.user_id === srv.user_id);
        return {
          ...srv,
          ping_ms: local?.ping_ms ?? srv.ping_ms ?? this.pingMs,
          is_connected: local?.is_connected ?? srv.is_connected ?? true,
        };
      });
      this.activeRoom.participants = [...merged, ...bots];
    }
    this.emit();
  }

  async refreshPendingJoinRequests(): Promise<void> {
    await this.syncRoomStateFromServer();
  }

  async respondJoinRequest(requestId: number, approve: boolean): Promise<{ ok: boolean; error?: string }> {
    if (!backend.isSignedInCloud || !backend.client) return { ok: false, error: 'Cloud required' };
    const { data, error } = await backend.client.functions.invoke('msar-room-action', {
      body: { action: 'respond_join_request', request_id: requestId, approve },
    });
    if (error || data?.error) return { ok: false, error: error?.message || data?.error };
    if (this.activeRoom && Array.isArray(data?.participants)) {
      const bots = this.activeRoom.participants.filter((p) => p.is_bot);
      this.activeRoom.participants = [...(data.participants as RoomParticipant[]), ...bots];
    }
    await this.syncRoomStateFromServer();
    return { ok: true };
  }

  async joinRoomByCode(
    roomCode: string,
    password = '',
    asSpectator = false
  ): Promise<{ ok: boolean; pendingApproval?: boolean; rejected?: boolean; message?: string; error?: string }> {
    const profile = backend.getProfile();
    if (!profile || !backend.client) {
      return { ok: false, error: 'Sign in or initialize a profile to join Online Free Room Codes.' };
    }
    const code = roomCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!code || code.length < 4 || code.length > 12) {
      return { ok: false, error: 'Invalid room code. Enter a 6, 8, or 10-character code.' };
    }

    let fallbackToRealtime = !backend.isSignedInCloud;
    let serverData: Record<string, unknown> | null = null;

    if (!fallbackToRealtime) {
      const { data, error } = await backend.client.functions.invoke('msar-room-action', {
        body: { action: 'request_join', room_code: code, password, as_spectator: asSpectator },
      });

      if (error) {
        let msg = error.message || 'Unable to join room.';
        const ctx = (error as unknown as { context?: Response }).context;
        const status = ctx?.status ?? 0;
        // If Edge Function is not deployed yet on fresh Supabase project, fall back to live Realtime channel!
        if (status === 404 || msg.toLowerCase().includes('not found') || msg.toLowerCase().includes('failed to send')) {
          fallbackToRealtime = true;
        } else {
          if (ctx && typeof ctx.json === 'function') {
            try {
              const parsed = await ctx.json();
              if (parsed?.error) msg = String(parsed.error);
              if (parsed?.rejected) {
                this.pendingApproval = null;
                this.emit();
                return { ok: false, rejected: true, error: msg };
              }
            } catch {
              // keep fallback message
            }
          }
          return { ok: false, error: msg };
        }
      } else {
        serverData = data as Record<string, unknown> | null;
      }
    }

    if (!fallbackToRealtime && serverData) {
      if (serverData.pending_approval) {
        const msg = String(serverData.message || 'Join request sent — waiting for host approval.');
        this.pendingApproval = { roomCode: code, password, message: msg };
        this.emit();
        return { ok: true, pendingApproval: true, message: msg };
      }
      if (!serverData.room) {
        return { ok: false, error: String(serverData.error || 'Room code not found, full, or expired.') };
      }
    }

    this.pendingApproval = null;
    await this.leaveRoom();
    const r = (serverData?.room as Record<string, unknown> | undefined) || {
      id: `rt_${code}`,
      room_code: code,
      host_id: 'remote_host',
      room_name: `Room ${code}`,
      game_mode: 'ffa',
      is_private: true,
      password_hash: null,
      require_host_approval: false,
      expires_at: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      max_players: 10,
      allow_spectators: true,
      custom_rules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true, mapId: 'open_world' },
      status: 'waiting',
      rematch_votes: [],
    };
    const rules = (r.custom_rules || {}) as RoomRules;
    const gameMode = (r.game_mode as GameModeId) || 'ffa';
    const isFfa = gameMode === 'ffa';
    const initialParticipants: RoomParticipant[] =
      Array.isArray(serverData?.participants) && (serverData!.participants as RoomParticipant[]).length > 0
        ? (serverData!.participants as RoomParticipant[])
        : [
            {
              user_id: profile.id,
              username: profile.username,
              player_code: profile.player_code,
              avatar_id: profile.avatar_id || 'cyber_striker',
              online_status: 'online',
              team: asSpectator ? 'spectator' : isFfa ? 'ffa' : 'omega',
              is_ready: false,
              is_connected: true,
              ping_ms: 0,
            },
          ];

    this.activeRoom = {
      id: String(r.id),
      room_code: String(r.room_code),
      host_id: String(r.host_id),
      room_name: String(r.room_name || `Room ${code}`),
      game_mode: gameMode,
      map_id: rules.mapId || 'open_world',
      team_count: isFfa ? 0 : rules.teamCount || (gameMode === '2v2v2' || gameMode === '3v3v2' ? 3 : 2),
      team_sizes: rules.teamSizes || gameMode,
      is_private: Boolean(r.is_private),
      has_password: Boolean(r.password_hash),
      require_host_approval: Boolean(r.require_host_approval),
      bots_enabled: false,
      bot_difficulty: rules.botDifficulty || 'normal',
      expires_at: String(r.expires_at || ''),
      max_players: Number(r.max_players || 10),
      allow_spectators: Boolean(r.allow_spectators ?? true),
      custom_rules: rules,
      status: (r.status as MultiplayerRoom['status']) || 'waiting',
      transport: 'supabase_realtime',
      participants: initialParticipants,
      pending_requests: [],
      rematch_votes: Array.isArray(r.rematch_votes) ? (r.rematch_votes as string[]) : [],
    };
    this.chatMessages = [
      {
        id: `sys_${Date.now()}`,
        sender_id: 'system',
        sender_name: 'COMMAND',
        body: `Joined FREE Room ${code} (${isFfa ? 'Free-for-All' : gameMode.toUpperCase()}).`,
        created_at: new Date().toISOString(),
      },
    ];
    this.connectRealtimeChannel(code);
    this.emit();
    return { ok: true };
  }

  async checkPendingApprovalAndJoin(): Promise<{ ok: boolean; pendingApproval?: boolean; rejected?: boolean; message?: string; error?: string }> {
    if (!this.pendingApproval) return { ok: false, error: 'No pending join request' };
    return this.joinRoomByCode(this.pendingApproval.roomCode, this.pendingApproval.password);
  }

  joinLanRoom(ip: string, port: number, roomCode: string): { ok: boolean; error?: string } {
    const profile = backend.getProfile();
    if (!profile) return { ok: false, error: 'Sign in required' };
    const res = nativeBridge.connectLanHost(ip, port);
    if (!res.ok) return { ok: false, error: res.error || 'Unable to connect to LAN host' };

    this.activeRoom = {
      id: `lan_${Date.now()}`,
      room_code: roomCode || 'LAN',
      host_id: 'lan_host',
      room_name: `Wi-Fi Arena (${ip})`,
      game_mode: 'tdm',
      is_private: true,
      has_password: false,
      bots_enabled: false,
      max_players: 12,
      allow_spectators: true,
      custom_rules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
      status: 'waiting',
      transport: 'lan_wifi',
      lan_ip: ip,
      lan_port: port,
      participants: [
        {
          user_id: profile.id,
          username: profile.username,
          player_code: profile.player_code,
          avatar_id: profile.avatar_id || 'cyber_striker',
          online_status: 'online',
          team: 'omega',
          is_ready: false,
          is_connected: true,
          ping_ms: 6,
        },
      ],
      rematch_votes: [],
    };
    this.bindLanListener();
    this.broadcast({
      type: 'ready',
      senderId: profile.id,
      senderName: profile.username,
      payload: {
        player_code: profile.player_code,
        avatar_id: profile.avatar_id || 'cyber_striker',
        team: 'omega',
        is_ready: false,
      },
      ts: Date.now(),
    });
    this.emit();
    return { ok: true };
  }

  /**
   * Optional clearly-labelled AI bots — NEVER added silently to real friends rooms unless host enables bots.
   */
  private populateOptionalBots(): void {
    if (!this.activeRoom) return;
    const mode = this.activeRoom.game_mode;
    const humans = this.activeRoom.participants.filter((p) => !p.is_bot);
    const needed = Math.max(0, this.activeRoom.max_players - humans.length);
    const activeTeams: Array<RoomParticipant['team']> = (['alpha', 'omega', 'delta', 'bravo', 'echo', 'foxtrot'] as const).slice(
      0,
      Math.max(2, Math.min(6, this.activeRoom.team_count || (mode === '2v2v2' || mode === '3v3v2' ? 3 : 2)))
    );
    const names = [
      '[BOT] Viper',
      '[BOT] Onyx',
      '[BOT] Valkyrie',
      '[BOT] Nova',
      '[BOT] Titan',
      '[BOT] Apex',
      '[BOT] Pulse',
      '[BOT] Spectre',
      '[BOT] Helios',
      '[BOT] Gaper',
      '[BOT] Cipher',
      '[BOT] Recon',
    ];
    for (let i = 0; i < needed; i++) {
      let botTeam: RoomParticipant['team'] = 'ffa';
      if (mode !== 'ffa') {
        botTeam = activeTeams.reduce((smallest, candidate) => {
          const cCount = this.activeRoom!.participants.filter((p) => p.team === candidate).length;
          const sCount = this.activeRoom!.participants.filter((p) => p.team === smallest).length;
          return cCount < sCount ? candidate : smallest;
        }, activeTeams[0]);
      }
      this.activeRoom.participants.push({
        user_id: `bot_${i + 1}`,
        username: `${names[i % names.length]}${i >= names.length ? ` #${i + 1}` : ''}`,
        player_code: `BOT-${i + 1}`,
        avatar_id: 'drone_ace',
        online_status: 'online',
        team: botTeam,
        is_ready: true,
        is_connected: true,
        ping_ms: 8,
        is_bot: true,
      });
    }
  }

  /** Evenly distribute connected players across active teams (2..6 teams) */
  autoBalanceTeams(): void {
    if (!this.activeRoom || this.activeRoom.game_mode === 'ffa') return;
    const count = Math.max(2, Math.min(6, this.activeRoom.team_count || 2));
    const activeTeams: Array<RoomParticipant['team']> = (['alpha', 'omega', 'delta', 'bravo', 'echo', 'foxtrot'] as const).slice(0, count);
    const players = this.activeRoom.participants.filter((p) => p.team !== 'spectator');
    players.forEach((p, idx) => {
      p.team = activeTeams[idx % activeTeams.length];
    });
    const prof = backend.getProfile();
    if (prof) {
      this.broadcast({
        type: 'room_meta',
        senderId: prof.id,
        senderName: prof.username,
        payload: {
          balancedTeams: players.map((p) => ({ user_id: p.user_id, team: p.team })),
        },
        ts: Date.now(),
      });
    }
    this.emit();
  }

  private async trackPresence(): Promise<void> {
    const profile = backend.getProfile();
    if (!this.channel || !profile || !this.activeRoom) return;
    const me = this.activeRoom.participants.find((p) => p.user_id === profile.id);
    try {
      await this.channel.track({
        username: profile.username,
        player_code: profile.player_code,
        avatar_id: profile.avatar_id || 'cyber_striker',
        online_status: 'online',
        team: me?.team || (this.activeRoom.game_mode === 'ffa' ? 'ffa' : 'alpha'),
        is_ready: Boolean(me?.is_ready),
        ping_ms: this.pingMs,
      });
    } catch {
      // ignore transient track errors during reconnect
    }
  }

  private connectRealtimeChannel(roomCode: string): void {
    const client = backend.client;
    const profile = backend.getProfile();
    if (!client || !profile) return;
    this.connectionState = 'connecting';
    const chan = client.channel(`msar_room_${roomCode}`, {
      config: { presence: { key: profile.id }, broadcast: { self: false } },
    });
    chan
      .on('broadcast', { event: 'combat' }, ({ payload }) => this.handleIncomingEvent(payload as NetCombatEvent))
      .on('presence', { event: 'sync' }, () => {
        if (!this.activeRoom) return;
        const pres = chan.presenceState();
        const syncedHumans: RoomParticipant[] = [];
        for (const [uid, entries] of Object.entries(pres)) {
          const first = (entries as Array<Record<string, unknown>>)[0] || {};
          syncedHumans.push({
            user_id: uid,
            username: String(first.username || 'Player'),
            player_code: String(first.player_code || 'MS-000000'),
            avatar_id: String(first.avatar_id || 'cyber_striker'),
            online_status: 'online',
            team: (first.team as RoomParticipant['team']) || (this.activeRoom.game_mode === 'ffa' ? 'ffa' : 'alpha'),
            is_ready: Boolean(first.is_ready),
            is_connected: true,
            ping_ms: Number(first.ping_ms || this.pingMs),
            is_bot: false,
          });
        }
        if (syncedHumans.length > 0) {
          const bots = this.activeRoom.participants.filter((p) => p.is_bot);
          this.activeRoom.participants = [...syncedHumans, ...bots];
          this.emit();
        }
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          this.connectionState = 'connected';
          await this.trackPresence();
          this.startPingLoop();
          this.emit();
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          this.connectionState = 'reconnecting';
          this.emit();
        }
      });
    this.channel = chan;
  }

  private bindLanListener(): void {
    this.unsubLan?.();
    this.connectionState = 'connected';
    this.pingMs = 6;
    this.unsubLan = nativeBridge.onLanMessage((msg) => this.handleIncomingEvent(msg as unknown as NetCombatEvent));
  }

  private startPingLoop(): void {
    if (this.pingTimer) clearInterval(this.pingTimer);
    this.pingTimer = window.setInterval(() => {
      const p = backend.getProfile();
      if (!p || !this.activeRoom) return;
      this.broadcast({
        type: 'ping',
        senderId: p.id,
        senderName: p.username,
        payload: { sentAt: Date.now() },
        ts: Date.now(),
      });
    }, 3500);
  }

  private handleIncomingEvent(ev: NetCombatEvent): void {
    if (!this.activeRoom) return;
    const p = backend.getProfile();
    if (ev.type === 'ping' && p && ev.senderId !== p.id) {
      this.broadcast({
        type: 'pong',
        senderId: p.id,
        senderName: p.username,
        payload: { sentAt: ev.payload.sentAt, targetId: ev.senderId },
        ts: Date.now(),
      });
      return;
    }
    if (ev.type === 'pong' && p && ev.payload.targetId === p.id) {
      const sentAt = Number(ev.payload.sentAt || 0);
      if (sentAt > 0) {
        this.pingMs = Math.max(4, Math.min(999, Math.round((Date.now() - sentAt) / 2)));
        this.emit();
      }
      return;
    }
    if (ev.type === 'chat') {
      this.chatMessages = [
        ...this.chatMessages,
        {
          id: `m_${ev.ts}`,
          sender_id: ev.senderId,
          sender_name: ev.senderName,
          body: sanitizeSafeChatText(String(ev.payload.body || '')),
          created_at: new Date(ev.ts).toISOString(),
        },
      ].slice(-40);
      this.emit();
      return;
    }
    if (ev.type === 'ready' || ev.type === 'team') {
      const ex = this.activeRoom.participants.find((x) => x.user_id === ev.senderId);
      if (ex) {
        if (typeof ev.payload.is_ready === 'boolean') ex.is_ready = ev.payload.is_ready;
        if (typeof ev.payload.team === 'string') ex.team = ev.payload.team as RoomParticipant['team'];
        if (typeof ev.payload.avatar_id === 'string') ex.avatar_id = ev.payload.avatar_id;
      } else {
        this.activeRoom.participants.push({
          user_id: ev.senderId,
          username: ev.senderName,
          player_code: String(ev.payload.player_code || 'SYNC'),
          avatar_id: String(ev.payload.avatar_id || 'cyber_striker'),
          online_status: 'online',
          team: (ev.payload.team as RoomParticipant['team']) || (this.activeRoom.game_mode === 'ffa' ? 'ffa' : 'omega'),
          is_ready: Boolean(ev.payload.is_ready),
          is_connected: true,
          ping_ms: this.pingMs || 10,
        });
      }
      this.emit();
      return;
    }
    if (ev.type === 'rematch') {
      if (!this.activeRoom.rematch_votes.includes(ev.senderId)) {
        this.activeRoom.rematch_votes.push(ev.senderId);
        this.chatMessages = [
          ...this.chatMessages,
          {
            id: `rm_${ev.ts}`,
            sender_id: 'system',
            sender_name: 'COMMAND',
            body: `${ev.senderName} voted for a Rematch (${this.activeRoom.rematch_votes.length} votes).`,
            created_at: new Date(ev.ts).toISOString(),
          },
        ].slice(-40);
        this.emit();
      }
      return;
    }
    if (ev.type === 'host_changed' && typeof ev.payload.newHostId === 'string') {
      this.activeRoom.host_id = ev.payload.newHostId;
      this.emit();
      return;
    }
    if (ev.type === 'start') {
      this.activeRoom.status = 'in_progress';
      this.activeRoom.match_id = String(ev.payload.matchId || generateMatchId());
      this.activeRoom.match_started_at = Number(ev.payload.matchStartedAt || Date.now());
      if (typeof ev.payload.botsEnabled === 'boolean') {
        this.activeRoom.bots_enabled = ev.payload.botsEnabled;
      }
      if (Array.isArray(ev.payload.participants) && ev.payload.participants.length > 0) {
        this.activeRoom.participants = ev.payload.participants as RoomParticipant[];
      }
      this.emit();
      this.emitEvent(ev);
      return;
    }
    this.emitEvent(ev);
  }

  broadcast(ev: NetCombatEvent): void {
    if (!this.activeRoom) return;
    if (this.activeRoom.transport === 'supabase_realtime' && this.channel) {
      this.channel.send({ type: 'broadcast', event: 'combat', payload: ev });
    } else if (this.activeRoom.transport === 'lan_wifi') {
      nativeBridge.sendLanMessage(ev as unknown as Record<string, unknown>);
    }
  }

  async startMatchBroadcast(): Promise<{ matchId: string; matchStartedAt: number }> {
    const profile = backend.getProfile();
    const matchId = generateMatchId();
    const matchStartedAt = Date.now() + 2100;
    if (!this.activeRoom || !profile) return { matchId, matchStartedAt };

    this.activeRoom.status = 'in_progress';
    this.activeRoom.match_id = matchId;
    this.activeRoom.match_started_at = matchStartedAt;
    this.activeRoom.rematch_votes = [];

    if (this.activeRoom.transport === 'supabase_realtime' && backend.isSignedInCloud && backend.client) {
      backend.client.functions
        .invoke('msar-room-action', { body: { action: 'start_match', room_id: this.activeRoom.id } })
        .catch(() => {});
    }

    this.broadcast({
      type: 'start',
      senderId: profile.id,
      senderName: profile.username,
      payload: {
        matchId,
        matchStartedAt,
        mode: this.activeRoom.game_mode,
        customRules: this.activeRoom.custom_rules,
        botsEnabled: Boolean(this.activeRoom.bots_enabled),
        participants: this.activeRoom.participants,
      },
      ts: Date.now(),
    });
    this.emit();
    return { matchId, matchStartedAt };
  }

  toggleReady(): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    const me = this.activeRoom.participants.find((x) => x.user_id === p.id);
    if (!me) return;
    me.is_ready = !me.is_ready;
    this.trackPresence();
    this.broadcast({
      type: 'ready',
      senderId: p.id,
      senderName: p.username,
      payload: { is_ready: me.is_ready, team: me.team, player_code: p.player_code, avatar_id: p.avatar_id },
      ts: Date.now(),
    });
    if (this.activeRoom.transport === 'supabase_realtime' && backend.isSignedInCloud && backend.client) {
      backend.client
        .from('msar_room_participants')
        .update({ is_ready: me.is_ready })
        .eq('room_id', this.activeRoom.id)
        .eq('user_id', p.id)
        .then(() => {});
    }
    this.emit();
  }

  switchTeam(team: RoomParticipant['team']): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    // Never force Free-for-All into Alpha/Omega/Delta/Bravo teams
    if (this.activeRoom.game_mode === 'ffa' && (team === 'alpha' || team === 'omega' || team === 'delta' || team === 'bravo')) {
      return;
    }
    const me = this.activeRoom.participants.find((x) => x.user_id === p.id);
    if (!me) return;
    me.team = team;
    this.trackPresence();
    this.broadcast({
      type: 'team',
      senderId: p.id,
      senderName: p.username,
      payload: { team, is_ready: me.is_ready, player_code: p.player_code, avatar_id: p.avatar_id },
      ts: Date.now(),
    });
    if (this.activeRoom.transport === 'supabase_realtime' && backend.isSignedInCloud && backend.client) {
      backend.client
        .from('msar_room_participants')
        .update({ team })
        .eq('room_id', this.activeRoom.id)
        .eq('user_id', p.id)
        .then(() => {});
    }
    this.emit();
  }

  sendChatMessage(raw: string): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    const clean = sanitizeSafeChatText(raw);
    if (!clean) return;
    this.chatMessages.push({
      id: `m_${Date.now()}`,
      sender_id: p.id,
      sender_name: p.username,
      body: clean,
      created_at: new Date().toISOString(),
    });
    this.broadcast({
      type: 'chat',
      senderId: p.id,
      senderName: p.username,
      payload: { body: clean },
      ts: Date.now(),
    });
    this.emit();
  }

  voteRematch(): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    this.activeRoom.status = 'waiting';
    if (!this.activeRoom.rematch_votes.includes(p.id)) this.activeRoom.rematch_votes.push(p.id);
    this.broadcast({ type: 'rematch', senderId: p.id, senderName: p.username, payload: {}, ts: Date.now() });
    if (backend.isSignedInCloud && backend.client && this.activeRoom.transport === 'supabase_realtime') {
      backend.client.functions.invoke('msar-room-action', {
        body: { action: 'vote_rematch', room_id: this.activeRoom.id },
      });
    }
    this.emit();
  }

  async leaveRoom(): Promise<void> {
    if (this.activeRoom && this.activeRoom.transport === 'supabase_realtime' && backend.isSignedInCloud && backend.client) {
      const p = backend.getProfile();
      try {
        const { data } = await backend.client.functions.invoke('msar-room-action', {
          body: { action: 'transfer_host_or_close', room_id: this.activeRoom.id },
        });
        if (data?.new_host_id && p) {
          this.broadcast({
            type: 'host_changed',
            senderId: p.id,
            senderName: p.username,
            payload: { newHostId: data.new_host_id },
            ts: Date.now(),
          });
        }
      } catch {
        // ignore network errors on leave
      }
    }
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.channel) {
      await this.channel.unsubscribe();
      this.channel = null;
    }
    this.unsubLan?.();
    this.unsubLan = null;
    nativeBridge.stopLan();
    this.activeRoom = null;
    this.chatMessages = [];
    this.connectionState = 'idle';
    this.emit();
  }
}

export const multiplayerSync = new MultiplayerSync();
