// Mobeen Strike AR — Online (Supabase Realtime on msar_rooms) + Local Wi-Fi/Hotspot LAN Sync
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
  type: 'state' | 'shot' | 'hit' | 'kill' | 'chat' | 'ready' | 'team' | 'start' | 'rematch' | 'ping' | 'pong';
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

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export class MultiplayerSync {
  private activeRoom: MultiplayerRoom | null = null;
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

  private emit(): void { this.listeners.forEach((fn) => fn()); }
  private emitEvent(ev: NetCombatEvent): void { this.eventListeners.forEach((fn) => fn(ev)); }

  getRoom(): MultiplayerRoom | null { return this.activeRoom; }
  getChat(): LobbyChatMessage[] { return this.chatMessages; }
  getPingMs(): number { return this.pingMs; }
  getConnectionState(): string { return this.connectionState; }

  async createRoom(opts: {
    roomName: string;
    gameMode: GameModeId;
    isPrivate: boolean;
    requireHostApproval?: boolean;
    password?: string;
    maxPlayers: number;
    allowSpectators: boolean;
    transport: 'supabase_realtime' | 'lan_wifi' | 'local_bots';
    customRules: RoomRules;
  }): Promise<{ ok: boolean; room?: MultiplayerRoom; error?: string }> {
    const profile = backend.getProfile();
    if (!profile) return { ok: false, error: 'Sign in required' };

    await this.leaveRoom();
    const roomCode = generateRoomCode();
    const selfPart: RoomParticipant = {
      user_id: profile.id,
      username: profile.username,
      player_code: profile.player_code,
      team: opts.gameMode === 'ffa' ? 'ffa' : 'alpha',
      is_ready: true,
      is_connected: true,
      ping_ms: 0,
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
      if (!backend.isSignedInCloud || !backend.client) {
        return { ok: false, error: 'Sign in with Google or Email for Online Cloud Rooms (or use Local Wi-Fi LAN / Bots).' };
      }
      let passwordHash: string | null = null;
      if (opts.password?.trim()) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${roomCode}:${opts.password.trim()}`));
        passwordHash = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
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
          max_players: opts.maxPlayers,
          allow_spectators: opts.allowSpectators,
          custom_rules: opts.customRules,
          status: 'waiting',
        })
        .select('id')
        .single();

      if (error || !data) return { ok: false, error: error?.message || 'Could not create online room' };
      roomId = data.id;
      await backend.client.from('msar_room_participants').upsert(
        { room_id: roomId, user_id: profile.id, team: selfPart.team, is_ready: true, is_connected: true },
        { onConflict: 'room_id,user_id' }
      );
    }

    this.activeRoom = {
      id: roomId,
      room_code: roomCode,
      host_id: profile.id,
      room_name: opts.roomName.trim() || `${profile.username}'s Arena`,
      game_mode: opts.gameMode,
      is_private: opts.isPrivate,
      has_password: Boolean(opts.password?.trim()),
      require_host_approval: Boolean(opts.requireHostApproval),
      expires_at: expiresAt,
      max_players: opts.maxPlayers,
      allow_spectators: opts.allowSpectators,
      custom_rules: opts.customRules,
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
        body: `Match Code ${roomCode} created (${opts.requireHostApproval ? 'Host Approval Enabled • ' : ''}${opts.transport === 'lan_wifi' ? `LAN ${lanIp}:${lanPort}` : opts.transport === 'supabase_realtime' ? 'Online Cloud Sync' : 'AI Squad Skirmish'}).`,
        created_at: new Date().toISOString(),
      },
    ];

    if (opts.transport === 'supabase_realtime') this.connectRealtimeChannel(roomCode);
    else if (opts.transport === 'lan_wifi') this.bindLanListener();
    else this.populatePracticeBots();

    this.emit();
    return { ok: true, room: this.activeRoom };
  }

  buildWhatsAppInviteMessage(): string {
    if (!this.activeRoom) return '';
    const r = this.activeRoom;
    const webLink = `https://mobeen-strike-ar.vercel.app/?join=${r.room_code}`;
    const appLink = `com.sardarmobeen.mobeenstrikear://room/${r.room_code}`;
    return [
      `⚡ MOBEEN STRIKE AR — SQUAD MATCH INVITE`,
      `Mode: ${r.game_mode.toUpperCase()} | Room: ${r.room_name}`,
      `Room Code: ${r.room_code}`,
      r.lan_ip ? `Wi-Fi LAN Host: ${r.lan_ip}:${r.lan_port}` : `Join Link: ${webLink}`,
      `Open in Android App: ${appLink}`,
    ].join('\n');
  }

  async refreshPendingJoinRequests(): Promise<void> {
    if (!this.activeRoom || !backend.isSignedInCloud || !backend.client || this.activeRoom.transport !== 'supabase_realtime') return;
    const { data } = await backend.client
      .from('msar_room_join_requests')
      .select('*')
      .eq('room_id', this.activeRoom.id)
      .eq('status', 'pending')
      .order('created_at', { ascending: true });
    this.activeRoom.pending_requests = (data || []) as MultiplayerRoom['pending_requests'];
    this.emit();
  }

  async respondJoinRequest(requestId: number, approve: boolean): Promise<{ ok: boolean; error?: string }> {
    if (!backend.isSignedInCloud || !backend.client) return { ok: false, error: 'Cloud required' };
    const { data, error } = await backend.client.functions.invoke('msar-room-action', {
      body: { action: 'respond_join_request', request_id: requestId, approve },
    });
    if (error || data?.error) return { ok: false, error: error?.message || data?.error };
    await this.refreshPendingJoinRequests();
    return { ok: true };
  }

  async joinRoomByCode(roomCode: string, password = '', asSpectator = false): Promise<{ ok: boolean; pendingApproval?: boolean; message?: string; error?: string }> {
    const profile = backend.getProfile();
    if (!profile || !backend.isSignedInCloud || !backend.client) {
      return { ok: false, error: 'Sign in with Google or Email to join Online Room Codes.' };
    }
    const code = roomCode.trim().toUpperCase();
    const { data, error } = await backend.client.functions.invoke('msar-room-action', {
      body: { action: 'request_join', room_code: code, password, as_spectator: asSpectator },
    });
    if (error) return { ok: false, error: error.message || 'Room not found' };
    if (data?.pending_approval) {
      return { ok: true, pendingApproval: true, message: data.message || 'Join request sent — waiting for host approval.' };
    }
    if (!data?.room) return { ok: false, error: data?.error || 'Room not found' };

    await this.leaveRoom();
    const r = data.room;
    this.activeRoom = {
      id: r.id,
      room_code: r.room_code,
      host_id: r.host_id,
      room_name: r.room_name,
      game_mode: r.game_mode,
      is_private: r.is_private,
      has_password: Boolean(r.password_hash),
      require_host_approval: Boolean(r.require_host_approval),
      expires_at: r.expires_at,
      max_players: r.max_players,
      allow_spectators: r.allow_spectators,
      custom_rules: r.custom_rules,
      status: r.status,
      transport: 'supabase_realtime',
      participants: [{
        user_id: profile.id, username: profile.username, player_code: profile.player_code,
        team: asSpectator ? 'spectator' : r.game_mode === 'ffa' ? 'ffa' : 'omega',
        is_ready: false, is_connected: true, ping_ms: 0,
      }],
      pending_requests: [],
      rematch_votes: r.rematch_votes || [],
    };
    this.connectRealtimeChannel(r.room_code);
    this.emit();
    return { ok: true };
  }

  joinLanRoom(ip: string, port: number, roomCode: string): { ok: boolean; error?: string } {
    const profile = backend.getProfile();
    if (!profile) return { ok: false, error: 'Sign in required' };
    const res = nativeBridge.connectLanHost(ip, port);
    if (!res.ok) return { ok: false, error: res.error || 'Unable to connect to LAN host' };

    this.activeRoom = {
      id: `lan_${Date.now()}`, room_code: roomCode || 'LAN', host_id: 'lan_host', room_name: `Wi-Fi Arena (${ip})`,
      game_mode: 'tdm', is_private: true, has_password: false, max_players: 12, allow_spectators: true,
      custom_rules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true },
      status: 'waiting', transport: 'lan_wifi', lan_ip: ip, lan_port: port,
      participants: [{ user_id: profile.id, username: profile.username, player_code: profile.player_code, team: 'omega', is_ready: false, is_connected: true, ping_ms: 6 }],
      rematch_votes: [],
    };
    this.bindLanListener();
    this.broadcast({ type: 'ready', senderId: profile.id, senderName: profile.username, payload: { player_code: profile.player_code, team: 'omega', is_ready: false }, ts: Date.now() });
    this.emit();
    return { ok: true };
  }

  private populatePracticeBots(): void {
    if (!this.activeRoom) return;
    const mode = this.activeRoom.game_mode;
    const needed = Math.min(this.activeRoom.max_players - 1, mode === '6v6' ? 11 : mode === '4v4' ? 7 : 3);
    const names = ['ViperBot', 'OnyxUnit', 'ValkyrieAI', 'NovaDroid', 'TitanBot', 'ApexUnit', 'PulseAI', 'SpectreBot', 'HeliosAI', 'GaperUnit', 'CipherBot'];
    for (let i = 0; i < needed; i++) {
      this.activeRoom.participants.push({
        user_id: `bot_${i + 1}`, username: names[i % names.length], player_code: `BOT-${i + 1}`,
        team: mode === 'ffa' ? 'ffa' : i % 2 === 0 ? 'omega' : 'alpha',
        is_ready: true, is_connected: true, ping_ms: 10 + i * 2, is_bot: true,
      });
    }
  }

  private connectRealtimeChannel(roomCode: string): void {
    const client = backend.client;
    const profile = backend.getProfile();
    if (!client || !profile) return;
    this.connectionState = 'connecting';
    const chan = client.channel(`msar_room_${roomCode}`, { config: { presence: { key: profile.id }, broadcast: { self: false } } });
    chan
      .on('broadcast', { event: 'combat' }, ({ payload }) => this.handleIncomingEvent(payload as NetCombatEvent))
      .on('presence', { event: 'sync' }, () => {
        if (!this.activeRoom) return;
        const pres = chan.presenceState();
        const synced: RoomParticipant[] = [];
        for (const [uid, entries] of Object.entries(pres)) {
          const first = (entries as Array<Record<string, unknown>>)[0] || {};
          synced.push({
            user_id: uid, username: String(first.username || 'Player'), player_code: String(first.player_code || 'MS-000000'),
            team: (first.team as RoomParticipant['team']) || 'alpha', is_ready: Boolean(first.is_ready), is_connected: true, ping_ms: Number(first.ping_ms || this.pingMs),
          });
        }
        if (synced.length > 0) { this.activeRoom.participants = synced; this.emit(); }
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          this.connectionState = 'connected';
          const me = this.activeRoom?.participants.find((p) => p.user_id === profile.id);
          await chan.track({ username: profile.username, player_code: profile.player_code, team: me?.team || 'alpha', is_ready: Boolean(me?.is_ready), ping_ms: this.pingMs });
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
      this.broadcast({ type: 'ping', senderId: p.id, senderName: p.username, payload: { sentAt: Date.now() }, ts: Date.now() });
    }, 3500);
  }

  private handleIncomingEvent(ev: NetCombatEvent): void {
    if (!this.activeRoom) return;
    const p = backend.getProfile();
    if (ev.type === 'ping' && p && ev.senderId !== p.id) {
      this.broadcast({ type: 'pong', senderId: p.id, senderName: p.username, payload: { sentAt: ev.payload.sentAt, targetId: ev.senderId }, ts: Date.now() });
      return;
    }
    if (ev.type === 'pong' && p && ev.payload.targetId === p.id) {
      const sentAt = Number(ev.payload.sentAt || 0);
      if (sentAt > 0) { this.pingMs = Math.max(4, Math.min(999, Math.round((Date.now() - sentAt) / 2))); this.emit(); }
      return;
    }
    if (ev.type === 'chat') {
      this.chatMessages = [...this.chatMessages, { id: `m_${ev.ts}`, sender_id: ev.senderId, sender_name: ev.senderName, body: sanitizeSafeChatText(String(ev.payload.body || '')), created_at: new Date(ev.ts).toISOString() }].slice(-40);
      this.emit();
      return;
    }
    if (ev.type === 'ready' || ev.type === 'team') {
      const ex = this.activeRoom.participants.find((x) => x.user_id === ev.senderId);
      if (ex) {
        if (typeof ev.payload.is_ready === 'boolean') ex.is_ready = ev.payload.is_ready;
        if (typeof ev.payload.team === 'string') ex.team = ev.payload.team as RoomParticipant['team'];
      } else {
        this.activeRoom.participants.push({
          user_id: ev.senderId, username: ev.senderName, player_code: String(ev.payload.player_code || 'LAN'),
          team: (ev.payload.team as RoomParticipant['team']) || 'omega', is_ready: Boolean(ev.payload.is_ready), is_connected: true, ping_ms: this.pingMs || 10,
        });
      }
      this.emit();
      return;
    }
    this.emitEvent(ev);
  }

  broadcast(ev: NetCombatEvent): void {
    if (!this.activeRoom) return;
    if (this.activeRoom.transport === 'supabase_realtime' && this.channel) this.channel.send({ type: 'broadcast', event: 'combat', payload: ev });
    else if (this.activeRoom.transport === 'lan_wifi') nativeBridge.sendLanMessage(ev as unknown as Record<string, unknown>);
  }

  toggleReady(): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    const me = this.activeRoom.participants.find((x) => x.user_id === p.id);
    if (!me) return;
    me.is_ready = !me.is_ready;
    this.broadcast({ type: 'ready', senderId: p.id, senderName: p.username, payload: { is_ready: me.is_ready, team: me.team, player_code: p.player_code }, ts: Date.now() });
    this.emit();
  }

  switchTeam(team: RoomParticipant['team']): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    const me = this.activeRoom.participants.find((x) => x.user_id === p.id);
    if (!me) return;
    me.team = team;
    this.broadcast({ type: 'team', senderId: p.id, senderName: p.username, payload: { team, is_ready: me.is_ready, player_code: p.player_code }, ts: Date.now() });
    this.emit();
  }

  sendChatMessage(raw: string): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    const clean = sanitizeSafeChatText(raw);
    if (!clean) return;
    this.chatMessages.push({ id: `m_${Date.now()}`, sender_id: p.id, sender_name: p.username, body: clean, created_at: new Date().toISOString() });
    this.broadcast({ type: 'chat', senderId: p.id, senderName: p.username, payload: { body: clean }, ts: Date.now() });
    this.emit();
  }

  voteRematch(): void {
    const p = backend.getProfile();
    if (!this.activeRoom || !p) return;
    if (!this.activeRoom.rematch_votes.includes(p.id)) this.activeRoom.rematch_votes.push(p.id);
    this.broadcast({ type: 'rematch', senderId: p.id, senderName: p.username, payload: {}, ts: Date.now() });
    if (backend.isSignedInCloud && backend.client && this.activeRoom.transport === 'supabase_realtime') {
      backend.client.functions.invoke('msar-room-action', { body: { action: 'vote_rematch', room_id: this.activeRoom.id } });
    }
    this.emit();
  }

  async leaveRoom(): Promise<void> {
    if (this.activeRoom && this.activeRoom.transport === 'supabase_realtime' && backend.isSignedInCloud && backend.client) {
      backend.client.functions.invoke('msar-room-action', {
        body: { action: 'transfer_host_or_close', room_id: this.activeRoom.id },
      }).catch(() => {});
    }
    if (this.pingTimer) { clearInterval(this.pingTimer); this.pingTimer = null; }
    if (this.channel) { await this.channel.unsubscribe(); this.channel = null; }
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
