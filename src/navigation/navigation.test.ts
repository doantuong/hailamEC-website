import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  NAVIGATION_ABOUT_ITEMS,
  NAVIGATION_CTA_LABELS,
  NAVIGATION_DESKTOP_BREAKPOINT_PX,
  NAVIGATION_DROPDOWNS,
  NAVIGATION_HOVER_CLOSE_DELAY_MS,
  NAVIGATION_HOVER_OPEN_DELAY_MS,
  NAVIGATION_KNOWLEDGE_ITEMS,
  NAVIGATION_PRIMARY_ITEMS,
  NAVIGATION_SERVICES_FLAT,
  NAVIGATION_SERVICE_GROUPS,
  NAVIGATION_TOOL_ITEMS,
} from './navigation-data';
import {
  buildKnowledgeHref,
  buildServiceHref,
  buildToolHref,
  isInternalSafeHref,
  resolveNavigationHref,
} from './navigation-links';
import { initDesktopNavigation } from './navigation-controller';
import type { NavigationLanguage } from './navigation-types';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import { ENABLED_SERVICE_PAGES } from '../services/registry';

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
  add(t: string) {
    this.set.add(t);
  }
  remove(t: string) {
    this.set.delete(t);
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
  classList = new MockClassList();
  attrs = new Map<string, string>();
  children: MockEl[] = [];
  parent: MockEl | null = null;
  focused = false;

  constructor(tagName: string, classes: string[] = [], attrs: Record<string, string> = {}) {
    super();
    this.tagName = tagName.toUpperCase();
    classes.forEach((c) => this.classList.add(c));
    for (const [k, v] of Object.entries(attrs)) {
      this.attrs.set(k, v);
      if (k === 'id') this.id = v;
    }
  }
  append(child: MockEl) {
    child.parent = this;
    this.children.push(child);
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
  closest(sel: string): MockEl | null {
    if (sel.startsWith('.')) {
      let cur: MockEl | null = this;
      while (cur) {
        if (cur.classList.contains(sel.slice(1))) return cur;
        cur = cur.parent;
      }
    }
    return null;
  }
  contains(target: unknown): boolean {
    if (target === this) return true;
    return this.children.some((c) => c.contains(target));
  }
  focus() {
    this.focused = true;
  }
  querySelectorAll(sel: string): MockEl[] {
    const out: MockEl[] = [];
    const visit = (node: MockEl) => {
      for (const child of node.children) {
        if (
          (sel === '.hl-nav-desktop' && child.classList.contains('hl-nav-desktop')) ||
          (sel === '[data-hl-nav-trigger]' && child.hasAttribute('data-hl-nav-trigger')) ||
          (sel === 'a' && child.tagName === 'A')
        ) {
          out.push(child);
        }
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

async function runWithMockNav(
  fn: (ctx: {
    header: MockEl;
    triggers: Record<string, MockEl>;
    panels: Record<string, MockEl>;
    items: Record<string, MockEl>;
    doc: MockEventTarget & { activeElement: unknown; getElementById: (id: string) => MockEl | null };
    timers: Map<number, { cb: () => void; delay: number }>;
    runTimerByDelay: (delay: number) => boolean;
  }) => void | Promise<void>
) {
  const header = new MockEl('header', ['site-header', 'hl-site-header']);
  const nav = header.append(new MockEl('nav', ['hl-nav-desktop']));
  const triggers: Record<string, MockEl> = {};
  const panels: Record<string, MockEl> = {};
  const items: Record<string, MockEl> = {};
  const byId = new Map<string, MockEl>();

  for (const id of ['about', 'services', 'knowledge', 'tools'] as const) {
    const dd = NAVIGATION_DROPDOWNS[id];
    const item = nav.append(new MockEl('div', ['hl-nav-item']));
    const trigger = item.append(
      new MockEl('button', ['hl-nav-trigger'], {
        'data-hl-nav-trigger': id,
        'aria-expanded': 'false',
        'aria-controls': dd.panelId,
      })
    );
    const panel = item.append(
      new MockEl('div', ['hl-dropdown-panel'], {
        id: dd.panelId,
        hidden: '',
        inert: '',
      })
    );
    panel.append(new MockEl('a', [], { href: '#contact' }));
    byId.set(dd.panelId, panel);
    items[id] = item;
    triggers[id] = trigger;
    panels[id] = panel;
  }

  let nextId = 1;
  const timers = new Map<number, { cb: () => void; delay: number }>();
  const doc = Object.assign(new MockEventTarget(), {
    activeElement: null as unknown,
    getElementById: (id: string) => byId.get(id) ?? null,
  });
  const win = Object.assign(new MockEventTarget(), {
    scrollY: 0,
    setTimeout(cb: () => void, delay = 0) {
      const id = nextId++;
      timers.set(id, { cb, delay });
      return id;
    },
    clearTimeout(id: number) {
      timers.delete(id);
    },
    matchMedia() {
      return {
        matches: true,
        addEventListener() {},
        removeEventListener() {},
      };
    },
  });

  const prevWindow = (globalThis as Record<string, unknown>).window;
  const prevDocument = (globalThis as Record<string, unknown>).document;
  (globalThis as Record<string, unknown>).window = win;
  (globalThis as Record<string, unknown>).document = doc;

  const runTimerByDelay = (delay: number): boolean => {
    for (const [id, entry] of timers.entries()) {
      if (entry.delay === delay) {
        timers.delete(id);
        entry.cb();
        return true;
      }
    }
    return false;
  };

  try {
    await fn({ header, triggers, panels, items, doc, timers, runTimerByDelay });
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

  await run('navigation data has 6 canonical service slugs with I&C first and no equipment-supply', () => {
    assert.equal(NAVIGATION_DESKTOP_BREAKPOINT_PX, 1200);
    assert.equal(NAVIGATION_HOVER_OPEN_DELAY_MS, 150);
    assert.equal(NAVIGATION_HOVER_CLOSE_DELAY_MS, 250);
    assert.equal(NAVIGATION_SERVICE_GROUPS.length, 3);
    NAVIGATION_SERVICE_GROUPS.forEach((g) => assert.equal(g.items.length, 2));
    assert.equal(NAVIGATION_SERVICES_FLAT.length, 6);
    assert.equal(NAVIGATION_SERVICES_FLAT[0].slug, 'instrumentation-control');
    assert.ok(!NAVIGATION_SERVICES_FLAT.some((s) => (s.slug as string) === 'equipment-supply'));

    const registrySlugs = new Set(ENABLED_SERVICE_PAGES.map((s) => s.slug));
    for (const item of NAVIGATION_SERVICES_FLAT) {
      assert.ok(registrySlugs.has(item.slug), `Slug missing in service registry: ${item.slug}`);
      assert.ok(isInternalSafeHref(buildServiceHref('vi', item.slug)));
      assert.ok(fs.existsSync(path.join(ROOT, 'vi', 'services', item.slug, 'index.html')));
      assert.ok(fs.existsSync(path.join(ROOT, 'en', 'services', item.slug, 'index.html')));
    }
  });

  await run('navigation data maps all 5 engineering tools and verified Knowledge query routes', () => {
    assert.equal(NAVIGATION_TOOL_ITEMS.length, 5);
    const calcSlugs = CALCULATOR_SPECS.map((c) => c.slug);
    for (const slug of calcSlugs) {
      const hrefVi = buildToolHref('vi', slug);
      const hrefEn = buildToolHref('en', slug);
      assert.ok(NAVIGATION_TOOL_ITEMS.some((item) => resolveNavigationHref(item.href, 'vi') === hrefVi));
      assert.ok(fs.existsSync(path.join(ROOT, 'vi', 'tools', slug, 'index.html')));
      assert.ok(fs.existsSync(path.join(ROOT, 'en', 'tools', slug, 'index.html')));
      assert.ok(isInternalSafeHref(hrefEn));
    }

    assert.equal(buildKnowledgeHref('vi'), '/vi/knowledge/');
    assert.equal(buildKnowledgeHref('vi', 'video'), '/vi/knowledge/?type=video');
    assert.equal(buildKnowledgeHref('en', 'article'), '/en/knowledge/?type=article');
    assert.equal(NAVIGATION_KNOWLEDGE_ITEMS.length, 3);
    assert.ok(!NAVIGATION_KNOWLEDGE_ITEMS.some((i) => i.href.includes('#technical')));
    assert.ok(!NAVIGATION_KNOWLEDGE_ITEMS.some((i) => i.href.includes('ready_for_review')));
  });

  await run('static HTML across index.html, vi/index.html, en/index.html matches TS data with zero duplicate IDs or leaks', () => {
    const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const viHtml = fs.readFileSync(path.join(ROOT, 'vi', 'index.html'), 'utf8');
    const enHtml = fs.readFileSync(path.join(ROOT, 'en', 'index.html'), 'utf8');
    assert.equal(rootHtml, viHtml, 'index.html and vi/index.html must remain byte-for-byte identical');

    const cases: Array<{ file: string; html: string; lang: NavigationLanguage }> = [
      { file: 'index.html', html: rootHtml, lang: 'vi' },
      { file: 'vi/index.html', html: viHtml, lang: 'vi' },
      { file: 'en/index.html', html: enHtml, lang: 'en' },
    ];

    for (const { file, html, lang } of cases) {
      const headerMatch = html.match(/<header class="site-header hl-site-header">[\s\S]*?<\/header>/);
      assert.ok(headerMatch, `${file} missing .hl-site-header`);
      const header = headerMatch[0];

      // Zero duplicate IDs in the entire page
      const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
      const seen = new Set<string>();
      for (const id of ids) {
        assert.ok(!seen.has(id), `${file} contains duplicate HTML id="${id}"`);
        seen.add(id);
      }
      assert.ok(seen.has('lang-vi') && seen.has('lang-en') && seen.has('primary-navigation'));

      // Desktop nav parity: top items, CTA, no role="menubar"
      assert.ok(!header.includes('role="menubar"'), `${file} must not use role="menubar"`);
      assert.ok(header.includes(`<span class="hl-nav-cta-label-desktop">${escapeHtml(NAVIGATION_CTA_LABELS[lang])}</span>`), `${file} missing desktop CTA label`);
      assert.ok(header.includes('href="#contact" class="hl-nav-cta"'), `${file} CTA must target #contact`);

      for (const top of NAVIGATION_PRIMARY_ITEMS) {
        assert.ok(header.includes(escapeHtml(top.label[lang])), `${file} missing nav item: ${top.label[lang]}`);
      }

      // About anchors all exist on page
      for (const aboutItem of NAVIGATION_ABOUT_ITEMS) {
        assert.ok(header.includes(`href="${aboutItem.href}"`), `${file} missing about link ${aboutItem.href}`);
        const targetId = aboutItem.href.slice(1);
        assert.ok(seen.has(targetId), `${file} missing target section id="${targetId}"`);
      }

      // 6 services in order with I&C first
      const svcSlugsInHtml = Array.from(
        header.matchAll(/data-hl-service-slug="([^"]+)"/g),
        (m) => m[1]
      );
      assert.equal(svcSlugsInHtml.length, 6, `${file} must have exactly 6 service mega menu items`);
      assert.equal(svcSlugsInHtml[0], 'instrumentation-control', `${file} must list I&C first`);
      assert.ok(!header.includes('equipment-supply'), `${file} must not include equipment-supply`);

      // No unpublished project routes or ready_for_review leaks
      assert.ok(!header.includes('/vi/projects/'), `${file} must not leak /vi/projects/`);
      assert.ok(!header.includes('/en/projects/'), `${file} must not leak /en/projects/`);
      assert.ok(!header.includes('ready_for_review'), `${file} must not leak ready_for_review`);

      // Hero Slider regression + no progress bar + preserved stats
      assert.equal((html.match(/data-hl-hero-slide=/g) ?? []).length, 6);
      assert.ok(!html.includes('hl-hero-progress'));
      for (const stat of ['12+', '15+', 'IEC / TCVN']) {
        assert.ok(html.includes(stat), `${file} missing preserved stat ${stat}`);
      }
    }
  });

  await run('navigation.css is strictly scoped and includes reduced motion support', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src', 'navigation', 'navigation.css'), 'utf8');
    assert.ok(css.includes('@media (min-width: 1200px)'));
    assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
    assert.ok(css.includes('scroll-margin-top: 88px;'));
    assert.ok(!/(^|\n)\s*(header|nav|button|ul|a|svg|\*|html|body)\s*[,{]/m.test(css));
    for (const forbidden of ['.hl-hero-', '.hl-cap-', '.hl-project-', '.service-']) {
      assert.ok(!css.includes(forbidden), `navigation.css must not touch ${forbidden}`);
    }
  });

  await run('Phase 12I.4.1 compact mobile top bar and mobile header preserve DOM, reuse single CTA, and define breakpoints cleanly', () => {
    const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const viHtml = fs.readFileSync(path.join(ROOT, 'vi', 'index.html'), 'utf8');
    const enHtml = fs.readFileSync(path.join(ROOT, 'en', 'index.html'), 'utf8');
    assert.equal(rootHtml, viHtml, 'index.html and vi/index.html must remain byte-for-byte identical');

    const cases: Array<{ file: string; html: string; mobileCta: string; hoursText: string }> = [
      { file: 'index.html', html: rootHtml, mobileCta: 'Báo giá', hoursText: 'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)' },
      { file: 'vi/index.html', html: viHtml, mobileCta: 'Báo giá', hoursText: 'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)' },
      { file: 'en/index.html', html: enHtml, mobileCta: 'Quote', hoursText: 'Working Hours: Mon - Sat (8:00 - 17:00)' },
    ];

    for (const { file, html, mobileCta, hoursText } of cases) {
      const topbarMatch = html.match(/<div class="top-bar hl-topbar">[\s\S]*?<\/div>\s*<!-- HEADER -->/);
      assert.ok(topbarMatch, `${file} missing .top-bar.hl-topbar`);
      const topbar = topbarMatch[0];

      // Required mobile top bar links in exact order: email left, phone right
      const emailIdx = topbar.indexOf('href="mailto:info@hailamec.com"');
      const phoneIdx = topbar.indexOf('href="tel:+84364518980"');
      assert.ok(emailIdx > -1 && phoneIdx > -1 && emailIdx < phoneIdx, `${file} top bar must place email before hotline`);
      assert.ok(topbar.includes('aria-label="info@hailamec.com"'), `${file} email link must stay accessible at 320px`);
      assert.ok(topbar.includes('hl-topbar-email-text'), `${file} missing .hl-topbar-email-text wrapper`);
      assert.ok(topbar.includes('(+84) 364 518 980'), `${file} missing hotline text`);

      // Social links & working hours must remain in DOM (hidden only by CSS < 1200px)
      assert.ok(topbar.includes('https://www.tiktok.com/@hailam.ec') && topbar.includes('hl-topbar-social'), `${file} must preserve TikTok link in DOM`);
      assert.ok(topbar.includes('https://www.facebook.com/profile.php?id=61580355839912'), `${file} must preserve Facebook link in DOM`);
      assert.ok(topbar.includes(hoursText) && topbar.includes('hl-topbar-hours'), `${file} must preserve working hours in DOM`);

      const headerMatch = html.match(/<header class="site-header hl-site-header">[\s\S]*?<\/header>/);
      assert.ok(headerMatch, `${file} missing .hl-site-header`);
      const header = headerMatch[0];

      // Single reused .hl-nav-cta with both desktop and mobile labels (no duplicate focusable CTA)
      assert.equal((header.match(/class="hl-nav-cta"/g) ?? []).length, 1, `${file} must have exactly one .hl-nav-cta`);
      assert.ok(header.includes(`<span class="hl-nav-cta-label-mobile">${mobileCta}</span>`), `${file} missing mobile CTA label ${mobileCta}`);

      // Single language switcher IDs & hamburger toggle ARIA
      assert.equal((header.match(/id="lang-vi"/g) ?? []).length, 1, `${file} must have one #lang-vi`);
      assert.equal((header.match(/id="lang-en"/g) ?? []).length, 1, `${file} must have one #lang-en`);
      assert.ok(header.includes('class="mobile-menu-toggle"'), `${file} missing .mobile-menu-toggle`);
      assert.ok(header.includes('aria-controls="primary-navigation"'), `${file} hamburger missing aria-controls="primary-navigation"`);
      assert.ok(header.includes('id="primary-navigation" class="main-nav"'), `${file} missing nav#primary-navigation.main-nav`);
    }

    const css = fs.readFileSync(path.join(ROOT, 'src', 'navigation', 'navigation.css'), 'utf8');
    for (const bp of ['@media (max-width: 1199px)', '@media (max-width: 767px)', '@media (max-width: 389px)', '@media (max-width: 359px)']) {
      assert.ok(css.includes(bp), `navigation.css missing breakpoint ${bp}`);
    }
    assert.ok(css.includes('background-color: #0F2420;'), 'mobile top bar must use #0F2420 background');
    assert.ok(css.includes('color: #64D8BA;'), 'mobile top bar icons must use #64D8BA');
    const contactItemRuleIdx = css.indexOf('.hl-topbar .contact-item {');
    const hideSocialRuleIdx = css.indexOf('.hl-topbar .contact-item.hl-topbar-social');
    assert.ok(contactItemRuleIdx > -1 && hideSocialRuleIdx > contactItemRuleIdx, 'hidden mobile top bar rule must come after .hl-topbar .contact-item with higher specificity');
    assert.ok(css.includes('.hl-topbar .contact-item.hl-topbar-hours'), 'mobile top bar must hide hours via higher-specificity selector');
    assert.ok(css.includes('.hl-topbar .hl-topbar-inner .top-bar-sep'), 'mobile top bar must hide separators via higher-specificity selector');
    assert.ok(css.includes('width: 44px;') && css.includes('height: 44px;'), 'hamburger toggle must maintain 44x44 touch target');
    assert.ok(!css.includes('overflow-x: hidden'), 'navigation.css must not mask horizontal overflow with overflow-x: hidden');
    assert.ok(css.includes('font-size: 12px;'), 'mobile top bar must not drop below 12px');
  });

  await run('desktop controller supports single-open click toggle, hover delays, Escape focus restore, click outside, and destroy', async () => {
    await runWithMockNav(async (ctx) => {
      const ctrl = initDesktopNavigation(ctx.header as unknown as HTMLElement);
      assert.ok(ctrl);
      assert.equal(initDesktopNavigation(ctx.header as unknown as HTMLElement), ctrl);
      assert.equal(ctrl.getOpenId(), null);

      // Click opens About dropdown with proper ARIA + unhidden/un-inert panel
      ctx.triggers.about.dispatchEvent({ type: 'click', preventDefault() {} });
      assert.equal(ctrl.getOpenId(), 'about');
      assert.equal(ctx.triggers.about.getAttribute('aria-expanded'), 'true');
      assert.ok(!ctx.panels.about.hasAttribute('hidden'));
      assert.ok(!ctx.panels.about.hasAttribute('inert'));

      // Opening Services closes About (only one open at a time)
      ctx.triggers.services.dispatchEvent({ type: 'click', preventDefault() {} });
      assert.equal(ctrl.getOpenId(), 'services');
      assert.equal(ctx.triggers.about.getAttribute('aria-expanded'), 'false');
      assert.ok(ctx.panels.about.hasAttribute('hidden'));
      assert.equal(ctx.triggers.services.getAttribute('aria-expanded'), 'true');

      // Escape closes and restores focus to trigger
      ctx.items.services.dispatchEvent({ type: 'keydown', key: 'Escape', preventDefault() {} });
      assert.equal(ctrl.getOpenId(), null);
      assert.equal(ctx.triggers.services.focused, true);

      // Hover open delay (150ms) and close delay (250ms)
      ctx.items.knowledge.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      assert.equal(ctrl.getOpenId(), null);
      assert.equal(ctx.runTimerByDelay(150), true);
      assert.equal(ctrl.getOpenId(), 'knowledge');

      ctx.items.knowledge.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
      assert.equal(ctrl.getOpenId(), 'knowledge');
      assert.equal(ctx.runTimerByDelay(250), true);
      assert.equal(ctrl.getOpenId(), null);

      // Click outside closes active dropdown
      ctx.triggers.tools.dispatchEvent({ type: 'click', preventDefault() {} });
      assert.equal(ctrl.getOpenId(), 'tools');
      ctx.doc.dispatchEvent({ type: 'click', target: new MockEl('div') });
      assert.equal(ctrl.getOpenId(), null);

      // Destroy clears timers & listeners
      ctrl.destroy();
      assert.equal(ctx.timers.size, 0);
      assert.equal(ctx.triggers.about.listenerCount('click'), 0);
      assert.equal(ctx.doc.listenerCount('keydown'), 0);
    });
  });

  console.log(`\nALL ${passed} NAVIGATION TESTS PASSED`);
}

main().catch((err) => {
  console.error('NAVIGATION TEST FAILED:', err);
  process.exit(1);
});
