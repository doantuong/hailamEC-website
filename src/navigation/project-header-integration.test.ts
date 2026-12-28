import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  PROJECT_PREVIEW_FIXTURES,
  PROJECT_PREVIEW_RECORDS,
} from '../../scripts/fixtures/project-preview-fixtures';
import {
  GENERATED_PROJECT_MARKER,
  buildProjectCaseStudyPageHtml,
  buildProjectHubPageHtml,
  generateProjectPages,
} from '../../scripts/generate-project-pages';
import { PROJECT_RECORDS } from '../projects/project-data';
import {
  buildProjectCaseStudyBySlug,
  buildProjectPortfolioCollection,
} from '../projects/public-view-models';
import type { MediaFileInspection } from '../projects/types';
import {
  NAVIGATION_MOBILE_SERVICE_SLUGS,
  NAVIGATION_SERVICE_SLUGS,
  NAVIGATION_TOOL_SLUGS,
} from './navigation-data';
import { resolveLanguageSwitchHref } from './navigation-links';
import type { NavigationLanguage } from './navigation-types';

const ROOT = process.cwd();
const LANGS: readonly NavigationLanguage[] = ['vi', 'en'];
const EXPECTED_SITEMAP_SHA = 'ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6';

const EXPECTED_HEAD_STYLESHEETS = [
  '/src/services.css',
  '/src/project-pages.css',
  '/src/navigation/site-header-base.css',
  '/src/navigation/navigation.css',
  '/src/navigation/mobile-drawer.css',
] as const;

const OK_SVG_INSPECTOR = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 512,
});

interface ProjectPageEntry {
  kind: 'project-hub' | 'project-detail';
  lang: NavigationLanguage;
  slug: string | null;
  relPath: string;
  html: string;
}

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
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

function loadPreviewBuiltPages(): ProjectPageEntry[] {
  const previewRoot = path.join(ROOT, 'dist-project-preview');
  const pages: ProjectPageEntry[] = [];
  for (const lang of LANGS) {
    pages.push({
      kind: 'project-hub',
      lang,
      slug: null,
      relPath: `${lang}/projects/index.html`,
      html: fs.readFileSync(path.join(previewRoot, `${lang}/projects/index.html`), 'utf8'),
    });
    for (const record of PROJECT_PREVIEW_RECORDS) {
      const relPath = `${lang}/projects/${record.slug}/index.html`;
      pages.push({
        kind: 'project-detail',
        lang,
        slug: record.slug,
        relPath,
        html: fs.readFileSync(path.join(previewRoot, relPath), 'utf8'),
      });
    }
  }
  return pages;
}

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hailam-p12i6b4-'));
try {
  const genRes = generateProjectPages(PROJECT_PREVIEW_RECORDS, {
    rootDir: tempRoot,
    inspectMediaFile: OK_SVG_INSPECTOR,
    isPreview: false,
    skipSitemap: true,
  });
  assert.equal(genRes.totalGenerated, 18, 'Expected 18 generated project pages from preview fixtures');

  const TEMP_PAGES: ProjectPageEntry[] = [];
  for (const lang of LANGS) {
    TEMP_PAGES.push({
      kind: 'project-hub',
      lang,
      slug: null,
      relPath: `${lang}/projects/index.html`,
      html: fs.readFileSync(path.join(tempRoot, `${lang}/projects/index.html`), 'utf8'),
    });
    for (const record of PROJECT_PREVIEW_RECORDS) {
      const relPath = `${lang}/projects/${record.slug}/index.html`;
      TEMP_PAGES.push({
        kind: 'project-detail',
        lang,
        slug: record.slug,
        relPath,
        html: fs.readFileSync(path.join(tempRoot, relPath), 'utf8'),
      });
    }
  }

  const PREVIEW_PAGES = loadPreviewBuiltPages();

  test('01. generator removes legacy dark header across all 18 temp pages and 18 preview HTML files', () => {
    assert.equal(TEMP_PAGES.length, 18);
    assert.equal(PREVIEW_PAGES.length, 18);
    for (const page of [...TEMP_PAGES, ...PREVIEW_PAGES]) {
      assert.ok(page.html.includes(GENERATED_PROJECT_MARKER), `Missing marker on ${page.relPath}`);
      assert.ok(
        !page.html.includes('bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20'),
        `Legacy dark header remains on ${page.relPath}`
      );
      assert.ok(!page.html.includes('<details class="lg:hidden relative">'), `Legacy details nav remains on ${page.relPath}`);
    }
  });

  test('02-06. single Top Bar, Site Header, Drawer, hamburger, VI/EN pair, and zero duplicate IDs (all 18+18 pages)', () => {
    for (const page of [...TEMP_PAGES, ...PREVIEW_PAGES]) {
      const { html, relPath, kind, lang } = page;
      assert.equal((html.match(/class="top-bar hl-topbar"/g) ?? []).length, 1, `topbar count on ${relPath}`);
      assert.equal((html.match(/<header\b[^>]*site-header/g) ?? []).length, 1, `site-header count on ${relPath}`);
      assert.equal(
        (html.match(/class="site-header hl-site-header print:hidden"/g) ?? []).length,
        1,
        `shared header class on ${relPath}`
      );
      assert.ok(html.includes(`data-hl-header-page-kind="${kind}"`), `pageKind mismatch on ${relPath}`);
      assert.ok(html.includes(`data-hl-header-lang="${lang}"`), `header lang mismatch on ${relPath}`);
      assert.equal((html.match(/id="lang-vi"/g) ?? []).length, 1, `#lang-vi count on ${relPath}`);
      assert.equal((html.match(/id="lang-en"/g) ?? []).length, 1, `#lang-en count on ${relPath}`);
      assert.equal((html.match(/class="mobile-menu-toggle/g) ?? []).length, 1, `hamburger count on ${relPath}`);
      assert.equal((html.match(/id="hl-mobile-drawer"/g) ?? []).length, 1, `dialog count on ${relPath}`);
      assert.equal((html.match(/id="primary-navigation"/g) ?? []).length, 1, `fallback nav count on ${relPath}`);

      const ids = extractIds(html);
      const duplicates = ids.filter((id, idx) => ids.indexOf(id) !== idx);
      assert.equal(duplicates.length, 0, `Duplicate IDs on ${relPath}: ${duplicates.join(', ')}`);
    }
  });

  test('07-10. logo, canonical 6 services, 3 Knowledge items, 5 calculators + Hub; zero leaked service routes', () => {
    for (const page of [...TEMP_PAGES, ...PREVIEW_PAGES]) {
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
      assert.equal((knowledge.match(/class="hl-dropdown-link"/g) ?? []).length, 3, `Knowledge count on ${relPath}`);

      const tools = extractToolsMenu(html);
      assert.equal((tools.match(/class="hl-dropdown-link"/g) ?? []).length, 5, `Tools count on ${relPath}`);
      for (const toolSlug of NAVIGATION_TOOL_SLUGS) {
        assert.ok(tools.includes(`href="/${lang}/tools/${toolSlug}/"`), `Missing tool ${toolSlug} on ${relPath}`);
      }
      assert.ok(tools.includes(`href="/${lang}/tools/"`), `Missing Tools Hub link on ${relPath}`);

      // Header itself must never leak discontinued equipment-supply service route
      assert.ok(!header.includes(`/${lang}/services/equipment-supply/`), `Discontinued service leaked in header on ${relPath}`);
    }
  });

  test('11. Portfolio link is visible & active in header/drawer/fallback on all 18 project pages, current only on hub', () => {
    for (const page of [...TEMP_PAGES, ...PREVIEW_PAGES]) {
      const { html, relPath, kind, lang } = page;
      const header = extractHeader(html);
      const dialog = extractDialog(html);
      const projectsHref = `/${lang}/projects/`;

      assert.ok(
        header.includes(`href="${projectsHref}" class="hl-nav-direct-link is-active"`),
        `Desktop Projects direct link not active on ${relPath}`
      );
      assert.ok(dialog.includes(`href="${projectsHref}"`), `Drawer Projects link missing on ${relPath}`);

      const desktopDirectMatch = header.match(/<a href="[^"]+" class="hl-nav-direct-link is-active"[^>]*>/);
      assert.ok(desktopDirectMatch, `Missing desktop direct link on ${relPath}`);

      const drawerCapMatch = dialog.match(
        new RegExp(`<a href="${projectsHref}" class="hl-md-row hl-md-direct-link"[^>]*>`)
      );
      assert.ok(drawerCapMatch, `Missing drawer capabilities link on ${relPath}`);

      if (kind === 'project-hub') {
        assert.ok(desktopDirectMatch[0].includes('aria-current="page"'), `Hub desktop Projects link missing aria-current on ${relPath}`);
        assert.ok(drawerCapMatch[0].includes('aria-current="page"'), `Hub drawer Projects link missing aria-current on ${relPath}`);
      } else {
        assert.ok(!desktopDirectMatch[0].includes('aria-current="page"'), `Detail desktop Projects link should not have aria-current on ${relPath}`);
        assert.ok(!drawerCapMatch[0].includes('aria-current="page"'), `Detail drawer Projects link should not have aria-current on ${relPath}`);
      }
    }
  });

  test('12-13. RFQ CTA, homepage anchors, and 2x Hub + 8x2 Detail reciprocal language switcher links', () => {
    for (const page of [...TEMP_PAGES, ...PREVIEW_PAGES]) {
      const { html, relPath, kind, lang, slug } = page;
      const otherLang: NavigationLanguage = lang === 'vi' ? 'en' : 'vi';
      const expectedCta = `/${lang}/#contact`;
      assert.equal(extractHrefForClass(html, 'hl-nav-cta'), expectedCta, `desktop CTA href on ${relPath}`);
      assert.equal(extractHrefForClass(html, 'hl-mobile-drawer__cta'), expectedCta, `drawer CTA href on ${relPath}`);

      const header = extractHeader(html);
      assert.ok(header.includes(`href="/${lang}/#about"`), `About anchor missing on ${relPath}`);
      assert.ok(header.includes(`href="/${lang}/#services"`), `Services anchor missing on ${relPath}`);
      assert.ok(header.includes(`href="/${lang}/projects/"`), `Projects link missing on ${relPath}`);
      assert.ok(header.includes(`href="/${lang}/#contact"`), `Contact anchor missing on ${relPath}`);

      const expectedSelf = kind === 'project-hub' ? `/${lang}/projects/` : `/${lang}/projects/${slug}/`;
      const expectedPeer = kind === 'project-hub' ? `/${otherLang}/projects/` : `/${otherLang}/projects/${slug}/`;

      assert.equal(extractHrefForId(html, `lang-${lang}`), expectedSelf, `self lang href on ${relPath}`);
      assert.equal(extractHrefForId(html, `lang-${otherLang}`), expectedPeer, `peer lang href on ${relPath}`);
      assert.equal(extractDataAlternateForId(html, `lang-${otherLang}`), expectedPeer, `data-alternate-href on ${relPath}`);
      assert.equal(extractDataAlternateForId(html, `lang-${lang}`), null, `self lang must not emit data-alternate-href on ${relPath}`);
    }

    // Helper checks with project gating on vs off
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/projects/',
        search: '',
        hash: '',
        baseUrl: '/',
        allowProjectRoutes: true,
      }),
      '/en/projects/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/en/projects/plc-scada-system-integration-demo/',
        search: '',
        hash: '',
        baseUrl: '/',
        alternateHref: '/vi/projects/plc-scada-system-integration-demo/',
        allowProjectRoutes: true,
      }),
      '/vi/projects/plc-scada-system-integration-demo/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/en/projects/plc-scada-system-integration-demo/',
        search: '',
        hash: '',
        baseUrl: '/',
        allowProjectRoutes: true,
      }),
      '/vi/projects/'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/projects/',
        search: '',
        hash: '',
        baseUrl: '/',
        allowProjectRoutes: false,
      }),
      '/en/#projects'
    );
  });

  test('14-15. head CSS load order & exact <noscript> R2 block parity with homepage', () => {
    const homeHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const homeNoJs = extractHeaderNoJsBlock(homeHtml);

    for (const page of TEMP_PAGES) {
      const head = extractHead(page.html);
      const stylesheets = extractStylesheetLinks(head).filter(
        (href) => href.startsWith('/src/') || href === '/index.css'
      );
      assert.deepEqual(stylesheets, [...EXPECTED_HEAD_STYLESHEETS], `CSS order mismatch on ${page.relPath}`);
      for (const forbidden of ['index.css', 'hero-slider.css', 'knowledge.css', 'tools.css']) {
        assert.ok(!head.includes(forbidden), `Forbidden CSS ${forbidden} on ${page.relPath}`);
      }
      assert.equal(extractHeaderNoJsBlock(page.html), homeNoJs, `noscript R2 drift on ${page.relPath}`);
    }

    for (const page of PREVIEW_PAGES) {
      assert.equal(extractHeaderNoJsBlock(page.html), homeNoJs, `preview noscript R2 drift on ${page.relPath}`);
    }
  });

  test('16-18. Header placement outside <main>, preview banner/robots/assets isolation, and team disclosure intact', () => {
    for (const page of PREVIEW_PAGES) {
      const { html, relPath, kind, slug } = page;
      assert.ok(html.includes('data-hl-preview-banner="true"'), `preview banner missing on ${relPath}`);
      assert.ok(html.includes('<meta name="robots" content="noindex, nofollow" />'), `noindex missing on ${relPath}`);
      assert.ok(!html.includes('gtag(') && !html.includes('googletagmanager'), `GA4 leaked on ${relPath}`);

      const bannerPos = html.indexOf('data-hl-preview-banner="true"');
      const topbarPos = html.indexOf('class="top-bar hl-topbar"');
      const dialogEndPos = html.indexOf('</dialog>');
      const mainPos = html.indexOf('<main class="flex-1">');
      assert.ok(bannerPos > -1 && topbarPos > bannerPos, `TopBar must come after preview banner on ${relPath}`);
      assert.ok(dialogEndPos > -1 && mainPos > dialogEndPos, `Header/drawer must sit outside <main> on ${relPath}`);

      if (kind === 'project-hub') {
        assert.ok(html.includes('data-hl-project-hub'), `Hub container missing on ${relPath}`);
      } else if (slug === 'prior-team-experience-reference-demo') {
        assert.ok(html.includes('data-hl-team-disclosure'), `Team disclosure missing on ${relPath}`);
      }
    }

    // Check built preview assets directory
    const previewOut = path.join(ROOT, 'dist-project-preview');
    assert.ok(fs.existsSync(path.join(previewOut, 'hailam-ec-logo.png')), 'Preview logo missing in dist-project-preview');
    assert.ok(!fs.existsSync(path.join(previewOut, 'sitemap.xml')), 'Preview must not emit sitemap.xml');
    assert.ok(!fs.existsSync(path.join(previewOut, 'robots.txt')), 'Preview must not emit robots.txt');
    const assetsDir = path.join(previewOut, 'assets');
    const assetFiles = fs.readdirSync(assetsDir);
    assert.ok(assetFiles.some((f) => f.endsWith('.css')), 'Preview CSS bundle missing');
    assert.ok(assetFiles.some((f) => f.endsWith('.js')), 'Preview JS bundle missing');
    for (const file of assetFiles) {
      const body = fs.readFileSync(path.join(assetsDir, file), 'utf8');
      assert.ok(!body.includes('ConsentBanner'), `ConsentBanner leaked in ${file}`);
      assert.ok(!body.includes('FloatingContact'), `FloatingContact leaked in ${file}`);
      assert.ok(!body.includes('googletagmanager'), `googletagmanager leaked in ${file}`);
    }
  });

  test('19-20. Empty portfolio fallback hides /projects/ link cleanly; entry scripts keep single initSiteHeader & production stays clean', () => {
    const emptyCollection = buildProjectPortfolioCollection('vi', []);
    const emptyHubHtml = buildProjectHubPageHtml(emptyCollection, { hasPortfolioLink: false });
    const emptyHeader = extractHeader(emptyHubHtml);
    const emptyDialog = extractDialog(emptyHubHtml);
    assert.ok(!emptyHeader.includes('/vi/projects/'), 'Empty portfolio fallback must hide /vi/projects/ in header');
    assert.ok(!emptyDialog.includes('/vi/projects/'), 'Empty portfolio fallback must hide /vi/projects/ in drawer');
    assert.ok(emptyHeader.includes('href="/vi/#projects"'), 'Empty portfolio fallback must link to /vi/#projects in header');
    assert.ok(emptyDialog.includes('href="/vi/#projects"'), 'Empty portfolio fallback must link to /vi/#projects in drawer');

    const realDetail = buildProjectCaseStudyBySlug(
      PROJECT_PREVIEW_RECORDS[0].slug,
      'en',
      PROJECT_PREVIEW_RECORDS,
      { inspectMediaFile: OK_SVG_INSPECTOR }
    );
    assert.ok(realDetail);
    const detailHtml = buildProjectCaseStudyPageHtml(realDetail, { hasPortfolioLink: true });
    assert.ok(detailHtml.includes('data-hl-header-page-kind="project-detail"'));

    const entrySrc = fs.readFileSync(path.join(ROOT, 'src/project-pages-entry.tsx'), 'utf8');
    assert.ok(!entrySrc.includes("import './services.css'"), 'services.css must load via <head>');
    assert.ok(!entrySrc.includes("import './project-pages.css'"), 'project-pages.css must load via <head>');
    assert.equal((entrySrc.match(/initSiteHeader\s*\(/g) ?? []).length, 1, 'initSiteHeader once in project-pages-entry');
    assert.ok(entrySrc.includes('allowProjectRoutes: true'), 'allowProjectRoutes: true required in project-pages-entry');

    const previewGenSrc = fs.readFileSync(path.join(ROOT, 'scripts/build-project-preview.ts'), 'utf8');
    assert.equal((previewGenSrc.match(/initSiteHeader\s*\(/g) ?? []).length, 1, 'initSiteHeader once in preview entry');
    assert.ok(previewGenSrc.includes('allowProjectRoutes: true'), 'allowProjectRoutes: true required in preview entry');

    assert.equal(PROJECT_RECORDS.length, 0, 'Production PROJECT_RECORDS must stay empty');
    assert.ok(!fs.existsSync(path.join(ROOT, 'vi/projects/index.html')), 'Root vi/projects/index.html must not exist');
    assert.ok(!fs.existsSync(path.join(ROOT, 'en/projects/index.html')), 'Root en/projects/index.html must not exist');
    const sitemapSha = crypto
      .createHash('sha256')
      .update(fs.readFileSync(path.join(ROOT, 'public/sitemap.xml')))
      .digest('hex');
    assert.equal(sitemapSha, EXPECTED_SITEMAP_SHA, 'public/sitemap.xml SHA-256 drifted');
  });

  console.log('ALL project-header-integration tests passed.');
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
