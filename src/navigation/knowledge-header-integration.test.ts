import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildArticleDetailHtml,
  buildHubPageHtml,
} from '../../scripts/generate-knowledge-pages';
import { TOPIC_CONTENT_MAP } from '../../content/video-topics-content';
import { validateAndBuildCatalog } from '../../scripts/import-video-catalog';
import {
  BASE_KNOWLEDGE_ARTICLES,
  buildEditorialPreviewCatalog,
  getPublishedStandaloneArticles,
} from '../knowledge/articles';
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
  '/src/knowledge.css',
  '/src/navigation/site-header-base.css',
  '/src/navigation/navigation.css',
  '/src/navigation/mobile-drawer.css',
] as const;

interface KnowledgePageEntry {
  kind: 'knowledge-hub' | 'knowledge-detail';
  lang: NavigationLanguage;
  slug: string | null;
  relPath: string;
  html: string;
}

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
}

function loadAllKnowledgePages(): KnowledgePageEntry[] {
  const pages: KnowledgePageEntry[] = [];
  for (const lang of LANGS) {
    const hubRel = `${lang}/knowledge/index.html`;
    pages.push({
      kind: 'knowledge-hub',
      lang,
      slug: null,
      relPath: hubRel,
      html: fs.readFileSync(path.join(ROOT, hubRel), 'utf8'),
    });

    const knowledgeDir = path.join(ROOT, lang, 'knowledge');
    for (const entry of fs.readdirSync(knowledgeDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const detailRel = `${lang}/knowledge/${entry.name}/index.html`;
      const fullPath = path.join(ROOT, detailRel);
      if (!fs.existsSync(fullPath)) continue;
      pages.push({
        kind: 'knowledge-detail',
        lang,
        slug: entry.name,
        relPath: detailRel,
        html: fs.readFileSync(fullPath, 'utf8'),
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
  assert.equal(blocks.length, 1, `Expected exactly 1 header <noscript><style> block, got ${blocks.length}`);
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

const ALL_PAGES = loadAllKnowledgePages();
const HUB_PAGES = ALL_PAGES.filter((p) => p.kind === 'knowledge-hub');
const DETAIL_PAGES = ALL_PAGES.filter((p) => p.kind === 'knowledge-detail');
const PUBLISHED_ARTICLES = getPublishedStandaloneArticles();
const READY_FOR_REVIEW_SLUGS = fs
  .readFileSync(path.join(ROOT, 'content/video-catalog.csv'), 'utf8')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .filter((line) => line.endsWith(',ready_for_review'))
  .map((line) => line.split(',')[1]);

test('1-2. exactly 2 Hub + 56 Detail HTML files exist and remove legacy dark header', () => {
  assert.equal(HUB_PAGES.length, 2);
  assert.equal(PUBLISHED_ARTICLES.length, 28);
  assert.equal(DETAIL_PAGES.length, 56);
  assert.equal(ALL_PAGES.length, 58);

  for (const page of ALL_PAGES) {
    assert.ok(
      !page.html.includes('bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20'),
      `legacy dark header remains on ${page.relPath}`
    );
    if (page.kind === 'knowledge-detail') {
      assert.ok(
        page.html.includes('<!-- hailam-generated:knowledge-article -->'),
        `missing knowledge marker on ${page.relPath}`
      );
    }
  }
});

test('3-5. single shared Top Bar, Site Header, lang switcher, and <dialog> outside React mount roots', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, kind, lang } = page;
    assert.equal((html.match(/class="top-bar hl-topbar"/g) ?? []).length, 1, `topbar count on ${relPath}`);
    assert.equal((html.match(/<header\b/g) ?? []).length, 1, `header count on ${relPath}`);
    assert.equal((html.match(/class="site-header hl-site-header print:hidden"/g) ?? []).length, 1, `shared header class on ${relPath}`);
    assert.ok(html.includes(`data-hl-header-page-kind="${kind}"`), `pageKind mismatch on ${relPath}`);
    assert.ok(html.includes(`data-hl-header-lang="${lang}"`), `header lang mismatch on ${relPath}`);
    assert.equal((html.match(/id="lang-vi"/g) ?? []).length, 1, `#lang-vi count on ${relPath}`);
    assert.equal((html.match(/id="lang-en"/g) ?? []).length, 1, `#lang-en count on ${relPath}`);
    assert.equal((html.match(/class="mobile-menu-toggle/g) ?? []).length, 1, `toggle count on ${relPath}`);
    assert.equal((html.match(/id="hl-mobile-drawer"/g) ?? []).length, 1, `dialog count on ${relPath}`);
    assert.ok(html.includes('aria-controls="hl-mobile-drawer"'), `toggle aria-controls on ${relPath}`);

    const dialogEnd = html.indexOf('</dialog>');
    const hubRootIdx = html.indexOf('id="react-knowledge-root"');
    const videoRootIdx = html.indexOf('id="react-video-player-root"');
    assert.ok(dialogEnd > -1, `missing </dialog> on ${relPath}`);
    if (hubRootIdx > -1) {
      assert.ok(dialogEnd < hubRootIdx, `header/dialog must sit outside #react-knowledge-root on ${relPath}`);
    }
    if (videoRootIdx > -1) {
      assert.ok(dialogEnd < videoRootIdx, `header/dialog must sit outside #react-video-player-root on ${relPath}`);
    }
  }
});

test('6-7. Knowledge nav trigger active on all 58 pages; aria-current="page" only on Hub root link', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, kind, lang } = page;
    const header = extractHeader(html);
    const dialog = extractDialog(html);

    assert.ok(
      header.includes('class="hl-nav-trigger is-active" data-hl-nav-trigger="knowledge"'),
      `Knowledge desktop trigger not active on ${relPath}`
    );
    assert.ok(
      dialog.includes('class="hl-md-row hl-md-acc-trigger is-active"') &&
        dialog.includes('data-hl-md-accordion="knowledge"'),
      `Knowledge accordion not active in mobile drawer on ${relPath}`
    );

    const knowledgeMenu = extractKnowledgeMenu(html);
    const knowledgeCurrent = Array.from(knowledgeMenu.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)).map((m) => m[0]);
    const headerNavCurrent = Array.from(header.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g))
      .map((m) => m[0])
      .filter((tag) => !tag.includes(`id="lang-${lang}"`));
    const drawerCurrent = Array.from(dialog.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)).map((m) => m[0]);

    if (kind === 'knowledge-hub') {
      assert.equal(knowledgeCurrent.length, 1, `Expected 1 aria-current="page" in Knowledge menu on hub ${relPath}`);
      assert.ok(
        knowledgeCurrent[0].includes(`href="/${lang}/knowledge/"`) && !knowledgeCurrent[0].includes('?type='),
        `Hub Knowledge menu aria-current mismatch on ${relPath}: ${knowledgeCurrent[0]}`
      );
      assert.ok(
        headerNavCurrent.length >= 1 &&
          headerNavCurrent.every((tag) => tag.includes(`href="/${lang}/knowledge/"`) && !tag.includes('?type=')),
        `Hub header nav aria-current mismatch on ${relPath}: ${headerNavCurrent.join(', ')}`
      );
      assert.equal(drawerCurrent.length, 1, `Expected 1 aria-current="page" in drawer on hub ${relPath}`);
      assert.ok(
        drawerCurrent[0].includes(`href="/${lang}/knowledge/"`),
        `Hub drawer aria-current mismatch on ${relPath}: ${drawerCurrent[0]}`
      );
    } else {
      assert.equal(knowledgeCurrent.length, 0, `Detail Knowledge menu must not set aria-current="page" on ${relPath}`);
      assert.equal(headerNavCurrent.length, 0, `Detail header nav must not set aria-current="page" on ${relPath}`);
      assert.equal(drawerCurrent.length, 0, `Detail drawer must not set aria-current="page" on ${relPath}`);
    }
  }
});

test('8-9. canonical 6 services, 3 Knowledge items, 5 Tools + Hub; zero leaked routes or drafts', () => {
  assert.equal(NAVIGATION_SERVICE_SLUGS[0], 'instrumentation-control');
  assert.equal(NAVIGATION_MOBILE_SERVICE_SLUGS[0], 'instrumentation-control');
  assert.equal(READY_FOR_REVIEW_SLUGS.length, 6);

  for (const page of ALL_PAGES) {
    const { html, relPath, lang } = page;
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
    assert.ok(knowledge.includes(`href="/${lang}/knowledge/"`), `Knowledge hub link on ${relPath}`);
    assert.ok(knowledge.includes(`href="/${lang}/knowledge/?type=video"`), `Knowledge video filter on ${relPath}`);
    assert.ok(knowledge.includes(`href="/${lang}/knowledge/?type=article"`), `Knowledge article filter on ${relPath}`);

    const tools = extractToolsMenu(html);
    assert.equal((tools.match(/class="hl-dropdown-link"/g) ?? []).length, 5, `Tools item count on ${relPath}`);
    for (const toolSlug of NAVIGATION_TOOL_SLUGS) {
      assert.ok(tools.includes(`href="/${lang}/tools/${toolSlug}/"`), `Missing tool ${toolSlug} on ${relPath}`);
    }
    assert.ok(tools.includes(`href="/${lang}/tools/"`), `Missing Tools Hub link on ${relPath}`);

    assert.ok(!html.includes('equipment-supply'), `equipment-supply leaked on ${relPath}`);
    assert.ok(!html.includes('/vi/projects/'), `/vi/projects/ leaked on ${relPath}`);
    assert.ok(!html.includes('/en/projects/'), `/en/projects/ leaked on ${relPath}`);
    for (const draftSlug of READY_FOR_REVIEW_SLUGS) {
      assert.ok(!html.includes(draftSlug), `ready_for_review slug ${draftSlug} leaked on ${relPath}`);
    }
  }
});

test('10-11. Header CTA, Drawer CTA, logo, and homepage section anchors route correctly', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, lang } = page;
    const expectedCta = `/${lang}/#contact`;
    assert.equal(extractHrefForClass(html, 'hl-nav-cta'), expectedCta, `desktop CTA href on ${relPath}`);
    assert.equal(extractHrefForClass(html, 'hl-mobile-drawer__cta'), expectedCta, `drawer CTA href on ${relPath}`);

    const header = extractHeader(html);
    assert.ok(header.includes(`href="/${lang}/" class="logo-box hl-nav-logo"`), `logo home link on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#about"`), `About anchor missing lang prefix on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#services"`), `Services anchor missing lang prefix on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#projects"`), `Projects anchor missing lang prefix on ${relPath}`);
    assert.ok(header.includes(`href="/${lang}/#contact"`), `Contact anchor missing lang prefix on ${relPath}`);
  }
});

test('12. Language switcher alternate URLs verified on 2 Hubs and all 28x2=56 detail directions', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, lang, kind, slug } = page;
    const otherLang: NavigationLanguage = lang === 'vi' ? 'en' : 'vi';
    const expectedSelf = kind === 'knowledge-hub' ? `/${lang}/knowledge/` : `/${lang}/knowledge/${slug}/`;
    const expectedPeer = kind === 'knowledge-hub' ? `/${otherLang}/knowledge/` : `/${otherLang}/knowledge/${slug}/`;

    assert.equal(extractHrefForId(html, `lang-${lang}`), expectedSelf, `self lang href on ${relPath}`);
    assert.equal(extractHrefForId(html, `lang-${otherLang}`), expectedPeer, `peer lang href on ${relPath}`);
    assert.equal(extractDataAlternateForId(html, `lang-${otherLang}`), expectedPeer, `data-alternate-href on ${relPath}`);
    assert.equal(extractDataAlternateForId(html, `lang-${lang}`), null, `self lang must not set data-alternate-href on ${relPath}`);
  }

  // Filter preservation on Hub switch (valid kept, invalid stripped)
  assert.equal(
    resolveLanguageSwitchHref({
      targetLang: 'en',
      pathname: '/vi/knowledge/',
      search: '?q=plc%204-20mA&category=plc-scada&collection=signal-loops&type=video&utm_source=test&bad=<script>',
      hash: '',
      baseUrl: '/',
    }),
    '/en/knowledge/?q=plc+4-20mA&category=plc-scada&collection=signal-loops&type=video'
  );
  assert.equal(
    resolveLanguageSwitchHref({
      targetLang: 'vi',
      pathname: '/en/knowledge/',
      search: '?type=all&category=INVALID_CAT&collection=bad..col&q=',
      hash: '',
      baseUrl: '/',
    }),
    '/vi/knowledge/'
  );

  // Detail page alternate resolution must prefer explicit alternateHref (never naive prefix swap)
  assert.equal(
    resolveLanguageSwitchHref({
      targetLang: 'en',
      pathname: '/vi/knowledge/bai-viet-tieng-viet/',
      search: '?utm=drop',
      hash: '#sec-1',
      baseUrl: '/',
      alternateHref: 'https://hailamec.com/en/knowledge/english-article-slug/',
    }),
    '/en/knowledge/english-article-slug/'
  );
  assert.equal(
    resolveLanguageSwitchHref({
      targetLang: 'en',
      pathname: '/vi/knowledge/unpaired-slug/',
      search: '',
      hash: '',
      baseUrl: '/',
      alternateHref: null,
    }),
    '/en/knowledge/'
  );
});

test('13-14. head loads exact 4 ordered CSS stylesheets and excludes hero-slider.css / index.css', () => {
  for (const page of ALL_PAGES) {
    const head = extractHead(page.html);
    const stylesheets = extractStylesheetLinks(head).filter(
      (href) => href.startsWith('/src/') || href === '/index.css'
    );
    assert.deepEqual(stylesheets, [...EXPECTED_HEAD_STYLESHEETS], `stylesheet order mismatch on ${page.relPath}`);
    assert.ok(!head.includes('hero-slider.css'), `hero-slider.css must not load on ${page.relPath}`);
    assert.ok(!head.includes('href="/index.css"'), `homepage index.css must not load on ${page.relPath}`);
  }
});

test('15. header <noscript><style> matches homepage Phase 12J.3-R2 fallback byte-for-byte', () => {
  const homeHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const homeNoJs = extractHeaderNoJsBlock(homeHtml);
  assert.ok(homeNoJs.includes('.hl-site-header .header-controls.hl-nav-actions{display:contents!important}'));
  assert.ok(homeNoJs.includes('.hl-site-header #primary-navigation.main-nav{flex:0 0 100%;flex-wrap:wrap!important;'));

  for (const page of ALL_PAGES) {
    assert.equal(extractHeaderNoJsBlock(page.html), homeNoJs, `noscript R2 block drift on ${page.relPath}`);
  }
});

test('16-17. Top Bar contact data matches verified company values and logo uses /hailam-ec-logo.png', () => {
  for (const page of ALL_PAGES) {
    const { html, relPath, lang } = page;
    assert.ok(html.includes('mailto:info@hailamec.com'), `email missing on ${relPath}`);
    assert.ok(html.includes('tel:+84364518980'), `tel missing on ${relPath}`);
    assert.ok(html.includes('(+84) 364 518 980'), `display phone missing on ${relPath}`);
    assert.ok(html.includes('https://www.tiktok.com/@hailam.ec'), `TikTok missing on ${relPath}`);
    assert.ok(html.includes('https://www.facebook.com/profile.php?id=61580355839912'), `Facebook missing on ${relPath}`);
    assert.ok(html.includes('src="/hailam-ec-logo.png"'), `logo src missing on ${relPath}`);
    const expectedHours =
      lang === 'vi'
        ? 'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)'
        : 'Working Hours: Mon - Sat (8:00 - 17:00)';
    assert.ok(html.includes(expectedHours), `working hours mismatch on ${relPath}`);
  }
});

test('18-19. zero duplicate HTML IDs and safe markup across all 58 pages', () => {
  for (const page of ALL_PAGES) {
    const ids = extractIds(page.html);
    const duplicates = ids.filter((id, idx) => ids.indexOf(id) !== idx);
    assert.equal(duplicates.length, 0, `Duplicate IDs on ${page.relPath}: ${duplicates.join(', ')}`);
    assert.ok(!page.html.includes('dangerouslySetInnerHTML'), `unsafe HTML on ${page.relPath}`);
    assert.ok(!page.html.includes('javascript:'), `unsafe javascript: link on ${page.relPath}`);
  }
});

test('20-21. knowledge-entry.tsx & KnowledgeHub.tsx wire live language sync without polling or monkey-patching', () => {
  const entry = fs.readFileSync(path.join(ROOT, 'src/knowledge-entry.tsx'), 'utf8');
  assert.ok(!entry.includes("import './knowledge.css'"), 'knowledge.css must load from <head>, not JS entry');
  assert.ok(!entry.includes('render-site-header'), 'browser entry must not import server renderer');
  assert.equal((entry.match(/initSiteHeader\s*\(/g) ?? []).length, 1, 'initSiteHeader should be called exactly once');
  assert.ok(entry.includes('allowProjectRoutes: false'), 'project routes must remain disabled');
  assert.ok(entry.includes('onUrlChange={() => siteHeader?.syncLanguageLinks()}'), 'Hub must notify header on URL change');
  assert.ok(entry.includes('EngineeringVideoPlayer'), 'video player mount must remain wired');
  assert.ok(entry.includes('initConsentBanner(lang)'), 'consent banner must remain wired');
  assert.ok(entry.includes('initFloatingContact(lang)'), 'floating contact must remain wired');
  assert.ok(entry.includes('initAnalytics()'), 'analytics init must remain wired');

  const hub = fs.readFileSync(path.join(ROOT, 'src/components/KnowledgeHub.tsx'), 'utf8');
  assert.ok(hub.includes('window.history.replaceState(null, \'\', next);'), 'expected replaceState site');
  assert.ok(hub.includes('onUrlChangeRef.current?.();'), 'onUrlChange must fire immediately after replaceState');
  assert.ok(!hub.includes('setInterval'), 'no polling allowed');
  assert.ok(!hub.includes('history.replaceState ='), 'no History API monkey-patching allowed');
});

test('22. editorial preview renders banner, noindex, shared Site Header, noscript R2, and 4 ordered CSS', () => {
  const rawCsv = fs.readFileSync(path.join(ROOT, 'content/video-catalog.csv'), 'utf8');
  const validation = validateAndBuildCatalog(rawCsv, {
    contentMap: TOPIC_CONTENT_MAP,
    requireRichContent: true,
    mode: 'preview',
  });
  assert.equal(validation.errors.length, 0, 'preview catalog validation errors');
  const previewCatalog = buildEditorialPreviewCatalog(
    validation.publishedEntries,
    BASE_KNOWLEDGE_ARTICLES
  );
  const sample = previewCatalog.find((a) => READY_FOR_REVIEW_SLUGS.includes(a.slug));
  assert.ok(sample, 'Expected at least 1 ready_for_review preview article');

  const previewHub = buildHubPageHtml('vi', {
    isPreview: true,
    allArticles: previewCatalog,
    previewCounts: { published: 28, readyForReview: 6 },
  });
  const previewDetail = buildArticleDetailHtml(sample, 'vi', {
    isPreview: true,
    allArticles: previewCatalog,
    previewCounts: { published: 28, readyForReview: 6 },
  });

  for (const [label, html, expectedKind] of [
    ['preview hub', previewHub, 'knowledge-hub'],
    ['preview detail', previewDetail, 'knowledge-detail'],
  ] as const) {
    assert.ok(html.includes('content="noindex, nofollow"'), `missing noindex on ${label}`);
    assert.ok(html.includes('role="note"'), `missing preview banner on ${label}`);
    assert.ok(html.includes(`data-hl-header-page-kind="${expectedKind}"`), `missing shared header on ${label}`);
    assert.ok(html.includes('id="hl-mobile-drawer"'), `missing drawer on ${label}`);
    const bannerIdx = html.indexOf('role="note"');
    const topBarIdx = html.indexOf('class="top-bar hl-topbar"');
    assert.ok(bannerIdx > -1 && topBarIdx > bannerIdx, `preview banner must sit above Top Bar on ${label}`);
    const headStyles = extractStylesheetLinks(extractHead(html)).filter(
      (href) => href.startsWith('/src/') || href === '/index.css'
    );
    assert.deepEqual(headStyles, [...EXPECTED_HEAD_STYLESHEETS], `preview CSS order mismatch on ${label}`);
    extractHeaderNoJsBlock(html);
  }
});

test('23. SEO metadata, canonical, hreflang, JSON-LD, and video mount roots remain intact', () => {
  let videoRootCount = 0;
  for (const page of ALL_PAGES) {
    const { html, relPath, lang, kind, slug } = page;
    const expectedCanonical =
      kind === 'knowledge-hub'
        ? `https://hailamec.com/${lang}/knowledge/`
        : `https://hailamec.com/${lang}/knowledge/${slug}/`;
    const otherLang: NavigationLanguage = lang === 'vi' ? 'en' : 'vi';
    const expectedOther =
      kind === 'knowledge-hub'
        ? `https://hailamec.com/${otherLang}/knowledge/`
        : `https://hailamec.com/${otherLang}/knowledge/${slug}/`;

    assert.ok(/<title>[^<]+<\/title>/.test(html), `missing title on ${relPath}`);
    assert.ok(/<meta name="description" content="[^"]+"/.test(html), `missing description on ${relPath}`);
    assert.ok(html.includes(`<link rel="canonical" href="${expectedCanonical}" />`), `canonical mismatch on ${relPath}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="${lang}" href="${expectedCanonical}" />`), `self hreflang on ${relPath}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="${otherLang}" href="${expectedOther}" />`), `peer hreflang on ${relPath}`);
    assert.ok(html.includes('<script type="application/ld+json">'), `JSON-LD missing on ${relPath}`);
    if (html.includes('id="react-video-player-root"')) videoRootCount++;
  }
  assert.ok(videoRootCount > 0, 'Expected video detail pages to retain #react-video-player-root');
});

console.log('ALL knowledge-header-integration tests passed.');
