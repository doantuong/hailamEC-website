import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  HERO_COLLISION_SAFETY_MARGIN_PX,
  MOBILE_DRAWER_OPEN_CLASS,
  collectVisibleHeroProtectedRects,
  computeHeroCollision,
  initFloatingContactVisibility,
  isRenderableRect,
  rectsOverlapWithMargin,
  resolveFloatingContactVisibility,
  type FloatingContactVisibilityDecision,
  type RectLike,
} from './floating-contact-visibility';

const ROOT = process.cwd();

function test(name: string, fn: () => void | Promise<void>): Promise<void> {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`PASS: ${name}`);
    });
}

function rect(left: number, top: number, right: number, bottom: number): RectLike {
  return {
    left,
    top,
    right,
    bottom,
    width: right - left,
    height: bottom - top,
  };
}

class MockClassList {
  private set = new Set<string>();
  add(token: string) {
    this.set.add(token);
  }
  remove(token: string) {
    this.set.delete(token);
  }
  contains(token: string) {
    return this.set.has(token);
  }
}

class MockEventTarget {
  private listeners = new Map<string, Array<(evt?: unknown) => void>>();
  addEventListener(type: string, handler: (evt?: unknown) => void) {
    const list = this.listeners.get(type) ?? [];
    list.push(handler);
    this.listeners.set(type, list);
  }
  removeEventListener(type: string, handler: (evt?: unknown) => void) {
    const list = this.listeners.get(type);
    if (!list) return;
    this.listeners.set(
      type,
      list.filter((fn) => fn !== handler)
    );
  }
  dispatch(type: string) {
    const list = [...(this.listeners.get(type) ?? [])];
    list.forEach((fn) => fn({ type }));
  }
  listenerCount(type: string): number {
    return (this.listeners.get(type) ?? []).length;
  }
}

interface MockStyle {
  display: string;
  visibility: string;
}

class MockEl {
  classList = new MockClassList();
  attrs = new Map<string, string>();
  style: MockStyle = { display: 'block', visibility: 'visible' };
  boundingRect: RectLike = rect(0, 0, 0, 0);
  queryMap = new Map<string, MockEl[]>();

  constructor(options?: {
    classes?: string[];
    attrs?: Record<string, string>;
    style?: Partial<MockStyle>;
    rect?: RectLike;
  }) {
    options?.classes?.forEach((c) => this.classList.add(c));
    if (options?.attrs) {
      for (const [k, v] of Object.entries(options.attrs)) {
        this.attrs.set(k, v);
      }
    }
    if (options?.style) {
      this.style = { ...this.style, ...options.style };
    }
    if (options?.rect) {
      this.boundingRect = options.rect;
    }
  }

  getAttribute(name: string): string | null {
    return this.attrs.has(name) ? this.attrs.get(name)! : null;
  }

  hasAttribute(name: string): boolean {
    return this.attrs.has(name);
  }

  getBoundingClientRect(): RectLike {
    return this.boundingRect;
  }

  querySelectorAll(selector: string): MockEl[] {
    const results: MockEl[] = [];
    const seen = new Set<MockEl>();
    const parts = selector.split(',').map((s) => s.trim());
    for (const part of parts) {
      const matched = this.queryMap.get(part) ?? [];
      for (const el of matched) {
        if (!seen.has(el)) {
          seen.add(el);
          results.push(el);
        }
      }
    }
    return results;
  }

  querySelector(selector: string): MockEl | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }
}

interface MockObserverRecord {
  disconnected: boolean;
  observed: unknown[];
  trigger: () => void;
}

async function withMockBrowser(
  heroEl: MockEl | null,
  fn: (ctx: {
    win: MockEventTarget & {
      visualViewport: MockEventTarget;
      pendingRafs: number;
      flushRaf: () => void;
    };
    doc: { documentElement: MockEl; querySelector: (sel: string) => MockEl | null };
    ioRecords: MockObserverRecord[];
    roRecords: MockObserverRecord[];
    moRecords: MockObserverRecord[];
  }) => void | Promise<void>
) {
  const prevWindow = (globalThis as Record<string, unknown>).window;
  const prevDocument = (globalThis as Record<string, unknown>).document;
  const prevIO = (globalThis as Record<string, unknown>).IntersectionObserver;
  const prevRO = (globalThis as Record<string, unknown>).ResizeObserver;
  const prevMO = (globalThis as Record<string, unknown>).MutationObserver;

  let nextRafId = 1;
  const rafQueue = new Map<number, () => void>();
  const visualViewport = new MockEventTarget();
  const winBase = new MockEventTarget();

  const win = Object.assign(winBase, {
    visualViewport,
    pendingRafs: 0,
    getComputedStyle(el: MockEl): MockStyle {
      return el.style;
    },
    requestAnimationFrame(cb: () => void): number {
      const id = nextRafId++;
      rafQueue.set(id, cb);
      return id;
    },
    cancelAnimationFrame(id: number) {
      rafQueue.delete(id);
    },
    flushRaf() {
      const entries = [...rafQueue.entries()];
      rafQueue.clear();
      entries.forEach(([, cb]) => cb());
    },
  });
  Object.defineProperty(win, 'pendingRafs', {
    get: () => rafQueue.size,
    enumerable: true,
  });

  const documentElement = new MockEl();
  const doc = {
    documentElement,
    querySelector(sel: string) {
      if (sel === '#hero.hl-hero') return heroEl;
      return null;
    },
  };

  const ioRecords: MockObserverRecord[] = [];
  const roRecords: MockObserverRecord[] = [];
  const moRecords: MockObserverRecord[] = [];

  class MockIO {
    rec: MockObserverRecord;
    constructor(cb: () => void) {
      this.rec = { disconnected: false, observed: [], trigger: cb };
      ioRecords.push(this.rec);
    }
    observe(target: unknown) {
      this.rec.observed.push(target);
    }
    disconnect() {
      this.rec.disconnected = true;
    }
  }

  class MockRO {
    rec: MockObserverRecord;
    constructor(cb: () => void) {
      this.rec = { disconnected: false, observed: [], trigger: cb };
      roRecords.push(this.rec);
    }
    observe(target: unknown) {
      this.rec.observed.push(target);
    }
    disconnect() {
      this.rec.disconnected = true;
    }
  }

  class MockMO {
    rec: MockObserverRecord;
    constructor(cb: () => void) {
      this.rec = { disconnected: false, observed: [], trigger: cb };
      moRecords.push(this.rec);
    }
    observe(target: unknown) {
      this.rec.observed.push(target);
    }
    disconnect() {
      this.rec.disconnected = true;
    }
  }

  (globalThis as Record<string, unknown>).window = win;
  (globalThis as Record<string, unknown>).document = doc;
  (globalThis as Record<string, unknown>).IntersectionObserver = MockIO;
  (globalThis as Record<string, unknown>).ResizeObserver = MockRO;
  (globalThis as Record<string, unknown>).MutationObserver = MockMO;

  try {
    await fn({ win, doc, ioRecords, roRecords, moRecords });
  } finally {
    (globalThis as Record<string, unknown>).window = prevWindow;
    (globalThis as Record<string, unknown>).document = prevDocument;
    (globalThis as Record<string, unknown>).IntersectionObserver = prevIO;
    (globalThis as Record<string, unknown>).ResizeObserver = prevRO;
    (globalThis as Record<string, unknown>).MutationObserver = prevMO;
  }
}

async function main() {
  let passed = 0;
  const run = async (name: string, fn: () => void | Promise<void>) => {
    await test(name, fn);
    passed += 1;
  };

  await run('isRenderableRect rejects null, zero-width, and zero-height rects', () => {
    assert.equal(isRenderableRect(null), false);
    assert.equal(isRenderableRect(undefined), false);
    assert.equal(isRenderableRect(rect(10, 10, 10, 50)), false);
    assert.equal(isRenderableRect(rect(10, 10, 50, 10)), false);
    assert.equal(isRenderableRect({ left: 0, top: 0, right: 0, bottom: 0 }), false);
    assert.equal(isRenderableRect(rect(10, 10, 58, 58)), true);
  });

  await run('rectsOverlapWithMargin handles overlap, single-axis separation, edge-touching, and 12px margin', () => {
    assert.equal(HERO_COLLISION_SAFETY_MARGIN_PX, 12);

    const toggle = rect(326, 696, 374, 744); // 48x48 bottom-right mobile toggle

    // Fully disjoint
    assert.equal(rectsOverlapWithMargin(toggle, rect(20, 20, 140, 60)), false);
    // Overlapping on both axes (like Slide 06 tab under toggle)
    assert.equal(rectsOverlapWithMargin(toggle, rect(300, 680, 380, 720)), true);
    // X-only overlap (far above Y)
    assert.equal(rectsOverlapWithMargin(toggle, rect(320, 100, 380, 200)), false);
    // Y-only overlap (far left X)
    assert.equal(rectsOverlapWithMargin(toggle, rect(10, 700, 120, 740)), false);
    // Edge-touching: margin=0 => false, margin=12 => true
    const touchingRight = rect(374, 696, 420, 744);
    assert.equal(rectsOverlapWithMargin(toggle, touchingRight, 0), false);
    assert.equal(rectsOverlapWithMargin(toggle, touchingRight, 12), true);
    // Safety margin boundary: gap=11px => true, gap=12px => false, gap=13px => false
    assert.equal(rectsOverlapWithMargin(toggle, rect(200, 637, 380, 685), 12), true); // 696 - 685 = 11px
    assert.equal(rectsOverlapWithMargin(toggle, rect(200, 636, 380, 684), 12), false); // 696 - 684 = 12px
    assert.equal(rectsOverlapWithMargin(toggle, rect(200, 635, 380, 683), 12), false); // 696 - 683 = 13px
    // Zero-size protected rect is ignored
    assert.equal(computeHeroCollision(toggle, [rect(330, 700, 330, 740), rect(0, 0, 10, 10)]), false);
  });

  await run('resolveFloatingContactVisibility enforces Drawer priority, open-menu safety, focus safety, and Hero collision', () => {
    // Clear of Hero
    assert.deepEqual(
      resolveFloatingContactVisibility({
        collidesWithHero: false,
        drawerOpen: false,
        menuOpen: false,
        hasFocusInside: false,
      }),
      {
        hiddenForHeroCollision: false,
        hiddenForDrawer: false,
        visuallyHidden: false,
        inert: false,
      }
    );

    // Collides with Hero (normal state => hide with inert)
    assert.deepEqual(
      resolveFloatingContactVisibility({
        collidesWithHero: true,
        drawerOpen: false,
        menuOpen: false,
        hasFocusInside: false,
      }),
      {
        hiddenForHeroCollision: true,
        hiddenForDrawer: false,
        visuallyHidden: true,
        inert: true,
      }
    );

    // Open contact menu keeps contact button usable during collision
    assert.deepEqual(
      resolveFloatingContactVisibility({
        collidesWithHero: true,
        drawerOpen: false,
        menuOpen: true,
        hasFocusInside: false,
      }),
      {
        hiddenForHeroCollision: false,
        hiddenForDrawer: false,
        visuallyHidden: false,
        inert: false,
      }
    );

    // Focused control inside FloatingContact stays visible and does not drop focus
    assert.deepEqual(
      resolveFloatingContactVisibility({
        collidesWithHero: true,
        drawerOpen: false,
        menuOpen: false,
        hasFocusInside: true,
      }),
      {
        hiddenForHeroCollision: false,
        hiddenForDrawer: false,
        visuallyHidden: false,
        inert: false,
      }
    );

    // Mobile Drawer takes absolute priority over collision, open menu, and focus
    assert.deepEqual(
      resolveFloatingContactVisibility({
        collidesWithHero: true,
        drawerOpen: true,
        menuOpen: true,
        hasFocusInside: true,
      }),
      {
        hiddenForHeroCollision: false,
        hiddenForDrawer: true,
        visuallyHidden: true,
        inert: true,
      }
    );
  });

  await run('collectVisibleHeroProtectedRects ignores inactive/hidden/inert slides and collects active CTAs + controls', async () => {
    const hero = new MockEl();
    const tab6 = new MockEl({ rect: rect(310, 680, 380, 720) });
    const hiddenBtn = new MockEl({ rect: rect(10, 10, 60, 60), style: { display: 'none', visibility: 'visible' } });

    const activeCta = new MockEl({ rect: rect(24, 520, 220, 568) });
    const hiddenActiveCta = new MockEl({
      rect: rect(24, 580, 220, 620),
      style: { display: 'block', visibility: 'hidden' },
    });
    const activeSlide = new MockEl({ classes: ['hl-hero-slide', 'is-active'] });
    activeSlide.queryMap.set('.hl-hero-cta-primary', [activeCta, hiddenActiveCta]);

    const ariaHiddenSlide = new MockEl({
      classes: ['hl-hero-slide', 'is-active'],
      attrs: { 'aria-hidden': 'true' },
    });
    ariaHiddenSlide.queryMap.set('.hl-hero-cta-primary', [new MockEl({ rect: rect(320, 690, 380, 740) })]);

    const inertSlide = new MockEl({
      classes: ['hl-hero-slide', 'is-active'],
      attrs: { inert: '' },
    });
    inertSlide.queryMap.set('.hl-hero-cta-primary', [new MockEl({ rect: rect(320, 690, 380, 740) })]);

    const inactiveSlide = new MockEl({ classes: ['hl-hero-slide'] });
    inactiveSlide.queryMap.set('.hl-hero-cta-primary', [new MockEl({ rect: rect(320, 690, 380, 740) })]);

    hero.queryMap.set('.hl-hero-tab', [tab6]);
    hero.queryMap.set('.hl-hero-ctrl-btn', [hiddenBtn]);
    hero.queryMap.set('.hl-hero-slide', [activeSlide, ariaHiddenSlide, inertSlide, inactiveSlide]);

    await withMockBrowser(hero, () => {
      const rects = collectVisibleHeroProtectedRects(hero as unknown as Element);
      assert.equal(rects.length, 2);
      assert.deepEqual(rects[0], tab6.boundingRect);
      assert.deepEqual(rects[1], activeCta.boundingRect);
    });
  });

  await run('initFloatingContactVisibility handles missing hero, idempotency, rAF coalescing, Drawer override, and destroy cleanup', async () => {
    const toggle = new MockEl({ rect: rect(326, 696, 374, 744) });

    // No #hero.hl-hero => returns null without side effects
    await withMockBrowser(null, (ctx) => {
      const ctrl = initFloatingContactVisibility(toggle as unknown as HTMLElement);
      assert.equal(ctrl, null);
      assert.equal(ctx.win.listenerCount('scroll'), 0);
      assert.equal(ctx.ioRecords.length, 0);
    });

    const hero = new MockEl();
    const tab6 = new MockEl({ rect: rect(300, 680, 380, 720) });
    const heroNav = new MockEl({ rect: rect(0, 640, 390, 730) });
    hero.queryMap.set('.hl-hero-tab', [tab6]);
    hero.queryMap.set('.hl-hero-nav', [heroNav]);

    await withMockBrowser(hero, (ctx) => {
      const decisions: FloatingContactVisibilityDecision[] = [];
      let menuOpen = false;
      let focused = false;

      const ctrl = initFloatingContactVisibility(toggle as unknown as HTMLElement, {
        isMenuOpen: () => menuOpen,
        hasFocusInside: () => focused,
        onVisibilityChange: (d) => decisions.push(d),
      });
      assert.ok(ctrl);
      assert.equal(ctrl.getState().hiddenForHeroCollision, true);
      assert.equal(ctrl.getState().inert, true);
      assert.ok(decisions.length >= 1);
      assert.equal(decisions[decisions.length - 1].hiddenForHeroCollision, true);

      // Idempotent init returns exact same controller
      const ctrl2 = initFloatingContactVisibility(toggle as unknown as HTMLElement);
      assert.equal(ctrl2, ctrl);

      // Burst of scroll/resize/observer events coalesces into a single rAF
      tab6.boundingRect = rect(300, 100, 380, 140); // scrolled clear of toggle
      heroNav.boundingRect = rect(0, 80, 390, 150);
      ctx.win.dispatch('scroll');
      ctx.win.dispatch('resize');
      ctx.win.visualViewport.dispatch('scroll');
      ctx.ioRecords[0].trigger();
      assert.equal(ctx.win.pendingRafs, 1);

      ctx.win.flushRaf();
      assert.equal(ctx.win.pendingRafs, 0);
      assert.equal(ctrl.getState().hiddenForHeroCollision, false);
      assert.equal(ctrl.getState().visuallyHidden, false);

      // Move back into collision while menuOpen=true => stay visible
      tab6.boundingRect = rect(300, 680, 380, 720);
      heroNav.boundingRect = rect(0, 640, 390, 730);
      menuOpen = true;
      assert.equal(ctrl.recompute().visuallyHidden, false);

      // Closing menu recomputes and hides
      menuOpen = false;
      assert.equal(ctrl.recompute().hiddenForHeroCollision, true);

      // Focusing inside keeps visible
      focused = true;
      assert.equal(ctrl.recompute().visuallyHidden, false);

      // Opening Mobile Drawer overrides focus & menu & collision
      ctx.doc.documentElement.classList.add(MOBILE_DRAWER_OPEN_CLASS);
      ctx.moRecords[1].trigger();
      ctx.win.flushRaf();
      assert.equal(ctrl.getState().hiddenForDrawer, true);
      assert.equal(ctrl.getState().hiddenForHeroCollision, false);
      assert.equal(ctrl.getState().inert, true);

      // Closing Drawer restores Hero collision hide
      focused = false;
      ctx.doc.documentElement.classList.remove(MOBILE_DRAWER_OPEN_CLASS);
      ctx.moRecords[1].trigger();
      ctx.win.flushRaf();
      assert.equal(ctrl.getState().hiddenForHeroCollision, true);
      assert.equal(ctrl.getState().hiddenForDrawer, false);

      // Schedule a pending rAF and destroy => cancels rAF, removes listeners, disconnects observers
      ctx.win.dispatch('scroll');
      assert.equal(ctx.win.pendingRafs, 1);
      ctrl.destroy();
      assert.equal(ctx.win.pendingRafs, 0);
      assert.equal(ctx.win.listenerCount('scroll'), 0);
      assert.equal(ctx.win.listenerCount('resize'), 0);
      assert.equal(ctx.win.listenerCount('orientationchange'), 0);
      assert.equal(ctx.win.visualViewport.listenerCount('scroll'), 0);
      assert.equal(ctx.win.visualViewport.listenerCount('resize'), 0);
      assert.ok(ctx.ioRecords.every((r) => r.disconnected));
      assert.ok(ctx.roRecords.every((r) => r.disconnected));
      assert.ok(ctx.moRecords.every((r) => r.disconnected));
    });
  });

  await run('FloatingContact.tsx and mobile-drawer.css preserve wrapper geometry, fade timing, inert, and drawer priority', () => {
    const fcSource = fs.readFileSync(path.join(ROOT, 'components', 'FloatingContact.tsx'), 'utf8');
    const drawerCss = fs.readFileSync(path.join(ROOT, 'src', 'navigation', 'mobile-drawer.css'), 'utf8');

    assert.ok(fcSource.includes('initFloatingContactVisibility'), 'FloatingContact must wire visibility controller');
    assert.ok(fcSource.includes('fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[900] flex flex-col items-end max-w-[calc(100vw-2rem)] pointer-events-none'), 'wrapper must remain pointer-events-none');
    assert.ok(!fcSource.includes('pointer-events-auto"'), 'wrapper must never switch to pointer-events-auto');
    assert.ok(fcSource.includes('opacity-0 invisible pointer-events-none'), 'hidden toggle must preserve geometry via opacity/visibility/pointer-events');
    assert.ok(fcSource.includes('duration-200 motion-reduce:transition-none'), 'toggle must fade smoothly and respect reduced motion');
    assert.ok(fcSource.includes("toggleEl.setAttribute('inert', '')"), 'hidden toggle must set inert');
    assert.ok(fcSource.includes('aria-hidden={toggleHidden ? true : undefined}'), 'hidden toggle must set aria-hidden');
    assert.ok(fcSource.includes('tabIndex={toggleHidden ? -1 : undefined}'), 'hidden toggle must remove from tab order');
    assert.ok(!fcSource.includes("display: 'none'") && !fcSource.includes('hiddenForHero ? \'hidden\''), 'toggle must never use display: none');
    assert.ok(
      drawerCss.includes('html.hl-mobile-drawer-open #hailamec-floating-contact-root'),
      'mobile-drawer.css must retain Drawer priority rule for Floating Contact'
    );
  });

  await run('collectVisibleAboutProtectedRects protects pillar titles, descriptions, CTA links, and future pillar CTAs using line-box rects (Phase 12J.2-R1)', async () => {
    const mod = await import('./floating-contact-visibility');
    const about = new MockEl();
    const title = new MockEl({ rect: rect(36, 560, 354, 600) });
    const desc = new MockEl({ rect: rect(36, 610, 354, 730) });
    // Simulate wrapped text lines where the final line ends left of the toggle button
    (desc as unknown as { getClientRects: () => RectLike[] }).getClientRects = () => [
      rect(36, 610, 354, 640),
      rect(36, 644, 354, 674),
      rect(36, 678, 220, 708), // shorter last line
    ];
    const ctaLink = new MockEl({ rect: rect(40, 740, 310, 764) });
    const futurePillarCta = new MockEl({ rect: rect(36, 770, 210, 814) });
    const hiddenEl = new MockEl({
      rect: rect(320, 690, 380, 740),
      attrs: { 'aria-hidden': 'true' },
    });

    about.queryMap.set('.hl-about-pillar-title', [title]);
    about.queryMap.set('.hl-about-pillar-description', [desc]);
    about.queryMap.set('.about-cta-box a', [ctaLink, hiddenEl]);
    about.queryMap.set('.hl-about-pillar-cta', [futurePillarCta]);

    await withMockBrowser(null, () => {
      const rects = mod.collectVisibleAboutProtectedRects(about as unknown as Element);
      // 1 title + 3 description lines + 1 visible ctaLink + 1 futurePillarCta (hiddenEl skipped)
      assert.equal(rects.length, 6);
      assert.equal(mod.ABOUT_PROTECTED_SELECTORS.includes('.hl-about-pillar-title'), true);
      assert.equal(mod.ABOUT_PROTECTED_SELECTORS.includes('.hl-about-pillar-description'), true);
      assert.equal(mod.ABOUT_PROTECTED_SELECTORS.includes('.about-cta-box a'), true);
      assert.equal(mod.ABOUT_PROTECTED_SELECTORS.includes('.hl-about-pillar-cta'), true);

      // Mobile toggle at 390x760: bottom 16, right 16, size 48x48 -> (326, 696, 374, 744)
      const toggle = rect(326, 696, 374, 744);
      // Overlaps line 2 when scrolled near (644..674), does NOT overlap shorter line 3 (right=220)
      assert.equal(mod.rectsOverlapWithMargin(toggle, rects[3], 12), false);
      // Overlaps .about-cta-box a (right=310, gap to 326 = 16 > 12 => false; when top overlaps y=740 and right=320 => true)
      assert.equal(mod.rectsOverlapWithMargin(toggle, rect(40, 700, 320, 728), 12), true);
    });
  });

  await run('initFloatingContactVisibility protects English About Pillar 01 description on mobile without hiding across empty spacing (Phase 12J.2-R1)', async () => {
    const toggle = new MockEl({ rect: rect(326, 696, 374, 744) }); // 390x760 mobile bottom-right
    const hero = new MockEl();
    const about = new MockEl();
    const pillar1Desc = new MockEl({ rect: rect(36, 660, 354, 740) }); // overlaps toggle!
    about.queryMap.set('.hl-about-pillar-description', [pillar1Desc]);

    await withMockBrowser(hero, (ctx) => {
      const origQuery = ctx.doc.querySelector;
      ctx.doc.querySelector = (sel: string) => {
        if (sel === '#about.hl-about') return about;
        return origQuery.call(ctx.doc, sel);
      };

      const ctrl = initFloatingContactVisibility(toggle as unknown as HTMLElement);
      assert.ok(ctrl);
      // Overlapping Pillar 01 description => hidden & inert
      assert.equal(ctrl.getState().hiddenForHeroCollision, true);
      assert.equal(ctrl.getState().visuallyHidden, true);
      assert.equal(ctrl.getState().inert, true);

      // Scrolled to empty spacing above Pillar 02 (no element near toggle) => visible again!
      pillar1Desc.boundingRect = rect(36, 120, 354, 210);
      ctx.win.dispatch('scroll');
      ctx.win.flushRaf();
      assert.equal(ctrl.getState().hiddenForHeroCollision, false);
      assert.equal(ctrl.getState().visuallyHidden, false);

      // Opening Mobile Drawer still takes priority
      ctx.doc.documentElement.classList.add(MOBILE_DRAWER_OPEN_CLASS);
      ctx.moRecords[1].trigger();
      ctx.win.flushRaf();
      assert.equal(ctrl.getState().hiddenForDrawer, true);

      // Destroy disconnects all observers including aboutMo
      ctrl.destroy();
      assert.ok(ctx.ioRecords.every((r) => r.disconnected));
      assert.ok(ctx.roRecords.every((r) => r.disconnected));
      assert.ok(ctx.moRecords.every((r) => r.disconnected));
      assert.equal(ctx.moRecords.length, 3, 'Expected heroMo, htmlMo, and aboutMo');
    });
  });

  console.log(`\nALL ${passed} FLOATING CONTACT VISIBILITY TESTS PASSED`);
}

main().catch((err) => {
  console.error('FLOATING CONTACT VISIBILITY TEST FAILED:', err);
  process.exit(1);
});
