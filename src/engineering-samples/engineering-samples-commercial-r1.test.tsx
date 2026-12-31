import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { resolveLanguageSwitchHref } from '../navigation/navigation-links.ts';
import { resolveRfqQueryPrefill } from '../utils/contactForm.ts';
import {
  AS_RECEIVED_FINDINGS,
  EQUIPMENT_RECORDS,
  INSTRUMENT_DATASHEETS,
  INSTRUMENT_RECORDS,
  IO_SIGNAL_RECORDS,
  PT101_DATASHEET,
  SAMPLE_DOCUMENTS,
  computeIoSummary,
  computeLinearScalingPoints,
} from './index.ts';

const ROOT = process.cwd();
const viHtml = fs.readFileSync(path.join(ROOT, 'vi/engineering-samples/index.html'), 'utf-8');
const enHtml = fs.readFileSync(path.join(ROOT, 'en/engineering-samples/index.html'), 'utf-8');

function extractMain(html: string): string {
  const match = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(match, 'Missing <main>');
  return match[1];
}

function extractFrame(main: string, docId: string): string {
  const re = new RegExp(`<article class="hl-doc-frame" data-document-id="${docId}"[\\s\\S]*?</article>`);
  const match = main.match(re);
  assert.ok(match, `Missing frame for ${docId}`);
  return match[0];
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

function parsePathSegments(d: string): Array<{ x1: number; y1: number; x2: number; y2: number }> {
  const nums = [...d.matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
  }));
  const segs: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  for (let i = 0; i < nums.length - 1; i += 1) {
    segs.push({ x1: nums[i].x, y1: nums[i].y, x2: nums[i + 1].x, y2: nums[i + 1].y });
  }
  return segs;
}

const viMain = extractMain(viHtml);
const enMain = extractMain(enHtml);
const viEs01 = extractFrame(viMain, 'ES-01');
const enEs01 = extractFrame(enMain, 'ES-01');
const viEs02 = extractFrame(viMain, 'ES-02');
const enEs02 = extractFrame(enMain, 'ES-02');
const viEs03 = extractFrame(viMain, 'ES-03');
const enEs03 = extractFrame(enMain, 'ES-03');
const viEs04 = extractFrame(viMain, 'ES-04');
const enEs04 = extractFrame(enMain, 'ES-04');

const INTERNAL_IDENTIFIERS = [
  'AS_RECEIVED_SAMPLE',
  'RECONCILED_SAMPLE_R01',
  'PT101_DATASHEET',
  'IO_SIGNAL_RECORDS',
  'INSTRUMENT_RECORDS',
];

const EXPECTED_ES04_SCOPE = {
  vi: 'Bản xem trước phiếu thông số PT-101 gồm thông tin thiết bị, dải đo, giao diện tín hiệu, tham chiếu hồ sơ và ví dụ quy đổi tuyến tính.',
  en: 'This PT-101 datasheet preview covers instrument identification, measurement range, signal interfaces, related document references and a linear scaling example.',
};

const tests: Array<[string, () => void]> = [
  ['01. ES-01 keeps exactly 4 instrument tags', () => {
    for (const frame of [viEs01, enEs01]) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      assert.equal((svg.match(/<circle\s+cx="[^"]+"\s+cy="184"/g) ?? []).length, 4);
      for (const inst of INSTRUMENT_RECORDS) {
        assert.ok(svg.includes(`>${inst.tag}<`), `Missing ${inst.tag}`);
      }
    }
  }],

  ['02. ES-01 keeps exactly 2 process equipment nodes (TK-101, P-101)', () => {
    for (const frame of [viEs01, enEs01]) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      assert.ok(svg.includes('>TK-101<') && svg.includes('>P-101<'));
      assert.equal((svg.match(/stroke="#0F2420" stroke-width="1\.5"/g) ?? []).length, 2);
    }
  }],

  ['03. ES-01 keeps exact 5 verified relationships', () => {
    for (const frame of [viEs01, enEs01]) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      const pairs = [...svg.matchAll(/data-link-from="([^"]+)"[^>]*data-link-to="([^"]+)"/g)].map(
        (m) => `${m[1]}->${m[2]}`
      );
      assert.deepEqual(
        new Set(pairs),
        new Set(['LT-103->TK-101', 'XV-104->TK-101', 'XV-104->P-101', 'PT-101->P-101', 'FT-102->P-101'])
      );
    }
  }],

  ['04. ES-01 SVG keeps 5 distinct connector laneY and distinct attachX ports', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      const lanes = [...svg.matchAll(/data-lane-y="([^"]+)"/g)].map((m) => Number(m[1]));
      assert.equal(lanes.length, 5, `Expected 5 lanes in ${lang}`);
      assert.equal(new Set(lanes).size, 5, `Duplicate lane in ${lang}`);
      const ports = new Map<string, Set<number>>();
      for (const m of svg.matchAll(/data-link-to="([^"]+)"[^>]*data-attach-x="([^"]+)"/g)) {
        const s = ports.get(m[1]) ?? new Set<number>();
        s.add(Number(m[2]));
        ports.set(m[1], s);
      }
      assert.equal(ports.get('TK-101')?.size, 2);
      assert.equal(ports.get('P-101')?.size, 3);
    }
  }],

  ['05. NO connector segment intersects equipment or tag band label bounding boxes (VI & EN)', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      const svg = frame.match(/<svg class="hl-pid-svg"[\s\S]*?<\/svg>/)?.[0] ?? '';
      // Ensure NO white mask rectangle is used to hide a crossing line
      assert.ok(!/<rect[^>]*fill="#FFFFFF"[^>]*y="1[3-6]\d"/.test(svg), `Unexpected white masking rect in ${lang}`);
      const equipY = Number(svg.match(/data-band-label="equipment"[^>]*y="(\d+)"/)?.[1] ?? '0');
      const tagsY = Number(svg.match(/data-band-label="tags"[^>]*y="(\d+)"/)?.[1] ?? '0');
      const boxes = [
        { name: 'equipment', xMin: 120, xMax: 720, yMin: equipY - 10, yMax: equipY + 3 },
        { name: 'tags', xMin: 180, xMax: 660, yMin: tagsY - 10, yMax: tagsY + 3 },
      ];
      const ds = [...svg.matchAll(/data-link-from="[^"]+"[^>]*d="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(ds.length, 5);
      for (const d of ds) {
        for (const seg of parsePathSegments(d)) {
          const sxMin = Math.min(seg.x1, seg.x2);
          const sxMax = Math.max(seg.x1, seg.x2);
          const syMin = Math.min(seg.y1, seg.y2);
          const syMax = Math.max(seg.y1, seg.y2);
          for (const box of boxes) {
            const xOverlap = sxMin <= box.xMax && sxMax >= box.xMin;
            const yOverlap = syMin <= box.yMax && syMax >= box.yMin;
            assert.ok(
              !(xOverlap && yOverlap),
              `Connector intersects ${box.name} label box in ${lang}: seg(${sxMin}..${sxMax}, ${syMin}..${syMax}) vs box(${box.yMin}..${box.yMax})`
            );
          }
        }
      }
    }
  }],

  ['06. ES-01 SVG keeps accessible title and description in VI & EN', () => {
    for (const [lang, frame] of [['vi', viEs01], ['en', enEs01]] as const) {
      assert.ok(frame.includes(`<title id="hl-pid-svg-title-es-01-${lang}">`));
      assert.ok(frame.includes(`<desc id="hl-pid-svg-desc-es-01-${lang}">`));
      assert.ok(frame.includes(`aria-labelledby="hl-pid-svg-title-es-01-${lang} hl-pid-svg-desc-es-01-${lang}"`));
    }
  }],

  ['07. ES-04 preview scope matches approved VI copy without claiming A-F', () => {
    const es04Item = viMain.match(/<li id="register-es-04"[\s\S]*?<article class="hl-doc-frame"/)?.[0] ?? '';
    assert.ok(es04Item.includes(EXPECTED_ES04_SCOPE.vi));
    assert.ok(!es04Item.includes('6 nhóm A–F'));
  }],

  ['08. ES-04 preview scope matches approved EN copy without claiming A-F', () => {
    const es04Item = enMain.match(/<li id="register-es-04"[\s\S]*?<article class="hl-doc-frame"/)?.[0] ?? '';
    assert.ok(es04Item.includes(EXPECTED_ES04_SCOPE.en));
    assert.ok(!es04Item.includes('groups A–F'));
  }],

  ['09. Underlying Phase 12L.1 datasheet dataset retains full A-F structure', () => {
    assert.deepEqual(
      PT101_DATASHEET.groups.map((g) => g.groupCode),
      ['A', 'B', 'C', 'D', 'E', 'F']
    );
    const sourceDoc = SAMPLE_DOCUMENTS.find((d) => d.id === 'ES-04')!;
    assert.ok(sourceDoc.description.vi.includes('6 nhóm A–F'));
    assert.ok(sourceDoc.description.en.includes('groups A–F'));
  }],

  ['10. Zero AS_RECEIVED_SAMPLE in visible text of ES-04 (VI & EN)', () => {
    for (const frame of [viEs04, enEs04]) {
      assert.ok(!stripTags(frame).includes('AS_RECEIVED_SAMPLE'));
    }
    assert.ok(
      stripTags(viEs04).includes(
        'Bảng quy đổi tuyến tính được tính từ giá trị cận dưới (LRV) và cận trên (URV) của dải đo PT-101 trong phiên bản hồ sơ minh họa R01.'
      )
    );
    assert.ok(
      stripTags(enEs04).includes(
        'The linear scaling values are calculated from the lower range value (LRV) and upper range value (URV) of PT-101 in sample revision R01.'
      )
    );
  }],

  ['11. Zero internal variable identifiers in visible text of ES-01..ES-04 (VI & EN)', () => {
    for (const [label, frame] of [
      ['vi-ES-01', viEs01],
      ['en-ES-01', enEs01],
      ['vi-ES-02', viEs02],
      ['en-ES-02', enEs02],
      ['vi-ES-03', viEs03],
      ['en-ES-03', enEs03],
      ['vi-ES-04', viEs04],
      ['en-ES-04', enEs04],
    ] as const) {
      const text = stripTags(frame);
      for (const id of INTERNAL_IDENTIFIERS) {
        assert.ok(!text.includes(id), `Internal identifier ${id} leaked into visible text of ${label}`);
      }
    }
  }],

  ['12. Engineering Outsourcing VI label standardized to "Dịch vụ kỹ thuật thuê ngoài"', () => {
    assert.ok(viMain.includes('href="/vi/services/engineering-outsourcing/" class="hl-samples-reg-servicelink">Dịch vụ kỹ thuật thuê ngoài</a>'));
  }],

  ['13. Engineering Outsourcing EN label stays "Engineering Outsourcing"', () => {
    assert.ok(enMain.includes('href="/en/services/engineering-outsourcing/" class="hl-samples-reg-servicelink">Engineering Outsourcing</a>'));
  }],

  ['14. Zero "BIM/CAD/E&I" inside SampleDocumentRegister rendered HTML (VI & EN)', () => {
    for (const main of [viMain, enMain]) {
      const register = main.match(/<section[^>]*id="sample-documents"[\s\S]*?<\/section>/)?.[0] ?? '';
      assert.ok(!/BIM\/CAD\/E&(?:amp;)?I/i.test(register), 'Found stale BIM/CAD/E&I label');
    }
  }],

  ['15. All 8 document RFQ destinations remain intact and resolve via resolveRfqQueryPrefill', () => {
    const cases: Array<[string, 'vi' | 'en', string]> = [
      [viEs01, 'vi', 'engineering-outsourcing'],
      [enEs01, 'en', 'engineering-outsourcing'],
      [viEs02, 'vi', 'engineering-outsourcing'],
      [enEs02, 'en', 'engineering-outsourcing'],
      [viEs03, 'vi', 'engineering-outsourcing'],
      [enEs03, 'en', 'engineering-outsourcing'],
      [viEs04, 'vi', 'instrumentation-control'],
      [enEs04, 'en', 'instrumentation-control'],
    ];
    for (const [frame, lang, service] of cases) {
      const m = frame.match(/href="([^"]+)" class="hl-doc-cta"/);
      assert.ok(m);
      const href = m[1].replace(/&amp;/g, '&');
      const prefill = resolveRfqQueryPrefill(href.slice(href.indexOf('?'), href.indexOf('#')), lang);
      assert.equal(prefill?.serviceKey, service);
      assert.equal(prefill?.intent, 'quote');
    }
  }],

  ['16. Exactly 8 detailed previews per language', () => {
    assert.equal((viMain.match(/<article class="hl-doc-frame"/g) ?? []).length, 8);
    assert.equal((enMain.match(/<article class="hl-doc-frame"/g) ?? []).length, 8);
  }],

  ['17. Exactly 9 sample documents in dataset and register', () => {
    assert.equal(SAMPLE_DOCUMENTS.length, 9);
    assert.equal((viMain.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
    assert.equal((enMain.match(/<li id="register-es-0[1-9]"/g) ?? []).length, 9);
  }],

  ['18. Exactly 4 instrument records in dataset', () => {
    assert.equal(INSTRUMENT_RECORDS.length, 4);
  }],

  ['19. Exactly 6 I/O signal records in dataset (AI=3, AO=0, DI=2, DO=1)', () => {
    assert.equal(IO_SIGNAL_RECORDS.length, 6);
    assert.deepEqual(computeIoSummary(IO_SIGNAL_RECORDS), { ai: 3, ao: 0, di: 2, do: 1, total: 6 });
    assert.equal(EQUIPMENT_RECORDS.length, 5);
    assert.equal(INSTRUMENT_DATASHEETS.length, 1);
  }],

  ['20. PT-101 scaling values remain exact (4/12/20 mA -> 0/5/10 bar)', () => {
    const pts = computeLinearScalingPoints(0, 10, 'bar', [4, 12, 20]);
    assert.deepEqual(
      pts.map((p) => [p.currentMa, p.percentSpan, p.engineeringValue]),
      [
        [4, 0, 0],
        [12, 50, 5],
        [20, 100, 10],
      ]
    );
    for (const frame of [viEs04, enEs04]) {
      assert.ok(frame.includes('4.00 mA') && frame.includes('0.00 bar'));
      assert.ok(frame.includes('12.00 mA') && frame.includes('5.00 bar'));
      assert.ok(frame.includes('20.00 mA') && frame.includes('10.00 bar'));
    }
  }],

  ['21. XV-104 multi-signal relationship remains exact in ES-03', () => {
    for (const frame of [viEs03, enEs03]) {
      const block = frame.match(/data-multi-signal-tag="XV-104"[\s\S]*?<\/ul>/)?.[0] ?? '';
      assert.ok(block.includes('XV104_OPEN_CMD') && block.includes('DO-01'));
      assert.ok(block.includes('XV104_OPEN_FB') && block.includes('DI-01'));
      assert.ok(block.includes('XV104_CLOSED_FB') && block.includes('DI-02'));
    }
  }],

  ['22. DR-002 illustrative discrepancy spotlight data remains intact', () => {
    const dr002 = AS_RECEIVED_FINDINGS.find((f) => f.findingId === 'DR-002');
    assert.ok(dr002);
    assert.ok(viMain.includes('DR-002') && enMain.includes('DR-002'));
    assert.ok(viMain.includes('8.00 bar') && enMain.includes('8.00 bar'));
    assert.ok(viMain.includes('3.00 bar') && enMain.includes('3.00 bar'));
  }],

  ['23. Phase 12L.2C-R1 language switch anchor preservation remains intact', () => {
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

console.log(`\nEngineering samples Phase 12L.3A-R1 checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
