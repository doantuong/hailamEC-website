import assert from 'node:assert/strict';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  detectReviewFindings,
  validateEngineeringSampleData,
} from './index.ts';
import type { EngineeringSampleDataset, ReviewFinding } from './types.ts';

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

function cloneFixture<T>(value: T): Mutable<T> {
  return JSON.parse(JSON.stringify(value)) as Mutable<T>;
}

const tests: Array<[string, () => void]> = [
  ['01. RECONCILED_SAMPLE_R01 passes validation with 0 errors and 0 review discrepancies', () => {
    const result = validateEngineeringSampleData(RECONCILED_SAMPLE_R01, {
      expectedFindings: RECONCILED_FINDINGS_R01,
      expectedSummaryTotals: { documents: 9, instruments: 4, ioTotal: 6 },
    });
    assert.equal(result.isValid, true);
    assert.equal(result.structuralErrors.length, 0);
    assert.equal(result.crossReferenceErrors.length, 0);
    assert.equal(result.reviewDiscrepancies.length, 0);
    // Valid TBC fields are reported strictly as informational items, NOT errors
    assert.ok(result.informationalItems.length >= 10);
    assert.ok(result.informationalItems.every((i) => i.severity === 'info'));
    assert.deepEqual(result.summary.ioSummary, { ai: 3, ao: 0, di: 2, do: 1, total: 6 });
  }],

  ['02. AS_RECEIVED_SAMPLE dynamically detects all 5 exact findings DR-001..DR-005', () => {
    assert.equal(AS_RECEIVED_FINDINGS.length, 5);
    assert.deepEqual(
      AS_RECEIVED_FINDINGS.map((f) => f.findingId),
      ['DR-001', 'DR-002', 'DR-003', 'DR-004', 'DR-005']
    );
    const dr1 = AS_RECEIVED_FINDINGS[0];
    const dr2 = AS_RECEIVED_FINDINGS[1];
    const dr3 = AS_RECEIVED_FINDINGS[2];
    const dr4 = AS_RECEIVED_FINDINGS[3];
    const dr5 = AS_RECEIVED_FINDINGS[4];

    assert.equal(dr1.associatedTag, 'LT-103');
    assert.equal(dr2.sourceValue, '0–10 bar');
    assert.equal(dr2.comparisonValue, '0–16 bar');
    assert.equal(dr3.associatedSignalId, 'XV104_CLOSED_FB');
    assert.equal(dr4.sourceValue, 'CBL-PT101-01');
    assert.equal(dr4.comparisonValue, 'CBL-PT101-02');
    assert.equal(dr5.associatedSignalId, 'FT102_PV');

    // Reconciled dataset yields 0 live findings when checked against itself
    assert.equal(detectReviewFindings(RECONCILED_SAMPLE_R01, RECONCILED_SAMPLE_R01).length, 0);
  }],

  ['03. Validator flags all 5 deliberate discrepancies inside AS_RECEIVED_SAMPLE', () => {
    const result = validateEngineeringSampleData(AS_RECEIVED_SAMPLE, {
      expectedFindings: AS_RECEIVED_FINDINGS,
    });
    assert.equal(result.isValid, false);
    const codes = new Set(result.reviewDiscrepancies.map((d) => d.code));
    assert.ok(codes.has('DR-001_MISSING_INSTRUMENT_TAG'));
    assert.ok(codes.has('DR-002_DATASHEET_IO_RANGE_MISMATCH'));
    assert.ok(codes.has('DR-003_MISSING_SIGNAL_FEEDBACK'));
    assert.ok(codes.has('DR-004_CABLE_REFERENCE_MISMATCH'));
    assert.ok(codes.has('DR-005_MISSING_PID_REF'));
  }],

  ['04. Negative: duplicate instrument tag PT-101 detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.instruments = [...fx.instruments, cloneFixture(fx.instruments[0])];
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.structuralErrors.some((e) => e.code === 'DUP_INSTRUMENT_TAG' && e.recordId === 'PT-101'));
  }],

  ['05. Negative: duplicate logical PLC channel AI-01 detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.signals = fx.signals.map((s) =>
      s.signalId === 'FT102_PV' ? { ...s, channelReference: 'AI-01' } : s
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.structuralErrors.some((e) => e.code === 'DUP_LOGICAL_CHANNEL' && e.recordId === 'FT102_PV'));
  }],

  ['06. Negative: unknown parent instrument detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.signals = fx.signals.map((s) =>
      s.signalId === 'PT101_PV' ? { ...s, parentTag: 'PT-999' } : s
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.crossReferenceErrors.some((e) => e.code === 'MISSING_PARENT_INSTRUMENT' && e.relatedRecordId === 'PT-999'));
  }],

  ['07. Negative: missing cable reference in JB schedule detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.junctionBoxSchedule = fx.junctionBoxSchedule.map((j) =>
      j.signalId === 'PT101_PV' ? { ...j, incomingCableId: 'CBL-MISSING-99' } : j
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.crossReferenceErrors.some((e) => e.code === 'MISSING_CABLE_REF' && e.relatedRecordId === 'CBL-MISSING-99'));
  }],

  ['08. Negative: missing P&ID reference (ES-01) detected on signal', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.signals = fx.signals.map((s) =>
      s.signalId === 'FT102_PV'
        ? { ...s, documentReferences: s.documentReferences.filter((r) => r !== 'ES-01') }
        : s
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.reviewDiscrepancies.some((e) => e.code === 'DR-005_MISSING_PID_REF' && e.recordId === 'FT102_PV'));
  }],

  ['09. Negative: invalid engineering range (lower >= upper) detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.instruments = fx.instruments.map((i) =>
      i.tag === 'PT-101' && i.range ? { ...i, range: { ...i.range, lower: 10, upper: 5 } } : i
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.structuralErrors.some((e) => e.code === 'RANGE_ORDER_INVALID' && e.recordId === 'PT-101'));
  }],

  ['10. Negative: PT-101 0–16 bar mismatch detected against Datasheet & Instrument', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.signals = fx.signals.map((s) =>
      s.signalId === 'PT101_PV' && s.engineeringRange
        ? { ...s, engineeringRange: { ...s.engineeringRange, upper: 16 } }
        : s
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.reviewDiscrepancies.some((e) => e.code === 'DR-002_DATASHEET_IO_RANGE_MISMATCH'));
    assert.ok(res.reviewDiscrepancies.some((e) => e.code === 'ANALOG_RANGE_MISMATCH'));
  }],

  ['11. Negative: missing XV104_CLOSED_FB detected via required signals & digital config', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.signals = fx.signals.filter((s) => s.signalId !== 'XV104_CLOSED_FB');
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.reviewDiscrepancies.some((e) => e.code === 'DR-003_MISSING_SIGNAL_FEEDBACK' && e.recordId === 'XV104_CLOSED_FB'));
    assert.ok(res.reviewDiscrepancies.some((e) => e.code === 'INVALID_DIGITAL_CONFIG' && e.recordId === 'XV-104'));
  }],

  ['12. Negative: duplicate document ID and duplicate anchor detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.documents = fx.documents.map((d, idx) =>
      idx === 1 ? { ...d, id: 'ES-01', anchor: 'pid-extract' } : d
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.structuralErrors.some((e) => e.code === 'DUP_DOCUMENT_ID' && e.recordId === 'ES-01'));
    assert.ok(res.structuralErrors.some((e) => e.code === 'DUP_DOCUMENT_ANCHOR' && e.field === 'anchor'));
  }],

  ['13. Negative: missing English bilingual text detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.documents = fx.documents.map((d, idx) =>
      idx === 0 ? { ...d, title: { ...d.title, en: '   ' } } : d
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.structuralErrors.some((e) => e.code === 'MISSING_BILINGUAL_TEXT' && e.recordId === 'ES-01'));
  }],

  ['14. Negative: forbidden review statuses (Approved / IFC / Certified) rejected', () => {
    for (const badStatus of ['Approved', 'Client Approved', 'IFC', 'Certified', 'Verified on Site']) {
      const badFindings: ReviewFinding[] = [
        {
          ...cloneFixture(RECONCILED_FINDINGS_R01[0]),
          reviewStatus: badStatus as ReviewFinding['reviewStatus'],
        },
      ];
      const res = validateEngineeringSampleData(RECONCILED_SAMPLE_R01, {
        expectedFindings: badFindings,
      });
      assert.ok(res.structuralErrors.some((e) => e.code === 'INVALID_REVIEW_STATUS'), `Should reject ${badStatus}`);
    }
  }],

  ['15. Negative: inconsistent instrument unit detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.signals = fx.signals.map((s) =>
      s.signalId === 'PT101_PV' && s.engineeringRange
        ? { ...s, engineeringRange: { ...s.engineeringRange, unit: 'm' } }
        : s
    );
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.crossReferenceErrors.some((e) => e.code === 'INCONSISTENT_UNIT' && e.recordId === 'PT101_PV'));
  }],

  ['16. Negative: orphan signal and orphan cable detected', () => {
    const fx = cloneFixture(RECONCILED_SAMPLE_R01);
    fx.cables = fx.cables.map((c) => ({
      ...c,
      signalIds: c.signalIds.filter((sid) => sid !== 'LT103_PV'),
    }));
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.crossReferenceErrors.some((e) => e.code === 'ORPHAN_SIGNAL' && e.recordId === 'LT103_PV'));
    assert.ok(res.crossReferenceErrors.some((e) => e.code === 'ORPHAN_CABLE' && e.recordId === 'CBL-LT103-01'));
  }],

  ['17. Negative: NaN and Infinity numeric values detected', () => {
    const fx: EngineeringSampleDataset = {
      ...cloneFixture(RECONCILED_SAMPLE_R01),
      instruments: cloneFixture(RECONCILED_SAMPLE_R01.instruments).map((i) =>
        i.tag === 'PT-101' && i.range ? { ...i, range: { ...i.range, lower: Number.NaN } } : i
      ),
      signals: cloneFixture(RECONCILED_SAMPLE_R01.signals).map((s) =>
        s.signalId === 'FT102_PV' && s.engineeringRange
          ? { ...s, engineeringRange: { ...s.engineeringRange, upper: Number.POSITIVE_INFINITY } }
          : s
      ),
    };
    const res = validateEngineeringSampleData(fx);
    assert.ok(res.structuralErrors.some((e) => e.code === 'NON_FINITE_NUMBER' && e.recordId === 'PT-101'));
    assert.ok(res.structuralErrors.some((e) => e.code === 'NON_FINITE_NUMBER' && e.recordId === 'FT102_PV'));
  }],

  ['18. Negative: incorrect summary totals detected', () => {
    const res = validateEngineeringSampleData(RECONCILED_SAMPLE_R01, {
      expectedSummaryTotals: { documents: 10, instruments: 9, ioTotal: 4 },
    });
    assert.equal(
      res.structuralErrors.filter((e) => e.code === 'INCORRECT_SUMMARY_TOTAL').length,
      3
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

console.log(`\nEngineering samples validation checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
