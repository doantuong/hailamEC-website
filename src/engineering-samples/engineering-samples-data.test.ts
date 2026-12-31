import assert from 'node:assert/strict';
import { INSTRUMENTATION_CONTROL_SERVICE } from '../services/instrumentation-control.ts';
import { ENGINEERING_OUTSOURCING_SERVICE } from '../services/engineering-outsourcing.ts';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  CABLE_RECORDS,
  EQUIPMENT_RECORDS,
  INSTRUMENT_DATASHEETS,
  INSTRUMENT_RECORDS,
  IO_SIGNAL_RECORDS,
  JUNCTION_BOX_RECORDS,
  PT101_DATASHEET,
  PT101_LOOP_REFERENCE,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  SAMPLE_DISCLAIMER,
  SAMPLE_DOCUMENTS,
  SAMPLE_PROJECT,
  computeEngineeringReviewSummary,
  computeIoSummary,
  computeLinearScalingPoints,
} from './index.ts';

const tests: Array<[string, () => void]> = [
  ['01. Project master metadata & disclaimers free of fake client/approval claims', () => {
    assert.equal(SAMPLE_PROJECT.projectCode, 'HL-DEMO-WTP-001');
    assert.equal(SAMPLE_PROJECT.revision, 'R01');
    assert.equal(SAMPLE_PROJECT.documentStatus, 'ILLUSTRATIVE SAMPLE');
    assert.equal(SAMPLE_PROJECT.drawingStatus, 'NOT FOR CONSTRUCTION');
    assert.equal(SAMPLE_PROJECT.companyLegalName, 'Hải Lam Engineering & Construction');
    assert.equal(SAMPLE_PROJECT.brandName, 'Hải Lam E&C');
    assert.ok(SAMPLE_DISCLAIMER.vi.includes('không sử dụng cho thiết kế chi tiết'));
    assert.ok(SAMPLE_DISCLAIMER.en.includes('not intended for detailed design'));
    const combined = JSON.stringify(SAMPLE_PROJECT);
    for (const forbidden of ['Client Approved', 'Approved for Construction', 'IFC', 'Contract No.']) {
      assert.ok(!combined.includes(forbidden), `Forbidden term found: ${forbidden}`);
    }
  }],

  ['02. Exactly 5 supporting equipment records separate from 4 primary instrument tags', () => {
    assert.equal(EQUIPMENT_RECORDS.length, 5);
    assert.deepEqual(
      EQUIPMENT_RECORDS.map((e) => e.equipmentId),
      ['TK-101', 'P-101', 'JB-101', 'PLC-01', 'HMI-01']
    );
    assert.equal(INSTRUMENT_RECORDS.length, 4);
    assert.deepEqual(
      INSTRUMENT_RECORDS.map((i) => i.tag),
      ['PT-101', 'FT-102', 'LT-103', 'XV-104']
    );
    for (const eq of EQUIPMENT_RECORDS) {
      assert.ok(!INSTRUMENT_RECORDS.some((i) => i.tag === eq.equipmentId));
    }
  }],

  ['03. Exactly 9 master documents with unique IDs, numbers, anchors, and roles', () => {
    assert.equal(SAMPLE_DOCUMENTS.length, 9);
    assert.deepEqual(
      SAMPLE_DOCUMENTS.map((d) => d.id),
      ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07', 'ES-08', 'ES-09']
    );
    const numbers = new Set(SAMPLE_DOCUMENTS.map((d) => d.documentNumber));
    const anchors = new Set(SAMPLE_DOCUMENTS.map((d) => d.anchor));
    assert.equal(numbers.size, 9);
    assert.equal(anchors.size, 9);
    const sourceDocs = SAMPLE_DOCUMENTS.filter((d) => d.role === 'source_input');
    const outputDocs = SAMPLE_DOCUMENTS.filter((d) => d.role === 'review_output');
    assert.equal(sourceDocs.length, 7);
    assert.equal(outputDocs.length, 2);
    assert.deepEqual(outputDocs.map((d) => d.id), ['ES-08', 'ES-09']);
    assert.equal(SAMPLE_DOCUMENTS[0].documentNumber, 'HL-DEMO-WTP-001-PID-001');
    assert.equal(SAMPLE_DOCUMENTS[3].documentNumber, 'HL-DEMO-WTP-001-DS-001');
    assert.equal(SAMPLE_DOCUMENTS[8].documentNumber, 'HL-DEMO-WTP-001-ER-001');
  }],

  ['04. Exact 6 I/O signals and dynamic summary (AI=3, AO=0, DI=2, DO=1, TOTAL=6)', () => {
    assert.equal(IO_SIGNAL_RECORDS.length, 6);
    assert.deepEqual(
      IO_SIGNAL_RECORDS.map((s) => s.signalId),
      [
        'PT101_PV',
        'FT102_PV',
        'LT103_PV',
        'XV104_OPEN_CMD',
        'XV104_OPEN_FB',
        'XV104_CLOSED_FB',
      ]
    );
    assert.deepEqual(computeIoSummary(IO_SIGNAL_RECORDS), {
      ai: 3,
      ao: 0,
      di: 2,
      do: 1,
      total: 6,
    });
  }],

  ['05. Instrument ranges distinguish defined sample, illustrative assumption, and N/A', () => {
    const pt = INSTRUMENT_RECORDS.find((i) => i.tag === 'PT-101')!;
    const ft = INSTRUMENT_RECORDS.find((i) => i.tag === 'FT-102')!;
    const lt = INSTRUMENT_RECORDS.find((i) => i.tag === 'LT-103')!;
    const xv = INSTRUMENT_RECORDS.find((i) => i.tag === 'XV-104')!;

    assert.equal(pt.rangeKind, 'defined_sample');
    assert.deepEqual([pt.range?.lower, pt.range?.upper, pt.range?.unit], [0, 10, 'bar']);
    assert.equal(ft.rangeKind, 'illustrative_assumption');
    assert.deepEqual([ft.range?.lower, ft.range?.upper, ft.range?.unit], [0, 100, 'm³/h']);
    assert.equal(lt.rangeKind, 'illustrative_assumption');
    assert.deepEqual([lt.range?.lower, lt.range?.upper, lt.range?.unit], [0, 5, 'm']);
    assert.equal(xv.rangeKind, 'not_applicable');
    assert.equal(xv.range, null);
    assert.deepEqual(xv.digitalConfiguration, { diCount: 2, doCount: 1 });
    const { notes: xvNotes, ...xvNonNotes } = xv;
    assert.ok(!JSON.stringify(xvNonNotes).match(/\b(SIL|ESD)\b/));
    assert.ok(xvNotes.en.includes('no SIL, ESD'));
  }],

  ['06. PT-101 datasheet covers groups A–F, separates TBC fields, and avoids barg/bara', () => {
    assert.equal(INSTRUMENT_DATASHEETS.length, 1);
    assert.equal(PT101_DATASHEET.documentNumber, 'HL-DEMO-WTP-001-DS-001');
    assert.deepEqual(
      PT101_DATASHEET.groups.map((g) => g.groupCode),
      ['A', 'B', 'C', 'D', 'E', 'F']
    );
    const allFields = PT101_DATASHEET.groups.flatMap((g) => g.fields);
    const tbcFields = allFields.filter((f) => f.valueKind === 'to_be_confirmed');
    assert.ok(tbcFields.length >= 10);
    const designPressure = allFields.find((f) => f.key === 'designPressure')!;
    const measurementRef = allFields.find((f) => f.key === 'measurementReference')!;
    assert.equal(designPressure.valueKind, 'to_be_confirmed');
    assert.equal(designPressure.value, null);
    assert.equal(measurementRef.valueKind, 'to_be_confirmed');
    const serializedValues = allFields.map((f) => String(f.value ?? '')).join(' ');
    assert.ok(!/\bbarg\b|\bbara\b/i.test(serializedValues));
    const lrv = allFields.find((f) => f.key === 'lowerRangeValue')!;
    const urv = allFields.find((f) => f.key === 'upperRangeValue')!;
    assert.equal(lrv.value, 0);
    assert.equal(urv.value, 10);
  }],

  ['07. PT-101 loop path and linear scaling at 4/8/12/16/20 mA', () => {
    assert.deepEqual(PT101_LOOP_REFERENCE.signalPath, [
      'PT-101',
      'CBL-PT101-01',
      'JB-101',
      'CBL-JB101-01',
      'PLC-01 / AI-01',
      'HMI-PT101',
    ]);
    assert.deepEqual(PT101_LOOP_REFERENCE.scalingPoints, [
      { currentMa: 4, percentSpan: 0, engineeringValue: 0, unit: 'bar' },
      { currentMa: 8, percentSpan: 25, engineeringValue: 2.5, unit: 'bar' },
      { currentMa: 12, percentSpan: 50, engineeringValue: 5, unit: 'bar' },
      { currentMa: 16, percentSpan: 75, engineeringValue: 7.5, unit: 'bar' },
      { currentMa: 20, percentSpan: 100, engineeringValue: 10, unit: 'bar' },
    ]);
    assert.deepEqual(computeLinearScalingPoints(0, 10, 'bar', [12]), [
      { currentMa: 12, percentSpan: 50, engineeringValue: 5, unit: 'bar' },
    ]);
    const { disclaimer: loopDisclaimer, ...loopNonDisclaimer } = PT101_LOOP_REFERENCE;
    assert.ok(!/NAMUR/i.test(JSON.stringify(loopNonDisclaimer)));
    assert.ok(loopDisclaimer.en.includes('excludes'));
    assert.ok(loopDisclaimer.en.includes('NAMUR NE 43 classification'));
  }],

  ['08. Cable and JB schedules cover all 6 signals with zero orphan references', () => {
    assert.deepEqual(
      CABLE_RECORDS.map((c) => c.cableId),
      ['CBL-PT101-01', 'CBL-FT102-01', 'CBL-LT103-01', 'CBL-XV104-01', 'CBL-JB101-01']
    );
    assert.equal(JUNCTION_BOX_RECORDS.length, 6);
    const sigIds = new Set(IO_SIGNAL_RECORDS.map((s) => s.signalId));
    const jbSigIds = new Set(JUNCTION_BOX_RECORDS.map((j) => j.signalId));
    assert.deepEqual(jbSigIds, sigIds);
    for (const cable of CABLE_RECORDS) {
      assert.ok(cable.signalIds.length > 0);
      for (const sid of cable.signalIds) assert.ok(sigIds.has(sid));
    }
  }],

  ['09. All records have non-empty bilingual VI/EN text', () => {
    for (const doc of SAMPLE_DOCUMENTS) {
      assert.ok(doc.title.vi.trim() && doc.title.en.trim());
      assert.ok(doc.description.vi.trim() && doc.description.en.trim());
      assert.ok(doc.purpose.vi.trim() && doc.purpose.en.trim());
    }
    for (const inst of INSTRUMENT_RECORDS) {
      assert.ok(inst.instrumentType.vi.trim() && inst.instrumentType.en.trim());
      assert.ok(inst.service.vi.trim() && inst.service.en.trim());
    }
    for (const sig of IO_SIGNAL_RECORDS) {
      assert.ok(sig.description.vi.trim() && sig.description.en.trim());
      assert.ok(sig.remarks.vi.trim() && sig.remarks.en.trim());
    }
  }],

  ['10. AS_RECEIVED_SAMPLE and RECONCILED_SAMPLE_R01 are deeply isolated', () => {
    assert.notEqual(AS_RECEIVED_SAMPLE, RECONCILED_SAMPLE_R01);
    assert.notEqual(AS_RECEIVED_SAMPLE.instruments, RECONCILED_SAMPLE_R01.instruments);
    assert.notEqual(AS_RECEIVED_SAMPLE.signals, RECONCILED_SAMPLE_R01.signals);
    assert.notEqual(AS_RECEIVED_SAMPLE.cables, RECONCILED_SAMPLE_R01.cables);
    assert.notEqual(AS_RECEIVED_SAMPLE.signals[0], RECONCILED_SAMPLE_R01.signals[0]);
    assert.notEqual(
      AS_RECEIVED_SAMPLE.signals[0].engineeringRange,
      RECONCILED_SAMPLE_R01.signals[0].engineeringRange
    );
    assert.equal(AS_RECEIVED_SAMPLE.instruments.length, 3);
    assert.equal(RECONCILED_SAMPLE_R01.instruments.length, 4);
    assert.equal(AS_RECEIVED_SAMPLE.signals.length, 5);
    assert.equal(RECONCILED_SAMPLE_R01.signals.length, 6);
  }],

  ['11. Engineering Review Summary calculated dynamically from source records', () => {
    const asReceivedSummary = computeEngineeringReviewSummary(
      AS_RECEIVED_SAMPLE,
      AS_RECEIVED_FINDINGS
    );
    assert.equal(asReceivedSummary.totalSampleDocuments, 9);
    assert.equal(asReceivedSummary.sourceDocumentsReviewed, 7);
    assert.equal(asReceivedSummary.reviewOutputDocuments, 2);
    assert.equal(asReceivedSummary.totalEquipmentRecords, 5);
    assert.equal(asReceivedSummary.totalInstrumentTags, 3);
    assert.deepEqual(asReceivedSummary.ioSummary, { ai: 3, ao: 0, di: 1, do: 1, total: 5 });
    assert.equal(asReceivedSummary.totalFindings, 5);
    assert.equal(asReceivedSummary.outstandingClarifications, 5);
    assert.equal(asReceivedSummary.reconciledFindings, 0);

    const r01Summary = computeEngineeringReviewSummary(
      RECONCILED_SAMPLE_R01,
      RECONCILED_FINDINGS_R01
    );
    assert.equal(r01Summary.totalSampleDocuments, 9);
    assert.equal(r01Summary.sourceDocumentsReviewed, 7);
    assert.equal(r01Summary.reviewOutputDocuments, 2);
    assert.equal(r01Summary.totalInstrumentTags, 4);
    assert.deepEqual(r01Summary.ioSummary, { ai: 3, ao: 0, di: 2, do: 1, total: 6 });
    assert.equal(r01Summary.totalCableReferences, 5);
    assert.equal(r01Summary.totalFindings, 5);
    assert.equal(r01Summary.outstandingClarifications, 0);
    assert.equal(r01Summary.reconciledFindings, 5);
  }],

  ['12. Parity with existing P0 service pages (I&C and Engineering Outsourcing)', () => {
    const icRows = INSTRUMENTATION_CONTROL_SERVICE.sample.rows;
    const eoRows = ENGINEERING_OUTSOURCING_SERVICE.sample.rows;

    const icPt = icRows.find((r) => r.tagNo === 'PT-101')!;
    const icJb = icRows.find((r) => r.tagNo === 'JB-101')!;
    const icAi = icRows.find((r) => r.tagNo === 'AI-01')!;
    const icHmi = icRows.find((r) => r.tagNo === 'HMI-PT101')!;

    assert.ok(icPt.signal.includes('4–20 mA') && icPt.signal.includes('0–10 bar'));
    assert.ok(icAi.signal.includes('12.00 mA') && icAi.system.includes('5.00 bar'));
    assert.equal(icJb.tagNo, 'JB-101');
    assert.equal(icHmi.tagNo, 'HMI-PT101');

    assert.equal(PT101_LOOP_REFERENCE.instrumentTag, icPt.tagNo);
    assert.equal(PT101_LOOP_REFERENCE.junctionBoxId, icJb.tagNo);
    assert.equal(PT101_LOOP_REFERENCE.channelReference, icAi.tagNo);
    assert.equal(PT101_LOOP_REFERENCE.hmiDisplayReference, icHmi.tagNo);
    assert.equal(PT101_LOOP_REFERENCE.scalingPoints[2].currentMa, 12);
    assert.equal(PT101_LOOP_REFERENCE.scalingPoints[2].percentSpan, 50);
    assert.equal(PT101_LOOP_REFERENCE.scalingPoints[2].engineeringValue, 5);

    for (const row of eoRows) {
      const match = INSTRUMENT_RECORDS.find((i) => i.tag === row.tagNo);
      assert.ok(match, `Missing EO sample tag ${row.tagNo}`);
      assert.equal(match.signalStandard, row.signal);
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

console.log(`\nEngineering samples data checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) process.exit(1);
