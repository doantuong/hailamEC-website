import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  NAVIGATION_MOBILE_SERVICE_SLUGS,
  NAVIGATION_SERVICE_SLUGS,
  NAVIGATION_TOOL_SLUGS,
} from './navigation-data';
import type { NavigationLanguage } from './navigation-types';

const ROOT = process.cwd();

const EXPECTED_SERVICE_SLUGS = [
  'instrumentation-control',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'engineering-outsourcing',
  'commissioning-troubleshooting',
] as const;

const EXPECTED_HEAD_STYLESHEETS = [
  '/src/services.css',
  '/src/navigation/site-header-base.css',
  '/src/navigation/navigation.css',
  '/src/navigation/mobile-drawer.css',
] as const;

const LANGS: readonly NavigationLanguage[] = ['vi', 'en'];

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
}

function readServiceHtml(lang: NavigationLanguage, slug: string): string {
  return fs.readFileSync(path.join(ROOT, lang, 'services', slug, 'index.html'), 'utf8');
}

function extractHeaderNoJsBlock(html: string): string {
  const blocks = html.match(/<noscript><style>[\s\S]*?<\/style><\/noscript>/g) ?? [];
  assert.equal(blocks.length, 1, `Expected exactly 1 header <noscript><style> block, got ${blocks.length}`);
  return blocks[0];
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

function extractStylesheetLinks(headHtml: string): string[] {
  const hrefs: string[] = [];
  const regex = /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(headHtml)) !== null) {
    hrefs.push(match[1]);
  }
  return hrefs;
}

function extractHead(html: string): string {
  const match = html.match(/<head>[\s\S]*?<\/head>/);
  assert.ok(match, 'Missing <head>');
  return match[0];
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

function extractDesktopMegaMenu(html: string): string {
  const match = html.match(/<div id="hl-menu-services"[\s\S]*?<div id="hl-menu-knowledge"/);
  assert.ok(match, 'Missing #hl-menu-services block');
  return match[0];
}

function extractToolsMenu(html: string): string {
  const match = html.match(/<div id="hl-menu-tools"[\s\S]*?<\/nav>/);
  assert.ok(match, 'Missing #hl-menu-tools block');
  return match[0];
}

function extractKnowledgeMenu(html: string): string {
  const match = html.match(/<div id="hl-menu-knowledge"[\s\S]*?<div id="hl-menu-tools"/);
  assert.ok(match, 'Missing #hl-menu-knowledge block');
  return match[0];
}

function extractDialog(html: string): string {
  const match = html.match(/<dialog id="hl-mobile-drawer"[\s\S]*?<\/dialog>/);
  assert.ok(match, 'Missing #hl-mobile-drawer dialog');
  return match[0];
}

function extractHeader(html: string): string {
  const match = html.match(/<header\b[\s\S]*?<\/header>/);
  assert.ok(match, 'Missing <header>');
  return match[0];
}

const ALL_PAGES = LANGS.flatMap((lang) =>
  EXPECTED_SERVICE_SLUGS.map((slug) => ({
    lang,
    slug,
    html: readServiceHtml(lang, slug),
  }))
);

test('1-2. exactly 12 service HTML files exist and remove legacy dark header / <details> mobile menu', () => {
  assert.equal(ALL_PAGES.length, 12);
  for (const { lang, slug, html } of ALL_PAGES) {
    assert.ok(html.includes('<!-- hailam-generated:service-page -->'), `missing marker on ${lang}/${slug}`);
    assert.ok(!html.includes('bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20'), `legacy dark header remains on ${lang}/${slug}`);
    assert.ok(!html.includes('details class="lg:hidden'), `legacy <details> mobile menu remains on ${lang}/${slug}`);
  }
});

test('3-5. single shared Top Bar, Site Header (pageKind=service), and static <dialog> mobile drawer', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    assert.equal((html.match(/class="top-bar hl-topbar"/g) ?? []).length, 1, `topbar count on ${lang}/${slug}`);
    assert.equal((html.match(/<header\b/g) ?? []).length, 1, `header count on ${lang}/${slug}`);
    assert.equal((html.match(/class="site-header hl-site-header print:hidden"/g) ?? []).length, 1, `shared header class on ${lang}/${slug}`);
    assert.ok(html.includes(`data-hl-header-page-kind="service"`), `pageKind mismatch on ${lang}/${slug}`);
    assert.ok(html.includes(`data-hl-header-lang="${lang}"`), `header lang mismatch on ${lang}/${slug}`);
    assert.equal((html.match(/id="hl-mobile-drawer"/g) ?? []).length, 1, `dialog count on ${lang}/${slug}`);
    assert.ok(html.includes('aria-controls="hl-mobile-drawer"'), `toggle aria-controls on ${lang}/${slug}`);
  }
});

test('6-7. desktop Services trigger active and aria-current="page" set only on current service', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    assert.ok(
      html.includes('class="hl-nav-trigger is-active" data-hl-nav-trigger="services"'),
      `Services desktop trigger not active on ${lang}/${slug}`
    );
    const mega = extractDesktopMegaMenu(html);
    const currentLinks = Array.from(
      mega.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)
    ).map((m) => m[0]);
    assert.equal(currentLinks.length, 1, `Expected 1 current service in mega menu on ${lang}/${slug}`);
    assert.ok(
      currentLinks[0].includes(`data-hl-service-slug="${slug}"`),
      `Current mega menu link mismatch on ${lang}/${slug}: ${currentLinks[0]}`
    );

    const dialog = extractDialog(html);
    assert.ok(
      dialog.includes('class="hl-md-row hl-md-acc-trigger is-active"') &&
        dialog.includes('data-hl-md-accordion="services"'),
      `Services accordion not active in mobile drawer on ${lang}/${slug}`
    );
    const drawerCurrent = Array.from(
      dialog.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)
    ).map((m) => m[0]);
    assert.equal(drawerCurrent.length, 1, `Expected 1 current link in drawer on ${lang}/${slug}`);
    assert.ok(
      drawerCurrent[0].includes(`href="/${lang}/services/${slug}/"`),
      `Current drawer link mismatch on ${lang}/${slug}: ${drawerCurrent[0]}`
    );
  }
});

test('8-9. all 6 enabled services appear in canonical I&C-first order with zero equipment-supply or project links', () => {
  assert.equal(NAVIGATION_SERVICE_SLUGS[0], 'instrumentation-control');
  assert.equal(NAVIGATION_MOBILE_SERVICE_SLUGS[0], 'instrumentation-control');
  for (const { lang, slug, html } of ALL_PAGES) {
    const mega = extractDesktopMegaMenu(html);
    const megaSlugs = Array.from(mega.matchAll(/data-hl-service-slug="([^"]+)"/g)).map((m) => m[1]);
    assert.deepEqual(megaSlugs, [...NAVIGATION_SERVICE_SLUGS], `mega menu order mismatch on ${lang}/${slug}`);

    const dialog = extractDialog(html);
    const drawerServiceHrefs = Array.from(
      dialog.matchAll(new RegExp(`href="/${lang}/services/([^/"]+)/"`, 'g'))
    ).map((m) => m[1]);
    assert.deepEqual(drawerServiceHrefs, [...NAVIGATION_MOBILE_SERVICE_SLUGS], `drawer order mismatch on ${lang}/${slug}`);

    assert.ok(!html.includes('equipment-supply'), `equipment-supply leaked on ${lang}/${slug}`);
    assert.ok(!html.includes('/vi/projects/'), `/vi/projects/ leaked on ${lang}/${slug}`);
    assert.ok(!html.includes('/en/projects/'), `/en/projects/ leaked on ${lang}/${slug}`);
  }
});

test('10-11. Header CTA and Mobile Drawer CTA route to exact service-aware RFQ URL', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    const expectedRfq = `/${lang}/?service=${slug}&intent=quote#contact`;
    assert.equal(extractHrefForClass(html, 'hl-nav-cta'), expectedRfq, `desktop CTA href on ${lang}/${slug}`);
    assert.equal(extractHrefForClass(html, 'hl-mobile-drawer__cta'), expectedRfq, `drawer CTA href on ${lang}/${slug}`);
  }
});

test('12. Knowledge menu has 3 items and Tools menu has 5 calculators + Tools Hub', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    const knowledge = extractKnowledgeMenu(html);
    const kLinks = knowledge.match(/class="hl-dropdown-link"/g) ?? [];
    assert.equal(kLinks.length, 3, `Knowledge item count on ${lang}/${slug}`);
    assert.ok(knowledge.includes(`href="/${lang}/knowledge/"`), `Knowledge hub link on ${lang}/${slug}`);
    assert.ok(knowledge.includes(`href="/${lang}/knowledge/?type=video"`), `Knowledge video filter on ${lang}/${slug}`);
    assert.ok(knowledge.includes(`href="/${lang}/knowledge/?type=article"`), `Knowledge article filter on ${lang}/${slug}`);

    const tools = extractToolsMenu(html);
    const tLinks = tools.match(/class="hl-dropdown-link"/g) ?? [];
    assert.equal(tLinks.length, 5, `Tools item count on ${lang}/${slug}`);
    for (const toolSlug of NAVIGATION_TOOL_SLUGS) {
      assert.ok(tools.includes(`href="/${lang}/tools/${toolSlug}/"`), `Missing tool ${toolSlug} on ${lang}/${slug}`);
    }
    assert.ok(tools.includes(`href="/${lang}/tools/"`), `Missing Tools Hub link on ${lang}/${slug}`);
  }
});

test('13. Language switcher routes to exact opposite-language service URL (12/12 directions)', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    const otherLang: NavigationLanguage = lang === 'vi' ? 'en' : 'vi';
    const selfHref = `/${lang}/services/${slug}/`;
    const otherHref = `/${otherLang}/services/${slug}/`;
    assert.equal(extractHrefForId(html, `lang-${lang}`), selfHref, `self lang href on ${lang}/${slug}`);
    assert.equal(extractHrefForId(html, `lang-${otherLang}`), otherHref, `peer lang href on ${lang}/${slug}`);
    assert.equal(extractDataAlternateForId(html, `lang-${otherLang}`), otherHref, `data-alternate-href on ${lang}/${slug}`);
    assert.equal(extractDataAlternateForId(html, `lang-${lang}`), null, `self lang must not set data-alternate-href on ${lang}/${slug}`);
  }
});

test('14-15. head loads exact 4 ordered CSS stylesheets and excludes hero-slider.css / index.css', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    const head = extractHead(html);
    const stylesheets = extractStylesheetLinks(head).filter((href) => href.startsWith('/src/') || href === '/index.css');
    assert.deepEqual(stylesheets, [...EXPECTED_HEAD_STYLESHEETS], `stylesheet order mismatch on ${lang}/${slug}`);
    assert.ok(!head.includes('hero-slider.css'), `hero-slider.css must not load on ${lang}/${slug}`);
    assert.ok(!head.includes('href="/index.css"'), `homepage index.css must not load on ${lang}/${slug}`);
  }
});

test('16. header <noscript><style> matches homepage Phase 12J.3-R2 fallback byte-for-byte', () => {
  const homeHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const homeNoJs = extractHeaderNoJsBlock(homeHtml);
  assert.ok(homeNoJs.includes('.hl-site-header .header-controls.hl-nav-actions{display:contents!important}'));
  assert.ok(homeNoJs.includes('.hl-site-header #primary-navigation.main-nav{flex:0 0 100%;flex-wrap:wrap!important;'));

  for (const { lang, slug, html } of ALL_PAGES) {
    const serviceNoJs = extractHeaderNoJsBlock(html);
    assert.equal(serviceNoJs, homeNoJs, `noscript R2 block drift on ${lang}/${slug}`);
  }
});

test('17-18. Top Bar contact data matches verified company values and logo uses /hailam-ec-logo.png', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    assert.ok(html.includes('mailto:info@hailamec.com'), `email missing on ${lang}/${slug}`);
    assert.ok(html.includes('tel:+84364518980'), `tel missing on ${lang}/${slug}`);
    assert.ok(html.includes('(+84) 364 518 980'), `display phone missing on ${lang}/${slug}`);
    assert.ok(html.includes('https://www.tiktok.com/@hailam.ec'), `TikTok missing on ${lang}/${slug}`);
    assert.ok(html.includes('https://www.facebook.com/profile.php?id=61580355839912'), `Facebook missing on ${lang}/${slug}`);
    assert.ok(html.includes('src="/hailam-ec-logo.png"'), `logo src missing on ${lang}/${slug}`);
    const expectedHours =
      lang === 'vi'
        ? 'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)'
        : 'Working Hours: Mon - Sat (8:00 - 17:00)';
    assert.ok(html.includes(expectedHours), `working hours mismatch on ${lang}/${slug}`);
    const header = extractHeader(html);
    assert.ok(header.includes(`href="/${lang}/" class="logo-box hl-nav-logo"`), `logo home link on ${lang}/${slug}`);
  }
});

test('19-20. zero duplicate HTML IDs and safe links across all 12 service pages', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    const ids = extractIds(html);
    const unique = new Set(ids);
    const duplicates = ids.filter((id, idx) => ids.indexOf(id) !== idx);
    assert.equal(ids.length, unique.size, `Duplicate IDs on ${lang}/${slug}: ${duplicates.join(', ')}`);

    assert.ok(!html.includes('dangerouslySetInnerHTML'));
    assert.ok(!html.includes('javascript:'));
  }
});

test('21-22. services-entry.tsx wires initSiteHeader once, drops CSS import, and keeps diagram dialog/analytics', () => {
  const entry = fs.readFileSync(path.join(ROOT, 'src/services-entry.tsx'), 'utf8');
  assert.ok(!entry.includes("import './services.css'"), 'services.css must be loaded from head, not JS entry');
  assert.ok(!entry.includes('render-site-header'), 'browser entry must not import server renderer');
  assert.equal((entry.match(/initSiteHeader\s*\(/g) ?? []).length, 1, 'initSiteHeader should be called exactly once');
  assert.ok(entry.includes('allowProjectRoutes: false'), 'project routes must remain disabled');
  assert.ok(entry.includes('initDiagramEnlargement(lang)'), 'diagram zoom modal must stay wired');
  assert.ok(entry.includes('initConsentBanner(lang)'), 'consent banner must stay wired');
  assert.ok(entry.includes('initFloatingContact(lang)'), 'floating contact must stay wired');
  assert.ok(entry.includes('initAnalytics()'), 'analytics init must stay wired');

  const controller = fs.readFileSync(path.join(ROOT, 'src/navigation/site-header-controller.ts'), 'utf8');
  assert.ok(!controller.includes('node:'), 'site-header-controller.ts must not import Node modules');
  assert.ok(!controller.includes('render-site-header'), 'site-header-controller.ts must not import server renderer');
});

test('23-24. SEO metadata, JSON-LD, and diagram enlargement trigger remain intact on all 12 pages', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    assert.ok(/<title>[^<]+<\/title>/.test(html), `missing title on ${lang}/${slug}`);
    assert.ok(/<meta name="description" content="[^"]+"/.test(html), `missing description on ${lang}/${slug}`);
    assert.ok(html.includes(`<link rel="canonical" href="https://hailamec.com/${lang}/services/${slug}/" />`), `canonical mismatch on ${lang}/${slug}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/services/${slug}/" />`), `vi hreflang on ${lang}/${slug}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="https://hailamec.com/en/services/${slug}/" />`), `en hreflang on ${lang}/${slug}`);
    assert.ok(html.includes('<script type="application/ld+json">'), `JSON-LD missing on ${lang}/${slug}`);
    assert.ok(html.includes('data-diagram-zoom-trigger="true"'), `diagram zoom trigger missing on ${lang}/${slug}`);
  }
});

test('25. shared homepage section links inside service header prefix /{lang}/#...', () => {
  for (const { lang, slug, html } of ALL_PAGES) {
    const header = extractHeader(html);
    assert.ok(header.includes(`href="/${lang}/#about"`), `About anchor missing lang prefix on ${lang}/${slug}`);
    assert.ok(header.includes(`href="/${lang}/#services"`), `Services anchor missing lang prefix on ${lang}/${slug}`);
    assert.ok(header.includes(`href="/${lang}/#projects"`), `Projects anchor missing lang prefix on ${lang}/${slug}`);
    assert.ok(header.includes(`href="/${lang}/#contact"`), `Contact anchor missing lang prefix on ${lang}/${slug}`);
  }
});

test('26. technical-guidance insight CTA allows wrapping on environmental-monitoring at 320px (12I.6B.2-R1)', () => {
  for (const lang of LANGS) {
    const html = readServiceHtml(lang, 'environmental-monitoring');
    const sectionMatch = html.match(/<section[^>]*id="technical-guidance"[\s\S]*?<\/section>/);
    assert.ok(sectionMatch, `Missing #technical-guidance section on ${lang}/environmental-monitoring`);
    const ctaMatch = sectionMatch[0].match(/<a\b[^>]*class="[^"]*svc-interactive[^"]*"[^>]*>/);
    assert.ok(ctaMatch, `Missing technical-guidance CTA on ${lang}/environmental-monitoring`);
    assert.ok(
      ctaMatch[0].includes('max-w-full whitespace-normal text-center'),
      `CTA missing wrapping classes on ${lang}/environmental-monitoring: ${ctaMatch[0]}`
    );
    assert.ok(
      !ctaMatch[0].includes('whitespace-nowrap'),
      `CTA must not retain whitespace-nowrap on ${lang}/environmental-monitoring: ${ctaMatch[0]}`
    );
  }
});

console.log('ALL service-header-integration tests passed.');
