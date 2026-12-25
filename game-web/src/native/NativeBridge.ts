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

  get isAndroid(): boolean {
    return typeof window !== 'undefined' && Boolean(window.MobeenNative?.isNativeAndroid?.());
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
      versionName: '7.1.0',
      versionCode: 11,
      creator: 'Designed & Developed by Sardar Mobeen',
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

  triggerHaptic(pattern: 'fire' | 'heavy_fire' | 'hit' | 'damage' | 'kill' | 'ui', enabled: boolean): void {
    if (!enabled) return;
    if (this.isAndroid && window.MobeenNative) {
      window.MobeenNative.triggerHaptic(pattern);
    } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
      const ms = pattern === 'heavy_fire' ? 35 : pattern === 'damage' ? [40, 30, 50] : 18;
      navigator.vibrate(ms);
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
