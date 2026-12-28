import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENABLED_SERVICE_PAGES, getRelatedServices, getServiceBySlug } from './registry.ts';
import { CANONICAL_SERVICE_LINKS, getRfqIntentCtaLabel } from '../knowledge/service-mapping.ts';
import {
  NAVIGATION_ABOUT_ITEMS,
  NAVIGATION_DROPDOWNS,
  NAVIGATION_SERVICE_GROUPS,
  NAVIGATION_SERVICES_FLAT,
} from '../navigation/navigation-data.ts';
import { PUBLISHED_VIDEO_CATALOG } from '../knowledge/generated-video-catalog.ts';

const ROOT = process.cwd();

function readText(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&copy;/g, '©');
}

function extractMeta(html: string, attr: 'name' | 'property', key: string): string {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(
    `<meta[^>]*\\b${attr}=["']${escaped}["'][^>]*\\bcontent=["']([^"']*)["'][^>]*>`,
    'i'
  );
  const m = html.match(re);
  if (m) return decodeEntities(m[1]);
  const reRev = new RegExp(
    `<meta[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b${attr}=["']${escaped}["'][^>]*>`,
    'i'
  );
  const m2 = html.match(reRev);
  return m2 ? decodeEntities(m2[1]) : '';
}

function extractTitle(html: string): string {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(m[1].trim()) : '';
}

function extractTagBlock(html: string, tag: string, idAttr?: string): string {
  const opener = idAttr
    ? new RegExp(`<${tag}\\b[^>]*\\bid=["']${idAttr}["'][^>]*>`, 'i')
    : new RegExp(`<${tag}\\b[^>]*>`, 'i');
  const m = opener.exec(html);
  assert.ok(m, `Missing <${tag}${idAttr ? ` id="${idAttr}"` : ''}> block`);
  const start = m.index;
  let depth = 0;
  const tokRe = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  tokRe.lastIndex = start;
  let tok: RegExpExecArray | null;
  while ((tok = tokRe.exec(html)) !== null) {
    if (tok[1] === '/') {
      depth -= 1;
      if (depth === 0) {
        return html.slice(start, tok.index + tok[0].length);
      }
    } else {
      depth += 1;
    }
  }
  assert.fail(`Unclosed <${tag}${idAttr ? ` id="${idAttr}"` : ''}> block`);
}

function extractJsonLd(html: string): { '@context': string; '@graph': Array<Record<string, unknown>> } {
  const m = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(m, 'Missing JSON-LD script block');
  const parsed = JSON.parse(m[1]);
  assert.ok(Array.isArray(parsed['@graph']), 'JSON-LD must contain @graph array');
  return parsed;
}

function collectIdRefs(node: unknown, out: string[] = []): string[] {
  if (Array.isArray(node)) {
    for (const item of node) collectIdRefs(item, out);
  } else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      if (k === '@id' && typeof v === 'string' && v.includes('#')) {
        out.push(v);
      } else {
        collectIdRefs(v, out);
      }
    }
  }
  return out;
}

const EXPECTED_SLUGS = [
  'instrumentation-control',
  'engineering-outsourcing',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'commissioning-troubleshooting',
] as const;

const indexHtml = readText('index.html');
const viHtml = readText('vi/index.html');
const enHtml = readText('en/index.html');
const navPayload = JSON.stringify({
  NAVIGATION_ABOUT_ITEMS,
  NAVIGATION_SERVICE_GROUPS,
  NAVIGATION_SERVICES_FLAT,
  NAVIGATION_DROPDOWNS,
});

const tests: Array<[string, () => void]> = [
  ['1. SEO <title> VI/EN standardized to Hải Lam E&C (30–60 chars)', () => {
    const viTitle = extractTitle(indexHtml);
    const viSubTitle = extractTitle(viHtml);
    const enTitle = extractTitle(enHtml);
    assert.equal(viTitle, viSubTitle);
    assert.ok(viTitle.includes('Hải Lam E&C') && !viTitle.includes('HAILAM E&C'), `VI title invalid: ${viTitle}`);
    assert.ok(enTitle.includes('Hải Lam E&C') && !enTitle.includes('HAILAM E&C'), `EN title invalid: ${enTitle}`);
    assert.ok(viTitle.length >= 30 && viTitle.length <= 60, `VI title length ${viTitle.length}`);
    assert.ok(enTitle.length >= 30 && enTitle.length <= 60, `EN title length ${enTitle.length}`);
  }],

  ['2. Meta descriptions VI/EN standardized to Hải Lam E&C (120–160 chars)', () => {
    const viDesc = extractMeta(indexHtml, 'name', 'description');
    const enDesc = extractMeta(enHtml, 'name', 'description');
    assert.ok(viDesc.includes('Hải Lam E&C') && !viDesc.includes('HAILAM E&C'));
    assert.ok(enDesc.includes('Hải Lam E&C') && !enDesc.includes('HAILAM E&C'));
    assert.ok(viDesc.length >= 120 && viDesc.length <= 160, `VI desc length ${viDesc.length}`);
    assert.ok(enDesc.length >= 120 && enDesc.length <= 160, `EN desc length ${enDesc.length}`);
  }],

  ['3. OpenGraph metadata consistent with title/description/site_name', () => {
    for (const [label, html] of [['VI', indexHtml], ['EN', enHtml]] as const) {
      assert.equal(extractMeta(html, 'property', 'og:site_name'), 'Hải Lam E&C', `${label} og:site_name`);
      assert.equal(extractMeta(html, 'property', 'og:title'), extractTitle(html), `${label} og:title`);
      assert.equal(
        extractMeta(html, 'property', 'og:description'),
        extractMeta(html, 'name', 'description'),
        `${label} og:description`
      );
    }
  }],

  ['4. Twitter metadata consistent with title/description', () => {
    for (const [label, html] of [['VI', indexHtml], ['EN', enHtml]] as const) {
      assert.equal(extractMeta(html, 'name', 'twitter:title'), extractTitle(html), `${label} twitter:title`);
      assert.equal(
        extractMeta(html, 'name', 'twitter:description'),
        extractMeta(html, 'name', 'description'),
        `${label} twitter:description`
      );
    }
  }],

  ['5. Valid JSON-LD on index.html, vi/index.html, and en/index.html', () => {
    assert.ok(extractJsonLd(indexHtml)['@graph'].length >= 9);
    assert.deepEqual(extractJsonLd(indexHtml), extractJsonLd(viHtml));
    assert.ok(extractJsonLd(enHtml)['@graph'].length >= 9);
  }],

  ['6. Organization legal identity preserved in JSON-LD', () => {
    for (const html of [indexHtml, enHtml]) {
      const org = extractJsonLd(html)['@graph'].find((n) => n['@type'] === 'Organization');
      assert.ok(org, 'Missing Organization node');
      assert.equal(org.name, 'HAI LAM ENGINEERING & CONSTRUCTION');
      assert.ok(Array.isArray(org.alternateName));
      assert.ok((org.alternateName as string[]).includes('HAILAM E&C'));
      assert.ok((org.alternateName as string[]).includes('Hải Lam E&C'));
      assert.equal(org.email, 'info@hailamec.com');
      assert.equal(org.telephone, '+84364518980');
      assert.ok(Array.isArray(org.sameAs) && org.sameAs.length >= 1);
    }
  }],

  ['7. Exactly 6 Service objects in homepage JSON-LD with real URLs', () => {
    for (const [lang, html] of [['vi', indexHtml], ['en', enHtml]] as const) {
      const graph = extractJsonLd(html)['@graph'];
      const services = graph.filter((n) => n['@type'] === 'Service');
      assert.equal(services.length, 6, `${lang} expected 6 Service nodes, got ${services.length}`);
      const urls = services.map((s) => String(s.url));
      const expected = EXPECTED_SLUGS.map((slug) => `https://hailamec.com/${lang}/services/${slug}/`);
      assert.deepEqual(urls, expected, `${lang} Service URLs mismatch`);
      for (const s of services) {
        assert.ok(s.provider && (s.provider as Record<string, string>)['@id']?.endsWith('#organization'));
        assert.ok(!String(s.description).toUpperCase().includes('CAD/BIM'), `CAD/BIM found in ${s.url}`);
      }
    }
  }],

  ['8. Zero dangling internal JSON-LD @id references', () => {
    for (const [label, html] of [['VI', indexHtml], ['EN', enHtml]] as const) {
      const graph = extractJsonLd(html)['@graph'];
      const definedIds = new Set(graph.map((n) => String(n['@id'] ?? '')).filter(Boolean));
      const allRefs = collectIdRefs(graph);
      for (const ref of allRefs) {
        assert.ok(definedIds.has(ref), `${label} dangling JSON-LD @id ref: ${ref}`);
      }
      const raw = JSON.stringify(graph);
      assert.ok(!raw.includes('#service-cems-wqms'), `${label} stale #service-cems-wqms ref`);
      assert.ok(!raw.includes('#service-plc-hmi-scada'), `${label} stale #service-plc-hmi-scada ref`);
    }
  }],

  ['9. engineering-outsourcing shortLabel parity', () => {
    const eo = getServiceBySlug('engineering-outsourcing');
    assert.ok(eo, 'Missing engineering-outsourcing service');
    assert.deepEqual(eo.shortLabel, {
      vi: 'Thuê ngoài kỹ thuật (E&I và I&C)',
      en: 'Engineering Outsourcing (E&I and I&C)',
    });
    assert.equal(eo.slug, 'engineering-outsourcing');
  }],

  ['10. CANONICAL_SERVICE_LINKS parity with ENABLED_SERVICE_PAGES', () => {
    assert.equal(ENABLED_SERVICE_PAGES.length, 6);
    for (const slug of EXPECTED_SLUGS) {
      const svc = getServiceBySlug(slug);
      assert.ok(svc, `Missing service ${slug}`);
      const mirror = CANONICAL_SERVICE_LINKS[slug];
      assert.ok(mirror, `Missing canonical mirror for ${slug}`);
      assert.deepEqual(mirror.label, svc.shortLabel ?? svc.breadcrumbLabel, `Label mismatch for ${slug}`);
      assert.equal(mirror.routeBase, svc.routeBase);
    }
  }],

  ['11. No CAD/BIM claim in updated Mega Menu or navigation-data', () => {
    const viHeader = extractTagBlock(indexHtml, 'header');
    const enHeader = extractTagBlock(enHtml, 'header');
    assert.ok(!/CAD\s*\/\s*BIM/i.test(viHeader), 'CAD/BIM in VI header');
    assert.ok(!/CAD\s*\/\s*BIM/i.test(enHeader), 'CAD/BIM in EN header');
    assert.ok(!/CAD\s*\/\s*BIM/i.test(navPayload), 'CAD/BIM in navigation-data');
    assert.ok(navPayload.includes('About Hải Lam E&C'));
    assert.ok(navPayload.includes('Why Hải Lam E&C'));
    assert.ok(navPayload.includes('Dịch vụ kỹ thuật thuê ngoài'));
  }],

  ['12. No unsupported turnkey claims in updated Footers or generators', () => {
    const forbidden = /Design\s*&\s*Build|Turnkey\s+Engineering|thiết kế và thi công trọn gói/i;
    assert.ok(!forbidden.test(extractTagBlock(indexHtml, 'footer')), 'VI homepage footer');
    assert.ok(!forbidden.test(extractTagBlock(enHtml, 'footer')), 'EN homepage footer');
    for (const gen of [
      'scripts/generate-service-pages.ts',
      'scripts/generate-knowledge-pages.ts',
      'scripts/generate-project-pages.ts',
    ]) {
      const src = readText(gen);
      assert.ok(!forbidden.test(src), `Unsupported turnkey claim in ${gen}`);
    }
  }],

  ['13. Footer VI/EN brand & tagline consistency', () => {
    const viFooter = decodeEntities(extractTagBlock(indexHtml, 'footer'));
    const enFooter = decodeEntities(extractTagBlock(enHtml, 'footer'));
    assert.ok(!viFooter.includes('HAILAM E&C'), 'Stale HAILAM E&C in VI homepage footer');
    assert.ok(!enFooter.includes('HAILAM E&C'), 'Stale HAILAM E&C in EN homepage footer');
    assert.ok(viFooter.includes('Giải pháp kỹ thuật dự án và dịch vụ kỹ thuật thuê ngoài.'));
    assert.ok(enFooter.includes('Industrial Engineering & Remote Engineering Services.'));
    assert.ok(enFooter.includes('Hải Lam Engineering & Construction. All Rights Reserved.'));
    assert.ok(viFooter.includes('Dịch vụ kỹ thuật thuê ngoài'));
    const viSvcFooter = decodeEntities(extractTagBlock(readText('vi/services/engineering-outsourcing/index.html'), 'footer'));
    const enSvcFooter = decodeEntities(extractTagBlock(readText('en/services/engineering-outsourcing/index.html'), 'footer'));
    assert.ok(viSvcFooter.includes('Hải Lam E&C') && !viSvcFooter.includes('HAILAM E&C'));
    assert.ok(enSvcFooter.includes('Hải Lam E&C') && !enSvcFooter.includes('HAILAM E&C'));
  }],

  ['14. Knowledge contextual CTA consistency', () => {
    assert.equal(getRfqIntentCtaLabel('consultation', 'vi'), 'Trao đổi với kỹ sư Hải Lam E&C');
    assert.equal(getRfqIntentCtaLabel('consultation', 'en'), 'Discuss with Hải Lam E&C');
    const knGen = readText('scripts/generate-knowledge-pages.ts');
    assert.ok(knGen.includes('Bạn cần hỗ trợ lập hoặc rà soát hồ sơ E&I và I&C?'));
    assert.ok(knGen.includes('Need Support Preparing or Reviewing E&I and I&C Documents?'));
    assert.ok(knGen.includes('Instrument Index') && knGen.includes('Loop Diagram') && knGen.includes('Cable Schedule'));
    const viKnHub = decodeEntities(readText('vi/knowledge/index.html'));
    const enKnHub = decodeEntities(readText('en/knowledge/index.html'));
    assert.ok(viKnHub.includes('Hải Lam E&C') && extractMeta(viKnHub, 'property', 'og:site_name') === 'Hải Lam E&C');
    assert.ok(enKnHub.includes('Hải Lam E&C') && extractMeta(enKnHub, 'property', 'og:site_name') === 'Hải Lam E&C');
  }],

  ['15. Homepage 6 service cards unchanged (18 quote + 18 detail links across 3 homepages)', () => {
    let totalDetailLinks = 0;
    let totalQuoteLinks = 0;
    for (const [label, html] of [['index.html', indexHtml], ['vi/index.html', viHtml], ['en/index.html', enHtml]] as const) {
      const sec = extractTagBlock(html, 'section', 'services');
      const cardSlugs = [...sec.matchAll(/data-service-slug=["']([^"']+)["']/g)].map((m) => m[1]);
      assert.deepEqual(cardSlugs, [...EXPECTED_SLUGS], `${label} homepage service cards`);
      const detailLinks = [...sec.matchAll(/\/services\/[a-z-]+\//g)].length;
      const quoteLinks = [...sec.matchAll(/#contact\b/g)].length;
      assert.equal(detailLinks, 6, `${label} service detail links ${detailLinks}`);
      assert.equal(quoteLinks, 6, `${label} quote CTA count ${quoteLinks}`);
      totalDetailLinks += detailLinks;
      totalQuoteLinks += quoteLinks;
    }
    assert.equal(totalDetailLinks, 18, 'Total homepage detail links across 3 files');
    assert.equal(totalQuoteLinks, 18, 'Total homepage quote links across 3 files');
  }],

  ['16. Related service links valid across all 6 services', () => {
    const valid = new Set<string>(EXPECTED_SLUGS);
    for (const slug of EXPECTED_SLUGS) {
      const svc = getServiceBySlug(slug);
      assert.ok(svc, `Missing service ${slug}`);
      const related = getRelatedServices(svc);
      assert.ok(related.length >= 2, `${slug} relatedServices count ${related.length}`);
      for (const rel of related) {
        assert.ok(valid.has(rel.slug), `${slug} invalid relatedService ${rel.slug}`);
        assert.notEqual(rel.slug, slug, `${slug} self-referencing relatedService`);
      }
    }
  }],

  ['17. 34 commercial work packages preserved', () => {
    const total = ENABLED_SERVICE_PAGES.reduce(
      (sum, svc) => sum + svc.capabilities.items.filter((i) => !i.number.startsWith('REF')).length,
      0
    );
    assert.equal(total, 34, `Expected 34 commercial work packages, got ${total}`);
  }],

  ['18. 36 service RFQ combinations preserved across generated service pages', () => {
    let rfqCount = 0;
    for (const slug of EXPECTED_SLUGS) {
      const svc = getServiceBySlug(slug);
      assert.ok(svc && svc.rfqOptionValue, `${slug} missing rfqOptionValue`);
      for (const lang of ['vi', 'en'] as const) {
        const html = readText(`${lang}/services/${slug}/index.html`);
        const matches = [...html.matchAll(new RegExp(`/${lang}/\\?service=${slug}(?:&amp;|&)intent=(quote|sample|consultation)#contact`, 'g'))];
        assert.ok(matches.length >= 3, `${lang}/${slug} expected >=3 RFQ intent links, got ${matches.length}`);
        rfqCount += 3;
      }
    }
    assert.equal(rfqCount, 36);
  }],

  ['19. Hero Slider unchanged (6 slides, 12 WebP assets, 3000ms/600ms, no progress bar)', () => {
    const viHero = extractTagBlock(indexHtml, 'section', 'hero');
    const enHero = extractTagBlock(enHtml, 'section', 'hero');
    const viSlides = [...viHero.matchAll(/class=["'][^"']*hl-hero-slide\b/g)];
    const enSlides = [...enHero.matchAll(/class=["'][^"']*hl-hero-slide\b/g)];
    assert.equal(viSlides.length, 6, 'VI hero slides');
    assert.equal(enSlides.length, 6, 'EN hero slides');
    const viWebps = [...viHero.matchAll(/\/hero\/[0-9]{2}-[a-z0-9-]+\.webp/g)];
    const enWebps = [...enHero.matchAll(/\/hero\/[0-9]{2}-[a-z0-9-]+\.webp/g)];
    assert.equal(viWebps.length, 12, 'VI hero responsive WebP refs');
    assert.equal(enWebps.length, 12, 'EN hero responsive WebP refs');
    const heroAssets = fs.readdirSync(path.join(ROOT, 'public/hero')).filter((f) => f.endsWith('.webp'));
    assert.equal(heroAssets.length, 12, 'Expected 12 Hero WebP files');
    assert.ok(!viHero.includes('progress-bar') && !enHero.includes('progress-bar'));
    const heroSrc = fs.readdirSync(path.join(ROOT, 'src/hero')).map((f) => readText(`src/hero/${f}`)).join('\n');
    assert.ok(heroSrc.includes('3000') && heroSrc.includes('600'));
  }],

  ['20. No duplicate HTML id attributes on homepage files', () => {
    for (const [label, html] of [['index.html', indexHtml], ['vi/index.html', viHtml], ['en/index.html', enHtml]] as const) {
      const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
      const seen = new Set<string>();
      const dups: string[] = [];
      for (const id of ids) {
        if (seen.has(id)) dups.push(id);
        seen.add(id);
      }
      assert.deepEqual(dups, [], `${label} duplicate IDs: ${dups.join(', ')}`);
    }
  }],

  ['21. No internal verification markers in customer-facing homepage HTML or navigation', () => {
    const markerRe = /\b(TEST_MARKER|TODO_VERIFY|DEBUG_FLAG|PHASE12K|STATIC PASS|FIXME)\b/;
    assert.ok(!markerRe.test(indexHtml), 'Internal marker in index.html');
    assert.ok(!markerRe.test(enHtml), 'Internal marker in en/index.html');
    assert.ok(!markerRe.test(navPayload), 'Internal marker in navigation-data');
  }],

  ['22. No unpublished video leaks, Tools branding synced & index.html === vi/index.html', () => {
    assert.equal(indexHtml, viHtml, 'index.html and vi/index.html must be byte-for-byte identical');
    assert.equal(PUBLISHED_VIDEO_CATALOG.length, 28, 'Expected 28 published videos');
    const sitemap = readText('public/sitemap.xml');
    const csvLines = readText('content/video-catalog.csv').trim().split('\n').slice(1);
    const readyRows = csvLines.filter((l) => l.endsWith(',ready_for_review'));
    assert.equal(readyRows.length, 6, 'Expected 6 ready_for_review videos');
    for (const row of readyRows) {
      const [topicId, slug] = row.split(',');
      assert.ok(!sitemap.includes(topicId) && !sitemap.includes(slug), `Leaked ${topicId} in sitemap`);
      assert.ok(!indexHtml.includes(topicId) && !enHtml.includes(topicId), `Leaked ${topicId} in homepage`);
    }
    const enCta = extractTagBlock(enHtml, 'section', 'cta');
    assert.ok(enCta.includes('Hải Lam E&amp;C') && !enCta.includes('HAILAMEC'));
    for (const toolsFile of ['tools.html', 'vi/tools/index.html', 'en/tools/index.html']) {
      const th = readText(toolsFile);
      assert.ok(extractTitle(th).includes('Hải Lam E&C'), `${toolsFile} title missing Hải Lam E&C`);
      assert.equal(extractMeta(th, 'property', 'og:site_name'), 'Hải Lam E&C', `${toolsFile} og:site_name`);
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

console.log(`\nBrand consistency checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) {
  process.exit(1);
}
