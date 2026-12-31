import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SampleStatistics } from '../components/engineering-samples/SampleStatistics.tsx';
import { EngineeringSamplesPage } from '../components/engineering-samples/EngineeringSamplesPage.tsx';
import {
  PT101_LOOP_REFERENCE,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  SAMPLE_DOCUMENTS,
  SAMPLE_PROJECT,
  computeEngineeringReviewSummary,
} from './index.ts';

const ROOT = process.cwd();
const VI_HTML_PATH = path.join(ROOT, 'vi/engineering-samples/index.html');
const EN_HTML_PATH = path.join(ROOT, 'en/engineering-samples/index.html');
const CSS_PATH = path.join(ROOT, 'src/engineering-samples/engineering-samples.css');

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;');
}

function extractMain(html: string): string {
  const match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(match, 'Missing <main> element');
  return match[1];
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

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0;
  return haystack.split(needle).length - 1;
}

const viHtml = fs.readFileSync(VI_HTML_PATH, 'utf-8');
const enHtml = fs.readFileSync(EN_HTML_PATH, 'utf-8');
const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);
const css = fs.readFileSync(CSS_PATH, 'utf-8');
const summary = computeEngineeringReviewSummary(
  RECONCILED_SAMPLE_R01,
  RECONCILED_FINDINGS_R01
);
const loopDoc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-05');
assert.ok(loopDoc, 'Missing ES-05 loop document');

const tests: Array<[string, () => void]> = [
  ['01. VI/EN Hero renders exact eyebrow, H1, and intro copy', () => {
    assert.ok(viMain.includes('ĐO LƯỜNG &amp; ĐIỀU KHIỂN · KỸ THUẬT THUÊ NGOÀI'));
    assert.ok(viMain.includes('<h1 id="hl-samples-hero-title" class="hl-samples-hero-title">Hồ sơ kỹ thuật mẫu</h1>'));
    assert.ok(
      viMain.includes(
        'Khám phá cách Hải Lam E&amp;C xây dựng, quản lý và đối chiếu dữ liệu kỹ thuật từ P&amp;ID, Instrument Index đến I/O List, Loop Diagram và báo cáo rà soát hồ sơ.'
      )
    );
    assert.ok(enMain.includes('INSTRUMENTATION &amp; CONTROL · ENGINEERING OUTSOURCING'));
    assert.ok(
      enMain.includes(
        '<h1 id="hl-samples-hero-title" class="hl-samples-hero-title">Engineering Sample Portfolio</h1>'
      )
    );
    assert.ok(
      enMain.includes(
        'Explore how Hải Lam E&amp;C develops and cross-checks engineering documentation, from P&amp;IDs and instrument indexes to I/O lists, loop diagrams and engineering review reports.'
      )
    );
  }],

  ['02. Breadcrumb VI/EN renders exact labels and home links', () => {
    assert.ok(viMain.includes('href="/vi/">Trang chủ</a>'));
    assert.ok(viMain.includes('<span aria-current="page">Hồ sơ kỹ thuật mẫu</span>'));
    assert.ok(enMain.includes('href="/en/">Home</a>'));
    assert.ok(enMain.includes('<span aria-current="page">Engineering Sample Portfolio</span>'));
  }],

  ['03. Each generated page contains exactly one <h1>', () => {
    assert.equal((viHtml.match(/<h1\b/gi) ?? []).length, 1);
    assert.equal((enHtml.match(/<h1\b/gi) ?? []).length, 1);
  }],

  ['04. Primary CTA links to #sample-documents and target section exists', () => {
    assert.ok(viMain.includes('href="#sample-documents"'));
    assert.ok(viMain.includes('Xem bộ hồ sơ mẫu'));
    assert.ok(viMain.includes('id="sample-documents"'));
    assert.ok(viMain.includes('id="sample-overview"'));
    assert.ok(enMain.includes('href="#sample-documents"'));
    assert.ok(enMain.includes('Explore Sample Documents'));
    assert.ok(enMain.includes('id="sample-documents"'));
    assert.ok(enMain.includes('id="sample-overview"'));
  }],

  ['05. Secondary RFQ CTA uses exact engineering-outsourcing quote URL', () => {
    assert.ok(viMain.includes('href="/vi/?service=engineering-outsourcing&amp;intent=quote#contact"'));
    assert.ok(viMain.includes('Yêu cầu báo giá'));
    assert.ok(enMain.includes('href="/en/?service=engineering-outsourcing&amp;intent=quote#contact"'));
    assert.ok(enMain.includes('Request a Quote'));
  }],

  ['06. Inline PT-101 SVG exists with role="img", aria-labelledby, title, and desc', () => {
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      assert.ok(main.includes('<svg class="hl-samples-svg"'), `Missing diagram svg for ${lang}`);
      assert.ok(main.includes('role="img"'), `Missing role=img for ${lang}`);
      assert.ok(
        main.includes(`aria-labelledby="hl-pt101-svg-title-${lang} hl-pt101-svg-desc-${lang}"`),
        `Missing aria-labelledby for ${lang}`
      );
      assert.ok(main.includes(`<title id="hl-pt101-svg-title-${lang}">`));
      assert.ok(main.includes(`<desc id="hl-pt101-svg-desc-${lang}">`));
    }
  }],

  ['07. Zero duplicate DOM IDs across full VI and EN HTML documents', () => {
    for (const [lang, html] of [['vi', viHtml], ['en', enHtml]] as const) {
      const ids = extractIds(html);
      const seen = new Set<string>();
      const duplicates: string[] = [];
      for (const id of ids) {
        if (seen.has(id)) duplicates.push(id);
        seen.add(id);
      }
      assert.deepEqual(duplicates, [], `Duplicate IDs in ${lang}: ${duplicates.join(', ')}`);
    }
  }],

  ['08. SVG marker and accessibility IDs are language-scoped', () => {
    assert.ok(viMain.includes('id="hl-pt101-arrow-analog-vi"'));
    assert.ok(viMain.includes('id="hl-pt101-arrow-data-vi"'));
    assert.ok(enMain.includes('id="hl-pt101-arrow-analog-en"'));
    assert.ok(enMain.includes('id="hl-pt101-arrow-data-en"'));
  }],

  ['09. Diagram displays all core loop entities (PT-101, JB-101, PLC-01, AI-01, PT101_PV, HMI-PT101)', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('PT-101'));
      assert.ok(main.includes('JB-101'));
      assert.ok(main.includes('PLC-01'));
      assert.ok(main.includes('AI-01'));
      assert.ok(main.includes('PT101_PV'));
      assert.ok(main.includes('HMI-PT101'));
      assert.ok(main.includes('0–10 bar'));
      assert.ok(main.includes('5.00 bar'));
    }
  }],

  ['10. Analog 4-20 mA lines are solid while PLC->HMI data line is dashed', () => {
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      const svgMatch = main.match(/<svg class="hl-samples-svg"[\s\S]*?<\/svg>/);
      assert.ok(svgMatch, `Missing SVG block for ${lang}`);
      const svg = svgMatch[0];
      assert.ok(svg.includes('stroke="#087F65"'));
      assert.ok(svg.includes('4–20 mA'));
      assert.ok(svg.includes('stroke-dasharray="4 3"'));
      assert.ok(svg.includes(`marker-end="url(#hl-pt101-arrow-analog-${lang})"`));
      assert.ok(svg.includes(`marker-end="url(#hl-pt101-arrow-data-${lang})"`));
      assert.ok(!/stroke="#087F65"[^>]*stroke-dasharray/.test(svg));
    }
  }],

  ['11. Cable IDs in diagram match PT101_LOOP_REFERENCE', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes(PT101_LOOP_REFERENCE.fieldCableId));
      assert.ok(main.includes(PT101_LOOP_REFERENCE.trunkCableId));
    }
  }],

  ['12. Scaling summary strip shows derived midpoint (12.00 mA -> 50% -> 5.00 bar)', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('class="hl-samples-scaling"'));
      assert.ok(main.includes('12.00 mA'));
      assert.ok(main.includes('50%'));
      assert.ok(main.includes('5.00 bar'));
    }
  }],

  ['13. CAD title block displays project code, LD-001 doc number, rev, status, and NFC', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes(SAMPLE_PROJECT.projectCode));
      assert.ok(main.includes(loopDoc.documentNumber));
      assert.ok(main.includes(loopDoc.revision));
      assert.ok(main.includes('ILLUSTRATIVE SAMPLE'));
      assert.ok(main.includes('NOT FOR CONSTRUCTION'));
    }
  }],

  ['14. Mobile stacked logical flow exists with role="list" and listitem entries', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('class="hl-samples-diagram-mobile" role="list"'));
      assert.equal(countOccurrences(main, 'role="listitem"'), 4);
    }
  }],

  ['15. Drawing header references local logo with intrinsic width and height', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('src="/hailam-ec-logo.png"'));
      assert.ok(main.includes('width="924"'));
      assert.ok(main.includes('height="596"'));
    }
  }],

  ['16. Zero base64 data URIs in generated main HTML', () => {
    assert.ok(!viMain.includes('data:image/'));
    assert.ok(!enMain.includes('data:image/'));
  }],

  ['17. Zero stock/external image URLs inside main HTML', () => {
    assert.ok(!/(unsplash|pexels|shutterstock|istock|gettyimages)/i.test(viMain));
    assert.ok(!/(unsplash|pexels|shutterstock|istock|gettyimages)/i.test(enMain));
  }],

  ['18. Project Overview section renders heading, projectName, and description', () => {
    assert.ok(viMain.includes('Tổng quan hệ thống minh họa'));
    assert.ok(viMain.includes(escapeHtml(SAMPLE_PROJECT.projectName.vi)));
    assert.ok(enMain.includes('Illustrative System Overview'));
    assert.ok(enMain.includes(escapeHtml(SAMPLE_PROJECT.projectName.en)));
  }],

  ['19. Metadata panel uses semantic <dl>/<dt>/<dd> with project attributes', () => {
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      assert.ok(main.includes('<dl class="hl-samples-meta-dl">'));
      assert.ok(main.includes(SAMPLE_PROJECT.projectCode));
      assert.ok(main.includes(escapeHtml(SAMPLE_PROJECT.discipline[lang])));
      assert.ok(main.includes(SAMPLE_PROJECT.revision));
      assert.ok(main.includes('Illustrative Sample'));
    }
    assert.ok(viMain.includes('Dữ liệu giả lập'));
    assert.ok(enMain.includes('Simulated Data'));
  }],

  ['20. Statistics match Phase 12L.1 computeEngineeringReviewSummary() formatted to 2 digits', () => {
    assert.equal(summary.totalInstrumentTags, 4);
    assert.equal(summary.ioSummary.total, 6);
    assert.equal(summary.totalSampleDocuments, 9);
    assert.equal(summary.totalFindings, 5);
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('>04</dd>'));
      assert.ok(main.includes('>06</dd>'));
      assert.ok(main.includes('>09</dd>'));
      assert.ok(main.includes('>05</dd>'));
    }
  }],

  ['21. Statistics numerals have no trailing "+" suffixes', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(!/>\d{2}\+<\/dd>/.test(main));
    }
  }],

  ['22. Statistics labels match approved VI/EN copy', () => {
    assert.ok(viMain.includes('Thiết bị đo và điều khiển'));
    assert.ok(viMain.includes('Điểm tín hiệu I/O'));
    assert.ok(viMain.includes('Hồ sơ kỹ thuật mẫu'));
    assert.ok(viMain.includes('Sai lệch minh họa'));
    assert.ok(enMain.includes('Instrument Tags'));
    assert.ok(enMain.includes('I/O Points'));
    assert.ok(enMain.includes('Sample Documents'));
    assert.ok(enMain.includes('Illustrative Findings'));
  }],

  ['23. Neutral disclaimer renders project.disclaimer[lang] with inline info SVG icon', () => {
    assert.ok(viMain.includes('class="hl-samples-disclaimer"'));
    assert.ok(viMain.includes('class="hl-samples-disclaimer-icon"'));
    assert.ok(viMain.includes(escapeHtml(SAMPLE_PROJECT.disclaimer.vi)));
    assert.ok(enMain.includes('class="hl-samples-disclaimer"'));
    assert.ok(enMain.includes('class="hl-samples-disclaimer-icon"'));
    assert.ok(enMain.includes(escapeHtml(SAMPLE_PROJECT.disclaimer.en)));
  }],

  ['24. Disclaimer rule contains zero thick left accent borders (border-left:)', () => {
    const disclaimerRule = css.match(/\.hl-samples-disclaimer\s*\{[^}]*\}/);
    assert.ok(disclaimerRule, 'Missing .hl-samples-disclaimer CSS block');
    assert.ok(!/border-left\s*:/i.test(disclaimerRule[0]));
  }],

  ['25. CSS contains zero overflow-x: hidden masking', () => {
    assert.ok(!/overflow-x\s*:\s*hidden/i.test(css));
  }],

  ['26. CSS sets scroll-margin-top: 96px on overview anchor section', () => {
    assert.ok(/\.hl-samples-overview[\s\S]*scroll-margin-top:\s*96px/i.test(css));
  }],

  ['27. CSS respects prefers-reduced-motion: reduce', () => {
    assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
  }],

  ['28. CSS enforces tabular-nums for technical scaling and stats values', () => {
    assert.ok(css.includes('font-variant-numeric: tabular-nums;'));
  }],

  ['29. CSS locks drawing logo aspect ratio with height + width: auto', () => {
    assert.ok(/\.hl-samples-drawing-logo[\s\S]*height:\s*24px[\s\S]*width:\s*auto/i.test(css));
    assert.ok(/\.hl-samples-drawing-logo[\s\S]*height:\s*26px/i.test(css));
  }],

  ['30. Zero fake IFC / Approved for Construction / client award claims in main HTML', () => {
    const forbidden = /\b(issued for construction|approved for construction|approved by client|signed off by|awarded contract)\b/i;
    assert.ok(!forbidden.test(viMain));
    assert.ok(!forbidden.test(enMain));
  }],

  ['31. No downloads outside the dedicated files section', () => {
    assert.ok(!/download|export\s+csv|export\s+pdf/i.test(viMain.replace(/<section class="hl-es-files"[^>]*>[\s\S]*?<\/section>/, '')));
    assert.ok(!/download|export\s+csv|export\s+pdf/i.test(enMain.replace(/<section class="hl-es-files"[^>]*>[\s\S]*?<\/section>/, '')));
  }],

  ['32. Intro and disclaimer appear exactly once inside each <main>', () => {
    assert.equal(countOccurrences(viMain, escapeHtml(SAMPLE_PROJECT.disclaimer.vi)), 1);
    assert.equal(countOccurrences(enMain, escapeHtml(SAMPLE_PROJECT.disclaimer.en)), 1);
    assert.equal(countOccurrences(viMain, 'class="hl-samples-hero-intro"'), 1);
    assert.equal(countOccurrences(enMain, 'class="hl-samples-hero-intro"'), 1);
  }],

  ['33. Both generated pages keep noindex,follow and alternate language switcher links', () => {
    assert.ok(viHtml.includes('<meta name="robots" content="noindex,follow" />'));
    assert.ok(enHtml.includes('<meta name="robots" content="noindex,follow" />'));
    assert.ok(viHtml.includes('href="/en/engineering-samples/"'));
    assert.ok(enHtml.includes('href="/vi/engineering-samples/"'));
  }],

  ['34. public/sitemap.xml continues to exclude engineering-samples URLs', () => {
    const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');
    assert.ok(!sitemap.includes('engineering-samples'));
  }],

  ['35. SampleStatistics and EngineeringSamplesPage render dynamically via renderToStaticMarkup', () => {
    const customSummary = {
      ...summary,
      totalInstrumentTags: 12,
      ioSummary: { ...summary.ioSummary, total: 24 },
      totalSampleDocuments: 3,
      totalFindings: 8,
    };
    const statsHtml = renderToStaticMarkup(
      React.createElement(SampleStatistics, {
        lang: 'en',
        summary: customSummary,
        project: SAMPLE_PROJECT,
      })
    );
    assert.ok(statsHtml.includes('>12</dd>'));
    assert.ok(statsHtml.includes('>24</dd>'));
    assert.ok(statsHtml.includes('>03</dd>'));
    assert.ok(statsHtml.includes('>08</dd>'));

    const pageHtml = renderToStaticMarkup(
      React.createElement(EngineeringSamplesPage, {
        lang: 'vi',
        project: SAMPLE_PROJECT,
      })
    );
    assert.ok(pageHtml.includes('id="engineering-samples"'));
    assert.ok(pageHtml.includes('PT-101'));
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

console.log(`\nEngineering samples Hero & Technical SVG checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
