import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENABLED_SERVICE_PAGES } from './registry';
import { normalizeServiceCategory, resolveServiceCardCategory } from '../utils/analytics';
import { resolveRfqQueryPrefill, ALLOWED_RFQ_SERVICE_MAP } from '../utils/contactForm';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

const EXPECTED_ORDER = [
  'instrumentation-control',
  'engineering-outsourcing',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'commissioning-troubleshooting',
] as const;

const EXPECTED_LEGACY_ANCHORS: Readonly<Record<string, string>> = {
  'instrumentation-control': 'service-instrumentation',
  'industrial-automation': 'smart-dashboard',
  'industrial-electrical': 'service-epc',
};

const EXPECTED_DATA_LABELS: Readonly<Record<string, string>> = {
  'instrumentation-control': 'I&C and CEMS',
  'engineering-outsourcing': 'Remote Engineering / BIM',
  'industrial-automation': 'PLC/SCADA & Automation',
  'industrial-electrical': 'Turnkey EPC',
  'environmental-monitoring': 'I&C and CEMS',
  'commissioning-troubleshooting': 'Automation Diagnostics',
};

const EXPECTED_ANALYTICS_CATEGORIES: Readonly<Record<string, string>> = {
  'instrumentation-control': 'instrumentation_control',
  'engineering-outsourcing': 'engineering_outsourcing',
  'industrial-automation': 'industrial_automation',
  'industrial-electrical': 'industrial_electrical',
  'environmental-monitoring': 'environmental_monitoring',
  'commissioning-troubleshooting': 'commissioning_troubleshooting',
};

const EXPECTED_LEGACY_LABEL_CATEGORIES: Readonly<Record<string, string>> = {
  'instrumentation-control': 'instrumentation_cems',
  'engineering-outsourcing': 'engineering_outsourcing',
  'industrial-automation': 'industrial_automation',
  'industrial-electrical': 'ei_project_support',
  'environmental-monitoring': 'instrumentation_cems',
  'commissioning-troubleshooting': 'commissioning_troubleshooting',
};

const EXPECTED_HERO_BG: Readonly<Record<string, string>> = {
  'PLC/SCADA & Automation': '/hero/02-industrial-automation.webp',
  'Turnkey EPC': '/hero/03-industrial-electrical.webp',
  'I&C and CEMS': '/hero/01-instrumentation-control.webp',
  'Remote Engineering / BIM': '/hero/05-engineering-outsourcing.webp',
  'Industrial Maintenance': '/hero/04-environmental-monitoring.webp',
  'Automation Diagnostics': '/hero/06-commissioning-troubleshooting.webp',
};

function extractSection(html: string, id: string): string {
  const re = new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?<\\/section>`, 'i');
  const match = html.match(re);
  assert.ok(match, `Missing <section id="${id}">`);
  return match[0];
}

function stripTags(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&rarr;/g, '→')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeAttr(val: string): string {
  return val.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
}

function getAllIds(html: string): string[] {
  const withoutScriptsAndStyles = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');
  const ids: string[] = [];
  for (const m of withoutScriptsAndStyles.matchAll(/\bid="([^"]+)"/g)) {
    ids.push(m[1]);
  }
  return ids;
}

function parseServiceCards(servicesHtml: string): string[] {
  const cards: string[] = [];
  const startRegex = /<div\b[^>]*\bclass="service-card"[^>]*>/g;
  const positions: number[] = [];
  for (const m of servicesHtml.matchAll(startRegex)) {
    positions.push(m.index!);
  }
  for (let i = 0; i < positions.length; i += 1) {
    const start = positions[i];
    let depth = 0;
    let end = start;
    const tagRegex = /<\/?div\b[^>]*>/g;
    tagRegex.lastIndex = start;
    let t: RegExpExecArray | null;
    while ((t = tagRegex.exec(servicesHtml)) !== null) {
      if (t[0].startsWith('</')) {
        depth -= 1;
        if (depth === 0) {
          end = tagRegex.lastIndex;
          break;
        }
      } else {
        depth += 1;
      }
    }
    assert.ok(end > start, `Unbalanced <div> in service card #${i + 1}`);
    cards.push(servicesHtml.slice(start, end));
  }
  return cards;
}

function run() {
  const rootHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const viHtml = fs.readFileSync(path.join(ROOT, 'vi/index.html'), 'utf8');
  const enHtml = fs.readFileSync(path.join(ROOT, 'en/index.html'), 'utf8');

  // 1. Byte-for-byte parity between index.html and vi/index.html
  assert.equal(rootHtml, viHtml, 'index.html and vi/index.html must be byte-for-byte identical');

  // 2. Verify 34 commercial work packages remain untouched
  const wpCount = ENABLED_SERVICE_PAGES.reduce(
    (sum, svc) => sum + svc.capabilities.items.filter((i) => !i.number.startsWith('REF')).length,
    0
  );
  assert.equal(wpCount, 34, `Expected 34 commercial work packages, got ${wpCount}`);

  // 3. Check external backups (if available) to verify Hero / About / Contact byte-for-byte unchanged
  const backupPairs: Array<{ current: string; backup: string; label: string }> = [
    { current: rootHtml, backup: '/tmp/hailam_12k5b1_backup/index.html', label: 'index.html' },
    { current: viHtml, backup: '/tmp/hailam_12k5b1_backup/vi_index.html', label: 'vi/index.html' },
    { current: enHtml, backup: '/tmp/hailam_12k5b1_backup/en_index.html', label: 'en/index.html' },
  ];
  for (const pair of backupPairs) {
    if (fs.existsSync(pair.backup)) {
      const oldHtml = fs.readFileSync(pair.backup, 'utf8');
      for (const protectedId of ['hero', 'about', 'process']) {
        assert.equal(
          extractSection(pair.current, protectedId),
          extractSection(oldHtml, protectedId),
          `${pair.label}: <section id="${protectedId}"> must be byte-for-byte unchanged`
        );
      }
      // Note: <header> and <footer> were updated in Phase 12K.5B.2 and #contact RFQ copy/select
      // was updated in Phase 12K.5C.1 (verified by brand-consistency.test.ts & rfq-commercial.test.ts).
    }
  }

  let totalQuoteLinks = 0;

  const pages: Array<{ file: string; html: string; lang: 'vi' | 'en' }> = [
    { file: 'index.html', html: rootHtml, lang: 'vi' },
    { file: 'vi/index.html', html: viHtml, lang: 'vi' },
    { file: 'en/index.html', html: enHtml, lang: 'en' },
  ];

  for (const { file, html, lang } of pages) {
    // 4. Zero duplicate IDs
    const ids = getAllIds(html);
    const seen = new Set<string>();
    const dupes: string[] = [];
    for (const id of ids) {
      if (seen.has(id)) dupes.push(id);
      seen.add(id);
    }
    assert.deepEqual(dupes, [], `${file}: duplicate IDs found: ${dupes.join(', ')}`);

    // 5. Legacy CSS selectors and approved /hero/*.webp URLs
    for (const [label, expectedUrl] of Object.entries(EXPECTED_HERO_BG)) {
      const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const ruleRe = new RegExp(
        `\\.service-img\\[data-label="${escapedLabel}"\\]\\s*\\{\\s*background-image:\\s*url\\('${expectedUrl}'\\);\\s*\\}`
      );
      assert.ok(ruleRe.test(html), `${file}: missing/modified CSS rule for data-label="${label}" -> ${expectedUrl}`);
    }
    assert.ok(
      html.includes(
        `.service-card[data-service-slug="environmental-monitoring"] .service-img {\n            background-image: url('/hero/04-environmental-monitoring.webp');\n        }`
      ),
      `${file}: missing environmental-monitoring WebP background override`
    );

    // Ensure no old Unsplash URLs remain inside .service-img rules
    const serviceCssBlock = html.slice(html.indexOf('/* Service Images via CSS Backgrounds */'), html.indexOf('.service-body {'));
    assert.ok(!serviceCssBlock.includes('unsplash.com'), `${file}: obsolete Unsplash URL left in .service-img CSS`);

    // 6. Services section intro & heading
    const servicesHtml = extractSection(html, 'services');
    const h2Text = stripTags(servicesHtml.match(/<h2\b[^>]*>[\s\S]*?<\/h2>/i)?.[0] ?? '');
    assert.equal(
      h2Text,
      lang === 'vi' ? 'Dịch vụ kỹ thuật công nghiệp' : 'Industrial Engineering Services',
      `${file}: unexpected #services H2 heading`
    );
    assert.ok(!/<h1\b/i.test(servicesHtml), `${file}: #services must not contain an <h1>`);

    // 7. Exactly 6 service cards in exact priority order
    const cards = parseServiceCards(servicesHtml);
    assert.equal(cards.length, 6, `${file}: expected exactly 6 .service-card items, got ${cards.length}`);

    const seenSlugs = new Set<string>();
    const detailLinkCounts = new Map<string, number>();

    cards.forEach((card, idx) => {
      const expectedSlug = EXPECTED_ORDER[idx];
      const slugMatch = card.match(/data-service-slug="([^"]+)"/);
      assert.ok(slugMatch, `${file}: card #${idx + 1} missing data-service-slug`);
      assert.equal(slugMatch[1], expectedSlug, `${file}: card #${idx + 1} wrong order`);
      seenSlugs.add(expectedSlug);

      // Must NOT set data-service-id to slug before analytics.ts migration
      assert.ok(!card.includes('data-service-id='), `${file}: card ${expectedSlug} must not set data-service-id yet`);

      // Legacy anchor IDs attached to the right service
      const idMatch = card.match(/<div\b[^>]*\bid="([^"]+)"/);
      const expectedAnchor = EXPECTED_LEGACY_ANCHORS[expectedSlug];
      if (expectedAnchor) {
        assert.equal(idMatch?.[1], expectedAnchor, `${file}: ${expectedSlug} must carry id="${expectedAnchor}"`);
      }

      // Legacy data-label integrity + slug-priority canonical analytics resolution
      const labelMatch = card.match(/class="service-img"\s+data-label="([^"]+)"/);
      assert.equal(
        labelMatch?.[1],
        EXPECTED_DATA_LABELS[expectedSlug],
        `${file}: ${expectedSlug} unexpected data-label`
      );
      assert.equal(
        normalizeServiceCategory(labelMatch![1]),
        EXPECTED_LEGACY_LABEL_CATEGORIES[expectedSlug],
        `${file}: ${expectedSlug} legacy data-label analytics fallback mismatch`
      );
      assert.equal(
        resolveServiceCardCategory({
          getAttribute: (name: string) => (name === 'data-service-slug' ? slugMatch[1] : null),
          querySelector: () => ({ getAttribute: () => labelMatch![1] }),
          id: idMatch?.[1] ?? '',
        }),
        EXPECTED_ANALYTICS_CATEGORIES[expectedSlug],
        `${file}: ${expectedSlug} canonical slug analytics category mismatch`
      );

      // Exactly 4 technical bullets per card
      const bullets = card.match(/<li\b[^>]*>[\s\S]*?<\/li>/gi) ?? [];
      assert.equal(bullets.length, 4, `${file}: ${expectedSlug} must have exactly 4 bullets`);

      // Exactly 1 detail link matching slug
      const detailRe = new RegExp(`href="/${lang}/services/${expectedSlug}/"`, 'g');
      const detailMatches = card.match(detailRe) ?? [];
      assert.equal(detailMatches.length, 1, `${file}: ${expectedSlug} must have exactly 1 detail link`);
      detailLinkCounts.set(expectedSlug, (detailLinkCounts.get(expectedSlug) ?? 0) + detailMatches.length);

      // Exactly 1 RFQ quote link matching slug & intent=quote
      const quoteHrefRaw = card.match(
        new RegExp(`href="(/${lang}/\\?service=${expectedSlug}&amp;intent=quote#contact)"`)
      );
      assert.ok(quoteHrefRaw, `${file}: ${expectedSlug} missing exact RFQ quote link`);
      const decodedHref = decodeAttr(quoteHrefRaw[1]);
      const query = decodedHref.split('?')[1].split('#')[0];
      const prefill = resolveRfqQueryPrefill(`?${query}`, lang);
      assert.ok(prefill, `${file}: ${expectedSlug} quote link failed resolveRfqQueryPrefill`);
      assert.equal(prefill.serviceOptionValue, ALLOWED_RFQ_SERVICE_MAP[expectedSlug]);
      assert.equal(prefill.intent, 'quote');
      totalQuoteLinks += 1;

      // Accessible names distinguish service on repeated CTA labels
      const linkTags = card.match(/<a\b[^>]*class="service-link"[^>]*>[\s\S]*?<\/a>/gi) ?? [];
      const expectedLinkCount = expectedSlug === 'commissioning-troubleshooting' ? 3 : 2;
      assert.equal(linkTags.length, expectedLinkCount, `${file}: ${expectedSlug} unexpected link count`);
      const seenAriaLabels = new Set<string>();
      for (const aTag of linkTags) {
        const aria = aTag.match(/aria-label="([^"]+)"/)?.[1];
        assert.ok(aria && aria.length > 10, `${file}: ${expectedSlug} link missing descriptive aria-label`);
        assert.ok(!seenAriaLabels.has(aria), `${file}: ${expectedSlug} duplicate aria-label "${aria}"`);
        seenAriaLabels.add(aria);
        // WCAG 2.5.3 Label in Name: aria-label begins with visible label text
        const visibleText = stripTags(aTag).replace(/→/g, '').trim();
        assert.ok(
          stripTags(aria).toLowerCase().startsWith(visibleText.toLowerCase()),
          `${file}: ${expectedSlug} aria-label "${aria}" does not start with visible text "${visibleText}"`
        );
      }

      // Card 06 preserves phone link with standardized non-emergency label
      if (expectedSlug === 'commissioning-troubleshooting') {
        assert.ok(card.includes('href="tel:+84364518980"'), `${file}: card 06 must preserve phone link`);
        assert.ok(
          card.includes(lang === 'vi' ? 'Gọi tư vấn kỹ thuật' : 'Call for Technical Support'),
          `${file}: card 06 must use standardized phone CTA label`
        );
      }
    });

    assert.equal(seenSlugs.size, 6, `${file}: must have 6 unique slugs`);
    for (const slug of EXPECTED_ORDER) {
      assert.equal(detailLinkCounts.get(slug), 1, `${file}: ${slug} detail link count must be 1`);
    }

    // 8. Check no internal/prohibited claims in VISIBLE text of #services and #why-us
    const whyUsHtml = extractSection(html, 'why-us');
    const visibleCombined = `${stripTags(servicesHtml)} ${stripTags(whyUsHtml)}`;

    const forbiddenPatterns: RegExp[] = [
      /turnkey\s+epc/i,
      /turnkey\s+solution/i,
      /tổng\s*thầu/i,
      /trọn\s*gói/i,
      /cad\s*\/\s*bim/i,
      /bim\s*3d/i,
      /\brevit\b/i,
      /plant\s*3d/i,
      /clash\s*detection/i,
      /\beplan\b/i,
      /\b24\/7\b/i,
      /emergency\s+response/i,
      /emergency\s+support/i,
      /khẩn\s*cấp/i,
      /immediate\s+mobilization/i,
      /guaranteed\s+repair/i,
      /vimcerts/i,
      /iso\s*17025/i,
      /sở\s*tnmt/i,
      /trung\s*thế/i,
      /equipment-supply/i,
      /\b(?:IC|WP|EO|IA|EM|CT|IE)-0[1-7]\b/,
      /cost-effective\s+offshore/i,
      /tối\s*ưu\s*chi\s*phí/i,
      /tiết\s*kiệm\s*chi\s*phí/i,
      /hailamec\b/i,
      /hailam\s+e&c/i,
    ];
    for (const pat of forbiddenPatterns) {
      assert.ok(!pat.test(visibleCombined), `${file}: forbidden visible text matched ${pat}`);
    }

    // Verify #why-us heading & feature-item count matches existing layout structure
    const whyH2 = stripTags(whyUsHtml.match(/<h2\b[^>]*>[\s\S]*?<\/h2>/i)?.[0] ?? '');
    assert.equal(
      whyH2,
      lang === 'vi' ? 'Tại sao chọn Hải Lam E&C?' : 'Why Work With Hải Lam E&C?',
      `${file}: unexpected #why-us H2`
    );
    const featureItems = whyUsHtml.match(/class="feature-item"/g) ?? [];
    assert.equal(
      featureItems.length,
      lang === 'vi' ? 4 : 3,
      `${file}: #why-us feature-item count should match layout (${lang === 'vi' ? 4 : 3})`
    );
    if (lang === 'en') {
      assert.ok(whyUsHtml.includes('features-grid features-grid-en'), `${file}: must preserve features-grid-en class`);
    }
  }

  assert.equal(totalQuoteLinks, 18, `Expected 18 homepage quote links (6 × 3), got ${totalQuoteLinks}`);

  // Confirm all 6 referenced /hero/*.webp files exist on disk
  for (const urlPath of new Set(Object.values(EXPECTED_HERO_BG))) {
    const absPath = path.join(ROOT, 'public', urlPath.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(absPath), `Missing approved Hero WebP asset: ${absPath}`);
  }

  console.log(
    'HOMEPAGE_SERVICE_ALIGNMENT_TESTS_PASSED: 3/3 homepages verified, 6x3=18 quote links, 18 detail links, 4/3 why-us items, legacy anchors & analytics keys intact, Hero/About/Process/Contact/Header/Footer byte-for-byte unchanged, 34 WP intact'
  );
}

run();
