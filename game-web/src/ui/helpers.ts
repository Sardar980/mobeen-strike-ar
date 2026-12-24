// Mobeen Strike AR — Shared UI Helpers & Navigation Chrome
// Created & Developed by Sardar Mobeen

import { soundEngine } from '../audio/SoundEngine';
import { backend } from '../backend/GameBackend';
import { AVATARS, CREATOR_BRANDING } from '../data/catalog';
import { t } from '../data/i18n';

export type ScreenId =
  | 'auth'
  | 'menu'
  | 'battle'
  | 'arsenal'
  | 'missions'
  | 'survival'
  | 'multiplayer'
  | 'friends'
  | 'profile'
  | 'leaderboards'
  | 'results'
  | 'settings'
  | 'compatibility';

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

export function renderTopBar(title: string, showBack = true): string {
  const prof = backend.getProfile();
  return `
    <div class="top-bar">
      <div class="row">
        ${showBack ? `<button class="btn btn-sm btn-ghost" data-nav="menu">←</button>` : ''}
        <span class="top-bar-title">${esc(title)}</span>
      </div>
      <div class="row">
        ${prof ? `<span class="pill pill-gold">🪙 ${prof.coins}</span><span class="pill">LV ${prof.level}</span>` : ''}
      </div>
    </div>
  `;
}

export function renderBottomNav(active: ScreenId): string {
  const lang = backend.getSettings().language;
  const items: Array<{ id: ScreenId; icon: string; label: string }> = [
    { id: 'menu', icon: '🏠', label: 'HOME' },
    { id: 'multiplayer', icon: '🌐', label: t(lang, 'multiplayer').slice(0, 8) },
    { id: 'arsenal', icon: '🔫', label: t(lang, 'arsenal') },
    { id: 'friends', icon: '👥', label: t(lang, 'friends') },
    { id: 'profile', icon: '🎖️', label: t(lang, 'profile') },
  ];

  return `
    <nav class="bottom-nav">
      ${items
        .map(
          (it) => `
          <button class="nav-item ${active === it.id ? 'active' : ''}" data-nav="${it.id}">
            <span class="nav-icon">${it.icon}</span>
            <span>${esc(it.label)}</span>
          </button>
        `
        )
        .join('')}
    </nav>
  `;
}

export function renderBrandFooter(): string {
  return `<div class="brand-footer">${CREATOR_BRANDING}</div>`;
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
