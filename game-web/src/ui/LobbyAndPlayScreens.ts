// Mobeen Strike AR — Auth, Animated 3D Military Lobby, Play Mode Hub, Notifications, Compatibility & Results
// Created & Developed by Sardar Mobeen

import { soundEngine } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { multiplayerSync } from '../backend/MultiplayerSync';
import {
  ARMOR_SKINS,
  BOSS_DEFINITIONS,
  CHARACTERS,
  EMOTES,
  GAME_NEWS,
  JACKET_SKINS,
  MISSIONS,
  OUTFIT_SKINS,
  PLAYABLE_MAPS,
} from '../data/catalog';
import { nativeBridge } from '../native/NativeBridge';
import { assetManager } from '../three/AssetManager';
import type { MatchSummaryPayload3D } from '../three/ThreeAREngine';
import { ThreeLobbyScene } from '../three/ThreeLobbyScene';
import { ThreeStartupIntro } from '../three/ThreeStartupIntro';
import type { BotDifficulty, EmoteId, GameModeId, MapId, MatchLaunchConfig, MatchRecord, MissionDefinition, MissionDifficultyTier, RoomCodeLength, TeamId } from '../types/game';
import {
  bindCommonNav,
  esc,
  getAvatarEmoji,
  renderBottomNav,
  renderBrandFooter,
  renderCurrencyBadges,
  renderTopBar,
  type ScreenId,
  showToast,
} from './helpers';

export interface AppActions {
  navigate: (screen: ScreenId) => void;
  launchMatch: (config: MatchLaunchConfig) => void;
  refresh: () => void;
}

// ============================================================================
// 0. CINEMATIC 3D METALLIC LOGO & DEVELOPER CREDIT START SCREEN (v8.1.3)
// ============================================================================
export function renderSplashScreen(root: HTMLElement, onEnter: () => void): () => void {
  root.innerHTML = `
    <div class="aaa-splash-root" style="background:radial-gradient(circle at 50% 38%, #101827 0%, #05080f 65%, #020408 100%);overflow:hidden;">
      <!-- Real Three.js 3D Metallic Rotating MOBEEN STRIKE AR Logo & 3D Developer Credit Plaque -->
      <canvas id="splash-3d-intro" style="position:absolute;inset:0;width:100%;height:100%;z-index:1;display:block;"></canvas>
      <!-- Subtle Cinematic Letterbox Vignette -->
      <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 44%, rgba(212,166,74,0.06) 0%, rgba(2,4,8,0.68) 84%);z-index:2;pointer-events:none;"></div>

      <div style="position:relative;z-index:3;width:100%;max-width:760px;height:100%;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:16px;">
        <!-- Top Subtle Tactical Header & Skip Intro Control -->
        <div class="row-between" style="width:100%;max-width:720px;">
          <div style="font-size:10px;letter-spacing:2.2px;color:#cbd5e1;font-weight:800;opacity:0.9;">MOBEEN STRIKE AR &bull; v8.1.3</div>
          <div class="row" style="gap:6px;">
            <button id="btn-intro-audio" class="btn btn-sm btn-ghost" style="min-height:28px;padding:2px 10px;font-size:10px;">🔊 Intro Audio</button>
            <button id="btn-skip-intro" class="btn btn-sm btn-ghost" style="min-height:28px;padding:2px 10px;font-size:10px;border-color:rgba(212,166,74,0.45);color:#facc15;">⏭ Skip Intro</button>
          </div>
        </div>

        <!-- Center Framing Window reserved exclusively for 3D Rotating Metallic Logo & 3D Credits -->
        <div style="flex:1;"></div>

        <!-- Bottom Genuine Asset Loader & Enter Command Center Dock -->
        <div style="width:100%;max-width:580px;padding:12px 16px;border-radius:14px;border:1px solid rgba(212,166,74,0.48);background:linear-gradient(160deg,rgba(7,11,19,0.9),rgba(4,7,13,0.96));backdrop-filter:blur(10px);box-shadow:0 18px 46px rgba(0,0,0,0.82);">
          <div class="row-between" style="font-size:11px;color:#facc15;font-weight:800;margin-bottom:6px;letter-spacing:0.8px;">
            <span id="splash-status">INITIALIZING 3D TACTICAL ENGINE...</span>
            <span id="splash-pct">0%</span>
          </div>
          <div class="bar-track" style="height:8px;background:rgba(15,23,42,0.94);border:1px solid rgba(212,166,74,0.42);margin-bottom:10px;">
            <div id="splash-progress" class="bar-fill bar-fill-gold" style="width:2%;transition:width 0.22s ease;"></div>
          </div>

          <div id="splash-retry-box" style="display:none;margin-bottom:8px;padding:6px 10px;border-radius:8px;border:1px solid #f97316;background:rgba(249,115,22,0.12);font-size:11px;color:#fed7aa;">
            <div class="row-between">
              <span id="splash-warn-txt">Some assets had slow network load.</span>
              <button id="btn-splash-retry" class="btn btn-sm btn-gold" style="min-height:26px;padding:2px 10px;">↻ Retry</button>
            </div>
          </div>

          <button id="btn-enter-battlefield" class="btn btn-gold btn-block" style="min-height:44px;font-size:13px;letter-spacing:2.4px;box-shadow:0 0 28px rgba(212,166,74,0.42);">
            ENTER COMMAND CENTER
          </button>

          <div style="margin-top:8px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;">
            <div style="font-size:9px;letter-spacing:2.4px;color:#94a3b8;font-weight:800;">CREATED BY SARDAR MOBEEN &bull; MOBEEN DIGITAL SOLUTIONS</div>
          </div>
        </div>
      </div>
    </div>
  `;

  let entered = false;
  let disposed = false;
  let audioStarted = false;
  let introScene: ThreeStartupIntro | null = null;
  const introCanvas = root.querySelector('#splash-3d-intro') as HTMLCanvasElement | null;
  if (introCanvas) {
    try {
      introScene = new ThreeStartupIntro(introCanvas);
    } catch {
      // Graceful WebGL fallback
    }
  }

  const triggerIntroAudio = () => {
    if (audioStarted || disposed) return;
    audioStarted = true;
    soundEngine.playStartupCinematic();
  };
  // Attempt synchronized cinematic startup audio immediately & on first gesture
  triggerIntroAudio();
  root.addEventListener('pointerdown', triggerIntroAudio, { once: true });

  const proceed = () => {
    if (entered) return;
    entered = true;
    // Smoothly transition from startup audio into the separate Lobby soundtrack
    soundEngine.playLobbySoundtrack();
    onEnter();
  };

  const prog = root.querySelector('#splash-progress') as HTMLElement | null;
  const stat = root.querySelector('#splash-status') as HTMLElement | null;
  const pctEl = root.querySelector('#splash-pct') as HTMLElement | null;
  const retryBox = root.querySelector('#splash-retry-box') as HTMLElement | null;
  const warnTxt = root.querySelector('#splash-warn-txt') as HTMLElement | null;

  const runLoader = () => {
    if (retryBox) retryBox.style.display = 'none';
    assetManager
      .preloadCoreAssetsWithProgress((pct, label) => {
        if (disposed) return;
        const clamped = Math.max(2, Math.min(100, Math.round(pct)));
        if (prog) prog.style.width = `${clamped}%`;
        if (pctEl) pctEl.textContent = `${clamped}%`;
        if (stat) stat.textContent = label.toUpperCase();
      })
      .then((res) => {
        if (disposed) return;
        if (prog) prog.style.width = '100%';
        if (pctEl) pctEl.textContent = '100%';
        if (res.failed.length > 0 && retryBox && warnTxt) {
          retryBox.style.display = 'block';
          warnTxt.textContent = `${res.failed.length} asset(s) used fallback cache (${res.loadedCount} loaded).`;
        }
        if (stat) stat.textContent = `READY FOR DEPLOYMENT (${res.loadedCount} CORE ASSETS LOADED)`;
      })
      .catch(() => {
        if (disposed) return;
        if (retryBox) retryBox.style.display = 'block';
        if (stat) stat.textContent = 'OFFLINE CACHE READY — TAP ENTER OR RETRY';
      });
  };
  runLoader();

  root.querySelector('#btn-intro-audio')?.addEventListener('click', () => {
    audioStarted = false;
    triggerIntroAudio();
  });
  root.querySelector('#btn-skip-intro')?.addEventListener('click', () => {
    introScene?.skipToReady();
    proceed();
  });
  root.querySelector('#btn-splash-retry')?.addEventListener('click', runLoader);
  root.querySelector('#btn-enter-battlefield')?.addEventListener('click', proceed);

  return () => {
    disposed = true;
    introScene?.dispose();
  };
}

// ============================================================================
// 1. AUTHENTICATION SCREEN (Dedicated Mobeen Strike AR Google, Email, Reset, Remember Me & Guest)
// ============================================================================
export function renderAuthScreen(root: HTMLElement, actions: AppActions, pendingRoomCode = ''): void {
  let tab: 'login' | 'signup' | 'forgot' = 'login';
  let resetCooldownMsg = '';
  let signupVerifyEmail = '';
  let signupVerifyMsg = '';

  const draw = () => {
    const cleanCode = pendingRoomCode.trim().toUpperCase();
    const rememberChecked = backend.getSettings().rememberMe !== false;
    const oauthErr = backend.oauthError;
    root.innerHTML = `
      <div class="screen" style="background:linear-gradient(180deg,rgba(6,10,18,0.74),rgba(4,8,14,0.96)), url('art/v8_loading_command_bg.jpg') center/cover no-repeat;">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="aaa-auth-grid">
            <div>
              <div class="hero-card" style="text-align:center;border-color:rgba(212,166,74,0.48);">
                <div class="aaa-subtitle" style="font-size:10px;margin-bottom:4px;">MODERN MILITARY FPS &bull; ROOM-SCALE AR &bull; v8.1.3</div>
                <h1 class="aaa-title" style="margin:0;font-size:26px;">MOBEEN STRIKE AR</h1>
                <div class="aaa-tagline" style="margin-top:4px;font-size:11px;">54 Realistic Operators (25M / 25F / 4 Gorilla) &bull; Pakistan &amp; Istanbul Open World &bull; 40 IGI Missions &bull; Controllable Drone</div>
                <div style="margin-top:8px;">
                  <span class="pill pill-emerald">☁️ Dedicated Mobeen Strike AR Auth</span>
                </div>
                <div style="margin-top:8px;">
                  <div class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.8px;">CREATED BY SARDAR MOBEEN</div>
                  <div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">MOBEEN DIGITAL SOLUTIONS</div>
                </div>
              </div>

              ${
                oauthErr
                  ? `<div class="card" style="border-color:#ff2e63;background:rgba(255,46,99,0.12);">
                      <div class="row-between" style="margin-bottom:4px;">
                        <b style="color:#fda4af;font-size:12px;">⚠️ Google Sign-In Notice</b>
                        <button type="button" id="btn-dismiss-oauth-err" class="btn btn-sm btn-ghost" style="min-height:24px;padding:2px 6px;">✕</button>
                      </div>
                      <div style="font-size:12px;color:#e2e8f0;">${esc(oauthErr)}</div>
                    </div>`
                  : ''
              }

              ${
                cleanCode
                  ? `<div class="card card-neon" style="border-color:#10b981;background:rgba(16,185,129,0.09);">
                      <div class="row-between" style="margin-bottom:6px;">
                        <b style="color:#10b981;font-size:13px;">📲 FREE PRIVATE ROOM INVITATION</b>
                        <span class="pill pill-gold">CODE: ${esc(cleanCode)}</span>
                      </div>
                      <div style="font-size:12px;color:#e2e8f0;margin-bottom:10px;">
                        You were invited to join <b>Mobeen Strike AR</b> Room <b>${esc(cleanCode)}</b>. Open directly in the installed Android app or sign in below to join on web.
                      </div>
                      <div class="grid-2">
                        <a href="com.sardarmobeen.mobeenstrikear://room/${esc(cleanCode)}" class="btn btn-emerald btn-sm" style="text-decoration:none;">🎮 Open Mobeen Strike AR</a>
                        <a href="https://github.com/Sardar980/mobeen-strike-ar/releases/tag/v8.1.3" class="btn btn-ghost btn-sm" style="text-decoration:none;">⬇ Get Android APK (v8.1.3)</a>
                      </div>
                    </div>`
                  : ''
              }

              <div class="card">
                <div class="card-title">🛡️ Privacy &amp; On-Demand Permissions</div>
                <div style="font-size:12px;color:#94a3b8;line-height:1.5;">
                  Camera is requested ONLY when you open Room-Scale AR mode. Microphone is requested ONLY if you enable WebRTC Team Voice Chat. Nothing is ever recorded or uploaded.
                </div>
              </div>
            </div>

            <div class="card card-neon">
              <button id="btn-google" class="btn btn-google btn-block" style="margin-bottom:10px;">
                Continue with Google / Gmail
              </button>
              <button id="btn-guest" class="btn btn-emerald btn-block" style="margin-bottom:12px;">
                🕶️ Play Offline Guest Mode (Zero Internet Needed)
              </button>
              <div style="font-size:11px;color:#94a3b8;text-align:center;margin-bottom:12px;">
                Offline Guest progress (Strike Coins, XP, Weapons &amp; Missions) safely merges once when you link Google or Email later.
              </div>

              <div class="tabs">
                <button class="tab ${tab === 'login' ? 'active' : ''}" data-at="login">Email Login</button>
                <button class="tab ${tab === 'signup' ? 'active' : ''}" data-at="signup">Create Account</button>
                <button class="tab ${tab === 'forgot' ? 'active' : ''}" data-at="forgot">Forgot Password</button>
              </div>

              ${
                tab === 'login'
                  ? `<form id="form-login">
                      <div class="field"><label>Email / Gmail</label><input class="input" type="email" id="l-email" required placeholder="commander@gmail.com" /></div>
                      <div class="field"><label>Password</label><input class="input" type="password" id="l-pass" required placeholder="••••••••" /></div>
                      <div class="row-between" style="margin-bottom:10px;">
                        <label class="row" style="font-size:12px;color:#cbd5e1;cursor:pointer;">
                          <input type="checkbox" id="l-remember" ${rememberChecked ? 'checked' : ''} /> Remember Me / Save Login
                        </label>
                        <button type="button" id="btn-go-forgot" class="btn btn-sm btn-ghost" style="min-height:28px;font-size:11px;">Forgot Password?</button>
                      </div>
                      <button type="submit" class="btn btn-primary btn-block">ENTER THE BATTLEFIELD</button>
                    </form>`
                  : tab === 'signup'
                  ? `<form id="form-signup">
                      <div class="field"><label>Full Name</label><input class="input" id="s-fullname" required minlength="2" maxlength="48" placeholder="Sardar Mobeen" /></div>
                      <div class="field"><label>Username / Callsign (3-20 chars)</label><input class="input" id="s-user" required minlength="3" maxlength="20" placeholder="SardarMobeen" /></div>
                      <div class="field"><label>Gmail / Email Address</label><input class="input" type="email" id="s-email" value="${esc(signupVerifyEmail)}" required placeholder="commander@gmail.com" /></div>
                      <div class="field"><label>Password (6+ chars)</label><input class="input" type="password" id="s-pass" required minlength="6" placeholder="••••••••" /></div>
                      <div class="field"><label>Confirm Password</label><input class="input" type="password" id="s-pass2" required minlength="6" placeholder="Re-enter password" /></div>
                      <label class="row" style="font-size:11px;color:#cbd5e1;margin-bottom:10px;cursor:pointer;">
                        <input type="checkbox" id="s-terms" required /> I accept the Mobeen Strike AR Safe-Play &amp; Fair-Play Terms
                      </label>
                      <button type="submit" class="btn btn-primary btn-block">Create Permanent Account</button>
                    </form>
                    ${
                      signupVerifyMsg
                        ? `<div class="card" style="margin-top:10px;border-color:#00f0ff;background:rgba(0,240,255,0.08);">
                            <div style="font-size:12px;color:#e2e8f0;margin-bottom:8px;">${esc(signupVerifyMsg)}</div>
                            <button type="button" id="btn-resend-verify" class="btn btn-sm btn-ghost btn-block">📧 Resend Verification Email (60s cooldown)</button>
                          </div>`
                        : ''
                    }`
                  : `<form id="form-forgot">
                      <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">
                        Enter your registered email to receive an official Mobeen Strike AR password-reset link.
                      </div>
                      <div class="field"><label>Registered Email</label><input class="input" type="email" id="f-email" required placeholder="commander@gmail.com" /></div>
                      ${resetCooldownMsg ? `<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${esc(resetCooldownMsg)}</div>` : ''}
                      <button type="submit" class="btn btn-gold btn-block">Send Password Reset Email</button>
                    </form>`
              }
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-dismiss-oauth-err')?.addEventListener('click', () => {
      backend.clearOAuthError();
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-at]').forEach((b) => {
      b.addEventListener('click', () => { tab = b.getAttribute('data-at') as typeof tab; draw(); });
    });
    root.querySelector('#btn-go-forgot')?.addEventListener('click', () => { tab = 'forgot'; draw(); });

    root.querySelector('#btn-google')?.addEventListener('click', async () => {
      const res = await backend.signInWithGoogle();
      showToast(res.ok ? res.message || 'Launching Google Sign-In...' : res.error || 'Google sign-in error');
    });

    root.querySelector('#btn-guest')?.addEventListener('click', async () => {
      const res = await backend.signInGuest();
      showToast(res.message || 'Entered Offline Guest Mode!');
      actions.navigate('lobby');
    });

    root.querySelector('#form-login')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const remember = (root.querySelector('#l-remember') as HTMLInputElement)?.checked ?? true;
      const res = await backend.signInEmail(
        (root.querySelector('#l-email') as HTMLInputElement).value,
        (root.querySelector('#l-pass') as HTMLInputElement).value,
        remember
      );
      if (res.ok) { showToast('Signed in successfully!'); actions.navigate('lobby'); }
      else showToast(res.error || 'Invalid email or password');
    });

    root.querySelector('#form-signup')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fullName = (root.querySelector('#s-fullname') as HTMLInputElement).value.trim();
      const p1 = (root.querySelector('#s-pass') as HTMLInputElement).value;
      const p2 = (root.querySelector('#s-pass2') as HTMLInputElement).value;
      const accepted = (root.querySelector('#s-terms') as HTMLInputElement)?.checked;
      const emailVal = (root.querySelector('#s-email') as HTMLInputElement).value.trim();
      if (!accepted) {
        showToast('Please accept the Safe-Play & Fair-Play Terms to create an account.');
        return;
      }
      if (p1 !== p2) {
        showToast('Passwords do not match. Please confirm your password.');
        return;
      }
      const res = await backend.signUpEmail(
        emailVal,
        p1,
        (root.querySelector('#s-user') as HTMLInputElement).value,
        fullName
      );
      showToast(res.ok ? res.message || 'Account created!' : res.error || 'Sign up failed');
      if (res.ok && backend.getProfile()) {
        actions.navigate('lobby');
      } else if (res.ok) {
        signupVerifyEmail = emailVal;
        signupVerifyMsg = res.message || 'Verification email sent! Check your inbox and tap Confirm to activate your Mobeen Strike AR account.';
        draw();
      }
    });

    root.querySelector('#btn-resend-verify')?.addEventListener('click', async () => {
      const targetEmail = signupVerifyEmail || (root.querySelector('#s-email') as HTMLInputElement)?.value || '';
      const res = await backend.resendVerificationEmail(targetEmail);
      signupVerifyMsg = res.ok ? (res.message || 'Verification email re-sent!') : (res.error || 'Could not resend.');
      showToast(signupVerifyMsg);
      draw();
    });

    root.querySelector('#form-forgot')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.resetPassword((root.querySelector('#f-email') as HTMLInputElement).value);
      if (res.ok) {
        resetCooldownMsg = 'Reset link sent! You can resend again after 60 seconds if needed.';
        showToast(res.message || 'Reset email sent!');
      } else {
        resetCooldownMsg = res.error || 'Could not send reset email.';
        showToast(res.error || 'Reset failed');
      }
      draw();
    });
  };
  draw();
}

// ============================================================================
// 1A. DEDICATED BRANDED EMAIL CONFIRMATION SCREEN (/auth/confirm)
// ============================================================================
export function renderEmailConfirmScreen(root: HTMLElement, actions: AppActions): void {
  let resendInfo = '';
  const draw = () => {
    const status = backend.emailConfirmationStatus;
    const errMsg = status.ok ? '' : status.message;
    const isOk = status.ok;

    root.innerHTML = `
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:${isOk ? '#10b981' : '#ff2e63'};">
            <div class="aaa-subtitle" style="font-size:10px;">MOBEEN STRIKE AR &bull; ACCOUNT VERIFICATION</div>
            <div style="font-size:40px;margin:8px 0 4px;">${isOk ? '✅' : '⚠️'}</div>
            <h2 class="aaa-title" style="margin:4px 0;font-size:22px;">${isOk ? 'EMAIL VERIFIED' : 'VERIFICATION EXPIRED'}</h2>
            <div class="aaa-studio-sub" style="font-size:9px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div>
          </div>

          ${
            isOk
              ? `<div class="card card-neon" style="text-align:center;">
                  <div style="font-size:13px;color:#e2e8f0;line-height:1.55;margin-bottom:14px;">
                    Your <b>Mobeen Strike AR</b> email account has been verified successfully! Return to the Android app — your session will refresh automatically — or continue right here in the Web Portal.
                  </div>
                  <a href="com.sardarmobeen.mobeenstrikear://auth/callback" class="btn btn-emerald btn-block" style="text-decoration:none;margin-bottom:10px;">
                    🚀 Open Mobeen Strike AR
                  </a>
                  <button id="btn-confirm-continue" class="btn btn-primary btn-block">
                    Continue to Game Lobby / Sign In
                  </button>
                </div>`
              : `<div class="card" style="border-color:#ff2e63;">
                  <div class="card-title" style="color:#ff2e63;">Confirmation Link Expired or Invalid</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:12px;">${esc(errMsg || 'This confirmation link has already been used or expired. Request a fresh verification email below.')}</div>
                  <form id="form-resend-conf">
                    <div class="field"><label>Your Email</label><input class="input" type="email" id="rc-email" required placeholder="commander@gmail.com" /></div>
                    ${resendInfo ? `<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${esc(resendInfo)}</div>` : ''}
                    <button type="submit" class="btn btn-gold btn-block" style="margin-bottom:8px;">Resend Confirmation Email</button>
                  </form>
                  <button id="btn-confirm-continue" class="btn btn-ghost btn-block btn-sm">Back to Sign In</button>
                </div>`
          }
          ${renderBrandFooter()}
        </div>
      </div>
    `;

    root.querySelector('#btn-confirm-continue')?.addEventListener('click', () => {
      backend.clearEmailConfirmation();
      actions.navigate(backend.getProfile() ? 'lobby' : 'auth');
    });
    root.querySelector('#form-resend-conf')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.resendVerificationEmail((root.querySelector('#rc-email') as HTMLInputElement).value);
      resendInfo = res.ok ? (res.message || 'Fresh confirmation email sent!') : (res.error || 'Could not resend.');
      showToast(resendInfo);
      draw();
    });
  };
  draw();
}

// ============================================================================
// 1B. DEDICATED PASSWORD RESET RECOVERY SCREEN (/auth/reset-password)
// ============================================================================
export function renderResetPasswordScreen(root: HTMLElement, actions: AppActions): void {
  let doneMessage = '';
  let resendStatus = '';

  const draw = () => {
    const recErr = backend.recoveryError;
    root.innerHTML = `
      <div class="screen">
        <div class="scroll-body" style="padding-bottom:24px;">
          <div class="hero-card" style="text-align:center;border-color:rgba(250,204,21,0.4);">
            <div class="aaa-subtitle" style="font-size:10px;">ACCOUNT SECURITY &bull; RECOVERY</div>
            <h2 class="aaa-title" style="margin:4px 0;font-size:22px;">RESET PASSWORD</h2>
            <div class="aaa-studio-sub" style="font-size:9px;">MOBEEN STRIKE AR &bull; DEDICATED AUTH</div>
          </div>

          ${
            doneMessage
              ? `<div class="card card-neon" style="text-align:center;">
                  <div style="font-size:32px;margin-bottom:6px;">✅</div>
                  <div style="font-weight:900;color:#10b981;font-size:16px;margin-bottom:6px;">Password Updated!</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:14px;">${esc(doneMessage)}</div>
                  <a href="com.sardarmobeen.mobeenstrikear://auth/callback" class="btn btn-emerald btn-block" style="text-decoration:none;margin-bottom:8px;">🚀 Open Mobeen Strike AR</a>
                  <button id="btn-back-login" class="btn btn-primary btn-block">Return to Login</button>
                </div>`
              : recErr
              ? `<div class="card" style="border-color:#ff2e63;">
                  <div class="card-title" style="color:#ff2e63;">⚠️ Expired or Invalid Reset Link</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:12px;">${esc(recErr)}</div>
                  <form id="form-resend-rec">
                    <div class="field"><label>Request a Fresh Reset Link</label><input class="input" type="email" id="rr-email" required placeholder="commander@gmail.com" /></div>
                    ${resendStatus ? `<div style="font-size:11px;color:#facc15;margin-bottom:8px;">${esc(resendStatus)}</div>` : ''}
                    <button type="submit" class="btn btn-gold btn-block" style="margin-bottom:8px;">Resend Reset Email</button>
                  </form>
                  <button id="btn-back-login" class="btn btn-ghost btn-block btn-sm">Back to Login</button>
                </div>`
              : `<div class="card card-neon">
                  <div class="card-title">🔐 Set Your New Password</div>
                  <div style="font-size:12px;color:#cbd5e1;margin-bottom:10px;">
                    Your recovery session has been verified. Choose a new strong password (at least 6 characters).
                  </div>
                  <form id="form-new-pass">
                    <div class="field"><label>New Password</label><input class="input" type="password" id="np-1" required minlength="6" placeholder="••••••••" /></div>
                    <div class="field"><label>Confirm New Password</label><input class="input" type="password" id="np-2" required minlength="6" placeholder="Re-enter new password" /></div>
                    <button type="submit" class="btn btn-primary btn-block" style="margin-bottom:8px;">Save New Password</button>
                  </form>
                  <button id="btn-back-login" class="btn btn-ghost btn-block btn-sm">Cancel &amp; Return to Login</button>
                </div>`
          }
          ${renderBrandFooter()}
        </div>
      </div>
    `;

    root.querySelector('#btn-back-login')?.addEventListener('click', () => {
      backend.clearPasswordRecovery();
      actions.navigate('auth');
    });

    root.querySelector('#form-resend-rec')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const res = await backend.resetPassword((root.querySelector('#rr-email') as HTMLInputElement).value);
      resendStatus = res.ok ? (res.message || 'New reset email sent!') : (res.error || 'Could not resend.');
      showToast(resendStatus);
      draw();
    });

    root.querySelector('#form-new-pass')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = (root.querySelector('#np-1') as HTMLInputElement).value;
      const p2 = (root.querySelector('#np-2') as HTMLInputElement).value;
      if (p1 !== p2) {
        showToast('Passwords do not match.');
        return;
      }
      const res = await backend.updatePassword(p1);
      if (res.ok) {
        doneMessage = 'Your password has been saved securely. You can now sign in to Mobeen Strike AR with your new password.';
        showToast('Password updated successfully!');
        draw();
      } else {
        showToast(res.error || 'Failed to update password. Request a fresh link.');
      }
    });
  };
  draw();
}

// ============================================================================
// 2. COMPLETE AAA ANIMATED 3D MILITARY HANGAR HOME LOBBY
// ============================================================================
export function renderLobbyScreen(root: HTMLElement, actions: AppActions): () => void {
  const prof = backend.getProfile()!;
  const state = backend.getState();
  const settings = backend.getSettings();
  const loadout = backend.getActiveLoadout();
  const armorSkin = ARMOR_SKINS.find((s) => s.id === prof.armor_skin) || ARMOR_SKINS[0];
  const jacketDef = JACKET_SKINS.find((j) => j.id === (prof.jacket_skin || 'field_olive')) || JACKET_SKINS[0];
  const outfitDef = OUTFIT_SKINS.find((o) => o.id === (prof.outfit_skin || 'ranger_bdu')) || OUTFIT_SKINS[0];

  const nextLevelXp = Math.pow(prof.level, 2) * 180;
  const xpPct = Math.min(100, Math.round((prof.xp / Math.max(1, nextLevelXp)) * 100));
  const unreadNotifs = state.notifications.filter((n) => !n.is_read).length;
  const onlineFriends = state.friends.filter((f) => f.status === 'accepted' && f.online_status === 'online').length;
  const today = new Date().toISOString().slice(0, 10);
  const dailyReady = prof.last_daily_claim_date !== today;
  let showNews = false;
  let showCredits = false;
  soundEngine.playMusicTrack('music_menu_theme');

  const renderOverlayModal = () =>
    showNews
      ? `<div style="position:fixed;inset:0;z-index:40;background:rgba(4,8,16,0.88);display:flex;align-items:center;justify-content:center;padding:16px;pointer-events:auto;">
          <div class="card card-neon" style="max-width:440px;width:100%;max-height:80vh;overflow:auto;">
            <div class="row-between" style="margin-bottom:10px;">
              <b style="color:#facc15;font-size:15px;">📰 GAME NEWS &amp; EVENTS</b>
              <button id="btn-close-overlay" class="btn btn-sm btn-ghost">✕</button>
            </div>
            ${GAME_NEWS.map(
              (n) => `<div style="padding:10px;border-radius:10px;background:rgba(15,23,42,0.75);border-left:3px solid ${n.accent};margin-bottom:8px;">
                <div style="font-size:10px;font-weight:900;color:${n.accent};letter-spacing:1px;">${esc(n.tag)}</div>
                <div style="font-weight:800;font-size:13px;margin:2px 0;">${esc(n.title)}</div>
                <div style="font-size:11px;color:#cbd5e1;line-height:1.45;">${esc(n.body)}</div>
              </div>`
            ).join('')}
          </div>
        </div>`
      : showCredits
      ? `<div style="position:fixed;inset:0;z-index:40;background:rgba(4,8,16,0.92);display:flex;align-items:center;justify-content:center;padding:16px;pointer-events:auto;">
          <div class="card card-neon" style="max-width:440px;width:100%;max-height:82vh;overflow:auto;text-align:center;">
            <div class="row-between" style="margin-bottom:8px;">
              <b style="color:#facc15;font-size:14px;">🎬 OFFICIAL GAME CREDITS &amp; ASSET LIBRARY</b>
              <button id="btn-close-overlay" class="btn btn-sm btn-ghost">✕</button>
            </div>
            <div style="padding:12px;border-radius:12px;border:1px solid rgba(212,166,74,0.42);background:rgba(8,12,20,0.92);margin-bottom:10px;">
              <div class="aaa-title" style="font-size:20px;margin:0;">MOBEEN STRIKE AR</div>
              <div style="font-size:11px;color:#38bdf8;margin:4px 0;">Version 8.0.1 &bull; Final Definitive Master Build</div>
              <div class="aaa-credit-gold" style="font-size:12px;margin-top:8px;">CREATED BY SARDAR MOBEEN</div>
              <div class="aaa-studio-sub" style="font-size:10px;margin-top:3px;">MOBEEN DIGITAL SOLUTIONS</div>
            </div>
            <div style="text-align:left;font-size:11px;color:#cbd5e1;line-height:1.65;margin-bottom:10px;">
              <div><b>24 Realistic Human Operators &amp; 12 Emotes:</b> 16 Male + 8 Female Distinct Military Operators (beards, headgear, HD PBR uniforms, zero robot placeholders) &bull; 12 Live Blended Lobby &amp; Gameplay Emotes with Squad Sync</div>
              <div><b>Combat &amp; Arsenal:</b> Accurate Camera-Ray Ballistics (Wall Occlusion + Anatomical Head/Torso/Limb Hitboxes + Muzzle Convergence) &bull; 27 CAD 3D Weapons &bull; Weapon-Specific &amp; Suppressor Audio &bull; 23 Gunsmith Attachments &bull; 18 PBR Skins</div>
              <div><b>Campaign, Open World &amp; MP:</b> 20 IGI-Style Co-op Military Missions (1–4P + Teammate Revive) &bull; Rebuilt Open World (Heightfield Mountains, Valley River &amp; Bridge, Predator Military UAVs) &bull; TDM 1v1–4v4 (7 Maps, 3s Respawn + Protection) &bull; Shootable MP Bonus Coins</div>
            </div>
            <button id="btn-close-overlay-btm" class="btn btn-gold btn-sm btn-block">Close Credits</button>
          </div>
        </div>`
      : '';

  const lobbyEmotes = EMOTES.slice(0, 6);

  root.innerHTML = `
    <div class="screen" style="position:relative;background:linear-gradient(180deg,rgba(6,10,16,0.28),rgba(6,10,16,0.78)), url('art/v8_lobby_command_bg.jpg') center/cover no-repeat;">
      <!-- Fullscreen Transparent Three.js Skeletal-Rigged Human Operator over Military Command Hangar -->
      <canvas id="lobby-3d-canvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:1;"></canvas>
      <div id="lobby-news-slot"></div>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;height:100%;pointer-events:none;">
        <!-- Top Military Command HUD Bar -->
        <div class="top-bar" style="pointer-events:auto;background:rgba(8,12,20,0.86);backdrop-filter:blur(8px);border-bottom:1px solid rgba(212,166,74,0.28);">
          <div class="row" data-nav="profile" style="cursor:pointer;">
            <div style="width:40px;height:40px;border-radius:10px;border:1.5px solid #d4a64a;background:rgba(212,166,74,0.14);display:flex;align-items:center;justify-content:center;font-size:20px;">
              ${getAvatarEmoji(prof.avatar_id)}
            </div>
            <div>
              <div style="font-weight:900;font-size:13px;letter-spacing:0.4px;">
                ${prof.squad_tag ? `<span style="color:#facc15;">[${esc(prof.squad_tag)}]</span> ` : ''}${esc(prof.display_name)}
              </div>
              <div style="font-size:10px;color:#38bdf8;">${esc(prof.rank_tier)} • LV ${prof.level} • ${esc(prof.player_code)}</div>
            </div>
          </div>

          <div class="row" style="gap:5px;">
            <div class="row" data-nav="store" style="cursor:pointer;gap:4px;">${renderCurrencyBadges(true)}</div>
            <button class="btn btn-sm btn-ghost" data-nav="notifications" style="position:relative;min-height:34px;padding:4px 8px;">
              🔔${unreadNotifs > 0 ? `<span style="position:absolute;top:-4px;right:-4px;background:#ff2e63;color:#fff;font-size:9px;border-radius:99px;padding:1px 5px;">${unreadNotifs}</span>` : ''}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="settings" style="min-height:34px;padding:4px 8px;">⚙️</button>
          </div>
        </div>

        <!-- XP & Creator Branding Strip -->
        <div style="padding:5px 12px;pointer-events:auto;background:linear-gradient(180deg,rgba(8,12,20,0.82),transparent);">
          <div class="bar-track" style="height:5px;margin-bottom:3px;"><div class="bar-fill bar-fill-gold" style="width:${xpPct}%"></div></div>
          <div class="row-between" style="font-size:10px;color:#cbd5e1;">
            <span>XP ${prof.xp}/${nextLevelXp} &bull; Pass T${prof.battle_pass_tier}/15</span>
            <span class="aaa-credit-gold" style="font-size:9px;letter-spacing:1.2px;">MOBEEN STRIKE AR v8.1.3 &bull; CREATED BY SARDAR MOBEEN &bull; MOBEEN DIGITAL SOLUTIONS</span>
          </div>
        </div>

        <!-- Center Interactive 3D Character Viewport (drag 360° + zoom + live emotes!) -->
        <div style="flex:1;display:flex;justify-content:space-between;align-items:flex-start;padding:8px 12px;">
          <!-- Left Military Command Rail (Uniform Height & Spacing — Every Button Opens a Real Section) -->
          <div style="display:flex;flex-direction:column;gap:4px;pointer-events:auto;width:142px;">
            <button class="btn btn-sm btn-gold" data-nav="play" style="justify-content:flex-start;min-height:30px;">
              🎯 Play &amp; Missions
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="army" style="justify-content:flex-start;min-height:30px;">
              🔫 Armory &amp; Loadout
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="store" style="justify-content:flex-start;min-height:30px;">
              🛒 Shop &amp; Inventory
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="battlepass" style="justify-content:flex-start;min-height:30px;">
              🎉 Events &amp; Pass T${prof.battle_pass_tier}
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="profile" style="justify-content:flex-start;min-height:30px;">
              🏅 Achievements
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="friends" style="justify-content:flex-start;min-height:30px;">
              👥 Friends (${onlineFriends})
            </button>
            <button class="btn btn-sm btn-ghost" data-nav="standing" style="justify-content:flex-start;min-height:30px;">
              🏆 Leaderboard
            </button>
            <button id="btn-open-news" class="btn btn-sm btn-ghost" style="justify-content:flex-start;min-height:30px;">
              📰 Ops Briefing
            </button>
          </div>

          <!-- Right Status, 360° Zoom, Quick Military/Civilian/Gorilla Operators & Live Emotes -->
          <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-end;pointer-events:auto;">
            <div class="row" style="gap:4px;">
              <span class="pill ${prof.is_guest ? 'pill-gold' : 'pill-emerald'}">${prof.is_guest ? '👤 Guest' : '☁️ Cloud'}</span>
              <button id="btn-open-credits" class="btn btn-sm btn-ghost" style="min-height:24px;padding:2px 7px;font-size:10px;">🎬 Credits</button>
            </div>
            <div class="row" style="gap:4px;">
              <button id="btn-lobby-zoom-in" class="aaa-zoom-btn" title="Zoom In">+</button>
              <button id="btn-lobby-zoom-out" class="aaa-zoom-btn" title="Zoom Out">−</button>
              <span class="pill" style="font-size:10px;">↔ 360° Operator</span>
            </div>
            <div class="row wrap" style="gap:4px;justify-content:flex-end;max-width:240px;">
              <button class="btn btn-sm ${prof.character_id === 'vanguard_ops' ? 'btn-primary' : 'btn-ghost'}" data-quick-char="vanguard_ops" style="min-height:25px;padding:2px 6px;font-size:10px;">Sgt. Alex</button>
              <button class="btn btn-sm ${prof.character_id === 'valkyrie_prime' ? 'btn-emerald' : 'btn-ghost'}" data-quick-char="valkyrie_prime" style="min-height:25px;padding:2px 6px;font-size:10px;">Capt. Sarah</button>
              <button class="btn btn-sm ${prof.character_id === 'civ_tariq' ? 'btn-primary' : 'btn-ghost'}" data-quick-char="civ_tariq" style="min-height:25px;padding:2px 6px;font-size:10px;">👔 Tariq (Civ)</button>
              <button class="btn btn-sm ${prof.character_id === 'civ_zoya' ? 'btn-emerald' : 'btn-ghost'}" data-quick-char="civ_zoya" style="min-height:25px;padding:2px 6px;font-size:10px;">👗 Zoya (Civ)</button>
              <button class="btn btn-sm ${prof.character_id === 'gorilla_alpha' ? 'btn-gold' : 'btn-ghost'}" data-quick-char="gorilla_alpha" style="min-height:25px;padding:2px 6px;font-size:10px;">🦍 Titan Kong</button>
            </div>
            <div style="background:rgba(8,12,20,0.78);border:1px solid rgba(212,166,74,0.34);border-radius:10px;padding:5px 7px;max-width:240px;">
              <div style="font-size:9px;color:#facc15;font-weight:800;margin-bottom:4px;text-align:right;letter-spacing:0.8px;">OPERATOR EMOTES (12)</div>
              <div class="row wrap" style="gap:4px;justify-content:flex-end;">
                ${lobbyEmotes
                  .map((em) => {
                    const shortMap: Record<string, string> = {
                      salute: 'Salute',
                      wave: 'Wave',
                      celebrate: 'Celebrate',
                      laugh: 'Laugh',
                      tactical_point: 'Point',
                      sit_rest: 'Rest',
                      victory_dance: 'Victory',
                      squad_rally: 'Rally',
                      weapon_check: 'Inspect',
                      thumbs_up: 'All Clear',
                      battle_cry: 'Charge',
                      group_salute: 'Squad',
                    };
                    const shortLbl = shortMap[em.id] || em.name;
                    return `<button class="btn btn-sm btn-ghost" data-lobby-emote="${em.id}" style="min-height:25px;padding:2px 6px;font-size:10px;" title="${esc(em.name)}">${em.icon} ${esc(shortLbl)}</button>`;
                  })
                  .join('')}
              </div>
            </div>
            ${dailyReady ? `<button id="btn-lobby-daily" class="btn btn-primary btn-sm">🎁 Daily Bonus</button>` : ''}
          </div>
        </div>

        <!-- Bottom Military Command Action Dock above Nav -->
        <div style="padding:0 12px 66px;pointer-events:auto;">
          <div class="row" style="gap:8px;margin-bottom:6px;">
            <button id="btn-instant-openworld" class="btn btn-gold" style="flex:1.05;min-height:42px;font-size:12px;">🌍 SOLO OPEN WORLD</button>
            <button id="btn-instant-tdm" class="btn btn-emerald" style="flex:1.05;min-height:42px;font-size:12px;">⚔️ MULTIPLAYER TDM</button>
            <button class="btn btn-primary" data-nav="play" style="flex:1.25;min-height:42px;font-size:13px;">🎖️ CAMPAIGN &amp; PLAY</button>
          </div>
          <div class="grid-4" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
            <button class="btn btn-sm btn-ghost" data-nav="army">🪖 54 Operators</button>
            <button class="btn btn-sm btn-ghost" data-nav="factory">🔧 Gunsmith</button>
            <button id="btn-instant-solo" class="btn btn-sm btn-ghost">📷 Home AR</button>
            <button class="btn btn-sm btn-ghost" data-nav="settings">⚙️ Settings</button>
          </div>
        </div>
      </div>

      ${renderBottomNav('lobby')}
    </div>
  `;

  bindCommonNav(root, actions.navigate);

  const newsSlot = root.querySelector('#lobby-news-slot') as HTMLElement;
  const syncOverlay = () => {
    newsSlot.innerHTML = renderOverlayModal();
    const close = () => {
      showNews = false;
      showCredits = false;
      syncOverlay();
    };
    newsSlot.querySelector('#btn-close-overlay')?.addEventListener('click', close);
    newsSlot.querySelector('#btn-close-overlay-btm')?.addEventListener('click', close);
  };
  root.querySelector('#btn-open-news')?.addEventListener('click', () => {
    showNews = true;
    showCredits = false;
    syncOverlay();
  });
  root.querySelector('#btn-open-credits')?.addEventListener('click', () => {
    showCredits = true;
    showNews = false;
    syncOverlay();
  });

  const canvas = root.querySelector('#lobby-3d-canvas') as HTMLCanvasElement;
  let scene: ThreeLobbyScene | null = null;
  const activeWeapon = loadout.secondary || loadout.primary;
  const activeSkinId = backend.getWeaponCustomization(activeWeapon).skinId || 'matte_black';
  try {
    scene = new ThreeLobbyScene(canvas, {
      characterId: prof.character_id,
      armorColor: armorSkin.color,
      weaponId: activeWeapon,
      skinId: activeSkinId,
      graphics: settings.graphics,
      outfit: {
        gender: prof.operator_gender || 'male',
        skinTone: prof.skin_tone || 'tan',
        hairstyle: prof.hairstyle || 'tactical_fade',
        jacketColor: jacketDef.color,
        pantColor: outfitDef.pantColor,
        bootColor: outfitDef.bootColor,
      },
    });
  } catch {
    // WebGL fallback handled gracefully
  }

  root.querySelector('#btn-lobby-zoom-in')?.addEventListener('click', () => scene?.setZoomDelta(-0.45));
  root.querySelector('#btn-lobby-zoom-out')?.addEventListener('click', () => scene?.setZoomDelta(0.45));
  const quickCharBtns = Array.from(root.querySelectorAll<HTMLElement>('[data-quick-char]'));
  quickCharBtns.forEach((b) =>
    b.addEventListener('click', async () => {
      const cid = b.getAttribute('data-quick-char') as typeof prof.character_id;
      const charObj = CHARACTERS.find((c) => c.id === cid);
      const gender = charObj?.gender || 'male';
      scene?.setCharacter(cid, activeWeapon, activeSkinId, gender);
      quickCharBtns.forEach((btn) => {
        btn.classList.remove('btn-primary', 'btn-emerald', 'btn-gold', 'btn-ghost');
        const id = btn.getAttribute('data-quick-char');
        if (id === cid) {
          btn.classList.add(id === 'valkyrie_prime' ? 'btn-emerald' : id === 'gorilla_alpha' ? 'btn-gold' : 'btn-primary');
        } else {
          btn.classList.add('btn-ghost');
        }
      });
      await backend.updateProfile({ operator_gender: gender, character_id: cid });
      showToast(`Operator deployed: ${charObj?.name || b.textContent}`);
    })
  );
  root.querySelectorAll<HTMLElement>('[data-lobby-emote]').forEach((b) =>
    b.addEventListener('click', () => {
      const emId = b.getAttribute('data-lobby-emote') as EmoteId;
      const em = EMOTES.find((x) => x.id === emId);
      scene?.playEmote(emId);
      soundEngine.playUiClick();
      if (em) showToast(`${em.icon} ${em.name}`);
    })
  );

  soundEngine.playLobbySoundtrack();

  root.querySelector('#btn-instant-openworld')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'open_world', mapId: 'ow_mountain_valley', title: 'KAGHAN & NARAN — PAKISTAN OPEN WORLD', forceNonAr: true });
  });

  root.querySelector('#btn-instant-tdm')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'tdm', mapId: 'tdm_compound', title: 'TDM • MILITARY TRAINING COMPOUND', forceNonAr: true });
  });

  root.querySelector('#btn-instant-solo')?.addEventListener('click', () => {
    actions.launchMatch({ mode: 'solo', title: 'REAL HOME AR — SURFACE BATTLE', forceNonAr: false });
  });

  root.querySelector('#btn-lobby-daily')?.addEventListener('click', async () => {
    const res = await backend.claimDailyLoginReward();
    showToast(res.ok ? `Claimed +${res.coins} Strike Coins!` : res.error || 'Already claimed');
    actions.refresh();
  });

  return () => scene?.dispose();
}

// ============================================================================
// 3. PLAY — COMPLETE GAME MODE SELECTION (SOLO, SPECIAL OPS, FFA, TEAMS 2-6 TEAMS, 12P ROOMS)
// ============================================================================
export function renderPlayModeScreen(root: HTMLElement, actions: AppActions, prefillJoinCode = ''): () => void {
  let tab: 'solo' | 'ffa' | 'teams' | 'missions' = prefillJoinCode || multiplayerSync.getPendingApproval() ? 'ffa' : 'solo';
  let selectedMap: MapId = 'tactical_residence';
  let selectedBotDiff: BotDifficulty = 'normal';
  let lanRooms: Array<{ serviceName: string; ip: string; port: number }> = [];
  let countdown: number | null = null;
  let countdownTimer: number | null = null;
  let joinCodeDraft = prefillJoinCode.toUpperCase();
  let disposed = false;

  const stopCountdown = () => {
    if (countdownTimer !== null) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
    }
    countdown = null;
  };

  const launchSyncedMatch = (matchId?: string, matchStartedAt?: number) => {
    const room = multiplayerSync.getRoom();
    const prof = backend.getProfile();
    if (!room || !prof || disposed) return;
    stopCountdown();
    countdown = 3;
    draw();
    countdownTimer = window.setInterval(() => {
      if (disposed || countdown === null) {
        stopCountdown();
        return;
      }
      countdown -= 1;
      if (countdown <= 0) {
        stopCountdown();
        const latestRoom = multiplayerSync.getRoom() || room;
        const me = latestRoom.participants.find((p) => p.user_id === prof.id);
        cleanup();
        actions.launchMatch({
          mode: latestRoom.game_mode,
          title: `${latestRoom.room_name} (${latestRoom.room_code})`,
          mapId: latestRoom.map_id || latestRoom.custom_rules?.mapId || selectedMap,
          botDifficulty: latestRoom.bot_difficulty || latestRoom.custom_rules?.botDifficulty || selectedBotDiff,
          isRanked: latestRoom.game_mode === 'ranked',
          room: latestRoom,
          matchId: matchId || latestRoom.match_id,
          matchStartedAt: matchStartedAt || latestRoom.match_started_at || Date.now(),
          spectator: me?.team === 'spectator',
          customRules: latestRoom.custom_rules,
        });
      } else {
        draw();
      }
    }, 700);
  };

  const unsubLan = nativeBridge.onLanRooms((rooms) => {
    lanRooms = rooms;
    if (!disposed) draw();
  });

  const unsubSync = multiplayerSync.subscribe(() => {
    if (!disposed) draw();
  });

  const unsubCombat = multiplayerSync.onCombatEvent((ev) => {
    if (disposed) return;
    if (ev.type === 'start') {
      showToast('Host started the match! Deploying squad...');
      launchSyncedMatch(String(ev.payload.matchId || ''), Number(ev.payload.matchStartedAt || Date.now()));
    }
  });

  // Periodic background sync for Host join requests & Friend pending-approval auto-entry
  const pollTimer = window.setInterval(async () => {
    if (disposed) return;
    const room = multiplayerSync.getRoom();
    const prof = backend.getProfile();
    if (room && prof && room.transport === 'supabase_realtime' && room.host_id === prof.id) {
      await multiplayerSync.syncRoomStateFromServer();
    } else if (!room && multiplayerSync.getPendingApproval()) {
      const check = await multiplayerSync.checkPendingApprovalAndJoin();
      if (check.ok && !check.pendingApproval) {
        showToast('Host approved your request! Entering room...');
        draw();
      } else if (check.rejected) {
        showToast(check.error || 'Join request declined by host.');
        draw();
      }
    }
  }, 3500);

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    stopCountdown();
    window.clearInterval(pollTimer);
    unsubLan();
    unsubSync();
    unsubCombat();
  };

  const maxPlayersForMode = (mode: GameModeId, customLimit?: number): number => {
    if (customLimit && customLimit >= 2 && customLimit <= 24) return customLimit;
    switch (mode) {
      case '1v1': return 2;
      case '2v2': return 4;
      case '2v3': return 5;
      case '3v3': case '2v2v2': return 6;
      case '4v4': case '3v3v2': case 'squad_missions': case 'coop_boss_raid': return 8;
      case '5v5': return 10;
      case '6v6': return 12;
      case '8v8': return 16;
      case '10v10': return 20;
      case '12v12': return 24;
      default: return 8;
    }
  };

  const draw = () => {
    if (disposed) return;
    const room = multiplayerSync.getRoom();
    const pendingApp = multiplayerSync.getPendingApproval();
    const prof = backend.getProfile()!;
    const state = backend.getState();

    // If inside an active multiplayer room lobby, show the live synced squad/FFA room
    if (room) {
      const me = room.participants.find((p) => p.user_id === prof.id);
      const isHost = room.host_id === prof.id || room.transport === 'local_bots';
      const isFfa = room.game_mode === 'ffa';
      const activeTeams: TeamId[] = isFfa
        ? ['ffa']
        : (['alpha', 'omega', 'delta', 'bravo', 'echo', 'foxtrot'] as TeamId[]).slice(
            0,
            Math.max(2, Math.min(6, room.team_count || (room.game_mode === '2v2v2' || room.game_mode === '3v3v2' ? 3 : 2)))
          );
      const chat = multiplayerSync.getChat();
      const friends = state.friends.filter((f) => f.status === 'accepted');
      const pending = room.pending_requests || [];
      const humanCount = room.participants.filter((p) => !p.is_bot).length;
      const botCount = room.participants.filter((p) => p.is_bot).length;

      root.innerHTML = `
        <div class="screen">
          ${renderTopBar(`FREE Room • ${room.room_code}`)}
          <div class="scroll-body">
            <div class="card card-neon">
              <div class="row-between">
                <div>
                  <div style="font-weight:900;font-size:16px;color:#00f0ff;">${esc(room.room_name)}</div>
                  <div style="font-size:11px;color:#cbd5e1;">
                    <span style="color:#10b981;font-weight:800;">FREE ROOM</span> &bull;
                    <b>${isFfa ? 'FREE-FOR-ALL (INDIVIDUAL)' : `${esc(room.game_mode.toUpperCase())} (${activeTeams.length} Teams)`}</b> &bull;
                    Map: <b>${esc((room.map_id || 'tactical_residence').replace(/_/g, ' ').toUpperCase())}</b> &bull;
                    ${esc(room.transport.replace(/_/g, ' '))}${room.require_host_approval ? ' &bull; Host Approval ON' : ''}
                  </div>
                </div>
                <div style="text-align:right;">
                  <div class="pill pill-gold">CODE: ${esc(room.room_code)}</div>
                  <div style="font-size:10px;color:#34d399;margin-top:4px;">Ping ${multiplayerSync.getPingMs()}ms &bull; ${esc(multiplayerSync.getConnectionState())}</div>
                </div>
              </div>
              ${room.lan_ip ? `<div style="margin-top:8px;font-size:12px;color:#facc15;">📶 Wi-Fi/Hotspot IP: <b>${esc(room.lan_ip)}:${room.lan_port}</b></div>` : ''}
              ${room.expires_at ? `<div style="margin-top:4px;font-size:10px;color:#94a3b8;">Active until ${new Date(room.expires_at).toLocaleTimeString()} &bull; Reconnect, Host Transfer &amp; Rematch supported</div>` : ''}
              <div class="row wrap" style="margin-top:10px;">
                <button id="btn-share-wa" class="btn btn-sm btn-emerald">📲 Share via WhatsApp</button>
                <button id="btn-share-link" class="btn btn-sm btn-primary">🔗 Copy / Share Invite</button>
                ${isHost && !isFfa ? `<button id="btn-auto-balance" class="btn btn-sm btn-gold">⚖️ Auto-Balance Teams</button>` : ''}
              </div>
              <div class="row wrap" style="margin-top:8px;">
                <button id="btn-ready" class="btn btn-sm ${me?.is_ready ? 'btn-emerald' : 'btn-gold'}">${me?.is_ready ? '✓ READY' : 'Mark Ready'}</button>
                ${
                  isFfa
                    ? `<button class="btn btn-sm ${me?.team === 'ffa' ? 'btn-primary' : 'btn-ghost'}" data-team="ffa">⚔️ Compete (FFA)</button>`
                    : activeTeams
                        .map((tm) => {
                          const cls =
                            me?.team === tm
                              ? tm === 'alpha'
                                ? 'btn-emerald'
                                : tm === 'omega'
                                ? 'btn-danger'
                                : tm === 'delta' || tm === 'echo'
                                ? 'btn-gold'
                                : 'btn-primary'
                              : 'btn-ghost';
                          return `<button class="btn btn-sm ${cls}" data-team="${tm}">Team ${tm.charAt(0).toUpperCase() + tm.slice(1)}</button>`;
                        })
                        .join('')
                }
                <button class="btn btn-sm ${me?.team === 'spectator' ? 'btn-gold' : 'btn-ghost'}" data-team="spectator">👁️ Spectate</button>
                <button id="btn-leave-room" class="btn btn-sm btn-danger">Leave</button>
              </div>
              ${
                isHost && room.transport !== 'local_bots'
                  ? `<label class="row" style="font-size:11px;margin-top:8px;color:#cbd5e1;">
                      <input type="checkbox" id="chk-room-bots" ${room.bots_enabled ? 'checked' : ''} />
                      Optional: Fill empty slots with clearly labelled [BOT] AI opponents (${botCount} bots active — OFF by default)
                    </label>`
                  : ''
              }
            </div>

            ${
              isHost && room.transport === 'supabase_realtime' && (room.require_host_approval || pending.length > 0)
                ? `<div class="card" style="border-color:#facc15;">
                    <div class="card-title">
                      <span>🛡️ Host Join Requests (${pending.length})</span>
                      <button id="btn-refresh-req" class="btn btn-sm btn-ghost">↻ Refresh</button>
                    </div>
                    ${
                      pending.length > 0
                        ? pending
                            .map(
                              (req) => `
                            <div class="row-between" style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                              <div><b>${esc(req.requester_name)}</b> <span style="font-size:10px;color:#94a3b8;">(${esc(req.requester_code)}) wants to join</span></div>
                              <div class="row">
                                <button class="btn btn-sm btn-emerald" data-req-ok="${req.id}">Accept</button>
                                <button class="btn btn-sm btn-danger" data-req-no="${req.id}">Reject</button>
                              </div>
                            </div>
                          `
                            )
                            .join('')
                        : `<div style="font-size:11px;color:#94a3b8;">Auto-checking every 3.5s. Share your WhatsApp invite and approve friends right here.</div>`
                    }
                  </div>`
                : ''
            }

            <div class="card">
              <div class="card-title">
                <span>Players (${room.participants.length} / ${room.max_players} • ${humanCount} Friends${botCount > 0 ? `, ${botCount} Bots` : ''})</span>
                ${room.rematch_votes.length > 0 ? `<span class="pill pill-gold">Rematch Votes: ${room.rematch_votes.length}</span>` : ''}
              </div>
              ${room.participants
                .map(
                  (p) => `
                  <div class="row-between" style="padding:7px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div class="row" style="gap:7px;">
                      <span style="font-size:18px;">${getAvatarEmoji(p.avatar_id || 'cyber_striker')}</span>
                      <div>
                        <div>
                          <span class="status-dot ${p.is_connected ? 'dot-online' : 'dot-offline'}"></span>
                          <b style="margin-left:4px;">${esc(p.username)}</b>
                          ${p.user_id === room.host_id ? `<span class="pill pill-gold" style="font-size:9px;padding:1px 5px;margin-left:4px;">HOST</span>` : ''}
                          ${p.is_bot ? `<span class="pill" style="font-size:9px;padding:1px 5px;margin-left:4px;">AI BOT</span>` : ''}
                        </div>
                        <div style="font-size:10px;color:#94a3b8;">${esc(p.player_code)} &bull; ${p.is_connected ? 'Online' : 'Reconnecting'}</div>
                      </div>
                    </div>
                    <div class="row">
                      <span class="pill ${p.team === 'alpha' ? 'pill-emerald' : p.team === 'omega' ? 'pill-magenta' : p.team === 'delta' || p.team === 'echo' ? 'pill-gold' : p.team === 'bravo' || p.team === 'foxtrot' ? 'pill-diamond' : p.team === 'ffa' ? 'pill' : 'pill-gold'}">${p.team === 'ffa' ? 'FFA' : esc(p.team.toUpperCase())}</span>
                      <span class="pill ${p.is_ready ? 'pill-emerald' : ''}">${p.is_ready ? 'READY' : 'NOT READY'}</span>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>

            ${
              friends.length > 0
                ? `<div class="card"><div class="card-title">Invite In-Game Friends</div><div class="row wrap">${friends
                    .map((f) => `<button class="btn btn-sm btn-ghost" data-inv="${f.user_id}">➕ ${esc(f.username)}</button>`)
                    .join('')}</div></div>`
                : ''
            }

            <div class="card">
              <div class="card-title">💬 Safe Match Lobby Chat</div>
              <div class="chat-box">${chat.map((m) => `<div><b style="color:#00f0ff;">${esc(m.sender_name)}:</b> ${esc(m.body)}</div>`).join('')}</div>
              <form id="form-lchat" class="row">
                <input class="input" id="lchat-in" placeholder="Type message..." style="flex:1;min-height:36px;" maxlength="180" />
                <button type="submit" class="btn btn-primary btn-sm">Send</button>
              </form>
            </div>

            ${
              countdown !== null
                ? `<div class="hero-card" style="text-align:center;font-size:26px;font-weight:900;color:#facc15;">SYNCED DEPLOY IN ${countdown}...</div>`
                : isHost
                ? `<button id="btn-start-mp" class="btn btn-primary btn-block">⚡ START MATCH FOR ALL FRIENDS</button>`
                : `<div class="card" style="text-align:center;color:#94a3b8;">Mark Ready — Waiting for Host to launch match (auto-syncs immediately)...</div>`
            }
          </div>
          ${renderBottomNav('play')}
        </div>
      `;

      bindCommonNav(root, (s) => { cleanup(); actions.navigate(s); });
      root.querySelector('#btn-share-wa')?.addEventListener('click', () => {
        const msg = multiplayerSync.buildWhatsAppInviteMessage();
        nativeBridge.shareInvite(msg, true);
        showToast('Opening WhatsApp invite composer...');
      });
      root.querySelector('#btn-share-link')?.addEventListener('click', async () => {
        const msg = multiplayerSync.buildWhatsAppInviteMessage();
        if (navigator.clipboard?.writeText) {
          try { await navigator.clipboard.writeText(msg); } catch { /* ignore */ }
        }
        nativeBridge.shareInvite(msg, false);
        showToast(`Invite link copied for FREE Room ${room.room_code}!`);
      });
      root.querySelector('#btn-auto-balance')?.addEventListener('click', () => {
        multiplayerSync.autoBalanceTeams();
        showToast('Teams auto-balanced evenly!');
      });
      root.querySelector('#chk-room-bots')?.addEventListener('change', (e) => {
        multiplayerSync.setBotsEnabled((e.target as HTMLInputElement).checked);
      });
      root.querySelector('#btn-refresh-req')?.addEventListener('click', async () => {
        await multiplayerSync.refreshPendingJoinRequests();
        draw();
      });
      root.querySelectorAll<HTMLElement>('[data-req-ok]').forEach((b) =>
        b.addEventListener('click', async () => {
          const r = await multiplayerSync.respondJoinRequest(Number(b.getAttribute('data-req-ok')), true);
          showToast(r.ok ? 'Friend approved & added to room!' : r.error || 'Error');
          draw();
        })
      );
      root.querySelectorAll<HTMLElement>('[data-req-no]').forEach((b) =>
        b.addEventListener('click', async () => {
          const r = await multiplayerSync.respondJoinRequest(Number(b.getAttribute('data-req-no')), false);
          showToast(r.ok ? 'Join request declined.' : r.error || 'Error');
          draw();
        })
      );
      root.querySelector('#btn-ready')?.addEventListener('click', () => { multiplayerSync.toggleReady(); });
      root.querySelectorAll<HTMLElement>('[data-team]').forEach((b) =>
        b.addEventListener('click', () => {
          multiplayerSync.switchTeam(b.getAttribute('data-team') as TeamId);
        })
      );
      root.querySelectorAll<HTMLElement>('[data-inv]').forEach((b) =>
        b.addEventListener('click', async () => {
          const r = await backend.sendRoomInvite(room.id, b.getAttribute('data-inv') || '');
          showToast(r.ok ? 'Friend invite sent!' : r.error || 'Error');
        })
      );
      root.querySelector('#form-lchat')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const i = root.querySelector('#lchat-in') as HTMLInputElement;
        if (i.value.trim()) {
          multiplayerSync.sendChatMessage(i.value);
          i.value = '';
        }
      });
      root.querySelector('#btn-leave-room')?.addEventListener('click', async () => {
        await multiplayerSync.leaveRoom();
        draw();
      });
      root.querySelector('#btn-start-mp')?.addEventListener('click', async () => {
        const { matchId, matchStartedAt } = await multiplayerSync.startMatchBroadcast();
        launchSyncedMatch(matchId, matchStartedAt);
      });
      return;
    }

    let activeChapter = 1;
    let briefingMission: MissionDefinition | null = null;
    let selectedMissionDiff: MissionDifficultyTier = 'veteran';

    const selectedMapObj = PLAYABLE_MAPS.find((mp) => mp.id === selectedMap) || PLAYABLE_MAPS[0];
    const mapPickerHtml = `
      <div class="card" style="padding:10px 12px;">
        <div class="card-title" style="margin-bottom:6px;">🗺️ 10 Playable 3D Combat Maps &amp; AI Difficulty</div>
        <div style="position:relative;height:94px;border-radius:10px;overflow:hidden;margin-bottom:8px;border:1px solid rgba(56,189,248,0.32);background:linear-gradient(90deg,rgba(4,8,18,0.88) 0%,rgba(4,8,18,0.22) 70%), url('${esc(selectedMapObj.artwork || 'art/tactical_residence_bg.jpg')}') center/cover no-repeat;display:flex;flex-direction:column;justify-content:flex-end;padding:8px 10px;">
          <div style="font-size:10px;color:#38bdf8;font-weight:900;letter-spacing:1.2px;">${esc(selectedMapObj.environment.toUpperCase())}</div>
          <div style="font-size:14px;font-weight:900;color:#fff;">${esc(selectedMapObj.name)}</div>
        </div>
        <div class="grid-2">
          <div class="field" style="margin-bottom:0;">
            <label>Tactical Map (Non-AR / Practice)</label>
            <select class="select" id="sel-play-map">
              ${PLAYABLE_MAPS.map((mp) => `<option value="${mp.id}" ${selectedMap === mp.id ? 'selected' : ''}>${esc(mp.name)} (${esc(mp.environment)})</option>`).join('')}
            </select>
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>Bot / Drone Difficulty</label>
            <select class="select" id="sel-play-diff">
              <option value="easy" ${selectedBotDiff === 'easy' ? 'selected' : ''}>Easy (Recruit)</option>
              <option value="normal" ${selectedBotDiff === 'normal' ? 'selected' : ''}>Normal (Tactical)</option>
              <option value="hard" ${selectedBotDiff === 'hard' ? 'selected' : ''}>Hard (Veteran)</option>
            </select>
          </div>
        </div>
      </div>
    `;

    const drawBriefingOverlay = () => {
      const slot = root.querySelector('#mission-briefing-slot') as HTMLElement | null;
      if (!slot) return;
      if (!briefingMission) {
        slot.innerHTML = '';
        return;
      }
      const m = briefingMission;
      const mult = selectedMissionDiff === 'recruit' ? 0.85 : selectedMissionDiff === 'elite' ? 1.45 : 1.0;
      const stages = m.stages || [{ label: m.objectiveText, targetKills: m.targetKills, checkpointReward: 'Checkpoint' }];
      slot.innerHTML = `
        <div style="position:fixed;inset:0;z-index:45;background:rgba(4,8,18,0.92);display:flex;align-items:center;justify-content:center;padding:14px;">
          <div class="card card-neon" style="max-width:460px;width:100%;max-height:88vh;overflow:auto;">
            <div style="position:relative;height:142px;border-radius:12px;overflow:hidden;margin-bottom:10px;border:1px solid rgba(212,166,74,0.45);background:linear-gradient(180deg,rgba(4,8,18,0.22),rgba(4,8,18,0.92)), url('${esc(m.artwork || 'art/mission_omega_boss.jpg')}') center/cover no-repeat;display:flex;flex-direction:column;justify-content:flex-end;padding:10px;">
              <div style="font-size:10px;font-weight:900;color:#facc15;letter-spacing:1.4px;">${esc(m.chapterTitle || `CHAPTER ${m.chapter || 1}`)} &bull; ${esc(m.location || 'CLASSIFIED')}</div>
              <div style="font-size:18px;font-weight:900;color:#fff;">${esc(m.title)}</div>
            </div>
            <div style="font-size:12px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${esc(m.storyBrief || m.description)}</div>
            <div style="font-size:11px;font-weight:900;color:#38bdf8;margin-bottom:5px;">MULTI-STAGE OBJECTIVES &amp; CHECKPOINTS</div>
            <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:10px;">
              ${stages
                .map(
                  (st, i) => `<div style="font-size:11px;padding:6px 8px;border-radius:8px;background:rgba(15,23,42,0.8);border-left:3px solid ${st.checkpointReward ? '#facc15' : '#38bdf8'};">
                    <b>Stage ${i + 1}:</b> ${esc(st.label)} ${st.checkpointReward ? `<span style="color:#facc15;font-size:10px;">(🚩 ${esc(st.checkpointReward)})</span>` : ''}
                  </div>`
                )
                .join('')}
            </div>
            <div style="font-size:11px;font-weight:900;color:#cbd5e1;margin-bottom:5px;">SELECT MISSION DIFFICULTY</div>
            <div class="grid-3" style="margin-bottom:10px;">
              <button type="button" class="btn btn-sm ${selectedMissionDiff === 'recruit' ? 'btn-emerald' : 'btn-ghost'}" data-mdiff="recruit">Recruit (0.8x)</button>
              <button type="button" class="btn btn-sm ${selectedMissionDiff === 'veteran' ? 'btn-primary' : 'btn-ghost'}" data-mdiff="veteran">Veteran (1.0x)</button>
              <button type="button" class="btn btn-sm ${selectedMissionDiff === 'elite' ? 'btn-danger' : 'btn-ghost'}" data-mdiff="elite">Elite (1.45x)</button>
            </div>
            <div class="row-between" style="font-size:11px;color:#6ee7b7;margin-bottom:12px;">
              <span>Rewards: <b>+${Math.round(m.xpReward * mult)} XP</b> &bull; <b>+${Math.round(m.coinReward * mult)} SC</b>${m.diamondReward ? ` &bull; <b>+${m.diamondReward} 💎</b>` : ''}</span>
              <span>Time: ${Math.round(m.timeLimitSec / 60)}m</span>
            </div>
            <div class="row wrap" style="gap:8px;">
              <button id="btn-brief-cancel" class="btn btn-ghost btn-sm" style="flex:0.5;">Back</button>
              <button id="btn-brief-coop" class="btn btn-emerald btn-sm" style="flex:1;">🤝 2–4P CO-OP ROOM</button>
              <button id="btn-brief-deploy" class="btn btn-gold" style="flex:1.1;">🚀 DEPLOY SOLO</button>
            </div>
          </div>
        </div>
      `;
      slot.querySelectorAll<HTMLElement>('[data-mdiff]').forEach((b) =>
        b.addEventListener('click', () => {
          selectedMissionDiff = b.getAttribute('data-mdiff') as MissionDifficultyTier;
          drawBriefingOverlay();
        })
      );
      slot.querySelector('#btn-brief-cancel')?.addEventListener('click', () => {
        briefingMission = null;
        drawBriefingOverlay();
      });
      slot.querySelector('#btn-brief-coop')?.addEventListener('click', async () => {
        const launch = briefingMission;
        if (!launch) return;
        const res = await multiplayerSync.createRoom({
          roomName: `IGI Co-op: ${launch.title.slice(0, 22)}`,
          gameMode: 'coop_missions',
          maxPlayers: launch.maxCoopPlayers || 4,
          isPrivate: true,
          transport: 'supabase_realtime',
          mapId: launch.mapId || selectedMap,
          requireHostApproval: true,
          botsEnabled: false,
          allowSpectators: false,
          customRules: {
            scoreLimit: launch.targetKills || 15,
            timeLimitSec: launch.timeLimitSec || 240,
            friendlyFire: false,
            abilitiesEnabled: true,
            mapId: launch.mapId || selectedMap,
          },
        });
        if (res.ok) {
          briefingMission = null;
          showToast(`Co-op Room ${res.room?.room_code} created! Share code/WhatsApp link for up to 4 players.`);
          draw();
        } else {
          showToast(res.error || 'Could not create Co-op Room');
        }
      });
      slot.querySelector('#btn-brief-deploy')?.addEventListener('click', () => {
        const launch = briefingMission;
        if (!launch) return;
        briefingMission = null;
        cleanup();
        actions.launchMatch({
          mode: 'mission',
          title: launch.title,
          mission: launch,
          missionDifficulty: selectedMissionDiff,
          bossId: launch.bossId,
          mapId: launch.mapId || selectedMap,
          forceNonAr: true,
          botDifficulty: selectedMissionDiff === 'recruit' ? 'easy' : selectedMissionDiff === 'elite' ? 'hard' : 'normal',
        });
      });
    };

    root.innerHTML = `
      <div class="screen" style="background:linear-gradient(180deg,rgba(6,10,20,0.82),rgba(4,8,16,0.96)), url('art/v8_campaign_igi_bg.jpg') center/cover no-repeat;">
        ${renderTopBar('Play • TDM • IGI Co-op • Private Rooms')}
        <div id="mission-briefing-slot"></div>
        <div class="scroll-body">
          <div class="tabs">
            <button class="tab ${tab === 'solo' ? 'active' : ''}" data-pt="solo">SOLO &amp; OPEN WORLD</button>
            <button class="tab ${tab === 'ffa' ? 'active' : ''}" data-pt="ffa">FREE ROOMS / FFA</button>
            <button class="tab ${tab === 'teams' ? 'active' : ''}" data-pt="teams">TDM (1v1–4v4)</button>
            <button class="tab ${tab === 'missions' ? 'active' : ''}" data-pt="missions">IGI CO-OP (40 MISSIONS)</button>
          </div>

          ${
            pendingApp
              ? `<div class="card" style="border-color:#facc15;background:rgba(250,204,21,0.08);">
                  <div class="card-title" style="color:#facc15;">⏳ Waiting for Host Approval • Room ${esc(pendingApp.roomCode)}</div>
                  <div style="font-size:12px;color:#e2e8f0;margin-bottom:8px;">${esc(pendingApp.message)} Auto-checking every 3.5 seconds...</div>
                  <div class="row">
                    <button id="btn-check-approval" class="btn btn-sm btn-emerald" style="flex:1;">Check Approval / Join Now</button>
                    <button id="btn-cancel-approval" class="btn btn-sm btn-ghost">Cancel</button>
                  </div>
                </div>`
              : ''
          }

          ${tab !== 'missions' ? mapPickerHtml : ''}

          ${
            tab === 'solo'
              ? `
              <!-- Strict Separation: Real Home AR (Phone Camera) vs Normal 3D Solo Environments (Zero Camera/GPS Required) -->
              <div class="grid-2" style="margin-bottom:12px;">
                <div class="card card-neon" style="border-color:rgba(16,185,129,0.55);margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;">
                  <div>
                    <span class="pill pill-emerald">📷 REAL HOME AR (CAMERA + ARCORE)</span>
                    <div style="font-weight:900;font-size:14px;margin:6px 0 4px;">REAL-WORLD AR DRONE COMBAT</div>
                    <div style="font-size:11px;color:#cbd5e1;line-height:1.45;margin-bottom:10px;">
                      Uses your real rear camera &amp; ARCore surface tracking to place military drones in your actual room. Unsupported devices clearly fall back to Normal 3D FPS.
                    </div>
                  </div>
                  <button id="btn-solo-go" class="btn btn-emerald btn-block btn-sm">📷 DEPLOY REAL HOME AR</button>
                </div>

                <div class="card card-neon" style="border-color:rgba(56,189,248,0.55);margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;">
                  <div>
                    <span class="pill">🎮 SOLO 3D ENVIRONMENTS + 🛸 DRONE CAM</span>
                    <div style="font-weight:900;font-size:14px;margin:6px 0 4px;">10 SELECTABLE 3D MAPS &amp; UAV RECON</div>
                    <div style="font-size:11px;color:#cbd5e1;line-height:1.45;margin-bottom:10px;">
                      Play Residential, Military, Forest, Urban &amp; 6 more 3D maps (zero camera/GPS required) with realistic military combat drones &amp; playable onboard <b>🛸 DRONE CAM</b> (1x/2x aerial view).
                    </div>
                  </div>
                  <button id="btn-solo-fps-go" class="btn btn-primary btn-block btn-sm">🎮 DEPLOY 3D SOLO + DRONE CAM</button>
                </div>
              </div>

              <div class="card card-neon" style="border-color:rgba(212,166,74,0.55);margin-bottom:12px;">
                <div class="row-between" style="margin-bottom:8px;flex-wrap:wrap;gap:6px;">
                  <div>
                    <div style="font-weight:900;font-size:15px;color:#facc15;">🌍 SOLO OPEN WORLD — SELECT REALISTIC 3D ENVIRONMENT</div>
                    <div style="font-size:11px;color:#cbd5e1;">Realistic 3D Human Enemy Soldiers • Drivable Military Vehicles • Player-Controlled Combat Drone</div>
                  </div>
                  <span class="pill pill-emerald">🪖 SOLDIERS + 🛸 DRONE</span>
                </div>
                <div class="grid-2" style="gap:8px;margin-bottom:8px;">
                  ${PLAYABLE_MAPS.filter((mp) => mp.isOpenWorld)
                    .map(
                      (mp) => `
                    <div class="card" style="margin:0;padding:10px;background:linear-gradient(180deg,rgba(8,14,26,0.45),rgba(6,10,20,0.95)), url('${mp.artwork}') center/cover no-repeat;border-color:${mp.accentColor}66;display:flex;flex-direction:column;justify-content:space-between;">
                      <div>
                        <div style="font-weight:900;font-size:13px;color:${mp.accentColor};">${esc(mp.name)}</div>
                        <div style="font-size:10px;color:#e2e8f0;margin:3px 0 6px;">${esc(mp.environment)}</div>
                      </div>
                      <button class="btn btn-gold btn-sm btn-block" data-ow-map="${mp.id}" data-ow-title="${esc(mp.name)}">🌍 DEPLOY</button>
                    </div>`
                    )
                    .join('')}
                </div>
                <button id="btn-openworld-go" class="btn btn-ghost btn-sm btn-block">🌍 Launch Classic 520m Frontier (8 Districts)</button>
              </div>

              <div class="grid-2" style="margin-bottom:12px;">
                <button class="mode-tile" data-quick-mode="drone_survival" data-quick-title="3D DRONE SURVIVAL">
                  <span class="mode-tile-icon">🛸</span>
                  <span class="mode-tile-title">Drone Survival</span>
                  <span class="mode-tile-sub">Endless waves + Boss every 4th</span>
                </button>
                <button class="mode-tile" data-quick-mode="training_ground" data-quick-title="3D AR TRAINING GROUND">
                  <span class="mode-tile-icon">🎯</span>
                  <span class="mode-tile-title">Training Range</span>
                  <span class="mode-tile-sub">3D targets, sensitivity &amp; claw HUD test</span>
                </button>
                <button class="mode-tile" data-quick-mode="elimination" data-quick-title="TACTICAL ELIMINATION">
                  <span class="mode-tile-icon">💀</span>
                  <span class="mode-tile-title">Elimination</span>
                  <span class="mode-tile-sub">High-stakes tactical squad wipe</span>
                </button>
                <button class="mode-tile" data-quick-mode="objective_defense" data-quick-title="OBJECTIVE DEFENSE">
                  <span class="mode-tile-icon">🛡️</span>
                  <span class="mode-tile-title">Objective Defense</span>
                  <span class="mode-tile-sub">Fortify &amp; defend relay core</span>
                </button>
                <button class="mode-tile" data-quick-mode="coop_missions" data-quick-title="CO-OP TACTICAL MISSIONS">
                  <span class="mode-tile-icon">🤝</span>
                  <span class="mode-tile-title">Co-op Missions</span>
                  <span class="mode-tile-sub">Squad objectives vs Syndicate</span>
                </button>
                <button class="mode-tile" data-quick-mode="capture_core" data-quick-title="CAPTURE THE CORE">
                  <span class="mode-tile-icon">💠</span>
                  <span class="mode-tile-title">Capture the Core</span>
                  <span class="mode-tile-sub">Secure energy cores under fire</span>
                </button>
                <button class="mode-tile" data-quick-mode="domination" data-quick-title="SECTOR DOMINATION">
                  <span class="mode-tile-icon">🚩</span>
                  <span class="mode-tile-title">Domination</span>
                  <span class="mode-tile-sub">Hold 3D zones to 100% control</span>
                </button>
                <button class="mode-tile" data-quick-mode="extraction" data-quick-title="TACTICAL EXTRACTION">
                  <span class="mode-tile-icon">🚁</span>
                  <span class="mode-tile-title">Extraction</span>
                  <span class="mode-tile-sub">Extract 6 data cores &amp; survive</span>
                </button>
                <button class="mode-tile" data-quick-mode="cyber_war" data-quick-title="CYBER WAR">
                  <span class="mode-tile-icon">⚡</span>
                  <span class="mode-tile-title">Cyber War</span>
                  <span class="mode-tile-sub">EMP &amp; Stealth drone warfare</span>
                </button>
                <button class="mode-tile" data-quick-mode="coop_boss_raid" data-quick-title="CO-OP BOSS RAID">
                  <span class="mode-tile-icon">🔥</span>
                  <span class="mode-tile-title">Co-op Boss Raid</span>
                  <span class="mode-tile-sub">Multi-phase Titan boss raid</span>
                </button>
              </div>

              <div class="card">
                <div class="card-title">👑 BOSS HUNT — 3D Multi-Phase Encounters</div>
                ${Object.values(BOSS_DEFINITIONS)
                  .map(
                    (b) => `
                  <div class="row-between" style="padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.12);">
                    <div>
                      <div style="font-weight:800;color:${b.color};">${esc(b.name)}</div>
                      <div style="font-size:11px;color:#94a3b8;">${esc(b.subtitle)} &bull; +${b.xpReward} XP &bull; +${b.coinReward} Coins</div>
                    </div>
                    <button class="btn btn-danger btn-sm" data-boss="${b.id}">Hunt</button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
              : tab === 'ffa'
              ? `
              <div class="grid-2" style="margin-bottom:10px;">
                <div class="card" style="border-color:#38bdf8;background:rgba(56,189,248,0.08);margin-bottom:0;padding:10px 12px;">
                  <div style="font-weight:900;color:#38bdf8;font-size:11px;">🏠 A. CUSTOM 3D PRIVATE ROOM</div>
                  <div style="font-size:10px;color:#cbd5e1;margin-top:4px;line-height:1.45;">
                    Select any 3D House, Residential, Military, Forest or Urban map above, create a free room code &amp; invite friends. <b>No camera or GPS required.</b>
                  </div>
                </div>
                <div class="card" style="border-color:#10b981;background:rgba(16,185,129,0.08);margin-bottom:0;padding:10px 12px;">
                  <div style="font-weight:900;color:#10b981;font-size:11px;">📷 B. REAL HOME AR (PHONE CAMERA)</div>
                  <div style="font-size:10px;color:#cbd5e1;margin-top:4px;line-height:1.45;">
                    Want your actual physical room via rear camera + ARCore surface scanning? Switch to <b>SOLO &amp; OPS → Deploy Real Home AR</b> (unsupported phones fall back cleanly to 3D FPS).
                  </div>
                </div>
              </div>

              <div class="card" style="border-color:#10b981;background:rgba(16,185,129,0.08);padding:10px 12px;">
                <div style="font-weight:900;color:#10b981;font-size:12px;">🆓 100% FREE PRIVATE ROOMS — ZERO COINS OR PASS REQUIRED</div>
                <div style="font-size:11px;color:#cbd5e1;margin-top:3px;">Play 2, 3, 4, 5, 6, 10 or up to 16 friends in Free-for-All or Multi-Team Battles. Share verified App Links via WhatsApp!</div>
              </div>

              <div class="card card-neon">
                <div class="card-title">🔑 JOIN NOW — Enter Friend's Room Code (6, 8, or 10 chars)</div>
                <form id="form-join-code" class="row">
                  <input class="input" id="j-code" value="${esc(joinCodeDraft)}" placeholder="ROOM CODE" style="flex:1.4;text-transform:uppercase;letter-spacing:1.4px;" required />
                  <input class="input" id="j-pass" type="password" placeholder="Pass (opt)" style="flex:1;" />
                  <button type="submit" class="btn btn-emerald btn-sm">JOIN NOW</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title">⚔️ CREATE CUSTOM 3D PRIVATE ROOM (Free-for-All • 2–16 Friends)</div>
                <form id="form-ffa">
                  <div class="field"><label>Room Name</label><input class="input" id="ffa-name" value="${esc(prof.username)}'s Free-for-All" /></div>
                  <div class="grid-3">
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="ffa-net">
                        <option value="supabase_realtime">Online Cloud</option>
                        <option value="lan_wifi">Wi-Fi LAN</option>
                        <option value="local_bots">Practice Bots</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Max Players</label>
                      <input class="input" type="number" id="ffa-max" min="2" max="24" value="5" />
                    </div>
                    <div class="field">
                      <label>Code Length</label>
                      <select class="select" id="ffa-codelen">
                        <option value="6" selected>6 Chars</option>
                        <option value="8">8 Chars</option>
                        <option value="10">10 Chars</option>
                      </select>
                    </div>
                  </div>
                  <div class="row wrap" style="margin-bottom:8px;gap:5px;">
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="2">2P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="3">3P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="4">4P</button>
                    <button type="button" class="btn btn-sm btn-primary" data-ffamax="5">5P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="6">6P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="8">8P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="10">10P</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-ffamax="12">12P</button>
                    <button type="button" class="btn btn-sm btn-emerald" data-ffamax="16">16P</button>
                  </div>
                  <div class="field"><label>Optional Password</label><input class="input" type="password" id="ffa-pass" placeholder="Leave empty for Room Code only" /></div>
                  <div style="font-size:11px;color:#34d399;margin-bottom:6px;font-weight:700;">👥 Human Players Only (autoBots=false &bull; autoDrones=false &bull; autoNpcEnemies=false)</div>
                  <label class="row" style="font-size:12px;margin-bottom:6px;"><input type="checkbox" id="ffa-approve" checked /> Require Host Approval (Accept/Reject joining friends)</label>
                  <label class="row" style="font-size:12px;margin-bottom:10px;opacity:0.75;"><input type="checkbox" id="ffa-bots" disabled /> Bots disabled in Online Human-Only Rooms (use Solo for Military Drones)</label>
                  <button type="submit" class="btn btn-primary btn-block">🚀 CREATE FREE FFA ROOM &amp; WHATSAPP LINK</button>
                </form>
              </div>

              <div class="card">
                <div class="card-title"><span>📶 Wi-Fi / Hotspot LAN Discovery</span><button id="btn-lan-scan" class="btn btn-sm btn-ghost">Scan</button></div>
                <div style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Your IP: <b>${esc(nativeBridge.getLocalIp())}</b></div>
                ${lanRooms.map((lr) => `<div class="row-between" style="padding:5px 0;"><span>📡 ${esc(lr.serviceName)} (${esc(lr.ip)}:${lr.port})</span><button class="btn btn-sm btn-emerald" data-jlan="${lr.ip}:${lr.port}:${lr.serviceName}">Join</button></div>`).join('')}
                <form id="form-lan-join" class="row" style="margin-top:6px;">
                  <input class="input" id="lj-ip" placeholder="Host IP" style="flex:2;min-height:36px;" />
                  <input class="input" id="lj-port" type="number" placeholder="Port" style="flex:1;min-height:36px;" />
                  <button type="submit" class="btn btn-gold btn-sm">Connect</button>
                </form>
              </div>
            `
              : tab === 'teams'
              ? `
              <div class="card card-neon">
                <div class="card-title">🛡️ CREATE FREE MULTI-TEAM BATTLE (2–16P • 2 to 6 Teams)</div>
                <form id="form-teams">
                  <div class="field"><label>Match Name</label><input class="input" id="tm-name" value="${esc(prof.squad_name || prof.username + ' Squad')} Battle" /></div>
                  <div class="grid-2">
                    <div class="field">
                      <label>Team Size / Format</label>
                      <select class="select" id="tm-mode">
                        <option value="1v1">1v1 Duel (2 Players • 2 Teams)</option>
                        <option value="2v2" selected>2v2 Tactical (4 Players • 2 Teams)</option>
                        <option value="2v3">2v3 Asymmetric (5 Players • 2 Teams)</option>
                        <option value="3v3">3v3 Strike (6 Players • 2 Teams)</option>
                        <option value="2v2v2">2v2v2 Tri-Squad (6 Players • 3 Teams)</option>
                        <option value="4v4">4v4 Squad War (8 Players • 2 Teams)</option>
                        <option value="3v3v2">3v3v2 Tri-Assault (8 Players • 3 Teams)</option>
                        <option value="6v6">6v6 Full Tactical (12 Players • 2 Teams)</option>
                        <option value="8v8">8v8 Large Tactical (16 Players • 2 Teams)</option>
                        <option value="custom_teams">Custom Multi-Team (2–6 Teams • up to 16P)</option>
                        <option value="tdm">Team Deathmatch</option>
                        <option value="elimination">Elimination (Team • Spectator on Death)</option>
                        <option value="objective_defense">Objective Defense (Team)</option>
                        <option value="coop_missions">Co-op Squad Missions</option>
                        <option value="capture_core">Capture the Core (Team)</option>
                        <option value="domination">Domination (Team)</option>
                        <option value="ranked">Ranked Competitive</option>
                      </select>
                    </div>
                    <div class="field">
                      <label>Number of Teams (2–6)</label>
                      <select class="select" id="tm-count">
                        <option value="2" selected>2 Teams (Alpha vs Omega)</option>
                        <option value="3">3 Teams (Alpha / Omega / Delta)</option>
                        <option value="4">4 Teams (Alpha / Omega / Delta / Bravo)</option>
                        <option value="5">5 Teams (Alpha..Echo)</option>
                        <option value="6">6 Teams (Alpha..Foxtrot • up to 16P)</option>
                      </select>
                    </div>
                  </div>
                  <div class="grid-3">
                    <div class="field">
                      <label>Connection</label>
                      <select class="select" id="tm-net">
                        <option value="supabase_realtime">Online Cloud</option>
                        <option value="lan_wifi">Wi-Fi LAN</option>
                        <option value="local_bots">Practice Bots</option>
                      </select>
                    </div>
                    <div class="field"><label>Max Players</label><input class="input" type="number" id="tm-custom-max" min="2" max="16" placeholder="Auto" /></div>
                    <div class="field">
                      <label>Code Length</label>
                      <select class="select" id="tm-codelen">
                        <option value="6" selected>6 Chars</option>
                        <option value="8">8 Chars</option>
                        <option value="10">10 Chars</option>
                      </select>
                    </div>
                  </div>
                  <div class="field"><label>Optional Password</label><input class="input" type="password" id="tm-pass" placeholder="Leave empty for code only" /></div>
                  <div style="font-size:11px;color:#34d399;margin-bottom:6px;font-weight:700;">👥 Human Players Only (autoBots=false &bull; autoDrones=false &bull; autoNpcEnemies=false)</div>
                  <label class="row" style="font-size:12px;margin-bottom:6px;"><input type="checkbox" id="tm-ff" /> Allow Friendly Fire (OFF by default — protects teammates)</label>
                  <label class="row" style="font-size:12px;margin-bottom:6px;"><input type="checkbox" id="tm-approve" checked /> Require Host Approval (Accept/Reject joiners)</label>
                  <label class="row" style="font-size:12px;margin-bottom:10px;opacity:0.75;"><input type="checkbox" id="tm-bots" disabled /> Bots disabled in Online Human-Only Rooms (use Solo for Military Drones)</label>
                  <button type="submit" class="btn btn-primary btn-block">⚔️ CREATE FREE TEAM ROOM &amp; WHATSAPP LINK</button>
                </form>
              </div>
              <div class="card">
                <div class="card-title">🤝 Manage Your Squad</div>
                <div class="row-between">
                  <div>Current Squad: <b>${esc(prof.squad_name || 'None')}</b></div>
                  <button class="btn btn-sm btn-ghost" data-nav="squads">Open Squads</button>
                </div>
              </div>
            `
              : `
              <div class="hero-card" style="border-color:rgba(212,166,74,0.45);background:linear-gradient(165deg,rgba(12,20,38,0.6),rgba(6,10,20,0.96)), url('art/mission_omega_boss.jpg') center/cover no-repeat;">
                <div style="font-weight:900;color:#facc15;font-size:13px;">📖 8-CHAPTER STORY CAMPAIGN (${MISSIONS.length} PLAYABLE MISSIONS)</div>
                <div style="font-size:11px;color:#e2e8f0;margin-top:4px;">Multi-stage IGI-style objectives, tactical checkpoints, Recruit/Veteran/Elite difficulty scaling, boss encounters &amp; replayable star rewards across Pakistan &amp; International theaters.</div>
              </div>
              <div class="row wrap" style="gap:5px;margin-bottom:10px;">
                ${[1, 2, 3, 4, 5, 6, 7, 8]
                  .map(
                    (c) => `<button class="btn btn-sm ${activeChapter === c ? 'btn-gold' : 'btn-ghost'}" data-chap="${c}">Ch.${c}</button>`
                  )
                  .join('')}
              </div>
              <div id="campaign-chapter-list">
                ${[1, 2, 3, 4, 5, 6, 7, 8]
                  .map((chap) => {
                    const chapMissions = MISSIONS.filter((m) => (m.chapter || 1) === chap);
                    if (chapMissions.length === 0) return '';
                    return `
                      <div data-chap-panel="${chap}" style="display:${chap === activeChapter ? 'block' : 'none'};">
                        <div style="font-size:11px;font-weight:900;letter-spacing:1.4px;color:#facc15;margin:6px 0 8px;text-transform:uppercase;">
                          ${esc(chapMissions[0].chapterTitle || `Chapter ${chap}`)} (${chapMissions.length} Missions)
                        </div>
                        ${chapMissions
                          .map((m) => {
                            const rec = state.missions[m.id];
                            const unlocked = prof.level >= m.requiredLevel;
                            const stars = rec?.stars || 0;
                            return `
                              <div class="card ${rec?.completed ? 'card-neon' : ''}" style="padding:10px;">
                                <div style="display:flex;gap:10px;align-items:center;">
                                  <div style="width:68px;height:68px;border-radius:10px;flex-shrink:0;background:url('${esc(m.artwork || 'art/map_city_plaza.jpg')}') center/cover no-repeat;border:1px solid rgba(212,166,74,0.35);"></div>
                                  <div style="flex:1;min-width:0;">
                                    <div class="row-between">
                                      <div style="font-weight:800;font-size:13px;">${esc(m.title)}</div>
                                      <span class="pill ${m.difficulty === 'Boss' ? 'pill-magenta' : ''}">${esc(m.difficulty)}</span>
                                    </div>
                                    <div style="font-size:10px;color:#38bdf8;margin-top:2px;">📍 ${esc(m.location || 'Sector')} &bull; ${(m.stages || []).length} Stages</div>
                                    <div style="font-size:11px;color:#cbd5e1;margin:3px 0;">${esc(m.description)}</div>
                                  </div>
                                </div>
                                <div class="row-between" style="margin-top:8px;">
                                  <span>${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)} <span style="font-size:11px;color:#6ee7b7;">+${m.xpReward} XP &bull; +${m.coinReward} SC${m.diamondReward ? ` &bull; +${m.diamondReward} 💎` : ''}</span></span>
                                  <button class="btn btn-sm ${unlocked ? 'btn-gold' : 'btn-ghost'}" data-mis="${m.id}" ${unlocked ? '' : 'disabled'}>${unlocked ? '🎬 Briefing' : `🔒 LV ${m.requiredLevel}`}</button>
                                </div>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            `
          }
          ${renderBrandFooter()}
        </div>
        ${renderBottomNav('play')}
      </div>
    `;

    bindCommonNav(root, (s) => { cleanup(); actions.navigate(s); });
    root.querySelectorAll<HTMLElement>('[data-pt]').forEach((b) => b.addEventListener('click', () => { tab = b.getAttribute('data-pt') as typeof tab; draw(); }));
    root.querySelector('#sel-play-map')?.addEventListener('change', (e) => {
      selectedMap = (e.target as HTMLSelectElement).value as MapId;
      draw();
    });
    root.querySelector('#sel-play-diff')?.addEventListener('change', (e) => {
      selectedBotDiff = (e.target as HTMLSelectElement).value as BotDifficulty;
    });
    root.querySelector('#tm-mode')?.addEventListener('change', (e) => {
      const m = (e.target as HTMLSelectElement).value;
      const tc = root.querySelector('#tm-count') as HTMLSelectElement | null;
      if (tc && (m === '2v2v2' || m === '3v3v2')) tc.value = '3';
    });

    root.querySelectorAll<HTMLElement>('[data-chap]').forEach((b) =>
      b.addEventListener('click', () => {
        activeChapter = Number(b.getAttribute('data-chap')) || 1;
        root.querySelectorAll<HTMLElement>('[data-chap]').forEach((btn) => {
          const isCur = Number(btn.getAttribute('data-chap')) === activeChapter;
          btn.className = `btn btn-sm ${isCur ? 'btn-gold' : 'btn-ghost'}`;
        });
        root.querySelectorAll<HTMLElement>('[data-chap-panel]').forEach((panel) => {
          panel.style.display = Number(panel.getAttribute('data-chap-panel')) === activeChapter ? 'block' : 'none';
        });
      })
    );

    root.querySelector('#btn-check-approval')?.addEventListener('click', async () => {
      const check = await multiplayerSync.checkPendingApprovalAndJoin();
      if (check.ok && !check.pendingApproval) showToast('Approved! Joined room!');
      else showToast(check.message || check.error || 'Still waiting for host approval...');
      draw();
    });
    root.querySelector('#btn-cancel-approval')?.addEventListener('click', () => {
      multiplayerSync.clearPendingApproval();
      draw();
    });

    root.querySelectorAll<HTMLElement>('[data-ffamax]').forEach((b) =>
      b.addEventListener('click', () => {
        const inp = root.querySelector('#ffa-max') as HTMLInputElement | null;
        if (inp) inp.value = b.getAttribute('data-ffamax') || '5';
      })
    );

    root.querySelectorAll<HTMLElement>('[data-ow-map]').forEach((b) =>
      b.addEventListener('click', () => {
        const owId = (b.getAttribute('data-ow-map') || 'ow_mountain_valley') as MapId;
        const owTitle = b.getAttribute('data-ow-title') || 'OPEN WORLD SOLO';
        cleanup();
        actions.launchMatch({ mode: 'open_world', title: owTitle.toUpperCase(), mapId: owId, botDifficulty: selectedBotDiff, forceNonAr: true });
      })
    );

    root.querySelector('#btn-openworld-go')?.addEventListener('click', () => {
      cleanup();
      actions.launchMatch({ mode: 'open_world', title: 'OPEN WORLD FRONTIER (520M)', mapId: 'open_world', botDifficulty: selectedBotDiff, forceNonAr: true });
    });

    root.querySelector('#btn-solo-go')?.addEventListener('click', () => {
      cleanup();
      actions.launchMatch({ mode: 'solo', title: 'ROOM-SCALE AR DRONE BATTLE', mapId: selectedMap, botDifficulty: selectedBotDiff, forceNonAr: false });
    });

    root.querySelector('#btn-solo-fps-go')?.addEventListener('click', () => {
      cleanup();
      actions.launchMatch({ mode: 'solo', title: 'SOLO 3D FPS — DRONES & PICKUPS', mapId: selectedMap, botDifficulty: selectedBotDiff, forceNonAr: true });
    });
    root.querySelectorAll<HTMLElement>('[data-quick-mode]').forEach((b) =>
      b.addEventListener('click', () => {
        const mode = b.getAttribute('data-quick-mode') as GameModeId;
        const title = b.getAttribute('data-quick-title') || mode.toUpperCase();
        cleanup();
        actions.launchMatch({
          mode,
          title,
          mapId: selectedMap,
          botDifficulty: selectedBotDiff,
          practiceBots: mode === 'training_ground',
          bossId:
            mode === 'coop_boss_raid' || mode === 'mech_battles'
              ? 'omega_sentinel'
              : mode === 'alien_invasion'
              ? 'plasma_leviathan'
              : mode === 'special_event'
              ? 'cyber_valkyrie'
              : undefined,
        });
      })
    );

    root.querySelectorAll<HTMLElement>('[data-boss]').forEach((b) => b.addEventListener('click', () => {
      const bid = b.getAttribute('data-boss') as 'omega_sentinel' | 'plasma_leviathan' | 'cyber_valkyrie';
      cleanup();
      actions.launchMatch({ mode: 'boss_hunt', title: `BOSS HUNT: ${BOSS_DEFINITIONS[bid].name}`, bossId: bid, mapId: selectedMap, botDifficulty: selectedBotDiff });
    }));

    root.querySelectorAll<HTMLElement>('[data-mis]').forEach((b) => b.addEventListener('click', () => {
      const m = MISSIONS.find((x) => x.id === b.getAttribute('data-mis'));
      if (!m) return;
      briefingMission = m;
      drawBriefingOverlay();
    }));

    root.querySelector('#form-ffa')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const maxP = Math.max(2, Math.min(24, Number((root.querySelector('#ffa-max') as HTMLInputElement).value) || 5));
      const codeLen = (Number((root.querySelector('#ffa-codelen') as HTMLSelectElement)?.value) || 6) as RoomCodeLength;
      const res = await multiplayerSync.createRoom({
        roomName: (root.querySelector('#ffa-name') as HTMLInputElement).value,
        gameMode: 'ffa',
        mapId: selectedMap,
        codeLength: codeLen,
        botDifficulty: selectedBotDiff,
        isPrivate: true,
        requireHostApproval: (root.querySelector('#ffa-approve') as HTMLInputElement).checked,
        botsEnabled: (root.querySelector('#ffa-bots') as HTMLInputElement).checked,
        password: (root.querySelector('#ffa-pass') as HTMLInputElement).value,
        maxPlayers: maxP,
        allowSpectators: true,
        transport: (root.querySelector('#ffa-net') as HTMLSelectElement).value as 'supabase_realtime' | 'lan_wifi' | 'local_bots',
        customRules: { scoreLimit: 15, timeLimitSec: 180, friendlyFire: false, abilitiesEnabled: true, mapId: selectedMap, botDifficulty: selectedBotDiff },
      });
      showToast(res.ok ? `FREE FFA Room ${res.room?.room_code} (Max ${maxP}P) created!` : res.error || 'Error');
      draw();
    });

    root.querySelector('#form-teams')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const mode = (root.querySelector('#tm-mode') as HTMLSelectElement).value as GameModeId;
      const teamCount = Number((root.querySelector('#tm-count') as HTMLSelectElement).value) || 2;
      const customMax = Number((root.querySelector('#tm-custom-max') as HTMLInputElement).value) || undefined;
      const codeLen = (Number((root.querySelector('#tm-codelen') as HTMLSelectElement)?.value) || 6) as RoomCodeLength;
      const res = await multiplayerSync.createRoom({
        roomName: (root.querySelector('#tm-name') as HTMLInputElement).value,
        gameMode: mode,
        mapId: selectedMap,
        codeLength: codeLen,
        teamCount,
        teamSizes: mode,
        botDifficulty: selectedBotDiff,
        isPrivate: true,
        requireHostApproval: (root.querySelector('#tm-approve') as HTMLInputElement).checked,
        botsEnabled: (root.querySelector('#tm-bots') as HTMLInputElement).checked,
        password: (root.querySelector('#tm-pass') as HTMLInputElement).value,
        maxPlayers: maxPlayersForMode(mode, customMax),
        allowSpectators: true,
        transport: (root.querySelector('#tm-net') as HTMLSelectElement).value as 'supabase_realtime' | 'lan_wifi' | 'local_bots',
        customRules: { scoreLimit: 20, timeLimitSec: 210, friendlyFire: Boolean((root.querySelector('#tm-ff') as HTMLInputElement | null)?.checked), abilitiesEnabled: true, mapId: selectedMap, teamCount, botDifficulty: selectedBotDiff },
      });
      showToast(res.ok ? `FREE ${teamCount}-Team Room ${res.room?.room_code} created!` : res.error || 'Error');
      draw();
    });

    root.querySelector('#form-join-code')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      joinCodeDraft = (root.querySelector('#j-code') as HTMLInputElement).value.trim().toUpperCase();
      const res = await multiplayerSync.joinRoomByCode(
        joinCodeDraft,
        (root.querySelector('#j-pass') as HTMLInputElement).value
      );
      if (res.pendingApproval) {
        showToast(res.message || 'Join request sent — waiting for host approval.');
      } else {
        showToast(res.ok ? 'Joined FREE room!' : res.error || 'Join failed');
      }
      draw();
    });

    root.querySelector('#btn-lan-scan')?.addEventListener('click', () => { nativeBridge.startLanDiscovery(); showToast('Scanning Wi-Fi LAN...'); });
    root.querySelectorAll<HTMLElement>('[data-jlan]').forEach((b) => b.addEventListener('click', () => {
      const [ip, port, name] = (b.getAttribute('data-jlan') || '').split(':');
      const r = multiplayerSync.joinLanRoom(ip, Number(port), name);
      showToast(r.ok ? 'Connected to LAN!' : r.error || 'Failed');
      draw();
    }));
    root.querySelector('#form-lan-join')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const r = multiplayerSync.joinLanRoom((root.querySelector('#lj-ip') as HTMLInputElement).value, Number((root.querySelector('#lj-port') as HTMLInputElement).value), 'LAN');
      showToast(r.ok ? 'Connected to LAN!' : r.error || 'Failed');
      draw();
    });
  };
  draw();
  return cleanup;
}

// ============================================================================
// 4. NOTIFICATIONS, COMPATIBILITY & RESULTS
// ============================================================================
export function renderNotificationsScreen(root: HTMLElement, actions: AppActions): void {
  const notifs = backend.getState().notifications;
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Command Notifications')}
      <div class="scroll-body">
        <div class="row-between" style="margin-bottom:10px;">
          <span style="font-size:12px;color:#94a3b8;">${notifs.length} notifications</span>
          <button id="btn-mark-read" class="btn btn-sm btn-ghost">Mark All Read</button>
        </div>
        ${notifs.map((n) => `
          <div class="card ${n.is_read ? '' : 'card-neon'}">
            <div class="row-between"><b>${esc(n.title)}</b><span class="pill">${esc(n.category.replace(/_/g, ' '))}</span></div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">${esc(n.body)}</div>
          </div>
        `).join('')}
        ${renderBrandFooter()}
      </div>
      ${renderBottomNav('lobby')}
    </div>
  `;
  bindCommonNav(root, actions.navigate);
  root.querySelector('#btn-mark-read')?.addEventListener('click', () => { backend.markAllNotificationsRead(); renderNotificationsScreen(root, actions); });
}

export function renderCompatibilityScreen(root: HTMLElement, actions: AppActions): void {
  const caps = nativeBridge.getDeviceCapabilities();
  const hasPerm = nativeBridge.hasCameraPermission();
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('AR & Device Compatibility')}
      <div class="scroll-body">
        <div class="card card-neon">
          <div class="card-title"><span>📱 Hardware Diagnostic</span><span class="pill ${caps.arCoreSupported ? 'pill-emerald' : 'pill-gold'}">${esc(caps.recommendedArMode.toUpperCase())}</span></div>
          <div style="font-size:13px;color:#e2e8f0;line-height:1.5;margin-bottom:10px;">${esc(caps.modeExplanation)}</div>
          <div class="row wrap">
            <button id="btn-cam-perm" class="btn btn-primary btn-sm">📷 ${hasPerm ? 'Camera Ready' : 'Grant Camera Permission'}</button>
            <button id="btn-apply-opt" class="btn btn-emerald btn-sm">Apply Optimal (${caps.recommendedGraphics.toUpperCase()} / ${caps.recommendedFps} FPS)</button>
          </div>
        </div>
        <div class="card">
          <div class="grid-2">
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${esc(caps.manufacturer)} ${esc(caps.model)}</div><div class="stat-lbl">Device</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">Android ${esc(caps.androidVersion)} (API ${caps.sdkInt})</div><div class="stat-lbl">OS (12–16 Target)</div></div>
            <div class="stat-box"><div class="stat-val">${caps.totalRamMb} MB</div><div class="stat-lbl">RAM</div></div>
            <div class="stat-box"><div class="stat-val">${caps.cpuCores} Cores</div><div class="stat-lbl">CPU</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${caps.arCoreSupported ? 'Supported' : 'Compat Mode'}</div><div class="stat-lbl">ARCore (${esc(caps.arCoreStatus)})</div></div>
            <div class="stat-box"><div class="stat-val" style="font-size:13px;">${caps.depthSupported ? 'Confirmed' : 'Unavailable'}</div><div class="stat-lbl">Depth API</div></div>
          </div>
        </div>
        ${renderBrandFooter()}
      </div>
      ${renderBottomNav('lobby')}
    </div>
  `;
  bindCommonNav(root, actions.navigate);
  root.querySelector('#btn-cam-perm')?.addEventListener('click', async () => {
    const ok = await nativeBridge.requestCameraPermission();
    showToast(ok ? 'Camera granted!' : 'Camera declined — 3D Tactical Map fallback active.');
    renderCompatibilityScreen(root, actions);
  });
  root.querySelector('#btn-apply-opt')?.addEventListener('click', () => {
    backend.updateSettings({ graphics: caps.recommendedGraphics, fpsLimit: caps.recommendedFps, batterySaver: caps.isLowRamDevice, cameraQuality: caps.isLowRamDevice ? 'low' : 'medium' });
    showToast('Optimal hardware preset applied!');
  });
}

export function renderResultsScreen(root: HTMLElement, summary: MatchSummaryPayload3D, saved: MatchRecord, actions: AppActions): void {
  const color = summary.outcome === 'win' ? '#10b981' : summary.outcome === 'draw' ? '#facc15' : '#ff2e63';
  const activeRoom = multiplayerSync.getRoom();
  root.innerHTML = `
    <div class="screen">
      ${renderTopBar('Match Debrief', false)}
      <div class="scroll-body">
        <div class="hero-card" style="text-align:center;border-color:${color};">
          <div style="font-size:36px;">${summary.outcome === 'win' ? '🏆' : summary.outcome === 'draw' ? '🤝' : '💥'}</div>
          <h2 style="margin:6px 0 2px;font-size:26px;color:${color};">${summary.outcome.toUpperCase()}</h2>
          <div style="font-size:13px;color:#cbd5e1;">${esc(summary.config.title)}</div>
          ${summary.config.mission ? `<div style="font-size:26px;margin-top:6px;">${'⭐'.repeat(summary.mission_stars)}${'☆'.repeat(3 - summary.mission_stars)}</div>` : ''}
          <div style="margin-top:8px;"><span class="pill ${saved.server_validated ? 'pill-emerald' : 'pill-gold'}">${saved.server_validated ? '✅ Server-Validated & Anti-Cheat Verified' : '💾 Saved Locally (Offline Mode)'}</span></div>
        </div>
        <div class="card">
          <div class="grid-3">
            <div class="stat-box"><div class="stat-val">${summary.kills}</div><div class="stat-lbl">Elims</div></div>
            <div class="stat-box"><div class="stat-val">${summary.deaths}</div><div class="stat-lbl">Deaths</div></div>
            <div class="stat-box"><div class="stat-val">${saved.accuracy}%</div><div class="stat-lbl">Accuracy</div></div>
            <div class="stat-box"><div class="stat-val">+${saved.xp_earned}</div><div class="stat-lbl">XP</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#6ee7b7;">+${saved.coins_earned} PT</div><div class="stat-lbl">Match Reward</div></div>
            <div class="stat-box"><div class="stat-val" style="color:#7dd3fc;">+${saved.diamonds_earned || 0} 💎 / +${saved.platinum_earned || 0} P</div><div class="stat-lbl">Diamonds / Plat</div></div>
          </div>
        </div>
        ${
          summary.opponents.length > 0
            ? `<div class="card">
                <div class="card-title">📊 Match Standings</div>
                ${summary.opponents
                  .map(
                    (op) => `<div class="row-between" style="padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.12);font-size:12px;">
                      <b>${esc(op.username)}</b>
                      <span class="pill">${esc(op.team.toUpperCase())} &bull; K:${op.kills} / D:${op.deaths}</span>
                    </div>`
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div class="row" style="margin-bottom:10px;">
          ${
            activeRoom
              ? `<button id="btn-room-rematch" class="btn btn-emerald" style="flex:1;">🔁 Vote Rematch (Room ${esc(activeRoom.room_code)})</button>`
              : `<button id="btn-replay" class="btn btn-primary" style="flex:1;">🔁 Rematch</button>`
          }
          <button class="btn btn-ghost" data-nav="lobby" style="flex:1;">🏰 Return to Lobby</button>
        </div>
        ${renderBrandFooter()}
      </div>
    </div>
  `;
  bindCommonNav(root, actions.navigate);
  root.querySelector('#btn-replay')?.addEventListener('click', () => actions.launchMatch(summary.config));
  root.querySelector('#btn-room-rematch')?.addEventListener('click', () => {
    multiplayerSync.voteRematch();
    showToast('Rematch vote sent! Returning to Room Lobby...');
    actions.navigate('play');
  });
}
