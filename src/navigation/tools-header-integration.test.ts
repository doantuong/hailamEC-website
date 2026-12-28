import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  NAVIGATION_MOBILE_SERVICE_SLUGS,
  NAVIGATION_SERVICE_SLUGS,
  NAVIGATION_TOOL_SLUGS,
} from './navigation-data';
import { resolveLanguageSwitchHref } from './navigation-links';
import type { NavigationLanguage } from './navigation-types';

const ROOT = process.cwd();
const LANGS: readonly NavigationLanguage[] = ['vi', 'en'];

const EXPECTED_HEAD_STYLESHEETS = [
  '/src/tools.css',
  '/src/navigation/site-header-base.css',
  '/src/navigation/navigation.css',
  '/src/navigation/mobile-drawer.css',
] as const;

const EXPECTED_SITEMAP_SHA = 'ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6';

interface ToolsPageEntry {
  kind: 'tools-hub' | 'calculator';
  isLegacy: boolean;
  lang: NavigationLanguage;
  slug: string | null;
  relPath: string;
  html: string;
}

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
}

function loadAllToolsPages(): ToolsPageEntry[] {
  const pages: ToolsPageEntry[] = [
    {
      kind: 'tools-hub',
      isLegacy: true,
      lang: 'vi',
      slug: null,
      relPath: 'tools.html',
      html: fs.readFileSync(path.join(ROOT, 'tools.html'), 'utf8'),
    },
  ];
  for (const lang of LANGS) {
    pages.push({
      kind: 'tools-hub',
      isLegacy: false,
      lang,
      slug: null,
      relPath: `${lang}/tools/index.html`,
      html: fs.readFileSync(path.join(ROOT, `${lang}/tools/index.html`), 'utf8'),
    });
    for (const slug of NAVIGATION_TOOL_SLUGS) {
      const relPath = `${lang}/tools/${slug}/index.html`;
      pages.push({
        kind: 'calculator',
        isLegacy: false,
        lang,
        slug,
        relPath,
        html: fs.readFileSync(path.join(ROOT, relPath), 'utf8'),
      });
    }
  }
  return pages;
}

function extractHead(html: string): string {
  const match = html.match(/<head>[\s\S]*?<\/head>/);
  assert.ok(match, 'Missing <head>');
  return match[0];
}

function extractHeader(html: string): string {
  const match = html.match(/<header\b[\s\S]*?<\/header>/);
  assert.ok(match, 'Missing <header>');
  return match[0];
}

function extractDialog(html: string): string {
  const match = html.match(/<dialog id="hl-mobile-drawer"[\s\S]*?<\/dialog>/);
  assert.ok(match, 'Missing #hl-mobile-drawer dialog');
  return match[0];
}

function extractDesktopMegaMenu(html: string): string {
  const match = html.match(/<div id="hl-menu-services"[\s\S]*?<div id="hl-menu-knowledge"/);
  assert.ok(match, 'Missing #hl-menu-services block');
  return match[0];
}

function extractKnowledgeMenu(html: string): string {
  const match = html.match(/<div id="hl-menu-knowledge"[\s\S]*?<div id="hl-menu-tools"/);
  assert.ok(match, 'Missing #hl-menu-knowledge block');
  return match[0];
}

function extractToolsMenu(html: string): string {
  const match = html.match(/<div id="hl-menu-tools"[\s\S]*?<\/nav>/);
  assert.ok(match, 'Missing #hl-menu-tools block');
  return match[0];
}

function extractHeaderNoJsBlock(html: string): string {
  const blocks = html.match(/<noscript><style>[\s\S]*?<\/style><\/noscript>/g) ?? [];
  assert.equal(blocks.length, 1, `Expected 1 header <noscript><style> block, got ${blocks.length}`);
  return blocks[0];
}

function extractStylesheetLinks(headHtml: string): string[] {
  const hrefs: string[] = [];
  const regex = /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(headHtml)) !== null) {
    hrefs.push(match[1]);
  }
  return hrefs;
}

function extractIds(html: string): string[] {
  const ids: string[] = [];
  const regex = /\bid="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

function extractHrefForId(html: string, id: string): string | null {
  const regex = new RegExp(`<a\\b[^>]*\\bid="${id}"[^>]*>`, 'i');
  const tag = html.match(regex)?.[0];
  if (!tag) return null;
  return tag.match(/\bhref="([^"]+)"/)?.[1]?.replace(/&amp;/g, '&') ?? null;
}

function extractDataAlternateForId(html: string, id: string): string | null {
  const regex = new RegExp(`<a\\b[^>]*\\bid="${id}"[^>]*>`, 'i');
  const tag = html.match(regex)?.[0];
  if (!tag) return null;
  return tag.match(/\bdata-alternate-href="([^"]+)"/)?.[1]?.replace(/&amp;/g, '&') ?? null;
}

function extractHrefForClass(html: string, className: string): string | null {
  const regex = new RegExp(`<a\\b[^>]*\\bclass="${className}"[^>]*>`, 'i');
  const tag = html.match(regex)?.[0];
  if (!tag) return null;
  return tag.match(/\bhref="([^"]+)"/)?.[1]?.replace(/&amp;/g, '&') ?? null;
}

const ALL_PAGES = loadAllToolsPages();

test('01. exactly 13 Tools HTML pages exist and remove legacy dark header', () => {
  assert.equal(ALL_PAGES.length, 13);
  assert.equal(ALL_PAGES.filter((p) => p.kind === 'tools-hub').length, 3);
  assert.equal(ALL_PAGES.filter((p) => p.kind === 'calculator').length, 10);
  for (const page of ALL_PAGES) {
    assert.ok(
      !page.html.includes('bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20'),
      `legacy dark header remains on ${page.relPath}`
    );
  }
});

test('02-07. single Top Bar, Site Header, Drawer, hamburger, VI/EN pair, and zero duplicate IDs', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, kind, lang } = page;
    assert.equal((html.match(/class="top-bar hl-topbar"/g) ?? []).length, 1, `topbar count on ${relPath}`);
    assert.equal((html.match(/<header\b/g) ?? []).length, 1, `header count on ${relPath}`);
    assert.equal((html.match(/class="site-header hl-site-header print:hidden"/g) ?? []).length, 1, `shared header class on ${relPath}`);
    assert.ok(html.includes(`data-hl-header-page-kind="${kind}"`), `pageKind mismatch on ${relPath}`);
    assert.ok(html.includes(`data-hl-header-lang="${lang}"`), `header lang mismatch on ${relPath}`);
    assert.equal((html.match(/id="lang-vi"/g) ?? []).length, 1, `#lang-vi count on ${relPath}`);
    assert.equal((html.match(/id="lang-en"/g) ?? []).length, 1, `#lang-en count on ${relPath}`);
    assert.equal((html.match(/class="mobile-menu-toggle/g) ?? []).length, 1, `hamburger count on ${relPath}`);
    assert.equal((html.match(/id="hl-mobile-drawer"/g) ?? []).length, 1, `dialog count on ${relPath}`);
    assert.equal((html.match(/id="primary-navigation"/g) ?? []).length, 1, `fallback nav count on ${relPath}`);
    assert.equal((html.match(/id="react-calculators-root"/g) ?? []).length, 1, `calculator root count on ${relPath}`);

    const ids = extractIds(html);
    const duplicates = ids.filter((id, idx) => ids.indexOf(id) !== idx);
    assert.equal(duplicates.length, 0, `Duplicate IDs on ${relPath}: ${duplicates.join(', ')}`);
  }
});

test('08-10. logo, canonical 6 services, 3 Knowledge items, 5 calculators + Hub; zero leaked routes', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, lang } = page;
    const header = extractHeader(html);
    assert.ok(header.includes('src="/hailam-ec-logo.png"'), `logo src missing on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/" class="logo-box hl-nav-logo"`), `logo home link on ${relPath}`);

    const mega = extractDesktopMegaMenu(html);
    const megaSlugs = Array.from(mega.matchAll(/data-hl-service-slug="([^"]+)"/g)).map((m) => m[1]);
    assert.deepEqual(megaSlugs, [...NAVIGATION_SERVICE_SLUGS], `mega menu order mismatch on ${relPath}`);

    const dialog = extractDialog(html);
    const drawerServiceHrefs = Array.from(
      dialog.matchAll(new RegExp(`href="/${lang}/services/([^/"]+)/"`, 'g'))
    ).map((m) => m[1]);
    assert.deepEqual(drawerServiceHrefs, [...NAVIGATION_MOBILE_SERVICE_SLUGS], `drawer order mismatch on ${relPath}`);

    const knowledge = extractKnowledgeMenu(html);
    assert.equal((knowledge.match(/class="hl-dropdown-link"/g) ?? []).length, 3, `Knowledge item count on ${relPath}`);

    const tools = extractToolsMenu(html);
    assert.equal((tools.match(/class="hl-dropdown-link"/g) ?? []).length, 5, `Tools item count on ${relPath}`);
    for (const toolSlug of NAVIGATION_TOOL_SLUGS) {
      assert.ok(tools.includes(`href="/${lang}/tools/${toolSlug}/"`), `Missing tool ${toolSlug} on ${relPath}`);
    }
    assert.ok(tools.includes(`href="/${lang}/tools/"`), `Missing Tools Hub link on ${relPath}`);

    assert.ok(!html.includes('equipment-supply'), `equipment-supply leaked on ${relPath}`);
    assert.ok(!html.includes('/vi/projects/'), `/vi/projects/ leaked on ${relPath}`);
    assert.ok(!html.includes('/en/projects/'), `/en/projects/ leaked on ${relPath}`);
  }
});

test('11. Tools nav active on all 13 pages; active calculator marked in dropdown and drawer', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, kind, lang, slug } = page;
    const header = extractHeader(html);
    const toolsMenu = extractToolsMenu(html);
    const dialog = extractDialog(html);

    assert.ok(
      header.includes('class="hl-nav-trigger is-active" data-hl-nav-trigger="tools"'),
      `Tools desktop trigger not active on ${relPath}`
    );
    assert.ok(
      dialog.includes('class="hl-md-row hl-md-acc-trigger is-active"') &&
        dialog.includes('data-hl-md-accordion="tools"'),
      `Tools accordion not active in mobile drawer on ${relPath}`
    );

    const toolsCurrent = Array.from(toolsMenu.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)).map((m) => m[0]);
    const drawerCurrent = Array.from(dialog.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)).map((m) => m[0]);

    assert.equal(toolsCurrent.length, 1, `Expected 1 aria-current="page" in Tools menu on ${relPath}`);
    assert.equal(drawerCurrent.length, 1, `Expected 1 aria-current="page" in drawer on ${relPath}`);

    const expectedHref = kind === 'calculator' ? `/${lang}/tools/${slug}/` : `/${lang}/tools/`;
    assert.ok(toolsCurrent[0].includes(`href="${expectedHref}"`), `Tools menu current mismatch on ${relPath}: ${toolsCurrent[0]}`);
    assert.ok(drawerCurrent[0].includes(`href="${expectedHref}"`), `Drawer current mismatch on ${relPath}: ${drawerCurrent[0]}`);
  }
});

test('12-14. RFQ CTAs, homepage section anchors, alternate language links (5x2 + hubs + legacy)', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, kind, lang, slug } = page;
    const otherLang: NavigationLanguage = lang === 'vi' ? 'en' : 'vi';
    const expectedCta = `/${lang}/#contact`;
    assert.equal(extractHrefForClass(html, 'hl-nav-cta'), expectedCta, `desktop CTA href on ${relPath}`);
    assert.equal(extractHrefForClass(html, 'hl-mobile-drawer__cta'), expectedCta, `drawer CTA href on ${relPath}`);

    const header = extractHeader(html);
    assert.ok(header.includes(`href="/${lang}/#about"`), `About anchor missing lang prefix on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#services"`), `Services anchor missing lang prefix on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#projects"`), `Projects anchor missing lang prefix on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#contact"`), `Contact anchor missing lang prefix on ${relPath}`);

    const expectedSelf = kind === 'calculator' ? `/${lang}/tools/${slug}/` : `/${lang}/tools/`;
    const expectedPeer = kind === 'calculator' ? `/${otherLang}/tools/${slug}/` : `/${otherLang}/tools/`;
    assert.equal(extractHrefForId(html, `lang-${lang}`), expectedSelf, `self lang href on ${relPath}`);
    assert.equal(extractHrefForId(html, `lang-${otherLang}`), expectedPeer, `peer lang href on ${relPath}`);
    assert.equal(extractDataAlternateForId(html, `lang-${otherLang}`), expectedPeer, `data-alternate-href on ${relPath}`);
    assert.equal(extractDataAlternateForId(html, `lang-${lang}`), null, `self lang must not emit data-alternate-href on ${relPath}`);
  }

  // Routing helper checks: 5 slugs x 2 languages, legacy query, invalid query, active tool change
  for (const slug of NAVIGATION_TOOL_SLUGS) {
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: `/vi/tools/${slug}/`, search: '', hash: '', baseUrl: '/' }),
      `/en/tools/${slug}/`
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'vi', pathname: `/en/tools/${slug}/`, search: '', hash: '', baseUrl: '/' }),
      `/vi/tools/${slug}/`
    );
    assert.equal(
      resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/tools/', search: `?tool=${slug}`, hash: '', baseUrl: '/' }),
      `/en/tools/${slug}/`
    );
  }
  assert.equal(
    resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/tools.html', search: '?tool=plc-io-estimator', hash: '', baseUrl: '/' }),
    '/en/tools/plc-io-estimator/'
  );
  assert.equal(
    resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/tools.html', search: '?tool=not-a-real-tool', hash: '', baseUrl: '/' }),
    '/en/tools/'
  );
  assert.equal(
    resolveLanguageSwitchHref({ targetLang: 'en', pathname: '/vi/tools/', search: '?tool=invalid', hash: '', baseUrl: '/' }),
    '/en/tools/'
  );
});

test('15-16. head loads exact 4 ordered CSS stylesheets and matches homepage <noscript> R2 block', () => {
  const homeHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const homeNoJs = extractHeaderNoJsBlock(homeHtml);
  assert.ok(homeNoJs.includes('.hl-site-header .header-controls.hl-nav-actions{display:contents!important}'));

  for (const page of ALL_PAGES) {
    const head = extractHead(page.html);
    const stylesheets = extractStylesheetLinks(head).filter(
      (href) => href.startsWith('/src/') || href === '/index.css'
    );
    assert.deepEqual(stylesheets, [...EXPECTED_HEAD_STYLESHEETS], `CSS order mismatch on ${page.relPath}`);
    for (const forbidden of ['index.css', 'hero-slider.css', 'services.css', 'knowledge.css', 'project-pages.css']) {
      assert.ok(!head.includes(forbidden), `Forbidden stylesheet ${forbidden} on ${page.relPath}`);
    }
    assert.equal(extractHeaderNoJsBlock(page.html), homeNoJs, `noscript R2 block drift on ${page.relPath}`);
  }
});

test('17-19. Header sits outside #react-calculators-root, data-static-chrome="true", single initSiteHeader & live sync', () => {
  for (const page of ALL_PAGES) {
    const dialogEnd = page.html.indexOf('</dialog>');
    const rootStart = page.html.indexOf('id="react-calculators-root"');
    assert.ok(dialogEnd > -1 && rootStart > dialogEnd, `header/drawer must sit outside #react-calculators-root on ${page.relPath}`);
    assert.ok(page.html.includes('data-static-chrome="true"'), `missing data-static-chrome on ${page.relPath}`);
    if (page.kind === 'calculator') {
      assert.ok(page.html.includes(`data-tool="${page.slug}"`), `missing data-tool on ${page.relPath}`);
      assert.ok(page.html.includes('data-dedicated="true"'), `missing data-dedicated on ${page.relPath}`);
    }
  }

  const entry = fs.readFileSync(path.join(ROOT, 'src/tools-entry.tsx'), 'utf8');
  assert.ok(!entry.includes("import './tools.css'"), 'tools.css must load from <head>, not JS entry');
  assert.equal((entry.match(/initSiteHeader\s*\(/g) ?? []).length, 1, 'initSiteHeader must be called once');
  assert.ok(entry.includes('allowProjectRoutes: false'), 'project routes must stay disabled');
  assert.ok(entry.includes('renderPageChrome={!hasStaticChrome}'), 'must prevent duplicate React header');
  assert.ok(entry.includes('onActiveToolChange={() => siteHeader?.syncLanguageLinks()}'), 'must sync language links on tool change');

  const calc = fs.readFileSync(path.join(ROOT, 'src/components/Calculators.tsx'), 'utf8');
  assert.ok(calc.includes('if (!isDedicatedToolPage && typeof window !== \'undefined\')'), 'dedicated slug must ignore ?tool= override');
  assert.ok(calc.includes('window.history.replaceState(null, \'\', next);'), 'Hub switch must sync ?tool= via replaceState');
  assert.ok(calc.includes('onActiveToolChange?.(slug);'), 'Hub switch must invoke onActiveToolChange');
  assert.ok(!calc.includes('setInterval('), 'no polling allowed');
  assert.ok(!calc.includes('history.replaceState ='), 'no History API monkey-patching allowed');
});

test('20-23. SEO metadata, canonical, hreflang, JSON-LD, H1, and public/sitemap.xml integrity', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, kind, lang, slug, isLegacy } = page;
    const expectedCanonical = isLegacy
      ? 'https://hailamec.com/tools.html'
      : kind === 'calculator'
      ? `https://hailamec.com/${lang}/tools/${slug}/`
      : `https://hailamec.com/${lang}/tools/`;

    assert.ok(/<title>[^<]+<\/title>/.test(html), `missing title on ${relPath}`);
    assert.ok(/<meta name="description" content="[^"]+"/.test(html), `missing description on ${relPath}`);
    assert.ok(/<h1\b[^>]*>[^<]+<\/h1>/.test(html), `missing H1 on ${relPath}`);
    assert.ok(html.includes(`<link rel="canonical" href="${expectedCanonical}" />`), `canonical mismatch on ${relPath}`);
    assert.ok(html.includes('<script type="application/ld+json">'), `missing JSON-LD on ${relPath}`);
    if (kind === 'calculator') {
      assert.ok(html.includes(`<link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/tools/${slug}/" />`), `vi hreflang on ${relPath}`);
      assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="https://hailamec.com/en/tools/${slug}/" />`), `en hreflang on ${relPath}`);
    } else {
      assert.ok(html.includes('<link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/tools/" />'), `vi hreflang on ${relPath}`);
      assert.ok(html.includes('<link rel="alternate" hreflang="en" href="https://hailamec.com/en/tools/" />'), `en hreflang on ${relPath}`);
    }
  }

  const sitemapBuf = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'));
  const sha = crypto.createHash('sha256').update(sitemapBuf).digest('hex');
  assert.equal(sha, EXPECTED_SITEMAP_SHA, 'public/sitemap.xml SHA-256 drifted');
});

test('24-25. generator defaults to html-only and print CSS hides shared header without hiding print sheet', () => {
  const gen = fs.readFileSync(path.join(ROOT, 'scripts/generate-tools-pages.ts'), 'utf8');
  assert.ok(gen.includes("process.argv.includes('--write-sitemap')"), 'sitemap write must require explicit opt-in');
  assert.ok(gen.includes('if (options.writeSitemap)'), 'sitemap write must be guarded');

  const css = fs.readFileSync(path.join(ROOT, 'src/tools.css'), 'utf8');
  const printBlock = css.match(/@media print\s*\{[\s\S]*$/)?.[0] ?? '';
  assert.ok(printBlock.includes('.hl-topbar'), 'print CSS must hide .hl-topbar');
  assert.ok(printBlock.includes('.hl-site-header'), 'print CSS must hide .hl-site-header');
  assert.ok(printBlock.includes('#hl-mobile-drawer'), 'print CSS must hide #hl-mobile-drawer');
  assert.ok(printBlock.includes('#hl-mobile-drawer::backdrop'), 'print CSS must hide drawer backdrop');
  assert.ok(printBlock.includes('.calc-print-sheet'), 'print CSS must preserve .calc-print-sheet');
  assert.ok(printBlock.includes('.pcs-header'), 'print CSS must preserve .pcs-header');
  assert.ok(printBlock.includes('.pcs-header-top'), 'print CSS must preserve .pcs-header-top');
  assert.ok(!/^\s*header\s*\{[^}]*display\s*:\s*none/m.test(printBlock), 'must not use global header { display: none }');
});

test('26. serviceInfo CTA anchor allows wrapping on 320px mobile and preserves serviceInfo.href (12I.6B.3-R1)', () => {
  const calc = fs.readFileSync(path.join(ROOT, 'src/components/Calculators.tsx'), 'utf8');
  const match = calc.match(/\{serviceInfo && \(\s*<a([\s\S]*?)>\s*\{serviceInfo\.label\}/);
  assert.ok(match, 'Missing serviceInfo anchor in Calculators.tsx');
  const attrs = match[1];
  assert.ok(attrs.includes('href={serviceInfo.href}'), 'serviceInfo.href must remain intact');
  assert.ok(attrs.includes('max-w-full'), 'serviceInfo anchor missing max-w-full');
  assert.ok(attrs.includes('whitespace-normal'), 'serviceInfo anchor missing whitespace-normal');
  assert.ok(attrs.includes('text-center'), 'serviceInfo anchor missing text-center');
  assert.ok(!attrs.includes('whitespace-nowrap'), 'serviceInfo anchor must not contain whitespace-nowrap');
  assert.ok(!attrs.includes('shrink-0'), 'serviceInfo anchor must not contain shrink-0');
});

console.log('ALL tools-header-integration tests passed.');
