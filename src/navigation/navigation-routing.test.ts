import assert from 'node:assert/strict';
import {
  NAVIGATION_ALLOWED_SERVICE_SLUGS,
  NAVIGATION_ALLOWED_TOOL_SLUGS,
  isInternalSafeHref,
  normalizeBaseUrl,
  normalizeNavigationLang,
  normalizeSafeAlternateHref,
  normalizeSafeAnchor,
  resolveHomeHref,
  resolveKnowledgeHref,
  resolveLanguageSwitchHref,
  resolveNavigationRfqHref,
  resolveSectionHref,
  resolveServiceHref,
  resolveToolHref,
} from './navigation-links';
import {
  initLanguageSwitcher,
  readAlternateHrefFromDocument,
} from './language-switcher';
import { resolveRfqQueryPrefill } from '../utils/contactForm';
import {
  consumeLanguageSwitchSlideIndex,
  persistLanguageSwitchSlideIndex,
} from '../hero/hero-slider';
import {
  HERO_LANG_SWITCH_STORAGE_KEY,
  HERO_LANG_SWITCH_TTL_MS,
} from '../hero/hero-types';

function test(name: string, fn: () => void | Promise<void>): Promise<void> {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`PASS: ${name}`);
    });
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

class MockAnchor {
  tagName = 'A';
  attrs = new Map<string, string>();
  constructor(href: string, extra: Record<string, string> = {}) {
    this.attrs.set('href', href);
    for (const [k, v] of Object.entries(extra)) {
      this.attrs.set(k, v);
    }
  }
  getAttribute(name: string) {
    return this.attrs.has(name) ? this.attrs.get(name)! : null;
  }
  setAttribute(name: string, value: string) {
    this.attrs.set(name, value);
  }
}

async function withMockSwitcherDom(
  config: {
    origin?: string;
    pathname: string;
    search?: string;
    hash?: string;
    hreflang?: Partial<Record<'vi' | 'en', string>>;
    viDataAlt?: string;
    enDataAlt?: string;
  },
  fn: (ctx: {
    location: { origin: string; pathname: string; search: string; hash: string };
    win: MockEventTarget & {
      location: { origin: string; pathname: string; search: string; hash: string };
      history: { pushState: () => void };
    };
    viLink: MockAnchor;
    enLink: MockAnchor;
  }) => void | Promise<void>
) {
  const prevWindow = (globalThis as Record<string, unknown>).window;
  const prevDocument = (globalThis as Record<string, unknown>).document;

  const location = {
    origin: config.origin ?? 'https://hailamec.com',
    pathname: config.pathname,
    search: config.search ?? '',
    hash: config.hash ?? '',
  };
  const viLink = new MockAnchor('/vi/', config.viDataAlt ? { 'data-alternate-href': config.viDataAlt } : {});
  const enLink = new MockAnchor('/en/', config.enDataAlt ? { 'data-alternate-href': config.enDataAlt } : {});
  const originalPushState = () => {};
  const history = { pushState: originalPushState };

  const win = Object.assign(new MockEventTarget(), { location, history });
  const doc = {
    getElementById(id: string) {
      if (id === 'lang-vi') return viLink;
      if (id === 'lang-en') return enLink;
      return null;
    },
    querySelector(selector: string) {
      const match = selector.match(/^link\[rel="alternate"\]\[hreflang="(vi|en)"\]$/);
      if (match) {
        const lang = match[1] as 'vi' | 'en';
        const href = config.hreflang?.[lang];
        if (href) {
          return { getAttribute: (name: string) => (name === 'href' ? href : null) };
        }
      }
      return null;
    },
  };

  (globalThis as Record<string, unknown>).window = win;
  (globalThis as Record<string, unknown>).document = doc;

  try {
    await fn({ location, win, viLink, enLink });
    assert.equal(win.history.pushState, originalPushState, 'initLanguageSwitcher must never monkey-patch history.pushState');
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

  const SERVICES = Array.from(NAVIGATION_ALLOWED_SERVICE_SLUGS);
  const TOOLS = Array.from(NAVIGATION_ALLOWED_TOOL_SLUGS);
  const INTENTS = ['quote', 'consultation', 'sample'] as const;
  const LANGS = ['vi', 'en'] as const;

  await run('root and anchor switching preserve shared anchors and strip unsafe/unknown hashes', () => {
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/' }), '/en/');
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/' }), '/vi/');
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/' }), '/en/');
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/en/' }), '/vi/');
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/index.html' }), '/en/');

    for (const anchor of ['#about', '#services', '#projects', '#profile', '#contact']) {
      assert.equal(
        resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/', hash: anchor }),
        `/en/${anchor}`
      );
      assert.equal(
        resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/en/', hash: anchor }),
        `/vi/${anchor}`
      );
    }

    assert.equal(resolveSectionHref('vi', 'about', { isHomePage: true }), '#about');
    assert.equal(resolveSectionHref('en', '#services', { isHomePage: false }), '/en/#services');
    assert.equal(resolveSectionHref('vi', '#unknown-anchor', { isHomePage: false }), '/vi/');
    assert.equal(normalizeSafeAnchor('#about#extra'), '');
    assert.equal(resolveHomeHref('invalid'), '/vi/');
    assert.equal(resolveHomeHref('en', '/repo/'), '/repo/en/');
  });

  await run('all 6 canonical service routes switch VI<->EN cleanly and reject equipment-supply', () => {
    assert.equal(SERVICES.length, 6);
    assert.ok(!SERVICES.includes('equipment-supply'));

    for (const slug of SERVICES) {
      assert.equal(resolveServiceHref('vi', slug), `/vi/services/${slug}/`);
      assert.equal(resolveServiceHref('en', slug), `/en/services/${slug}/`);
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: `/vi/services/${slug}/`,
          hash: '#contact',
        }),
        `/en/services/${slug}/#contact`
      );
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'vi',
          pathname: `/en/services/${slug}/`,
        }),
        `/vi/services/${slug}/`
      );
    }

    assert.equal(resolveServiceHref('vi', 'equipment-supply'), null);
    assert.equal(resolveServiceHref('fr', 'instrumentation-control'), null);
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/services/equipment-supply/',
      }),
      '/en/#services'
    );
  });

  await run('Knowledge Hub preserves allowlisted filters with safe UTF-8 encoding and drops invalid/duplicate params', () => {
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/knowledge/' }),
      '/en/knowledge/'
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/knowledge/', search: '?type=video' }),
      '/en/knowledge/?type=video'
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/knowledge/', search: '?type=article' }),
      '/en/knowledge/?type=article'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/en/knowledge/',
        search: '?q=đo+lưu+lượng&category=instrumentation&collection=plc-scada&type=both&evil=1',
      }),
      '/vi/knowledge/?q=%C4%91o+l%C6%B0u+l%C6%B0%E1%BB%A3ng&category=instrumentation&collection=plc-scada&type=both'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/knowledge/',
        search: '?type=invalid&type=video&category=../etc&q=%00test',
      }),
      '/en/knowledge/?q=test'
    );
    assert.equal(
      resolveKnowledgeHref('en', { type: 'video', q: 'PLC 4-20mA', category: 'automation' }),
      '/en/knowledge/?q=PLC+4-20mA&category=automation&type=video'
    );
  });

  await run('Knowledge Detail prioritizes verified alternate hreflang (including different VI/EN slugs) and falls back safely when missing or unsafe', () => {
    // Non-identical VI/EN slugs via absolute hailamec.com hreflang URL
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/knowledge/flowmeter-do-luu-luong/',
        alternateHref: 'https://hailamec.com/en/knowledge/how-flowmeters-measure-flow/',
        hash: '#contact',
      }),
      '/en/knowledge/how-flowmeters-measure-flow/#contact'
    );

    // Root-relative alternate href
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/en/knowledge/how-flowmeters-measure-flow/',
        alternateHref: '/vi/knowledge/flowmeter-do-luu-luong/',
      }),
      '/vi/knowledge/flowmeter-do-luu-luong/'
    );

    // Missing alternate route -> safe fallback to Knowledge Hub (never blindly guesses slug)
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/knowledge/unpaired-article/',
        alternateHref: null,
      }),
      '/en/knowledge/'
    );

    // Unsafe alternate URL -> ignored, falls back to Knowledge Hub
    for (const unsafe of [
      'javascript:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      '//evil.example/en/knowledge/foo/',
      'https://evil.example/en/knowledge/foo/',
      '/en/knowledge/foo\\bar',
    ]) {
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: '/vi/knowledge/flowmeter-do-luu-luong/',
          alternateHref: unsafe,
        }),
        '/en/knowledge/',
        `Must reject unsafe alternateHref: ${unsafe}`
      );
    }
  });

  await run('all 5 calculator routes and legacy /tools.html route switch accurately', () => {
    assert.equal(TOOLS.length, 5);
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/tools/' }), '/en/tools/');
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/en/tools/' }), '/vi/tools/');
    assert.equal(resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/tools.html' }), '/en/tools/');

    for (const slug of TOOLS) {
      assert.equal(resolveToolHref('vi', slug), `/vi/tools/${slug}/`);
      assert.equal(resolveToolHref('en', slug), `/en/tools/${slug}/`);
      assert.equal(
        resolveLanguageSwitchHref({ targetLang: 'en', pathname: `/vi/tools/${slug}/` }),
        `/en/tools/${slug}/`
      );
      assert.equal(
        resolveLanguageSwitchHref({ targetLang: 'vi', pathname: `/en/tools/${slug}/` }),
        `/vi/tools/${slug}/`
      );
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: '/tools.html',
          search: `?tool=${slug}`,
        }),
        `/en/tools/${slug}/`
      );
    }

    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/tools.html',
        search: '?tool=nonexistent',
      }),
      '/en/tools/'
    );
    assert.equal(resolveToolHref('vi', 'invalid-tool'), '/vi/tools/');
  });

  await run('all 36 RFQ combinations (6 services x 3 intents x 2 languages) round-trip cleanly with resolveRfqQueryPrefill()', () => {
    let comboCount = 0;
    for (const service of SERVICES) {
      for (const intent of INTENTS) {
        for (const lang of LANGS) {
          const targetLang = lang === 'vi' ? 'en' : 'vi';
          const href = resolveNavigationRfqHref(lang, service, intent);
          assert.ok(href, `Expected valid RFQ href for ${lang}/${service}/${intent}`);
          assert.equal(href, `/${lang}/?service=${service}&intent=${intent}#contact`);

          const switched = resolveLanguageSwitchHref({
            targetLang,
            pathname: `/${lang}/`,
            search: `?service=${service}&intent=${intent}`,
            hash: '#contact',
          });
          assert.equal(switched, `/${targetLang}/?service=${service}&intent=${intent}#contact`);

          const switchedQuery = switched.split('?')[1].split('#')[0];
          const prefill = resolveRfqQueryPrefill(`?${switchedQuery}`, targetLang);
          assert.ok(prefill, `resolveRfqQueryPrefill failed for ${switched}`);
          assert.equal(prefill.serviceKey, service);
          assert.equal(prefill.intent, intent);
          assert.ok(prefill.messageTemplate && prefill.messageTemplate.length > 0);
          comboCount += 1;
        }
      }
    }
    assert.equal(comboCount, 36);

    // Reject invalid service, equipment-supply, invalid lang; drop invalid intent
    assert.equal(resolveNavigationRfqHref('vi', 'equipment-supply', 'quote'), null);
    assert.equal(resolveNavigationRfqHref('vi', 'unknown', 'quote'), null);
    assert.equal(resolveNavigationRfqHref('de', 'instrumentation-control', 'quote'), null);
    assert.equal(
      resolveNavigationRfqHref('en', 'instrumentation-control', 'bogus-intent'),
      '/en/?service=instrumentation-control#contact'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/',
        search: '?service=equipment-supply&intent=quote',
        hash: '#contact',
      }),
      '/en/#contact'
    );
  });

  await run('project routes are never emitted on production when PROJECT_RECORDS is empty', () => {
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/projects/' }),
      '/en/#projects'
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/en/projects/sample-case/' }),
      '/vi/#projects'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/projects/',
        allowProjectRoutes: true,
      }),
      '/en/projects/'
    );
  });

  await run('URL safety validators block dangerous schemes, protocol-relative URLs, backslashes, and control chars', () => {
    assert.equal(normalizeNavigationLang('vi'), 'vi');
    assert.equal(normalizeNavigationLang('en'), 'en');
    assert.equal(normalizeNavigationLang('fr'), null);
    assert.equal(normalizeNavigationLang(null), null);

    assert.equal(normalizeBaseUrl('javascript:alert(1)'), '/');
    assert.equal(normalizeBaseUrl('//evil.com/'), '/');
    assert.equal(normalizeBaseUrl('/hailam'), '/hailam/');

    for (const bad of [
      'javascript:void(0)',
      'data:text/html,hi',
      'vbscript:msgbox(1)',
      '//evil.com/vi/',
      'https://evil.com/vi/',
      '/vi/\\evil',
      '/vi/\u0000bad',
    ]) {
      assert.equal(normalizeSafeAlternateHref(bad), null, `Must block ${bad}`);
    }
    assert.equal(isInternalSafeHref('//evil.com'), false);
    assert.equal(isInternalSafeHref('/vi/#contact'), true);
  });

  await run('initLanguageSwitcher is idempotent, syncs on hashchange/popstate/pageshow/callback, reads hreflang, and preserves Hero slide storage', async () => {
    await withMockSwitcherDom(
      {
        pathname: '/vi/knowledge/flowmeter-do-luu-luong/',
        hash: '#about',
        hreflang: {
          vi: 'https://hailamec.com/vi/knowledge/flowmeter-do-luu-luong/',
          en: 'https://hailamec.com/en/knowledge/how-flowmeters-measure-flow/',
        },
      },
      (ctx) => {
        assert.equal(
          readAlternateHrefFromDocument(document, 'en'),
          '/en/knowledge/how-flowmeters-measure-flow/'
        );

        const ctrl = initLanguageSwitcher();
        assert.ok(ctrl);
        assert.equal(initLanguageSwitcher(), ctrl, 'Must be idempotent without doubling listeners');
        assert.equal(ctx.win.listenerCount('hashchange'), 1);
        assert.equal(ctx.win.listenerCount('popstate'), 1);
        assert.equal(ctx.win.listenerCount('pageshow'), 1);

        assert.equal(ctx.enLink.getAttribute('href'), '/en/knowledge/how-flowmeters-measure-flow/#about');

        // Hash change updates switcher link
        ctx.location.hash = '#contact';
        ctx.win.dispatch('hashchange');
        assert.equal(ctx.enLink.getAttribute('href'), '/en/knowledge/how-flowmeters-measure-flow/#contact');

        // Explicit callback sync (used by Mobile Drawer after history.pushState)
        ctx.location.hash = '#services';
        ctrl.sync();
        assert.equal(ctx.enLink.getAttribute('href'), '/en/knowledge/how-flowmeters-measure-flow/#services');

        // Back/forward & pageshow sync
        ctx.location.hash = '#profile';
        ctx.win.dispatch('popstate');
        assert.equal(ctx.enLink.getAttribute('href'), '/en/knowledge/how-flowmeters-measure-flow/#profile');

        ctx.location.hash = '#projects';
        ctx.win.dispatch('pageshow');
        assert.equal(ctx.enLink.getAttribute('href'), '/en/knowledge/how-flowmeters-measure-flow/#projects');

        ctrl.destroy();
        assert.equal(ctx.win.listenerCount('hashchange'), 0);
        assert.equal(ctx.win.listenerCount('popstate'), 0);
        assert.equal(ctx.win.listenerCount('pageshow'), 0);
      }
    );

    // Hero Slider sessionStorage persistence contract remains intact
    const store = new Map<string, string>();
    const memStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
    };
    assert.equal(HERO_LANG_SWITCH_STORAGE_KEY, 'hailam_hero_lang_switch_slide');
    assert.equal(HERO_LANG_SWITCH_TTL_MS, 30000);
    persistLanguageSwitchSlideIndex(4, memStorage, 1000);
    assert.equal(consumeLanguageSwitchSlideIndex(6, memStorage, 1000 + 29999), 4);
    persistLanguageSwitchSlideIndex(4, memStorage, 1000);
    assert.equal(consumeLanguageSwitchSlideIndex(6, memStorage, 1000 + 30001), null);
  });

  console.log(`\nALL ${passed} NAVIGATION ROUTING TESTS PASSED`);
}

main().catch((err) => {
  console.error('NAVIGATION ROUTING TEST FAILED:', err);
  process.exit(1);
});
