import type { IoSummary, SignalRecord } from './types';

/**
 * Master I/O List containing exactly 6 logical signal records:
 * AI = 3, AO = 0, DI = 2, DO = 1, TOTAL = 6.
 * Channel references are illustrative logical codes only (no physical PLC rack/slot addresses).
 */
export const IO_SIGNAL_RECORDS: readonly SignalRecord[] = [
  {
    signalId: 'PT101_PV',
    parentTag: 'PT-101',
    description: {
      vi: 'Áp suất đầu đẩy bơm',
      en: 'Discharge Pressure',
    },
    ioType: 'AI',
    channelReference: 'AI-01',
    signalStandard: '4–20 mA',
    systemId: 'PLC-01',
    engineeringRange: {
      lower: 0,
      upper: 10,
      unit: 'bar',
      basis: 'defined_sample',
    },
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-04', 'ES-05', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Tham chiếu quy đổi tuyến tính minh họa 0–10 bar ↔ 4–20 mA.',
      en: 'Illustrative linear scaling reference 0–10 bar ↔ 4–20 mA.',
    },
  },
  {
    signalId: 'FT102_PV',
    parentTag: 'FT-102',
    description: {
      vi: 'Lưu lượng nước công nghệ',
      en: 'Process Water Flow',
    },
    ioType: 'AI',
    channelReference: 'AI-02',
    signalStandard: '4–20 mA',
    systemId: 'PLC-01',
    engineeringRange: {
      lower: 0,
      upper: 100,
      unit: 'm³/h',
      basis: 'illustrative',
    },
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Dải đo 0–100 m³/h là giả định minh họa.',
      en: 'The 0–100 m³/h range is an illustrative assumption.',
    },
  },
  {
    signalId: 'LT103_PV',
    parentTag: 'LT-103',
    description: {
      vi: 'Mức bồn chứa nước công nghệ',
      en: 'Storage Tank Level',
    },
    ioType: 'AI',
    channelReference: 'AI-03',
    signalStandard: '4–20 mA',
    systemId: 'PLC-01',
    engineeringRange: {
      lower: 0,
      upper: 5,
      unit: 'm',
      basis: 'illustrative',
    },
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Dải đo 0–5 m là giả định minh họa.',
      en: 'The 0–5 m range is an illustrative assumption.',
    },
  },
  {
    signalId: 'XV104_OPEN_CMD',
    parentTag: 'XV-104',
    description: {
      vi: 'Lệnh mở van',
      en: 'Open Command',
    },
    ioType: 'DO',
    channelReference: 'DO-01',
    signalStandard: '24 VDC DI/DO',
    systemId: 'PLC-01',
    engineeringRange: null,
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Lệnh số minh họa; không mô tả logic vận hành hay sequence điều khiển.',
      en: 'Illustrative discrete command; excludes operating logic or control sequences.',
    },
  },
  {
    signalId: 'XV104_OPEN_FB',
    parentTag: 'XV-104',
    description: {
      vi: 'Phản hồi vị trí mở',
      en: 'Open Position Feedback',
    },
    ioType: 'DI',
    channelReference: 'DI-01',
    signalStandard: '24 VDC DI/DO',
    systemId: 'PLC-01',
    engineeringRange: null,
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Phản hồi trạng thái mở minh họa.',
      en: 'Illustrative open-position status feedback.',
    },
  },
  {
    signalId: 'XV104_CLOSED_FB',
    parentTag: 'XV-104',
    description: {
      vi: 'Phản hồi vị trí đóng',
      en: 'Closed Position Feedback',
    },
    ioType: 'DI',
    channelReference: 'DI-02',
    signalStandard: '24 VDC DI/DO',
    systemId: 'PLC-01',
    engineeringRange: null,
    documentReferences: ['ES-01', 'ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Phản hồi trạng thái đóng minh họa.',
      en: 'Illustrative closed-position status feedback.',
    },
  },
];

/**
 * Pure dynamic I/O summary calculation derived directly from the signal records.
 */
export function computeIoSummary(signals: readonly SignalRecord[]): IoSummary {
  let ai = 0;
  let ao = 0;
  let di = 0;
  let doCount = 0;
  for (const sig of signals) {
    switch (sig.ioType) {
      case 'AI':
        ai += 1;
        break;
      case 'AO':
        ao += 1;
        break;
      case 'DI':
        di += 1;
        break;
      case 'DO':
        doCount += 1;
        break;
    }
  }
  return {
    ai,
    ao,
    di,
    do: doCount,
    total: ai + ao + di + doCount,
  };
}
