import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  HERO_AUTOPLAY_INTERVAL_MS,
  HERO_CROSSFADE_DURATION_MS,
  HERO_LANG_SWITCH_STORAGE_KEY,
  HERO_LANG_SWITCH_TTL_MS,
  HERO_SLIDES,
  buildHeroPrimaryHref,
  buildHeroSecondaryHref,
  type HeroLang,
} from './hero-types';
import {
  consumeLanguageSwitchSlideIndex,
  initHeroSlider,
  persistLanguageSwitchSlideIndex,
} from './hero-slider';
import { ALLOWED_RFQ_SERVICE_MAP } from '../utils/contactForm';

const ROOT = process.cwd();

function test(name: string, fn: () => void | Promise<void>): Promise<void> {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`PASS: ${name}`);
    });
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => (map.has(k) ? map.get(k)! : null),
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    size: () => map.size,
  };
}

class MockClassList {
  private set: Set<string>;
  constructor(initial: string[] = []) {
    this.set = new Set(initial);
  }
  add(...tokens: string[]) {
    tokens.forEach((t) => this.set.add(t));
  }
  remove(...tokens: string[]) {
    tokens.forEach((t) => this.set.delete(t));
  }
  contains(token: string) {
    return this.set.has(token);
  }
  toggle(token: string, force?: boolean) {
    if (force === undefined) {
      if (this.set.has(token)) {
        this.set.delete(token);
        return false;
      }
      this.set.add(token);
      return true;
    }
    if (force) this.set.add(token);
    else this.set.delete(token);
    return force;
  }
}

class MockEventTarget {
  private listeners = new Map<string, Array<{ fn: (e: unknown) => void; once: boolean }>>();
  addEventListener(type: string, fn: (e: unknown) => void, opts?: AddEventListenerOptions) {
    const list = this.listeners.get(type) ?? [];
    list.push({ fn, once: Boolean(opts?.once) });
    this.listeners.set(type, list);
  }
  removeEventListener(type: string, fn: (e: unknown) => void) {
    const list = this.listeners.get(type);
    if (!list) return;
    this.listeners.set(
      type,
      list.filter((entry) => entry.fn !== fn)
    );
  }
  dispatchEvent(evt: { type: string; preventDefault?: () => void; [key: string]: unknown }) {
    const list = [...(this.listeners.get(evt.type) ?? [])];
    for (const entry of list) {
      entry.fn(evt);
      if (entry.once) this.removeEventListener(evt.type, entry.fn);
    }
    return true;
  }
  listenerCount(type: string): number {
    return (this.listeners.get(type) ?? []).length;
  }
}

class MockElement extends MockEventTarget {
  tagName: string;
  id = '';
  classList: MockClassList;
  attrs = new Map<string, string>();
  style: Record<string, string> = {};
  textContent = '';
  innerHTML = '';
  children: MockElement[] = [];
  complete = true;
  naturalWidth = 2048;

  constructor(tagName: string, classes: string[] = [], attrs: Record<string, string> = {}) {
    super();
    this.tagName = tagName.toUpperCase();
    this.classList = new MockClassList(classes);
    for (const [k, v] of Object.entries(attrs)) {
      this.attrs.set(k, v);
      if (k === 'id') this.id = v;
    }
  }

  getAttribute(name: string): string | null {
    return this.attrs.has(name) ? this.attrs.get(name)! : null;
  }
  setAttribute(name: string, value: string): void {
    this.attrs.set(name, value);
    if (name === 'id') this.id = value;
  }
  removeAttribute(name: string): void {
    this.attrs.delete(name);
  }
  hasAttribute(name: string): boolean {
    return this.attrs.has(name);
  }
  decode(): Promise<void> {
    return Promise.resolve();
  }
  contains(target: unknown): boolean {
    if (target === this) return true;
    return this.children.some((c) => c.contains(target));
  }
  querySelectorAll(selector: string): MockElement[] {
    const out: MockElement[] = [];
    const visit = (el: MockElement) => {
      for (const child of el.children) {
        if (matchesSimpleSelector(child, selector)) out.push(child);
        visit(child);
      }
    };
    visit(this);
    return out;
  }
  querySelector(selector: string): MockElement | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }
}

function matchesSimpleSelector(el: MockElement, selector: string): boolean {
  if (selector.includes(',')) {
    return selector
      .split(',')
      .map((part) => part.trim())
      .some((part) => matchesSimpleSelector(el, part));
  }
  if (selector === 'a, button') {
    return el.tagName === 'A' || el.tagName === 'BUTTON';
  }
  if (selector === 'a') return el.tagName === 'A';
  if (selector === 'button') return el.tagName === 'BUTTON';
  if (selector.startsWith('.')) return el.classList.contains(selector.slice(1));
  if (selector === 'img.hl-hero-img') {
    return el.tagName === 'IMG' && el.classList.contains('hl-hero-img');
  }
  if (selector === 'source[data-srcset]') {
    return el.tagName === 'SOURCE' && el.hasAttribute('data-srcset');
  }
  const attrMatch = selector.match(/^\[([a-z0-9-]+)\]$/i);
  if (attrMatch) return el.hasAttribute(attrMatch[1]);
  return false;
}

function buildMockHeroDom(lang: HeroLang = 'vi') {
  const root = new MockElement('section', ['hl-hero'], {
    id: 'hero',
    'data-hero-lang': lang,
  });
  const slides: MockElement[] = [];
  const imgs: MockElement[] = [];
  const sources: MockElement[] = [];
  const tabs: MockElement[] = [];
  const ctas: MockElement[] = [];

  for (let i = 0; i < HERO_SLIDES.length; i += 1) {
    const s = HERO_SLIDES[i];
    const slide = new MockElement('article', i === 0 ? ['hl-hero-slide', 'is-active'] : ['hl-hero-slide'], {
      'data-hl-hero-slide': String(i),
      'aria-hidden': i === 0 ? 'false' : 'true',
      ...(i === 0 ? {} : { inert: '' }),
    });
    const media = new MockElement('div', ['hl-hero-media']);
    const source = new MockElement(
      'source',
      [],
      i === 0 ? { srcset: s.imageMobile } : { 'data-srcset': s.imageMobile }
    );
    const img = new MockElement(
      'img',
      ['hl-hero-img'],
      i === 0 ? { src: s.imageDesktop } : { 'data-src': s.imageDesktop }
    );
    media.children.push(source, img);

    const a1 = new MockElement('a', ['hl-hero-cta-primary'], i === 0 ? {} : { tabindex: '-1' });
    const a2 = new MockElement('a', ['hl-hero-cta-secondary'], i === 0 ? {} : { tabindex: '-1' });
    slide.children.push(media, a1, a2);

    root.children.push(slide);
    slides.push(slide);
    sources.push(source);
    imgs.push(img);
    ctas.push(a1, a2);

    const tab = new MockElement('button', i === 0 ? ['hl-hero-tab', 'is-active'] : ['hl-hero-tab'], {
      'data-hl-hero-tab': String(i),
    });
    root.children.push(tab);
    tabs.push(tab);
  }

  const counterCurrent = new MockElement('span', [], { 'data-hl-hero-current': '' });
  counterCurrent.textContent = '01';
  const prevBtn = new MockElement('button', ['hl-hero-ctrl-btn'], { 'data-hl-hero-prev': '' });
  const nextBtn = new MockElement('button', ['hl-hero-ctrl-btn'], { 'data-hl-hero-next': '' });
  const toggleBtn = new MockElement('button', ['hl-hero-ctrl-btn'], {
    'data-hl-hero-toggle': '',
    'aria-pressed': 'false',
  });
  root.children.push(counterCurrent, prevBtn, nextBtn, toggleBtn);

  const langVi = new MockElement('a', [], { id: 'lang-vi' });
  const langEn = new MockElement('a', [], { id: 'lang-en' });

  return { root, slides, imgs, sources, tabs, ctas, counterCurrent, prevBtn, nextBtn, toggleBtn, langVi, langEn };
}

function withMockEnv(
  lang: HeroLang,
  opts: { reducedMotion?: boolean; hidden?: boolean },
  fn: (
    ctx: ReturnType<typeof buildMockHeroDom> & {
      doc: MockEventTarget & { hidden: boolean; activeElement: unknown };
      timers: Map<number, { cb: () => void; delay: number }>;
      runTimerByDelay: (delay: number) => boolean;
      countTimersByDelay: (delay: number) => number;
      emitMotionChange: (matches: boolean) => void;
      emitIntersection: (isIntersecting: boolean, intersectionRatio: number) => void;
      storage: ReturnType<typeof createMemoryStorage>;
    }
  ) => void | Promise<void>
): Promise<void> {
  const dom = buildMockHeroDom(lang);
  const storage = createMemoryStorage();
  const prevWindow = (globalThis as Record<string, unknown>).window;
  const prevDocument = (globalThis as Record<string, unknown>).document;
  const prevIO = (globalThis as Record<string, unknown>).IntersectionObserver;

  let nextTimerId = 1;
  const timers = new Map<number, { cb: () => void; delay: number }>();
  const motionListeners: Array<(e: { matches: boolean }) => void> = [];
  let ioCallback: ((entries: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void) | null = null;

  const doc = Object.assign(new MockEventTarget(), {
    hidden: Boolean(opts.hidden),
    activeElement: null as unknown,
    documentElement: { lang },
    getElementById(id: string) {
      if (id === 'hero') return dom.root;
      if (id === 'lang-vi') return dom.langVi;
      if (id === 'lang-en') return dom.langEn;
      return null;
    },
  });

  const win = Object.assign(new MockEventTarget(), {
    sessionStorage: storage,
    setTimeout(cb: () => void, delay = 0) {
      const id = nextTimerId++;
      timers.set(id, { cb, delay });
      return id;
    },
    clearTimeout(id: number) {
      timers.delete(id);
    },
    matchMedia(query: string) {
      const isReduce = query.includes('prefers-reduced-motion');
      return {
        matches: isReduce && Boolean(opts.reducedMotion),
        addEventListener(_type: string, cb: (e: { matches: boolean }) => void) {
          if (isReduce) motionListeners.push(cb);
        },
        removeEventListener(_type: string, cb: (e: { matches: boolean }) => void) {
          const idx = motionListeners.indexOf(cb);
          if (idx >= 0) motionListeners.splice(idx, 1);
        },
      };
    },
  });

  class MockIntersectionObserver {
    constructor(cb: (entries: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void) {
      ioCallback = cb;
    }
    observe() {}
    disconnect() {
      ioCallback = null;
    }
  }

  (globalThis as Record<string, unknown>).window = win;
  (globalThis as Record<string, unknown>).document = doc;
  (globalThis as Record<string, unknown>).IntersectionObserver = MockIntersectionObserver;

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

  const countTimersByDelay = (delay: number): number => {
    let count = 0;
    for (const entry of timers.values()) {
      if (entry.delay === delay) count += 1;
    }
    return count;
  };

  const emitMotionChange = (matches: boolean) => {
    motionListeners.forEach((cb) => cb({ matches }));
  };

  const emitIntersection = (isIntersecting: boolean, intersectionRatio: number) => {
    ioCallback?.([{ isIntersecting, intersectionRatio }]);
  };

  return Promise.resolve()
    .then(() =>
      fn({
        ...dom,
        doc,
        timers,
        runTimerByDelay,
        countTimersByDelay,
        emitMotionChange,
        emitIntersection,
        storage,
      })
    )
    .finally(() => {
      (globalThis as Record<string, unknown>).window = prevWindow;
      (globalThis as Record<string, unknown>).document = prevDocument;
      (globalThis as Record<string, unknown>).IntersectionObserver = prevIO;
    });
}

async function flushMicrotasks(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}

async function main() {
  let passed = 0;
  const run = async (name: string, fn: () => void | Promise<void>) => {
    await test(name, fn);
    passed += 1;
  };

  await run('slide specs define 6 bilingual slides with valid RFQ slugs and exact dimensions', () => {
    assert.equal(HERO_SLIDES.length, 6);
    assert.equal(HERO_AUTOPLAY_INTERVAL_MS, 3000);
    assert.equal(HERO_CROSSFADE_DURATION_MS, 600);
    assert.equal(HERO_LANG_SWITCH_STORAGE_KEY, 'hailam_hero_lang_switch_slide');
    assert.equal(HERO_LANG_SWITCH_TTL_MS, 30000);

    HERO_SLIDES.forEach((slide, idx) => {
      assert.equal(slide.index, idx);
      assert.equal(slide.code, String(idx + 1).padStart(2, '0'));
      assert.ok(slide.title.vi.trim().length > 0);
      assert.ok(slide.title.en.trim().length > 0);
      assert.ok(slide.description.vi.trim().length > 0);
      assert.ok(slide.description.en.trim().length > 0);
      assert.ok(slide.alt.vi.trim().length > 0);
      assert.ok(slide.alt.en.trim().length > 0);
      assert.ok(
        Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, slide.service),
        `Service slug ${slide.service} must exist in ALLOWED_RFQ_SERVICE_MAP`
      );
      if (idx === 5) {
        assert.equal(slide.dimensions.desktopWidth, 2048);
        assert.equal(slide.dimensions.desktopHeight, 1125);
        assert.equal(slide.dimensions.mobileWidth, 960);
        assert.equal(slide.dimensions.mobileHeight, 527);
      } else {
        assert.equal(slide.dimensions.desktopWidth, 2048);
        assert.equal(slide.dimensions.desktopHeight, 1152);
        assert.equal(slide.dimensions.mobileWidth, 960);
        assert.equal(slide.dimensions.mobileHeight, 540);
      }
      assert.equal(
        buildHeroPrimaryHref('vi', slide),
        `/vi/?service=${slide.service}&intent=${slide.intent}#contact`
      );
      assert.equal(
        buildHeroPrimaryHref('en', slide),
        `/en/?service=${slide.service}&intent=${slide.intent}#contact`
      );
      if (idx === 0) {
        assert.equal(buildHeroSecondaryHref('vi', slide), '#services');
        assert.equal(buildHeroSecondaryHref('en', slide), '#services');
      } else {
        assert.equal(buildHeroSecondaryHref('vi', slide), `/vi/services/${slide.service}/`);
        assert.equal(buildHeroSecondaryHref('en', slide), `/en/services/${slide.service}/`);
        assert.ok(fs.existsSync(path.join(ROOT, 'vi', 'services', slide.service, 'index.html')));
        assert.ok(fs.existsSync(path.join(ROOT, 'en', 'services', slide.service, 'index.html')));
      }
    });
  });

  await run('all 12 approved WebP assets exist in public/hero with valid RIFF/WEBP headers', () => {
    for (const slide of HERO_SLIDES) {
      for (const rel of [slide.imageDesktop, slide.imageMobile]) {
        const diskPath = path.join(ROOT, 'public', rel.replace(/^\/+/, ''));
        assert.ok(fs.existsSync(diskPath), `Missing WebP asset: ${diskPath}`);
        const buf = fs.readFileSync(diskPath);
        assert.ok(buf.length > 1000, `Unexpectedly tiny WebP asset: ${diskPath}`);
        assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF');
        assert.equal(buf.subarray(8, 12).toString('ascii'), 'WEBP');
      }
    }
  });

  await run('index.html and vi/index.html are identical; all 3 homepages satisfy SEO, LCP, and lazy-load contracts', () => {
    const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const viHtml = fs.readFileSync(path.join(ROOT, 'vi', 'index.html'), 'utf8');
    const enHtml = fs.readFileSync(path.join(ROOT, 'en', 'index.html'), 'utf8');
    assert.equal(rootHtml, viHtml, 'index.html and vi/index.html must remain byte-for-byte identical');

    const cases: Array<{ file: string; html: string; lang: HeroLang }> = [
      { file: 'index.html', html: rootHtml, lang: 'vi' },
      { file: 'vi/index.html', html: viHtml, lang: 'vi' },
      { file: 'en/index.html', html: enHtml, lang: 'en' },
    ];

    for (const { file, html, lang } of cases) {
      // Preserve Unsplash preconnect for #about & .service-card
      assert.ok(
        html.includes('<link rel="preconnect" href="https://images.unsplash.com" crossorigin>'),
        `${file} must keep Unsplash preconnect`
      );
      // Mutually exclusive Slide 01 WebP preloads
      assert.ok(
        html.includes(
          '<link rel="preload" as="image" type="image/webp" href="/hero/01-instrumentation-control-mobile.webp" media="(max-width: 767px)" fetchpriority="high">'
        ),
        `${file} missing mobile Slide 01 preload`
      );
      assert.ok(
        html.includes(
          '<link rel="preload" as="image" type="image/webp" href="/hero/01-instrumentation-control.webp" media="(min-width: 768px)" fetchpriority="high">'
        ),
        `${file} missing desktop Slide 01 preload`
      );
      // Zero Unsplash preload tags
      const preloads = html.match(/<link\b[^>]*rel="preload"[^>]*>/gi) ?? [];
      assert.ok(
        preloads.every((tag) => !tag.includes('unsplash.com')),
        `${file} must not preload Unsplash hero image`
      );

      // Extract hero section
      const heroMatch = html.match(/<section id="hero"[\s\S]*?<\/section>/);
      assert.ok(heroMatch, `${file} missing <section id="hero">`);
      const heroSection = heroMatch[0];

      // Zero base64 images inside hero
      assert.ok(!heroSection.includes('data:image/'), `${file} hero must not inline base64 images`);

      // Inline #hero CSS block has no Unsplash URL
      const styleBlockMatch = html.match(/<style>[\s\S]*?<\/style>/);
      assert.ok(styleBlockMatch);
      const heroInlineRule = styleBlockMatch[0].match(/#hero\s*\{[^}]*\}/);
      assert.ok(heroInlineRule, `${file} missing inline #hero rule`);
      assert.ok(
        !heroInlineRule[0].includes('unsplash.com'),
        `${file} inline #hero CSS must not reference Unsplash`
      );

      // Exactly ONE <h1> on the entire homepage, and it is Slide 01's title
      const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
      assert.equal(h1Matches.length, 1, `${file} must have exactly one <h1>`);
      assert.ok(
        h1Matches[0].includes(escapeHtmlText(HERO_SLIDES[0].title[lang])),
        `${file} <h1> must match Slide 01 ${lang} title`
      );

      // Slide 01 eager; Slides 02-06 lazy with data-src/data-srcset & inert & h2
      const slideArticles = heroSection.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
      assert.equal(slideArticles.length, 6, `${file} must contain 6 hero slide articles`);
      slideArticles.forEach((article, idx) => {
        if (idx === 0) {
          assert.ok(article.includes('is-active'));
          assert.ok(article.includes('src="/hero/01-instrumentation-control.webp"'));
          assert.ok(article.includes('srcset="/hero/01-instrumentation-control-mobile.webp"'));
          assert.ok(article.includes('loading="eager"'));
          assert.ok(article.includes('fetchpriority="high"'));
          assert.ok(article.includes('<h1 class="hl-hero-title">'));
        } else {
          assert.ok(!article.includes('is-active'));
          assert.ok(article.includes('aria-hidden="true"'));
          assert.ok(article.includes(' inert'));
          assert.ok(article.includes('<h2 class="hl-hero-title">'));
          assert.ok(!/\ssrc="/.test(article), `${file} slide ${idx + 1} must not have eager src`);
          assert.ok(!/\ssrcset="/.test(article), `${file} slide ${idx + 1} must not have eager srcset`);
          assert.ok(article.includes(`data-src="${HERO_SLIDES[idx].imageDesktop}"`));
          assert.ok(article.includes(`data-srcset="${HERO_SLIDES[idx].imageMobile}"`));
        }
      });

      // Preserved homepage stats
      for (const stat of ['12+', '15+', 'IEC / TCVN']) {
        assert.ok(html.includes(stat), `${file} missing preserved stat: ${stat}`);
      }

      // Phase 12H.2 regression: progress bar completely removed from HTML
      assert.ok(!heroSection.includes('hl-hero-progress'), `${file} must not contain .hl-hero-progress`);
      assert.ok(!heroSection.includes('hl-hero-progress-fill'), `${file} must not contain .hl-hero-progress-fill`);
      assert.ok(!heroSection.includes('data-hl-hero-progress-fill'), `${file} must not contain data-hl-hero-progress-fill`);
      assert.ok(heroSection.includes('data-hl-hero-current'), `${file} must preserve slide counter`);
      assert.ok(heroSection.includes('hl-hero-ctrl-buttons'), `${file} must preserve control buttons`);
    }
  });

  await run('progress bar CSS and JS logic are completely removed (Phase 12H.2 regression)', () => {
    const heroCss = fs.readFileSync(path.join(ROOT, 'src', 'hero', 'hero-slider.css'), 'utf8');
    const heroTs = fs.readFileSync(path.join(ROOT, 'src', 'hero', 'hero-slider.ts'), 'utf8');

    for (const token of ['.hl-hero-progress', '.hl-hero-progress-fill', 'data-hl-hero-progress-fill']) {
      assert.ok(!heroCss.includes(token), `hero-slider.css must not contain ${token}`);
    }
    assert.ok(heroCss.includes('margin-inline-start: auto;'), 'hero-slider.css must align .hl-hero-ctrl-buttons right');
    assert.ok(heroCss.includes('justify-content: space-between;'), 'hero-slider.css must separate counter and controls naturally');

    for (const token of [
      'hl-hero-progress',
      'data-hl-hero-progress-fill',
      'progressFill',
      'progressRafId',
      'updateProgressBar',
      'scheduleProgressFrame',
      'requestAnimationFrame',
      'cancelAnimationFrame',
    ]) {
      assert.ok(!heroTs.includes(token), `hero-slider.ts must not contain ${token}`);
    }
  });

  await run('index.css has no obsolete Unsplash Hero URLs and hero-slider.css is strictly scoped with 600ms/3000ms/1.03 timings', () => {
    const indexCss = fs.readFileSync(path.join(ROOT, 'index.css'), 'utf8');
    const heroCss = fs.readFileSync(path.join(ROOT, 'src', 'hero', 'hero-slider.css'), 'utf8');
    assert.ok(!indexCss.includes('photo-1581091226825'), 'index.css must remove obsolete Hero Unsplash URLs');
    assert.ok(heroCss.includes('transition: opacity 600ms'));
    assert.ok(heroCss.includes('animation: hl-hero-kenburns 3000ms linear forwards'));
    assert.ok(heroCss.includes('transform: scale(1.03)'));
    assert.ok(!heroCss.includes('7000ms'));
    assert.ok(!heroCss.includes('1000ms'));
    assert.ok(heroCss.includes('@media (max-width: 767px)'));
    assert.ok(heroCss.includes('@media (prefers-reduced-motion: reduce)'));
    assert.ok(heroCss.includes('#hero.hl-hero.hl-hero-ready .hl-hero-nav'));
    assert.ok(!/(^|\n)\s*(\*|html|body|h1|h2|p|a|button)\s*[,{]/m.test(heroCss), 'hero-slider.css must not contain global tag/reset overrides');
  });

  await run('sessionStorage language-switch slide helper honors one-time consume, TTL, and corrupt values', () => {
    const store = createMemoryStorage();
    assert.equal(consumeLanguageSwitchSlideIndex(6, store, 1000), null);

    persistLanguageSwitchSlideIndex(4, store, 1000);
    assert.equal(consumeLanguageSwitchSlideIndex(6, store, 1000 + HERO_LANG_SWITCH_TTL_MS - 1), 4);
    // Consumed once
    assert.equal(consumeLanguageSwitchSlideIndex(6, store, 1000 + 500), null);

    // Expired
    persistLanguageSwitchSlideIndex(2, store, 1000);
    assert.equal(consumeLanguageSwitchSlideIndex(6, store, 1000 + HERO_LANG_SWITCH_TTL_MS + 1), null);

    // Corrupt JSON
    store.setItem(HERO_LANG_SWITCH_STORAGE_KEY, '{bad');
    assert.equal(consumeLanguageSwitchSlideIndex(6, store, 1000), null);
    assert.equal(store.size(), 0);
  });

  await run('controller supports circular prev/next, lazy image promotion, manual tab click, and idempotent init/destroy', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.ok(ctx.root.classList.contains('hl-hero-ready'));
      assert.equal(handle.getCurrentIndex(), 0);

      // Idempotent init returns exact same handle
      const handle2 = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.equal(handle2, handle);

      // Prev wraps 0 -> 5 and promotes lazy attributes
      ctx.prevBtn.dispatchEvent({ type: 'click' });
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 5);
      assert.equal(ctx.counterCurrent.textContent, '06');
      assert.equal(ctx.imgs[5].getAttribute('src'), HERO_SLIDES[5].imageDesktop);
      assert.equal(ctx.sources[5].getAttribute('srcset'), HERO_SLIDES[5].imageMobile);
      assert.equal(ctx.slides[5].getAttribute('aria-hidden'), 'false');
      assert.equal(ctx.slides[0].getAttribute('aria-hidden'), 'true');
      assert.ok(ctx.slides[0].hasAttribute('inert'));

      // Next wraps 5 -> 0
      ctx.nextBtn.dispatchEvent({ type: 'click' });
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 0);
      assert.equal(ctx.counterCurrent.textContent, '01');

      // Direct tab click jumps to slide 3
      ctx.tabs[2].dispatchEvent({ type: 'click' });
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 2);
      assert.equal(ctx.tabs[2].getAttribute('aria-selected'), 'true');
      assert.equal(ctx.tabs[0].getAttribute('aria-selected'), 'false');

      // Language switch click persists active slide index once
      ctx.langEn.dispatchEvent({ type: 'click' });
      assert.equal(consumeLanguageSwitchSlideIndex(6, ctx.storage), 2);

      // Destroy cleans timers and allows re-init
      handle.destroy();
      assert.equal(ctx.timers.size, 0);
      assert.equal(ctx.prevBtn.listenerCount('click'), 0);
      const handle3 = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle3);
      assert.notEqual(handle3, handle);
      assert.equal(handle3.getCurrentIndex(), 0);
      handle3.destroy();
    });
  });

  await run('controller preserves deliberate manual pause, never gets stuck on Play click, and keeps autoplay enabled under reduced motion (Phase 12H.3)', async () => {
    await withMockEnv('en', {}, async (ctx) => {
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.toggleBtn.getAttribute('aria-pressed'), 'false');
      assert.equal(ctx.toggleBtn.getAttribute('aria-label'), 'Pause slideshow');
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // User manually pauses while hovering/focusing toggle button
      ctx.toggleBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      ctx.doc.activeElement = ctx.toggleBtn;
      ctx.root.dispatchEvent({ type: 'focusin', target: { matches: (sel: string) => sel === ':focus-visible' } });
      ctx.toggleBtn.dispatchEvent({ type: 'click' });
      assert.equal(handle.isManuallyPaused(), true);
      assert.equal(handle.isPaused(), true);
      assert.equal(ctx.toggleBtn.getAttribute('aria-pressed'), 'true');
      assert.equal(ctx.toggleBtn.getAttribute('aria-label'), 'Play slideshow');
      assert.equal(ctx.countTimersByDelay(3000), 0);

      // Hovering CTA/control while manually paused must NOT resume manual pause
      ctx.toggleBtn.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
      ctx.toggleBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      assert.equal(handle.isManuallyPaused(), true);
      assert.equal(handle.isPaused(), true);

      // Visibility change back to visible must NOT resume manual pause
      ctx.doc.hidden = true;
      ctx.doc.dispatchEvent({ type: 'visibilitychange' });
      ctx.doc.hidden = false;
      ctx.doc.dispatchEvent({ type: 'visibilitychange' });
      assert.equal(handle.isManuallyPaused(), true);

      // Viewport re-entry must NOT resume manual pause
      ctx.emitIntersection(false, 0);
      ctx.emitIntersection(true, 0.5);
      assert.equal(handle.isManuallyPaused(), true);

      // User clicks Play while STILL hovered and focused on Play button -> must resume immediately
      ctx.toggleBtn.dispatchEvent({ type: 'click' });
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.toggleBtn.getAttribute('aria-pressed'), 'false');
      assert.equal(ctx.toggleBtn.getAttribute('aria-label'), 'Pause slideshow');
      assert.equal(ctx.countTimersByDelay(3000), 1);

      handle.destroy();
    });

    await withMockEnv('vi', { reducedMotion: true }, async (ctx) => {
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.equal(handle.isManuallyPaused(), false, 'Reduced motion must NOT initialize manuallyPaused=true');
      assert.equal(handle.isPaused(), false, 'Autoplay must run by default under reduced motion');
      assert.equal(ctx.toggleBtn.getAttribute('aria-pressed'), 'false');
      assert.equal(ctx.toggleBtn.getAttribute('aria-label'), 'Tạm dừng chuyển slide');
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // Runtime media-query change to reduce must NOT pause autoplay
      ctx.emitMotionChange(true);
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(handle.isPaused(), false);

      // Still advances Slide 01 -> Slide 02 every 3000ms
      assert.equal(ctx.runTimerByDelay(3000), true);
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 1);
      assert.equal(ctx.counterCurrent.textContent, '02');

      handle.destroy();
    });

    // Verify CSS still disables Ken Burns, stagger, transforms, and transitions under reduced motion
    const heroCss = fs.readFileSync(path.join(ROOT, 'src', 'hero', 'hero-slider.css'), 'utf8');
    const reducedBlock = heroCss.slice(heroCss.indexOf('@media (prefers-reduced-motion: reduce)'));
    assert.ok(reducedBlock.includes('transition: none !important;'));
    assert.ok(reducedBlock.includes('animation: none !important;'));
    assert.ok(reducedBlock.includes('transform: none !important;'));
  });

  await run('autoplay pauses and resumes cleanly on document.hidden and viewport IntersectionObserver when not manually paused', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // document.hidden pauses autoplay; returning resumes automatically
      ctx.doc.hidden = true;
      ctx.doc.dispatchEvent({ type: 'visibilitychange' });
      assert.equal(handle.isPaused(), true);
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 0);

      ctx.doc.hidden = false;
      ctx.doc.dispatchEvent({ type: 'visibilitychange' });
      assert.equal(handle.isPaused(), false);
      assert.ok(ctx.timers.size > 0);

      // Leaving viewport pauses autoplay; re-entering resumes automatically
      ctx.emitIntersection(false, 0);
      assert.equal(handle.isPaused(), true);
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 0);

      ctx.emitIntersection(true, 0.5);
      assert.equal(handle.isPaused(), false);
      assert.ok(ctx.timers.size > 0);

      handle.destroy();
    });
  });

  await run('autoplay loops continuously 01->02->03->04->05->06->01 every 3000ms without duplicate timers', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.equal(ctx.countTimersByDelay(3000), 1);

      const expectedSequence = [1, 2, 3, 4, 5, 0];
      for (const expectedIdx of expectedSequence) {
        const fired = ctx.runTimerByDelay(3000);
        assert.equal(fired, true, `Expected 3000ms autoplay timer before slide ${expectedIdx + 1}`);
        await flushMicrotasks();
        assert.equal(handle.getCurrentIndex(), expectedIdx);
        assert.equal(ctx.counterCurrent.textContent, String(expectedIdx + 1).padStart(2, '0'));
        assert.equal(ctx.countTimersByDelay(3000), 1, 'Must never create duplicate autoplay timers');
      }

      handle.destroy();
      assert.equal(ctx.timers.size, 0);
    });
  });

  await run('hovering Hero background/content keeps autoplay running while hovering CTA/controls pauses and resumes', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);

      // Hovering root (background / text content area) MUST NOT pause autoplay
      ctx.root.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // Hovering primary CTA pauses autoplay
      const primaryCta = ctx.ctas[0];
      primaryCta.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      assert.equal(handle.isPaused(), true);
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 0);

      // Leaving primary CTA resumes autoplay
      primaryCta.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
      assert.equal(handle.isPaused(), false);
      assert.ok(ctx.timers.size > 0);

      // Hovering Next button pauses autoplay; pointercancel resumes cleanly
      ctx.nextBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      assert.equal(handle.isPaused(), true);
      ctx.nextBtn.dispatchEvent({ type: 'pointercancel' });
      assert.equal(handle.isPaused(), false);

      // Mouse focusin (:focus-visible = false) must NOT trap autoplay after Play click
      const mouseTarget = { matches: (sel: string) => sel !== ':focus-visible' };
      ctx.root.dispatchEvent({ type: 'focusin', target: mouseTarget });
      assert.equal(handle.isPaused(), false);

      // Keyboard focusin (:focus-visible = true) MUST pause autoplay
      const kbTarget = { matches: (sel: string) => sel === ':focus-visible' };
      ctx.root.dispatchEvent({ type: 'focusin', target: kbTarget });
      assert.equal(handle.isPaused(), true);

      handle.destroy();
    });
  });

  await run('autoplay does not switch to destination slide before its image finishes decoding', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      let resolveDecode!: () => void;
      ctx.imgs[1].complete = false;
      ctx.imgs[1].decode = () =>
        new Promise<void>((res) => {
          resolveDecode = res;
        });

      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);

      assert.equal(ctx.runTimerByDelay(3000), true);
      await flushMicrotasks();
      // Image load event hasn't fired yet -> slide MUST remain on 0
      assert.equal(handle.getCurrentIndex(), 0);

      ctx.imgs[1].dispatchEvent({ type: 'load' });
      await flushMicrotasks();
      // Still awaiting decode -> slide MUST remain on 0
      assert.equal(handle.getCurrentIndex(), 0);

      resolveDecode();
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 1);
      handle.destroy();
    });
  });

  await run('controller restores slide index on intentional language switch once, then fresh visits start at Slide 01', async () => {
    await withMockEnv('en', {}, async (ctx) => {
      persistLanguageSwitchSlideIndex(3, ctx.storage);
      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.equal(handle.getCurrentIndex(), 3);
      assert.equal(ctx.counterCurrent.textContent, '04');
      assert.equal(ctx.imgs[3].getAttribute('src'), HERO_SLIDES[3].imageDesktop);
      handle.destroy();

      // Fresh visit resets to Slide 01
      const freshHandle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(freshHandle);
      assert.equal(freshHandle.getCurrentIndex(), 0);
      freshHandle.destroy();
    });
  });

  await run('Pause/Play resumes reliably across repeated cycles even with stale hover, focus, or IntersectionObserver state (Phase 12J.2-R1)', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      // Simulate real on-screen Hero geometry at 390x760
      (globalThis as unknown as { window: { innerHeight: number } }).window.innerHeight = 760;
      (ctx.root as unknown as { getBoundingClientRect: () => DOMRect }).getBoundingClientRect = () =>
        ({ top: 0, bottom: 640, left: 0, right: 390, width: 390, height: 640 } as DOMRect);

      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);
      assert.equal(handle.getCurrentIndex(), 0);
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // Cycle 1: Reproduce Chromium mobile bug — Pause while sibling tab/CTA + toggle have stale hover/focus/IO state
      ctx.tabs[0].dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      ctx.toggleBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      ctx.doc.activeElement = ctx.tabs[0];
      ctx.root.dispatchEvent({ type: 'focusin', target: { matches: (sel: string) => sel === ':focus-visible' } });
      ctx.toggleBtn.dispatchEvent({ type: 'click' });
      assert.equal(handle.isManuallyPaused(), true);
      assert.equal(handle.isPaused(), true);
      assert.equal(ctx.countTimersByDelay(3000), 0);

      // Simulate stale IntersectionObserver false report even though Hero rect is visible on screen
      ctx.emitIntersection(false, 0);

      // Explicit Play click -> button switches back to Pause, exactly one 3000ms timer, advances 01 -> 02
      ctx.toggleBtn.dispatchEvent({ type: 'click' });
      assert.equal(handle.isManuallyPaused(), false);
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.toggleBtn.getAttribute('aria-pressed'), 'false');
      assert.equal(ctx.toggleBtn.getAttribute('aria-label'), 'Tạm dừng chuyển slide');
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // Moving pointer outside Hero controls afterwards must keep the timer running
      ctx.toggleBtn.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
      ctx.tabs[0].dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 1);

      assert.equal(ctx.runTimerByDelay(3000), true);
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 1);
      assert.equal(ctx.counterCurrent.textContent, '02');
      assert.equal(ctx.countTimersByDelay(3000), 1);

      // Cycle 2 & 3: Repeat Pause -> Play -> Advance cleanly without duplicate timers
      for (const expectedIdx of [2, 3]) {
        ctx.toggleBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
        ctx.toggleBtn.dispatchEvent({ type: 'click' });
        assert.equal(handle.isManuallyPaused(), true);
        assert.equal(ctx.countTimersByDelay(3000), 0);

        ctx.toggleBtn.dispatchEvent({ type: 'click' });
        assert.equal(handle.isManuallyPaused(), false);
        assert.equal(handle.isPaused(), false);
        assert.equal(ctx.countTimersByDelay(3000), 1);

        assert.equal(ctx.runTimerByDelay(3000), true);
        await flushMicrotasks();
        assert.equal(handle.getCurrentIndex(), expectedIdx);
        assert.equal(ctx.counterCurrent.textContent, String(expectedIdx + 1).padStart(2, '0'));
        assert.equal(ctx.countTimersByDelay(3000), 1);
      }

      handle.destroy();
      assert.equal(ctx.timers.size, 0);
    });
  });

  await run('stale hovered control whose :hover state is false is pruned when timer checks autoplay state (Phase 12J.2-R1)', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      let isHovered = true;
      (ctx.nextBtn as unknown as { isConnected: boolean; matches: (sel: string) => boolean }).isConnected = true;
      (ctx.nextBtn as unknown as { matches: (sel: string) => boolean }).matches = (sel: string) =>
        sel === ':hover' ? isHovered : false;

      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);

      ctx.nextBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
      assert.equal(handle.isPaused(), true);

      // Pointer left without firing pointerleave -> :hover is now false
      isHovered = false;
      handle.play(false);
      assert.equal(handle.isPaused(), false);
      assert.equal(ctx.countTimersByDelay(3000), 1);

      handle.destroy();
    });
  });

  await run('image load fallback timer is cleared once slide image resolves (Phase 12J.2-R1)', async () => {
    await withMockEnv('vi', {}, async (ctx) => {
      ctx.imgs[1].complete = false;
      ctx.imgs[1].decode = () => Promise.resolve();

      const handle = initHeroSlider(ctx.root as unknown as HTMLElement, { storage: ctx.storage });
      assert.ok(handle);

      // Trigger advance to Slide 02 (starts 3000ms fallback load timer)
      assert.equal(ctx.runTimerByDelay(3000), true);
      await flushMicrotasks();
      assert.equal(ctx.countTimersByDelay(3000), 1, 'Expected only the image fallback timeout while loading');

      // Fire load -> fallback timer must be cleared and replaced by exactly one autoplay timer
      ctx.imgs[1].dispatchEvent({ type: 'load' });
      await flushMicrotasks();
      assert.equal(handle.getCurrentIndex(), 1);
      assert.equal(ctx.countTimersByDelay(3000), 1, 'Fallback timer must not leak alongside autoplay timer');

      handle.destroy();
      assert.equal(ctx.timers.size, 0);
    });
  });

  await run('toggle SVG pointer-events: none keeps hit testing on the interactive button (Phase 12J.2-R2)', () => {
    const heroCss = fs.readFileSync(path.join(ROOT, 'src', 'hero', 'hero-slider.css'), 'utf8');
    const ruleMatch = heroCss.match(
      /\[data-hl-hero-toggle\]\s+svg\s*,\s*\[data-hl-hero-toggle\]\s+svg\s+\*\s*\{([^}]*)\}/
    );
    assert.ok(ruleMatch, 'hero-slider.css must scope pointer-events: none to [data-hl-hero-toggle] svg and descendants');
    const body = ruleMatch[1].trim();
    assert.equal(body, 'pointer-events: none;', 'Rule body must be exactly pointer-events: none; without !important');

    // Confirm toggle button itself is never disabled with pointer-events: none
    assert.doesNotMatch(
      heroCss,
      /\[data-hl-hero-toggle\]\s*\{[^}]*pointer-events\s*:\s*none/i,
      'Toggle button itself must not set pointer-events: none'
    );
    assert.doesNotMatch(
      heroCss,
      /\.hl-hero-ctrl-btn\s*\{[^}]*pointer-events\s*:\s*none/i,
      '.hl-hero-ctrl-btn must remain interactive'
    );

    // Confirm only the expected scoped toggle SVG selectors and existing hidden-layer selectors use pointer-events: none
    const pointerNoneSelectors = [...heroCss.matchAll(/([^{}]+)\{[^}]*pointer-events\s*:\s*none[^}]*\}/g)].map((m) =>
      m[1].trim()
    );
    const toggleMatches = pointerNoneSelectors.filter((sel) => sel.includes('data-hl-hero-toggle'));
    assert.equal(toggleMatches.length, 1, 'Expected exactly one toggle-related pointer-events: none rule');
    assert.match(toggleMatches[0], /\[data-hl-hero-toggle\]\s+svg,\s*\[data-hl-hero-toggle\]\s+svg\s+\*/);
    assert.ok(
      heroCss.includes('.hl-hero-ctrl-btn:focus-visible'),
      'Toggle button must preserve keyboard focus-visible styling'
    );
  });

  console.log(`\nALL ${passed} HERO SLIDER TESTS PASSED`);
}

main().catch((err) => {
  console.error('HERO SLIDER TEST FAILED:', err);
  process.exit(1);
});
