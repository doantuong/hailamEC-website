import assert from 'node:assert/strict';
import {
  DEFAULT_SITE_HEADER_CONTACT_INFO,
  buildSiteHeaderModel,
  resolveSiteHeaderActiveNav,
} from './site-header-model';
import {
  NAVIGATION_SERVICE_SLUGS,
  NAVIGATION_TOOL_SLUGS,
} from './navigation-data';
import {
  resolveNavigationRfqHref,
  isInternalSafeHref,
} from './navigation-links';
import type { NavigationLanguage } from './navigation-types';
import type { SiteHeaderPageKind } from './site-header-types';
import { resolveRfqQueryPrefill } from '../utils/contactForm';
import { PROJECT_RECORDS } from '../projects/project-data';

function test(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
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

test('1. buildSiteHeaderModel handles all 8 pageKinds x 2 languages with valid internal hrefs', () => {
  for (const lang of LANGS) {
    for (const pageKind of ALL_PAGE_KINDS) {
      const showPortfolioLink = pageKind === 'project-hub' || pageKind === 'project-detail';
      const pathname =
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
          : `/${lang}/projects/sample-preview/`;

      const model = buildSiteHeaderModel({
        lang,
        pageKind,
        pathname,
        currentServiceSlug: pageKind === 'service' ? 'instrumentation-control' : null,
        currentToolSlug: pageKind === 'calculator' ? 'voltage-drop' : null,
        showPortfolioLink,
        previewMode: showPortfolioLink,
      });

      assert.equal(model.homeHref, `/${lang}/`);
      assert.equal(model.logoSrc, '/hailam-ec-logo.png');
      assert.ok(isInternalSafeHref(model.cta.href), `unsafe CTA href on ${lang}/${pageKind}`);
      assert.equal(model.languageLinks.length, 2);
      assert.equal(model.languageLinks[0].id, 'lang-vi');
      assert.equal(model.languageLinks[1].id, 'lang-en');
      assert.equal(model.languageLinks[lang === 'vi' ? 0 : 1].isActive, true);
      assert.equal(model.languageLinks[lang === 'vi' ? 1 : 0].isActive, false);

      // Zero equipment-supply anywhere in services
      const servicesDropdown = model.primaryItems.find(
        (item) => item.kind === 'dropdown' && item.dropdown.id === 'services'
      );
      assert.ok(servicesDropdown && servicesDropdown.kind === 'dropdown');
      const allSlugs = (servicesDropdown.dropdown.groups ?? []).flatMap((g) =>
        g.items.map((i) => i.serviceSlug)
      );
      assert.deepEqual(allSlugs, [...NAVIGATION_SERVICE_SLUGS]);
      assert.equal(allSlugs[0], 'instrumentation-control', 'I&C must be first service');
      assert.ok(!JSON.stringify(model).includes('equipment-supply'));

      // Tools: strictly 5 calculators + hub footer
      const toolsDropdown = model.primaryItems.find(
        (item) => item.kind === 'dropdown' && item.dropdown.id === 'tools'
      );
      assert.ok(toolsDropdown && toolsDropdown.kind === 'dropdown');
      assert.equal(toolsDropdown.dropdown.items?.length, 5);
      for (const slug of NAVIGATION_TOOL_SLUGS) {
        assert.ok(
          toolsDropdown.dropdown.items?.some((t) => t.href === `/${lang}/tools/${slug}/`),
          `missing tool route /${lang}/tools/${slug}/`
        );
      }
      assert.equal(toolsDropdown.dropdown.footerLinks?.[0].href, `/${lang}/tools/`);

      // Knowledge: 3 items (Hub, video, article)
      const knowledgeDropdown = model.primaryItems.find(
        (item) => item.kind === 'dropdown' && item.dropdown.id === 'knowledge'
      );
      assert.ok(knowledgeDropdown && knowledgeDropdown.kind === 'dropdown');
      assert.deepEqual(
        knowledgeDropdown.dropdown.items?.map((i) => i.href),
        [
          `/${lang}/knowledge/`,
          `/${lang}/knowledge/?type=video`,
          `/${lang}/knowledge/?type=article`,
        ]
      );
    }
  }
});

test('2. section anchors stay hash-only on home and prefix /{lang}/ on all subpages', () => {
  const home = buildSiteHeaderModel({ lang: 'vi', pageKind: 'home', pathname: '/vi/' });
  const aboutHome = home.primaryItems.find((i) => i.kind === 'dropdown' && i.dropdown.id === 'about');
  assert.ok(aboutHome && aboutHome.kind === 'dropdown');
  assert.ok(aboutHome.dropdown.items?.every((l) => l.href.startsWith('#')));
  assert.equal(home.cta.href, '#contact');
  assert.equal(home.drawer.contactLink.href, '#contact');

  const sub = buildSiteHeaderModel({
    lang: 'en',
    pageKind: 'knowledge-detail',
    pathname: '/en/knowledge/test/',
    baseUrl: '/hailam/',
  });
  const aboutSub = sub.primaryItems.find((i) => i.kind === 'dropdown' && i.dropdown.id === 'about');
  assert.ok(aboutSub && aboutSub.kind === 'dropdown');
  assert.ok(aboutSub.dropdown.items?.every((l) => l.href.startsWith('/hailam/en/#')));
  assert.equal(sub.cta.href, '/hailam/en/#contact');
  assert.equal(sub.drawer.contactLink.href, '/hailam/en/#contact');
  assert.equal(sub.homeHref, '/hailam/en/');
  assert.equal(sub.logoSrc, '/hailam/hailam-ec-logo.png');

  const servicesSub = sub.primaryItems.find(
    (i) => i.kind === 'dropdown' && i.dropdown.id === 'services'
  );
  assert.ok(servicesSub && servicesSub.kind === 'dropdown');
  assert.equal(servicesSub.dropdown.footerLinks?.[0].href, '/hailam/en/#services');
  assert.equal(servicesSub.dropdown.footerLinks?.[1].href, '/hailam/en/#contact');
  assert.equal(sub.drawer.accordions.find((a) => a.id === 'services')?.footerLink?.href, '/hailam/en/#services');
});

test('3. active nav mapping and aria-current="page" precision', () => {
  assert.equal(resolveSiteHeaderActiveNav('home'), null);
  assert.equal(resolveSiteHeaderActiveNav('service'), 'services');
  assert.equal(resolveSiteHeaderActiveNav('knowledge-hub'), 'knowledge');
  assert.equal(resolveSiteHeaderActiveNav('knowledge-detail'), 'knowledge');
  assert.equal(resolveSiteHeaderActiveNav('tools-hub'), 'tools');
  assert.equal(resolveSiteHeaderActiveNav('calculator'), 'tools');
  assert.equal(resolveSiteHeaderActiveNav('project-hub'), 'projects');
  assert.equal(resolveSiteHeaderActiveNav('project-detail'), 'projects');

  const svcModel = buildSiteHeaderModel({
    lang: 'vi',
    pageKind: 'service',
    pathname: '/vi/services/environmental-monitoring/',
    currentServiceSlug: 'environmental-monitoring',
  });
  const svcDd = svcModel.primaryItems.find((i) => i.kind === 'dropdown' && i.dropdown.id === 'services');
  assert.ok(svcDd && svcDd.kind === 'dropdown');
  assert.equal(svcDd.dropdown.isActive, true);
  const currentSvcs = (svcDd.dropdown.groups ?? [])
    .flatMap((g) => g.items)
    .filter((i) => i.isCurrent);
  assert.deepEqual(
    currentSvcs.map((i) => i.serviceSlug),
    ['environmental-monitoring']
  );

  const calcModel = buildSiteHeaderModel({
    lang: 'en',
    pageKind: 'calculator',
    pathname: '/en/tools/4-20ma-loop-scaling/',
    currentToolSlug: '4-20ma-loop-scaling',
  });
  const toolDd = calcModel.primaryItems.find((i) => i.kind === 'dropdown' && i.dropdown.id === 'tools');
  assert.ok(toolDd && toolDd.kind === 'dropdown');
  assert.equal(toolDd.dropdown.isActive, true);
  assert.equal(toolDd.dropdown.footerLinks?.[0].isCurrent, false);
  const currentTools = (toolDd.dropdown.items ?? []).filter((i) => i.isCurrent);
  assert.deepEqual(
    currentTools.map((i) => i.href),
    ['/en/tools/4-20ma-loop-scaling/']
  );

  const detailModel = buildSiteHeaderModel({
    lang: 'en',
    pageKind: 'knowledge-detail',
    pathname: '/en/knowledge/some-article/',
  });
  const kDd = detailModel.primaryItems.find((i) => i.kind === 'dropdown' && i.dropdown.id === 'knowledge');
  assert.ok(kDd && kDd.kind === 'dropdown');
  assert.equal(kDd.dropdown.isActive, true);
  assert.equal((kDd.dropdown.items ?? []).filter((i) => i.isCurrent).length, 0);
});

test('4. service RFQ CTA and all 36 RFQ combos round-trip through resolveRfqQueryPrefill', () => {
  const intents = ['quote', 'sample', 'consultation'] as const;
  for (const lang of LANGS) {
    for (const slug of NAVIGATION_SERVICE_SLUGS) {
      for (const intent of intents) {
        const href = resolveNavigationRfqHref(lang, slug, intent);
        assert.ok(href, `failed RFQ href for ${lang}/${slug}/${intent}`);
        const [pathPart, hashPart] = href.split('#');
        assert.equal(hashPart, 'contact');
        const q = pathPart.split('?')[1];
        const parsed = resolveRfqQueryPrefill(`?${q}`, lang);
        assert.ok(parsed);
        assert.equal(parsed.serviceKey, slug);
        assert.equal(parsed.intent, intent);
      }

      const svcModel = buildSiteHeaderModel({
        lang,
        pageKind: 'service',
        pathname: `/${lang}/services/${slug}/`,
        currentServiceSlug: slug,
      });
      assert.equal(svcModel.cta.href, `/${lang}/?service=${slug}&intent=quote#contact`);
    }
  }
  assert.equal(resolveNavigationRfqHref('vi', 'equipment-supply', 'quote'), null);
});

test('5. alternate hreflang routing preserves explicit safe targets and rejects unsafe origins', () => {
  const valid = buildSiteHeaderModel({
    lang: 'vi',
    pageKind: 'knowledge-detail',
    pathname: '/vi/knowledge/bai-viet-vi/',
    alternateHref: 'https://hailamec.com/en/knowledge/article-en/',
  });
  assert.equal(valid.languageLinks[1].href, '/en/knowledge/article-en/');
  assert.equal(valid.languageLinks[1].dataAlternateHref, '/en/knowledge/article-en/');
  assert.equal(valid.languageLinks[0].dataAlternateHref, undefined);

  const unsafe = buildSiteHeaderModel({
    lang: 'vi',
    pageKind: 'knowledge-detail',
    pathname: '/vi/knowledge/bai-viet-vi/',
    alternateHref: 'https://evil.example/en/knowledge/steal/',
  });
  assert.equal(unsafe.languageLinks[1].href, '/en/knowledge/');
  assert.equal(unsafe.languageLinks[1].dataAlternateHref, undefined);

  const xss = buildSiteHeaderModel({
    lang: 'en',
    pageKind: 'home',
    pathname: '/en/',
    rfqHref: 'javascript:alert(1)',
  });
  assert.equal(xss.cta.href, '#contact');
});

test('6. project routes are strictly gated off by default while PROJECT_RECORDS is empty', () => {
  assert.equal(PROJECT_RECORDS.length, 0);
  for (const pageKind of ['home', 'service', 'knowledge-hub', 'tools-hub', 'calculator'] as const) {
    const model = buildSiteHeaderModel({
      lang: 'vi',
      pageKind,
      pathname: '/vi/',
    });
    assert.equal(model.showPortfolioLink, false);
    const json = JSON.stringify(model);
    assert.ok(!json.includes('/vi/projects/'), `leaked /vi/projects/ on ${pageKind}`);
    assert.ok(!json.includes('/en/projects/'), `leaked /en/projects/ on ${pageKind}`);
  }

  const preview = buildSiteHeaderModel({
    lang: 'en',
    pageKind: 'project-hub',
    pathname: '/en/projects/',
    showPortfolioLink: true,
    previewMode: true,
  });
  assert.equal(preview.showPortfolioLink, true);
  assert.equal(preview.activeNav, 'projects');
  assert.equal(preview.languageLinks[0].href, '/vi/projects/');
  const projItem = preview.primaryItems.find((i) => i.id === 'capabilities');
  assert.ok(projItem && projItem.kind === 'link');
  assert.equal(projItem.href, '/en/projects/');
  assert.equal(projItem.isCurrent, true);
});

test('7. default Top Bar contact info matches verified homepage values verbatim', () => {
  assert.equal(DEFAULT_SITE_HEADER_CONTACT_INFO.email, 'info@hailamec.com');
  assert.equal(DEFAULT_SITE_HEADER_CONTACT_INFO.phoneDisplay, '(+84) 364 518 980');
  assert.equal(DEFAULT_SITE_HEADER_CONTACT_INFO.phoneHref, 'tel:+84364518980');
  assert.equal(DEFAULT_SITE_HEADER_CONTACT_INFO.tiktokUrl, 'https://www.tiktok.com/@hailam.ec');
  assert.equal(
    DEFAULT_SITE_HEADER_CONTACT_INFO.facebookUrl,
    'https://www.facebook.com/profile.php?id=61580355839912'
  );
  assert.equal(
    DEFAULT_SITE_HEADER_CONTACT_INFO.workingHours.vi,
    'Giờ làm việc: Thứ 2 - Thứ 7 (8:00 - 17:00)'
  );
  assert.equal(
    DEFAULT_SITE_HEADER_CONTACT_INFO.workingHours.en,
    'Working Hours: Mon - Sat (8:00 - 17:00)'
  );
});

console.log('ALL site-header-model tests passed.');
