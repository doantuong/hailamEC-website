import {
  NAVIGATION_ALLOWED_ORIGINS,
  normalizeSafeAlternateHref,
  resolveLanguageSwitchHref,
} from './navigation-links';
import type { NavigationLanguage } from './navigation-types';

export interface LanguageSwitcherController {
  sync: () => void;
  destroy: () => void;
}

export interface InitLanguageSwitcherOptions {
  readonly baseUrl?: string;
  readonly allowProjectRoutes?: boolean;
  readonly alternateOrigins?: readonly string[];
}

const ACTIVE_SWITCHERS = new WeakMap<Document, LanguageSwitcherController>();

export function readAlternateHrefFromDocument(
  doc: Document,
  targetLang: NavigationLanguage,
  allowedOrigins: readonly string[] = NAVIGATION_ALLOWED_ORIGINS,
  baseUrl = '/'
): string | null {
  const linkEl = doc.querySelector(`link[rel="alternate"][hreflang="${targetLang}"]`);
  const linkHref = linkEl?.getAttribute('href');
  const safeFromLink = normalizeSafeAlternateHref(linkHref, allowedOrigins, baseUrl);
  if (safeFromLink) return safeFromLink;

  const switcherEl = doc.getElementById(`lang-${targetLang}`);
  const dataAlt = switcherEl?.getAttribute('data-alternate-href');
  return normalizeSafeAlternateHref(dataAlt, allowedOrigins, baseUrl);
}

/**
 * Reusable idempotent language switcher controller for `#lang-vi` and `#lang-en`.
 * Does NOT monkey-patch History API globally and preserves Hero Slider's click listener
 * (`hailam_hero_lang_switch_slide` sessionStorage persistence).
 */
export function initLanguageSwitcher(
  options: InitLanguageSwitcherOptions = {}
): LanguageSwitcherController | null {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return null;
  }

  const existing = ACTIVE_SWITCHERS.get(document);
  if (existing) {
    existing.sync();
    return existing;
  }

  const viEl = document.getElementById('lang-vi');
  const enEl = document.getElementById('lang-en');
  const viLink = viEl && viEl.tagName.toUpperCase() === 'A' ? (viEl as HTMLAnchorElement) : null;
  const enLink = enEl && enEl.tagName.toUpperCase() === 'A' ? (enEl as HTMLAnchorElement) : null;

  if (!viLink && !enLink) {
    return null;
  }

  const baseUrl = options.baseUrl ?? '/';
  const allowProjectRoutes = Boolean(options.allowProjectRoutes);
  const alternateOrigins = [
    ...(options.alternateOrigins ?? NAVIGATION_ALLOWED_ORIGINS),
    ...(window.location?.origin ? [window.location.origin] : []),
  ];

  // Capture alternate hreflang / data-alternate-href once at init before href mutations
  const alternateByLang: Record<NavigationLanguage, string | null> = {
    vi: readAlternateHrefFromDocument(document, 'vi', alternateOrigins, baseUrl),
    en: readAlternateHrefFromDocument(document, 'en', alternateOrigins, baseUrl),
  };

  let destroyed = false;

  const sync = () => {
    if (destroyed) return;
    const { pathname, search, hash } = window.location;

    if (viLink) {
      const nextVi = resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname,
        search,
        hash,
        baseUrl,
        alternateHref: alternateByLang.vi,
        alternateOrigins,
        allowProjectRoutes,
      });
      if (viLink.getAttribute('href') !== nextVi) {
        viLink.setAttribute('href', nextVi);
      }
    }

    if (enLink) {
      const nextEn = resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname,
        search,
        hash,
        baseUrl,
        alternateHref: alternateByLang.en,
        alternateOrigins,
        allowProjectRoutes,
      });
      if (enLink.getAttribute('href') !== nextEn) {
        enLink.setAttribute('href', nextEn);
      }
    }
  };

  const listeners: Array<() => void> = [];
  const bind = (type: string, handler: EventListener) => {
    window.addEventListener(type, handler);
    listeners.push(() => window.removeEventListener(type, handler));
  };

  sync();
  bind('hashchange', sync);
  bind('popstate', sync);
  bind('pageshow', sync);

  const controller: LanguageSwitcherController = {
    sync,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      listeners.forEach((off) => off());
      listeners.length = 0;
      ACTIVE_SWITCHERS.delete(document);
    },
  };

  ACTIVE_SWITCHERS.set(document, controller);
  return controller;
}
