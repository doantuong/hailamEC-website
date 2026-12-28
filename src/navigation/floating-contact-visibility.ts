export const HERO_COLLISION_SAFETY_MARGIN_PX = 12;
export const FLOATING_CONTACT_HERO_SELECTOR = '#hero.hl-hero';
export const FLOATING_CONTACT_ABOUT_SELECTOR = '#about.hl-about';
export const MOBILE_DRAWER_OPEN_CLASS = 'hl-mobile-drawer-open';

export const ABOUT_PROTECTED_SELECTORS = [
  '.hl-about-pillar-title',
  '.hl-about-pillar-description',
  '.about-cta-box a',
  '.hl-about-pillar-cta',
].join(', ');

const HERO_CONTROL_SELECTORS = [
  '.hl-hero-nav',
  '.hl-hero-tabs',
  '.hl-hero-tab',
  '.hl-hero-ctrl-row',
  '.hl-hero-ctrl-buttons',
  '.hl-hero-ctrl-btn',
].join(', ');

const HERO_CTA_SELECTORS = [
  '.hl-hero-actions a',
  '.hl-hero-actions button',
  '.hl-hero-cta-primary',
  '.hl-hero-cta-secondary',
].join(', ');

export interface RectLike {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
  readonly width?: number;
  readonly height?: number;
}

export interface FloatingContactVisibilityState {
  readonly collidesWithHero: boolean;
  readonly drawerOpen: boolean;
  readonly menuOpen: boolean;
  readonly hasFocusInside: boolean;
}

export interface FloatingContactVisibilityDecision {
  readonly hiddenForHeroCollision: boolean;
  readonly hiddenForDrawer: boolean;
  readonly visuallyHidden: boolean;
  readonly inert: boolean;
}

export interface FloatingContactVisibilityController {
  recompute: () => FloatingContactVisibilityDecision;
  getState: () => FloatingContactVisibilityDecision;
  destroy: () => void;
}

export interface FloatingContactVisibilityOptions {
  readonly safetyMarginPx?: number;
  readonly isMenuOpen?: () => boolean;
  readonly hasFocusInside?: () => boolean;
  readonly onVisibilityChange?: (decision: FloatingContactVisibilityDecision) => void;
}

const ACTIVE_CONTROLLERS = new WeakMap<HTMLElement, FloatingContactVisibilityController>();

function getRectWidth(rect: RectLike): number {
  return typeof rect.width === 'number' ? rect.width : rect.right - rect.left;
}

function getRectHeight(rect: RectLike): number {
  return typeof rect.height === 'number' ? rect.height : rect.bottom - rect.top;
}

export function isRenderableRect(rect: RectLike | null | undefined): rect is RectLike {
  if (!rect) return false;
  return getRectWidth(rect) > 0 && getRectHeight(rect) > 0;
}

export function rectsOverlapWithMargin(
  a: RectLike,
  b: RectLike,
  marginPx = HERO_COLLISION_SAFETY_MARGIN_PX
): boolean {
  if (!isRenderableRect(a) || !isRenderableRect(b)) return false;
  const m = Number.isFinite(marginPx) && marginPx > 0 ? marginPx : 0;
  const horizontalOverlap = a.left < b.right + m && a.right > b.left - m;
  const verticalOverlap = a.top < b.bottom + m && a.bottom > b.top - m;
  return horizontalOverlap && verticalOverlap;
}

export function computeHeroCollision(
  toggleRect: RectLike,
  protectedRects: readonly RectLike[],
  marginPx = HERO_COLLISION_SAFETY_MARGIN_PX
): boolean {
  if (!isRenderableRect(toggleRect)) return false;
  return protectedRects.some((rect) => rectsOverlapWithMargin(toggleRect, rect, marginPx));
}

export function resolveFloatingContactVisibility(
  state: FloatingContactVisibilityState
): FloatingContactVisibilityDecision {
  // Mobile Drawer takes absolute priority over Hero collision & open chat state
  if (state.drawerOpen) {
    return {
      hiddenForHeroCollision: false,
      hiddenForDrawer: true,
      visuallyHidden: true,
      inert: true,
    };
  }

  // Keep active chat menu or focused contact control usable without losing focus abruptly
  if (state.menuOpen || state.hasFocusInside) {
    return {
      hiddenForHeroCollision: false,
      hiddenForDrawer: false,
      visuallyHidden: false,
      inert: false,
    };
  }

  if (state.collidesWithHero) {
    return {
      hiddenForHeroCollision: true,
      hiddenForDrawer: false,
      visuallyHidden: true,
      inert: true,
    };
  }

  return {
    hiddenForHeroCollision: false,
    hiddenForDrawer: false,
    visuallyHidden: false,
    inert: false,
  };
}

function isElementVisible(el: Element): boolean {
  if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
    return true;
  }
  const style = window.getComputedStyle(el);
  return style.display !== 'none' && style.visibility !== 'hidden';
}

function isSlideActive(slide: Element): boolean {
  if (slide.getAttribute('aria-hidden') === 'true') return false;
  if (slide.hasAttribute('inert')) return false;
  if (!slide.classList.contains('is-active')) return false;
  return isElementVisible(slide);
}

export function collectVisibleHeroProtectedRects(heroEl: Element): RectLike[] {
  const rects: RectLike[] = [];
  const seen = new Set<Element>();

  const addIfVisible = (el: Element) => {
    if (seen.has(el)) return;
    seen.add(el);
    if (!isElementVisible(el)) return;
    const rect = el.getBoundingClientRect();
    if (isRenderableRect(rect)) {
      rects.push(rect);
    }
  };

  heroEl.querySelectorAll(HERO_CONTROL_SELECTORS).forEach(addIfVisible);

  heroEl.querySelectorAll('.hl-hero-slide').forEach((slide) => {
    if (!isSlideActive(slide)) return;
    slide.querySelectorAll(HERO_CTA_SELECTORS).forEach(addIfVisible);
  });

  return rects;
}

export function collectVisibleAboutProtectedRects(aboutEl: Element): RectLike[] {
  const rects: RectLike[] = [];
  const seen = new Set<Element>();

  aboutEl.querySelectorAll(ABOUT_PROTECTED_SELECTORS).forEach((el) => {
    if (seen.has(el)) return;
    seen.add(el);
    if (el.getAttribute('aria-hidden') === 'true' || el.hasAttribute('inert')) return;
    if (!isElementVisible(el)) return;

    // Prefer rendered line-box rects (getClientRects) so Floating Contact does not hide
    // over empty whitespace beside shorter text lines or across the entire About section.
    let pushedAny = false;
    if (typeof el.getClientRects === 'function') {
      const clientRects = el.getClientRects();
      for (let i = 0; i < clientRects.length; i += 1) {
        const lineRect = clientRects[i];
        if (isRenderableRect(lineRect)) {
          rects.push(lineRect);
          pushedAny = true;
        }
      }
    }

    if (!pushedAny) {
      const boxRect = el.getBoundingClientRect();
      if (isRenderableRect(boxRect)) {
        rects.push(boxRect);
      }
    }
  });

  return rects;
}

function decisionsEqual(
  a: FloatingContactVisibilityDecision,
  b: FloatingContactVisibilityDecision
): boolean {
  return (
    a.hiddenForHeroCollision === b.hiddenForHeroCollision &&
    a.hiddenForDrawer === b.hiddenForDrawer &&
    a.visuallyHidden === b.visuallyHidden &&
    a.inert === b.inert
  );
}

export function initFloatingContactVisibility(
  toggleBtn: HTMLElement | null,
  options: FloatingContactVisibilityOptions = {}
): FloatingContactVisibilityController | null {
  if (!toggleBtn || typeof document === 'undefined' || typeof window === 'undefined') {
    return null;
  }

  const existing = ACTIVE_CONTROLLERS.get(toggleBtn);
  if (existing) {
    existing.recompute();
    return existing;
  }

  const heroEl = document.querySelector<HTMLElement>(FLOATING_CONTACT_HERO_SELECTOR);
  const aboutEl = document.querySelector<HTMLElement>(FLOATING_CONTACT_ABOUT_SELECTOR);
  if (!heroEl && !aboutEl) {
    // Neither Hero Slider nor About section on this page — keep default Floating Contact behavior untouched
    return null;
  }

  const marginPx = options.safetyMarginPx ?? HERO_COLLISION_SAFETY_MARGIN_PX;
  const isMenuOpen = options.isMenuOpen ?? (() => false);
  const hasFocusInside = options.hasFocusInside ?? (() => false);

  let destroyed = false;
  let rafId: number | null = null;
  let currentDecision: FloatingContactVisibilityDecision = {
    hiddenForHeroCollision: false,
    hiddenForDrawer: false,
    visuallyHidden: false,
    inert: false,
  };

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

  const recompute = (): FloatingContactVisibilityDecision => {
    if (destroyed) return currentDecision;

    const drawerOpen = Boolean(
      document.documentElement?.classList?.contains(MOBILE_DRAWER_OPEN_CLASS)
    );
    const menuOpen = isMenuOpen();
    const focused = hasFocusInside();

    let collidesWithHero = false;
    if (!drawerOpen) {
      const toggleRect = toggleBtn.getBoundingClientRect();
      if (isRenderableRect(toggleRect)) {
        const protectedRects: RectLike[] = [];
        if (heroEl) {
          protectedRects.push(...collectVisibleHeroProtectedRects(heroEl));
        }
        if (aboutEl) {
          protectedRects.push(...collectVisibleAboutProtectedRects(aboutEl));
        }
        collidesWithHero = computeHeroCollision(toggleRect, protectedRects, marginPx);
      }
    }

    const nextDecision = resolveFloatingContactVisibility({
      collidesWithHero,
      drawerOpen,
      menuOpen,
      hasFocusInside: focused,
    });

    if (!decisionsEqual(currentDecision, nextDecision)) {
      currentDecision = nextDecision;
      options.onVisibilityChange?.(nextDecision);
    }

    return currentDecision;
  };

  const cancelScheduled = () => {
    if (rafId !== null && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const scheduleRecompute = () => {
    if (destroyed || rafId !== null) return;
    if (typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        recompute();
      });
    } else {
      recompute();
    }
  };

  // Passive viewport listeners (no setInterval polling)
  bind(window, 'scroll', scheduleRecompute, { passive: true });
  bind(window, 'resize', scheduleRecompute, { passive: true });
  bind(window, 'orientationchange', scheduleRecompute, { passive: true });

  const vv = window.visualViewport;
  if (vv) {
    bind(vv, 'resize', scheduleRecompute, { passive: true });
    bind(vv, 'scroll', scheduleRecompute, { passive: true });
  }

  // IntersectionObserver on Hero and About regions
  const observers: Array<{ disconnect: () => void }> = [];
  if (typeof IntersectionObserver === 'function') {
    const io = new IntersectionObserver(scheduleRecompute, {
      root: null,
      rootMargin: '120px 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });
    if (heroEl) io.observe(heroEl);
    if (aboutEl) io.observe(aboutEl);
    observers.push(io);
  }

  // ResizeObserver on Hero, Hero nav, About section, and toggle button
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(scheduleRecompute);
    if (heroEl) {
      ro.observe(heroEl);
      const heroNav = heroEl.querySelector('.hl-hero-nav');
      if (heroNav) ro.observe(heroNav);
    }
    if (aboutEl) ro.observe(aboutEl);
    ro.observe(toggleBtn);
    observers.push(ro);
  }

  // Scoped MutationObserver for active Hero slide changes
  if (typeof MutationObserver === 'function') {
    if (heroEl) {
      const heroMo = new MutationObserver(scheduleRecompute);
      heroMo.observe(heroEl, {
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'aria-hidden', 'inert'],
      });
      observers.push(heroMo);
    }

    // Scoped MutationObserver on <html> class for Mobile Drawer state changes
    if (document.documentElement) {
      const htmlMo = new MutationObserver(scheduleRecompute);
      htmlMo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });
      observers.push(htmlMo);
    }

    // Scoped MutationObserver on About section for dynamic/future CTA elements
    if (aboutEl) {
      const aboutMo = new MutationObserver(scheduleRecompute);
      aboutMo.observe(aboutEl, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'aria-hidden', 'inert'],
      });
      observers.push(aboutMo);
    }
  }

  // Initial synchronous evaluation on mount
  const initialDecision = recompute();
  options.onVisibilityChange?.(initialDecision);

  const controller: FloatingContactVisibilityController = {
    recompute,
    getState: () => currentDecision,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      cancelScheduled();
      listeners.forEach((off) => off());
      listeners.length = 0;
      observers.forEach((obs) => obs.disconnect());
      observers.length = 0;
      ACTIVE_CONTROLLERS.delete(toggleBtn);
    },
  };

  ACTIVE_CONTROLLERS.set(toggleBtn, controller);
  return controller;
}
