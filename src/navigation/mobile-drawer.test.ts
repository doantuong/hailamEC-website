import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildMobileDrawerInnerHtml,
  getMobileDrawerServices,
  initMobileDrawer,
  MOBILE_DRAWER_DIALOG_ID,
  MOBILE_DRAWER_OPEN_CLASS,
} from './mobile-drawer';
import {
  NAVIGATION_ABOUT_ITEMS,
  NAVIGATION_CTA_LABELS,
  NAVIGATION_KNOWLEDGE_ITEMS,
  NAVIGATION_MOBILE_LABELS,
  NAVIGATION_MOBILE_SERVICE_SLUGS,
  NAVIGATION_TOOL_ITEMS,
} from './navigation-data';
import type { MobileDrawerContactItem, NavigationLanguage } from './navigation-types';
import { ENABLED_SERVICE_PAGES } from '../services/registry';
import { CALCULATOR_SPECS } from '../engineering/formulas';

const ROOT = process.cwd();

function test(name: string, fn: () => void | Promise<void>): Promise<void> {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`PASS: ${name}`);
    });
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

class MockClassList {
  private set = new Set<string>();
  add(...tokens: string[]) {
    tokens.forEach((t) => this.set.add(t));
  }
  remove(...tokens: string[]) {
    tokens.forEach((t) => this.set.delete(t));
  }
  contains(t: string) {
    return this.set.has(t);
  }
  toggle(t: string, force?: boolean) {
    if (force === undefined) {
      if (this.set.has(t)) {
        this.set.delete(t);
        return false;
      }
      this.set.add(t);
      return true;
    }
    if (force) this.set.add(t);
    else this.set.delete(t);
    return force;
  }
}

class MockEventTarget {
  private listeners = new Map<string, Array<(e: unknown) => void>>();
  addEventListener(type: string, fn: (e: unknown) => void) {
    const list = this.listeners.get(type) ?? [];
    list.push(fn);
    this.listeners.set(type, list);
  }
  removeEventListener(type: string, fn: (e: unknown) => void) {
    const list = this.listeners.get(type);
    if (!list) return;
    this.listeners.set(
      type,
      list.filter((f) => f !== fn)
    );
  }
  dispatchEvent(evt: { type: string; [key: string]: unknown }) {
    const list = [...(this.listeners.get(evt.type) ?? [])];
    for (const fn of list) {
      fn(evt);
    }
    return true;
  }
  listenerCount(type: string): number {
    return (this.listeners.get(type) ?? []).length;
  }
}

class MockEl extends MockEventTarget {
  tagName: string;
  id = '';
  className = '';
  classList = new MockClassList();
  attrs = new Map<string, string>();
  style: Record<string, string> = {};
  children: MockEl[] = [];
  parentNode: MockEl | null = null;
  focused = false;
  innerHTML = '';
  scrolledIntoView = false;
  showModalCalls = 0;
  closeCalls = 0;

  constructor(tagName: string, attrs: Record<string, string> = {}) {
    super();
    this.tagName = tagName.toUpperCase();
    for (const [k, v] of Object.entries(attrs)) {
      this.attrs.set(k, v);
      if (k === 'id') this.id = v;
    }
  }
  appendChild(child: MockEl) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }
  removeChild(child: MockEl) {
    this.children = this.children.filter((c) => c !== child);
    child.parentNode = null;
    return child;
  }
  getAttribute(k: string) {
    return this.attrs.has(k) ? this.attrs.get(k)! : null;
  }
  setAttribute(k: string, v: string) {
    this.attrs.set(k, v);
    if (k === 'id') this.id = v;
  }
  removeAttribute(k: string) {
    this.attrs.delete(k);
  }
  hasAttribute(k: string) {
    return this.attrs.has(k);
  }
  focus() {
    this.focused = true;
  }
  scrollIntoView() {
    this.scrolledIntoView = true;
  }
  showModal() {
    this.showModalCalls += 1;
    this.setAttribute('open', '');
  }
  close() {
    this.closeCalls += 1;
    this.removeAttribute('open');
  }
  querySelectorAll(sel: string): MockEl[] {
    const out: MockEl[] = [];
    const visit = (node: MockEl) => {
      for (const child of node.children) {
        const matches =
          (sel === '[data-hl-md-close]' && child.hasAttribute('data-hl-md-close')) ||
          (sel === '[data-hl-md-accordion]' && child.hasAttribute('data-hl-md-accordion')) ||
          (sel === 'a' && child.tagName === 'A') ||
          (sel.startsWith('#') && child.id === sel.slice(1));
        if (matches) out.push(child);
        visit(child);
      }
    };
    visit(this);
    return out;
  }
  querySelector(sel: string): MockEl | null {
    return this.querySelectorAll(sel)[0] ?? null;
  }
}

const SAMPLE_CONTACT_VI: readonly MobileDrawerContactItem[] = [
  { kind: 'phone', label: '(+84) 364 518 980', href: 'tel:+84364518980' },
  { kind: 'email', label: 'info@hailamec.com', href: 'mailto:info@hailamec.com' },
  { kind: 'hours', label: 'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)' },
  { kind: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@hailam.ec', external: true },
  {
    kind: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61580355839912',
    external: true,
  },
];

async function withMockDom(
  fn: (ctx: {
    toggleBtn: MockEl;
    legacyNav: MockEl;
    dialog: MockEl;
    closeBtn: MockEl;
    accordions: Record<string, { trigger: MockEl; panel: MockEl }>;
    contactAnchorLink: MockEl;
    contactSection: MockEl;
    body: MockEl;
    docEl: MockEl;
    scrollHistory: number[];
    setScrollY: (y: number) => void;
    triggerDesktopResize: (matches: boolean) => void;
    flushTimers: () => void;
    timerCount: () => number;
  }) => void | Promise<void>
) {
  const docEl = new MockEl('html');
  const body = new MockEl('body');
  const toggleBtn = body.appendChild(
    new MockEl('button', {
      class: 'mobile-menu-toggle',
      'aria-expanded': 'false',
      'aria-controls': 'primary-navigation',
      'aria-label': 'Mở menu điều hướng',
    })
  );
  const legacyNav = body.appendChild(new MockEl('nav', { id: 'primary-navigation' }));
  const contactSection = body.appendChild(new MockEl('section', { id: 'contact' }));

  const dialog = body.appendChild(
    new MockEl('dialog', {
      id: MOBILE_DRAWER_DIALOG_ID,
      class: 'hl-mobile-drawer',
      'aria-modal': 'true',
    })
  );
  const closeBtn = dialog.appendChild(new MockEl('button', { 'data-hl-md-close': '' }));
  const accordions: Record<string, { trigger: MockEl; panel: MockEl }> = {};
  for (const id of ['about', 'services', 'knowledge', 'tools']) {
    const panelId = `hl-md-panel-${id}`;
    const trigger = dialog.appendChild(
      new MockEl('button', {
        'data-hl-md-accordion': id,
        'aria-expanded': 'false',
        'aria-controls': panelId,
      })
    );
    const panel = dialog.appendChild(new MockEl('div', { id: panelId, hidden: '', inert: '' }));
    accordions[id] = { trigger, panel };
  }
  const contactAnchorLink = dialog.appendChild(new MockEl('a', { href: '#contact' }));

  const byId = new Map<string, MockEl>([
    ['primary-navigation', legacyNav],
    ['contact', contactSection],
    [MOBILE_DRAWER_DIALOG_ID, dialog],
  ]);

  let currentScrollY = 420;
  const scrollHistory: number[] = [];
  let nextTimerId = 1;
  const timers = new Map<number, () => void>();
  let mqlListener: ((e: { matches: boolean }) => void) | null = null;

  const doc = {
    body,
    documentElement: docEl,
    getElementById: (id: string) => byId.get(id) ?? null,
    createElement: (tag: string) => new MockEl(tag),
    querySelector: (sel: string) => {
      if (sel === '.mobile-menu-toggle') return toggleBtn;
      if (sel === '.hl-topbar, .top-bar') return null;
      return null;
    },
  };

  const win = {
    get scrollY() {
      return currentScrollY;
    },
    location: { pathname: '/vi/', hash: '' },
    history: {
      pushState(_data: unknown, _unused: string, url?: string) {
        if (typeof url === 'string') win.location.hash = url;
      },
    },
    scrollTo(xOrOpts: number | { top?: number }, y?: number) {
      const next = typeof xOrOpts === 'number' ? y ?? 0 : xOrOpts.top ?? 0;
      currentScrollY = next;
      scrollHistory.push(next);
    },
    setTimeout(cb: () => void) {
      const id = nextTimerId++;
      timers.set(id, cb);
      return id;
    },
    clearTimeout(id: number) {
      timers.delete(id);
    },
    requestAnimationFrame(cb: (ts: number) => void) {
      const id = nextTimerId++;
      timers.set(id, () => cb(0));
      return id;
    },
    cancelAnimationFrame(id: number) {
      timers.delete(id);
    },
    matchMedia(query: string) {
      if (query.includes('prefers-reduced-motion')) {
        return { matches: false, addEventListener() {}, removeEventListener() {} };
      }
      return {
        matches: false,
        addEventListener(_type: string, cb: (e: { matches: boolean }) => void) {
          mqlListener = cb;
        },
        removeEventListener() {
          mqlListener = null;
        },
      };
    },
  };

  const prevWindow = (globalThis as Record<string, unknown>).window;
  const prevDocument = (globalThis as Record<string, unknown>).document;
  (globalThis as Record<string, unknown>).window = win;
  (globalThis as Record<string, unknown>).document = doc;

  const flushTimers = () => {
    const entries = [...timers.entries()];
    timers.clear();
    entries.forEach(([, cb]) => cb());
  };

  try {
    await fn({
      toggleBtn,
      legacyNav,
      dialog,
      closeBtn,
      accordions,
      contactAnchorLink,
      contactSection,
      body,
      docEl,
      scrollHistory,
      setScrollY: (y) => {
        currentScrollY = y;
      },
      triggerDesktopResize: (matches) => {
        mqlListener?.({ matches });
      },
      flushTimers,
      timerCount: () => timers.size,
    });
  } finally {
    (globalThis as Record<string, unknown>).window = prevWindow;
    (globalThis as Record<string, unknown>).document = prevDocument;
  }
}

async function main() {
  let passed = 0;
  const run = async (name: string, fn: () => void | Promise<void>) => {
    await test(name, fn);
    passed += 1;
  };

  await run('mobile drawer services preserve exact 6-service order with I&C first and no equipment-supply', () => {
    const services = getMobileDrawerServices();
    assert.deepEqual(
      services.map((s) => s.slug),
      NAVIGATION_MOBILE_SERVICE_SLUGS
    );
    assert.equal(services.length, 6);
    assert.equal(services[0].slug, 'instrumentation-control');
    assert.equal(services[1].slug, 'industrial-automation');
    assert.equal(services[2].slug, 'industrial-electrical');
    assert.equal(services[3].slug, 'environmental-monitoring');
    assert.equal(services[4].slug, 'engineering-outsourcing');
    assert.equal(services[5].slug, 'commissioning-troubleshooting');

    const registrySlugs = new Set(ENABLED_SERVICE_PAGES.map((s) => s.slug));
    services.forEach((s) => assert.ok(registrySlugs.has(s.slug)));
    assert.ok(!services.some((s) => (s.slug as string) === 'equipment-supply'));
  });

  await run('drawer markup VI & EN contain all 7 sections, 6 services, 5 tools, knowledge routes, contact info, CTA, and zero leaks or duplicate IDs', () => {
    const langs: NavigationLanguage[] = ['vi', 'en'];
    for (const lang of langs) {
      const contactItems: readonly MobileDrawerContactItem[] =
        lang === 'en'
          ? SAMPLE_CONTACT_VI.map((c) =>
              c.kind === 'hours'
                ? { ...c, label: 'Working Hours: Mon - Sat (8:00 - 17:00)' }
                : c
            )
          : SAMPLE_CONTACT_VI;
      const html = buildMobileDrawerInnerHtml(lang, contactItems, '/');
      const labels = NAVIGATION_MOBILE_LABELS[lang];

      // 7 primary menu items
      for (const expected of [
        labels.home,
        labels.about,
        labels.services,
        labels.capabilities,
        labels.knowledge,
        labels.tools,
        labels.contact,
      ]) {
        assert.ok(html.includes(escapeHtml(expected)), `${lang} drawer missing label ${expected}`);
      }

      // About links
      for (const item of NAVIGATION_ABOUT_ITEMS) {
        assert.ok(html.includes(`href="${item.href}"`), `${lang} drawer missing about link ${item.href}`);
      }

      // 6 Services in exact order
      const slugsInOrder = Array.from(
        html.matchAll(/data-hl-md-service-slug="([^"]+)"/g),
        (m) => m[1]
      );
      assert.deepEqual(slugsInOrder, NAVIGATION_MOBILE_SERVICE_SLUGS);
      for (const slug of slugsInOrder) {
        assert.ok(html.includes(`href="/${lang}/services/${slug}/"`));
      }
      assert.ok(html.includes(escapeHtml(labels.exploreAllServices)));

      // 5 Tools + all tools footer link
      assert.equal(NAVIGATION_TOOL_ITEMS.length, 5);
      for (const calc of CALCULATOR_SPECS) {
        assert.ok(html.includes(`href="/${lang}/tools/${calc.slug}/"`));
      }
      assert.ok(html.includes(`href="/${lang}/tools/"`));

      // Knowledge routing
      for (const item of NAVIGATION_KNOWLEDGE_ITEMS) {
        assert.ok(html.includes(`href="${item.href.replace(/\{lang\}/g, lang)}"`));
      }

      // Contact info reused verbatim
      assert.ok(html.includes(escapeHtml(labels.contactHeading)));
      assert.ok(html.includes('href="tel:+84364518980"'));
      assert.ok(html.includes('href="mailto:info@hailamec.com"'));
      assert.ok(html.includes('https://www.tiktok.com/@hailam.ec'));
      assert.ok(html.includes('https://www.facebook.com/profile.php?id=61580355839912'));
      assert.ok(!html.includes('<iframe'), 'drawer must not embed social iframes');

      // Bottom RFQ CTA
      assert.ok(html.includes('class="hl-mobile-drawer__cta"'));
      assert.ok(html.includes(escapeHtml(NAVIGATION_CTA_LABELS[lang])));

      // No duplicate IDs, no duplicate language switcher, no unpublished project or video leaks
      const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
      assert.equal(ids.length, new Set(ids).size, `${lang} drawer must not have duplicate IDs`);
      assert.ok(!html.includes('id="lang-vi"') && !html.includes('id="lang-en"'));
      assert.ok(!html.includes('id="primary-navigation"'));
      assert.ok(!html.includes('/vi/projects/') && !html.includes('/en/projects/'));
      assert.ok(!html.includes('ready_for_review'));
    }
  });

  await run('controller handles init idempotency, open/close, scroll lock, Escape, backdrop click, and focus restoration', async () => {
    await withMockDom(async (ctx) => {
      const ctrl = initMobileDrawer(ctx.toggleBtn as unknown as HTMLButtonElement, {
        lang: 'vi',
        baseUrl: '/',
      });
      assert.ok(ctrl);
      assert.equal(
        initMobileDrawer(ctx.toggleBtn as unknown as HTMLButtonElement, { lang: 'vi' }),
        ctrl
      );
      assert.equal(ctx.toggleBtn.getAttribute('aria-controls'), MOBILE_DRAWER_DIALOG_ID);
      assert.equal(ctx.legacyNav.getAttribute('data-hl-legacy-nav-superseded'), 'true');
      assert.equal(ctrl.isOpen(), false);

      // Open drawer -> locks body scroll, opens dialog modal, focuses close button
      ctrl.open();
      assert.equal(ctrl.isOpen(), true);
      assert.equal(ctx.toggleBtn.getAttribute('aria-expanded'), 'true');
      assert.equal(ctx.dialog.showModalCalls, 1);
      assert.equal(ctx.closeBtn.focused, true);
      assert.equal(ctx.body.style.position, 'fixed');
      assert.equal(ctx.body.style.top, '-420px');
      assert.ok(ctx.docEl.classList.contains(MOBILE_DRAWER_OPEN_CLASS));
      ctx.flushTimers();
      assert.ok(ctx.dialog.classList.contains('is-open'));

      // Close via close button -> restores scroll position & focus to hamburger
      ctx.toggleBtn.focused = false;
      ctx.closeBtn.dispatchEvent({ type: 'click', preventDefault() {} });
      assert.equal(ctrl.isOpen(), false);
      assert.equal(ctx.toggleBtn.getAttribute('aria-expanded'), 'false');
      ctx.flushTimers();
      assert.equal(ctx.dialog.closeCalls, 1);
      assert.equal(ctx.body.style.position, '');
      assert.ok(!ctx.docEl.classList.contains(MOBILE_DRAWER_OPEN_CLASS));
      assert.equal(ctx.scrollHistory[ctx.scrollHistory.length - 1], 420);
      assert.equal(ctx.toggleBtn.focused, true);

      // Re-open mid-close animation must preserve savedScrollY (no 0px overwrite!)
      ctx.setScrollY(680);
      ctrl.open();
      ctx.flushTimers();
      ctx.closeBtn.dispatchEvent({ type: 'click', preventDefault() {} });
      ctx.setScrollY(0); // Simulate fixed body reporting 0 while closing
      ctrl.open();
      ctx.flushTimers();
      assert.equal(ctx.body.style.top, '-680px');

      // Escape (native dialog cancel) closes and restores focus
      ctx.toggleBtn.focused = false;
      ctx.dialog.dispatchEvent({ type: 'cancel', preventDefault() {} });
      ctx.flushTimers();
      assert.equal(ctrl.isOpen(), false);
      assert.equal(ctx.toggleBtn.focused, true);

      // Backdrop click (target === dialog) closes without forcing focus onto hamburger
      ctrl.open();
      ctx.flushTimers();
      ctx.toggleBtn.focused = false;
      ctx.dialog.dispatchEvent({ type: 'click', target: ctx.dialog });
      ctx.flushTimers();
      assert.equal(ctrl.isOpen(), false);
      assert.equal(ctx.toggleBtn.focused, false);

      ctrl.destroy();
    });
  });

  await run('accordion opens only one panel at a time and keeps closed panels hidden/inert', async () => {
    await withMockDom(async (ctx) => {
      const ctrl = initMobileDrawer(ctx.toggleBtn as unknown as HTMLButtonElement, { lang: 'vi' });
      assert.ok(ctrl);

      ctrl.open();
      ctx.flushTimers();

      // Open Services
      ctx.accordions.services.trigger.dispatchEvent({ type: 'click', preventDefault() {} });
      ctx.flushTimers();
      assert.equal(ctrl.getOpenAccordionId(), 'services');
      assert.equal(ctx.accordions.services.trigger.getAttribute('aria-expanded'), 'true');
      assert.ok(!ctx.accordions.services.panel.hasAttribute('hidden'));
      assert.ok(!ctx.accordions.services.panel.hasAttribute('inert'));
      assert.ok(ctx.accordions.services.panel.classList.contains('is-expanded'));

      // Open Tools -> closes Services immediately
      ctx.accordions.tools.trigger.dispatchEvent({ type: 'click', preventDefault() {} });
      ctx.flushTimers();
      assert.equal(ctrl.getOpenAccordionId(), 'tools');
      assert.equal(ctx.accordions.services.trigger.getAttribute('aria-expanded'), 'false');
      assert.ok(ctx.accordions.services.panel.hasAttribute('hidden'));
      assert.ok(ctx.accordions.services.panel.hasAttribute('inert'));
      assert.equal(ctx.accordions.tools.trigger.getAttribute('aria-expanded'), 'true');

      // Toggle Tools again -> closes all
      ctx.accordions.tools.trigger.dispatchEvent({ type: 'click', preventDefault() {} });
      ctx.flushTimers();
      assert.equal(ctrl.getOpenAccordionId(), null);
      assert.ok(ctx.accordions.tools.panel.hasAttribute('hidden'));

      ctrl.destroy();
    });
  });

  await run('in-page anchor navigation unlocks scroll without pulling back to old scrollY; resize to desktop closes drawer cleanly; destroy cleans up', async () => {
    await withMockDom(async (ctx) => {
      const ctrl = initMobileDrawer(ctx.toggleBtn as unknown as HTMLButtonElement, { lang: 'en' });
      assert.ok(ctrl);

      ctrl.open();
      ctx.flushTimers();
      const beforeAnchorScrolls = ctx.scrollHistory.length;
      ctx.contactAnchorLink.dispatchEvent({ type: 'click', preventDefault() {} });
      assert.equal(ctrl.isOpen(), false);
      assert.equal(ctx.body.style.position, '');
      assert.ok(!ctx.docEl.classList.contains(MOBILE_DRAWER_OPEN_CLASS));
      assert.equal(ctx.contactSection.scrolledIntoView, true);
      assert.equal(ctx.scrollHistory.length, beforeAnchorScrolls, 'anchor navigation must not restore old scrollY');

      // Resize mobile -> desktop closes drawer
      ctrl.open();
      ctx.flushTimers();
      ctx.toggleBtn.focused = false;
      ctx.triggerDesktopResize(true);
      assert.equal(ctrl.isOpen(), false);
      assert.equal(ctx.body.style.position, '');
      assert.equal(ctx.toggleBtn.focused, false);

      // Cleanup removes listeners, timers, and restores original aria-controls
      ctrl.destroy();
      assert.equal(ctx.timerCount(), 0);
      assert.equal(ctx.toggleBtn.listenerCount('click'), 0);
      assert.equal(ctx.dialog.listenerCount('cancel'), 0);
      assert.equal(ctx.toggleBtn.getAttribute('aria-controls'), 'primary-navigation');
      assert.equal(ctx.legacyNav.hasAttribute('data-hl-legacy-nav-superseded'), false);
    });
  });

  await run('mobile-drawer.css and host pages satisfy Phase 12I.4.2 scope, design tokens, Hero regression, and legacy replacement checks', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src', 'navigation', 'mobile-drawer.css'), 'utf8');
    assert.ok(css.includes('width: min(90vw, 420px);'));
    assert.ok(css.includes('height: 100dvh;'));
    assert.ok(css.includes('grid-template-rows: auto minmax(0, 1fr) auto;'));
    assert.ok(css.includes('rgba(15, 36, 32, 0.48)'));
    assert.ok(css.includes('env(safe-area-inset-top'));
    assert.ok(css.includes('env(safe-area-inset-bottom'));
    assert.ok(css.includes('grid-template-rows: 0fr;'));
    assert.ok(css.includes('grid-template-rows: 1fr;'));
    assert.ok(css.includes('html.hl-mobile-drawer-open #hailamec-floating-contact-root'));
    assert.ok(css.includes('@media (min-width: 1200px)'));
    assert.ok(css.includes('@media (max-width: 359px)'));
    assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
    assert.ok(!/(^|\n)\s*(header|nav|button|dialog|ul|a|svg|\*|html|body)\s*[,{]/m.test(css));

    const entry = fs.readFileSync(path.join(ROOT, 'index.tsx'), 'utf8');
    assert.ok(!entry.includes("import './src/hero/hero-slider.css';"), 'index.tsx must not duplicate hero-slider.css import');
    assert.ok(!entry.includes("import './src/navigation/navigation.css';"), 'index.tsx must not duplicate navigation.css import');
    assert.ok(!entry.includes("import './src/navigation/mobile-drawer.css';"), 'index.tsx must not duplicate mobile-drawer.css import');
    assert.ok(entry.includes('initMobileDrawer('));
    assert.ok(!entry.includes('function initMobileNavigation()'));
    assert.ok(!entry.includes('initMobileNavigation();'));

    // Host pages preserve byte parity, exact stylesheet order in <head>, Hero Slider, language switcher, and noscript fallback
    const expectedStylesheets = [
      '/index.css',
      '/src/hero/hero-slider.css',
      '/src/navigation/navigation.css',
      '/src/navigation/mobile-drawer.css',
    ];
    const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const viHtml = fs.readFileSync(path.join(ROOT, 'vi', 'index.html'), 'utf8');
    const enHtml = fs.readFileSync(path.join(ROOT, 'en', 'index.html'), 'utf8');
    assert.equal(rootHtml, viHtml);
    for (const html of [rootHtml, viHtml, enHtml]) {
      const headEnd = html.indexOf('</head>');
      assert.ok(headEnd !== -1, 'missing </head>');
      const head = html.slice(0, headEnd);
      const hrefs = Array.from(
        head.matchAll(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>/g),
        (m) => m[1]
      );
      assert.deepEqual(hrefs, expectedStylesheets, 'stylesheet links in <head> must match exact Phase 12J.3-R1 order');
      assert.equal((html.match(/data-hl-hero-slide=/g) ?? []).length, 6);
      assert.ok(!html.includes('hl-hero-progress'));
      assert.ok(html.includes('<noscript><style>'));
      assert.equal((html.match(/id="lang-vi"/g) ?? []).length, 1);
      assert.equal((html.match(/id="lang-en"/g) ?? []).length, 1);
    }
  });

  await run('Phase 12J.3-R2 noscript mobile navigation fallback wraps cleanly inside <noscript> only and keeps 7 fallback links', () => {
    const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const viHtml = fs.readFileSync(path.join(ROOT, 'vi', 'index.html'), 'utf8');
    const enHtml = fs.readFileSync(path.join(ROOT, 'en', 'index.html'), 'utf8');
    assert.equal(rootHtml, viHtml, 'index.html and vi/index.html must remain byte-for-byte identical');

    const expectedStylesheets = [
      '/index.css',
      '/src/hero/hero-slider.css',
      '/src/navigation/navigation.css',
      '/src/navigation/mobile-drawer.css',
    ];

    for (const [label, html] of [
      ['index.html', rootHtml],
      ['vi/index.html', viHtml],
      ['en/index.html', enHtml],
    ] as const) {
      // 1. Preserve 4 head stylesheets in exact order
      const head = html.slice(0, html.indexOf('</head>'));
      const hrefs = Array.from(
        head.matchAll(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>/g),
        (m) => m[1]
      );
      assert.deepEqual(hrefs, expectedStylesheets, `${label}: <head> stylesheet order changed`);

      // 2. Extract <noscript><style>...</style></noscript> block and confirm new rules exist inside it
      const noscriptMatches = [...html.matchAll(/<noscript><style>([\s\S]*?)<\/style><\/noscript>/g)];
      assert.equal(noscriptMatches.length, 1, `${label}: expected exactly 1 <noscript><style> block`);
      const nsCss = noscriptMatches[0][1];
      assert.ok(nsCss.includes('@media (max-width: 1199px)'), `${label}: noscript must scope rules to max-width: 1199px`);
      assert.match(
        nsCss,
        /\.hl-site-header\s+\.header-controls\.hl-nav-actions\s*\{\s*display:\s*contents\s*!important\s*;?\s*\}/,
        `${label}: noscript missing display:contents unwrap rule for .header-controls.hl-nav-actions`
      );
      const navRuleMatch = nsCss.match(/\.hl-site-header\s+#primary-navigation\.main-nav\s*\{([^}]*)\}/);
      assert.ok(navRuleMatch, `${label}: noscript missing #primary-navigation.main-nav wrap rule`);
      const navRule = navRuleMatch[1];
      for (const decl of [
        'flex:0 0 100%',
        'flex-wrap:wrap!important',
        'justify-content:flex-start',
        'max-height:none',
        'visibility:visible',
        'opacity:1',
        'pointer-events:auto',
        'transform:none',
      ]) {
        assert.ok(
          navRule.replace(/\s+/g, '').includes(decl.replace(/\s+/g, '')),
          `${label}: noscript #primary-navigation.main-nav missing ${decl}`
        );
      }
      assert.doesNotMatch(nsCss, /overflow-x\s*:\s*(?:hidden|clip)/i, `${label}: noscript must not mask overflow`);

      // 3. Ensure new rules do NOT appear outside <noscript> in the HTML document
      const withoutNoscript = html.replace(/<noscript><style>[\s\S]*?<\/style><\/noscript>/g, '');
      assert.ok(
        !withoutNoscript.includes('.hl-site-header .header-controls.hl-nav-actions'),
        `${label}: noscript unwrap rule leaked outside <noscript>`
      );
      assert.ok(
        !withoutNoscript.includes('.hl-site-header #primary-navigation.main-nav'),
        `${label}: noscript nav wrap rule leaked outside <noscript>`
      );

      // 4. Confirm all 7 fallback navigation links remain inside #primary-navigation
      const navMatch = html.match(/<nav id="primary-navigation"[^>]*>([\s\S]*?)<\/nav>/);
      assert.ok(navMatch, `${label}: missing #primary-navigation`);
      const links = [...navMatch[1].matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(links.length, 7, `${label}: expected exactly 7 fallback navigation links`);
    }

    // 5. Ensure new noscript-only rules never leak into active CSS files or override Hero R2
    for (const relCss of ['index.css', 'src/navigation/navigation.css', 'src/navigation/mobile-drawer.css']) {
      const activeCss = fs.readFileSync(path.join(ROOT, relCss), 'utf8');
      assert.ok(
        !activeCss.includes('display: contents !important') && !activeCss.includes('display:contents!important'),
        `${relCss}: must not contain noscript display:contents!important override`
      );
      assert.ok(
        !activeCss.includes('#primary-navigation.main-nav'),
        `${relCss}: must not contain noscript #primary-navigation.main-nav rule`
      );
    }

    const heroCss = fs.readFileSync(path.join(ROOT, 'src', 'hero', 'hero-slider.css'), 'utf8');
    assert.match(
      heroCss,
      /\[data-hl-hero-toggle\]\s+svg,\s*\[data-hl-hero-toggle\]\s+svg\s+\*\s*\{\s*pointer-events:\s*none;\s*\}/,
      'Hero Phase 12J.2-R2 SVG pointer-events rule must remain intact'
    );
  });

  console.log(`\nALL ${passed} MOBILE DRAWER TESTS PASSED`);
}

main().catch((err) => {
  console.error('MOBILE DRAWER TEST FAILED:', err);
  process.exit(1);
});
