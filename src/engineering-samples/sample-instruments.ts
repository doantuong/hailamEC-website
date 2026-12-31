import type { InstrumentRecord } from './types';

/**
 * Exactly 4 primary instrument records (PT-101, FT-102, LT-103, XV-104).
 * Supporting equipment (TK-101, P-101, JB-101, PLC-01, HMI-01) live in sample-project.ts.
 */
export const INSTRUMENT_RECORDS: readonly InstrumentRecord[] = [
  {
    tag: 'PT-101',
    instrumentType: {
      vi: 'Cảm biến áp suất (Pressure Transmitter)',
      en: 'Pressure Transmitter',
    },
    service: {
      vi: 'Áp suất đầu đẩy bơm nước công nghệ',
      en: 'Process Water Pump Discharge Pressure',
    },
    signalStandard: '4–20 mA',
    systemId: 'PLC-01',
    ioTypes: ['AI'],
    range: {
      lower: 0,
      upper: 10,
      unit: 'bar',
      basis: 'defined_sample',
      basisNote: {
        vi: 'Dải đo minh họa đồng bộ với ví dụ PT-101 trên trang dịch vụ Đo lường & Điều khiển.',
        en: 'Illustrative measuring range aligned with the PT-101 example on the Instrumentation & Control service page.',
      },
    },
    rangeKind: 'defined_sample',
    associatedEquipmentIds: ['P-101'],
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07'],
    notes: {
      vi: 'Đơn vị áp suất minh họa là bar (chưa gán barg/bara do chưa xác định cơ sở đo).',
      en: 'Illustrative pressure unit is bar (no barg/bara assigned pending measurement reference confirmation).',
    },
  },
  {
    tag: 'FT-102',
    instrumentType: {
      vi: 'Cảm biến lưu lượng (Flow Transmitter)',
      en: 'Flow Transmitter',
    },
    service: {
      vi: 'Lưu lượng nước công nghệ',
      en: 'Process Water Flow',
    },
    signalStandard: '4–20 mA',
    systemId: 'PLC-01',
    ioTypes: ['AI'],
    range: {
      lower: 0,
      upper: 100,
      unit: 'm³/h',
      basis: 'illustrative',
      basisNote: {
        vi: 'Giả định thiết kế minh họa; không dùng để lựa chọn thiết bị thực tế.',
        en: 'Illustrative design assumption; not intended for actual equipment selection.',
      },
    },
    rangeKind: 'illustrative_assumption',
    associatedEquipmentIds: ['P-101'],
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    notes: {
      vi: 'Dải đo 0–100 m³/h chỉ phục vụ minh họa cấu trúc hồ sơ I&C.',
      en: 'The 0–100 m³/h range is solely for illustrating I&C documentation structure.',
    },
  },
  {
    tag: 'LT-103',
    instrumentType: {
      vi: 'Cảm biến mức (Level Transmitter)',
      en: 'Level Transmitter',
    },
    service: {
      vi: 'Mức bồn chứa nước công nghệ',
      en: 'Process Water Storage Tank Level',
    },
    signalStandard: '4–20 mA',
    systemId: 'PLC-01',
    ioTypes: ['AI'],
    range: {
      lower: 0,
      upper: 5,
      unit: 'm',
      basis: 'illustrative',
      basisNote: {
        vi: 'Giả định thiết kế minh họa; không dùng để lựa chọn thiết bị thực tế.',
        en: 'Illustrative design assumption; not intended for actual equipment selection.',
      },
    },
    rangeKind: 'illustrative_assumption',
    associatedEquipmentIds: ['TK-101'],
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    notes: {
      vi: 'Liên kết với bồn chứa minh họa TK-101.',
      en: 'Associated with illustrative storage tank TK-101.',
    },
  },
  {
    tag: 'XV-104',
    instrumentType: {
      vi: 'Van đóng/mở (On/Off Valve)',
      en: 'On/Off Valve',
    },
    service: {
      vi: 'Cô lập tuyến nước công nghệ',
      en: 'Process Water Isolation',
    },
    signalStandard: '24 VDC DI/DO',
    systemId: 'PLC-01',
    ioTypes: ['DO', 'DI'],
    range: null,
    rangeKind: 'not_applicable',
    digitalConfiguration: {
      diCount: 2,
      doCount: 1,
    },
    associatedEquipmentIds: ['TK-101', 'P-101'],
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    notes: {
      vi: 'Cấu hình minh họa 1 DO / 2 DI. Chưa xác định actuator type, fail position, process connection, model; không tuyên bố chức năng an toàn SIL/ESD.',
      en: 'Illustrative 1 DO / 2 DI configuration. Actuator type, fail position, process connection, and model are TBC; no SIL, ESD, or safety-function claim is made.',
    },
  },
];
