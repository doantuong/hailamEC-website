import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  renderSiteHeader,
  renderSiteHeaderNoJsStyle,
} from '../../scripts/lib/render-site-header';
import { NAVIGATION_SERVICE_SLUGS } from './navigation-data';
import type { NavigationLanguage } from './navigation-types';
import type { SiteHeaderPageKind } from './site-header-types';

const ROOT = process.cwd();

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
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

function extractHrefs(html: string): string[] {
  const hrefs: string[] = [];
  const regex = /\bhref="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    hrefs.push(match[1].replace(/&amp;/g, '&'));
  }
  return hrefs;
}

const ALL_PAGE_KINDS: readonly SiteHeaderPageKind[] = [
  'home',
  'service',
  'knowledge-hub',
  'knowledge-detail',
  'tools-hub',
  'calculator',
  'project-hub',
  'project-detail',
];

const LANGS: readonly NavigationLanguage[] = ['vi', 'en'];

test('1. renders valid static HTML with zero duplicate IDs across all 8 pageKinds x 2 langs', () => {
  for (const lang of LANGS) {
    for (const pageKind of ALL_PAGE_KINDS) {
      const showPortfolioLink = pageKind === 'project-hub' || pageKind === 'project-detail';
      const html = renderSiteHeader({
        lang,
        pageKind,
        pathname:
          pageKind === 'home'
            ? `/${lang}/`
            : pageKind === 'service'
            ? `/${lang}/services/instrumentation-control/`
            : pageKind === 'knowledge-hub'
            ? `/${lang}/knowledge/`
            : pageKind === 'knowledge-detail'
            ? `/${lang}/knowledge/sample-topic/`
            : pageKind === 'tools-hub'
            ? `/${lang}/tools/`
            : pageKind === 'calculator'
            ? `/${lang}/tools/voltage-drop/`
            : pageKind === 'project-hub'
            ? `/${lang}/projects/`
            : `/${lang}/projects/sample-preview/`,
        currentServiceSlug: pageKind === 'service' ? 'instrumentation-control' : null,
        currentToolSlug: pageKind === 'calculator' ? 'voltage-drop' : null,
        showPortfolioLink,
        previewMode: showPortfolioLink,
      });

      assert.ok(html.includes('class="top-bar hl-topbar"'));
      assert.ok(html.includes('class="site-header hl-site-header print:hidden"'));
      assert.ok(html.includes('id="hl-mobile-drawer"'));

      const ids = extractIds(html);
      const unique = new Set(ids);
      assert.equal(ids.length, unique.size, `duplicate IDs on ${lang}/${pageKind}: ${ids.join(', ')}`);
      assert.equal(ids.filter((id) => id === 'lang-vi').length, 1);
      assert.equal(ids.filter((id) => id === 'lang-en').length, 1);
      assert.equal((html.match(/class="hl-nav-cta"/g) ?? []).length, 1);

      // Zero Hero Slider dependencies or unpublished leaks
      assert.ok(!html.includes('hl-hero'));
      assert.ok(!html.includes('equipment-supply'));
      assert.ok(!html.includes('dangerouslySetInnerHTML'));
      assert.ok(!html.includes('onerror='));

      // Single inert & hidden on desktop dropdown panels
      for (const panelId of ['hl-menu-about', 'hl-menu-services', 'hl-menu-knowledge', 'hl-menu-tools']) {
        assert.ok(html.includes(`id="${panelId}"`), `missing panel ${panelId}`);
      }
      assert.ok(html.includes('inert=""'), 'dropdown panels must emit inert attribute');

      // All hrefs are safe (no javascript:, no //, no relative bare paths)
      for (const href of extractHrefs(html)) {
        assert.ok(
          href.startsWith('#') ||
            href.startsWith('/') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            href.startsWith('https://www.tiktok.com/') ||
            href.startsWith('https://www.facebook.com/'),
          `unexpected href on ${lang}/${pageKind}: ${href}`
        );
        assert.ok(!href.startsWith('//'), `protocol-relative href forbidden: ${href}`);
        assert.ok(!href.toLowerCase().includes('javascript:'));
      }

      // No project routes when not enabled
      if (!showPortfolioLink) {
        assert.ok(!html.includes('/vi/projects/'));
        assert.ok(!html.includes('/en/projects/'));
      }
    }
  }
});

test('2. rendered Top Bar matches exact verified homepage contact info and working hours', () => {
  const viHtml = renderSiteHeader({ lang: 'vi', pageKind: 'home', pathname: '/vi/' });
  assert.ok(viHtml.includes('mailto:info@hailamec.com'));
  assert.ok(viHtml.includes('tel:+84364518980'));
  assert.ok(viHtml.includes('(+84) 364 518 980'));
  assert.ok(viHtml.includes('https://www.tiktok.com/@hailam.ec'));
  assert.ok(viHtml.includes('https://www.facebook.com/profile.php?id=61580355839912'));
  assert.ok(viHtml.includes('Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)'));
  assert.ok(viHtml.includes('rel="noopener noreferrer"'));

  const enHtml = renderSiteHeader({ lang: 'en', pageKind: 'home', pathname: '/en/' });
  assert.ok(enHtml.includes('Working Hours: Mon - Sat (8:00 - 17:00)'));
});

test('3. service page renders exact RFQ link, active Services nav, and I&C-first 6 services', () => {
  const html = renderSiteHeader({
    lang: 'vi',
    pageKind: 'service',
    pathname: '/vi/services/industrial-electrical/',
    currentServiceSlug: 'industrial-electrical',
  });
  assert.ok(html.includes('href="/vi/?service=industrial-electrical&amp;intent=quote#contact"'));
  assert.ok(html.includes('class="hl-nav-trigger is-active" data-hl-nav-trigger="services"'));
  assert.ok(
    html.includes('href="/vi/services/industrial-electrical/" class="hl-mega-service" data-hl-service-slug="industrial-electrical" aria-current="page"')
  );

  const serviceSlugsInOrder = Array.from(html.matchAll(/data-hl-service-slug="([^"]+)"/g)).map(
    (m) => m[1]
  );
  assert.deepEqual(serviceSlugsInOrder, [...NAVIGATION_SERVICE_SLUGS]);
});

test('4. renders data-alternate-href only on alternate target link and supports no-dialog mode', () => {
  const html = renderSiteHeader({
    lang: 'en',
    pageKind: 'knowledge-detail',
    pathname: '/en/knowledge/test-en/',
    alternateHref: 'https://hailamec.com/vi/knowledge/test-vi/',
    includeMobileDrawerDialog: false,
  });
  assert.ok(!html.includes('id="hl-mobile-drawer"'));
  assert.ok(html.includes('aria-controls="primary-navigation"'));
  assert.ok(html.includes('id="lang-vi"'));
  assert.ok(html.includes('data-alternate-href="/vi/knowledge/test-vi/"'));
  assert.ok(html.includes('href="/vi/knowledge/test-vi/"'));
});

test('5. renderSiteHeaderNoJsStyle provides mobile fallback without modifying homepage files', () => {
  const noJs = renderSiteHeaderNoJsStyle();
  assert.ok(noJs.startsWith('<noscript><style>'));
  assert.ok(noJs.endsWith('</style></noscript>'));
  assert.ok(noJs.includes('#primary-navigation'));
  assert.ok(noJs.includes('@media (max-width: 1199px)'));
});

test('6. site-header-base.css is strictly scoped, zero overflow-x:hidden, and hides in print', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src/navigation/site-header-base.css'), 'utf8');
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!stripped.includes('overflow-x: hidden'));
  assert.ok(!stripped.includes('overflow-x:hidden'));
  assert.ok(stripped.includes('@media print'));
  assert.ok(stripped.includes('display: none !important'));
  assert.ok(stripped.includes('@media (min-width: 1200px)'));
  assert.ok(stripped.includes('--hl-hd-container: 1200px'));

  const badSelectors = stripped
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.endsWith('{'))
    .filter((l) => !l.startsWith('@') && !l.startsWith('.hl-'));
  assert.deepEqual(badSelectors, [], `found non-scoped selectors: ${badSelectors.join(' | ')}`);
});

console.log('ALL site-header-render tests passed.');
