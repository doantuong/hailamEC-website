import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  GENERATED_ENGINEERING_SAMPLES_MARKER,
  buildEngineeringSamplesPageHtml,
} from '../../scripts/generate-engineering-samples.ts';
import {
  NAVIGATION_ENGINEERING_SAMPLES_ANCHORS,
  resolveLanguageSwitchHref,
} from '../navigation/navigation-links.ts';
import { initLanguageSwitcher } from '../navigation/language-switcher.ts';
import {
  buildSiteHeaderModel,
  resolveSiteHeaderActiveNav,
} from '../navigation/site-header-model.ts';
import { SAMPLE_PROJECT } from './index.ts';

const ROOT = process.cwd();

function extractIds(html: string): string[] {
  const ids: string[] = [];
  const regex = /\bid="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

function extractMain(html: string): string {
  const match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(match, 'Missing <main> element');
  return match[1];
}

const tests: Array<[string, () => void]> = [
  ['01. resolveLanguageSwitchHref switches VI <-> EN engineering-samples cleanly', () => {
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/engineering-samples/' }),
      '/en/engineering-samples/'
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/en/engineering-samples/' }),
      '/vi/engineering-samples/'
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/engineering-samples/index.html' }),
      '/en/engineering-samples/'
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'vi', pathname: '/en/engineering-samples' }),
      '/vi/engineering-samples/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/hailam/vi/engineering-samples/',
        baseUrl: '/hailam/',
      }),
      '/hailam/en/engineering-samples/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/engineering-samples/',
        hash: '#contact',
      }),
      '/en/engineering-samples/'
    );
  }],

  ['02. Shared SiteHeader model handles engineering-samples without adding global nav item', () => {
    assert.equal(resolveSiteHeaderActiveNav('engineering-samples'), null);
    for (const lang of ['vi', 'en'] as const) {
      const peer = lang === 'vi' ? 'en' : 'vi';
      const model = buildSiteHeaderModel({
        lang,
        pageKind: 'engineering-samples',
        pathname: `/${lang}/engineering-samples/`,
        alternateHref: `/${peer}/engineering-samples/`,
        showPortfolioLink: false,
      });
      assert.equal(model.activeNav, null);
      assert.equal(model.homeHref, `/${lang}/`);
      assert.equal(model.cta.href, `/${lang}/#contact`);
      assert.equal(model.languageLinks[0].href, '/vi/engineering-samples/');
      assert.equal(model.languageLinks[1].href, '/en/engineering-samples/');
      assert.ok(!JSON.stringify(model.primaryItems).includes('engineering-samples'));
      assert.ok(!JSON.stringify(model).includes('equipment-supply'));
    }
  }],

  ['03. Generator output is deterministic (idempotent) for VI and EN', () => {
    assert.equal(
      buildEngineeringSamplesPageHtml('vi'),
      buildEngineeringSamplesPageHtml('vi')
    );
    assert.equal(
      buildEngineeringSamplesPageHtml('en'),
      buildEngineeringSamplesPageHtml('en')
    );
  }],

  ['04. Generated static VI/EN pages exist with noindex,follow, essential CSS, and zero duplicate IDs', () => {
    for (const lang of ['vi', 'en'] as const) {
      const peer = lang === 'vi' ? 'en' : 'vi';
      const filePath = path.join(ROOT, lang, 'engineering-samples', 'index.html');
      assert.ok(fs.existsSync(filePath), `Missing ${filePath}`);
      const html = fs.readFileSync(filePath, 'utf-8');

      assert.ok(html.includes(GENERATED_ENGINEERING_SAMPLES_MARKER));
      assert.ok(html.includes('<meta name="robots" content="noindex,follow" />'));
      assert.ok(html.includes(`data-hl-header-page-kind="engineering-samples"`));
      assert.ok(html.includes(`data-hl-header-lang="${lang}"`));
      assert.ok(html.includes('<link rel="stylesheet" href="/src/engineering-samples/engineering-samples.css">'));
      assert.ok(html.includes('<link rel="stylesheet" href="/src/navigation/site-header-base.css">'));
      assert.ok(html.includes('<link rel="stylesheet" href="/src/navigation/navigation.css">'));
      assert.ok(html.includes('<link rel="stylesheet" href="/src/navigation/mobile-drawer.css">'));
      assert.ok(html.includes('<noscript><style>'));
      assert.ok(html.includes(`href="/${peer}/engineering-samples/"`));
      assert.ok(html.includes('id="hl-mobile-drawer"'));
      assert.ok(html.includes('class="hl-mega-panel"'));
      assert.ok(html.includes('class="top-bar hl-topbar"'));
      assert.ok(html.includes('0319184714'));
      assert.ok(html.includes('info@hailamec.com'));

      const ids = extractIds(html);
      const seen = new Set<string>();
      const duplicates: string[] = [];
      for (const id of ids) {
        if (seen.has(id)) duplicates.push(id);
        seen.add(id);
      }
      assert.deepEqual(duplicates, [], `Duplicate IDs found on ${lang}: ${duplicates.join(', ')}`);
    }
  }],

  ['05. Static content renders exact copy and SAMPLE_PROJECT fields without Register/CSV/PDF export', () => {
    const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
    const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');
    const viMain = extractMain(viHtml);
    const enMain = extractMain(enHtml);

    assert.ok(viMain.includes('Trang chủ'));
    assert.ok(viMain.includes('Hồ sơ kỹ thuật mẫu'));
    assert.ok(
      viMain.includes(
        'Khám phá cách Hải Lam E&amp;C xây dựng, quản lý và đối chiếu dữ liệu kỹ thuật từ P&amp;ID, Instrument Index đến I/O List, Loop Diagram và báo cáo rà soát hồ sơ.'
      )
    );
    const escapeText = (s: string) => s.replace(/&/g, '&amp;');
    assert.ok(viMain.includes(escapeText(SAMPLE_PROJECT.projectName.vi)));
    assert.ok(viMain.includes(SAMPLE_PROJECT.projectCode));
    assert.ok(viMain.includes(SAMPLE_PROJECT.revision));
    assert.ok(viMain.includes(escapeText(SAMPLE_PROJECT.disclaimer.vi)));

    assert.ok(enMain.includes('Home'));
    assert.ok(enMain.includes('Engineering Sample Portfolio'));
    assert.ok(
      enMain.includes(
        'Explore how Hải Lam E&amp;C develops and cross-checks engineering documentation, from P&amp;IDs and instrument indexes to I/O lists, loop diagrams and engineering review reports.'
      )
    );
    assert.ok(enMain.includes(escapeText(SAMPLE_PROJECT.projectName.en)));
    assert.ok(enMain.includes(SAMPLE_PROJECT.projectCode));
    assert.ok(enMain.includes(SAMPLE_PROJECT.revision));
    assert.ok(enMain.includes(escapeText(SAMPLE_PROJECT.disclaimer.en)));

    // Downloads belong only in the sample files section.
    assert.ok(!/download|export\s+csv|export\s+pdf/i.test(viMain.replace(/<section class="hl-es-files"[^>]*>[\s\S]*?<\/section>/, '')));
    assert.ok(!/download|export\s+csv|export\s+pdf/i.test(enMain.replace(/<section class="hl-es-files"[^>]*>[\s\S]*?<\/section>/, '')));
  }],

  ['06. public/sitemap.xml excludes engineering-samples URLs in Phase 12L.2A', () => {
    const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');
    assert.ok(!sitemap.includes('engineering-samples'));
  }],

  ['07. [12L.2C-R1 A] Preserves all 5 Engineering Samples anchors across VI <-> EN (10/10 matrix)', () => {
    const expectedAnchors = [
      '#sample-overview',
      '#sample-documents',
      '#sample-traceability',
      '#sample-review',
      '#sample-enquiry',
    ];
    assert.equal(NAVIGATION_ENGINEERING_SAMPLES_ANCHORS.size, 5);
    for (const hash of expectedAnchors) {
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: '/vi/engineering-samples/',
          hash,
        }),
        `/en/engineering-samples/${hash}`,
        `VI -> EN failed for ${hash}`
      );
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'vi',
          pathname: '/en/engineering-samples/',
          hash,
        }),
        `/vi/engineering-samples/${hash}`,
        `EN -> VI failed for ${hash}`
      );
      // Verify index.html variant as well
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: '/vi/engineering-samples/index.html',
          hash,
        }),
        `/en/engineering-samples/${hash}`
      );
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'vi',
          pathname: '/en/engineering-samples/index.html',
          hash,
        }),
        `/vi/engineering-samples/${hash}`
      );
    }
  }],

  ['08. [12L.2C-R1 B/C/D] Strips missing, nonexistent, and cross-page anchors on Engineering Samples', () => {
    const rejectedHashes = [
      '',
      '#',
      '#nonexistent',
      '#sample-other',
      '#sample-documents-extra',
      '#register-es-01',
      '#hero',
      '#about',
      '#services',
      '#projects',
      '#contact',
      '#technical',
      '#profile',
    ];
    for (const hash of rejectedHashes) {
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: '/vi/engineering-samples/',
          hash,
        }),
        '/en/engineering-samples/',
        `Should reject hash "${hash}" on VI -> EN`
      );
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'vi',
          pathname: '/en/engineering-samples/',
          hash,
        }),
        '/vi/engineering-samples/',
        `Should reject hash "${hash}" on EN -> VI`
      );
    }
  }],

  ['09. [12L.2C-R1 E] Rejects control chars, double hashes, paths, and unsafe URL fragments', () => {
    const maliciousHashes = [
      '#sample-documents\u0000',
      '#sample-documents\n',
      '#sample-documents\r\n',
      '#sample-documents\u007F',
      '#sample-documents#contact',
      '#../en/services/',
      '#//evil.example/x',
      '#javascript:alert(1)',
      '#<script>alert(1)</script>',
      '#sample-documents?foo=bar',
      '#sample-documents/extra',
    ];
    for (const hash of maliciousHashes) {
      assert.equal(
        resolveLanguageSwitchHref({
          targetLang: 'en',
          pathname: '/vi/engineering-samples/',
          hash,
        }),
        '/en/engineering-samples/',
        `Should strip unsafe hash ${JSON.stringify(hash)}`
      );
    }
  }],

  ['10. [12L.2C-R1 F] Preserves custom baseUrl with valid anchor and strips invalid anchor', () => {
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/hailam/vi/engineering-samples/',
        baseUrl: '/hailam/',
        hash: '#sample-review',
      }),
      '/hailam/en/engineering-samples/#sample-review'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/hailam/en/engineering-samples/index.html',
        baseUrl: '/hailam/',
        hash: '#sample-enquiry',
      }),
      '/hailam/vi/engineering-samples/#sample-enquiry'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/hailam/vi/engineering-samples/',
        baseUrl: '/hailam/',
        hash: '#contact',
      }),
      '/hailam/en/engineering-samples/'
    );
  }],

  ['11. [12L.2C-R1 D reverse] Engineering Samples anchors are NOT accepted on other routes', () => {
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/',
        hash: '#sample-documents',
      }),
      '/en/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/services/instrumentation-control/',
        hash: '#sample-review',
      }),
      '/en/services/instrumentation-control/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/knowledge/',
        hash: '#sample-traceability',
      }),
      '/en/knowledge/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/tools/4-20ma-loop-scaling/',
        hash: '#sample-enquiry',
      }),
      '/en/tools/4-20ma-loop-scaling/'
    );
  }],

  ['12. [12L.2C-R1 G/H/I/J] Non-samples routes retain existing RFQ, service, knowledge, and tool behavior', () => {
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/',
        search: '?service=engineering-outsourcing&intent=quote',
        hash: '#contact',
      }),
      '/en/?service=engineering-outsourcing&intent=quote#contact'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/en/services/instrumentation-control/',
        hash: '#contact',
      }),
      '/vi/services/instrumentation-control/#contact'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/knowledge/',
        search: '?type=video&q=plc',
      }),
      '/en/knowledge/?q=plc&type=video'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/tools/4-20ma-loop-scaling/',
      }),
      '/en/tools/4-20ma-loop-scaling/'
    );
  }],

  ['13. [12L.2C-R1 JS] initLanguageSwitcher preserves anchors on deep-link, hashchange, and popstate', () => {
    const createAnchor = (initialHref: string) => {
      let href = initialHref;
      return {
        tagName: 'A',
        getAttribute: (name: string) => (name === 'href' ? href : null),
        setAttribute: (name: string, value: string) => {
          if (name === 'href') href = value;
        },
      };
    };

    const langVi = createAnchor('/vi/engineering-samples/');
    const langEn = createAnchor('/en/engineering-samples/');
    const listeners = new Map<string, Array<() => void>>();
    const mockLocation = {
      origin: 'https://hailamec.com',
      pathname: '/vi/engineering-samples/',
      search: '',
      hash: '#sample-documents',
    };

    const prevWindow = (globalThis as { window?: unknown }).window;
    const prevDocument = (globalThis as { document?: unknown }).document;
    (globalThis as { window: unknown }).window = {
      location: mockLocation,
      addEventListener: (type: string, fn: () => void) => {
        const list = listeners.get(type) ?? [];
        list.push(fn);
        listeners.set(type, list);
      },
      removeEventListener: (type: string, fn: () => void) => {
        const list = listeners.get(type) ?? [];
        listeners.set(type, list.filter((x) => x !== fn));
      },
    };
    const mockDoc = {
      querySelector: () => null,
      getElementById: (id: string) => {
        if (id === 'lang-vi') return langVi;
        if (id === 'lang-en') return langEn;
        return null;
      },
    };
    (globalThis as { document: unknown }).document = mockDoc;

    try {
      const ctrl = initLanguageSwitcher();
      assert.ok(ctrl, 'Expected controller instance');
      // Deep link initial sync
      assert.equal(langVi.getAttribute('href'), '/vi/engineering-samples/#sample-documents');
      assert.equal(langEn.getAttribute('href'), '/en/engineering-samples/#sample-documents');

      // hashchange to another valid anchor
      mockLocation.hash = '#sample-review';
      (listeners.get('hashchange') ?? []).forEach((fn) => fn());
      assert.equal(langVi.getAttribute('href'), '/vi/engineering-samples/#sample-review');
      assert.equal(langEn.getAttribute('href'), '/en/engineering-samples/#sample-review');

      // popstate (Back/Forward) to invalid/cross-page anchor
      mockLocation.hash = '#contact';
      (listeners.get('popstate') ?? []).forEach((fn) => fn());
      assert.equal(langVi.getAttribute('href'), '/vi/engineering-samples/');
      assert.equal(langEn.getAttribute('href'), '/en/engineering-samples/');

      ctrl.destroy();
    } finally {
      (globalThis as { window?: unknown }).window = prevWindow;
      (globalThis as { document?: unknown }).document = prevDocument;
    }
  }],
];

let passed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log(`\nEngineering samples routing & static foundation checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
