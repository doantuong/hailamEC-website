import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { resolveLanguageSwitchHref } from '../navigation/navigation-links.ts';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  CABLE_RECORDS,
  INSTRUMENT_DATASHEETS,
  INSTRUMENT_RECORDS,
  IO_SIGNAL_RECORDS,
  JUNCTION_BOX_RECORDS,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  SAMPLE_DOCUMENTS,
  detectReviewFindings,
} from './index.ts';

const ROOT = process.cwd();
const rootIndexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');
const viHomeHtml = fs.readFileSync(path.join(ROOT, 'vi/index.html'), 'utf-8');
const enHomeHtml = fs.readFileSync(path.join(ROOT, 'en/index.html'), 'utf-8');
const viSamplesHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enSamplesHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');
const samplesCss = fs.readFileSync(path.join(ROOT, 'src/engineering-samples/engineering-samples.css'), 'utf-8');
const globalCss = fs.readFileSync(path.join(ROOT, 'index.css'), 'utf-8');
const sitemapXml = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');

const ALL_SERVICE_SLUGS = [
  'instrumentation-control',
  'engineering-outsourcing',
  'industrial-automation',
  'commissioning-troubleshooting',
  'industrial-electrical',
  'environmental-monitoring',
] as const;

const P0_SERVICE_SLUGS = new Set(['instrumentation-control', 'engineering-outsourcing']);

function extractMain(html: string): string {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(m, 'Missing <main> element');
  return m[1];
}

function extractFrame(main: string, docId: string): string {
  const startToken = `<article class="hl-doc-frame" data-document-id="${docId}"`;
  const startIdx = main.indexOf(startToken);
  assert.ok(startIdx >= 0, `Missing EngineeringDocumentFrame for ${docId}`);
  const tagRe = /<\/?article\b/gi;
  tagRe.lastIndex = startIdx;
  let depth = 0;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(main)) !== null) {
    if (m[0].startsWith('</')) {
      depth -= 1;
      if (depth === 0) {
        const endIdx = main.indexOf('>', m.index);
        assert.ok(endIdx >= 0, `Unclosed </article> for ${docId}`);
        return main.slice(startIdx, endIdx + 1);
      }
    } else {
      depth += 1;
    }
  }
  assert.fail(`Unbalanced <article> tags for ${docId}`);
}

function extractIds(html: string): string[] {
  const ids: string[] = [];
  const re = /\bid="([^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) ids.push(m[1]);
  return ids;
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;');
}

const viMain = extractMain(viSamplesHtml);
const enMain = extractMain(enSamplesHtml);
const viEs08 = extractFrame(viMain, 'ES-08');
const enEs08 = extractFrame(enMain, 'ES-08');
const viEs09 = extractFrame(viMain, 'ES-09');
const enEs09 = extractFrame(enMain, 'ES-09');

const tests: Array<[string, () => void]> = [
  ['01. ES-08 mobile readability CSS fix uses fluid minmax grid and overflow-wrap', () => {
    assert.ok(samplesCss.includes('.hl-dr-example-box .hl-dr-example-grid'));
    assert.ok(samplesCss.includes('minmax(min(100%, 96px), 1fr)'));
    assert.ok(samplesCss.includes('overflow-wrap: anywhere;'));
    assert.ok(samplesCss.includes('box-sizing: border-box;'));
    assert.ok(!/overflow-x\s*:\s*hidden/i.test(samplesCss));
    assert.ok(!/overflow-x\s*:\s*clip/i.test(samplesCss));
  }],

  ['02. ES-08 DR-002 note copy updated to clarify configuration scaling difference', () => {
    assert.ok(
      viEs08.includes(
        'Số liệu trên thể hiện chênh lệch giá trị quy đổi giữa hai cấu hình dải đo minh họa. Đây không phải sai số của thiết bị đo.'
      )
    );
    assert.ok(
      enEs08.includes(
        'The values above illustrate the difference between two scaling configurations. They do not represent instrument accuracy error.'
      )
    );
  }],

  ['03. ES-09 renders inside EngineeringDocumentFrame with HL-DEMO-WTP-001-ER-001 in VI and EN', () => {
    const es09Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-09')!;
    assert.equal(es09Doc.documentNumber, 'HL-DEMO-WTP-001-ER-001');
    assert.ok(viEs09.includes(escapeHtml(es09Doc.title.vi)));
    assert.ok(enEs09.includes(escapeHtml(es09Doc.title.en)));
    for (const frame of [viEs09, enEs09]) {
      assert.ok(frame.includes('data-document-number="HL-DEMO-WTP-001-ER-001"'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">R01</dd>'));
    }
  }],

  ['04. ES-09 contains all 8 formal report sections (01..08) in both languages', () => {
    for (const frame of [viEs09, enEs09]) {
      for (const n of ['01', '02', '03', '04', '05', '06', '07', '08']) {
        assert.ok(frame.includes(`data-er-section="${n}"`), `Missing ES-09 section ${n}`);
      }
      assert.ok(!frame.includes('<details'), 'Nested <details> prohibited inside ES-09');
    }
  }],

  ['05. Portfolio has 9/9 detailed previews and 0 summary-only entries', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
      assert.equal((main.match(/<details class="hl-samples-reg-details">/g) ?? []).length, 9);
      assert.ok(!/<details class="hl-samples-reg-details"[^>]*\bopen\b/.test(main));
      assert.equal((main.match(/<article class="hl-doc-frame"/g) ?? []).length, 9);
      assert.equal((main.match(/class="hl-samples-reg-note"/g) ?? []).length, 0);
      for (let i = 1; i <= 9; i += 1) {
        assert.ok(main.includes(`data-document-id="ES-0${i}"`), `Missing ES-0${i} preview`);
      }
    }
  }],

  ['06. ES-09 separates 7 source_input docs from 2 review_output deliverables', () => {
    for (const frame of [viEs09, enEs09]) {
      assert.equal((frame.match(/data-er-input-doc="/g) ?? []).length, 7);
      for (let i = 1; i <= 7; i += 1) {
        assert.ok(frame.includes(`data-er-input-doc="ES-0${i}"`));
      }
      assert.equal((frame.match(/data-er-output-doc="/g) ?? []).length, 2);
      assert.ok(frame.includes('data-er-output-doc="ES-08"'));
      assert.ok(frame.includes('data-er-output-doc="ES-09"'));
    }
  }],

  ['07. ES-09 executive strip shows 07 reviewed / 05 findings / 03 clarification / 02 open', () => {
    for (const frame of [viEs09, enEs09]) {
      assert.ok(frame.includes('data-er-summary="documents"><dd class="hl-doc-summary-val">07</dd>'));
      assert.ok(frame.includes('data-er-summary="findings"><dd class="hl-doc-summary-val">05</dd>'));
      assert.ok(frame.includes('data-er-summary="clarification"><dd class="hl-doc-summary-val">03</dd>'));
      assert.ok(frame.includes('data-er-summary="open"><dd class="hl-doc-summary-val">02</dd>'));
    }
  }],

  ['08. ES-09 Engineering Data Summary reflects R01 reconciled counts dynamically', () => {
    const expectedMetrics: ReadonlyArray<[string, string]> = [
      ['instruments', '04'],
      ['ai', '03'],
      ['ao', '00'],
      ['di', '02'],
      ['do', '01'],
      ['total-io', '06'],
      ['cables', '05'],
      ['jbs', '01'],
      ['jb-refs', '06'],
      ['datasheets', '01'],
    ];
    for (const frame of [viEs09, enEs09]) {
      for (const [key, val] of expectedMetrics) {
        assert.ok(
          frame.includes(`data-er-metric="${key}"><dt>`) &&
            new RegExp(`data-er-metric="${key}"[\\s\\S]*?<dd class="hl-doc-mono">${val}</dd>`).test(frame),
          `Metric ${key} mismatch (expected ${val})`
        );
      }
    }
  }],

  ['09. ES-09 reconciliation joins by findingId and reports 00 remaining detected discrepancies', () => {
    assert.equal(AS_RECEIVED_FINDINGS.length, 5);
    assert.equal(RECONCILED_FINDINGS_R01.length, 5);
    assert.equal(detectReviewFindings(RECONCILED_SAMPLE_R01, RECONCILED_SAMPLE_R01).length, 0);
    for (const frame of [viEs09, enEs09]) {
      assert.ok(
        /data-er-recon="historical">\s*<dd class="hl-doc-mono">05<\/dd>/.test(frame)
      );
      assert.ok(
        /data-er-recon="reconciled">\s*<dd class="hl-doc-mono">05<\/dd>/.test(frame)
      );
      assert.ok(
        /data-er-recon="remaining">\s*<dd class="hl-doc-mono">00<\/dd>/.test(frame)
      );
      for (const f of AS_RECEIVED_FINDINGS) {
        assert.ok(frame.includes(`data-er-recon-row="${f.findingId}"`));
        assert.ok(frame.includes(`data-er-finding-row="${f.findingId}"`));
      }
    }
  }],

  ['10. ES-09 links key findings directly to ES-08 cards with existing DOM IDs', () => {
    for (const [lang, html, frame] of [
      ['vi', viSamplesHtml, viEs09],
      ['en', enSamplesHtml, enEs09],
    ] as const) {
      const idSet = new Set(extractIds(html));
      for (const f of AS_RECEIVED_FINDINGS) {
        const anchor = `es08-${f.findingId.toLowerCase()}-${lang}`;
        assert.ok(frame.includes(`href="#${anchor}"`), `Missing ES-08 link #${anchor}`);
        assert.ok(idSet.has(anchor), `Broken ES-08 target #${anchor}`);
      }
    }
  }],

  ['11. ES-09 contains zero fabricated approvals, zero severity labels, and zero internal IDs', () => {
    const forbiddenClaims = /\b(Approved|Certified|Client sign-off|Signed off|Issued for Construction|Critical|Major|Minor|Severity|Priority|Risk\s*score|100%\s*accuracy)\b/i;
    const internalTokens = [
      'AS_RECEIVED_SAMPLE',
      'AS_RECEIVED_FINDINGS',
      'RECONCILED_SAMPLE_R01',
      'RECONCILED_FINDINGS_R01',
      'source_input',
      'review_output',
      'findingId',
    ];
    for (const frame of [viEs09, enEs09]) {
      const text = stripTags(frame);
      assert.ok(!forbiddenClaims.test(text), 'Forbidden approval/severity claim inside ES-09');
      for (const token of internalTokens) {
        assert.ok(!text.includes(token), `Internal token ${token} leaked in ES-09 visible text`);
      }
    }
  }],

  ['12. Exactly 18 document RFQ links (ES-01..ES-08 quote + ES-09 consultation) resolve validly', () => {
    const serviceByDoc: Readonly<Record<string, string>> = {
      'ES-01': 'engineering-outsourcing',
      'ES-02': 'engineering-outsourcing',
      'ES-03': 'engineering-outsourcing',
      'ES-04': 'instrumentation-control',
      'ES-05': 'instrumentation-control',
      'ES-06': 'engineering-outsourcing',
      'ES-07': 'engineering-outsourcing',
      'ES-08': 'engineering-outsourcing',
      'ES-09': 'engineering-outsourcing',
    };
    let count = 0;
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      for (const [docId, expectedService] of Object.entries(serviceByDoc)) {
        const frame = extractFrame(main, docId);
        const matches = [...frame.matchAll(/href="([^"]+)" class="hl-doc-cta"/g)];
        assert.equal(matches.length, 1, `Expected 1 CTA inside ${lang} ${docId}`);
        const href = matches[0][1].replace(/&amp;/g, '&');
        const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
        assert.ok(prefill);
        assert.equal(prefill.serviceKey, expectedService);
        assert.equal(prefill.intent, docId === 'ES-09' ? 'consultation' : 'quote');
        count += 1;
      }
    }
    assert.equal(count, 18);
  }],

  ['13. Homepage #engineering-samples-portfolio showcase renders inside #projects with VI/EN parity', () => {
    assert.equal(rootIndexHtml, viHomeHtml, 'index.html and vi/index.html must remain byte-identical');
    assert.ok(globalCss.includes('.hl-hp-portfolio'));
    for (const [lang, html] of [
      ['vi', viHomeHtml],
      ['en', enHomeHtml],
    ] as const) {
      const projectsSection = html.match(/<section[^>]*id="projects"[\s\S]*?<\/section>/i)?.[0] ?? '';
      assert.ok(projectsSection, `Missing #projects section on ${lang} home`);
      assert.ok(projectsSection.includes('id="react-projects-root"'), `Missing #react-projects-root on ${lang}`);
      assert.ok(
        projectsSection.includes(`id="engineering-samples-portfolio"`) &&
          projectsSection.includes(`data-portfolio-showcase="${lang}"`),
        `Missing portfolio showcase on ${lang} home`
      );
      assert.equal(
        (projectsSection.match(/class="hl-hp-portfolio-card"/g) ?? []).length,
        3,
        `Expected 3 portfolio cards on ${lang} home`
      );
      assert.ok(projectsSection.includes(`href="/${lang}/engineering-samples/"`));
      assert.ok(
        projectsSection.includes(
          `href="/${lang}/?service=engineering-outsourcing&amp;intent=quote#contact"`
        )
      );
      assert.ok(!/HL-PRJ-|production project/i.test(projectsSection));
    }
  }],

  ['14. P0 service pages include Portfolio CTA inside #sample-document (4 total, 0 on others)', () => {
    let totalCtas = 0;
    for (const lang of ['vi', 'en'] as const) {
      for (const slug of ALL_SERVICE_SLUGS) {
        const html = fs.readFileSync(path.join(ROOT, `${lang}/services/${slug}/index.html`), 'utf-8');
        const sampleSection = html.match(/<section[^>]*id="sample-document"[\s\S]*?<\/section>/i)?.[0] ?? '';
        const hasCta = sampleSection.includes(`data-service-portfolio-cta="${slug}"`);
        if (P0_SERVICE_SLUGS.has(slug)) {
          assert.ok(hasCta, `Missing Portfolio CTA on ${lang}/services/${slug}`);
          assert.ok(
            sampleSection.includes(`href="/${lang}/engineering-samples/#sample-documents"`),
            `Wrong Portfolio CTA href on ${lang}/services/${slug}`
          );
          assert.ok(
            sampleSection.includes(
              lang === 'vi'
                ? 'Xem bộ hồ sơ kỹ thuật mẫu →'
                : 'Explore Engineering Document Samples →'
            )
          );
          const ctaBlock =
            sampleSection.match(
              new RegExp(`<div[^>]*data-service-portfolio-cta="${slug}"[\\s\\S]*?<\\/div>`)
            )?.[0] ?? '';
          const anchorMatch = ctaBlock.match(
            new RegExp(`<a\\b([^>]*href="/${lang}/engineering-samples/#sample-documents"[^>]*)>([\\s\\S]*?)<\\/a>`)
          );
          assert.ok(anchorMatch, `Missing Portfolio CTA anchor on ${lang}/services/${slug}`);
          const classMatch = anchorMatch[1].match(/\bclass="([^"]*)"/);
          assert.ok(classMatch, `Missing class attribute on Portfolio CTA anchor on ${lang}/services/${slug}`);
          const tokens = new Set(classMatch[1].split(/\s+/).filter(Boolean));
          assert.ok(tokens.has('max-w-full'), `Missing max-w-full on ${lang}/services/${slug}`);
          assert.ok(tokens.has('whitespace-normal'), `Missing whitespace-normal on ${lang}/services/${slug}`);
          assert.ok(tokens.has('text-center'), `Missing text-center on ${lang}/services/${slug}`);
          assert.ok(!tokens.has('whitespace-nowrap'), `Unexpected whitespace-nowrap on ${lang}/services/${slug}`);
          assert.equal(
            anchorMatch[2].trim(),
            lang === 'vi'
              ? 'Xem bộ hồ sơ kỹ thuật mẫu →'
              : 'Explore Engineering Document Samples →'
          );
          totalCtas += 1;
        } else {
          assert.ok(!hasCta, `Unexpected Portfolio CTA on non-P0 service ${lang}/services/${slug}`);
        }
      }
    }
    assert.equal(totalCtas, 4);
  }],

  ['15. Zero duplicate IDs and zero broken #fragment links across VI/EN engineering-samples & home', () => {
    for (const [label, html] of [
      ['vi-home', viHomeHtml],
      ['en-home', enHomeHtml],
      ['vi-samples', viSamplesHtml],
      ['en-samples', enSamplesHtml],
    ] as const) {
      const ids = extractIds(html);
      const seen = new Set<string>();
      const dupes: string[] = [];
      for (const id of ids) {
        if (seen.has(id)) dupes.push(id);
        seen.add(id);
      }
      assert.deepEqual(dupes, [], `Duplicate IDs in ${label}: ${dupes.join(', ')}`);
      const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
      for (const target of hrefs) {
        assert.ok(seen.has(target), `Broken hash link #${target} in ${label}`);
      }
    }
  }],

  ['16. SEO boundaries, zero GA4, anchor preservation, and zero new client JS bundle size', () => {
    assert.ok(!sitemapXml.includes('engineering-samples'));
    for (const html of [viSamplesHtml, enSamplesHtml]) {
      assert.ok(html.includes('<meta name="robots" content="noindex,follow"'));
      assert.ok(!/googletagmanager\.com|gtag\(/i.test(html));
    }
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/engineering-samples/',
        hash: '#sample-documents',
      }),
      '/en/engineering-samples/#sample-documents'
    );
    const distAssets = fs.readdirSync(path.join(ROOT, 'dist/assets'));
    const esJs = distAssets.find((f) => /^engineering-samples-entry-.*\.js$/.test(f));
    assert.ok(esJs, 'Missing engineering-samples-entry JS chunk');
    assert.equal(fs.statSync(path.join(ROOT, 'dist/assets', esJs)).size, 1482);
  }],

  ['17. ES-05 Loop Diagram readability and Phase 12L.1 dataset invariants remain intact', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('viewBox="0 0 1000 326"'));
      assert.ok(main.includes('viewBox="0 0 360 720"'));
    }
    assert.equal(SAMPLE_DOCUMENTS.length, 9);
    assert.equal(INSTRUMENT_RECORDS.length, 4);
    assert.equal(IO_SIGNAL_RECORDS.length, 6);
    assert.equal(INSTRUMENT_DATASHEETS.length, 1);
    assert.equal(CABLE_RECORDS.length, 5);
    assert.equal(JUNCTION_BOX_RECORDS.length, 6);
    assert.equal(AS_RECEIVED_SAMPLE.instruments.length, 3);
    assert.equal(AS_RECEIVED_SAMPLE.signals.length, 5);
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

console.log(`\nEngineering samples Phase 12L commercial completion checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
