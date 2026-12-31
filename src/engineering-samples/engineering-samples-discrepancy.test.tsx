import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  SampleDiscrepancyRegister,
  computeDiscrepancyRegisterSummary,
  localizeComparisonValue,
} from '../components/engineering-samples/SampleDiscrepancyRegister.tsx';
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
  RECONCILED_SAMPLE_R01,
  SAMPLE_DOCUMENTS,
  SAMPLE_PROJECT,
  computeEngineeringReviewSummary,
  detectReviewFindings,
} from './index.ts';

const ROOT = process.cwd();
const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');
const cssText = fs.readFileSync(path.join(ROOT, 'src/engineering-samples/engineering-samples.css'), 'utf-8');

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;');
}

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

function extractFindingCard(frame: string, findingId: string): string {
  const re = new RegExp(`<article[^>]*data-finding-id="${findingId}"[\\s\\S]*?</article>`);
  const m = frame.match(re);
  assert.ok(m, `Missing finding detail card for ${findingId}`);
  return m[0];
}

function extractIds(html: string): string[] {
  const ids: string[] = [];
  const regex = /\bid="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) ids.push(match[1]);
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
const es08Doc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-08')!;
const viEs08 = extractFrame(viMain, 'ES-08');
const enEs08 = extractFrame(enMain, 'ES-08');

const tests: Array<[string, () => void]> = [
  ['01. ES-08 renders inside EngineeringDocumentFrame in VI', () => {
    assert.ok(viEs08.includes(escapeHtml(es08Doc.title.vi)));
    assert.ok(viEs08.includes('Kết quả rà soát hồ sơ đầu vào'));
    assert.ok(viEs08.includes('Bảng tổng hợp sai lệch hồ sơ'));
    assert.ok(viEs08.includes('Chi tiết từng phát hiện kỹ thuật'));
  }],

  ['02. ES-08 renders inside EngineeringDocumentFrame in EN', () => {
    assert.ok(enEs08.includes(escapeHtml(es08Doc.title.en)));
    assert.ok(enEs08.includes('Initial Document Review Findings'));
    assert.ok(enEs08.includes('Discrepancy Register Summary'));
    assert.ok(enEs08.includes('Detailed Engineering Findings'));
  }],

  ['03. ES-08 displays exact document number HL-DEMO-WTP-001-DR-001', () => {
    assert.equal(es08Doc.documentNumber, 'HL-DEMO-WTP-001-DR-001');
    for (const frame of [viEs08, enEs08]) {
      assert.ok(frame.includes('data-document-number="HL-DEMO-WTP-001-DR-001"'));
      assert.ok(frame.includes('<dd class="hl-doc-mono">HL-DEMO-WTP-001-DR-001</dd>'));
    }
  }],

  ['04. ES-08 displays exact revision R01', () => {
    for (const frame of [viEs08, enEs08]) {
      assert.ok(frame.includes('<dd class="hl-doc-mono">R01</dd>'));
    }
  }],

  ['05. ES-08 displays illustrative NOT FOR CONSTRUCTION disclaimer in VI and EN', () => {
    assert.ok(viEs08.includes('HỒ SƠ MINH HỌA'));
    assert.ok(viEs08.includes('KHÔNG SỬ DỤNG ĐỂ THI CÔNG'));
    assert.ok(
      viEs08.includes(
        'Các phát hiện được xây dựng từ dữ liệu giả lập nhằm minh họa phương pháp rà soát hồ sơ kỹ thuật.'
      )
    );
    assert.ok(enEs08.includes('ILLUSTRATIVE SAMPLE'));
    assert.ok(enEs08.includes('NOT FOR CONSTRUCTION'));
    assert.ok(
      enEs08.includes(
        'The findings are based on fictional data to demonstrate an engineering document review.'
      )
    );
  }],

  ['06. Summary counts exactly 07 source input documents (excludes ES-08 & ES-09)', () => {
    const revSummary = computeEngineeringReviewSummary(AS_RECEIVED_SAMPLE, AS_RECEIVED_FINDINGS);
    assert.equal(revSummary.sourceDocumentsReviewed, 7);
    assert.equal(revSummary.reviewOutputDocuments, 2);
    for (const frame of [viEs08, enEs08]) {
      assert.ok(frame.includes('data-discrepancy-summary="documents"><dd class="hl-doc-summary-val">07</dd>'));
    }
  }],

  ['07. Summary counts exactly 05 original findings matching detectReviewFindings()', () => {
    const detected = detectReviewFindings(AS_RECEIVED_SAMPLE, RECONCILED_SAMPLE_R01);
    assert.equal(detected.length, 5);
    assert.equal(AS_RECEIVED_FINDINGS.length, 5);
    for (const frame of [viEs08, enEs08]) {
      assert.ok(frame.includes('data-discrepancy-summary="findings"><dd class="hl-doc-summary-val">05</dd>'));
      const tbody = frame.match(/<table class="hl-doc-table hl-doc-table--discrepancy">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
      assert.equal((tbody.match(/data-finding-row="/g) ?? []).length, 5);
      assert.equal((frame.match(/data-finding-id="DR-00\d"/g) ?? []).length, 5);
    }
  }],

  ['08. Summary counts exactly 03 For Clarification separately from outstandingClarifications', () => {
    const summary = computeDiscrepancyRegisterSummary(AS_RECEIVED_SAMPLE, AS_RECEIVED_FINDINGS);
    assert.equal(summary.forClarificationCount, 3);
    assert.notEqual(
      summary.forClarificationCount,
      computeEngineeringReviewSummary(AS_RECEIVED_SAMPLE, AS_RECEIVED_FINDINGS).outstandingClarifications
    );
    for (const frame of [viEs08, enEs08]) {
      assert.ok(frame.includes('data-discrepancy-summary="clarification"><dd class="hl-doc-summary-val">03</dd>'));
    }
  }],

  ['09. Summary counts exactly 02 Open findings', () => {
    const summary = computeDiscrepancyRegisterSummary(AS_RECEIVED_SAMPLE, AS_RECEIVED_FINDINGS);
    assert.equal(summary.openCount, 2);
    for (const frame of [viEs08, enEs08]) {
      assert.ok(frame.includes('data-discrepancy-summary="open"><dd class="hl-doc-summary-val">02</dd>'));
    }
  }],

  ['10. DR-001 verifies LT-103 (ES-01 vs ES-02, For Clarification)', () => {
    for (const frame of [viEs08, enEs08]) {
      const card = extractFindingCard(frame, 'DR-001');
      assert.ok(card.includes('LT-103'));
      assert.ok(card.includes('ES-01'));
      assert.ok(card.includes('ES-02'));
      assert.ok(card.includes('data-review-status="For Clarification"'));
    }
  }],

  ['11. DR-002 verifies PT-101 / PT101_PV (ES-04 0–10 bar vs ES-03 0–16 bar, For Clarification)', () => {
    for (const frame of [viEs08, enEs08]) {
      const card = extractFindingCard(frame, 'DR-002');
      assert.ok(card.includes('PT-101'));
      assert.ok(card.includes('PT101_PV'));
      assert.ok(card.includes('ES-04'));
      assert.ok(card.includes('ES-03'));
      assert.ok(card.includes('0–10 bar'));
      assert.ok(card.includes('0–16 bar'));
      assert.ok(card.includes('data-review-status="For Clarification"'));
    }
  }],

  ['12. DR-003 verifies XV-104 / XV104_CLOSED_FB (ES-01 vs ES-03, For Clarification)', () => {
    for (const frame of [viEs08, enEs08]) {
      const card = extractFindingCard(frame, 'DR-003');
      assert.ok(card.includes('XV-104'));
      assert.ok(card.includes('XV104_CLOSED_FB'));
      assert.ok(card.includes('ES-01'));
      assert.ok(card.includes('ES-03'));
      assert.ok(card.includes('data-review-status="For Clarification"'));
    }
  }],

  ['13. DR-004 verifies cable reference mismatch (CBL-PT101-01 vs CBL-PT101-02, Open)', () => {
    for (const frame of [viEs08, enEs08]) {
      const card = extractFindingCard(frame, 'DR-004');
      assert.ok(card.includes('PT-101'));
      assert.ok(card.includes('ES-05'));
      assert.ok(card.includes('ES-06'));
      assert.ok(card.includes('CBL-PT101-01'));
      assert.ok(card.includes('CBL-PT101-02'));
      assert.ok(card.includes('data-review-status="Open"'));
    }
  }],

  ['14. DR-005 verifies FT-102 / FT102_PV missing ES-01 reference (Open)', () => {
    for (const frame of [viEs08, enEs08]) {
      const card = extractFindingCard(frame, 'DR-005');
      assert.ok(card.includes('FT-102'));
      assert.ok(card.includes('FT102_PV'));
      assert.ok(card.includes('ES-03'));
      assert.ok(card.includes('ES-01'));
      assert.ok(card.includes('HL-DEMO-WTP-001-PID-001'));
      assert.ok(card.includes('data-review-status="Open"'));
    }
  }],

  ['15. Source document references match AS_RECEIVED_FINDINGS accurately', () => {
    for (const f of AS_RECEIVED_FINDINGS) {
      for (const frame of [viEs08, enEs08]) {
        const card = extractFindingCard(frame, f.findingId);
        const srcBox = card.match(/data-comparison-side="source"[\s\S]*?<\/div>/)?.[0] ?? '';
        assert.ok(srcBox.includes(f.sourceDocumentId), `Missing sourceDoc ${f.sourceDocumentId} in ${f.findingId}`);
      }
    }
  }],

  ['16. Comparison document references match AS_RECEIVED_FINDINGS accurately', () => {
    for (const f of AS_RECEIVED_FINDINGS) {
      for (const frame of [viEs08, enEs08]) {
        const card = extractFindingCard(frame, f.findingId);
        const cmpBox = card.match(/data-comparison-side="comparison"[\s\S]*?<\/div>/)?.[0] ?? '';
        assert.ok(cmpBox.includes(f.comparisonDocumentId), `Missing comparisonDoc ${f.comparisonDocumentId} in ${f.findingId}`);
      }
    }
  }],

  ['17. Observation text matches AS_RECEIVED_FINDINGS in both VI and EN', () => {
    for (const f of AS_RECEIVED_FINDINGS) {
      assert.ok(viEs08.includes(escapeHtml(f.observation.vi)), `Missing VI observation for ${f.findingId}`);
      assert.ok(enEs08.includes(escapeHtml(f.observation.en)), `Missing EN observation for ${f.findingId}`);
    }
  }],

  ['18. Potential engineering impact matches AS_RECEIVED_FINDINGS in both VI and EN', () => {
    for (const f of AS_RECEIVED_FINDINGS) {
      assert.ok(viEs08.includes(escapeHtml(f.potentialImpact.vi)), `Missing VI impact for ${f.findingId}`);
      assert.ok(enEs08.includes(escapeHtml(f.potentialImpact.en)), `Missing EN impact for ${f.findingId}`);
    }
  }],

  ['19. Recommended action matches AS_RECEIVED_FINDINGS in both VI and EN', () => {
    for (const f of AS_RECEIVED_FINDINGS) {
      assert.ok(viEs08.includes(escapeHtml(f.recommendedAction.vi)), `Missing VI action for ${f.findingId}`);
      assert.ok(enEs08.includes(escapeHtml(f.recommendedAction.en)), `Missing EN action for ${f.findingId}`);
    }
  }],

  ['20. Initial statuses and localized VI comparison values render without leaking R01 resolution', () => {
    assert.ok(viEs08.includes('Cần làm rõ') && viEs08.includes('Đang mở'));
    assert.ok(enEs08.includes('For Clarification') && enEs08.includes('Open'));
    assert.ok(!viEs08.includes('Resolved in Illustrative Revision'));
    assert.ok(!enEs08.includes('Resolved in Illustrative Revision'));
    assert.ok(!viEs08.includes('present on P&amp;ID'));
    assert.ok(!viEs08.includes('missing from Instrument Index'));
    assert.ok(!viEs08.includes('required in interface basis'));
    assert.ok(!viEs08.includes('missing from I/O List'));
    assert.equal(localizeComparisonValue('LT-103 present on P&ID', 'vi'), 'LT-103 có trên P&ID đầu vào');
    assert.equal(localizeComparisonValue('0–10 bar', 'vi'), '0–10 bar');
  }],

  ['21. Zero fabricated severity, priority, risk score, owners, or due dates', () => {
    const forbidden = /\b(Critical|Major|Minor|Severity|Priority|Risk\s*score|Due\s*date|Owner\s*:|Assignee|Correct|Incorrect)\b/i;
    for (const frame of [viEs08, enEs08]) {
      assert.ok(!forbidden.test(stripTags(frame)), 'Found fabricated severity/owner/judgment in ES-08');
    }
  }],

  ['22. Zero fabricated approvals, certifications, or client sign-off claims', () => {
    const forbidden = /\b(Approved|Certified|Client sign-off|Verified savings|Guaranteed accuracy|Signed off|Issued for Construction)\b/i;
    for (const frame of [viEs08, enEs08]) {
      assert.ok(!forbidden.test(stripTags(frame)), 'Found fabricated approval claim in ES-08');
    }
  }],

  ['23. Zero internal variable names leaked into visible ES-08 text', () => {
    const internals = [
      'AS_RECEIVED_SAMPLE',
      'AS_RECEIVED_FINDINGS',
      'RECONCILED_SAMPLE_R01',
      'RECONCILED_FINDINGS_R01',
    ];
    for (const frame of [viEs08, enEs08]) {
      const text = stripTags(frame);
      for (const name of internals) {
        assert.ok(!text.includes(name), `Internal variable ${name} leaked into ES-08`);
      }
    }
    // Also check ES-08 register scope description override
    const viRegText = stripTags(viMain.match(/<li id="register-es-08"[\s\S]*?<article class="hl-doc-frame"/)?.[0] ?? '');
    const enRegText = stripTags(enMain.match(/<li id="register-es-08"[\s\S]*?<article class="hl-doc-frame"/)?.[0] ?? '');
    for (const name of internals) {
      assert.ok(!viRegText.includes(name), `Internal variable ${name} leaked into VI ES-08 scope`);
      assert.ok(!enRegText.includes(name), `Internal variable ${name} leaked into EN ES-08 scope`);
    }
  }],

  ['24. DR-002 includes Review Spotlight link (#sample-review) and dynamic 12 mA summary', () => {
    const viDr002 = extractFindingCard(viEs08, 'DR-002');
    const enDr002 = extractFindingCard(enEs08, 'DR-002');
    assert.ok(viDr002.includes('href="#sample-review"'));
    assert.ok(viDr002.includes('Xem ví dụ phân tích sai lệch dải đo'));
    assert.ok(enDr002.includes('href="#sample-review"'));
    assert.ok(enDr002.includes('View the Range Discrepancy Example'));
    for (const card of [viDr002, enDr002]) {
      assert.ok(card.includes('data-dr002-example="true"'));
      assert.ok(card.includes('12.00 mA'));
      assert.ok(card.includes('5.00 bar'));
      assert.ok(card.includes('8.00 bar'));
      assert.ok(card.includes('3.00 bar'));
    }
  }],

  ['25. ES-08 RFQ quote CTA renders exact copy and resolves via resolveRfqQueryPrefill', () => {
    for (const [frame, lang, label] of [
      [viEs08, 'vi', 'Yêu cầu rà soát hồ sơ I&amp;C'],
      [enEs08, 'en', 'Request an I&amp;C Document Review'],
    ] as const) {
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m, `Missing RFQ CTA in ES-08 ${lang}`);
      const href = m[1].replace(/&amp;/g, '&');
      assert.equal(href, `/${lang}/?service=engineering-outsourcing&intent=quote#contact`);
      assert.ok(frame.includes(label));
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, 'engineering-outsourcing');
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['26. Total of 18 document RFQ links across ES-01..ES-09 in VI and EN resolve validly', () => {
    let totalValid = 0;
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      for (const docId of ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08', 'ES-09']) {
        const frame = extractFrame(main, docId);
        const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
        assert.ok(m, `Missing CTA in ${lang} ${docId}`);
        const href = m[1].replace(/&amp;/g, '&');
        const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
        assert.ok(prefill);
        assert.equal(prefill.intent, docId === 'ES-09' ? 'consultation' : 'quote');
        totalValid += 1;
      }
    }
    assert.equal(totalValid, 18);
  }],

  ['27. Register preserves exactly 9 total sample documents (ES-01..ES-09)', () => {
    assert.equal(SAMPLE_DOCUMENTS.length, 9);
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
    }
  }],

  ['28. Register renders all 9 detailed EngineeringDocumentFrame previews (ES-01..ES-09)', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<article class="hl-doc-frame"/g) ?? []).length, 9);
      for (const id of ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08', 'ES-09']) {
        assert.ok(main.includes(`data-document-id="${id}"`), `Missing preview ${id}`);
      }
    }
  }],

  ['29. ES-09 now renders detailed preview with zero summary-only entries', () => {
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('data-document-id="ES-09"'));
      assert.equal((main.match(/class="hl-samples-reg-note"/g) ?? []).length, 0);
    }
  }],

  ['30. ES-01..ES-07 previews and ES-05 Loop Diagram readability CSS remain intact', () => {
    for (const main of [viMain, enMain]) {
      for (const id of ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07']) {
        assert.ok(main.includes(`data-document-id="${id}"`));
      }
      assert.ok(main.includes('viewBox="0 0 1000 326"'));
      assert.ok(main.includes('viewBox="0 0 360 720"'));
    }
    assert.ok(cssText.includes('@container loop-diagram (min-width: 720px)'));
    assert.ok(cssText.includes('.hl-dr-status--clarification'));
    assert.ok(cssText.includes('.hl-dr-status--open'));
    assert.ok(!/overflow-x\s*:\s*hidden/i.test(cssText));
    assert.ok(!/overflow-x\s*:\s*clip/i.test(cssText));
  }],

  ['31. Zero duplicate HTML or SVG IDs and zero broken internal hash links across VI and EN pages', () => {
    for (const [lang, html] of [['vi', viHtml], ['en', enHtml]] as const) {
      const ids = extractIds(html);
      const seen = new Set<string>();
      const dupes: string[] = [];
      for (const id of ids) {
        if (seen.has(id)) dupes.push(id);
        seen.add(id);
      }
      assert.deepEqual(dupes, [], `Duplicate IDs in ${lang}: ${dupes.join(', ')}`);
      const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
      for (const target of hrefs) {
        assert.ok(seen.has(target), `Broken hash link #${target} in ${lang}`);
      }
    }
  }],

  ['32. Semantic discrepancy table uses caption, thead, tbody, and th scope="col"', () => {
    for (const frame of [viEs08, enEs08]) {
      const table = frame.match(/<table class="hl-doc-table hl-doc-table--discrepancy">[\s\S]*?<\/table>/)?.[0] ?? '';
      assert.ok(table.includes('<caption class="hl-doc-sr-only">'));
      assert.ok(table.includes('<thead>'));
      assert.ok(table.includes('<tbody>'));
      assert.equal((table.match(/<th scope="col"/g) ?? []).length, 6);
      assert.ok(!/<th\b(?![^>]*scope=)/i.test(table));
    }
  }],

  ['33. Exactly 9 native <details>/<summary> blocks preserved with no nested <details>', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/<details\b/g) ?? []).length, 9);
      assert.ok(!/<details class="hl-samples-reg-details"[^>]*\bopen\b/.test(main));
    }
    for (const frame of [viEs08, enEs08]) {
      assert.ok(!frame.includes('<details'));
    }
  }],

  ['34. Zero client-side dataset added, zero GA4, noindex,follow kept, anchors preserved', () => {
    assert.ok(!/document\.querySelector|fetch\(/i.test(viEs08));
    for (const html of [viHtml, enHtml]) {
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
    // Custom dynamic SSR test (proves zero hardcoded statistics)
    const customHtml = renderToStaticMarkup(
      React.createElement(SampleDiscrepancyRegister, {
        lang: 'en',
        document: es08Doc,
        project: SAMPLE_PROJECT,
        allDocuments: SAMPLE_DOCUMENTS,
        dataset: AS_RECEIVED_SAMPLE,
        findings: AS_RECEIVED_FINDINGS.slice(0, 2),
      })
    );
    assert.ok(customHtml.includes('data-discrepancy-summary="findings"><dd class="hl-doc-summary-val">02</dd>'));
    assert.ok(customHtml.includes('data-discrepancy-summary="clarification"><dd class="hl-doc-summary-val">02</dd>'));
    assert.ok(customHtml.includes('data-discrepancy-summary="open"><dd class="hl-doc-summary-val">00</dd>'));
  }],

  ['35. Original Phase 12L.1 dataset invariants remain completely unchanged', () => {
    assert.equal(SAMPLE_DOCUMENTS.length, 9);
    assert.equal(INSTRUMENT_RECORDS.length, 4);
    assert.equal(IO_SIGNAL_RECORDS.length, 6);
    assert.equal(INSTRUMENT_DATASHEETS.length, 1);
    assert.equal(CABLE_RECORDS.length, 5);
    assert.equal(JUNCTION_BOX_RECORDS.length, 6);
    assert.equal(AS_RECEIVED_FINDINGS.length, 5);
    assert.equal(AS_RECEIVED_SAMPLE.instruments.length, 3);
    assert.equal(AS_RECEIVED_SAMPLE.signals.length, 5);
    assert.ok(SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-08')!.description.en.includes('AS_RECEIVED_SAMPLE'));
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

console.log(`\nEngineering samples Phase 12L.3C.1 discrepancy register checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
