import {
  NAVIGATION_DESKTOP_BREAKPOINT_PX,
  NAVIGATION_HOVER_CLOSE_DELAY_MS,
  NAVIGATION_HOVER_OPEN_DELAY_MS,
} from './navigation-data';
import type { NavigationController, NavigationDropdownId } from './navigation-types';

const ACTIVE_CONTROLLERS = new WeakMap<HTMLElement, NavigationController>();

const VALID_DROPDOWN_IDS = new Set<NavigationDropdownId>([
  'about',
  'services',
  'knowledge',
  'tools',
]);

function isDropdownId(value: string | null): value is NavigationDropdownId {
  return value !== null && VALID_DROPDOWN_IDS.has(value as NavigationDropdownId);
}

function isFinePointerEvent(evt: Event): boolean {
  const pe = evt as PointerEvent;
  if (pe.pointerType !== 'mouse') return false;
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    }
  } catch {
    return false;
  }
  return false;
}

function isDesktopViewport(): boolean {
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia(`(min-width: ${NAVIGATION_DESKTOP_BREAKPOINT_PX}px)`).matches;
    }
  } catch {
    return true;
  }
  return true;
}

export function initDesktopNavigation(
  headerEl: HTMLElement | null = document.querySelector<HTMLElement>('.hl-site-header')
): NavigationController | null {
  if (!headerEl) return null;

  const existing = ACTIVE_CONTROLLERS.get(headerEl);
  if (existing) return existing;

  const navRoot = headerEl.querySelector<HTMLElement>('.hl-nav-desktop');
  if (!navRoot) return null;

  const triggers = Array.from(
    navRoot.querySelectorAll<HTMLButtonElement>('[data-hl-nav-trigger]')
  );
  if (triggers.length === 0) return null;

  interface DropdownEntry {
    id: NavigationDropdownId;
    item: HTMLElement;
    trigger: HTMLButtonElement;
    panel: HTMLElement;
  }

  const entries = new Map<NavigationDropdownId, DropdownEntry>();
  triggers.forEach((trigger) => {
    const rawId = trigger.getAttribute('data-hl-nav-trigger');
    if (!isDropdownId(rawId)) return;
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    const item = trigger.closest('.hl-nav-item') as HTMLElement | null;
    if (!panel || !item) return;
    entries.set(rawId, { id: rawId, item, trigger, panel });
  });

  if (entries.size === 0) return null;

  let openId: NavigationDropdownId | null = null;
  let openTimer: number | null = null;
  let closeTimer: number | null = null;
  let destroyed = false;

  const listeners: Array<() => void> = [];
  const bind = (
    target: EventTarget,
    type: string,
    handler: EventListenerOrEventListenerObject,
    opts?: AddEventListenerOptions
  ) => {
    target.addEventListener(type, handler, opts);
    listeners.push(() => target.removeEventListener(type, handler, opts));
  };

  const clearHoverTimers = () => {
    if (openTimer !== null) {
      window.clearTimeout(openTimer);
      openTimer = null;
    }
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  const setEntryState = (entry: DropdownEntry, expanded: boolean) => {
    entry.trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    entry.item.classList.toggle('is-open', expanded);
    entry.panel.classList.toggle('is-open', expanded);
    if (expanded) {
      entry.panel.removeAttribute('hidden');
      entry.panel.removeAttribute('inert');
    } else {
      entry.panel.setAttribute('hidden', '');
      entry.panel.setAttribute('inert', '');
    }
  };

  const close = (id?: NavigationDropdownId, restoreFocus = false) => {
    if (destroyed) return;
    clearHoverTimers();
    const targetId = id ?? openId;
    if (!targetId) return;
    const entry = entries.get(targetId);
    if (!entry) return;
    setEntryState(entry, false);
    if (openId === targetId) {
      openId = null;
    }
    if (restoreFocus) {
      entry.trigger.focus();
    }
  };

  const open = (id: NavigationDropdownId) => {
    if (destroyed || !isDesktopViewport()) return;
    clearHoverTimers();
    const nextEntry = entries.get(id);
    if (!nextEntry) return;
    if (openId && openId !== id) {
      const prevEntry = entries.get(openId);
      if (prevEntry) setEntryState(prevEntry, false);
    }
    setEntryState(nextEntry, true);
    openId = id;
  };

  const toggle = (id: NavigationDropdownId) => {
    if (openId === id) {
      close(id, false);
    } else {
      open(id);
    }
  };

  // Initialize every panel closed and inaccessible to focus
  entries.forEach((entry) => {
    setEntryState(entry, false);

    // Click toggles disclosure
    bind(entry.trigger, 'click', (evt) => {
      evt.preventDefault();
      toggle(entry.id);
    });

    // Keyboard Enter/Space toggle (button handles natively) + Escape closes with focus restore
    bind(entry.item, 'keydown', (evt) => {
      const e = evt as KeyboardEvent;
      if (e.key === 'Escape' && openId === entry.id) {
        e.preventDefault();
        close(entry.id, true);
      }
    });

    // Fine-pointer hover open (150ms) and close (250ms) without flicker between trigger and panel
    bind(entry.item, 'pointerenter', (evt) => {
      if (!isFinePointerEvent(evt) || !isDesktopViewport()) return;
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (openId === entry.id) return;
      if (openTimer !== null) {
        window.clearTimeout(openTimer);
      }
      openTimer = window.setTimeout(() => {
        openTimer = null;
        open(entry.id);
      }, NAVIGATION_HOVER_OPEN_DELAY_MS);
    });

    bind(entry.item, 'pointerleave', (evt) => {
      if (!isFinePointerEvent(evt)) return;
      if (openTimer !== null) {
        window.clearTimeout(openTimer);
        openTimer = null;
      }
      if (openId !== entry.id) return;
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
      }
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        close(entry.id, false);
      }, NAVIGATION_HOVER_CLOSE_DELAY_MS);
    });

    // Close when focus exits the entire dropdown item group
    bind(entry.item, 'focusout', () => {
      window.setTimeout(() => {
        if (destroyed || openId !== entry.id) return;
        const active = document.activeElement;
        if (!active || !entry.item.contains(active)) {
          close(entry.id, false);
        }
      }, 0);
    });

    // Close after selecting an in-page anchor link inside dropdown
    entry.panel.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
      bind(link, 'click', () => {
        const href = link.getAttribute('href') ?? '';
        if (href.startsWith('#')) {
          close(entry.id, false);
        }
      });
    });
  });

  // Close on click outside active dropdown
  bind(document, 'click', (evt) => {
    if (!openId) return;
    const entry = entries.get(openId);
    const target = evt.target as Node | null;
    if (entry && target && !entry.item.contains(target)) {
      close(openId, false);
    }
  });

  // Close on document-level Escape
  bind(document, 'keydown', (evt) => {
    const e = evt as KeyboardEvent;
    if (e.key === 'Escape' && openId) {
      e.preventDefault();
      close(openId, true);
    }
  });

  // Sync sticky header scrolled state subtly (no layout jump)
  const syncScrolledState = () => {
    const scrolled = typeof window !== 'undefined' && window.scrollY > 8;
    headerEl.classList.toggle('is-scrolled', scrolled);
  };
  bind(window, 'scroll', syncScrolledState, { passive: true });
  syncScrolledState();

  // Close any open desktop dropdown when viewport shrinks below desktop breakpoint
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const mql = window.matchMedia(`(min-width: ${NAVIGATION_DESKTOP_BREAKPOINT_PX}px)`);
    const onResize = (e: MediaQueryListEvent) => {
      if (!e.matches && openId) {
        close(openId, false);
      }
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onResize);
      listeners.push(() => mql.removeEventListener('change', onResize));
    }
  }

  const controller: NavigationController = {
    open,
    close,
    toggle,
    getOpenId: () => openId,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      clearHoverTimers();
      entries.forEach((entry) => setEntryState(entry, false));
      openId = null;
      listeners.forEach((off) => off());
      listeners.length = 0;
      ACTIVE_CONTROLLERS.delete(headerEl);
    },
  };

  ACTIVE_CONTROLLERS.set(headerEl, controller);
  return controller;
}
