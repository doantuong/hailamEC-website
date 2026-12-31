import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SampleInstrumentDatasheet } from '../components/engineering-samples/SampleInstrumentDatasheet.tsx';
import { SampleIoList } from '../components/engineering-samples/SampleIoList.tsx';
import { resolveLanguageSwitchHref } from '../navigation/navigation-links.ts';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  INSTRUMENT_DATASHEETS,
  INSTRUMENT_RECORDS,
  IO_SIGNAL_RECORDS,
  LOOP_REFERENCES,
  PT101_DATASHEET,
  PT101_LOOP_REFERENCE,
  SAMPLE_DOCUMENTS,
  SAMPLE_PROJECT,
  computeIoSummary,
  computeLinearScalingPoints,
} from './index.ts';
import type { SignalRecord } from './types.ts';

const ROOT = process.cwd();
const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');
const cssText = fs.readFileSync(path.join(ROOT, 'src/engineering-samples/engineering-samples.css'), 'utf-8');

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
const es03Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-03');
const es04Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-04');
assert.ok(es01Doc && es02Doc && es03Doc && es04Doc, 'Missing ES-01..ES-04 records');

const viEs01 = extractDocumentFrame(viMain, 'ES-01');
const enEs01 = extractDocumentFrame(enMain, 'ES-01');
const viEs02 = extractDocumentFrame(viMain, 'ES-02');
const enEs02 = extractDocumentFrame(enMain, 'ES-02');
const viEs03 = extractDocumentFrame(viMain, 'ES-03');
const enEs03 = extractDocumentFrame(enMain, 'ES-03');
const viEs04 = extractDocumentFrame(viMain, 'ES-04');
const enEs04 = extractDocumentFrame(enMain, 'ES-04');

const expectedIoSummary = computeIoSummary(IO_SIGNAL_RECORDS);
const pt101ExpectedSpan =
  PT101_DATASHEET.measuringRange.upper - PT101_DATASHEET.measuringRange.lower;

const tests: Array<[string, () => void]> = [
  ['01. ES-01 refined SVG renders all 5 verified instrument-equipment links', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      assert.ok(svg, `Missing ES-01 SVG in ${lang}`);
      const linkPaths = svg.match(/<path[^>]*data-link-from="[^"]+"[^>]*>/g) ?? [];
      assert.equal(linkPaths.length, 5, `Expected 5 link paths in ${lang}`);
      const pairs = new Set(
        linkPaths.map((p) => {
          const from = p.match(/data-link-from="([^"]+)"/)?.[1];
          const to = p.match(/data-link-to="([^"]+)"/)?.[1];
          return `${from}->${to}`;
        })
      );
      assert.deepEqual(
        pairs,
        new Set(['LT-103->TK-101', 'XV-104->TK-101', 'XV-104->P-101', 'PT-101->P-101', 'FT-102->P-101'])
      );
    }
  }],

  ['02. ES-01 SVG assigns strictly distinct horizontal laneY to every link (no shared bus)', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      const laneMatches = [...svg.matchAll(/data-lane-y="([^"]+)"/g)].map((m) => Number(m[1]));
      assert.equal(laneMatches.length, 5, `Expected 5 laneY values in ${lang}`);
      assert.equal(new Set(laneMatches).size, 5, `Duplicate laneY detected in ${lang}: ${laneMatches.join(', ')}`);
      // All lanes must stay strictly between equipment bottom (80) and bubble top (154)
      for (const y of laneMatches) {
        assert.ok(y > 80 && y < 154, `Lane Y ${y} out of corridor [80, 154]`);
      }
    }
  }],

  ['03. ES-01 SVG assigns strictly distinct equipment bottom attachX ports', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      const attachByTarget = new Map<string, Set<number>>();
      const linkRegex = /<path[^>]*data-link-to="([^"]+)"[^>]*data-attach-x="([^"]+)"[^>]*>/g;
      let match: RegExpExecArray | null;
      while ((match = linkRegex.exec(svg)) !== null) {
        const set = attachByTarget.get(match[1]) ?? new Set<number>();
        set.add(Number(match[2]));
        attachByTarget.set(match[1], set);
      }
      assert.equal(attachByTarget.get('TK-101')?.size, 2, `TK-101 anchors overlap in ${lang}`);
      assert.equal(attachByTarget.get('P-101')?.size, 3, `P-101 anchors overlap in ${lang}`);
    }
  }],

  ['04. ES-01 SVG orders tags left-to-right dynamically without crossing corridors', () => {
    const svg = viEs01.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
    const circles = [...svg.matchAll(/<circle\s+cx="([^"]+)"\s+cy="184"/g)].map((m) => Number(m[1]));
    assert.equal(circles.length, 4);
    assert.ok(circles[0] < circles[1] && circles[1] < circles[2] && circles[2] < circles[3]);
    const ltPos = svg.indexOf('>LT-103<');
    const xvPos = svg.indexOf('>XV-104<');
    const ptPos = svg.indexOf('>PT-101<');
    const ftPos = svg.indexOf('>FT-102<');
    assert.ok(ltPos > 0 && ltPos < xvPos && xvPos < ptPos && ptPos < ftPos);
  }],

  ['05. ES-01 SVG band labels have zero geometric overlap with any connector path', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      const equipLabelY = Number(svg.match(/data-band-label="equipment"[^>]*y="(\d+)"/)?.[1] ?? '0');
      const tagsLabelY = Number(svg.match(/data-band-label="tags"[^>]*y="(\d+)"/)?.[1] ?? '0');
      assert.ok(equipLabelY > 0 && tagsLabelY > 0, `Missing band labels in ${lang}`);
      const allPathYs = [...svg.matchAll(/d="M\s+[\d.]+\s+([\d.]+)\s+L\s+[\d.]+\s+([\d.]+)\s+L\s+[\d.]+\s+([\d.]+)\s+L\s+[\d.]+\s+([\d.]+)"/g)]
        .flatMap((m) => [Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4])]);
      const minConnY = Math.min(...allPathYs);
      const maxConnY = Math.max(...allPathYs);
      assert.ok(equipLabelY + 4 < minConnY, `Equipment band label overlaps connector in ${lang}`);
      assert.ok(tagsLabelY - 12 > maxConnY, `Tags band label overlaps connector in ${lang}`);
      const bubbleCy = Number(svg.match(/<circle\s+cx="[^"]+"\s+cy="(\d+)"\s+r="(\d+)"/)?.[1] ?? '0');
      const bubbleR = Number(svg.match(/<circle\s+cx="[^"]+"\s+cy="\d+"\s+r="(\d+)"/)?.[1] ?? '0');
      assert.ok(tagsLabelY - 12 > bubbleCy + bubbleR + 30, `Tags band label too close to bubble sublabel in ${lang}`);
    }
  }],

  ['06. ES-03 renders inside EngineeringDocumentFrame with exact title and document number', () => {
    assert.ok(viEs03.includes(escapeHtml(es03Doc.title.vi)));
    assert.ok(enEs03.includes(escapeHtml(es03Doc.title.en)));
    assert.ok(viEs03.includes('HL-DEMO-WTP-001-IOL-001'));
    assert.ok(enEs03.includes('HL-DEMO-WTP-001-IOL-001'));
    assert.ok(viEs03.includes('<dd class="hl-doc-mono">R01</dd>'));
    assert.ok(enEs03.includes('<dd class="hl-doc-mono">R01</dd>'));
  }],

  ['07. ES-03 renders 5-card dynamic I/O summary strip with AI=03, AO=00, DI=02, DO=01, TOTAL=06', () => {
    assert.deepEqual(expectedIoSummary, { ai: 3, ao: 0, di: 2, do: 1, total: 6 });
    for (const frame of [viEs03, enEs03]) {
      assert.ok(frame.includes('data-io-summary="ai"><dd class="hl-doc-summary-val">03</dd>'));
      assert.ok(frame.includes('data-io-summary="ao"><dd class="hl-doc-summary-val">00</dd>'));
      assert.ok(frame.includes('data-io-summary="di"><dd class="hl-doc-summary-val">02</dd>'));
      assert.ok(frame.includes('data-io-summary="do"><dd class="hl-doc-summary-val">01</dd>'));
      assert.ok(frame.includes('hl-doc-summary-item--total" data-io-summary="total"><dd class="hl-doc-summary-val">06</dd>'));
    }
  }],

  ['08. ES-03 summary strip updates dynamically when custom signal list is passed', () => {
    const extraAo: SignalRecord = {
      ...IO_SIGNAL_RECORDS[0],
      signalId: 'CV105_SP',
      parentTag: 'CV-105',
      ioType: 'AO',
      channelReference: 'AO-01',
    };
    const customHtml = renderToStaticMarkup(
      React.createElement(SampleIoList, {
        lang: 'en',
        document: es03Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        instruments: INSTRUMENT_RECORDS,
        signals: [...IO_SIGNAL_RECORDS, extraAo],
      })
    );
    assert.ok(customHtml.includes('data-io-summary="ao"><dd class="hl-doc-summary-val">01</dd>'));
    assert.ok(customHtml.includes('data-io-summary="total"><dd class="hl-doc-summary-val">07</dd>'));
  }],

  ['09. ES-03 table renders exactly 6 rows matching IO_SIGNAL_RECORDS', () => {
    for (const frame of [viEs03, enEs03]) {
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--io">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/<tr\b/g) ?? []).length, IO_SIGNAL_RECORDS.length);
      for (const sig of IO_SIGNAL_RECORDS) {
        assert.ok(tbody.includes(`data-signal-id="${sig.signalId}"`), `Missing signal row ${sig.signalId}`);
        assert.ok(tbody.includes(sig.channelReference), `Missing channel ${sig.channelReference}`);
      }
    }
  }],

  ['10. ES-03 table has exact 11 semantic column headers with th scope="col"', () => {
    for (const frame of [viEs03, enEs03]) {
      const thead = frame.match(/<table class="hl-doc-table hl-doc-table--io">[\s\S]*?<thead>([\s\S]*?)<\/thead>/)?.[1] ?? '';
      assert.equal((thead.match(/<th scope="col"/g) ?? []).length, 11);
      assert.ok(!/<th\b(?![^>]*scope=)/i.test(frame));
      assert.ok(frame.includes('<caption class="hl-doc-sr-only">'));
    }
  }],

  ['11. ES-03 shows exact analog ranges for AI signals and N/A for discrete XV-104 signals', () => {
    for (const frame of [viEs03, enEs03]) {
      const rows = frame.match(/<tr\b[^>]*data-signal-id="[^"]+"[\s\S]*?<\/tr>/g) ?? [];
      assert.equal(rows.length, 6);
      const pt = rows.find((r) => r.includes('PT101_PV'))!;
      const ft = rows.find((r) => r.includes('FT102_PV'))!;
      const lt = rows.find((r) => r.includes('LT103_PV'))!;
      assert.ok(pt.includes('0–10') && pt.includes('>bar<'));
      assert.ok(ft.includes('0–100') && ft.includes('>m³/h<'));
      assert.ok(lt.includes('0–5') && lt.includes('>m<'));
      for (const id of ['XV104_OPEN_CMD', 'XV104_OPEN_FB', 'XV104_CLOSED_FB']) {
        const r = rows.find((row) => row.includes(id))!;
        assert.equal((r.match(/>N\/A</g) ?? []).length, 2, `Expected range & unit N/A for ${id}`);
        assert.ok(!r.includes('4–20 mA'));
      }
    }
  }],

  ['12. ES-03 renders XV-104 one-tag-to-multiple-signals relationship highlight in VI and EN', () => {
    assert.ok(viEs03.includes('data-multi-signal-tag="XV-104"'));
    assert.ok(viEs03.includes('Quan hệ một thiết bị – nhiều tín hiệu (XV-104)'));
    assert.ok(enEs03.includes('One Instrument Tag – Multiple Signals (XV-104)'));
    for (const frame of [viEs03, enEs03]) {
      const highlight = frame.match(/data-multi-signal-tag="XV-104"[\s\S]*?<\/ul>/)?.[0] ?? '';
      assert.ok(highlight.includes('XV104_OPEN_CMD') && highlight.includes('DO-01'));
      assert.ok(highlight.includes('XV104_OPEN_FB') && highlight.includes('DI-01'));
      assert.ok(highlight.includes('XV104_CLOSED_FB') && highlight.includes('DI-02'));
    }
  }],

  ['13. ES-03 excludes fabricated PLC rack/slot, memory addresses, NO/NC specs as assigned values', () => {
    const forbidden = /\b(Rack\s*\d|Slot\s*\d|DB\d+\.DB|%[IQM]\d|Fail-Open|Fail-Close|SIL\s*[1-4]|alarm setpoint\s*[:=])/i;
    for (const frame of [viEs03, enEs03]) {
      const tbody = frame.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.ok(!forbidden.test(tbody), 'Unexpected assigned electrical/PLC spec in ES-03 table');
      assert.ok(!/\b(Rack\s*\d|Slot\s*\d|%[IQM]\d)/i.test(frame));
    }
  }],

  ['14. ES-03 RFQ CTA uses engineering-outsourcing and resolves via resolveRfqQueryPrefill', () => {
    const cases: Array<[string, 'vi' | 'en', string]> = [
      [viEs03, 'vi', 'Yêu cầu rà soát I/O List'],
      [enEs03, 'en', 'Request an I/O List Review'],
    ];
    for (const [frame, lang, label] of cases) {
      const match = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(match);
      const href = match[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=engineering-outsourcing&intent=quote#contact`);
      assert.ok(frame.includes(label));
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'engineering-outsourcing');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['15. ES-04 renders inside EngineeringDocumentFrame with exact title and HL-DEMO-WTP-001-DS-001', () => {
    assert.ok(viEs04.includes(escapeHtml(es04Doc.title.vi)));
    assert.ok(enEs04.includes(escapeHtml(es04Doc.title.en)));
    assert.ok(viEs04.includes('HL-DEMO-WTP-001-DS-001'));
    assert.ok(enEs04.includes('HL-DEMO-WTP-001-DS-001'));
    assert.ok(viEs04.includes('<dd class="hl-doc-mono">R01</dd>'));
    assert.ok(enEs04.includes('<dd class="hl-doc-mono">R01</dd>'));
  }],

  ['16. ES-04 renders all 5 sections A, B, C, D, E in VI and EN', () => {
    for (const label of ['A. Thông tin chung', 'B. Thông số đo lường', 'C. Tín hiệu và giao diện điều khiển', 'D. Tham chiếu hồ sơ liên quan', 'E. Minh họa quy đổi tín hiệu']) {
      assert.ok(viEs04.includes(label), `Missing VI section: ${label}`);
    }
    for (const label of ['A. General Information', 'B. Measurement Data', 'C. Signal &amp; Control Interface', 'D. Related Document References', 'E. Linear Scaling Reference']) {
      assert.ok(enEs04.includes(label), `Missing EN section: ${label}`);
    }
  }],

  ['17. ES-04 Section A contains exact PT-101 General Information metadata', () => {
    for (const frame of [viEs04, enEs04]) {
      assert.ok(frame.includes('PT-101'));
      assert.ok(frame.includes('P-101'));
      assert.ok(frame.includes('HL-DEMO-WTP-001'));
      assert.ok(frame.includes('HL-DEMO-WTP-001-DS-001'));
      assert.ok(frame.includes('R01'));
    }
    assert.ok(viEs04.includes('Áp suất đầu đẩy bơm nước công nghệ'));
    assert.ok(enEs04.includes('Process Water Pump Discharge Pressure'));
  }],

  ['18. ES-04 Section B computes Measuring Span dynamically as URV - LRV (10 bar)', () => {
    assert.equal(pt101ExpectedSpan, 10);
    for (const frame of [viEs04, enEs04]) {
      assert.ok(frame.includes('<dd class="hl-doc-mono">0 bar</dd>'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">10 bar</dd>'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">4–20 mA</dd>'));
    }
    const customDs = {
      ...PT101_DATASHEET,
      measuringRange: { lower: 2, upper: 14, unit: 'bar' as const, basis: 'defined_sample' as const },
    };
    const customHtml = renderToStaticMarkup(
      React.createElement(SampleInstrumentDatasheet, {
        lang: 'en',
        document: es04Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        instruments: INSTRUMENT_RECORDS,
        signals: IO_SIGNAL_RECORDS,
        datasheets: [customDs],
        loopReferences: LOOP_REFERENCES,
      })
    );
    assert.ok(customHtml.includes('<dd class="hl-doc-mono">12 bar</dd>'));
    assert.ok(customHtml.includes('8.00 bar'));
  }],

  ['19. ES-04 Section C displays verified Signal & Control Interface from dataset', () => {
    for (const frame of [viEs04, enEs04]) {
      for (const token of ['PT101_PV', '4–20 mA', 'PLC-01', 'AI-01', 'JB-101', 'HMI-PT101', 'HL-DEMO-WTP-001-LD-001']) {
        assert.ok(frame.includes(token), `Missing interface token ${token} in ES-04`);
      }
    }
    assert.ok(viEs04.includes('Tín hiệu vào tương tự (Analog Input)'));
    assert.ok(enEs04.includes('Analog Input'));
  }],

  ['20. ES-04 Section D lists the 6 verified related documents for PT-101 without fake links', () => {
    const expectedIds = ['ES-01', 'ES-02', 'ES-03', 'ES-05', 'ES-06', 'ES-07'];
    for (const frame of [viEs04, enEs04]) {
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--ds-docs">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/data-related-doc="/g) ?? []).length, 6);
      for (const id of expectedIds) {
        const doc = SAMPLE_DOCUMENTS.find((d) => d.id === id)!;
        assert.ok(tbody.includes(`data-related-doc="${id}"`), `Missing ${id}`);
        assert.ok(tbody.includes(doc.documentNumber), `Missing docNo for ${id}`);
      }
      // ES-05..ES-07 must be plain text references (no fake download/preview anchor inside this table)
      for (const id of ['ES-05', 'ES-06', 'ES-07']) {
        assert.ok(!tbody.includes(`href="#register-${id.toLowerCase()}"`), `Unexpected link for unbuilt preview ${id}`);
      }
    }
  }],

  ['21. ES-04 Section E renders exact 3-point linear scaling (4/12/20 mA → 0/5/10 bar)', () => {
    const pts = computeLinearScalingPoints(
      PT101_LOOP_REFERENCE.lrv,
      PT101_LOOP_REFERENCE.urv,
      PT101_LOOP_REFERENCE.unit,
      [4, 12, 20]
    );
    assert.equal(pts.length, 3);
    for (const frame of [viEs04, enEs04]) {
      assert.ok(frame.includes('4.00 mA') && frame.includes('>0%<') && frame.includes('0.00 bar'));
      assert.ok(frame.includes('12.00 mA') && frame.includes('>50%<') && frame.includes('5.00 bar'));
      assert.ok(frame.includes('20.00 mA') && frame.includes('>100%<') && frame.includes('10.00 bar'));
      assert.ok(frame.includes('class="hl-doc-scaling-row--mid" data-scaling-ma="12"'));
    }
  }],

  ['22. ES-04 links cleanly to the live 4–20 mA scaling calculator in both languages', () => {
    assert.ok(viEs04.includes('href="/vi/tools/4-20ma-loop-scaling/"'));
    assert.ok(viEs04.includes('Kiểm tra quy đổi tín hiệu 4–20 mA'));
    assert.ok(enEs04.includes('href="/en/tools/4-20ma-loop-scaling/"'));
    assert.ok(enEs04.includes('Verify 4–20 mA Scaling'));
  }],

  ['23. ES-04 NEVER leaks AS_RECEIVED_SAMPLE 0–16 bar discrepancy range', () => {
    assert.ok(!/0\s*[–-]\s*16\s*bar/i.test(viEs04));
    assert.ok(!/0\s*[–-]\s*16\s*bar/i.test(enEs04));
    assert.ok(!/8\.00\s*bar/i.test(viEs04));
    assert.ok(!/8\.00\s*bar/i.test(enEs04));
  }],

  ['24. ZERO assigned barg / bara / bar(g) units across ES-01..ES-04', () => {
    const badUnit = /\b(barg|bara|bar\s*\(\s*g\s*\)|bar\s*\(\s*a\s*\))/i;
    for (const frame of [viEs01, enEs01, viEs03, enEs03, viEs04, enEs04]) {
      assert.ok(!badUnit.test(frame), 'Found forbidden gauge/absolute pressure unit');
    }
    // ES-02 prose note explains "no barg/bara assigned"; verify no assigned numeric/unit cell uses barg/bara
    for (const frame of [viEs02, enEs02]) {
      const assignedUnit = /\d+\s*(barg|bara|bar\s*\(\s*g\s*\)|bar\s*\(\s*a\s*\))/i;
      assert.ok(!assignedUnit.test(frame), 'Found assigned barg/bara unit in ES-02');
      assert.ok(!/>(barg|bara|bar\s*\(\s*g\s*\))</i.test(frame), 'Found barg/bara cell value in ES-02');
    }
  }],

  ['25. ZERO inferred protocol/wiring/Ex/IP/manufacturer specs in ES-04', () => {
    const forbidden = /\b(HART|Foundation Fieldbus|Profibus|Modbus|2-wire|4-wire|IP65|IP67|IP68|Ex\s*d|Ex\s*ia|ATEX|Endress\+Hauser|Emerson|Rosemount|Yokogawa|Siemens)\b/i;
    for (const frame of [viEs04, enEs04]) {
      assert.ok(!forbidden.test(frame), 'Found forbidden inferred specification in ES-04');
    }
  }],

  ['26. ZERO fake approval claims, signatures, or "Approved" word in ES-03 and ES-04', () => {
    const forbidden = /\b(Approved|Certified|Vendor Approved|Client Approved|Signed off|Issued for Construction)\b/i;
    for (const frame of [viEs03, enEs03, viEs04, enEs04]) {
      assert.ok(!forbidden.test(frame), 'Found forbidden approval claim');
    }
  }],

  ['27. ES-04 RFQ CTA uses instrumentation-control and resolves via resolveRfqQueryPrefill', () => {
    const cases: Array<[string, 'vi' | 'en', string]> = [
      [viEs04, 'vi', 'Yêu cầu lập Instrument Datasheet'],
      [enEs04, 'en', 'Request Instrument Datasheet Preparation'],
    ];
    for (const [frame, lang, label] of cases) {
      const match = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(match);
      const href = match[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=instrumentation-control&intent=quote#contact`);
      assert.ok(frame.includes(label));
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'instrumentation-control');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['28. All 8 document RFQ links across ES-01..ES-04 x VI/EN resolve cleanly', () => {
    const expected: Array<[string, 'vi' | 'en', string]> = [
      [viEs01, 'vi', 'engineering-outsourcing'],
      [enEs01, 'en', 'engineering-outsourcing'],
      [viEs02, 'vi', 'engineering-outsourcing'],
      [enEs02, 'en', 'engineering-outsourcing'],
      [viEs03, 'vi', 'engineering-outsourcing'],
      [enEs03, 'en', 'engineering-outsourcing'],
      [viEs04, 'vi', 'instrumentation-control'],
      [enEs04, 'en', 'instrumentation-control'],
    ];
    for (const [frame, lang, expectedService] of expected) {
      const match = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(match);
      const href = match[1].replace(/&amp;/g, '&');
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, expectedService);
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['29. Register has exactly 9 documents, 9 native <details>, 0 open by default', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
      assert.equal((main.match(/<details class="hl-samples-reg-details">/g) ?? []).length, 9);
      assert.ok(!/<details class="hl-samples-reg-details"[^>]*\bopen\b/.test(main));
    }
  }],

  ['30. Detailed preview count is exactly 8 (ES-01..ES-08) and only ES-09 remains summary-only', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<article class="hl-doc-frame"/g) ?? []).length, 8);
      for (const id of ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08']) {
        assert.ok(main.includes(`data-document-id="${id}"`));
      }
      assert.ok(!main.includes('data-document-id="ES-09"'));
      assert.equal((main.match(/class="hl-samples-reg-note"/g) ?? []).length, 1);
    }
  }],

  ['31. SAMPLE_PROJECT.disclaimer appears exactly once inside <main> (no duplication)', () => {
    assert.equal(viMain.split(escapeHtml(SAMPLE_PROJECT.disclaimer.vi)).length - 1, 1);
    assert.equal(enMain.split(escapeHtml(SAMPLE_PROJECT.disclaimer.en)).length - 1, 1);
  }],

  ['32. CSS preserves zero overflow-x: hidden and defines responsive ES-03/ES-04 styles', () => {
    assert.ok(!/overflow-x\s*:\s*hidden/i.test(cssText));
    assert.ok(cssText.includes('.hl-doc-summary-item--total'));
    assert.ok(cssText.includes('background-color: #0F2420;'));
    assert.ok(cssText.includes('.hl-doc-rel-highlight'));
    assert.ok(cssText.includes('.hl-doc-ds-grid'));
    assert.ok(cssText.includes('.hl-doc-scaling-row--mid'));
  }],

  ['33. ZERO duplicate DOM or SVG IDs across full VI and EN pages', () => {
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

  ['34. Zero broken internal hash links across VI and EN pages', () => {
    for (const [lang, html] of [['vi', viHtml], ['en', enHtml]] as const) {
      const idSet = new Set(extractIds(html));
      const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
      for (const target of hrefs) {
        assert.ok(idSet.has(target), `Broken hash link #${target} in ${lang}`);
      }
    }
  }],

  ['35. Bilingual VI/EN structural parity for ES-03 and ES-04 tables and cards', () => {
    const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;
    assert.equal(count(viEs03, /<tr\b/g), count(enEs03, /<tr\b/g));
    assert.equal(count(viEs03, /<th scope="col"/g), count(enEs03, /<th scope="col"/g));
    assert.equal(count(viEs03, /data-io-summary="/g), count(enEs03, /data-io-summary="/g));
    assert.equal(count(viEs04, /class="hl-doc-ds-row"/g), count(enEs04, /class="hl-doc-ds-row"/g));
    assert.equal(count(viEs04, /<tr\b/g), count(enEs04, /<tr\b/g));
  }],

  ['36. Zero download/export/empty/javascript links in ES-03 and ES-04', () => {
    for (const frame of [viEs03, enEs03, viEs04, enEs04]) {
      assert.ok(!/\b(download|export csv|export pdf|coming soon|javascript:)\b/i.test(frame));
      assert.ok(!/href=""|href="#"/.test(frame));
    }
  }],

  ['37. Engineering samples keep noindex,follow and zero GA4 script tags', () => {
    for (const html of [viHtml, enHtml]) {
      assert.ok(html.includes('<meta name="robots" content="noindex,follow"'));
      assert.ok(!/googletagmanager\.com|gtag\(/i.test(html));
    }
  }],

  ['38. Phase 12L.2C-R1 language-switch anchor preservation remains intact', () => {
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

// Sanity check: confirm SampleInstrumentDatasheet reads strictly from provided datasheets
assert.equal(INSTRUMENT_DATASHEETS.length, 1);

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

console.log(`\nEngineering samples Phase 12L.3A.2 checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
