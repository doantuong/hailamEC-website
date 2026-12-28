import assert from 'node:assert/strict';
import { initSiteHeader } from './site-header-controller';

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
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
    for (const fn of [...(this.listeners.get(evt.type) ?? [])]) {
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
  children: MockEl[] = [];
  parentNode: MockEl | null = null;
  style: Record<string, string> = {};
  textContent = '';
  innerHTML = '';
  focused = false;
  modalOpen = false;

  constructor(tagName: string, classes: string[] = [], attrs: Record<string, string> = {}) {
    super();
    this.tagName = tagName.toUpperCase();
    classes.forEach((c) => this.classList.add(c));
    this.className = classes.join(' ');
    for (const [k, v] of Object.entries(attrs)) {
      this.setAttribute(k, v);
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
    if (k === 'class') {
      this.className = v;
      this.classList = new MockClassList();
      v.split(/\s+/).filter(Boolean).forEach((c) => this.classList.add(c));
    }
  }

  hasAttribute(k: string) {
    return this.attrs.has(k);
  }

  removeAttribute(k: string) {
    this.attrs.delete(k);
  }

  focus() {
    this.focused = true;
  }

  showModal() {
    this.modalOpen = true;
    this.setAttribute('open', '');
  }

  close() {
    this.modalOpen = false;
    this.removeAttribute('open');
  }

  contains(target: unknown): boolean {
    if (target === this) return true;
    for (const c of this.children) {
      if (c.contains(target)) return true;
    }
    return false;
  }

  closest(selector: string): MockEl | null {
    let cur: MockEl | null = this;
    while (cur) {
      if (matchesSimple(cur, selector)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  querySelector(selector: string): MockEl | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }

  querySelectorAll(selector: string): MockEl[] {
    const out: MockEl[] = [];
    const parts = selector.split(',').map((p) => p.trim());
    const walk = (node: MockEl) => {
      for (const child of node.children) {
        if (parts.some((p) => matchesSimple(child, p))) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }
}

function matchesSimple(el: MockEl, sel: string): boolean {
  if (sel.startsWith('#')) return el.id === sel.slice(1);
  if (sel.startsWith('.')) return el.classList.contains(sel.slice(1));
  if (sel === 'a') return el.tagName === 'A';
  if (sel === '[data-hl-nav-trigger]') return el.hasAttribute('data-hl-nav-trigger');
  if (sel === '[data-hl-md-close]') return el.hasAttribute('data-hl-md-close');
  if (sel === '[data-hl-md-accordion]') return el.hasAttribute('data-hl-md-accordion');
  const linkMatch = sel.match(/^link\[rel="alternate"\]\[hreflang="(vi|en)"\]$/);
  if (linkMatch) {
    return (
      el.tagName === 'LINK' &&
      el.getAttribute('rel') === 'alternate' &&
      el.getAttribute('hreflang') === linkMatch[1]
    );
  }
  return false;
}

function setupSubpageEnv(opts: {
  pathname: string;
  lang: 'vi' | 'en';
  alternateVi?: string;
  alternateEn?: string;
}) {
  const byId = new Map<string, MockEl>();
  const register = (el: MockEl) => {
    if (el.id) byId.set(el.id, el);
    return el;
  };

  const head = new MockEl('head');
  if (opts.alternateVi) {
    head.appendChild(
      new MockEl('link', [], { rel: 'alternate', hreflang: 'vi', href: opts.alternateVi })
    );
  }
  if (opts.alternateEn) {
    head.appendChild(
      new MockEl('link', [], { rel: 'alternate', hreflang: 'en', href: opts.alternateEn })
    );
  }

  const body = new MockEl('body');
  const docEl = new MockEl('html', [], { lang: opts.lang });
  docEl.appendChild(head);
  docEl.appendChild(body);

  const header = new MockEl('header', ['site-header', 'hl-site-header'], {
    'data-hl-header-lang': opts.lang,
    'data-hl-header-page-kind': 'service',
  });
  const desktopNav = new MockEl('nav', ['hl-nav-desktop']);
  const navItem = new MockEl('div', ['hl-nav-item', 'hl-nav-item--mega']);
  const trigger = new MockEl('button', ['hl-nav-trigger'], {
    'data-hl-nav-trigger': 'services',
    'aria-expanded': 'false',
    'aria-controls': 'hl-menu-services',
  });
  const panel = register(new MockEl('div', ['hl-mega-panel'], { id: 'hl-menu-services', hidden: '', inert: '' }));
  navItem.appendChild(trigger);
  navItem.appendChild(panel);
  desktopNav.appendChild(navItem);
  header.appendChild(desktopNav);

  const langVi = register(
    new MockEl('a', [], { id: 'lang-vi', href: '/vi/services/instrumentation-control/' })
  );
  const langEn = register(
    new MockEl('a', [], { id: 'lang-en', href: '/en/services/instrumentation-control/' })
  );
  const toggleBtn = new MockEl('button', ['mobile-menu-toggle'], {
    'aria-controls': 'hl-mobile-drawer',
    'aria-expanded': 'false',
  });
  header.appendChild(langVi);
  header.appendChild(langEn);
  header.appendChild(toggleBtn);
  body.appendChild(header);

  // Pre-rendered static <dialog id="hl-mobile-drawer"> (no Hero Slider, no Floating Contact)
  const dialog = register(
    new MockEl('dialog', ['hl-mobile-drawer'], { id: 'hl-mobile-drawer', 'aria-modal': 'true' })
  );
  const closeBtn = new MockEl('button', ['hl-mobile-drawer__close'], { 'data-hl-md-close': '' });
  const accTrigger = new MockEl('button', ['hl-md-acc-trigger'], {
    'data-hl-md-accordion': 'services',
    'aria-controls': 'hl-md-panel-services',
    'aria-expanded': 'false',
  });
  const accPanel = register(new MockEl('div', ['hl-md-panel'], { id: 'hl-md-panel-services', hidden: '', inert: '' }));
  dialog.appendChild(closeBtn);
  dialog.appendChild(accTrigger);
  dialog.appendChild(accPanel);
  body.appendChild(dialog);

  const doc = new MockEventTarget() as unknown as Document & MockEventTarget;
  Object.defineProperty(doc, 'documentElement', { value: docEl, configurable: true });
  Object.defineProperty(doc, 'body', { value: body, configurable: true });
  Object.defineProperty(doc, 'activeElement', { get: () => null, configurable: true });
  (doc as unknown as Record<string, unknown>).getElementById = (id: string) => byId.get(id) ?? null;
  (doc as unknown as Record<string, unknown>).querySelector = (sel: string) => docEl.querySelector(sel);
  (doc as unknown as Record<string, unknown>).querySelectorAll = (sel: string) => docEl.querySelectorAll(sel);
  (doc as unknown as Record<string, unknown>).createElement = (tag: string) => new MockEl(tag);

  const locationObj = {
    origin: 'https://hailamec.com',
    pathname: opts.pathname,
    search: '',
    hash: '',
  };

  const win = new MockEventTarget() as unknown as Window & MockEventTarget;
  Object.defineProperty(win, 'location', { value: locationObj, configurable: true });
  Object.defineProperty(win, 'scrollY', { value: 0, configurable: true });
  (win as unknown as Record<string, unknown>).scrollTo = () => {};
  (win as unknown as Record<string, unknown>).setTimeout = setTimeout;
  (win as unknown as Record<string, unknown>).clearTimeout = clearTimeout;
  (win as unknown as Record<string, unknown>).matchMedia = () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  });

  const prevDoc = (globalThis as Record<string, unknown>).document;
  const prevWin = (globalThis as Record<string, unknown>).window;
  (globalThis as Record<string, unknown>).document = doc;
  (globalThis as Record<string, unknown>).window = win;

  const restore = () => {
    (globalThis as Record<string, unknown>).document = prevDoc;
    (globalThis as Record<string, unknown>).window = prevWin;
  };

  return {
    header,
    trigger,
    panel,
    langVi,
    langEn,
    toggleBtn,
    dialog,
    accTrigger,
    accPanel,
    body,
    doc,
    win,
    locationObj,
    restore,
  };
}

test('1. initSiteHeader works cleanly without Hero Slider, Floating Contact, or homepage sections', () => {
  const env = setupSubpageEnv({
    pathname: '/vi/knowledge/bai-viet-vi/',
    lang: 'vi',
    alternateEn: 'https://hailamec.com/en/knowledge/article-en/',
  });
  try {
    const controller = initSiteHeader({ headerEl: env.header as unknown as HTMLElement });
    assert.ok(controller);
    assert.ok(controller.desktop);
    assert.ok(controller.drawer);
    assert.ok(controller.languageSwitcher);

    // Language switcher resolved alternate hreflang accurately
    assert.equal(env.langEn.getAttribute('href'), '/en/knowledge/article-en/');

    // Desktop mega menu toggles cleanly
    controller.desktop.open('services');
    assert.equal(controller.desktop.getOpenId(), 'services');
    assert.equal(env.trigger.getAttribute('aria-expanded'), 'true');
    assert.equal(env.panel.hasAttribute('hidden'), false);
    controller.desktop.close('services', false);
    assert.equal(env.panel.hasAttribute('hidden'), true);

    // Pre-rendered mobile drawer reused (no duplicate dialog appended)
    assert.equal(env.body.querySelectorAll('#hl-mobile-drawer').length, 1);
    controller.drawer.open();
    assert.equal(controller.drawer.isOpen(), true);
    assert.equal(env.dialog.modalOpen, true);
    controller.drawer.toggleAccordion('services');
    assert.equal(controller.drawer.getOpenAccordionId(), 'services');
    controller.drawer.close({ immediate: true });
    assert.equal(controller.drawer.isOpen(), false);

    // Hash change syncs language switcher
    env.locationObj.hash = '#contact';
    env.win.dispatchEvent({ type: 'hashchange' });
    assert.equal(env.langEn.getAttribute('href'), '/en/knowledge/article-en/#contact');

    controller.destroy();
    assert.equal(env.win.listenerCount('hashchange'), 0);
    assert.equal(env.win.listenerCount('popstate'), 0);
    assert.equal(env.win.listenerCount('pageshow'), 0);
  } finally {
    env.restore();
  }
});

test('2. initSiteHeader is idempotent per header element and avoids duplicate listeners/dialogs', () => {
  const env = setupSubpageEnv({
    pathname: '/en/services/instrumentation-control/',
    lang: 'en',
  });
  try {
    const c1 = initSiteHeader({ headerEl: env.header as unknown as HTMLElement });
    const c2 = initSiteHeader({ headerEl: env.header as unknown as HTMLElement });
    assert.strictEqual(c1, c2);
    assert.equal(env.win.listenerCount('hashchange'), 1);
    assert.equal(env.body.querySelectorAll('#hl-mobile-drawer').length, 1);

    c1?.destroy();
    assert.equal(env.win.listenerCount('hashchange'), 0);

    // Re-init after destroy works cleanly
    const c3 = initSiteHeader({ headerEl: env.header as unknown as HTMLElement });
    assert.ok(c3);
    assert.notStrictEqual(c3, c1);
    c3?.destroy();
  } finally {
    env.restore();
  }
});

test('3. initSiteHeader returns null cleanly when header element is absent', () => {
  const env = setupSubpageEnv({ pathname: '/vi/', lang: 'vi' });
  try {
    assert.equal(initSiteHeader({ headerEl: null }), null);
  } finally {
    env.restore();
  }
});

console.log('ALL site-header-controller tests passed.');
