import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getCommercialEngagementCards } from '../components/engineering-samples/SampleCommercialCta.tsx';
import {
  SampleReviewSpotlight,
  computeDr002ComparisonModel,
} from '../components/engineering-samples/SampleReviewSpotlight.tsx';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  RECONCILED_SAMPLE_R01,
} from './index.ts';

const ROOT = process.cwd();
const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');

function extractMain(html: string): string {
  const match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(match, 'Missing <main> element');
  return match[1];
}

const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);

const snapshotBeforeAsReceived = JSON.stringify(AS_RECEIVED_SAMPLE);
const snapshotBeforeR01 = JSON.stringify(RECONCILED_SAMPLE_R01);
const dr002Model = computeDr002ComparisonModel(AS_RECEIVED_SAMPLE, AS_RECEIVED_FINDINGS, 12);

const tests: Array<[string, () => void]> = [
  ['01. DR-002 exists in AS_RECEIVED_FINDINGS and targets PT-101', () => {
    assert.equal(dr002Model.finding.findingId, 'DR-002');
    assert.equal(dr002Model.tag, 'PT-101');
    assert.equal(dr002Model.signalStandard, '4–20 mA');
  }],

  ['02. AS_RECEIVED Datasheet range is 0–10 bar and I/O List range is 0–16 bar', () => {
    assert.equal(dr002Model.datasheetRange.lower, 0);
    assert.equal(dr002Model.datasheetRange.upper, 10);
    assert.equal(dr002Model.datasheetRange.unit, 'bar');
    assert.equal(dr002Model.ioListRange.lower, 0);
    assert.equal(dr002Model.ioListRange.upper, 16);
    assert.equal(dr002Model.ioListRange.unit, 'bar');
  }],

  ['03. Dynamic scaling calculation at 12 mA yields PV A = 5 bar, PV B = 8 bar, diff = 3 bar', () => {
    assert.equal(dr002Model.testCurrentMa, 12);
    assert.equal(dr002Model.caseAPv, 5);
    assert.equal(dr002Model.caseBPv, 8);
    assert.equal(dr002Model.absoluteDifference, 3);
    for (const main of [viMain, enMain]) {
      assert.ok(main.includes('12.00 mA'));
      assert.ok(main.includes('0–10 bar'));
      assert.ok(main.includes('0–16 bar'));
      assert.ok(main.includes('PV = 5.00 bar'));
      assert.ok(main.includes('PV = 8.00 bar'));
      assert.ok(main.includes('3.00 bar'));
    }
  }],

  ['04. Scaling calculation is strictly dynamic (not hardcoded) when input current changes', () => {
    const at20 = computeDr002ComparisonModel(AS_RECEIVED_SAMPLE, AS_RECEIVED_FINDINGS, 20);
    assert.equal(at20.caseAPv, 10);
    assert.equal(at20.caseBPv, 16);
    assert.equal(at20.absoluteDifference, 6);

    const rendered = renderToStaticMarkup(
      React.createElement(SampleReviewSpotlight, { lang: 'en', model: at20 })
    );
    assert.ok(rendered.includes('20.00 mA'));
    assert.ok(rendered.includes('PV = 10.00 bar'));
    assert.ok(rendered.includes('PV = 16.00 bar'));
    assert.ok(rendered.includes('6.00 bar'));
  }],

  ['05. Neither AS_RECEIVED_SAMPLE nor RECONCILED_SAMPLE_R01 is mutated', () => {
    assert.equal(JSON.stringify(AS_RECEIVED_SAMPLE), snapshotBeforeAsReceived);
    assert.equal(JSON.stringify(RECONCILED_SAMPLE_R01), snapshotBeforeR01);
    const r01Sig = RECONCILED_SAMPLE_R01.signals.find((s) => s.signalId === 'PT101_PV');
    assert.ok(r01Sig?.engineeringRange);
    assert.equal(r01Sig.engineeringRange.upper, 10);
  }],

  ['06. Review section displays neutral amber mismatch label + icon and 3 recommendations', () => {
    assert.ok(viMain.includes('SAI LỆCH'));
    assert.ok(viMain.includes('Ghi nhận'));
    assert.ok(viMain.includes('Ảnh hưởng tiềm ẩn'));
    assert.ok(viMain.includes('Đề xuất'));
    assert.ok(enMain.includes('DIFFERS'));
    assert.ok(enMain.includes('Observation'));
    assert.ok(enMain.includes('Potential Impact'));
    assert.ok(enMain.includes('Recommended Action'));
  }],

  ['07. Commercial engagement section renders exactly 3 equal-structure cards in VI and EN', () => {
    const viCards = getCommercialEngagementCards('vi');
    const enCards = getCommercialEngagementCards('en');
    assert.equal(viCards.length, 3);
    assert.equal(enCards.length, 3);
    assert.equal((viMain.match(/class="hl-samples-eng-card"/g) ?? []).length, 3);
    assert.equal((enMain.match(/class="hl-samples-eng-card"/g) ?? []).length, 3);
    for (let i = 0; i < 3; i++) {
      assert.equal(viCards[i].scope.length, enCards[i].scope.length);
    }
  }],

  ['08. All RFQ links on VI/EN pages pass resolveRfqQueryPrefill() allowlist validation', () => {
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      const hrefs = [...main.matchAll(/href="(\/(vi|en)\/\?[^"#]+#contact)"/g)].map((m) =>
        m[1].replace(/&amp;/g, '&')
      );
      assert.ok(hrefs.length >= 6, `Expected >=6 RFQ links on ${lang}, found ${hrefs.length}`);
      for (const href of hrefs) {
        assert.ok(href.startsWith(`/${lang}/?`), `Cross-language RFQ link ${href} on ${lang}`);
        const qIndex = href.indexOf('?');
        const hIndex = href.indexOf('#');
        const search = href.slice(qIndex, hIndex);
        const prefill = resolveRfqQueryPrefill(search, lang);
        assert.ok(prefill !== null, `RFQ link failed resolveRfqQueryPrefill: ${href}`);
        assert.ok(prefill.intent !== null, `Missing intent on RFQ link: ${href}`);
        assert.ok(prefill.messageTemplate !== null, `Missing template on RFQ link: ${href}`);
      }
    }
  }],

  ['09. Final RFQ Strip includes privacy notice in VI and EN with zero form/upload additions', () => {
    assert.ok(
      viMain.includes(
        'Bạn có thể bắt đầu bằng thông tin sơ bộ. Vui lòng không gửi tài liệu mật hoặc thông tin truy cập qua biểu mẫu công khai.'
      )
    );
    assert.ok(
      enMain.includes(
        'Preliminary information is sufficient to start a discussion. Please do not submit confidential documents or access credentials through the public form.'
      )
    );
    assert.ok(!/<form\b/i.test(viMain));
    assert.ok(!/<form\b/i.test(enMain));
    assert.ok(!/type="file"/i.test(viMain));
    assert.ok(!/type="file"/i.test(enMain));
  }],

  ['10. VI/EN commercial copy parity and no unverified pricing/free/SLA claims', () => {
    const forbidden = /\b(free audit|miễn phí|guaranteed sla|24\/7 sla)\b|\$\d+/i;
    assert.ok(!forbidden.test(viMain));
    assert.ok(!forbidden.test(enMain));
    assert.ok(viMain.includes('id="sample-enquiry"'));
    assert.ok(enMain.includes('id="sample-enquiry"'));
    assert.ok(viMain.includes('id="sample-review"'));
    assert.ok(enMain.includes('id="sample-review"'));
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

console.log(`\nEngineering samples Review & Commercial checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
