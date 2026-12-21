import assert from 'node:assert/strict';
import {
  calculateLoop420mAScaling,
  calculateMotorRatedCurrent,
  calculatePlcAnalogScaling,
  calculatePlcIoEstimation,
  calculateVoltageDrop,
  classifyNamurNe43,
  formatEngineeringNumber,
  getNamurNe43Label,
  NamurSignalState,
} from './formulas';

// 1. Voltage Drop (normal, boundary, invalid, zero-div, extreme)
{
  const res = calculateVoltageDrop('400', '100', '50', '35');
  assert.equal(res.ok, true);
  assert.equal(res.data!.voltageDropV.toFixed(2), '5.57');
  assert.equal(res.data!.voltageDropPercent.toFixed(2), '1.39');
  assert.equal(res.data!.status, 'nominal');

  const zeroLoad = calculateVoltageDrop('400', '0', '50', '35');
  assert.equal(zeroLoad.ok, true);
  assert.equal(zeroLoad.data!.voltageDropV, 0);

  const highDrop = calculateVoltageDrop('400', '150', '200', '16');
  assert.equal(highDrop.ok, true);
  assert.equal(highDrop.data!.status, 'warning');

  assert.equal(calculateVoltageDrop('0', '100', '50', '35').ok, false);
  assert.equal(calculateVoltageDrop('400', '100', '50', '0').ok, false);
  assert.equal(calculateVoltageDrop('400', '-5', '50', '35').ok, false);
  assert.equal(calculateVoltageDrop('abc', '100', '50', '35').ok, false);
  assert.equal(calculateVoltageDrop('400', '1e308', '1e10', '0.1').ok, false);
}

// 2. PLC Analog Scaling (normal, negative EU range, out-of-range un-clamped, zero-div)
{
  const res = calculatePlcAnalogScaling('4000', '20000', '0', '100', '12000');
  assert.equal(res.ok, true);
  assert.equal(res.data!.scaledEu.toFixed(2), '50.00');
  assert.equal(res.data!.spanPercent.toFixed(2), '50.00');
  assert.equal(res.data!.outOfRange, false);

  const negEu = calculatePlcAnalogScaling('0', '27648', '-50', '150', '13824');
  assert.equal(negEu.ok, true);
  assert.equal(negEu.data!.scaledEu.toFixed(2), '50.00');

  const overRaw = calculatePlcAnalogScaling('0', '27648', '0', '100', '30000');
  assert.equal(overRaw.ok, true);
  assert.equal(overRaw.data!.outOfRange, true);
  assert.ok(overRaw.data!.scaledEu > 100);

  assert.equal(calculatePlcAnalogScaling('100', '100', '0', '100', '100').ok, false);
  assert.equal(calculatePlcAnalogScaling('', '20000', '0', '100', '12000').ok, false);
}

// 3. Motor Rated Current (FLA)
{
  const res = calculateMotorRatedCurrent('55', '400', '0.92', '0.85');
  assert.equal(res.ok, true);
  assert.equal(res.data!.ratedCurrentA.toFixed(2), '101.52');
  assert.equal(res.data!.apparentPowerKva.toFixed(2), '70.33');

  const zeroPower = calculateMotorRatedCurrent('0', '400', '0.92', '0.85');
  assert.equal(zeroPower.ok, true);
  assert.equal(zeroPower.data!.ratedCurrentA, 0);

  assert.equal(calculateMotorRatedCurrent('55', '400', '1.2', '0.85').ok, false);
  assert.equal(calculateMotorRatedCurrent('55', '400', '0', '0.85').ok, false);
  assert.equal(calculateMotorRatedCurrent('55', '0', '0.92', '0.85').ok, false);
  assert.equal(calculateMotorRatedCurrent('1e308', '400', '0.92', '0.85').ok, false);
}

// 4. PLC I/O Estimator (reference test + IEEE-754 boundary rounding + per-type channels + invalid)
{
  const res = calculatePlcIoEstimation('40', '20', '12', '4', '20', { di: 32, do: 32, ai: 8, ao: 8 });
  assert.equal(res.ok, true);
  assert.equal(res.data!.totalDi, 48);
  assert.equal(res.data!.totalDo, 24);
  assert.equal(res.data!.totalAi, 15);
  assert.equal(res.data!.totalAo, 5);
  assert.equal(res.data!.diModules, 2);
  assert.equal(res.data!.doModules, 1);
  assert.equal(res.data!.aiModules, 2);
  assert.equal(res.data!.aoModules, 1);
  assert.equal(res.data!.totalModules, 6);
  assert.equal(res.data!.topology, 'centralized');

  // IEEE-754 precision guard: 20 * 1.10 must round to exactly 22, not 23
  const exactGuard = calculatePlcIoEstimation('20', '10', '0', '0', '10', { di: 16, do: 16, ai: 4, ao: 4 });
  assert.equal(exactGuard.ok, true);
  assert.equal(exactGuard.data!.totalDi, 22);
  assert.equal(exactGuard.data!.totalDo, 11);
  assert.equal(exactGuard.data!.diModules, 2);
  assert.equal(exactGuard.data!.doModules, 1);

  const large = calculatePlcIoEstimation('160', '96', '32', '16', '20', 32, 8);
  assert.equal(large.ok, true);
  assert.equal(large.data!.topology, 'distributed');

  assert.equal(calculatePlcIoEstimation('-1', '10', '4', '2', '20').ok, false);
  assert.equal(calculatePlcIoEstimation('10.5', '10', '4', '2', '20').ok, false);
  assert.equal(calculatePlcIoEstimation('10', '10', '4', '2', '120').ok, false);
  assert.equal(calculatePlcIoEstimation('10', '10', '4', '2', '20', { di: 0 }).ok, false);
}

// 5. 4-20 mA Loop Scaling (19 NAMUR NE 43 boundary points + labels + non-finite + negative/reverse + out-of-bounds)
{
  const p0 = calculateLoop420mAScaling('ma_to_eu', '0', '10', '4');
  assert.equal(p0.ok, true);
  assert.equal(p0.data!.processEu.toFixed(2), '0.00');
  assert.equal(p0.data!.reverseCurrentMa.toFixed(2), '4.00');
  assert.equal(p0.data!.namurState, 'nominal');

  const p50 = calculateLoop420mAScaling('ma_to_eu', '0', '10', '12');
  assert.equal(p50.ok, true);
  assert.equal(p50.data!.processEu.toFixed(2), '5.00');
  assert.equal(p50.data!.spanPercent.toFixed(2), '50.00');
  assert.equal(p50.data!.reverseCurrentMa.toFixed(2), '12.00');
  assert.equal(p50.data!.namurState, 'nominal');

  const p100 = calculateLoop420mAScaling('ma_to_eu', '0', '10', '20');
  assert.equal(p100.ok, true);
  assert.equal(p100.data!.processEu.toFixed(2), '10.00');
  assert.equal(p100.data!.reverseCurrentMa.toFixed(2), '20.00');
  assert.equal(p100.data!.namurState, 'nominal');

  // Negative temperature range reference test: -50 to 150 °C at 12 mA -> 50 °C
  const negTemp = calculateLoop420mAScaling('ma_to_eu', '-50', '150', '12');
  assert.equal(negTemp.ok, true);
  assert.equal(negTemp.data!.processEu.toFixed(2), '50.00');
  assert.equal(negTemp.data!.reverseCurrentMa.toFixed(2), '12.00');

  // Reverse engineering range: LRV = 100, URV = 0
  const revForward = calculateLoop420mAScaling('ma_to_eu', '100', '0', '12');
  assert.equal(revForward.ok, true);
  assert.equal(revForward.data!.processEu.toFixed(2), '50.00');
  assert.equal(revForward.data!.spanPercent.toFixed(2), '50.00');
  assert.equal(revForward.data!.reverseCurrentMa.toFixed(2), '12.00');

  const revInverse = calculateLoop420mAScaling('eu_to_ma', '100', '0', '25');
  assert.equal(revInverse.ok, true);
  assert.equal(revInverse.data!.currentMa.toFixed(2), '16.00');
  assert.equal(revInverse.data!.spanPercent.toFixed(2), '75.00');
  assert.equal(revInverse.data!.namurState, 'nominal');

  const euToMa = calculateLoop420mAScaling('eu_to_ma', '0', '100', '75');
  assert.equal(euToMa.ok, true);
  assert.equal(euToMa.data!.currentMa.toFixed(2), '16.00');

  // Complete 19-point NAMUR NE 43 reference profile matrix
  const boundaryCases: Array<[number, NamurSignalState, boolean]> = [
    [0.0, 'under_fault', true],
    [3.5, 'under_fault', true],
    [3.6, 'under_fault', true],
    [3.61, 'low_transition', true],
    [3.7, 'low_transition', true],
    [3.79, 'low_transition', true],
    [3.8, 'low_saturation', true],
    [3.9, 'low_saturation', true],
    [4.0, 'nominal', false],
    [12.0, 'nominal', false],
    [20.0, 'nominal', false],
    [20.1, 'high_saturation', true],
    [20.5, 'high_saturation', true],
    [20.51, 'high_transition', true],
    [20.8, 'high_transition', true],
    [20.99, 'high_transition', true],
    [21.0, 'over_fault', true],
    [21.5, 'over_fault', true],
    [22.0, 'over_fault', true],
  ];

  for (const [ma, expectedState, expectedAbnormal] of boundaryCases) {
    assert.equal(classifyNamurNe43(ma), expectedState, `classifyNamurNe43(${ma})`);
    const res = calculateLoop420mAScaling('ma_to_eu', '0', '10', String(ma));
    assert.equal(res.ok, true, `ma_to_eu(${ma}) ok`);
    assert.equal(res.data!.namurState, expectedState, `ma_to_eu(${ma}) state`);
    assert.equal(res.data!.isAbnormalSignal, expectedAbnormal, `ma_to_eu(${ma}) abnormal`);
    assert.equal(res.data!.reverseCurrentMa.toFixed(2), ma.toFixed(2), `ma_to_eu(${ma}) reverse`);
    // Ensure un-clamped linear extrapolation outside 4.0–20.0 mA
    if (ma < 4.0) assert.ok(res.data!.processEu < 0, `no silent clamp low for ${ma}`);
    if (ma > 20.0) assert.ok(res.data!.processEu > 10, `no silent clamp high for ${ma}`);
  }

  // Exact localized VI/EN labels
  assert.equal(getNamurNe43Label('under_fault', 'vi'), 'Vùng cảnh báo lỗi thấp');
  assert.equal(getNamurNe43Label('low_transition', 'vi'), 'Vùng chuyển tiếp thấp – cần kiểm tra tín hiệu');
  assert.equal(getNamurNe43Label('low_saturation', 'vi'), 'Vùng dưới dải đo');
  assert.equal(getNamurNe43Label('nominal', 'vi'), 'Vùng đo danh định');
  assert.equal(getNamurNe43Label('high_saturation', 'vi'), 'Vùng trên dải đo');
  assert.equal(getNamurNe43Label('high_transition', 'vi'), 'Vùng chuyển tiếp cao – cần kiểm tra tín hiệu');
  assert.equal(getNamurNe43Label('over_fault', 'vi'), 'Vùng cảnh báo lỗi cao');

  assert.equal(getNamurNe43Label('under_fault', 'en'), 'Low diagnostic alarm');
  assert.equal(getNamurNe43Label('low_transition', 'en'), 'Low transition – verify signal');
  assert.equal(getNamurNe43Label('low_saturation', 'en'), 'Low saturation / underrange');
  assert.equal(getNamurNe43Label('nominal', 'en'), 'Nominal measurement range');
  assert.equal(getNamurNe43Label('high_saturation', 'en'), 'High saturation / overrange');
  assert.equal(getNamurNe43Label('high_transition', 'en'), 'High transition – verify signal');
  assert.equal(getNamurNe43Label('over_fault', 'en'), 'High diagnostic alarm');

  // Non-finite values must never classify as nominal
  assert.equal(classifyNamurNe43(NaN), 'abnormal_oob');
  assert.equal(classifyNamurNe43(Infinity), 'abnormal_oob');
  assert.equal(classifyNamurNe43(-Infinity), 'abnormal_oob');

  // Out-of-bounds values
  assert.equal(classifyNamurNe43(-0.1), 'abnormal_oob');
  assert.equal(classifyNamurNe43(24.5), 'abnormal_oob');
  const oob24_5 = calculateLoop420mAScaling('ma_to_eu', '0', '10', '24.5');
  assert.equal(oob24_5.ok, true);
  assert.equal(oob24_5.data!.namurState, 'abnormal_oob');
  assert.equal(oob24_5.data!.isAbnormalSignal, true);
  const oobRev = calculateLoop420mAScaling('eu_to_ma', '0', '10', '20');
  assert.equal(oobRev.ok, true);
  assert.equal(oobRev.data!.currentMa, 36);
  assert.equal(oobRev.data!.namurState, 'abnormal_oob');
  assert.equal(oobRev.data!.isAbnormalSignal, true);

  // Validation errors: empty, non-finite, equal LRV/URV, >25 mA, <0 mA
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '', '10', '12').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', '').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', 'NaN').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', 'Infinity').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', '-Infinity').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '10', '10', '12').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', '25.1').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', '30').ok, false);
  assert.equal(calculateLoop420mAScaling('ma_to_eu', '0', '10', '-1').ok, false);

  // Phase 09A-R2.1: Independently reproduced reverse floating-point boundary cases (LRV=5, URV=12)
  const repro36 = calculateLoop420mAScaling('eu_to_ma', '5', '12', '4.825');
  assert.equal(repro36.ok, true);
  assert.equal(repro36.data!.currentMa, 3.6000000000000005); // raw IEEE-754 precision preserved
  assert.equal(repro36.data!.namurState, 'under_fault');
  assert.equal(repro36.data!.isAbnormalSignal, true);

  const repro38 = calculateLoop420mAScaling('eu_to_ma', '5', '12', '4.9125');
  assert.equal(repro38.ok, true);
  assert.equal(repro38.data!.currentMa, 3.7999999999999994); // raw IEEE-754 precision preserved
  assert.equal(repro38.data!.namurState, 'low_saturation');
  assert.equal(repro38.data!.isAbnormalSignal, true);

  const repro37 = calculateLoop420mAScaling('eu_to_ma', '5', '12', '4.86875');
  assert.equal(repro37.ok, true);
  assert.equal(repro37.data!.namurState, 'low_transition');
  assert.equal(repro37.data!.isAbnormalSignal, true);

  // Multi-range forward & reverse boundary matrix across all 7 requested engineering ranges
  const ranges: Array<[string, string]> = [
    ['0', '10'],
    ['0', '100'],
    ['5', '12'],
    ['-50', '150'],
    ['-1', '0'],
    ['100', '0'],
    ['12', '5'],
  ];
  const boundaryTargets: Array<[number, NamurSignalState, boolean]> = [
    [3.6, 'under_fault', true],
    [3.8, 'low_saturation', true],
    [4.0, 'nominal', false],
    [20.0, 'nominal', false],
    [20.5, 'high_saturation', true],
    [21.0, 'over_fault', true],
  ];
  for (const [lrv, urv] of ranges) {
    for (const [targetMa, expectedState, expectedAbnormal] of boundaryTargets) {
      const fwd = calculateLoop420mAScaling('ma_to_eu', lrv, urv, String(targetMa));
      assert.equal(fwd.ok, true, `fwd ok ${lrv}..${urv} @ ${targetMa}`);
      assert.equal(fwd.data!.namurState, expectedState, `fwd state ${lrv}..${urv} @ ${targetMa}`);
      assert.equal(fwd.data!.isAbnormalSignal, expectedAbnormal, `fwd abnormal ${lrv}..${urv} @ ${targetMa}`);

      const rev = calculateLoop420mAScaling('eu_to_ma', lrv, urv, String(fwd.data!.processEu));
      assert.equal(rev.ok, true, `rev ok ${lrv}..${urv} @ ${targetMa}`);
      assert.equal(rev.data!.namurState, expectedState, `rev state ${lrv}..${urv} @ ${targetMa} (got ${rev.data!.currentMa})`);
      assert.equal(rev.data!.isAbnormalSignal, expectedAbnormal, `rev abnormal ${lrv}..${urv} @ ${targetMa}`);
    }
  }

  // Genuine near-boundary signal separation (0.000001 mA = 1e-6 mA must NEVER be masked)
  const nearBoundaryCases: Array<[number, NamurSignalState, boolean]> = [
    [-0.000001, 'abnormal_oob', true],
    [3.599999, 'under_fault', true],
    [3.600001, 'low_transition', true],
    [3.799999, 'low_transition', true],
    [3.800001, 'low_saturation', true],
    [3.999999, 'low_saturation', true],
    [4.000001, 'nominal', false],
    [19.999999, 'nominal', false],
    [20.000001, 'high_saturation', true],
    [20.499999, 'high_saturation', true],
    [20.500001, 'high_transition', true],
    [20.999999, 'high_transition', true],
    [21.000001, 'over_fault', true],
    [24.000001, 'abnormal_oob', true],
  ];
  for (const [ma, expectedState, expectedAbnormal] of nearBoundaryCases) {
    assert.equal(classifyNamurNe43(ma), expectedState, `classifyNamurNe43(${ma})`);
    if (ma >= 0 && ma <= 25) {
      const res = calculateLoop420mAScaling('ma_to_eu', '0', '10', String(ma));
      assert.equal(res.ok, true);
      assert.equal(res.data!.namurState, expectedState, `ma_to_eu state ${ma}`);
      assert.equal(res.data!.isAbnormalSignal, expectedAbnormal, `ma_to_eu abnormal ${ma}`);
    }
  }
}

// 6. Round-half-away-from-zero display formatting (4–20 mA span % + edge values)
{
  const spanCases: Array<[string, string]> = [
    ['3.7', '-1.88'],
    ['4.3', '1.88'],
    ['12', '50.00'],
    ['20.3', '101.88'],
    ['3.699999', '-1.88'],
    ['3.700001', '-1.87'],
    ['4.299999', '1.87'],
    ['4.300001', '1.88'],
  ];
  for (const [maStr, expectedSpan] of spanCases) {
    const res = calculateLoop420mAScaling('ma_to_eu', '0', '10', maStr);
    assert.equal(res.ok, true, `span rounding ok for ${maStr} mA`);
    assert.equal(
      formatEngineeringNumber(res.data!.spanPercent, 2),
      expectedSpan,
      `4–20 mA span % display at ${maStr} mA`
    );
  }
  // Verify original full-precision calculation value is preserved for 3.7 mA
  const s37 = calculateLoop420mAScaling('ma_to_eu', '0', '10', '3.7');
  assert.ok(Math.abs(s37.data!.spanPercent - -1.875) < 1e-12);
  assert.notEqual(s37.data!.spanPercent, -1.88);

  // Positive, negative, exact half-way, and near-zero / negative-zero normalization
  assert.equal(formatEngineeringNumber(0, 2), '0.00');
  assert.equal(formatEngineeringNumber(-0, 2), '0.00');
  assert.equal(formatEngineeringNumber(-0.004, 2), '0.00');
  assert.equal(formatEngineeringNumber(0.004, 2), '0.00');
  assert.equal(formatEngineeringNumber(-0.0049999, 2), '0.00');
  assert.equal(formatEngineeringNumber(-0.005, 2), '-0.01');
  assert.equal(formatEngineeringNumber(0.005, 2), '0.01');
  assert.equal(formatEngineeringNumber(1.005, 2), '1.01');
  assert.equal(formatEngineeringNumber(-1.005, 2), '-1.01');
  assert.equal(formatEngineeringNumber(35.855, 2), '35.86');
  assert.equal(formatEngineeringNumber(-35.855, 2), '-35.86');
  assert.equal(formatEngineeringNumber(2.004999999999, 2), '2.00');
  assert.equal(formatEngineeringNumber(-1e-12, 2), '0.00');
}

console.log('PHASE09A_FORMULAS_TESTS_PASSED: 6/6 suites verified');
