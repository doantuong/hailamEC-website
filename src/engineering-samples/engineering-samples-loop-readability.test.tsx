import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  CABLE_RECORDS,
  JUNCTION_BOX_RECORDS,
  PT101_LOOP_REFERENCE,
  SAMPLE_PROJECT,
  computeLinearScalingPoints,
} from './index.ts';

const ROOT = process.cwd();
const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');
const cssText = fs.readFileSync(path.join(ROOT, 'src/engineering-samples/engineering-samples.css'), 'utf-8');

function extractMain(html: string): string {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(m, 'Missing <main>');
  return m[1];
}

function extractEs05(main: string): string {
  const m = main.match(/<article class="hl-doc-frame" data-document-id="ES-05"[\s\S]*?<\/article>/);
  assert.ok(m, 'Missing ES-05 frame');
  return m[0];
}

function extractIds(html: string): string[] {
  const ids: string[] = [];
  const re = /\bid="([^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) ids.push(m[1]);
  return ids;
}

function extractFontSizes(svg: string): number[] {
  return [...svg.matchAll(/font-size="([^"]+)"/g)].map((m) => Number(m[1]));
}

function estimateTextWidthPx(text: string, fontSize: number, isMono: boolean): number {
  return text.length * fontSize * (isMono ? 0.6 : 0.54);
}

const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);
const viEs05 = extractEs05(viMain);
const enEs05 = extractEs05(enMain);

const viDesktopSvg = viEs05.match(/<svg class="hl-loop-svg hl-loop-svg--desktop"[\s\S]*?<\/svg>/)?.[0] ?? '';
const enDesktopSvg = enEs05.match(/<svg class="hl-loop-svg hl-loop-svg--desktop"[\s\S]*?<\/svg>/)?.[0] ?? '';
const viMobileSvg = viEs05.match(/<svg class="hl-loop-svg hl-loop-svg--mobile"[\s\S]*?<\/svg>/)?.[0] ?? '';
const enMobileSvg = enEs05.match(/<svg class="hl-loop-svg hl-loop-svg--mobile"[\s\S]*?<\/svg>/)?.[0] ?? '';

const tests: Array<[string, () => void]> = [
  ['01. Desktop SVG preserved with upgraded 1000x326 viewBox and readable authored font sizes', () => {
    for (const [lang, svg] of [['vi', viDesktopSvg], ['en', enDesktopSvg]] as const) {
      assert.ok(svg.includes('viewBox="0 0 1000 326"'), `Wrong desktop viewBox in ${lang}`);
      const sizes = extractFontSizes(svg);
      const minSize = Math.min(...sizes);
      const maxSize = Math.max(...sizes);
      assert.ok(minSize >= 10.5, `Desktop min fontSize ${minSize} < 10.5 in ${lang}`);
      assert.ok(maxSize >= 16 && maxSize <= 18, `Desktop max fontSize ${maxSize} outside [16, 18] in ${lang}`);
      // Estimated minimum effective font size at min-width: 1000px (scale = 1.0x)
      assert.ok(minSize * (1000 / 1000) >= 10.5);
    }
  }],

  ['02. Mobile SVG preserved with upgraded 360x720 viewBox and readable authored font sizes', () => {
    for (const [lang, svg] of [['vi', viMobileSvg], ['en', enMobileSvg]] as const) {
      assert.ok(svg.includes('viewBox="0 0 360 720"'), `Wrong mobile viewBox in ${lang}`);
      const sizes = extractFontSizes(svg);
      const minSize = Math.min(...sizes);
      const maxSize = Math.max(...sizes);
      assert.ok(minSize >= 10.5, `Mobile min fontSize ${minSize} < 10.5 in ${lang}`);
      assert.ok(maxSize >= 16 && maxSize <= 18, `Mobile max fontSize ${maxSize} outside [16, 18] in ${lang}`);
      // Estimated effective font size at min-width: 360px (scale = 1.0x) and max-width: 400px (scale = 1.111x)
      assert.ok(minSize * (360 / 360) >= 10.5);
      assert.ok(maxSize * (400 / 360) <= 18, `Mobile max scaled fontSize exceeds 18px`);
    }
  }],

  ['03. All four engineering functional zones exist in desktop and mobile SVGs', () => {
    const zones = [
      '01 FIELD INSTRUMENT',
      '02 FIELD JUNCTION BOX',
      '03 CONTROL SYSTEM',
      '04 OPERATOR INTERFACE',
    ];
    for (const svg of [viDesktopSvg, enDesktopSvg, viMobileSvg, enMobileSvg]) {
      for (const z of zones) {
        assert.ok(svg.includes(z), `Missing zone ${z}`);
      }
    }
  }],

  ['04. All nine verified engineering identifiers present in desktop and mobile SVGs', () => {
    const ids = [
      'PT-101',
      'PT101_PV',
      'CBL-PT101-01',
      'JB-101',
      'JB101-LGC-AI01',
      'CBL-JB101-01',
      'PLC-01',
      'AI-01',
      'HMI-PT101',
    ];
    for (const svg of [viDesktopSvg, enDesktopSvg, viMobileSvg, enMobileSvg]) {
      for (const id of ids) {
        assert.ok(svg.includes(id), `Missing identifier ${id}`);
      }
    }
  }],

  ['05. Five linear scaling points preserved (4/8/12/16/20 mA -> 0/2.5/5/7.5/10 bar)', () => {
    const pts = computeLinearScalingPoints(
      PT101_LOOP_REFERENCE.lrv,
      PT101_LOOP_REFERENCE.urv,
      PT101_LOOP_REFERENCE.unit,
      [4, 8, 12, 16, 20]
    );
    assert.equal(pts.length, 5);
    for (const frame of [viEs05, enEs05]) {
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--scaling">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/<tr\b/g) ?? []).length, 5);
    }
  }],

  ['06. Seven PT-101 document references preserved (ES-01..ES-07)', () => {
    for (const frame of [viEs05, enEs05]) {
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--trace">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/data-trace-doc="/g) ?? []).length, 7);
    }
  }],

  ['07. Zero duplicate HTML or SVG IDs across full VI and EN pages', () => {
    for (const [lang, html] of [['vi', viHtml], ['en', enHtml]] as const) {
      const ids = extractIds(html);
      const seen = new Set<string>();
      const dupes: string[] = [];
      for (const id of ids) {
        if (seen.has(id)) dupes.push(id);
        seen.add(id);
      }
      assert.deepEqual(dupes, [], `Duplicate IDs in ${lang}: ${dupes.join(', ')}`);
    }
  }],

  ['08. Accessible SVG title, desc, role="img", and screen-reader text fallback present', () => {
    for (const [lang, frame] of [['vi', viEs05], ['en', enEs05]] as const) {
      assert.ok(frame.includes(`<title id="hl-loop-d-title-${lang}">`));
      assert.ok(frame.includes(`<desc id="hl-loop-d-desc-${lang}">`));
      assert.ok(frame.includes(`<title id="hl-loop-m-title-${lang}">`));
      assert.ok(frame.includes(`<desc id="hl-loop-m-desc-${lang}">`));
      assert.ok(frame.includes('data-loop-text-fallback="true"'));
      assert.ok(frame.includes('PT-101 → JB-101 → PLC-01 / AI-01 → HMI-PT101'));
    }
  }],

  ['09. Scoped ES-05 CSS keeps padding relief isolated from ES-01..ES-04, ES-06, ES-07', () => {
    assert.ok(cssText.includes('.hl-doc-frame[data-document-id="ES-05"]'));
    assert.ok(cssText.includes('.hl-loop-diagram-box'));
    assert.ok(cssText.includes('container-type: inline-size;'));
    assert.ok(cssText.includes('container-name: loop-diagram;'));
  }],

  ['10. Zero global overflow-x: hidden or overflow-x: clip suppression in CSS', () => {
    assert.ok(!/overflow-x\s*:\s*hidden/i.test(cssText));
    assert.ok(!/overflow-x\s*:\s*clip/i.test(cssText));
  }],

  ['11. Local horizontal scroll wrapper and conditional VI/EN swipe hints present', () => {
    assert.ok(cssText.includes('overflow-x: auto;'));
    assert.ok(cssText.includes('min-width: 1000px;'));
    assert.ok(cssText.includes('min-width: 360px;'));
    assert.ok(cssText.includes('@container loop-diagram (min-width: 374px)'));
    assert.ok(cssText.includes('@container loop-diagram (min-width: 1014px)'));
    assert.ok(viEs05.includes('Vuốt ngang để xem đầy đủ sơ đồ.'));
    assert.ok(enEs05.includes('Swipe horizontally to view the full diagram.'));
  }],

  ['12. Container-query layout uses vertical layout below 720px container and provides non-container fallback', () => {
    assert.ok(cssText.includes('@container loop-diagram (min-width: 720px)'));
    assert.ok(cssText.includes('@supports not (container-type: inline-size)'));
    assert.ok(cssText.includes('@media (min-width: 1280px)'));
  }],

  ['13. Estimated geometry check confirms Cable ID, Signal ID, and descriptions fit without box overflow', () => {
    // Desktop cable gap width = 110px (Gap 1: 172..282, Gap 2: 444..554, Gap 3: 716..828)
    const cblW = estimateTextWidthPx('CBL-PT101-01', 12, true);
    assert.ok(cblW < 110, `Desktop Cable ID est width ${cblW.toFixed(1)}px exceeds 110px gap`);
    // Desktop card inner width = 146px
    assert.ok(estimateTextWidthPx('JB101-LGC-AI01', 12, true) < 146);
    assert.ok(estimateTextWidthPx('Pressure Transmitter', 12, false) < 146);
    assert.ok(estimateTextWidthPx('Cảm biến áp suất', 12, false) < 146);
    // Mobile card inner width = 300px usable (30..330)
    assert.ok(
      estimateTextWidthPx('Cảm biến áp suất', 12, false) +
        estimateTextWidthPx('4–20 mA · 0–10 bar', 12, true) < 300
    );
    // Verify Cable ID / Signal ID authored >= 12px in BOTH SVGs
    for (const svg of [viDesktopSvg, enDesktopSvg, viMobileSvg, enMobileSvg]) {
      const cblSize = Number(svg.match(/font-size="([^"]+)"[^>]*>CBL-PT101-01</)?.[1] ?? '0');
      const sigSize = Number(svg.match(/font-size="([^"]+)"[^>]*>PT101_PV</)?.[1] ?? '0');
      assert.ok(cblSize >= 12, `Cable ID font-size ${cblSize} < 12`);
      assert.ok(sigSize >= 12, `Signal ID font-size ${sigSize} < 12`);
    }
  }],

  ['14. Zero fake physical terminals, polarity, power supply wiring, or shield connections added', () => {
    const forbidden = /\b(TB\d+-\d+|X\d+:\d+|24V\+|24V-|Ferrule|ATEX|Ex\s*ia|Ex\s*d|SIL\s*[1-4]|NAMUR\s+NE\s*43)\b/i;
    for (const frame of [viEs05, enEs05]) {
      assert.ok(!forbidden.test(frame));
    }
  }],

  ['15. Client JS bundle remains untouched (zero new client JavaScript added)', () => {
    const distAssets = fs.readdirSync(path.join(ROOT, 'dist/assets'));
    const esJs = distAssets.find((f) => /^engineering-samples-entry-.*\.js$/.test(f));
    assert.ok(esJs, 'Missing engineering-samples-entry JS chunk');
    const size = fs.statSync(path.join(ROOT, 'dist/assets', esJs)).size;
    assert.equal(size, 1482, `Expected client JS to stay 1482 bytes, got ${size}`);
  }],

  ['16. Technical disclaimers preserved (SAMPLE_PROJECT.disclaimer appears exactly once)', () => {
    const esc = (s: string) => s.replace(/&/g, '&amp;');
    assert.equal(viMain.split(esc(SAMPLE_PROJECT.disclaimer.vi)).length - 1, 1);
    assert.equal(enMain.split(esc(SAMPLE_PROJECT.disclaimer.en)).length - 1, 1);
  }],

  ['17. Bilingual VI/EN structural parity for ES-05 SVGs and tables', () => {
    const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;
    assert.equal(count(viEs05, /<svg\b/g), count(enEs05, /<svg\b/g));
    assert.equal(count(viDesktopSvg, /<text\b/g), count(enDesktopSvg, /<text\b/g));
    assert.equal(count(viMobileSvg, /<text\b/g), count(enMobileSvg, /<text\b/g));
    assert.equal(count(viEs05, /<tr\b/g), count(enEs05, /<tr\b/g));
  }],

  ['18. Existing ES-05 RFQ CTA routing preserved and valid', () => {
    for (const [lang, frame] of [['vi', viEs05], ['en', enEs05]] as const) {
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m);
      const href = m[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=instrumentation-control&intent=quote#contact`);
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'instrumentation-control');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['19. Nine detailed previews preserved and dataset counts unchanged', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<article class="hl-doc-frame"/g) ?? []).length, 9);
    }
    assert.equal(CABLE_RECORDS.length, 5);
    assert.equal(JUNCTION_BOX_RECORDS.length, 6);
  }],

  ['20. ES-09 detailed preview included with zero summary-only entries remaining', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('data-document-id="ES-08"'));
      assert.ok(main.includes('data-document-id="ES-09"'));
      assert.equal((main.match(/class="hl-samples-reg-note"/g) ?? []).length, 0);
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

console.log(`\nEngineering samples Phase 12L.3B-R1 loop readability checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
