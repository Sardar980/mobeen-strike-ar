// Mobeen Strike AR — Real WebRTC Multiplayer Voice Chat (Signaled via Supabase Realtime)
// Created & Developed by Sardar Mobeen
// Requests Microphone permission ONLY when user explicitly enables Voice Chat (never at startup).

import { backend } from '../backend/GameBackend';
import { multiplayerSync as multiplayer, type NetCombatEvent } from '../backend/MultiplayerSync';
import { nativeBridge } from '../native/NativeBridge';

export type VoiceMode = 'muted' | 'ptt' | 'open';
export type VoiceRoute = 'team' | 'all';

export interface VoiceStatus {
  enabled: boolean;
  mode: VoiceMode;
  route: VoiceRoute;
  micActive: boolean;
  pttPressed: boolean;
  permissionState: 'idle' | 'granted' | 'denied' | 'unsupported';
  networkQuality: 'good' | 'fair' | 'poor' | 'offline';
  connectedPeers: string[];
  speakingPeers: string[];
  localSpeaking: boolean;
  error: string | null;
}

const ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

export class VoiceChatManager {
  private localStream: MediaStream | null = null;
  private peers = new Map<string, RTCPeerConnection>();
  private audioElements = new Map<string, HTMLAudioElement>();
  private speakingPeers = new Set<string>();
  private localSpeaking = false;
  private mode: VoiceMode = 'muted';
  private route: VoiceRoute = 'team';
  private pttPressed = false;
  private permissionState: VoiceStatus['permissionState'] = 'idle';
  private error: string | null = null;
  private listeners = new Set<() => void>();
  private unsubCombat: (() => void) | null = null;
  private meterCtx: AudioContext | null = null;
  private meterTimer: number | null = null;

  constructor() {
    this.unsubCombat = multiplayer.onCombatEvent((ev) => {
      void this.handleSignalingEvent(ev);
    });
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  getStatus(): VoiceStatus {
    const ping = multiplayer.getPingMs();
    const connState = multiplayer.getConnectionState();
    const networkQuality: VoiceStatus['networkQuality'] =
      connState === 'idle' ? 'offline' : ping <= 90 ? 'good' : ping <= 190 ? 'fair' : 'poor';
    return {
      enabled: this.mode !== 'muted' && this.localStream !== null,
      mode: this.mode,
      route: this.route,
      micActive: this.isTransmitting(),
      pttPressed: this.pttPressed,
      permissionState: this.permissionState,
      networkQuality,
      connectedPeers: Array.from(this.peers.entries())
        .filter(([, pc]) => pc.connectionState === 'connected' || pc.iceConnectionState === 'connected')
        .map(([id]) => id),
      speakingPeers: Array.from(this.speakingPeers),
      localSpeaking: this.localSpeaking,
      error: this.error,
    };
  }

  isTransmitting(): boolean {
    if (!this.localStream) return false;
    if (this.mode === 'open') return true;
    if (this.mode === 'ptt') return this.pttPressed;
    return false;
  }

  setRoute(route: VoiceRoute): void {
    this.route = route;
    this.syncTrackEnabled();
    this.emit();
  }

  async setMode(nextMode: VoiceMode): Promise<{ ok: boolean; error?: string }> {
    this.error = null;
    if (nextMode === 'muted') {
      this.mode = 'muted';
      this.pttPressed = false;
      this.stopAll();
      backend.updateSettings({ voiceChatMode: 'muted' });
      this.emit();
      return { ok: true };
    }

    // Request native Android RECORD_AUDIO permission ONLY on-demand here
    if (nativeBridge.isAndroid && !nativeBridge.hasMicrophonePermission()) {
      nativeBridge.requestMicrophonePermission();
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.permissionState = 'unsupported';
      this.error = 'WebRTC microphone capture is unavailable on this browser/device.';
      this.emit();
      return { ok: false, error: this.error };
    }

    if (!this.localStream) {
      try {
        this.localStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          video: false,
        });
        this.permissionState = 'granted';
        // Handle hardware microphone disconnect gracefully
        for (const track of this.localStream.getAudioTracks()) {
          track.onended = () => {
            this.error = 'Microphone disconnected. Reconnect headset/mic and re-enable voice chat.';
            this.mode = 'muted';
            this.pttPressed = false;
            this.localSpeaking = false;
            this.stopAll();
            this.emit();
          };
        }
        this.startLocalMeter();
      } catch (e) {
        this.permissionState = 'denied';
        this.error = `Microphone permission denied: ${(e as Error).message || 'Allow mic access in Android Settings'}`;
        this.mode = 'muted';
        this.emit();
        return { ok: false, error: this.error };
      }
    }

    this.mode = nextMode;
    this.syncTrackEnabled();
    backend.updateSettings({ voiceChatMode: nextMode });
    this.broadcastVoiceState();
    await this.connectToRoomPeers();
    this.emit();
    return { ok: true };
  }

  setPushToTalk(pressed: boolean): void {
    this.pttPressed = pressed;
    this.syncTrackEnabled();
    this.broadcastVoiceState();
    this.emit();
  }

  private syncTrackEnabled(): void {
    if (!this.localStream) return;
    const active = this.isTransmitting();
    for (const track of this.localStream.getAudioTracks()) {
      track.enabled = active;
    }
    if (!active) this.localSpeaking = false;
  }

  private startLocalMeter(): void {
    if (!this.localStream || typeof window === 'undefined') return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.meterCtx = new AC();
      const src = this.meterCtx.createMediaStreamSource(this.localStream);
      const analyser = this.meterCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);
      this.meterTimer = window.setInterval(() => {
        if (!this.isTransmitting()) {
          if (this.localSpeaking) {
            this.localSpeaking = false;
            this.broadcastVoiceState();
            this.emit();
          }
          return;
        }
        analyser.getByteTimeDomainData(buf);
        let peak = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = Math.abs(buf[i] - 128) / 128;
          if (v > peak) peak = v;
        }
        const speaking = peak > 0.04;
        if (speaking !== this.localSpeaking) {
          this.localSpeaking = speaking;
          this.broadcastVoiceState();
          this.emit();
        }
      }, 200);
    } catch {
      // Ignore audio meter init failures on restricted platforms
    }
  }

  private broadcastVoiceState(): void {
    const profile = backend.getProfile();
    if (!profile || !multiplayer.getRoom()) return;
    multiplayer.broadcast({
      type: 'voice_state',
      senderId: profile.id,
      senderName: profile.username,
      payload: {
        speaking: this.localSpeaking,
        mode: this.mode,
        route: this.route,
      },
      ts: Date.now(),
    });
  }

  private isPeerEligibleForRoute(peerId: string): boolean {
    if (this.route === 'all') return true;
    const room = multiplayer.getRoom();
    const profile = backend.getProfile();
    if (!room || !profile) return true;
    if (room.game_mode === 'ffa') return true;
    const me = room.participants.find((p) => p.user_id === profile.id);
    const other = room.participants.find((p) => p.user_id === peerId);
    if (!me || !other) return true;
    return me.team === other.team;
  }

  async connectToRoomPeers(): Promise<void> {
    const room = multiplayer.getRoom();
    const profile = backend.getProfile();
    if (!room || !profile || !this.localStream || typeof RTCPeerConnection === 'undefined') return;

    for (const p of room.participants) {
      if (p.user_id === profile.id || p.is_bot) continue;
      if (!this.isPeerEligibleForRoute(p.user_id)) continue;
      if (this.peers.has(p.user_id)) continue;
      // Deterministic offer initiator avoids glare
      if (profile.id < p.user_id) {
        await this.createOfferForPeer(p.user_id);
      }
    }
  }

  private ensurePeerConnection(peerId: string): RTCPeerConnection {
    const existing = this.peers.get(peerId);
    if (existing) return existing;

    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    if (this.localStream) {
      for (const track of this.localStream.getTracks()) {
        pc.addTrack(track, this.localStream);
      }
    }

    pc.onicecandidate = (ev) => {
      const profile = backend.getProfile();
      if (!ev.candidate || !profile) return;
      multiplayer.broadcast({
        type: 'voice_ice',
        senderId: profile.id,
        senderName: profile.username,
        payload: { targetId: peerId, candidate: ev.candidate.toJSON() },
        ts: Date.now(),
      });
    };

    pc.ontrack = (ev) => {
      const stream = ev.streams[0];
      if (!stream || typeof document === 'undefined') return;
      let audio = this.audioElements.get(peerId);
      if (!audio) {
        audio = document.createElement('audio');
        audio.autoplay = true;
        audio.setAttribute('playsinline', 'true');
        this.audioElements.set(peerId, audio);
      }
      const vol = backend.getSettings().voiceVolume ?? 0.8;
      audio.volume = Math.max(0, Math.min(1, vol));
      audio.srcObject = stream;
      audio.play().catch(() => {});
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed' || pc.connectionState === 'disconnected') {
        this.cleanupPeer(peerId);
      }
      this.emit();
    };

    this.peers.set(peerId, pc);
    return pc;
  }

  private async createOfferForPeer(peerId: string): Promise<void> {
    const profile = backend.getProfile();
    if (!profile) return;
    try {
      const pc = this.ensurePeerConnection(peerId);
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      multiplayer.broadcast({
        type: 'voice_offer',
        senderId: profile.id,
        senderName: profile.username,
        payload: { targetId: peerId, sdp: offer },
        ts: Date.now(),
      });
    } catch {
      this.cleanupPeer(peerId);
    }
  }

  private async handleSignalingEvent(ev: NetCombatEvent): Promise<void> {
    const profile = backend.getProfile();
    if (!profile || ev.senderId === profile.id) return;

    if (ev.type === 'voice_state') {
      if (ev.payload.speaking) this.speakingPeers.add(ev.senderId);
      else this.speakingPeers.delete(ev.senderId);
      this.emit();
      return;
    }

    if (ev.payload.targetId !== profile.id) return;
    if (typeof RTCPeerConnection === 'undefined') return;
    if (!this.isPeerEligibleForRoute(ev.senderId)) return;

    if (ev.type === 'voice_offer' && ev.payload.sdp) {
      try {
        const pc = this.ensurePeerConnection(ev.senderId);
        await pc.setRemoteDescription(new RTCSessionDescription(ev.payload.sdp as RTCSessionDescriptionInit));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        multiplayer.broadcast({
          type: 'voice_answer',
          senderId: profile.id,
          senderName: profile.username,
          payload: { targetId: ev.senderId, sdp: answer },
          ts: Date.now(),
        });
      } catch {
        this.cleanupPeer(ev.senderId);
      }
    } else if (ev.type === 'voice_answer' && ev.payload.sdp) {
      const pc = this.peers.get(ev.senderId);
      if (pc && pc.signalingState === 'have-local-offer') {
        try {
          await pc.setRemoteDescription(new RTCSessionDescription(ev.payload.sdp as RTCSessionDescriptionInit));
        } catch {
          // ignore duplicate answer
        }
      }
    } else if (ev.type === 'voice_ice' && ev.payload.candidate) {
      const pc = this.peers.get(ev.senderId);
      if (pc) {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(ev.payload.candidate as RTCIceCandidateInit));
        } catch {
          // ignore transient ICE candidate race
        }
      }
    }
  }

  private cleanupPeer(peerId: string): void {
    const pc = this.peers.get(peerId);
    if (pc) {
      try {
        pc.close();
      } catch {
        // ignore
      }
      this.peers.delete(peerId);
    }
    const audio = this.audioElements.get(peerId);
    if (audio) {
      audio.srcObject = null;
      this.audioElements.delete(peerId);
    }
    this.speakingPeers.delete(peerId);
  }

  stopAll(): void {
    for (const id of Array.from(this.peers.keys())) {
      this.cleanupPeer(id);
    }
    if (this.meterTimer !== null) {
      window.clearInterval(this.meterTimer);
      this.meterTimer = null;
    }
    if (this.meterCtx) {
      this.meterCtx.close().catch(() => {});
      this.meterCtx = null;
    }
    if (this.localStream) {
      for (const t of this.localStream.getTracks()) t.stop();
      this.localStream = null;
    }
    this.localSpeaking = false;
    this.speakingPeers.clear();
  }

  dispose(): void {
    this.stopAll();
    this.unsubCombat?.();
  }
}

export const voiceChat = new VoiceChatManager();
