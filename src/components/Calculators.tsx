import React, { useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Printer, RotateCcw } from 'lucide-react';
import { CalculatorType, normalizeServiceCategory, trackEvent } from '../utils/analytics';
import {
  CALCULATOR_SPECS,
  CalcValidationResult,
  CalculatorMeta,
  CalculatorSlug,
  Lang,
  Loop420mAOutput,
  MotorCurrentOutput,
  PlcAnalogOutput,
  PlcIoOutput,
  VoltageDropOutput,
  calculateLoop420mAScaling,
  calculateMotorRatedCurrent,
  calculatePlcAnalogScaling,
  calculatePlcIoEstimation,
  calculateVoltageDrop,
  formatEngineeringNumber,
  getCalculatorSpec,
  getNamurNe43Label,
} from '../engineering/formulas';
import { CalcSheetRow, downloadCalcSheetCsv, printCalcSheet } from '../utils/exportCalcSheet';
import { getArticleHref, getVisibleArticles } from '../knowledge/articles';
import {
  buildRfqHref,
  getRelatedArticlesForCalculator,
  getServiceLinkInfo,
  mapCalculatorCategoryToServiceSlug,
} from '../knowledge/service-mapping';
import CalculationPrintSheet, {
  CalculationPrintMeta,
  NamurPrintBandRow,
} from './CalculationPrintSheet';

const NAMUR_REFERENCE_BANDS: readonly NamurPrintBandRow[] = [
  { band: '≤ 3.6 mA', stateKey: 'under_fault', tone: 'warning' },
  { band: '3.6 < I < 3.8 mA', stateKey: 'low_transition', tone: 'caution' },
  { band: '3.8 ≤ I < 4.0 mA', stateKey: 'low_saturation', tone: 'caution' },
  { band: '4.0 – 20.0 mA', stateKey: 'nominal', tone: 'nominal' },
  { band: '20.0 < I ≤ 20.5 mA', stateKey: 'high_saturation', tone: 'caution' },
  { band: '20.5 < I < 21.0 mA', stateKey: 'high_transition', tone: 'caution' },
  { band: '≥ 21.0 mA', stateKey: 'over_fault', tone: 'warning' },
] as const;

interface VoltageDropInputs {
  voltageStr: string;
  currentStr: string;
  lengthStr: string;
  areaStr: string;
}

interface AnalogScalingInputs {
  rawMinStr: string;
  rawMaxStr: string;
  euMinStr: string;
  euMaxStr: string;
  rawValStr: string;
}

interface MotorCurrentInputs {
  powerStr: string;
  voltageStr: string;
  effStr: string;
  cosStr: string;
}

interface PlcIoInputs {
  diStr: string;
  doStr: string;
  aiStr: string;
  aoStr: string;
  spareStr: string;
  diCh: number;
  doCh: number;
  aiCh: number;
  aoCh: number;
}

interface Loop420mAInputs {
  mode: 'ma_to_eu' | 'eu_to_ma';
  lrvStr: string;
  urvStr: string;
  unitStr: string;
  inputValStr: string;
}

const DEFAULT_VOLTAGE_DROP: VoltageDropInputs = {
  voltageStr: '400',
  currentStr: '100',
  lengthStr: '50',
  areaStr: '35',
};

const DEFAULT_ANALOG_SCALING: AnalogScalingInputs = {
  rawMinStr: '4000',
  rawMaxStr: '20000',
  euMinStr: '0',
  euMaxStr: '100',
  rawValStr: '12000',
};

const DEFAULT_MOTOR_CURRENT: MotorCurrentInputs = {
  powerStr: '55',
  voltageStr: '400',
  effStr: '0.92',
  cosStr: '0.85',
};

const DEFAULT_PLC_IO: PlcIoInputs = {
  diStr: '40',
  doStr: '20',
  aiStr: '12',
  aoStr: '4',
  spareStr: '20',
  diCh: 32,
  doCh: 32,
  aiCh: 8,
  aoCh: 8,
};

const DEFAULT_LOOP_420MA: Loop420mAInputs = {
  mode: 'ma_to_eu',
  lrvStr: '0',
  urvStr: '10',
  unitStr: 'bar',
  inputValStr: '12',
};

interface ActiveSnapshot {
  sheetRows: CalcSheetRow[];
  printMeta: CalculationPrintMeta;
  vdResult?: CalcValidationResult<VoltageDropOutput>;
  asResult?: CalcValidationResult<PlcAnalogOutput>;
  mcResult?: CalcValidationResult<MotorCurrentOutput>;
  ioResult?: CalcValidationResult<PlcIoOutput>;
  loopResult?: CalcValidationResult<Loop420mAOutput>;
}

function getNamurUi(namurState: Loop420mAOutput['namurState'], lang: Lang) {
  const label = getNamurNe43Label(namurState, lang);
  if (namurState === 'under_fault' || namurState === 'over_fault' || namurState === 'abnormal_oob') {
    return { tone: 'warning' as const, label, isTransition: false };
  }
  if (namurState === 'low_transition' || namurState === 'high_transition') {
    return { tone: 'caution' as const, label, isTransition: true };
  }
  if (namurState === 'low_saturation' || namurState === 'high_saturation') {
    return { tone: 'caution' as const, label, isTransition: false };
  }
  return { tone: 'nominal' as const, label, isTransition: false };
}

function getNamurWarningMessage(isTransition: boolean, lang: Lang): string {
  return isTransition
    ? lang === 'vi'
      ? 'Tín hiệu nằm trong vùng chuyển tiếp trung gian (không mặc định khẳng định cảm biến hỏng). Vui lòng kiểm tra dây dẫn, nguồn vòng, điện trở tải và cấu hình ngưỡng cảnh báo thực tế của thiết bị.'
      : 'Signal lies in an intermediate transition region (does not definitively confirm a sensor fault). Verify wiring, loop supply, load resistance, and actual transmitter alarm configuration.'
    : lang === 'vi'
    ? 'Giá trị PV hiển thị ở trên chỉ là kết quả ngoại suy toán học, không được coi là số đo quá trình đáng tin cậy. Không mặc định khẳng định cảm biến hỏng — cần đối chiếu model thiết bị, cấu hình cảnh báo và tài liệu nhà sản xuất.'
    : 'The PV displayed above is a mathematical extrapolation only and should not be treated as a trustworthy process measurement. Abnormal current alone does not definitively prove sensor failure — check transmitter documentation and field configuration.';
}

function deriveActiveSnapshot(
  activeSlug: CalculatorSlug,
  lang: Lang,
  vd: VoltageDropInputs,
  as: AnalogScalingInputs,
  mc: MotorCurrentInputs,
  io: PlcIoInputs,
  loop: Loop420mAInputs
): ActiveSnapshot {
  if (activeSlug === 'voltage-drop') {
    const result = calculateVoltageDrop(vd.voltageStr, vd.currentStr, vd.lengthStr, vd.areaStr);
    if (!result.ok || !result.data) {
      return {
        vdResult: result,
        sheetRows: [],
        printMeta: {
          slug: 'voltage-drop',
          validation: { valid: false, errorMessage: result.error ? result.error[lang] : undefined },
        },
      };
    }
    const statusLabel =
      result.data.status === 'warning'
        ? lang === 'vi'
          ? 'Vượt ngưỡng 5% sơ bộ'
          : 'Exceeds 5% threshold'
        : result.data.status === 'caution'
        ? lang === 'vi'
          ? 'Trên 3% (nhánh chiếu sáng)'
          : 'Above 3% branch lighting'
        : lang === 'vi'
        ? 'Trong ngưỡng sơ bộ (≤ 3%)'
        : 'Nominal (≤ 3%)';

    return {
      vdResult: result,
      sheetRows: [
        { section: 'Input', parameter: 'System Voltage', value: vd.voltageStr, unit: 'V' },
        { section: 'Input', parameter: 'Load Current', value: vd.currentStr, unit: 'A' },
        { section: 'Input', parameter: 'One-Way Cable Length', value: vd.lengthStr, unit: 'm' },
        { section: 'Input', parameter: 'Copper Cross-Section', value: vd.areaStr, unit: 'mm²' },
        { section: 'Output', parameter: 'Voltage Drop', value: result.data.voltageDropV.toFixed(2), unit: 'V' },
        { section: 'Output', parameter: 'Voltage Drop %', value: result.data.voltageDropPercent.toFixed(2), unit: '%' },
      ],
      printMeta: {
        slug: 'voltage-drop',
        validation: { valid: true },
        inputs: [
          { parameter: lang === 'vi' ? 'Điện áp hệ thống' : 'System Voltage', value: vd.voltageStr, unit: 'V' },
          { parameter: lang === 'vi' ? 'Dòng tải' : 'Load Current', value: vd.currentStr, unit: 'A' },
          { parameter: lang === 'vi' ? 'Chiều dài tuyến cáp 1 chiều' : 'One-Way Cable Route Length', value: vd.lengthStr, unit: 'm' },
          { parameter: lang === 'vi' ? 'Tiết diện dây dẫn đồng' : 'Copper Cross-Section', value: vd.areaStr, unit: 'mm²' },
        ],
        outputs: [
          {
            parameter: lang === 'vi' ? 'Độ sụt áp (Voltage Drop)' : 'Calculated Voltage Drop',
            value: result.data.voltageDropV.toFixed(2),
            unit: 'V',
            primary: true,
          },
          {
            parameter: lang === 'vi' ? 'Tỷ lệ phần trăm sụt áp' : 'Percentage Voltage Drop',
            value: result.data.voltageDropPercent.toFixed(2),
            unit: '%',
            primary: true,
            statusTone: result.data.status,
            statusText: statusLabel,
          },
        ],
      },
    };
  }

  if (activeSlug === 'plc-analog-scaling') {
    const result = calculatePlcAnalogScaling(
      as.rawMinStr,
      as.rawMaxStr,
      as.euMinStr,
      as.euMaxStr,
      as.rawValStr
    );
    if (!result.ok || !result.data) {
      return {
        asResult: result,
        sheetRows: [],
        printMeta: {
          slug: 'plc-analog-scaling',
          validation: { valid: false, errorMessage: result.error ? result.error[lang] : undefined },
        },
      };
    }
    const rangeStatusText = result.data.outOfRange
      ? lang === 'vi'
        ? 'Ngoài khoảng 0–100% (không kẹp ngầm)'
        : 'Outside 0–100% span (un-clamped)'
      : lang === 'vi'
      ? 'Trong dải tuyến tính'
      : 'Within calibrated span';

    return {
      asResult: result,
      sheetRows: [
        { section: 'Input', parameter: 'Raw Min', value: as.rawMinStr, unit: 'counts' },
        { section: 'Input', parameter: 'Raw Max', value: as.rawMaxStr, unit: 'counts' },
        { section: 'Input', parameter: 'EU Min', value: as.euMinStr, unit: 'EU' },
        { section: 'Input', parameter: 'EU Max', value: as.euMaxStr, unit: 'EU' },
        { section: 'Input', parameter: 'Input Raw Value', value: as.rawValStr, unit: 'counts' },
        { section: 'Output', parameter: 'Scaled Value', value: result.data.scaledEu.toFixed(2), unit: 'EU' },
        { section: 'Output', parameter: 'Span %', value: result.data.spanPercent.toFixed(2), unit: '%' },
      ],
      printMeta: {
        slug: 'plc-analog-scaling',
        validation: { valid: true },
        inputs: [
          { parameter: 'Raw Min', value: as.rawMinStr, unit: 'counts' },
          { parameter: 'Raw Max', value: as.rawMaxStr, unit: 'counts' },
          { parameter: 'EU Min', value: as.euMinStr, unit: 'EU' },
          { parameter: 'EU Max', value: as.euMaxStr, unit: 'EU' },
          { parameter: lang === 'vi' ? 'Giá trị Raw đầu vào' : 'Input Raw Value', value: as.rawValStr, unit: 'counts' },
        ],
        outputs: [
          {
            parameter: lang === 'vi' ? 'Giá trị quy đổi (Scaled EU)' : 'Scaled Value (EU)',
            value: result.data.scaledEu.toFixed(2),
            unit: 'EU',
            primary: true,
          },
          {
            parameter: lang === 'vi' ? 'Tỷ lệ dải đo (Span %)' : 'Range Span (%)',
            value: result.data.spanPercent.toFixed(2),
            unit: '%',
            statusTone: result.data.outOfRange ? 'caution' : 'nominal',
            statusText: rangeStatusText,
          },
        ],
      },
    };
  }

  if (activeSlug === 'motor-rated-current') {
    const result = calculateMotorRatedCurrent(mc.powerStr, mc.voltageStr, mc.effStr, mc.cosStr);
    if (!result.ok || !result.data) {
      return {
        mcResult: result,
        sheetRows: [],
        printMeta: {
          slug: 'motor-rated-current',
          validation: { valid: false, errorMessage: result.error ? result.error[lang] : undefined },
        },
      };
    }

    return {
      mcResult: result,
      sheetRows: [
        { section: 'Input', parameter: 'Motor Shaft Power', value: mc.powerStr, unit: 'kW' },
        { section: 'Input', parameter: 'Line Voltage', value: mc.voltageStr, unit: 'V' },
        { section: 'Input', parameter: 'Efficiency (η)', value: mc.effStr, unit: '-' },
        { section: 'Input', parameter: 'Power Factor (cos φ)', value: mc.cosStr, unit: '-' },
        { section: 'Output', parameter: 'Estimated Rated Current (FLA)', value: result.data.ratedCurrentA.toFixed(2), unit: 'A' },
        { section: 'Output', parameter: 'Apparent Input Power', value: result.data.apparentPowerKva.toFixed(2), unit: 'kVA' },
      ],
      printMeta: {
        slug: 'motor-rated-current',
        validation: { valid: true },
        inputs: [
          { parameter: lang === 'vi' ? 'Công suất trục động cơ' : 'Motor Shaft Power', value: mc.powerStr, unit: 'kW' },
          { parameter: lang === 'vi' ? 'Điện áp dây' : 'Line Voltage', value: mc.voltageStr, unit: 'V' },
          { parameter: lang === 'vi' ? 'Hiệu suất (η)' : 'Efficiency (η)', value: mc.effStr, unit: '-' },
          { parameter: lang === 'vi' ? 'Hệ số công suất (cos φ)' : 'Power Factor (cos φ)', value: mc.cosStr, unit: '-' },
        ],
        outputs: [
          {
            parameter: lang === 'vi' ? 'Dòng điện định mức ước tính (FLA)' : 'Estimated Rated Current (FLA)',
            value: result.data.ratedCurrentA.toFixed(2),
            unit: 'A',
            primary: true,
            statusTone: 'caution',
            statusText:
              lang === 'vi'
                ? 'Không phải dòng khởi động (LRC) hoặc ngưỡng chọn MCCB/cáp'
                : 'Not starting current (LRC) or protective device/cable sizing',
          },
          {
            parameter: lang === 'vi' ? 'Công suất biểu kiến đầu vào' : 'Apparent Input Power',
            value: result.data.apparentPowerKva.toFixed(2),
            unit: 'kVA',
          },
        ],
      },
    };
  }

  if (activeSlug === 'plc-io-estimator') {
    const result = calculatePlcIoEstimation(
      io.diStr,
      io.doStr,
      io.aiStr,
      io.aoStr,
      io.spareStr,
      {
        di: io.diCh,
        do: io.doCh,
        ai: io.aiCh,
        ao: io.aoCh,
      }
    );
    if (!result.ok || !result.data) {
      return {
        ioResult: result,
        sheetRows: [],
        printMeta: {
          slug: 'plc-io-estimator',
          validation: { valid: false, errorMessage: result.error ? result.error[lang] : undefined },
        },
      };
    }
    const topologyGuidance =
      result.data.topology === 'distributed'
        ? lang === 'vi'
          ? 'Số lượng module lớn hơn 8: cân nhắc Remote I/O phân tán theo cụm.'
          : 'Exceeds 8 modules: evaluate distributed Remote I/O nodes based on field layout.'
        : lang === 'vi'
        ? 'Trong ngưỡng ≤ 8 module trên 1 rack tập trung thông thường.'
        : 'Within typical ≤ 8-module single centralized PLC rack capacity.';

    return {
      ioResult: result,
      sheetRows: [
        { section: 'Input', parameter: 'Base DI / DO / AI / AO', value: `${io.diStr}/${io.doStr}/${io.aiStr}/${io.aoStr}`, unit: 'pts' },
        { section: 'Input', parameter: 'Spare Capacity', value: io.spareStr, unit: '%' },
        { section: 'Input', parameter: 'Channels/Module (DI/DO/AI/AO)', value: `${io.diCh}/${io.doCh}/${io.aiCh}/${io.aoCh}`, unit: 'ch/mod' },
        { section: 'Output', parameter: 'Required DI (incl. spare)', value: String(result.data.totalDi), unit: `pts (${result.data.diModules} mod)` },
        { section: 'Output', parameter: 'Required DO (incl. spare)', value: String(result.data.totalDo), unit: `pts (${result.data.doModules} mod)` },
        { section: 'Output', parameter: 'Required AI (incl. spare)', value: String(result.data.totalAi), unit: `pts (${result.data.aiModules} mod)` },
        { section: 'Output', parameter: 'Required AO (incl. spare)', value: String(result.data.totalAo), unit: `pts (${result.data.aoModules} mod)` },
        { section: 'Output', parameter: 'Estimated Total Modules', value: String(result.data.totalModules), unit: result.data.topology },
      ],
      printMeta: {
        slug: 'plc-io-estimator',
        validation: { valid: true },
        inputs: [
          { parameter: lang === 'vi' ? 'Điểm DI cơ bản (Digital In)' : 'Base DI (Digital In)', value: io.diStr, unit: 'pts' },
          { parameter: lang === 'vi' ? 'Điểm DO cơ bản (Digital Out)' : 'Base DO (Digital Out)', value: io.doStr, unit: 'pts' },
          { parameter: lang === 'vi' ? 'Điểm AI cơ bản (Analog In)' : 'Base AI (Analog In)', value: io.aiStr, unit: 'pts' },
          { parameter: lang === 'vi' ? 'Điểm AO cơ bản (Analog Out)' : 'Base AO (Analog Out)', value: io.aoStr, unit: 'pts' },
          { parameter: lang === 'vi' ? 'Tỷ lệ dự phòng (Spare)' : 'Spare Capacity', value: io.spareStr, unit: '%' },
          {
            parameter: lang === 'vi' ? 'Số kênh/module (DI / DO / AI / AO)' : 'Channels/Module (DI / DO / AI / AO)',
            value: `${io.diCh} / ${io.doCh} / ${io.aiCh} / ${io.aoCh}`,
            unit: 'ch/mod',
          },
        ],
        plcIoSummary: {
          rows: [
            {
              type: 'DI',
              basePoints: io.diStr,
              sparePct: io.spareStr,
              requiredPoints: result.data.totalDi,
              channelsPerModule: io.diCh,
              requiredModules: result.data.diModules,
            },
            {
              type: 'DO',
              basePoints: io.doStr,
              sparePct: io.spareStr,
              requiredPoints: result.data.totalDo,
              channelsPerModule: io.doCh,
              requiredModules: result.data.doModules,
            },
            {
              type: 'AI',
              basePoints: io.aiStr,
              sparePct: io.spareStr,
              requiredPoints: result.data.totalAi,
              channelsPerModule: io.aiCh,
              requiredModules: result.data.aiModules,
            },
            {
              type: 'AO',
              basePoints: io.aoStr,
              sparePct: io.spareStr,
              requiredPoints: result.data.totalAo,
              channelsPerModule: io.aoCh,
              requiredModules: result.data.aoModules,
            },
          ],
          totalPoints: result.data.totalPoints,
          totalModules: result.data.totalModules,
          topology: result.data.topology,
          topologyLabel: result.data.topology === 'distributed' ? 'Distributed I/O' : 'Single Rack',
          topologyGuidance,
        },
      },
    };
  }

  // 4-20 mA Loop Scaling
  const safeUnit = loop.unitStr.trim() || 'EU';
  const result = calculateLoop420mAScaling(loop.mode, loop.lrvStr, loop.urvStr, loop.inputValStr);
  if (!result.ok || !result.data) {
    return {
      loopResult: result,
      sheetRows: [],
      printMeta: {
        slug: '4-20ma-loop-scaling',
        validation: { valid: false, errorMessage: result.error ? result.error[lang] : undefined },
      },
    };
  }
  const namurUi = getNamurUi(result.data.namurState, lang);
  const warningMessage = getNamurWarningMessage(namurUi.isTransition, lang);

  const rows: CalcSheetRow[] = [
    { section: 'Input', parameter: 'Direction', value: loop.mode, unit: '-' },
    { section: 'Input', parameter: 'Range LRV', value: loop.lrvStr, unit: safeUnit },
    { section: 'Input', parameter: 'Range URV', value: loop.urvStr, unit: safeUnit },
    {
      section: 'Input',
      parameter: loop.mode === 'ma_to_eu' ? 'Signal Current' : 'Process Value',
      value: loop.inputValStr,
      unit: loop.mode === 'ma_to_eu' ? 'mA' : safeUnit,
    },
    {
      section: 'Output',
      parameter: result.data.isAbnormalSignal
        ? lang === 'vi'
          ? 'Giá trị ngoại suy toán học (PV)'
          : 'Extrapolated Value (PV)'
        : lang === 'vi'
        ? 'Giá trị kỹ thuật (PV)'
        : 'Engineering Value (PV)',
      value: result.data.processEu.toFixed(2),
      unit: safeUnit,
    },
    { section: 'Output', parameter: 'Signal Span %', value: formatEngineeringNumber(result.data.spanPercent, 2), unit: '%' },
    { section: 'Output', parameter: 'Reverse Calculated Current', value: result.data.reverseCurrentMa.toFixed(2), unit: 'mA' },
    { section: 'Output', parameter: 'NAMUR NE 43 Reference Status', value: `${namurUi.label} (${result.data.namurState})`, unit: '-' },
  ];
  if (result.data.isAbnormalSignal) {
    rows.push({
      section: 'Notice',
      parameter: lang === 'vi' ? 'Độ tin cậy phép đo' : 'Measurement Reliability',
      value:
        lang === 'vi'
          ? 'Tín hiệu ngoài dải 4.0–20.0 mA: giá trị PV chỉ là ngoại suy toán học, cần kiểm tra vòng đo/thiết bị trước khi tin dùng (không mặc định khẳng định cảm biến hỏng).'
          : 'Signal outside 4.0–20.0 mA: PV is a mathematical extrapolation only, not a trustworthy process measurement. Verify loop, power, and transmitter configuration (does not definitively prove sensor failure).',
      unit: '-',
    });
  }

  return {
    loopResult: result,
    sheetRows: rows,
    printMeta: {
      slug: '4-20ma-loop-scaling',
      validation: { valid: true },
      inputs: [
        {
          parameter: lang === 'vi' ? 'Chiều quy đổi' : 'Conversion Direction',
          value: loop.mode === 'ma_to_eu' ? 'mA → PV' : 'PV → mA',
          unit: '-',
        },
        { parameter: 'LRV (4 mA)', value: loop.lrvStr, unit: safeUnit },
        { parameter: 'URV (20 mA)', value: loop.urvStr, unit: safeUnit },
        { parameter: lang === 'vi' ? 'Đơn vị kỹ thuật (EU)' : 'Engineering Unit (EU)', value: safeUnit, unit: '-' },
        {
          parameter:
            loop.mode === 'ma_to_eu'
              ? lang === 'vi'
                ? 'Dòng điện tín hiệu đầu vào'
                : 'Input Signal Current'
              : lang === 'vi'
              ? 'Giá trị quá trình đầu vào (PV)'
              : 'Input Process Value (PV)',
          value: loop.inputValStr,
          unit: loop.mode === 'ma_to_eu' ? 'mA' : safeUnit,
        },
      ],
      outputs: [
        {
          parameter: result.data.isAbnormalSignal
            ? lang === 'vi'
              ? 'Giá trị ngoại suy toán học (PV)'
              : 'Extrapolated Value (PV)'
            : lang === 'vi'
            ? 'Giá trị kỹ thuật (PV)'
            : 'Engineering Value (PV)',
          value: result.data.processEu.toFixed(2),
          unit: safeUnit,
          primary: true,
          statusTone: result.data.isAbnormalSignal ? namurUi.tone : 'nominal',
          statusText: result.data.isAbnormalSignal
            ? lang === 'vi'
              ? 'Ngoại suy ngoài 4.0–20.0 mA — không phải số đo đáng tin cậy'
              : 'Extrapolated outside 4.0–20.0 mA — not trustworthy PV'
            : undefined,
        },
        {
          parameter: lang === 'vi' ? 'Phần trăm dải đo (Span %)' : 'Signal Span (%)',
          value: formatEngineeringNumber(result.data.spanPercent, 2),
          unit: '%',
        },
        {
          parameter: lang === 'vi' ? 'Dòng tính ngược (Reverse mA)' : 'Reverse Calculated Current',
          value: result.data.reverseCurrentMa.toFixed(2),
          unit: 'mA',
        },
        {
          parameter: lang === 'vi' ? 'Phân loại tham chiếu NAMUR NE 43' : 'NAMUR NE 43 Reference Status',
          value: result.data.namurState,
          unit: '-',
          primary: true,
          isTextValue: true,
          statusTone: namurUi.tone,
          statusText: namurUi.label,
        },
      ],
      warningBanner: result.data.isAbnormalSignal
        ? {
            tone: namurUi.tone === 'warning' ? 'warning' : 'caution',
            title: `${namurUi.label} (${result.data.namurState})`,
            message: warningMessage,
          }
        : undefined,
      namurProfile: {
        activeState: result.data.namurState,
        activeLabel: namurUi.label,
        isAbnormalSignal: result.data.isAbnormalSignal,
        bands: NAMUR_REFERENCE_BANDS,
      },
    },
  };
}

export interface CalculatorsProps {
  lang: Lang;
  initialTool?: CalculatorSlug;
  isDedicatedToolPage?: boolean;
  renderPageChrome?: boolean;
  onActiveToolChange?: (slug: CalculatorSlug) => void;
}

const INPUT_CLASS =
  'w-full px-3 py-2 min-h-[42px] bg-white border border-slate-300 rounded-md text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:border-[#124E40] focus:ring-2 focus:ring-[#124E40]/20';

function StatusBadge({
  tone,
  label,
}: {
  tone: 'nominal' | 'caution' | 'warning';
  label: string;
}) {
  const styles =
    tone === 'warning'
      ? 'text-[#B91C1C]'
      : tone === 'caution'
      ? 'text-amber-700'
      : 'text-[#087F65]';
  const glyph = tone === 'warning' ? '✖' : tone === 'caution' ? '▲' : '●';
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${styles}`}>
      <span aria-hidden="true">{glyph}</span>
      <span>{label}</span>
    </span>
  );
}

function MetricBlock({
  label,
  value,
  unit,
  accentClass = 'text-[#124E40]',
  subtext,
}: {
  label: string;
  value: string;
  unit?: string;
  accentClass?: string;
  subtext?: React.ReactNode;
}) {
  return (
    <div className="p-4 bg-white border border-slate-200 rounded-md">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
        {label}
      </div>
      <div className="flex items-baseline flex-wrap">
        <span className={`text-2xl sm:text-3xl font-mono tabular-nums font-bold ${accentClass}`}>
          {value}
        </span>
        {unit && (
          <span className="text-xs font-mono text-slate-500 ml-1.5">{unit}</span>
        )}
      </div>
      {subtext && <div className="mt-1.5">{subtext}</div>}
    </div>
  );
}

function VoltageDropPanel({
  lang,
  state,
  result,
  onInteract,
  onChange,
  onReset,
}: {
  lang: Lang;
  state: VoltageDropInputs;
  result: CalcValidationResult<VoltageDropOutput>;
  onInteract: () => void;
  onChange: (patch: Partial<VoltageDropInputs>) => void;
  onReset: () => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">
            {lang === 'vi' ? 'Thông số đầu vào (3 pha đồng)' : 'Input Parameters (3-Phase Copper)'}
          </h3>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Đặt lại' : 'Reset'}</span>
          </button>
        </div>

        <div>
          <label htmlFor="vd-voltage" className="block text-xs font-semibold text-slate-700 mb-1">
            {lang === 'vi' ? 'Điện áp hệ thống (V)' : 'System Voltage (V)'}
          </label>
          <input
            id="vd-voltage"
            type="number"
            min="1"
            step="any"
            value={state.voltageStr}
            onChange={(e) => {
              onInteract();
              onChange({ voltageStr: e.target.value });
            }}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="vd-current" className="block text-xs font-semibold text-slate-700 mb-1">
            {lang === 'vi' ? 'Dòng tải (A)' : 'Load Current (A)'}
          </label>
          <input
            id="vd-current"
            type="number"
            min="0"
            step="any"
            value={state.currentStr}
            onChange={(e) => {
              onInteract();
              onChange({ currentStr: e.target.value });
            }}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="vd-length" className="block text-xs font-semibold text-slate-700 mb-1">
            {lang === 'vi' ? 'Chiều dài tuyến cáp 1 chiều (m)' : 'One-Way Cable Route Length (m)'}
          </label>
          <input
            id="vd-length"
            type="number"
            min="0"
            step="any"
            value={state.lengthStr}
            onChange={(e) => {
              onInteract();
              onChange({ lengthStr: e.target.value });
            }}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="vd-area" className="block text-xs font-semibold text-slate-700 mb-1">
            {lang === 'vi' ? 'Tiết diện dây dẫn đồng (mm²)' : 'Copper Cross-Section (mm²)'}
          </label>
          <input
            id="vd-area"
            type="number"
            min="0.1"
            step="any"
            value={state.areaStr}
            onChange={(e) => {
              onInteract();
              onChange({ areaStr: e.target.value });
            }}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4" aria-live="polite">
        {!result.ok || !result.data ? (
          <div className="p-4 bg-red-50 border border-[#C81010]/30 rounded-md" role="alert">
            <p className="text-sm font-semibold text-[#B91C1C]">
              {result.error ? result.error[lang] : ''}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricBlock
              label={lang === 'vi' ? 'Độ sụt áp (Voltage Drop)' : 'Calculated Voltage Drop'}
              value={result.data.voltageDropV.toFixed(2)}
              unit="V"
              accentClass={
                result.data.status === 'warning' ? 'text-[#B91C1C]' : 'text-[#124E40]'
              }
            />
            <MetricBlock
              label={lang === 'vi' ? 'Tỷ lệ phần trăm' : 'Percentage Drop'}
              value={result.data.voltageDropPercent.toFixed(2)}
              unit="%"
              accentClass={
                result.data.status === 'warning'
                  ? 'text-[#B91C1C]'
                  : result.data.status === 'caution'
                  ? 'text-amber-700'
                  : 'text-[#087F65]'
              }
              subtext={
                <StatusBadge
                  tone={result.data.status}
                  label={
                    result.data.status === 'warning'
                      ? lang === 'vi'
                        ? 'Vượt ngưỡng 5% sơ bộ'
                        : 'Exceeds 5% threshold'
                      : result.data.status === 'caution'
                      ? lang === 'vi'
                        ? 'Trên 3% (nhánh chiếu sáng)'
                        : 'Above 3% branch lighting'
                      : lang === 'vi'
                      ? 'Trong ngưỡng sơ bộ (≤ 3%)'
                      : 'Nominal (≤ 3%)'
                  }
                />
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}

function AnalogScalingPanel({
  lang,
  state,
  result,
  onInteract,
  onChange,
  onReset,
}: {
  lang: Lang;
  state: AnalogScalingInputs;
  result: CalcValidationResult<PlcAnalogOutput>;
  onInteract: () => void;
  onChange: (patch: Partial<AnalogScalingInputs>) => void;
  onReset: () => void;
}) {
  const applyPreset = (rawMinStr: string, rawMaxStr: string, rawValStr: string) => {
    onInteract();
    onChange({ rawMinStr, rawMaxStr, rawValStr });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">
            {lang === 'vi' ? 'Tham số thanh ghi & dải đo' : 'Register & Span Parameters'}
          </h3>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Đặt lại' : 'Reset'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset('4000', '20000', '12000')}
            className="px-2.5 py-1 text-[11px] font-mono bg-white border border-slate-300 rounded hover:border-[#124E40] text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            4000–20000
          </button>
          <button
            type="button"
            onClick={() => applyPreset('0', '27648', '13824')}
            className="px-2.5 py-1 text-[11px] font-mono bg-white border border-slate-300 rounded hover:border-[#124E40] text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            0–27648 (Siemens S7)
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="sc-raw-min" className="block text-xs font-semibold text-slate-700 mb-1">
              Raw Min (counts)
            </label>
            <input
              id="sc-raw-min"
              type="number"
              step="any"
              value={state.rawMinStr}
              onChange={(e) => {
                onInteract();
                onChange({ rawMinStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="sc-raw-max" className="block text-xs font-semibold text-slate-700 mb-1">
              Raw Max (counts)
            </label>
            <input
              id="sc-raw-max"
              type="number"
              step="any"
              value={state.rawMaxStr}
              onChange={(e) => {
                onInteract();
                onChange({ rawMaxStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="sc-eu-min" className="block text-xs font-semibold text-slate-700 mb-1">
              EU Min
            </label>
            <input
              id="sc-eu-min"
              type="number"
              step="any"
              value={state.euMinStr}
              onChange={(e) => {
                onInteract();
                onChange({ euMinStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="sc-eu-max" className="block text-xs font-semibold text-slate-700 mb-1">
              EU Max
            </label>
            <input
              id="sc-eu-max"
              type="number"
              step="any"
              value={state.euMaxStr}
              onChange={(e) => {
                onInteract();
                onChange({ euMaxStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="sc-raw-val" className="block text-xs font-semibold text-slate-700 mb-1">
            {lang === 'vi' ? 'Giá trị Raw đầu vào (counts)' : 'Input Raw Value (counts)'}
          </label>
          <input
            id="sc-raw-val"
            type="number"
            step="any"
            value={state.rawValStr}
            onChange={(e) => {
              onInteract();
              onChange({ rawValStr: e.target.value });
            }}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4" aria-live="polite">
        {!result.ok || !result.data ? (
          <div className="p-4 bg-red-50 border border-[#C81010]/30 rounded-md" role="alert">
            <p className="text-sm font-semibold text-[#B91C1C]">
              {result.error ? result.error[lang] : ''}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricBlock
              label={lang === 'vi' ? 'Giá trị quy đổi (Scaled EU)' : 'Scaled Value (EU)'}
              value={result.data.scaledEu.toFixed(2)}
              unit="EU"
              accentClass="text-[#124E40]"
            />
            <MetricBlock
              label={lang === 'vi' ? 'Tỷ lệ dải đo' : 'Range Span'}
              value={result.data.spanPercent.toFixed(2)}
              unit="%"
              accentClass={result.data.outOfRange ? 'text-amber-700' : 'text-slate-900'}
              subtext={
                <StatusBadge
                  tone={result.data.outOfRange ? 'caution' : 'nominal'}
                  label={
                    result.data.outOfRange
                      ? lang === 'vi'
                        ? 'Ngoài khoảng 0–100% (không kẹp ngầm)'
                        : 'Outside 0–100% span (un-clamped)'
                      : lang === 'vi'
                      ? 'Trong dải tuyến tính'
                      : 'Within calibrated span'
                  }
                />
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}

function MotorCurrentPanel({
  lang,
  state,
  result,
  onInteract,
  onChange,
  onReset,
}: {
  lang: Lang;
  state: MotorCurrentInputs;
  result: CalcValidationResult<MotorCurrentOutput>;
  onInteract: () => void;
  onChange: (patch: Partial<MotorCurrentInputs>) => void;
  onReset: () => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">
            {lang === 'vi' ? 'Thông số động cơ 3 pha' : 'Three-Phase Motor Parameters'}
          </h3>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Đặt lại' : 'Reset'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="mc-power" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Công suất trục (kW)' : 'Shaft Power (kW)'}
            </label>
            <input
              id="mc-power"
              type="number"
              min="0"
              step="any"
              value={state.powerStr}
              onChange={(e) => {
                onInteract();
                onChange({ powerStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="mc-voltage" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Điện áp dây (V)' : 'Line Voltage (V)'}
            </label>
            <input
              id="mc-voltage"
              type="number"
              min="1"
              step="any"
              value={state.voltageStr}
              onChange={(e) => {
                onInteract();
                onChange({ voltageStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="mc-eff" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Hiệu suất η (0.01–1.0)' : 'Efficiency η (0.01–1.0)'}
            </label>
            <input
              id="mc-eff"
              type="number"
              min="0.01"
              max="1"
              step="0.01"
              value={state.effStr}
              onChange={(e) => {
                onInteract();
                onChange({ effStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="mc-cos" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Hệ số cos φ (0.01–1.0)' : 'Power Factor (cos φ)'}
            </label>
            <input
              id="mc-cos"
              type="number"
              min="0.01"
              max="1"
              step="0.01"
              value={state.cosStr}
              onChange={(e) => {
                onInteract();
                onChange({ cosStr: e.target.value });
              }}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4" aria-live="polite">
        {!result.ok || !result.data ? (
          <div className="p-4 bg-red-50 border border-[#C81010]/30 rounded-md" role="alert">
            <p className="text-sm font-semibold text-[#B91C1C]">
              {result.error ? result.error[lang] : ''}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricBlock
              label={lang === 'vi' ? 'Dòng định mức ước tính' : 'Estimated Rated Current'}
              value={result.data.ratedCurrentA.toFixed(2)}
              unit="A"
              accentClass="text-[#B91C1C]"
              subtext={
                <span className="text-[11px] text-slate-500">
                  {lang === 'vi'
                    ? 'Không phải dòng khởi động (LRC) hoặc giá trị MCCB'
                    : 'Not starting current (LRC) or protective device rating'}
                </span>
              }
            />
            <MetricBlock
              label={lang === 'vi' ? 'Công suất biểu kiến đầu vào' : 'Input Apparent Power'}
              value={result.data.apparentPowerKva.toFixed(2)}
              unit="kVA"
              accentClass="text-[#124E40]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function PlcIoPanel({
  lang,
  state,
  result,
  onInteract,
  onChange,
  onReset,
}: {
  lang: Lang;
  state: PlcIoInputs;
  result: CalcValidationResult<PlcIoOutput>;
  onInteract: () => void;
  onChange: (patch: Partial<PlcIoInputs>) => void;
  onReset: () => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">
            {lang === 'vi' ? 'Điểm I/O cơ bản & cấu hình kênh' : 'Base I/O & Module Channel Density'}
          </h3>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Đặt lại' : 'Reset'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="io-di" className="block text-xs font-semibold text-slate-700 mb-1">DI (Digital In)</label>
            <input id="io-di" type="number" min="0" step="1" value={state.diStr} onChange={(e) => { onInteract(); onChange({ diStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="io-di-ch" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Kênh / module DI' : 'DI Ch / Module'}
            </label>
            <select id="io-di-ch" value={state.diCh} onChange={(e) => { onInteract(); onChange({ diCh: Number(e.target.value) }); }} className={INPUT_CLASS}>
              <option value={8}>8 ch</option>
              <option value={16}>16 ch</option>
              <option value={32}>32 ch</option>
            </select>
          </div>
          <div>
            <label htmlFor="io-do" className="block text-xs font-semibold text-slate-700 mb-1">DO (Digital Out)</label>
            <input id="io-do" type="number" min="0" step="1" value={state.doStr} onChange={(e) => { onInteract(); onChange({ doStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="io-do-ch" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Kênh / module DO' : 'DO Ch / Module'}
            </label>
            <select id="io-do-ch" value={state.doCh} onChange={(e) => { onInteract(); onChange({ doCh: Number(e.target.value) }); }} className={INPUT_CLASS}>
              <option value={8}>8 ch</option>
              <option value={16}>16 ch</option>
              <option value={32}>32 ch</option>
            </select>
          </div>
          <div>
            <label htmlFor="io-ai" className="block text-xs font-semibold text-slate-700 mb-1">AI (Analog In)</label>
            <input id="io-ai" type="number" min="0" step="1" value={state.aiStr} onChange={(e) => { onInteract(); onChange({ aiStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="io-ai-ch" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Kênh / module AI' : 'AI Ch / Module'}
            </label>
            <select id="io-ai-ch" value={state.aiCh} onChange={(e) => { onInteract(); onChange({ aiCh: Number(e.target.value) }); }} className={INPUT_CLASS}>
              <option value={2}>2 ch</option>
              <option value={4}>4 ch</option>
              <option value={8}>8 ch</option>
              <option value={16}>16 ch</option>
            </select>
          </div>
          <div>
            <label htmlFor="io-ao" className="block text-xs font-semibold text-slate-700 mb-1">AO (Analog Out)</label>
            <input id="io-ao" type="number" min="0" step="1" value={state.aoStr} onChange={(e) => { onInteract(); onChange({ aoStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="io-ao-ch" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Kênh / module AO' : 'AO Ch / Module'}
            </label>
            <select id="io-ao-ch" value={state.aoCh} onChange={(e) => { onInteract(); onChange({ aoCh: Number(e.target.value) }); }} className={INPUT_CLASS}>
              <option value={2}>2 ch</option>
              <option value={4}>4 ch</option>
              <option value={8}>8 ch</option>
              <option value={16}>16 ch</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="io-spare" className="block text-xs font-semibold text-slate-700 mb-1">
            {lang === 'vi' ? 'Tỷ lệ dự phòng Spare (%)' : 'Spare Capacity (%)'}
          </label>
          <input id="io-spare" type="number" min="0" max="100" step="5" value={state.spareStr} onChange={(e) => { onInteract(); onChange({ spareStr: e.target.value }); }} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4" aria-live="polite">
        {!result.ok || !result.data ? (
          <div className="p-4 bg-red-50 border border-[#C81010]/30 rounded-md" role="alert">
            <p className="text-sm font-semibold text-[#B91C1C]">
              {result.error ? result.error[lang] : ''}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <MetricBlock label="DI" value={String(result.data.diModules)} unit={`mod · ${result.data.totalDi} pts`} />
              <MetricBlock label="DO" value={String(result.data.doModules)} unit={`mod · ${result.data.totalDo} pts`} />
              <MetricBlock label="AI" value={String(result.data.aiModules)} unit={`mod · ${result.data.totalAi} pts`} />
              <MetricBlock label="AO" value={String(result.data.aoModules)} unit={`mod · ${result.data.totalAo} pts`} />
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {lang === 'vi' ? 'Tổng số điểm có dự phòng & cấu trúc rack' : 'Required Points & Preliminary Rack Guidance'}
                </div>
                <div className="text-sm font-semibold text-slate-900 mt-1">
                  {result.data.totalModules} {lang === 'vi' ? 'module I/O' : 'I/O modules'} ({result.data.totalPoints}{' '}
                  {lang === 'vi' ? 'điểm có dự phòng' : 'required points'}) —{' '}
                  {result.data.topology === 'distributed'
                    ? lang === 'vi'
                      ? 'Số lượng module lớn hơn 8: cân nhắc Remote I/O phân tán theo cụm.'
                      : 'Exceeds 8 modules: evaluate distributed Remote I/O nodes based on field layout.'
                    : lang === 'vi'
                    ? 'Trong ngưỡng ≤ 8 module trên 1 rack tập trung thông thường.'
                    : 'Within typical ≤ 8-module single centralized PLC rack capacity.'}
                </div>
              </div>
              <StatusBadge
                tone={result.data.topology === 'distributed' ? 'caution' : 'nominal'}
                label={result.data.topology === 'distributed' ? 'Distributed I/O' : 'Single Rack'}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Loop420mAPanel({
  lang,
  state,
  result,
  onInteract,
  onChange,
  onReset,
}: {
  lang: Lang;
  state: Loop420mAInputs;
  result: CalcValidationResult<Loop420mAOutput>;
  onInteract: () => void;
  onChange: (patch: Partial<Loop420mAInputs>) => void;
  onReset: () => void;
}) {
  const safeUnit = state.unitStr.trim() || 'EU';
  const namurUi = result.ok && result.data ? getNamurUi(result.data.namurState, lang) : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">
            {lang === 'vi' ? 'Chiều quy đổi & dải đo' : 'Conversion Mode & Range'}
          </h3>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Đặt lại' : 'Reset'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-0.5 bg-slate-200/80 rounded">
            <button
              type="button"
              onClick={() => {
                onInteract();
                onChange({ mode: 'ma_to_eu', inputValStr: '12' });
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer whitespace-nowrap shrink-0 ${
                state.mode === 'ma_to_eu' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              mA → PV
            </button>
            <button
              type="button"
              onClick={() => {
                onInteract();
                onChange({ mode: 'eu_to_ma', inputValStr: '5' });
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer whitespace-nowrap shrink-0 ${
                state.mode === 'eu_to_ma' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              PV → mA
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                onInteract();
                onChange({ mode: 'ma_to_eu', lrvStr: '0', urvStr: '10', unitStr: 'bar', inputValStr: '12' });
              }}
              className="px-2 py-1 text-[11px] font-mono bg-white border border-slate-300 rounded hover:border-[#124E40] text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              0–10 bar
            </button>
            <button
              type="button"
              onClick={() => {
                onInteract();
                onChange({ mode: 'ma_to_eu', lrvStr: '-50', urvStr: '150', unitStr: '°C', inputValStr: '12' });
              }}
              className="px-2 py-1 text-[11px] font-mono bg-white border border-slate-300 rounded hover:border-[#124E40] text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              -50..150 °C
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="loop-lrv" className="block text-xs font-semibold text-slate-700 mb-1">
              LRV (4 mA)
            </label>
            <input id="loop-lrv" type="number" step="any" value={state.lrvStr} onChange={(e) => { onInteract(); onChange({ lrvStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="loop-urv" className="block text-xs font-semibold text-slate-700 mb-1">
              URV (20 mA)
            </label>
            <input id="loop-urv" type="number" step="any" value={state.urvStr} onChange={(e) => { onInteract(); onChange({ urvStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
          <div>
            <label htmlFor="loop-unit" className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'vi' ? 'Đơn vị (EU)' : 'Eng. Unit'}
            </label>
            <input id="loop-unit" type="text" maxLength={16} value={state.unitStr} onChange={(e) => { onInteract(); onChange({ unitStr: e.target.value }); }} className={INPUT_CLASS} />
          </div>
        </div>

        <div>
          <label htmlFor="loop-input" className="block text-xs font-semibold text-slate-700 mb-1">
            {state.mode === 'ma_to_eu'
              ? lang === 'vi'
                ? 'Dòng điện tín hiệu (mA)'
                : 'Signal Current (mA)'
              : lang === 'vi'
              ? `Giá trị kỹ thuật (${safeUnit})`
              : `Engineering Value (${safeUnit})`}
          </label>
          <input id="loop-input" type="number" step="any" value={state.inputValStr} onChange={(e) => { onInteract(); onChange({ inputValStr: e.target.value }); }} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4" aria-live="polite">
        {!result.ok || !result.data || !namurUi ? (
          <div className="p-4 bg-red-50 border border-[#C81010]/30 rounded-md" role="alert">
            <p className="text-sm font-semibold text-[#B91C1C]">
              {result.error ? result.error[lang] : ''}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <MetricBlock
                label={
                  result.data.isAbnormalSignal
                    ? lang === 'vi'
                      ? 'Giá trị ngoại suy toán học (PV)'
                      : 'Extrapolated Value (PV)'
                    : lang === 'vi'
                    ? 'Giá trị kỹ thuật (PV)'
                    : 'Engineering Value (PV)'
                }
                value={result.data.processEu.toFixed(2)}
                unit={safeUnit}
                accentClass={
                  result.data.isAbnormalSignal
                    ? namurUi.tone === 'warning'
                      ? 'text-[#B91C1C]'
                      : 'text-amber-700'
                    : 'text-[#124E40]'
                }
                subtext={
                  result.data.isAbnormalSignal ? (
                    <span className="text-[11px] text-slate-600">
                      {lang === 'vi'
                        ? 'Ngoại suy ngoài 4.0–20.0 mA — không phải số đo đáng tin cậy'
                        : 'Extrapolated outside 4.0–20.0 mA — not trustworthy PV'}
                    </span>
                  ) : undefined
                }
              />
              <MetricBlock
                label={lang === 'vi' ? 'Phần trăm dải đo' : 'Signal Span'}
                value={formatEngineeringNumber(result.data.spanPercent, 2)}
                unit="%"
                accentClass="text-slate-900"
              />
              <MetricBlock
                label={lang === 'vi' ? 'Dòng tính ngược (Reverse mA)' : 'Reverse Calculated Current'}
                value={result.data.reverseCurrentMa.toFixed(2)}
                unit="mA"
                accentClass={
                  namurUi.tone === 'warning'
                    ? 'text-[#B91C1C]'
                    : namurUi.tone === 'caution'
                    ? 'text-amber-700'
                    : 'text-[#087F65]'
                }
                subtext={<StatusBadge tone={namurUi.tone} label={namurUi.label} />}
              />
            </div>

            {result.data.isAbnormalSignal && (
              <div
                role="status"
                className={`p-3.5 rounded-md border text-xs leading-relaxed ${
                  namurUi.tone === 'warning'
                    ? 'bg-red-50 border-[#C81010]/30 text-[#7F1D1D]'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                <p className="font-semibold mb-1">{namurUi.label}</p>
                <p>{getNamurWarningMessage(namurUi.isTransition, lang)}</p>
              </div>
            )}

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-2">
                {lang === 'vi'
                  ? 'Hồ sơ tham chiếu chẩn đoán NAMUR NE 43 (không phải thiết bị chứng nhận)'
                  : 'Reference NAMUR NE 43 Diagnostic Profile (non-certified aid)'}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-slate-500">
                      <th className="py-1 pr-3 font-semibold">{lang === 'vi' ? 'Dải dòng điện' : 'Current Band'}</th>
                      <th className="py-1 font-semibold">{lang === 'vi' ? 'Phân loại tham chiếu' : 'Reference Classification'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70">
                    {NAMUR_REFERENCE_BANDS.map(({ band, stateKey, tone }) => {
                      const active = result.data!.namurState === stateKey;
                      return (
                        <tr key={stateKey} className={active ? 'bg-white font-semibold' : 'text-slate-700'}>
                          <td className="py-1 pr-3 font-mono whitespace-nowrap">{band}</td>
                          <td className="py-1">
                            <StatusBadge tone={tone} label={getNamurNe43Label(stateKey, lang)} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Calculators({
  lang,
  initialTool = 'voltage-drop',
  isDedicatedToolPage = false,
  renderPageChrome = true,
  onActiveToolChange,
}: CalculatorsProps) {
  const resolveInitialSlug = (): CalculatorSlug => {
    if (!isDedicatedToolPage && typeof window !== 'undefined') {
      const qTool = new URLSearchParams(window.location.search).get('tool');
      if (qTool && CALCULATOR_SPECS.some((s) => s.slug === qTool)) {
        return qTool as CalculatorSlug;
      }
    }
    return initialTool;
  };

  const [activeSlug, setActiveSlug] = useState<CalculatorSlug>(resolveInitialSlug);
  const [vdState, setVdState] = useState<VoltageDropInputs>(DEFAULT_VOLTAGE_DROP);
  const [asState, setAsState] = useState<AnalogScalingInputs>(DEFAULT_ANALOG_SCALING);
  const [mcState, setMcState] = useState<MotorCurrentInputs>(DEFAULT_MOTOR_CURRENT);
  const [ioState, setIoState] = useState<PlcIoInputs>(DEFAULT_PLC_IO);
  const [loopState, setLoopState] = useState<Loop420mAInputs>(DEFAULT_LOOP_420MA);
  const [copied, setCopied] = useState(false);
  const [manualCopyText, setManualCopyText] = useState<string | null>(null);
  const trackedCalculatorsRef = useRef<Set<CalculatorType>>(new Set());

  const spec: CalculatorMeta = useMemo(() => getCalculatorSpec(activeSlug), [activeSlug]);

  // Single synchronous derived calculation snapshot: guarantees UI, Copy, CSV,
  // Print button disabled state, and CalculationPrintSheet are always identical
  // within the exact same React render commit (no async useEffect lag).
  const snapshot = useMemo(
    () => deriveActiveSnapshot(activeSlug, lang, vdState, asState, mcState, ioState, loopState),
    [activeSlug, lang, vdState, asState, mcState, ioState, loopState]
  );

  const { sheetRows, printMeta } = snapshot;

  const markCalculatorUsed = (slug: CalculatorSlug) => {
    const toolSpec = getCalculatorSpec(slug);
    if (trackedCalculatorsRef.current.has(toolSpec.analyticsType)) return;
    trackedCalculatorsRef.current.add(toolSpec.analyticsType);
    trackEvent('calculator_used', {
      page_language: lang,
      calculator_type: toolSpec.analyticsType,
    });
  };

  const handleSelectTool = (slug: CalculatorSlug) => {
    markCalculatorUsed(slug);
    setManualCopyText(null);
    if (isDedicatedToolPage && typeof window !== 'undefined') {
      window.location.href = `/${lang}/tools/${slug}/`;
      return;
    }
    setActiveSlug(slug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('tool', slug);
      const next = `${url.pathname}${url.search}${url.hash}`;
      const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (next !== current) {
        window.history.replaceState(null, '', next);
      }
    }
    onActiveToolChange?.(slug);
  };

  const handleCopyResult = async () => {
    if (sheetRows.length === 0) return;
    const summaryLines = [
      `HAILAM E&C — ${spec.title[lang]}`,
      `Formula: ${spec.formulaDisplay}`,
      ...sheetRows.map((r) => `${r.section} | ${r.parameter}: ${r.value}${r.unit && r.unit !== '-' ? ` ${r.unit}` : ''}`),
      spec.safetyNotice[lang],
    ];
    const text = summaryLines.join('\n');

    let ok = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== 'undefined') {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setManualCopyText(null);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      setManualCopyText(text);
    }
  };

  const handleCsvExport = () => {
    if (sheetRows.length === 0) return;
    downloadCalcSheetCsv({
      slug: spec.slug,
      lang,
      title: spec.title[lang],
      formulaDisplay: spec.formulaDisplay,
      authoritativeRef: spec.authoritativeRef,
      disclaimer: spec.safetyNotice[lang],
      rows: sheetRows,
    });
  };

  const homeHref = `/${lang}/`;
  const peerHref = isDedicatedToolPage
    ? `/${lang === 'vi' ? 'en' : 'vi'}/tools/${spec.slug}/`
    : `/${lang === 'vi' ? 'en' : 'vi'}/tools/`;

  const workspaceBody = (
    <>
      <div className="calc-screen-only">
      {/* Interactive Tool Selector Tabs */}
      <div
        role="tablist"
        aria-label={
          lang === 'vi'
            ? 'Công cụ tính toán và tra cứu kỹ thuật'
            : 'Engineering Calculators & Reference Tools'
        }
        className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg mb-6 print:hidden"
      >
        {CALCULATOR_SPECS.map((item) => {
          const active = item.slug === activeSlug;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTool(item.slug)}
              className={`px-3.5 py-2 min-h-[42px] text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-[#124E40] font-semibold shadow-sm'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {item.shortLabel[lang]}
            </button>
          );
        })}
      </div>

        {/* Active Calculator Panel */}
        <section className="bg-white border border-slate-200 rounded-lg p-4 sm:p-6">
          <div className="mb-5 pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#101B1A]">{spec.title[lang]}</h2>
              <p className="text-xs font-mono text-slate-600 mt-1">{spec.formulaDisplay}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
              <button
                type="button"
                onClick={handleCopyResult}
                disabled={sheetRows.length === 0}
                className="px-3.5 py-2 min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 border border-slate-300 rounded cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#087F65]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? lang === 'vi'
                      ? 'Đã sao chép'
                      : 'Copied'
                    : lang === 'vi'
                    ? 'Sao chép kết quả'
                    : 'Copy Result'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCsvExport}
                disabled={sheetRows.length === 0}
                className="px-3.5 py-2 min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 border border-slate-300 rounded cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'vi' ? 'Tải CSV' : 'Download CSV'}</span>
              </button>
              <button
                type="button"
                onClick={printCalcSheet}
                disabled={sheetRows.length === 0}
                className="px-3.5 py-2 min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#124E40] hover:bg-[#196654] disabled:opacity-50 disabled:cursor-not-allowed rounded cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'vi' ? 'In / Lưu PDF' : 'Print / PDF'}</span>
              </button>
            </div>
          </div>

          {manualCopyText && (
            <div className="mb-5 p-3 bg-slate-50 border border-slate-300 rounded-md print:hidden">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="calc-manual-copy" className="text-xs font-semibold text-slate-700">
                  {lang === 'vi'
                    ? 'Kết quả tính toán (sao chép thủ công):'
                    : 'Calculation summary (select and copy):'}
                </label>
                <button
                  type="button"
                  onClick={() => setManualCopyText(null)}
                  className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
              </div>
              <textarea
                id="calc-manual-copy"
                readOnly
                rows={5}
                value={manualCopyText}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full p-2 text-xs font-mono bg-white border border-slate-300 rounded text-slate-800"
              />
            </div>
          )}

          {activeSlug === 'voltage-drop' && snapshot.vdResult && (
            <VoltageDropPanel
              lang={lang}
              state={vdState}
              result={snapshot.vdResult}
              onInteract={() => markCalculatorUsed('voltage-drop')}
              onChange={(patch) => setVdState((prev) => ({ ...prev, ...patch }))}
              onReset={() => setVdState(DEFAULT_VOLTAGE_DROP)}
            />
          )}
          {activeSlug === 'plc-analog-scaling' && snapshot.asResult && (
            <AnalogScalingPanel
              lang={lang}
              state={asState}
              result={snapshot.asResult}
              onInteract={() => markCalculatorUsed('plc-analog-scaling')}
              onChange={(patch) => setAsState((prev) => ({ ...prev, ...patch }))}
              onReset={() => setAsState(DEFAULT_ANALOG_SCALING)}
            />
          )}
          {activeSlug === 'motor-rated-current' && snapshot.mcResult && (
            <MotorCurrentPanel
              lang={lang}
              state={mcState}
              result={snapshot.mcResult}
              onInteract={() => markCalculatorUsed('motor-rated-current')}
              onChange={(patch) => setMcState((prev) => ({ ...prev, ...patch }))}
              onReset={() => setMcState(DEFAULT_MOTOR_CURRENT)}
            />
          )}
          {activeSlug === 'plc-io-estimator' && snapshot.ioResult && (
            <PlcIoPanel
              lang={lang}
              state={ioState}
              result={snapshot.ioResult}
              onInteract={() => markCalculatorUsed('plc-io-estimator')}
              onChange={(patch) => setIoState((prev) => ({ ...prev, ...patch }))}
              onReset={() => setIoState(DEFAULT_PLC_IO)}
            />
          )}
          {activeSlug === '4-20ma-loop-scaling' && snapshot.loopResult && (
            <Loop420mAPanel
              lang={lang}
              state={loopState}
              result={snapshot.loopResult}
              onInteract={() => markCalculatorUsed('4-20ma-loop-scaling')}
              onChange={(patch) => setLoopState((prev) => ({ ...prev, ...patch }))}
              onReset={() => setLoopState(DEFAULT_LOOP_420MA)}
            />
          )}

          {/* Formula Explanation, Worked Example, Traceable Technical References & Disclaimers */}
          <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {lang === 'vi' ? 'Công thức & Ví dụ minh họa' : 'Formula & Worked Example'}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{spec.formulaExplanation[lang]}</p>
              <p className="text-xs font-mono text-[#124E40] leading-relaxed">{spec.workedExample[lang]}</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {lang === 'vi' ? 'Tiêu chuẩn tham chiếu & Hướng dẫn hãng' : 'Applicable Standards & Manufacturer Guidance'}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{spec.applicableStandards[lang]}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{spec.manufacturerGuidance[lang]}</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {lang === 'vi' ? 'Giả định kỹ thuật' : 'Engineering Assumptions'}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{spec.assumptions[lang]}</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {lang === 'vi' ? 'Giới hạn áp dụng & Miễn trừ trách nhiệm' : 'Limitations & Preliminary Disclaimer'}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{spec.limitations[lang]}</p>
              <p className="text-xs font-semibold text-[#B91C1C] leading-relaxed">{spec.safetyNotice[lang]}</p>
            </div>
          </div>

          {(() => {
            const serviceSlug = mapCalculatorCategoryToServiceSlug(spec.serviceCategory);
            const serviceInfo = getServiceLinkInfo(serviceSlug, lang);
            const rfqHref = buildRfqHref(lang, serviceSlug, 'consultation');
            const relatedArticles = getRelatedArticlesForCalculator(
              activeSlug,
              getVisibleArticles(),
              3
            );
            return (
              <>
                <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">
                      {lang === 'vi' ? 'Tài liệu tham chiếu:' : 'Reference:'}{' '}
                    </span>
                    <span>{spec.authoritativeRef}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 print:hidden">
                    {serviceInfo && (
                      <a
                        href={serviceInfo.href}
                        className="px-3.5 py-2.5 min-h-[42px] inline-flex items-center justify-center text-xs font-semibold text-[#124E40] bg-[#F5F8F7] hover:bg-[#E8F5F0] border border-[#CBD8D2] rounded transition-colors max-w-full whitespace-normal text-center"
                      >
                        {serviceInfo.label} &rarr;
                      </a>
                    )}
                    <a
                      href={rfqHref}
                      onClick={() =>
                        trackEvent('service_interest', {
                          page_language: lang,
                          service_category: normalizeServiceCategory(serviceSlug),
                        })
                      }
                      className="px-4 py-2.5 min-h-[42px] inline-flex items-center justify-center text-xs font-semibold text-white bg-[#124E40] hover:bg-[#196654] rounded transition-colors whitespace-nowrap shrink-0"
                    >
                      {lang === 'vi' ? 'Tư vấn thiết kế chi tiết' : 'Request Detailed Engineering'}
                    </a>
                  </div>
                </div>

                {relatedArticles.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 print:hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        {lang === 'vi'
                          ? 'Tài liệu & hướng dẫn kỹ thuật liên quan'
                          : 'Related Technical Guides'}
                      </h3>
                      <a
                        href={`/${lang}/knowledge/`}
                        className="text-xs font-semibold text-[#124E40] hover:underline"
                      >
                        {lang === 'vi' ? 'Xem thư viện kiến thức' : 'Open Knowledge Hub'} &rarr;
                      </a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {relatedArticles.map((art) => (
                        <a
                          key={art.id}
                          href={getArticleHref(art, lang)}
                          className="rounded border border-slate-200 bg-[#F9FBFA] px-3 py-2 text-xs font-semibold text-[#172322] hover:border-[#124E40] hover:text-[#124E40] transition-colors"
                        >
                          {art.title[lang]} &rarr;
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            );
          })()}
        </section>

        {/* Static Indexable Links to Dedicated Bilingual Calculator Routes */}
        <section className="mt-8 pt-6 border-t border-slate-200 print:hidden">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            {lang === 'vi'
              ? 'Liên kết trực tiếp từng công cụ tính toán'
              : 'Dedicated Engineering Calculator Pages'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CALCULATOR_SPECS.map((item) => (
              <a
                key={item.slug}
                href={`/${lang}/tools/${item.slug}/`}
                className={`p-3.5 bg-white border rounded-md transition-colors ${
                  item.slug === activeSlug
                    ? 'border-[#124E40]'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500">
                  {item.discipline[lang]}
                </div>
                <div className="text-sm font-semibold text-[#101B1A] mt-0.5">
                  {item.title[lang]}
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>

      {/* Dedicated A4 Print-Only Engineering Calculation Sheet */}
      <CalculationPrintSheet
        lang={lang}
        spec={spec}
        sheetRows={sheetRows}
        printMeta={printMeta}
      />
      </>
  );

  if (!renderPageChrome) {
    return workspaceBody;
  }

  return (
    <div className="min-h-screen bg-[#F5F8F7] text-[#172322]">
      <header className="bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <a
            href={homeHref}
            className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#55E6C1] transition-colors"
          >
            HAILAM E&amp;C
          </a>

          <nav className="hidden md:flex items-center md:gap-4 lg:gap-6 text-sm font-medium text-slate-300">
            <a href={homeHref} className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              {lang === 'vi' ? 'Trang chủ' : 'Home'}
            </a>
            <a
              href={`/${lang}/tools/`}
              title={
                lang === 'vi'
                  ? 'Công cụ tính toán và tra cứu kỹ thuật'
                  : 'Engineering Calculators & Reference Tools'
              }
              aria-label={
                lang === 'vi'
                  ? 'Công cụ tính toán và tra cứu kỹ thuật'
                  : 'Engineering Calculators & Reference Tools'
              }
              className="text-[#55E6C1] whitespace-nowrap shrink-0"
            >
              {lang === 'vi' ? 'Công cụ kỹ thuật' : 'Calculators & Tools'}
            </a>
            <a
              href={`/${lang}/#services`}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'vi' ? 'Dịch vụ' : 'Services'}
            </a>
            <a
              href={peerHref}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'vi' ? 'English' : 'Tiếng Việt'}
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={peerHref}
              className="md:hidden text-xs font-semibold text-[#55E6C1] whitespace-nowrap shrink-0"
            >
              {lang === 'vi' ? 'EN' : 'VI'}
            </a>
            <a
              href={`/${lang}/#contact`}
              className="px-4 py-2 min-h-[38px] inline-flex items-center text-xs font-semibold text-white bg-[#C81010] hover:bg-[#A30E0E] rounded transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'vi' ? 'Yêu cầu báo giá' : 'Request Quote'}
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="mb-6 print:hidden">
          <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
            <span>{spec.discipline[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'vi'
                ? 'Công cụ tính toán và tra cứu kỹ thuật trên trình duyệt'
                : 'Browser-Side Engineering Calculators & Reference Tools'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#101B1A] tracking-tight">
            {isDedicatedToolPage
              ? spec.title[lang]
              : lang === 'vi'
              ? 'Công cụ tính toán và tra cứu kỹ thuật'
              : 'Engineering Calculators & Reference Tools'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl">
            {isDedicatedToolPage
              ? spec.purpose[lang]
              : lang === 'vi'
              ? 'Bộ công cụ tính toán và tra cứu kỹ thuật điện, đo lường và tự động hóa chạy trực tiếp trên trình duyệt, không lưu dữ liệu người dùng trên máy chủ.'
              : 'Client-side electrical, instrumentation, and automation calculation aids running directly in your browser without server data storage.'}
          </p>
        </div>

        {workspaceBody}
      </main>
    </div>
  );
}
