import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EngineeringDocumentFrame } from '../components/engineering-samples/EngineeringDocumentFrame.tsx';
import { SampleInstrumentIndex, computeInstrumentIndexSummary } from '../components/engineering-samples/SampleInstrumentIndex.tsx';
import { SamplePidExtract } from '../components/engineering-samples/SamplePidExtract.tsx';
import { resolveLanguageSwitchHref } from '../navigation/navigation-links.ts';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  EQUIPMENT_RECORDS,
  INSTRUMENT_DATASHEETS,
  INSTRUMENT_RECORDS,
  IO_SIGNAL_RECORDS,
  SAMPLE_DOCUMENTS,
  SAMPLE_PROJECT,
} from './index.ts';
import type { InstrumentRecord } from './types.ts';

const ROOT = process.cwd();
const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');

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
  const regex = /(?<![-\w])id="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

function extractDocumentFrame(main: string, docId: string): string {
  const re = new RegExp(`<article class="hl-doc-frame" data-document-id="${docId}"[\\s\\S]*?</article>`);
  const match = main.match(re);
  assert.ok(match, `Missing rendered EngineeringDocumentFrame for ${docId}`);
  return match[0];
}

const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);
const es01Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-01');
const es02Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-02');
assert.ok(es01Doc && es02Doc, 'Missing ES-01 or ES-02 source records');

const viEs01 = extractDocumentFrame(viMain, 'ES-01');
const enEs01 = extractDocumentFrame(enMain, 'ES-01');
const viEs02 = extractDocumentFrame(viMain, 'ES-02');
const enEs02 = extractDocumentFrame(enMain, 'ES-02');

const tests: Array<[string, () => void]> = [
  ['01. EngineeringDocumentFrame renders cleanly in VI and EN', () => {
    const viFrame = renderToStaticMarkup(
      React.createElement(EngineeringDocumentFrame, {
        lang: 'vi',
        document: es01Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        notes: ['Ghi chú kiểm thử'],
        children: React.createElement('p', null, 'Nội dung thử nghiệm'),
      })
    );
    const enFrame = renderToStaticMarkup(
      React.createElement(EngineeringDocumentFrame, {
        lang: 'en',
        document: es01Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        notes: ['Test note'],
        children: React.createElement('p', null, 'Sample body'),
      })
    );
    assert.ok(viFrame.includes('HẢI LAM E&amp;C'));
    assert.ok(viFrame.includes('ENGINEERING DOCUMENT SAMPLE'));
    assert.ok(viFrame.includes('Nội dung thử nghiệm'));
    assert.ok(enFrame.includes('HẢI LAM E&amp;C'));
    assert.ok(enFrame.includes('Sample body'));
  }],

  ['02. Rendered frames display exact document titles from SAMPLE_DOCUMENTS', () => {
    assert.ok(viEs01.includes(escapeHtml(es01Doc.title.vi)));
    assert.ok(enEs01.includes(escapeHtml(es01Doc.title.en)));
    assert.ok(viEs02.includes(escapeHtml(es02Doc.title.vi)));
    assert.ok(enEs02.includes(escapeHtml(es02Doc.title.en)));
  }],

  ['03. Rendered frames display exact document numbers', () => {
    assert.ok(viEs01.includes(es01Doc.documentNumber));
    assert.ok(enEs01.includes(es01Doc.documentNumber));
    assert.ok(viEs02.includes(es02Doc.documentNumber));
    assert.ok(enEs02.includes(es02Doc.documentNumber));
  }],

  ['04. Rendered frames display exact revisions (R01)', () => {
    for (const frame of [viEs01, enEs01, viEs02, enEs02]) {
      assert.ok(frame.includes('<dd class="hl-doc-mono">R01</dd>'));
    }
  }],

  ['05. Rendered frames display project reference HL-DEMO-WTP-001', () => {
    for (const frame of [viEs01, enEs01, viEs02, enEs02]) {
      assert.ok(frame.includes(`<dd class="hl-doc-mono">${SAMPLE_PROJECT.projectCode}</dd>`));
    }
  }],

  ['06. Rendered frames display VI/EN illustrative NOT FOR CONSTRUCTION disclaimer', () => {
    for (const frame of [viEs01, viEs02]) {
      assert.ok(frame.includes('HỒ SƠ MINH HỌA'));
      assert.ok(frame.includes('KHÔNG SỬ DỤNG ĐỂ THI CÔNG'));
    }
    for (const frame of [enEs01, enEs02]) {
      assert.ok(frame.includes('ILLUSTRATIVE SAMPLE'));
      assert.ok(frame.includes('NOT FOR CONSTRUCTION'));
    }
  }],

  ['07. ES-01 renders accessible inline SVG with viewBox, title, desc, and legend', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svgMatch = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/);
      assert.ok(svgMatch, `Missing ES-01 SVG in ${lang}`);
      const svg = svgMatch[0];
      assert.ok(svg.includes('viewBox="0 0 840 342"'));
      assert.ok(svg.includes('role="img"'));
      assert.ok(svg.includes(`<title id="hl-pid-svg-title-es-01-${lang}">`));
      assert.ok(svg.includes(`<desc id="hl-pid-svg-desc-es-01-${lang}">`));
      assert.ok(svg.includes(`aria-labelledby="hl-pid-svg-title-es-01-${lang} hl-pid-svg-desc-es-01-${lang}"`));
      assert.ok(!/data:image\//i.test(svg));
    }
  }],

  ['08. ES-01 SVG includes all verified dataset tags and equipment references', () => {
    for (const frame of [viEs01, enEs01]) {
      const svgMatch = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/);
      assert.ok(svgMatch);
      const svg = svgMatch[0];
      for (const inst of INSTRUMENT_RECORDS) {
        assert.ok(svg.includes(`>${inst.tag}<`), `Missing tag ${inst.tag} in ES-01 SVG`);
      }
      assert.ok(svg.includes('>TK-101<'));
      assert.ok(svg.includes('>P-101<'));
    }
  }],

  ['09. ES-01 tag extraction table lists all 4 tags with type, service, and document ref', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      assert.ok(frame.includes('<table class="hl-doc-table hl-doc-table--pid">'));
      const tbody = frame.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      const rowCount = (tbody.match(/<tr\b/g) ?? []).length;
      assert.equal(rowCount, INSTRUMENT_RECORDS.length);
      for (const inst of INSTRUMENT_RECORDS) {
        assert.ok(tbody.includes(inst.tag));
        assert.ok(tbody.includes(escapeHtml(inst.instrumentType[lang])));
        assert.ok(tbody.includes(escapeHtml(inst.service[lang])));
        assert.ok(tbody.includes(es01Doc.documentNumber));
      }
    }
  }],

  ['10. ES-02 renders Instrument Index with dynamic summary strip and table', () => {
    for (const [lang, frame] of [['vi', viEs02], ['en', enEs02]] as const) {
      assert.ok(frame.includes('<dl class="hl-doc-summary-strip"'));
      assert.ok(frame.includes('<table class="hl-doc-table hl-doc-table--index">'));
      assert.ok(frame.includes(lang === 'vi' ? 'Tổng số thiết bị' : 'Total Instruments'));
      assert.ok(frame.includes(lang === 'vi' ? 'Thiết bị có tham chiếu I/O' : 'Instruments with I/O References'));
      assert.ok(frame.includes(lang === 'vi' ? 'Phiếu thông số hiện có' : 'Available Datasheets'));
    }
  }],

  ['11. Instrument Index row count equals unique ES-02 instrument records (4)', () => {
    for (const frame of [viEs02, enEs02]) {
      const tbody = frame.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/<tr\b/g) ?? []).length, 4);
      assert.ok(frame.includes('<dd class="hl-doc-summary-val">04</dd>'));
    }
  }],

  ['12. Unique instrument tag calculation does not double-count XV-104 (3 signals)', () => {
    const summary = computeInstrumentIndexSummary(
      INSTRUMENT_RECORDS,
      IO_SIGNAL_RECORDS,
      INSTRUMENT_DATASHEETS
    );
    assert.deepEqual(summary, {
      totalInstruments: 4,
      instrumentsWithIo: 4,
      availableDatasheets: 1,
    });
    const dupInput = [...INSTRUMENT_RECORDS, INSTRUMENT_RECORDS[3]];
    const dupSummary = computeInstrumentIndexSummary(
      dupInput,
      IO_SIGNAL_RECORDS,
      INSTRUMENT_DATASHEETS
    );
    assert.equal(dupSummary.totalInstruments, 4);
  }],

  ['13. XV-104 row displays all 3 discrete signals without fake 4–20 mA or measuring range', () => {
    for (const frame of [viEs02, enEs02]) {
      const tbody = frame.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      const rows = tbody.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/g) ?? [];
      const row = rows.find((r) => r.includes('>XV-104<'));
      assert.ok(row, 'Missing XV-104 row in ES-02');
      assert.ok(row.includes('XV104_OPEN_CMD'));
      assert.ok(row.includes('XV104_OPEN_FB'));
      assert.ok(row.includes('XV104_CLOSED_FB'));
      assert.ok(row.includes('24 VDC DI/DO'));
      assert.ok(!row.includes('4–20 mA'));
      assert.ok(row.includes('>N/A<'));
    }
  }],

  ['14. Datasheet reference appears only for PT-101 (ES-04 / HL-DEMO-WTP-001-DS-001)', () => {
    for (const frame of [viEs02, enEs02]) {
      const dsMatches = frame.match(/HL-DEMO-WTP-001-DS-001/g) ?? [];
      assert.equal(dsMatches.length, 1);
      assert.ok(frame.includes('href="#register-es-04"'));
      assert.ok(frame.includes('<dd class="hl-doc-summary-val">01</dd>'));
    }
  }],

  ['15. Missing data handling omits completely empty columns dynamically', () => {
    const minimalInst: InstrumentRecord = {
      tag: 'TE-999',
      instrumentType: { vi: 'Cảm biến nhiệt độ', en: 'Temperature Element' },
      service: { vi: 'Minh họa', en: 'Sample' },
      signalStandard: '',
      systemId: 'PLC-01',
      ioTypes: [],
      range: null,
      rangeKind: 'not_applicable',
      associatedEquipmentIds: [],
      documentReferences: ['ES-02'],
      notes: { vi: '', en: '' },
    };
    const html = renderToStaticMarkup(
      React.createElement(SampleInstrumentIndex, {
        lang: 'en',
        document: es02Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        instruments: [minimalInst],
        signals: [],
        datasheets: [],
      })
    );
    assert.ok(html.includes('TE-999'));
    assert.ok(!html.includes('>Measuring Range<'));
    assert.ok(!html.includes('>Engineering Unit<'));
    assert.ok(!html.includes('>Equipment Reference<'));
    assert.ok(!html.includes('>Signal Type<'));
    assert.ok(!html.includes('>I/O Reference<'));
    assert.ok(!html.includes('>Datasheet Reference<'));
    assert.ok(!html.includes('>Remarks<'));
  }],

  ['16. Zero fabricated engineering data (line sizes, fail position, SIL, manufacturers, models)', () => {
    const forbidden = /\b(DN50|DN80|DN100|PN16|PN40|Fail-Close|Fail-Open|SIL\s*[1-4]|Endress\+Hauser|Emerson|Rosemount|Yokogawa|Siemens\s+S7|ATEX\s+Zone)\b/i;
    for (const frame of [viEs01, enEs01, viEs02, enEs02]) {
      assert.ok(!forbidden.test(frame), `Unexpected fabricated spec found in frame`);
    }
  }],

  ['17. Zero fabricated approvals, signatures, stamps, or fake client claims', () => {
    const forbidden = /\b(Approved By|Checked By|Issued for Construction|Client Approved|Certified by|Signed off|Awarded Contract|ISA-5\.1 Compliant)\b/i;
    for (const frame of [viEs01, enEs01, viEs02, enEs02]) {
      assert.ok(!forbidden.test(frame), `Unexpected approval claim found in frame`);
    }
  }],

  ['18. Register preserves all 9 native <details>/<summary> blocks and none open by default', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<details class="hl-samples-reg-details">/g) ?? []).length, 9);
      assert.ok(!/<details class="hl-samples-reg-details"[^>]*\bopen\b/.test(main));
    }
  }],

  ['19. Document count remains exactly 9 (ES-01..ES-09)', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
    }
  }],

  ['20. Detailed EngineeringDocumentFrame preview count is exactly 9 (ES-01..ES-09)', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<article class="hl-doc-frame"/g) ?? []).length, 9);
    }
  }],

  ['21. Zero duplicate HTML or SVG IDs across full VI and EN pages', () => {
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

  ['22. Semantic tables use caption, thead, tbody, and th scope="col"', () => {
    for (const frame of [viEs01, enEs01, viEs02, enEs02]) {
      assert.ok(frame.includes('<caption class="hl-doc-sr-only">'));
      assert.ok(frame.includes('<thead>'));
      assert.ok(frame.includes('<tbody>'));
      assert.ok(frame.includes('<th scope="col"'));
      assert.ok(!/<th\b(?![^>]*scope=)/i.test(frame));
    }
  }],

  ['23. Tables are wrapped inside local scrollable containers with mobile swipe hint', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01], ['vi', viEs02], ['en', enEs02]] as const) {
      assert.ok(frame.includes('class="hl-doc-table-wrap"'));
      assert.ok(
        frame.includes(
          lang === 'vi'
            ? 'Vuốt ngang để xem đầy đủ bảng dữ liệu.'
            : 'Swipe horizontally to view the full table.'
        )
      );
    }
  }],

  ['24. All 4 RFQ links (ES-01/ES-02 x VI/EN) resolve validly via resolveRfqQueryPrefill', () => {
    const cases: Array<[string, 'vi' | 'en', string]> = [
      [viEs01, 'vi', 'Yêu cầu rà soát P&amp;ID'],
      [enEs01, 'en', 'Request a P&amp;ID Review'],
      [viEs02, 'vi', 'Yêu cầu báo giá Instrument Index'],
      [enEs02, 'en', 'Request an Instrument Index Quote'],
    ];
    for (const [frame, lang, expectedLabel] of cases) {
      const match = frame.match(/class="hl-doc-cta"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="hl-doc-cta"/);
      assert.ok(match, `Missing RFQ CTA link in ${lang}`);
      const href = (match[1] ?? match[2]).replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=engineering-outsourcing&intent=quote#contact`);
      assert.ok(frame.includes(expectedLabel));
      const search = href.slice(href.indexOf('?'), href.indexOf('#'));
      const prefill = resolveRfqQueryPrefill(search, lang);
      assert.ok(prefill, `Invalid RFQ prefill for ${href}`);
      assert.equal(prefill.serviceKey, 'engineering-outsourcing');
      assert.equal(prefill.intent, 'quote');
    }
  }],

  ['25. Bilingual VI/EN parity for ES-01 and ES-02 structure and counts', () => {
    const countTags = (s: string, re: RegExp) => (s.match(re) ?? []).length;
    assert.equal(countTags(viEs01, /<tr\b/g), countTags(enEs01, /<tr\b/g));
    assert.equal(countTags(viEs02, /<tr\b/g), countTags(enEs02, /<tr\b/g));
    assert.equal(countTags(viEs02, /<th scope="col"/g), countTags(enEs02, /<th scope="col"/g));
    assert.equal(countTags(viEs01, /<circle\b/g), countTags(enEs01, /<circle\b/g));
  }],

  ['26. ES-09 renders detailed preview with zero summary-only entries remaining', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('data-document-id="ES-09"'), 'Missing detail frame for ES-09');
      assert.equal((main.match(/class="hl-samples-reg-note"/g) ?? []).length, 0);
    }
  }],

  ['27. Phase 12L.2C-R1 language-switch anchor preservation remains intact', () => {
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'en',
        pathname: '/vi/engineering-samples/',
        hash: '#sample-documents',
      }),
      '/en/engineering-samples/#sample-documents'
    );
    assert.equal(
      resolveLanguageSwitchHref({
        targetLang: 'vi',
        pathname: '/en/engineering-samples/',
        hash: '#sample-documents',
      }),
      '/vi/engineering-samples/#sample-documents'
    );
  }],
];

// Also verify SamplePidExtract renders dynamically from a custom subset
const customPid = renderToStaticMarkup(
  React.createElement(SamplePidExtract, {
    lang: 'en',
    document: es01Doc,
    project: SAMPLE_PROJECT,
    allDocuments: SAMPLE_DOCUMENTS,
    equipment: EQUIPMENT_RECORDS,
    instruments: INSTRUMENT_RECORDS.slice(0, 2),
    signals: IO_SIGNAL_RECORDS,
  })
);
assert.ok(customPid.includes('PT-101') && customPid.includes('FT-102'));
assert.ok(!customPid.includes('XV-104'));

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

console.log(`\nEngineering samples Phase 12L.3A.1 checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
