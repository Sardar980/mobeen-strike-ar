// Mobeen Strike AR — Shared UI Helpers, Rarity Badges & Navigation Chrome
// Created & Developed by Sardar Mobeen

import { soundEngine } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { AVATARS, RARITY_META } from '../data/catalog';
import type { RarityTier } from '../types/game';

export type ScreenId =
  | 'splash'
  | 'auth'
  | 'email_confirm'
  | 'reset_password'
  | 'lobby'
  | 'play'
  | 'battle'
  | 'army'
  | 'factory'
  | 'store'
  | 'battlepass'
  | 'standing'
  | 'squads'
  | 'friends'
  | 'profile'
  | 'settings'
  | 'compatibility'
  | 'notifications'
  | 'results';

export function esc(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function showToast(message: string, durationMs = 3000): void {
  document.querySelectorAll('.toast').forEach((n) => n.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  window.setTimeout(() => el.remove(), durationMs);
}

export function getAvatarEmoji(avatarId: string): string {
  return AVATARS.find((a) => a.id === avatarId)?.emoji || '🦾';
}

export function rarityBadge(r: RarityTier): string {
  const m = RARITY_META[r] || RARITY_META.common;
  return `<span class="pill" style="color:${m.color};background:${m.bg};border-color:${m.color};">${m.label}</span>`;
}

export function renderCurrencyBadges(compact = false): string {
  const prof = backend.getProfile();
  if (!prof) return '';
  const diamonds = prof.diamonds ?? 120;
  const platinum = prof.platinum ?? 25;
  return `
    <span class="pill pill-diamond" title="Diamonds">💎 ${diamonds}</span>
    <span class="pill pill-platinum" title="Platinum"><span class="plat-p">P</span> ${platinum}</span>
    ${compact ? '' : `<span class="pill pill-pt" title="Tactical Points">⚡ ${prof.coins} PT</span>`}
  `;
}

export function renderTopBar(title: string, showBack = true): string {
  const prof = backend.getProfile();
  return `
    <div class="top-bar">
      <div class="row">
        ${showBack ? `<button class="btn btn-sm btn-ghost" data-nav="lobby">←</button>` : ''}
        <span class="top-bar-title">${esc(title)}</span>
      </div>
      <div class="row" style="gap:5px;">
        ${prof ? `${renderCurrencyBadges(true)}<span class="pill pill-pt">⚡ ${prof.coins}</span>` : ''}
      </div>
    </div>
  `;
}

export function renderBottomNav(active: ScreenId): string {
  const items: Array<{ id: ScreenId; icon: string; label: string }> = [
    { id: 'lobby', icon: '🏰', label: 'LOBBY' },
    { id: 'play', icon: '⚡', label: 'PLAY' },
    { id: 'army', icon: '🔫', label: 'ARMY' },
    { id: 'factory', icon: '🏭', label: 'FACTORY' },
    { id: 'store', icon: '🛒', label: 'STORE' },
  ];
  return `
    <nav class="bottom-nav">
      ${items
        .map(
          (it) => `
          <button class="nav-item ${active === it.id ? 'active' : ''}" data-nav="${it.id}">
            <span class="nav-icon">${it.icon}</span>
            <span>${it.label}</span>
          </button>
        `
        )
        .join('')}
    </nav>
  `;
}

export function renderBrandFooter(): string {
  return `<div class="brand-footer"><span class="aaa-credit-gold" style="font-size:10px;letter-spacing:1.4px;">CREATED &amp; DESIGNED BY SARDAR MOBEEN</span><div class="aaa-studio-sub" style="font-size:9px;margin-top:2px;">A MOBEEN DIGITAL STUDIOS PRODUCTION</div></div>`;
}

export function bindCommonNav(root: HTMLElement, onNavigate: (screen: ScreenId) => void): void {
  root.querySelectorAll<HTMLElement>('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playUiClick();
      const target = btn.getAttribute('data-nav') as ScreenId;
      if (target) onNavigate(target);
    });
  });
}
