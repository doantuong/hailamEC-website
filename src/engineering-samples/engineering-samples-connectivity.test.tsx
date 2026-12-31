import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  SampleCableSchedule,
  computeCableScheduleSummary,
} from '../components/engineering-samples/SampleCableSchedule.tsx';
import {
  SampleJunctionBoxSchedule,
  computeJunctionBoxSummary,
} from '../components/engineering-samples/SampleJunctionBoxSchedule.tsx';
import { resolveLanguageSwitchHref } from '../navigation/navigation-links.ts';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  CABLE_RECORDS,
  EQUIPMENT_RECORDS,
  INSTRUMENT_RECORDS,
  IO_SIGNAL_RECORDS,
  JUNCTION_BOX_RECORDS,
  PT101_LOOP_REFERENCE,
  SAMPLE_DOCUMENTS,
  SAMPLE_PROJECT,
  computeIoSummary,
  computeLinearScalingPoints,
} from './index.ts';
import type { CableRecord, JunctionBoxRecord } from './types.ts';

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

function extractFrame(main: string, docId: string): string {
  const startToken = `<article class="hl-doc-frame" data-document-id="${docId}"`;
  const startIdx = main.indexOf(startToken);
  assert.ok(startIdx >= 0, `Missing rendered EngineeringDocumentFrame for ${docId}`);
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
  const regex = /\bid="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);

const es05Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-05')!;
const es06Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-06')!;
const es07Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-07')!;

const viEs05 = extractFrame(viMain, 'ES-05');
const enEs05 = extractFrame(enMain, 'ES-05');
const viEs06 = extractFrame(viMain, 'ES-06');
const enEs06 = extractFrame(enMain, 'ES-06');
const viEs07 = extractFrame(viMain, 'ES-07');
const enEs07 = extractFrame(enMain, 'ES-07');

const allFrames = [
  ['vi-ES-05', viEs05],
  ['en-ES-05', enEs05],
  ['vi-ES-06', viEs06],
  ['en-ES-06', enEs06],
  ['vi-ES-07', viEs07],
  ['en-ES-07', enEs07],
] as const;

const tests: Array<[string, () => void]> = [
  ['01. ES-05 renders inside EngineeringDocumentFrame with exact title and HL-DEMO-WTP-001-LD-001', () => {
    assert.ok(viEs05.includes(escapeHtml(es05Doc.title.vi)));
    assert.ok(enEs05.includes(escapeHtml(es05Doc.title.en)));
    for (const frame of [viEs05, enEs05]) {
      assert.ok(frame.includes('HL-DEMO-WTP-001-LD-001'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">R01</dd>'));
      assert.ok(frame.includes(`<dd class="hl-doc-mono">${SAMPLE_PROJECT.projectCode}</dd>`));
    }
  }],

  ['02. ES-05 renders dual inline SVGs (desktop horizontal + mobile vertical stacked)', () => {
    for (const [lang, frame] of [['vi', viEs05], ['en', enEs05]] as const) {
      assert.ok(frame.includes('class="hl-loop-svg hl-loop-svg--desktop"'), `Missing desktop SVG in ${lang}`);
      assert.ok(frame.includes('class="hl-loop-svg hl-loop-svg--mobile"'), `Missing mobile SVG in ${lang}`);
      assert.ok(frame.includes('viewBox="0 0 1000 326"'));
      assert.ok(frame.includes('viewBox="0 0 360 720"'));
      assert.ok(!/data:image\//i.test(frame));
    }
  }],

  ['03. ES-05 SVGs use unique -d- and -m- IDs for title, desc, and markers', () => {
    for (const [lang, frame] of [['vi', viEs05], ['en', enEs05]] as const) {
      assert.ok(frame.includes(`<title id="hl-loop-d-title-${lang}">`));
      assert.ok(frame.includes(`<desc id="hl-loop-d-desc-${lang}">`));
      assert.ok(frame.includes(`id="hl-loop-d-arrow-analog-${lang}"`));
      assert.ok(frame.includes(`id="hl-loop-d-arrow-data-${lang}"`));
      assert.ok(frame.includes(`<title id="hl-loop-m-title-${lang}">`));
      assert.ok(frame.includes(`<desc id="hl-loop-m-desc-${lang}">`));
      assert.ok(frame.includes(`id="hl-loop-m-arrow-analog-${lang}"`));
      assert.ok(frame.includes(`id="hl-loop-m-arrow-data-${lang}"`));
    }
  }],

  ['04. ES-05 displays all 4 functional zones in both desktop and mobile SVGs', () => {
    for (const frame of [viEs05, enEs05]) {
      for (const zone of [
        '01 FIELD INSTRUMENT',
        '02 FIELD JUNCTION BOX',
        '03 CONTROL SYSTEM',
        '04 OPERATOR INTERFACE',
      ]) {
        const occurrences = frame.split(zone).length - 1;
        assert.equal(occurrences, 2, `Expected ${zone} in both desktop and mobile SVGs`);
      }
    }
  }],

  ['05. ES-05 SVG contains all verified PT-101 loop identifiers', () => {
    const tokens = [
      'PT-101',
      'CBL-PT101-01',
      'JB-101',
      'CBL-JB101-01',
      'PLC-01',
      'AI-01',
      'PT101_PV',
      'HMI-PT101',
      '4–20 mA',
      '0–10 bar',
      'JB101-LGC-AI01',
    ];
    for (const frame of [viEs05, enEs05]) {
      const desktopSvg = frame.match(/<svg class="hl-loop-svg hl-loop-svg--desktop"[\s\S]*?<\/svg>/)?.[0] ?? '';
      const mobileSvg = frame.match(/<svg class="hl-loop-svg hl-loop-svg--mobile"[\s\S]*?<\/svg>/)?.[0] ?? '';
      for (const token of tokens) {
        assert.ok(desktopSvg.includes(token), `Missing ${token} in desktop SVG`);
        assert.ok(mobileSvg.includes(token), `Missing ${token} in mobile SVG`);
      }
    }
  }],

  ['06. ES-05 distinguishes solid analog signal line and dashed PLC-to-HMI logical data line', () => {
    for (const frame of [viEs05, enEs05]) {
      assert.ok(frame.includes('stroke="#2F7D62" stroke-width="2.2"'));
      assert.ok(frame.includes('stroke="#0F2420" stroke-width="2" stroke-dasharray="6 4"'));
      assert.ok(frame.includes('data-loop-legend="desktop"'));
      assert.ok(frame.includes('data-loop-legend="mobile"'));
    }
  }],

  ['07. ES-05 renders zero white masking rects inside SVG connectors', () => {
    for (const frame of [viEs05, enEs05]) {
      assert.ok(!/<rect[^>]*fill="#FFFFFF"[^>]*width="[1-9]\d"[^>]*height="[12]\d"/.test(frame));
    }
  }],

  ['08. ES-05 renders 5-point linear scaling table (4/8/12/16/20 mA -> 0/2.5/5/7.5/10 bar)', () => {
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
      for (const [ma, pct, val] of [
        ['4.00 mA', '0%', '0.00 bar'],
        ['8.00 mA', '25%', '2.50 bar'],
        ['12.00 mA', '50%', '5.00 bar'],
        ['16.00 mA', '75%', '7.50 bar'],
        ['20.00 mA', '100%', '10.00 bar'],
      ]) {
        assert.ok(tbody.includes(ma) && tbody.includes(`>${pct}<`) && tbody.includes(val));
      }
      assert.ok(tbody.includes('class="hl-doc-scaling-row--mid" data-scaling-ma="12"'));
    }
  }],

  ['09. ES-05 links to the live 4–20 mA scaling calculator with exact localized labels', () => {
    assert.ok(viEs05.includes('href="/vi/tools/4-20ma-loop-scaling/"'));
    assert.ok(viEs05.includes('Kiểm tra quy đổi tín hiệu 4–20 mA'));
    assert.ok(enEs05.includes('href="/en/tools/4-20ma-loop-scaling/"'));
    assert.ok(enEs05.includes('Verify 4–20 mA Scaling'));
  }],

  ['10. ES-05 renders PT-101 cross-document traceability table for ES-01..ES-07 as plain text refs', () => {
    for (const frame of [viEs05, enEs05]) {
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--trace">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/data-trace-doc="/g) ?? []).length, 7);
      for (const docId of ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07']) {
        assert.ok(tbody.includes(`data-trace-doc="${docId}"`), `Missing trace row ${docId}`);
      }
      assert.ok(!tbody.includes('<a '), 'Traceability table must use plain text references only');
      assert.ok(!tbody.includes('<button'), 'Traceability table must not contain fake buttons');
    }
  }],

  ['11. ES-05 NEVER leaks AS_RECEIVED_SAMPLE 0–16 bar discrepancy range', () => {
    for (const frame of [viEs05, enEs05]) {
      assert.ok(!/0\s*[–-]\s*16\s*bar/i.test(frame));
      assert.ok(!/8\.00\s*bar/i.test(frame));
    }
  }],

  ['12. ES-05 excludes terminals, core/wire numbers, polarity, shields, barriers, Ex, SIL, alarms', () => {
    const forbiddenAnywhere = /\b(TB\d+-\d+|X\d+:\d+|Ferrule|ATEX|Ex\s*ia|Ex\s*d|SIL\s*[1-4]|HiHi|LoLo|NAMUR\s+NE\s*43|24V\+|24V-|2-wire|4-wire)\b/i;
    for (const frame of [viEs05, enEs05]) {
      assert.ok(!forbiddenAnywhere.test(frame), 'Unexpected disallowed spec found in ES-05');
      const body = frame.match(/<div class="hl-doc-body">([\s\S]*?)<\/div>\s*<footer/)?.[1] ?? '';
      assert.ok(body.length > 0, 'Missing ES-05 body');
      assert.ok(!/\bbarriers?\b/i.test(body), 'Unexpected barrier element inside ES-05 diagram/tables');
    }
  }],

  ['13. ES-05 RFQ CTA resolves to instrumentation-control quote prefill', () => {
    for (const [frame, lang, label] of [
      [viEs05, 'vi', 'Yêu cầu lập Loop Diagram'],
      [enEs05, 'en', 'Request a Loop Diagram Quote'],
    ] as const) {
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m);
      const href = m[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=instrumentation-control&intent=quote#contact`);
      assert.ok(frame.includes(label));
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'instrumentation-control');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['14. ES-06 renders inside EngineeringDocumentFrame with exact title and HL-DEMO-WTP-001-CS-001', () => {
    assert.ok(viEs06.includes(escapeHtml(es06Doc.title.vi)));
    assert.ok(enEs06.includes(escapeHtml(es06Doc.title.en)));
    for (const frame of [viEs06, enEs06]) {
      assert.ok(frame.includes('HL-DEMO-WTP-001-CS-001'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">R01</dd>'));
    }
  }],

  ['15. ES-06 dynamic summary strip shows 05 total, 04 field, 01 trunk, 06 unique signals', () => {
    const summary = computeCableScheduleSummary(CABLE_RECORDS, EQUIPMENT_RECORDS);
    assert.deepEqual(summary, {
      totalCables: 5,
      fieldCables: 4,
      trunkCables: 1,
      uniqueSignals: 6,
    });
    for (const frame of [viEs06, enEs06]) {
      assert.ok(frame.includes('data-cable-summary="total"><dd class="hl-doc-summary-val">05</dd>'));
      assert.ok(frame.includes('data-cable-summary="field"><dd class="hl-doc-summary-val">04</dd>'));
      assert.ok(frame.includes('data-cable-summary="trunk"><dd class="hl-doc-summary-val">01</dd>'));
      assert.ok(frame.includes('data-cable-summary="signals"><dd class="hl-doc-summary-val">06</dd>'));
    }
  }],

  ['16. ES-06 classifies field vs trunk from equipment relationships, not cable ID strings', () => {
    const renamedCables: CableRecord[] = [
      {
        ...CABLE_RECORDS[0],
        cableId: 'ALPHA-900',
        fromReference: 'PT-101',
        toReference: 'JB-101',
        signalIds: ['SIG_A'],
      },
      {
        ...CABLE_RECORDS[4],
        cableId: 'OMEGA-001',
        fromReference: 'JB-101',
        toReference: 'PLC-01',
        signalIds: ['SIG_A', 'SIG_B'],
      },
    ];
    const summary = computeCableScheduleSummary(renamedCables, EQUIPMENT_RECORDS);
    assert.deepEqual(summary, {
      totalCables: 2,
      fieldCables: 1,
      trunkCables: 1,
      uniqueSignals: 2,
    });
    const html = renderToStaticMarkup(
      React.createElement(SampleCableSchedule, {
        lang: 'en',
        document: es06Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        equipment: EQUIPMENT_RECORDS,
        cables: renamedCables,
      })
    );
    assert.ok(html.includes('data-cable-summary="total"><dd class="hl-doc-summary-val">02</dd>'));
    assert.ok(html.includes('data-cable-summary="field"><dd class="hl-doc-summary-val">01</dd>'));
    assert.ok(html.includes('data-cable-summary="trunk"><dd class="hl-doc-summary-val">01</dd>'));
    assert.ok(html.includes('data-cable-summary="signals"><dd class="hl-doc-summary-val">02</dd>'));
  }],

  ['17. ES-06 table renders exact 5 cable records and 10 semantic columns', () => {
    for (const frame of [viEs06, enEs06]) {
      const thead = frame.match(/<table class="hl-doc-table hl-doc-table--cable">[\s\S]*?<thead>([\s\S]*?)<\/thead>/)?.[1] ?? '';
      assert.equal((thead.match(/<th scope="col"/g) ?? []).length, 10);
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--cable">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/data-cable-ref="/g) ?? []).length, 5);
      for (const cable of CABLE_RECORDS) {
        assert.ok(tbody.includes(`data-cable-ref="${cable.cableId}"`));
        assert.ok(tbody.includes(cable.fromReference));
        assert.ok(tbody.includes(cable.toReference));
      }
    }
  }],

  ['18. ES-06 signal counts match actual signalIds length (XV-104=03, JB101 trunk=06)', () => {
    for (const frame of [viEs06, enEs06]) {
      const xvRow = frame.match(/<tr[^>]*data-cable-ref="CBL-XV104-01"[\s\S]*?<\/tr>/)?.[0] ?? '';
      const trunkRow = frame.match(/<tr[^>]*data-cable-ref="CBL-JB101-01"[\s\S]*?<\/tr>/)?.[0] ?? '';
      assert.ok(xvRow.includes('>03<'));
      assert.ok(trunkRow.includes('>06<'));
    }
  }],

  ['19. ES-06 uses human-friendly Signal Category labels (never raw mixed_marshalling)', () => {
    for (const frame of [viEs06, enEs06]) {
      assert.ok(!frame.includes('mixed_marshalling'));
    }
    assert.ok(viEs06.includes('Tập trung hỗn hợp (logic)'));
    assert.ok(enEs06.includes('Mixed Marshalling (Logical)'));
  }],

  ['20. ES-06 zero fabricated cable specs (cross-section, length, cores, voltage, tray, fire rating)', () => {
    const forbidden = /\b(\d+(?:\.\d+)?\s*mm²|\d+\s*x\s*2\s*x\s*\d+|XLPE|PVC|LSZH|FR-PVC|600\/1000V|300\/500V|SWA|Belden|Lapp|Cadivi|IEC\s*60332|spare pair\s*[:=])\b/i;
    for (const frame of [viEs06, enEs06]) {
      assert.ok(!forbidden.test(frame), 'Found forbidden fabricated cable spec in ES-06');
    }
  }],

  ['21. ES-06 notes explain illustrative grouping of analog/digital trunk cable', () => {
    assert.ok(viEs06.includes('CBL-JB101-01'));
    assert.ok(viEs06.includes('tách riêng'));
    assert.ok(enEs06.includes('CBL-JB101-01'));
    assert.ok(enEs06.includes('physical cable separation'));
  }],

  ['22. ES-06 RFQ CTA resolves to engineering-outsourcing quote prefill', () => {
    for (const [frame, lang, label] of [
      [viEs06, 'vi', 'Yêu cầu báo giá lập danh mục cáp'],
      [enEs06, 'en', 'Request a Cable Schedule Quote'],
    ] as const) {
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m);
      const href = m[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=engineering-outsourcing&intent=quote#contact`);
      assert.ok(frame.includes(label));
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'engineering-outsourcing');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['23. ES-07 renders inside EngineeringDocumentFrame with exact title and HL-DEMO-WTP-001-JBS-001', () => {
    assert.ok(viEs07.includes(escapeHtml(es07Doc.title.vi)));
    assert.ok(enEs07.includes(escapeHtml(es07Doc.title.en)));
    for (const frame of [viEs07, enEs07]) {
      assert.ok(frame.includes('HL-DEMO-WTP-001-JBS-001'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">R01</dd>'));
    }
  }],

  ['24. ES-07 dynamic summary strip shows 01 JB, 06 signals, 04 incoming, 01 outgoing', () => {
    const summary = computeJunctionBoxSummary(JUNCTION_BOX_RECORDS);
    assert.deepEqual(summary, {
      uniqueJunctionBoxes: 1,
      logicalSignalReferences: 6,
      incomingCableReferences: 4,
      outgoingCableReferences: 1,
    });
    for (const frame of [viEs07, enEs07]) {
      assert.ok(frame.includes('data-jb-summary="boxes"><dd class="hl-doc-summary-val">01</dd>'));
      assert.ok(frame.includes('data-jb-summary="signals"><dd class="hl-doc-summary-val">06</dd>'));
      assert.ok(frame.includes('data-jb-summary="incoming"><dd class="hl-doc-summary-val">04</dd>'));
      assert.ok(frame.includes('data-jb-summary="outgoing"><dd class="hl-doc-summary-val">01</dd>'));
    }
  }],

  ['25. ES-07 summary updates dynamically on custom JB subset', () => {
    const subset: JunctionBoxRecord[] = JUNCTION_BOX_RECORDS.slice(0, 2);
    const html = renderToStaticMarkup(
      React.createElement(SampleJunctionBoxSchedule, {
        lang: 'en',
        document: es07Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        junctionBoxRecords: subset,
      })
    );
    assert.ok(html.includes('data-jb-summary="signals"><dd class="hl-doc-summary-val">02</dd>'));
    assert.ok(html.includes('data-jb-summary="incoming"><dd class="hl-doc-summary-val">02</dd>'));
  }],

  ['26. ES-07 table renders exact 6 logical rows and 9 semantic columns', () => {
    for (const frame of [viEs07, enEs07]) {
      const thead = frame.match(/<table class="hl-doc-table hl-doc-table--jb">[\s\S]*?<thead>([\s\S]*?)<\/thead>/)?.[1] ?? '';
      assert.equal((thead.match(/<th scope="col"/g) ?? []).length, 9);
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--jb">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/data-jb-signal="/g) ?? []).length, 6);
      for (const rec of JUNCTION_BOX_RECORDS) {
        assert.ok(tbody.includes(`data-jb-signal="${rec.signalId}"`));
        assert.ok(tbody.includes(rec.logicalConnectionReference));
        assert.ok(tbody.includes(rec.destinationReference));
      }
    }
  }],

  ['27. ES-07 cross-consistency with ES-03 I/O signals and ES-06 cables', () => {
    const ioSigIds = new Set(IO_SIGNAL_RECORDS.map((s) => s.signalId));
    const cableIds = new Set(CABLE_RECORDS.map((c) => c.cableId));
    for (const rec of JUNCTION_BOX_RECORDS) {
      assert.ok(ioSigIds.has(rec.signalId), `Missing I/O signal ${rec.signalId}`);
      assert.ok(cableIds.has(rec.incomingCableId), `Missing incoming cable ${rec.incomingCableId}`);
      assert.ok(cableIds.has(rec.outgoingCableId), `Missing outgoing cable ${rec.outgoingCableId}`);
      const ioSig = IO_SIGNAL_RECORDS.find((s) => s.signalId === rec.signalId)!;
      assert.equal(rec.destinationReference, `${ioSig.systemId} / ${ioSig.channelReference}`);
    }
  }],

  ['28. ES-07 excludes physical terminal strip/block numbers, ferrule tags, and core numbers', () => {
    const forbidden = /\b(TB\d+-\d+|X\d+:\d+|Terminal\s*#\d+|Core\s*#\d+|Pair\s*#\d+|Ferrule\s*[:=])\b/i;
    for (const frame of [viEs07, enEs07]) {
      assert.ok(!forbidden.test(frame), 'Found forbidden physical terminal spec in ES-07');
    }
  }],

  ['29. ES-07 RFQ CTA resolves to engineering-outsourcing quote prefill', () => {
    for (const [frame, lang, label] of [
      [viEs07, 'vi', 'Yêu cầu lập hồ sơ Junction Box'],
      [enEs07, 'en', 'Request a Junction Box Schedule Quote'],
    ] as const) {
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m);
      const href = m[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=engineering-outsourcing&intent=quote#contact`);
      assert.ok(frame.includes(label));
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'engineering-outsourcing');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['30. All 18 document RFQ links across ES-01..ES-09 x VI/EN resolve validly', () => {
    const expected: Array<['vi' | 'en', string, string, 'quote' | 'consultation']> = [
      ['vi', 'ES-01', 'engineering-outsourcing', 'quote'],
      ['en', 'ES-01', 'engineering-outsourcing', 'quote'],
      ['vi', 'ES-02', 'engineering-outsourcing', 'quote'],
      ['en', 'ES-02', 'engineering-outsourcing', 'quote'],
      ['vi', 'ES-03', 'engineering-outsourcing', 'quote'],
      ['en', 'ES-03', 'engineering-outsourcing', 'quote'],
      ['vi', 'ES-04', 'instrumentation-control', 'quote'],
      ['en', 'ES-04', 'instrumentation-control', 'quote'],
      ['vi', 'ES-05', 'instrumentation-control', 'quote'],
      ['en', 'ES-05', 'instrumentation-control', 'quote'],
      ['vi', 'ES-06', 'engineering-outsourcing', 'quote'],
      ['en', 'ES-06', 'engineering-outsourcing', 'quote'],
      ['vi', 'ES-07', 'engineering-outsourcing', 'quote'],
      ['en', 'ES-07', 'engineering-outsourcing', 'quote'],
      ['vi', 'ES-08', 'engineering-outsourcing', 'quote'],
      ['en', 'ES-08', 'engineering-outsourcing', 'quote'],
      ['vi', 'ES-09', 'engineering-outsourcing', 'consultation'],
      ['en', 'ES-09', 'engineering-outsourcing', 'consultation'],
    ];
    for (const [lang, docId, expectedService, expectedIntent] of expected) {
      const frame = extractFrame(lang === 'vi' ? viMain : enMain, docId);
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m, `Missing RFQ CTA in ${lang} ${docId}`);
      const href = m[1].replace(/&amp;/g, '&');
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, expectedService);
      assert.equal(prefill?.intent, expectedIntent);
    }
  }],

  ['31. Register has 9 docs, 9 native closed <details>, 9 detailed previews, 0 summary-only', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
      assert.equal((main.match(/<details class="hl-samples-reg-details">/g) ?? []).length, 9);
      assert.ok(!/<details class="hl-samples-reg-details"[^>]*\bopen\b/.test(main));
      assert.equal((main.match(/<article class="hl-doc-frame"/g) ?? []).length, 9);
      assert.equal((main.match(/class="hl-samples-reg-note"/g) ?? []).length, 0);
      assert.ok(main.includes('data-document-id="ES-08"'));
      assert.ok(main.includes('data-document-id="ES-09"'));
    }
  }],

  ['32. ZERO duplicate IDs across full VI and EN HTML pages (strict /\\bid="([^"]+)"/g)', () => {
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

  ['33. ZERO broken internal hash links across full VI and EN pages', () => {
    for (const [lang, html] of [['vi', viHtml], ['en', enHtml]] as const) {
      const idSet = new Set(extractIds(html));
      const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
      for (const target of hrefs) {
        assert.ok(idSet.has(target), `Broken hash link #${target} in ${lang}`);
      }
    }
  }],

  ['34. Zero forbidden words, internal identifiers, or fake approvals in ES-05..ES-07', () => {
    const forbiddenWords = /\b(Approved|Certified|Signed off|Issued for Construction|barg|bara|download|export csv|export pdf|coming soon|javascript:)\b/i;
    const internalIds = [
      'AS_RECEIVED_SAMPLE',
      'RECONCILED_SAMPLE_R01',
      'PT101_DATASHEET',
      'IO_SIGNAL_RECORDS',
      'INSTRUMENT_RECORDS',
      'CABLE_RECORDS',
      'JUNCTION_BOX_RECORDS',
    ];
    for (const [label, frame] of allFrames) {
      const text = stripTags(frame);
      assert.ok(!forbiddenWords.test(text), `Forbidden word in ${label}`);
      for (const id of internalIds) {
        assert.ok(!text.includes(id), `Internal identifier ${id} leaked in ${label}`);
      }
      assert.ok(!/href=""|href="#"/.test(frame), `Empty/hash href in ${label}`);
    }
  }],

  ['35. SAMPLE_PROJECT.disclaimer appears exactly once inside <main>', () => {
    assert.equal(viMain.split(escapeHtml(SAMPLE_PROJECT.disclaimer.vi)).length - 1, 1);
    assert.equal(enMain.split(escapeHtml(SAMPLE_PROJECT.disclaimer.en)).length - 1, 1);
  }],

  ['36. CSS contains zero overflow-x: hidden and includes Phase 12L.3B responsive rules', () => {
    assert.ok(!/overflow-x\s*:\s*hidden/i.test(cssText));
    assert.ok(cssText.includes('.hl-loop-svg--desktop'));
    assert.ok(cssText.includes('.hl-loop-svg--mobile'));
    assert.ok(cssText.includes('.hl-doc-summary-strip--quad'));
    assert.ok(cssText.includes('.hl-doc-table--cable'));
    assert.ok(cssText.includes('.hl-doc-table--jb'));
    assert.ok(cssText.includes('.hl-doc-table--trace'));
  }],

  ['37. Semantic tables in ES-05..ES-07 all have caption, thead, tbody, and th scope="col"', () => {
    for (const [label, frame] of allFrames) {
      const tableMatches = frame.match(/<table\b[\s\S]*?<\/table>/g) ?? [];
      assert.ok(tableMatches.length >= 1, `Missing table in ${label}`);
      for (const table of tableMatches) {
        assert.ok(table.includes('<caption class="hl-doc-sr-only">'), `Missing caption in ${label}`);
        assert.ok(table.includes('<thead>'), `Missing thead in ${label}`);
        assert.ok(table.includes('<tbody>'), `Missing tbody in ${label}`);
        assert.ok(!/<th\b(?![^>]*scope=)/i.test(table), `Missing scope attr on th in ${label}`);
      }
    }
  }],

  ['38. Bilingual VI/EN structural parity across ES-05, ES-06, ES-07', () => {
    const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;
    assert.equal(count(viEs05, /<tr\b/g), count(enEs05, /<tr\b/g));
    assert.equal(count(viEs05, /<svg\b/g), count(enEs05, /<svg\b/g));
    assert.equal(count(viEs06, /<tr\b/g), count(enEs06, /<tr\b/g));
    assert.equal(count(viEs06, /<th scope="col"/g), count(enEs06, /<th scope="col"/g));
    assert.equal(count(viEs07, /<tr\b/g), count(enEs07, /<tr\b/g));
    assert.equal(count(viEs07, /<th scope="col"/g), count(enEs07, /<th scope="col"/g));
  }],

  ['39. Phase 12L.1 dataset invariants remain intact (4 inst, 6 I/O, 5 cables, 6 JB records)', () => {
    assert.equal(INSTRUMENT_RECORDS.length, 4);
    assert.deepEqual(computeIoSummary(IO_SIGNAL_RECORDS), { ai: 3, ao: 0, di: 2, do: 1, total: 6 });
    assert.equal(CABLE_RECORDS.length, 5);
    assert.equal(JUNCTION_BOX_RECORDS.length, 6);
    assert.equal(EQUIPMENT_RECORDS.length, 5);
  }],

  ['40. Phase 12L.2C-R1 language-switch anchors, noindex,follow, and zero GA4 remain intact', () => {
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
    for (const html of [viHtml, enHtml]) {
      assert.ok(html.includes('<meta name="robots" content="noindex,follow"'));
      assert.ok(!/googletagmanager\.com|gtag\(/i.test(html));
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

console.log(`\nEngineering samples Phase 12L.3B connectivity checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
