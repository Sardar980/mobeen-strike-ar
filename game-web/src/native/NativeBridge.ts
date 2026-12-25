// Mobeen Strike AR — Typed Native Android Bridge + Browser Fallback
// Created & Developed by Sardar Mobeen

import type { CameraQuality, CoverFrame, DeviceCapabilities } from '../types/game';

interface AndroidBridgeGlobal {
  isNativeAndroid(): boolean;
  getAppInfo(): string;
  getBuildSupabaseConfig(): string;
  getDeviceCapabilities(): string;
  hasCameraPermission(): boolean;
  requestCameraPermission(): void;
  startCamera(quality: string): void;
  stopCamera(): void;
  setCameraQuality(quality: string): void;
  startSensors(): void;
  stopSensors(): void;
  triggerHaptic(pattern: string): void;
  triggerHapticWithIntensity?(pattern: string, intensity: number): void;
  hasHapticsHardware?(): boolean;
  openExternalAuthUrl(url: string): void;
  getLocalIp(): string;
  startLanHost(roomCode: String, hostName: string, mode: string): string;
  connectLanHost(hostIp: string, port: number): string;
  sendLanMessage(jsonPayload: string): boolean;
  startLanDiscovery(): void;
  stopLan(): void;
  clearAppCache(): boolean;
  setOrientationMode(mode: string): void;
  shareInvite(message: string, preferWhatsApp: boolean): void;
  hasMicrophonePermission?(): boolean;
  requestMicrophonePermission?(): void;
  hasLocationPermission?(): boolean;
  requestLocationPermission?(): void;
  openAppSettings?(): void;
  recenterAr?(): void;
  getMaxRefreshRateHz?(): number;
}

declare global {
  interface Window {
    MobeenNative?: AndroidBridgeGlobal;
  }
}

export interface OrientationSample {
  yaw: number;
  pitch: number;
  roll: number;
}

export interface ArPoseSample {
  tx: number;
  ty: number;
  tz: number;
  qx: number;
  qy: number;
  qz: number;
  qw: number;
  trackingState: 'TRACKING' | 'PAUSED' | 'STOPPED' | 'SENSOR_FALLBACK';
  planesDetected: number;
}

export class NativeBridge {
  private webVideoEl: HTMLVideoElement | null = null;
  private webStream: MediaStream | null = null;
  private cameraActive = false;
  private cachedWebRefreshHz = 60;

  get isAndroid(): boolean {
    return typeof window !== 'undefined' && Boolean(window.MobeenNative?.isNativeAndroid?.());
  }

  getMaxRefreshRateHz(): number {
    if (this.isAndroid && window.MobeenNative?.getMaxRefreshRateHz) {
      try {
        return Math.max(60, Number(window.MobeenNative.getMaxRefreshRateHz()) || 60);
      } catch {
        return 60;
      }
    }
    return this.cachedWebRefreshHz;
  }

  /** Probes actual display refresh rate via requestAnimationFrame intervals when running on Web */
  probeDisplayRefreshRate(): Promise<number> {
    if (this.isAndroid) {
      return Promise.resolve(this.getMaxRefreshRateHz());
    }
    if (typeof requestAnimationFrame === 'undefined') {
      return Promise.resolve(60);
    }
    return new Promise((resolve) => {
      const deltas: number[] = [];
      let prev = 0;
      let count = 0;
      const step = (ts: number) => {
        if (prev > 0) deltas.push(ts - prev);
        prev = ts;
        count += 1;
        if (count < 14) {
          requestAnimationFrame(step);
        } else {
          deltas.sort((a, b) => a - b);
          const median = deltas[Math.floor(deltas.length / 2)] || 16.67;
          const rawHz = Math.round(1000 / Math.max(4, median));
          const snapped = rawHz >= 112 ? 120 : rawHz >= 82 ? 90 : 60;
          this.cachedWebRefreshHz = snapped;
          resolve(snapped);
        }
      };
      requestAnimationFrame(step);
    });
  }

  getAppInfo(): { appName: string; packageName: string; versionName: string; versionCode: number; creator: string } {
    if (this.isAndroid && window.MobeenNative) {
      try {
        return JSON.parse(window.MobeenNative.getAppInfo());
      } catch {
        // fallback below
      }
    }
    return {
      appName: 'Mobeen Strike AR',
      packageName: 'com.sardarmobeen.mobeenstrikear',
      versionName: '8.0.0',
      versionCode: 13,
      creator: 'CREATED BY SARDAR MOBEEN — MOBEEN DIGITAL SOLUTIONS',
    };
  }

  getBuildSupabaseConfig(): { url: string; anonKey: string } {
    if (this.isAndroid && window.MobeenNative) {
      try {
        return JSON.parse(window.MobeenNative.getBuildSupabaseConfig());
      } catch {
        return { url: '', anonKey: '' };
      }
    }
    return {
      url: (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SUPABASE_URL || '',
      anonKey: (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SUPABASE_ANON_KEY || '',
    };
  }

  getDeviceCapabilities(): DeviceCapabilities {
    if (this.isAndroid && window.MobeenNative) {
      try {
        return JSON.parse(window.MobeenNative.getDeviceCapabilities()) as DeviceCapabilities;
      } catch {
        // fallback below
      }
    }
    const nav = typeof navigator !== 'undefined' ? navigator : ({} as Navigator);
    const hasCamera = Boolean(nav.mediaDevices && nav.mediaDevices.getUserMedia);
    const cores = nav.hardwareConcurrency || 4;
    const ramMb = ((nav as unknown as { deviceMemory?: number }).deviceMemory || 4) * 1024;
    const isLow = ramMb <= 4096 || cores <= 4;
    return {
      manufacturer: 'Web Preview',
      model: 'Browser Runtime',
      device: 'web',
      androidVersion: 'N/A (Install APK on Android 12-16 for CameraX & ARCore)',
      sdkInt: 0,
      totalRamMb: ramMb,
      availableRamMb: Math.round(ramMb * 0.55),
      isLowRamDevice: isLow,
      cpuCores: cores,
      hasCamera,
      hasBackCamera: hasCamera,
      cameraHardwareLevel: hasCamera ? 'WEB_MEDIA_DEVICES' : 'NONE',
      hasGyroscope: typeof DeviceOrientationEvent !== 'undefined',
      hasRotationVector: typeof DeviceOrientationEvent !== 'undefined',
      hasAccelerometer: typeof DeviceMotionEvent !== 'undefined',
      arCoreSupported: false,
      arCoreStatus: 'ANDROID_APK_REQUIRED',
      depthSupported: false,
      recommendedArMode: hasCamera ? 'estimated_vision' : 'practice_fallback',
      modeExplanation: hasCamera
        ? 'Browser preview mode: real CameraX and Google ARCore activate automatically inside the Android APK.'
        : 'No camera detected. Running Non-AR Practice Arena fallback.',
      recommendedGraphics: isLow ? 'low' : 'medium',
      recommendedFps: isLow ? 30 : 60,
      android12Plus: false,
    };
  }

  hasCameraPermission(): boolean {
    if (this.isAndroid && window.MobeenNative) {
      return window.MobeenNative.hasCameraPermission();
    }
    return this.cameraActive;
  }

  requestCameraPermission(): Promise<boolean> {
    if (this.isAndroid && window.MobeenNative) {
      return new Promise((resolve) => {
        const handler = (e: Event) => {
          window.removeEventListener('native:cameraPermission', handler);
          const detail = (e as CustomEvent<{ granted: boolean }>).detail;
          resolve(Boolean(detail?.granted));
        };
        window.addEventListener('native:cameraPermission', handler);
        window.MobeenNative!.requestCameraPermission();
      });
    }
    return this.startCamera('medium');
  }

  async startCamera(quality: CameraQuality): Promise<boolean> {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('ar-camera-active');
      document.body.classList.add('ar-camera-active');
    }

    if (this.isAndroid && window.MobeenNative) {
      const ok = await new Promise<boolean>((resolve) => {
        let settled = false;
        const done = (val: boolean) => {
          if (settled) return;
          settled = true;
          window.removeEventListener('native:cameraState', onState);
          window.removeEventListener('native:cameraPermission', onPerm);
          window.clearTimeout(timer);
          resolve(val);
        };
        const onState = (e: Event) => {
          const st = (e as CustomEvent<{ state?: string }>).detail?.state;
          if (st === 'active') done(true);
          else if (st === 'error' || st === 'permission_denied') done(false);
        };
        const onPerm = (e: Event) => {
          const granted = (e as CustomEvent<{ granted?: boolean }>).detail?.granted;
          if (granted === false) done(false);
        };
        const timer = window.setTimeout(() => {
          done(Boolean(window.MobeenNative?.hasCameraPermission?.()));
        }, 3500);

        window.addEventListener('native:cameraState', onState);
        window.addEventListener('native:cameraPermission', onPerm);
        window.MobeenNative!.startCamera(quality);
        window.MobeenNative!.startSensors();
      });

      this.cameraActive = ok;
      if (!ok && typeof document !== 'undefined') {
        document.documentElement.classList.remove('ar-camera-active');
        document.body.classList.remove('ar-camera-active');
      }
      return ok;
    }

    // Real getUserMedia rear camera fallback when previewed in desktop/mobile browser
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const res = quality === 'low' ? { width: 640, height: 480 } : quality === 'high' ? { width: 1280, height: 720 } : { width: 960, height: 540 };
        this.webStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, ...res },
          audio: false,
        });
        if (!this.webVideoEl) {
          this.webVideoEl = document.createElement('video');
          this.webVideoEl.id = 'web-camera-bg';
          this.webVideoEl.autoplay = true;
          this.webVideoEl.muted = true;
          this.webVideoEl.playsInline = true;
          document.body.prepend(this.webVideoEl);
        }
        this.webVideoEl.srcObject = this.webStream;
        await this.webVideoEl.play();
        this.cameraActive = true;
        return true;
      } catch {
        this.cameraActive = false;
        if (typeof document !== 'undefined') {
          document.documentElement.classList.remove('ar-camera-active');
          document.body.classList.remove('ar-camera-active');
        }
        return false;
      }
    }
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('ar-camera-active');
      document.body.classList.remove('ar-camera-active');
    }
    return false;
  }

  stopCamera(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('ar-camera-active');
      document.body.classList.remove('ar-camera-active');
    }
    this.cameraActive = false;
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.stopCamera();
      window.MobeenNative.stopSensors();
      return;
    }
    if (this.webStream) {
      this.webStream.getTracks().forEach((t) => t.stop());
      this.webStream = null;
    }
    if (this.webVideoEl) {
      this.webVideoEl.remove();
      this.webVideoEl = null;
    }
  }

  setCameraQuality(quality: CameraQuality): void {
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.setCameraQuality(quality);
    }
  }

  private lastHapticMs = 0;

  hasHapticsHardware(): boolean {
    if (this.isAndroid && window.MobeenNative?.hasHapticsHardware) {
      try {
        return Boolean(window.MobeenNative.hasHapticsHardware());
      } catch {
        return true;
      }
    }
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  }

  triggerHaptic(
    pattern: 'fire' | 'heavy_fire' | 'hit' | 'bullet_hit' | 'damage' | 'heavy_damage' | 'explosion' | 'kill' | 'death' | 'ui',
    enabled: boolean,
    intensity: 'low' | 'medium' | 'strong' = 'medium'
  ): void {
    if (!enabled) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const isPriority = pattern === 'death' || pattern === 'explosion' || pattern === 'heavy_damage';
    if (!isPriority && now - this.lastHapticMs < 48) return;
    this.lastHapticMs = now;

    const scalar = intensity === 'low' ? 0.38 : intensity === 'strong' ? 1.0 : 0.72;
    if (this.isAndroid && window.MobeenNative) {
      if (typeof window.MobeenNative.triggerHapticWithIntensity === 'function') {
        window.MobeenNative.triggerHapticWithIntensity(pattern, scalar);
      } else {
        window.MobeenNative.triggerHaptic(pattern);
      }
    } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
      const scale = (n: number) => Math.max(8, Math.round(n * scalar));
      const seq: number | number[] =
        pattern === 'explosion'
          ? [scale(95), 35, scale(70), 28, scale(45)]
          : pattern === 'death'
          ? [scale(115), 45, scale(85), 40, scale(55)]
          : pattern === 'heavy_damage'
          ? [scale(68), 30, scale(90)]
          : pattern === 'bullet_hit' || pattern === 'damage'
          ? [scale(42), 28, scale(55)]
          : pattern === 'heavy_fire'
          ? scale(36)
          : pattern === 'kill'
          ? [scale(24), 24, scale(44)]
          : pattern === 'hit'
          ? scale(22)
          : pattern === 'fire'
          ? scale(16)
          : scale(12);
      navigator.vibrate(seq);
    }
  }

  openExternalAuthUrl(url: string): void {
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.openExternalAuthUrl(url);
    } else {
      window.location.href = url;
    }
  }

  getLocalIp(): string {
    if (this.isAndroid && window.MobeenNative) {
      return window.MobeenNative.getLocalIp();
    }
    return '192.168.1.100';
  }

  startLanHost(roomCode: string, hostName: string, mode: string): { ok: boolean; ip?: string; port?: number; error?: string } {
    if (this.isAndroid && window.MobeenNative) {
      try {
        return JSON.parse(window.MobeenNative.startLanHost(roomCode, hostName, mode));
      } catch (err) {
        return { ok: false, error: (err as Error).message };
      }
    }
    return { ok: false, error: 'LAN Wi-Fi/Hotspot hosting requires the Android APK' };
  }

  connectLanHost(hostIp: string, port: number): { ok: boolean; error?: string } {
    if (this.isAndroid && window.MobeenNative) {
      try {
        return JSON.parse(window.MobeenNative.connectLanHost(hostIp, port));
      } catch (err) {
        return { ok: false, error: (err as Error).message };
      }
    }
    return { ok: false, error: 'LAN Wi-Fi connection requires the Android APK' };
  }

  sendLanMessage(payload: Record<string, unknown>): boolean {
    if (this.isAndroid && window.MobeenNative) {
      return window.MobeenNative.sendLanMessage(JSON.stringify(payload));
    }
    return false;
  }

  startLanDiscovery(): void {
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.startLanDiscovery();
    }
  }

  stopLan(): void {
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.stopLan();
    }
  }

  clearCache(): boolean {
    if (this.isAndroid && window.MobeenNative) {
      return window.MobeenNative.clearAppCache();
    }
    return true;
  }

  setOrientationMode(mode: 'gameplay_landscape' | 'auto_rotate' | 'landscape_lock' | 'portrait_menu'): void {
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.setOrientationMode(mode);
      return;
    }
    if (typeof screen !== 'undefined' && (screen.orientation as unknown as { lock?: (m: string) => Promise<void> })?.lock) {
      if (mode === 'gameplay_landscape' || mode === 'landscape_lock') {
        (screen.orientation as unknown as { lock: (m: string) => Promise<void> }).lock('landscape').catch(() => {});
      } else if (mode === 'portrait_menu') {
        (screen.orientation as unknown as { lock: (m: string) => Promise<void> }).lock('portrait').catch(() => {});
      } else {
        (screen.orientation as unknown as { unlock?: () => void }).unlock?.();
      }
    }
  }

  async shareInvite(message: string, preferWhatsApp = true): Promise<boolean> {
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.shareInvite(message, preferWhatsApp);
      return true;
    }
    if (preferWhatsApp && typeof window !== 'undefined') {
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      return true;
    }
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'Mobeen Strike AR Match Invite', text: message });
        return true;
      } catch {
        return false;
      }
    }
    try {
      await navigator.clipboard?.writeText(message);
      return true;
    } catch {
      return false;
    }
  }

  onOrientationChanged(cb: (info: { orientation: 'landscape' | 'portrait' }) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ orientation: 'landscape' | 'portrait' }>).detail;
      if (detail) cb(detail);
    };
    window.addEventListener('native:orientationChanged', handler);
    return () => window.removeEventListener('native:orientationChanged', handler);
  }

  onRoomInvite(cb: (roomCode: string) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ roomCode: string }>).detail;
      if (detail?.roomCode) cb(detail.roomCode);
    };
    window.addEventListener('native:roomInvite', handler);
    return () => window.removeEventListener('native:roomInvite', handler);
  }

  onSensor(cb: (sample: OrientationSample) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<OrientationSample>).detail;
      if (detail) cb(detail);
    };
    window.addEventListener('native:sensor', handler);
    return () => window.removeEventListener('native:sensor', handler);
  }

  onCoverFrame(cb: (frame: CoverFrame) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<CoverFrame>).detail;
      if (detail) cb(detail);
    };
    window.addEventListener('native:coverFrame', handler);
    return () => window.removeEventListener('native:coverFrame', handler);
  }

  onOAuthCallback(cb: (url: string) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ url: string }>).detail;
      if (detail?.url) cb(detail.url);
    };
    window.addEventListener('native:oauthCallback', handler);
    return () => window.removeEventListener('native:oauthCallback', handler);
  }

  onLanMessage(cb: (msg: Record<string, unknown>) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<Record<string, unknown>>).detail;
      if (detail) cb(detail);
    };
    window.addEventListener('native:lan:message', handler);
    return () => window.removeEventListener('native:lan:message', handler);
  }

  onAppResumed(cb: () => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = () => cb();
    window.addEventListener('native:appResumed', handler);
    return () => window.removeEventListener('native:appResumed', handler);
  }

  hasMicrophonePermission(): boolean {
    if (this.isAndroid && window.MobeenNative?.hasMicrophonePermission) {
      return window.MobeenNative.hasMicrophonePermission();
    }
    return false;
  }

  requestMicrophonePermission(): void {
    if (this.isAndroid && window.MobeenNative?.requestMicrophonePermission) {
      window.MobeenNative.requestMicrophonePermission();
    }
  }

  hasLocationPermission(): boolean {
    if (this.isAndroid && window.MobeenNative?.hasLocationPermission) {
      return window.MobeenNative.hasLocationPermission();
    }
    return false;
  }

  requestLocationPermission(): void {
    if (this.isAndroid && window.MobeenNative?.requestLocationPermission) {
      window.MobeenNative.requestLocationPermission();
    }
  }

  openAppSettings(): void {
    if (this.isAndroid && window.MobeenNative?.openAppSettings) {
      window.MobeenNative.openAppSettings();
    }
  }

  recenterAr(): void {
    if (this.isAndroid && window.MobeenNative?.recenterAr) {
      window.MobeenNative.recenterAr();
    }
  }

  onArPose(cb: (pose: ArPoseSample) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<ArPoseSample>).detail;
      if (detail) cb(detail);
    };
    window.addEventListener('native:arPose', handler);
    return () => window.removeEventListener('native:arPose', handler);
  }

  onLanRooms(cb: (rooms: Array<{ serviceName: string; ip: string; port: number }>) => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ rooms: Array<{ serviceName: string; ip: string; port: number }> }>).detail;
      if (detail?.rooms) cb(detail.rooms);
    };
    window.addEventListener('native:lan:rooms', handler);
    return () => window.removeEventListener('native:lan:rooms', handler);
  }
}

export const nativeBridge = new NativeBridge();
