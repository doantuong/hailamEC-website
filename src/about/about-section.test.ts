import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function decodeEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function normalizeText(input: string): string {
  return decodeEntities(input.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function extractAboutSection(html: string, label: string): string {
  const matches = html.match(/<section\b[^>]*id="about"[^>]*>[\s\S]*?<\/section>/g) ?? [];
  assert.equal(matches.length, 1, `${label}: expected exactly 1 #about section`);
  return matches[0];
}

function checkNoDuplicateIds(html: string, label: string): void {
  const idMatches = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const id of idMatches) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  assert.equal(duplicates.size, 0, `${label}: duplicate HTML IDs found: ${[...duplicates].join(', ')}`);
}

const EXPECTED_IMAGE_URL =
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800';

const EXPECTED_STATS = ['12+', '15+', '10', 'IEC / TCVN'];

const PAGES = [
  {
    file: 'index.html',
    lang: 'vi',
    h2: 'Về Hải Lam E&C',
    intro:
      'Hải Lam Engineering & Construction là doanh nghiệp kỹ thuật công nghiệp lấy Đo lường & Điều khiển (I&C) làm chuyên môn cốt lõi. Chúng tôi tiếp nhận các yêu cầu về thiết bị đo, tín hiệu điều khiển, tự động hóa, điện công nghiệp và quan trắc môi trường.',
    strongText: 'Đo lường & Điều khiển',
    alt: 'Góc nhìn từ trên xuống người xem xét bản vẽ kỹ thuật bằng bút và thước cặp trên bàn làm việc cùng linh kiện và dụng cụ',
    pillars: [
      {
        index: '01',
        title: 'Dịch vụ kỹ thuật và giải pháp dự án công nghiệp',
        description:
          'Bạn cần chọn thiết bị hoặc kết nối với hệ thống hiện hữu? Hãy mô tả điều kiện vận hành và giao diện cần tích hợp.',
        cta: {
          label: 'Trao đổi về dự án công nghiệp',
          href: '/vi/#contact',
          variantClass: 'hl-about-pillar-cta--project',
          dataAttr: 'industrial-project',
        },
      },
      {
        index: '02',
        title: 'Dịch vụ kỹ thuật thuê ngoài và từ xa',
        description:
          'Bạn cần lập Instrument Index hoặc kiểm tra I/O List? Hãy cho biết số bản vẽ, số tag và định dạng hồ sơ cần nhận.',
        cta: {
          label: 'Yêu cầu báo giá hồ sơ I&C',
          href: '/vi/?service=engineering-outsourcing&amp;intent=quote#contact',
          variantClass: 'hl-about-pillar-cta--outsourcing',
          dataAttr: 'engineering-outsourcing',
        },
      },
    ],
  },
  {
    file: 'vi/index.html',
    lang: 'vi',
    h2: 'Về Hải Lam E&C',
    intro:
      'Hải Lam Engineering & Construction là doanh nghiệp kỹ thuật công nghiệp lấy Đo lường & Điều khiển (I&C) làm chuyên môn cốt lõi. Chúng tôi tiếp nhận các yêu cầu về thiết bị đo, tín hiệu điều khiển, tự động hóa, điện công nghiệp và quan trắc môi trường.',
    strongText: 'Đo lường & Điều khiển',
    alt: 'Góc nhìn từ trên xuống người xem xét bản vẽ kỹ thuật bằng bút và thước cặp trên bàn làm việc cùng linh kiện và dụng cụ',
    pillars: [
      {
        index: '01',
        title: 'Dịch vụ kỹ thuật và giải pháp dự án công nghiệp',
        description:
          'Bạn cần chọn thiết bị hoặc kết nối với hệ thống hiện hữu? Hãy mô tả điều kiện vận hành và giao diện cần tích hợp.',
        cta: {
          label: 'Trao đổi về dự án công nghiệp',
          href: '/vi/#contact',
          variantClass: 'hl-about-pillar-cta--project',
          dataAttr: 'industrial-project',
        },
      },
      {
        index: '02',
        title: 'Dịch vụ kỹ thuật thuê ngoài và từ xa',
        description:
          'Bạn cần lập Instrument Index hoặc kiểm tra I/O List? Hãy cho biết số bản vẽ, số tag và định dạng hồ sơ cần nhận.',
        cta: {
          label: 'Yêu cầu báo giá hồ sơ I&C',
          href: '/vi/?service=engineering-outsourcing&amp;intent=quote#contact',
          variantClass: 'hl-about-pillar-cta--outsourcing',
          dataAttr: 'engineering-outsourcing',
        },
      },
    ],
  },
  {
    file: 'en/index.html',
    lang: 'en',
    h2: 'About Hải Lam E&C',
    intro:
      'Hải Lam Engineering & Construction is an industrial engineering company focused on Instrumentation & Control (I&C). We welcome enquiries involving industrial automation, electrical systems and environmental monitoring.',
    strongText: 'Instrumentation & Control',
    alt: 'Overhead view of technical drawings being reviewed with a pen and caliper on a workbench beside notebook, tools and components',
    pillars: [
      {
        index: '01',
        title: 'Industrial Engineering & Project Solutions',
        description:
          'Selecting instruments or connecting equipment to an existing system? Describe the operating conditions and interfaces you need to address.',
        cta: {
          label: 'Discuss an industrial project',
          href: '/en/#contact',
          variantClass: 'hl-about-pillar-cta--project',
          dataAttr: 'industrial-project',
        },
      },
      {
        index: '02',
        title: 'Engineering Outsourcing & Remote Engineering',
        description:
          'Need an instrument index or an I/O list review? Share your drawing count, approximate tag count and required document format.',
        cta: {
          label: 'Request an engineering outsourcing quote',
          href: '/en/?service=engineering-outsourcing&amp;intent=quote#contact',
          variantClass: 'hl-about-pillar-cta--outsourcing',
          dataAttr: 'engineering-outsourcing',
        },
      },
    ],
  },
] as const;

const rootHtml = readFile('index.html');
const viHtml = readFile('vi/index.html');
assert.equal(rootHtml, viHtml, 'index.html and vi/index.html must remain byte-for-byte identical');

for (const page of PAGES) {
  const html = readFile(page.file);
  checkNoDuplicateIds(html, page.file);

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
  assert.equal(h1Matches.length, 1, `${page.file}: expected exactly 1 <h1> on page`);

  const about = extractAboutSection(html, page.file);
  assert.match(about, /^<section id="about" class="section hl-about">/, `${page.file}: expected #about.hl-about wrapper`);

  // No outdated HAILAMEC string anywhere inside #about
  assert.doesNotMatch(about, /HAILAMEC/i, `${page.file}: unexpected HAILAMEC reference inside #about`);
  assert.doesNotMatch(about, /Rev\.01/i, `${page.file}: internal marker Rev.01 leaked into #about`);

  // Heading hierarchy inside #about
  const h2Matches = [...about.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
  assert.equal(h2Matches.length, 1, `${page.file}: expected exactly 1 <h2> in #about`);
  assert.equal(normalizeText(h2Matches[0][1]), page.h2, `${page.file}: unexpected <h2> text`);

  // Corporate intro copy & strong emphasis
  const introMatch = about.match(/<p class="hl-about-intro">([\s\S]*?)<\/p>/i);
  assert.ok(introMatch, `${page.file}: missing .hl-about-intro paragraph`);
  assert.equal(normalizeText(introMatch[1]), page.intro, `${page.file}: intro copy mismatch`);
  const strongMatch = introMatch[1].match(/<strong>([\s\S]*?)<\/strong>/i);
  assert.ok(strongMatch, `${page.file}: missing <strong> highlight inside intro`);
  assert.equal(normalizeText(strongMatch[1]), page.strongText, `${page.file}: strong highlight mismatch`);

  // Engineering image preserved with factual bilingual alt text
  const imgMatch = about.match(/<img\b[^>]*class="about-feature-img"[^>]*>/i);
  assert.ok(imgMatch, `${page.file}: missing .about-feature-img`);
  const imgTag = imgMatch[0];
  assert.ok(imgTag.includes(`src="${EXPECTED_IMAGE_URL}"`), `${page.file}: image src changed`);
  assert.ok(imgTag.includes('width="800"'), `${page.file}: missing width="800"`);
  assert.ok(imgTag.includes('height="533"'), `${page.file}: missing height="533"`);
  assert.ok(imgTag.includes('loading="lazy"'), `${page.file}: missing loading="lazy"`);
  assert.ok(imgTag.includes('decoding="async"'), `${page.file}: missing decoding="async"`);
  assert.ok(imgTag.includes(`alt="${page.alt}"`), `${page.file}: factual alt text mismatch`);

  // Two strategic business pillars
  const pillarMatches = [...about.matchAll(/<article class="hl-about-pillar">([\s\S]*?)<\/article>/gi)];
  assert.equal(pillarMatches.length, 2, `${page.file}: expected exactly 2 .hl-about-pillar cards`);

  pillarMatches.forEach((match, idx) => {
    const card = match[1];
    const expected = page.pillars[idx];

    // Exactly one semantic CTA anchor inside each pillar card (no buttons or nested controls)
    assert.doesNotMatch(card, /<button\b/i, `${page.file}: pillar ${idx + 1} must not contain <button>`);
    const anchorMatches = [...card.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)];
    assert.equal(anchorMatches.length, 1, `${page.file}: pillar ${idx + 1} must contain exactly 1 <a> CTA`);

    const ctaHtml = anchorMatches[0][0];
    const ctaOpen = ctaHtml.match(/<a\b[^>]*>/i)?.[0] ?? '';
    assert.ok(ctaOpen.includes('class="hl-about-pillar-cta '), `${page.file}: pillar ${idx + 1} CTA missing base class`);
    assert.ok(ctaOpen.includes(expected.cta.variantClass), `${page.file}: pillar ${idx + 1} CTA missing variant class`);
    assert.ok(ctaOpen.includes(`href="${expected.cta.href}"`), `${page.file}: pillar ${idx + 1} CTA href mismatch`);
    assert.ok(
      ctaOpen.includes(`data-hl-about-cta="${expected.cta.dataAttr}"`),
      `${page.file}: pillar ${idx + 1} CTA data-hl-about-cta mismatch`,
    );
    assert.equal(normalizeText(ctaHtml), expected.cta.label, `${page.file}: pillar ${idx + 1} CTA label mismatch`);

    const ctaSvgMatch = ctaHtml.match(/<svg\b[^>]*class="hl-about-pillar-cta-icon"[^>]*>[\s\S]*?<\/svg>/i);
    assert.ok(ctaSvgMatch, `${page.file}: pillar ${idx + 1} CTA missing inline arrow SVG`);
    const ctaSvgOpen = ctaSvgMatch[0].match(/<svg\b[^>]*>/i)?.[0] ?? '';
    assert.ok(ctaSvgOpen.includes('width="20"'), `${page.file}: pillar ${idx + 1} CTA arrow width must be 20`);
    assert.ok(ctaSvgOpen.includes('height="20"'), `${page.file}: pillar ${idx + 1} CTA arrow height must be 20`);
    assert.ok(ctaSvgOpen.includes('aria-hidden="true"'), `${page.file}: pillar ${idx + 1} CTA arrow must be aria-hidden`);
    assert.ok(ctaSvgOpen.includes('focusable="false"'), `${page.file}: pillar ${idx + 1} CTA arrow must be focusable="false"`);
    assert.doesNotMatch(
      ctaSvgMatch[0],
      /<text\b|<image\b|data:image|base64|\bid="/i,
      `${page.file}: pillar ${idx + 1} CTA arrow contains disallowed element or ID`,
    );

    // Inline outline SVG icon validation
    const svgMatch = card.match(/<svg\b[^>]*class="hl-about-pillar-icon"[^>]*>([\s\S]*?)<\/svg>/i);
    assert.ok(svgMatch, `${page.file}: pillar ${idx + 1} missing inline SVG icon`);
    const svgOpen = svgMatch[0].match(/<svg\b[^>]*>/i)?.[0] ?? '';
    assert.ok(svgOpen.includes('viewBox="0 0 48 48"'), `${page.file}: pillar ${idx + 1} icon must use viewBox="0 0 48 48"`);
    assert.ok(svgOpen.includes('stroke="#2F7D62"'), `${page.file}: pillar ${idx + 1} icon must use stroke="#2F7D62"`);
    assert.ok(svgOpen.includes('fill="none"'), `${page.file}: pillar ${idx + 1} icon must use fill="none"`);
    assert.ok(svgOpen.includes('aria-hidden="true"'), `${page.file}: pillar ${idx + 1} icon must be aria-hidden`);
    assert.ok(svgOpen.includes('focusable="false"'), `${page.file}: pillar ${idx + 1} icon must be focusable="false"`);
    assert.doesNotMatch(svgMatch[0], /<text\b|<image\b|data:image|base64|\bid="/i, `${page.file}: pillar ${idx + 1} icon contains disallowed element or ID`);

    // Tabular index badge
    const indexMatch = card.match(/<span class="hl-about-pillar-index" aria-hidden="true">([^<]+)<\/span>/i);
    assert.ok(indexMatch, `${page.file}: pillar ${idx + 1} missing aria-hidden index`);
    assert.equal(indexMatch[1].trim(), expected.index, `${page.file}: pillar ${idx + 1} index mismatch`);

    // Pillar H3 and paragraph
    const h3Match = card.match(/<h3 class="hl-about-pillar-title">([\s\S]*?)<\/h3>/i);
    assert.ok(h3Match, `${page.file}: pillar ${idx + 1} missing H3 title`);
    assert.equal(normalizeText(h3Match[1]), expected.title, `${page.file}: pillar ${idx + 1} title mismatch`);

    const pMatch = card.match(/<p class="hl-about-pillar-description">([\s\S]*?)<\/p>/i);
    assert.ok(pMatch, `${page.file}: pillar ${idx + 1} missing description`);
    assert.equal(normalizeText(pMatch[1]), expected.description, `${page.file}: pillar ${idx + 1} description mismatch`);
  });

  // Phase 12J.3: Legacy .about-cta-box must be completely removed from #about
  assert.doesNotMatch(about, /about-cta-box|about-cta-title|about-cta-list/i, `${page.file}: legacy .about-cta-* markup must be removed from #about`);
  const totalAboutLinks = about.match(/<a\b/gi) ?? [];
  assert.equal(totalAboutLinks.length, 2, `${page.file}: #about must contain exactly 2 commercial CTA links`);

  // Existing .stats-grid preserved
  const statNumbers = [...about.matchAll(/<span class="stat-number">([\s\S]*?)<\/span>/gi)].map((m) =>
    normalizeText(m[1]),
  );
  assert.deepEqual(statNumbers, EXPECTED_STATS, `${page.file}: .stats-grid values changed`);
}

// Validate scoped Phase 12J.2 CSS in index.css
const css = readFile('index.css');
const marker = 'PHASE 12J.2 — PREMIUM CORPORATE ABOUT SECTION';
const markerIdx = css.indexOf(marker);
assert.ok(markerIdx !== -1, 'index.css: missing Phase 12J.2 section marker');
const phaseCss = css.slice(markerIdx);

// Phase 12J.3: No obsolete .about-cta-* CSS rules remain in index.css
assert.doesNotMatch(css, /\.about-cta-(?:box|title|list)\b/i, 'index.css must not contain legacy .about-cta-* rules');

// Must not introduce overflow-x: hidden, card hover interactions, or pointer cursor on pillar cards
assert.doesNotMatch(phaseCss, /overflow-x\s*:\s*hidden/i, 'Phase 12J.2/J.3 CSS must not use overflow-x: hidden');
assert.doesNotMatch(phaseCss, /cursor\s*:\s*pointer/i, 'Phase 12J.2/J.3 CSS must not make pillar cards appear clickable');
assert.doesNotMatch(phaseCss, /\.hl-about-pillar\s*:hover/i, 'Phase 12J.2/J.3 CSS must not add pillar card hover interactions');
assert.match(phaseCss, /aspect-ratio\s*:\s*16\s*\/\s*10/, 'Phase 12J.2 CSS must enforce 16/10 image aspect ratio');
assert.match(phaseCss, /box-shadow\s*:\s*none/, 'Phase 12J.2 CSS must remove legacy offset image shadow');
assert.match(phaseCss, /font-variant-numeric\s*:\s*tabular-nums/, 'Phase 12J.2 CSS must use tabular-nums for pillar index');

// Every non-media selector line in Phase 12J.2/J.3 block must be scoped under #about.hl-about
const strippedComments = phaseCss.replace(/\/\*[\s\S]*?\*\//g, '');
const selectorLines = strippedComments
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => line.endsWith('{') && !line.startsWith('@media'));

assert.ok(selectorLines.length >= 15, 'Phase 12J.2/J.3 CSS should contain full scoped rule set');
for (const line of selectorLines) {
  assert.ok(
    line.startsWith('#about.hl-about'),
    `Phase 12J.2/J.3 CSS contains unscoped selector: ${line}`,
  );
}

// Phase 12J.2-R1 regression: no legacy !important box-shadow/height override on .about-feature-img
const aboutImgBlocks = [...css.matchAll(/\.about-feature-img\s*\{([^}]*)\}/g)].map((m) => m[1]);
assert.ok(aboutImgBlocks.length >= 1, 'index.css must define .about-feature-img rules');
for (const block of aboutImgBlocks) {
  assert.doesNotMatch(
    block,
    /box-shadow\s*:[^;]*!important/i,
    'index.css must not contain !important box-shadow on .about-feature-img',
  );
  assert.doesNotMatch(
    block,
    /height\s*:[^;]*!important/i,
    'index.css must not contain !important height on .about-feature-img',
  );
}

console.log('about-section.test.ts: PASS (3 homepages, 2 pillars each, 2 commercial CTAs, SVGs, alt, stats, no legacy .about-cta-*, scoped CSS)');
