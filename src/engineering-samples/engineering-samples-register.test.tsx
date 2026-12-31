import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  SampleDocumentRegister,
  registerItemId,
} from '../components/engineering-samples/SampleDocumentRegister.tsx';
import {
  CABLE_RECORDS,
  INSTRUMENT_RECORDS,
  PT101_LOOP_REFERENCE,
  SAMPLE_DOCUMENTS,
} from './index.ts';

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
  const regex = /\bid="([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);

const tests: Array<[string, () => void]> = [
  ['01. Renders all 9 document register records in VI', () => {
    assert.equal(SAMPLE_DOCUMENTS.length, 9);
    for (const doc of SAMPLE_DOCUMENTS) {
      assert.ok(viMain.includes(`id="${registerItemId(doc.id)}"`), `Missing VI anchor for ${doc.id}`);
      assert.ok(viMain.includes(escapeHtml(doc.title.vi)), `Missing VI title for ${doc.id}`);
      assert.ok(viMain.includes(doc.documentNumber), `Missing VI doc number for ${doc.id}`);
    }
  }],

  ['02. Renders all 9 document register records in EN', () => {
    for (const doc of SAMPLE_DOCUMENTS) {
      assert.ok(enMain.includes(`id="${registerItemId(doc.id)}"`), `Missing EN anchor for ${doc.id}`);
      assert.ok(enMain.includes(escapeHtml(doc.title.en)), `Missing EN title for ${doc.id}`);
      assert.ok(enMain.includes(doc.documentNumber), `Missing EN doc number for ${doc.id}`);
    }
  }],

  ['03. All 9 document IDs and register anchors are unique', () => {
    const ids = SAMPLE_DOCUMENTS.map((d) => d.id);
    assert.equal(new Set(ids).size, 9);
    const anchors = SAMPLE_DOCUMENTS.map((d) => registerItemId(d.id));
    assert.equal(new Set(anchors).size, 9);
  }],

  ['04. Revision R01 displayed accurately without Approved status claims', () => {
    for (const doc of SAMPLE_DOCUMENTS) {
      assert.equal(doc.revision, 'R01');
    }
    assert.equal((viMain.match(/class="hl-samples-reg-rev">R01</g) ?? []).length, 9);
    assert.equal((enMain.match(/class="hl-samples-reg-rev">R01</g) ?? []).length, 9);
    assert.ok(!/\bApproved\b/i.test(viMain));
    assert.ok(!/\bApproved\b/i.test(enMain));
  }],

  ['05. Expandable native <details>/<summary> scope blocks work without JS', () => {
    assert.equal((viMain.match(/<details class="hl-samples-reg-details">/g) ?? []).length, 9);
    assert.equal((enMain.match(/<details class="hl-samples-reg-details">/g) ?? []).length, 9);
    assert.ok(viMain.includes('Xem phạm vi'));
    assert.ok(enMain.includes('View Scope'));
    for (const doc of SAMPLE_DOCUMENTS) {
      assert.ok(viMain.includes(escapeHtml(doc.purpose.vi)));
      assert.ok(enMain.includes(escapeHtml(doc.purpose.en)));
      if (doc.id === 'ES-04') {
        assert.ok(
          viMain.includes(
            'Bản xem trước phiếu thông số PT-101 gồm thông tin thiết bị, dải đo, giao diện tín hiệu, tham chiếu hồ sơ và ví dụ quy đổi tuyến tính.'
          )
        );
        assert.ok(
          enMain.includes(
            'This PT-101 datasheet preview covers instrument identification, measurement range, signal interfaces, related document references and a linear scaling example.'
          )
        );
      } else if (doc.id === 'ES-08') {
        assert.ok(
          viMain.includes(
            'Danh mục minh họa các sai lệch được ghi nhận trong quá trình đối chiếu bộ hồ sơ đầu vào, kèm tham chiếu tài liệu và đề xuất xử lý.'
          )
        );
        assert.ok(
          enMain.includes(
            'An illustrative register of discrepancies identified during the initial document review, including document references and recommended actions.'
          )
        );
      } else {
        assert.ok(viMain.includes(escapeHtml(doc.description.vi)));
        assert.ok(enMain.includes(escapeHtml(doc.description.en)));
      }
    }
  }],

  ['06. Zero fake download, CSV, PDF, empty href, or javascript: links', () => {
    for (const main of [viMain, enMain]) {
      assert.equal((main.match(/\bdownload=/gi) || []).length, 4);
      assert.ok(!/href=""/i.test(main));
      assert.ok(!/href="#"/i.test(main));
      assert.ok(!/javascript:/i.test(main));
      assert.ok(!/coming soon/i.test(main));
      assert.ok(!/export\s+(csv|pdf)/i.test(main));
    }
  }],

  ['07. Every internal #fragment link resolves to an existing DOM ID on the page', () => {
    for (const [lang, html] of [['vi', viHtml], ['en', enHtml]] as const) {
      const idSet = new Set(extractIds(html));
      const main = extractMain(html);
      const fragMatches = [...main.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
      assert.ok(fragMatches.length > 0, `Expected internal anchor links in ${lang}`);
      for (const target of fragMatches) {
        assert.ok(idSet.has(target), `Broken internal anchor #${target} in ${lang}`);
      }
    }
  }],

  ['08. Hero primary CTA targets #sample-documents', () => {
    assert.ok(viMain.includes('href="#sample-documents"'));
    assert.ok(enMain.includes('href="#sample-documents"'));
    assert.ok(viMain.includes('id="sample-documents"'));
    assert.ok(enMain.includes('id="sample-documents"'));
  }],

  ['09. Zero duplicate DOM IDs across full VI and EN pages', () => {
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

  ['10. Traceability section renders PT-101 references and calculator links cleanly', () => {
    const pt101Cables = CABLE_RECORDS.filter((c) => c.associatedInstrumentTags.includes('PT-101')).map(
      (c) => c.cableId
    );
    for (const [lang, main] of [['vi', viMain], ['en', enMain]] as const) {
      assert.ok(main.includes('id="sample-traceability"'));
      assert.ok(main.includes(PT101_LOOP_REFERENCE.signalId));
      assert.ok(main.includes(PT101_LOOP_REFERENCE.channelReference));
      assert.ok(main.includes(PT101_LOOP_REFERENCE.junctionBoxId));
      assert.ok(main.includes(PT101_LOOP_REFERENCE.hmiDisplayReference));
      for (const cid of pt101Cables) {
        assert.ok(main.includes(cid), `Missing cable ${cid} in ${lang} traceability`);
      }
      assert.ok(main.includes(`href="/${lang}/tools/4-20ma-loop-scaling/"`));
    }
  }],

  ['11. SampleDocumentRegister SSRs dynamically from passed dataset props', () => {
    const subset = SAMPLE_DOCUMENTS.slice(0, 2);
    const html = renderToStaticMarkup(
      React.createElement(SampleDocumentRegister, {
        lang: 'en',
        documents: subset,
        instruments: INSTRUMENT_RECORDS,
      })
    );
    assert.equal((html.match(/<li id="register-/g) ?? []).length, 2);
    assert.ok(html.includes(subset[0].documentNumber));
    assert.ok(!html.includes(SAMPLE_DOCUMENTS[8].documentNumber));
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

console.log(`\nEngineering samples Document Register checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
