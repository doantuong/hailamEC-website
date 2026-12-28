import { initLanguageSwitcher } from './language-switcher';
import { initMobileDrawer } from './mobile-drawer';
import { initDesktopNavigation } from './navigation-controller';
import type { NavigationLanguage } from './navigation-types';
import type {
  SiteHeaderController,
  SiteHeaderControllerOptions,
} from './site-header-types';

const ACTIVE_SITE_HEADERS = new WeakMap<HTMLElement, SiteHeaderController>();

function inferLanguageFromHeader(headerEl: HTMLElement): NavigationLanguage | undefined {
  const attr = headerEl.getAttribute('data-hl-header-lang');
  if (attr === 'vi' || attr === 'en') return attr;
  const docLang =
    typeof document !== 'undefined' ? document.documentElement?.getAttribute('lang') : null;
  if (docLang === 'vi' || docLang === 'en') return docLang;
  return undefined;
}

/**
 * Shared client controller for HAILAM E&C Site Header across Homepage and subpages.
 * Composes desktop dropdown/mega-menu, native `<dialog>` mobile drawer, and `#lang-vi`/`#lang-en`
 * switcher cleanly without requiring Hero Slider, Floating Contact, or homepage sections.
 *
 * Idempotent per header element and completely decoupled from Node.js/dataset modules.
 * NOTE: Not wired into production entries during Phase 12I.6A.
 */
export function initSiteHeader(
  options: SiteHeaderControllerOptions = {}
): SiteHeaderController | null {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return null;
  }

  const headerEl =
    options.headerEl !== undefined
      ? options.headerEl
      : document.querySelector<HTMLElement>('.hl-site-header');
  if (!headerEl) {
    return null;
  }

  const existing = ACTIVE_SITE_HEADERS.get(headerEl);
  if (existing) {
    existing.syncLanguageLinks();
    return existing;
  }

  const lang = options.lang ?? inferLanguageFromHeader(headerEl);
  const baseUrl = options.baseUrl ?? '/';

  const desktop = initDesktopNavigation(headerEl);

  const languageSwitcher = initLanguageSwitcher({
    baseUrl,
    allowProjectRoutes: Boolean(options.allowProjectRoutes),
    alternateOrigins: options.alternateOrigins,
  });

  const toggleBtn =
    options.toggleBtn !== undefined
      ? options.toggleBtn
      : headerEl.querySelector<HTMLButtonElement>('.mobile-menu-toggle');

  const drawer = initMobileDrawer(toggleBtn, {
    baseUrl,
    lang,
    onAnchorNavigate: () => {
      languageSwitcher?.sync();
    },
  });

  let destroyed = false;

  const controller: SiteHeaderController = {
    desktop,
    drawer,
    languageSwitcher,
    syncLanguageLinks: () => {
      if (!destroyed) {
        languageSwitcher?.sync();
      }
    },
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      drawer?.destroy();
      languageSwitcher?.destroy();
      desktop?.destroy();
      ACTIVE_SITE_HEADERS.delete(headerEl);
    },
  };

  ACTIVE_SITE_HEADERS.set(headerEl, controller);
  return controller;
}
