import type {
  CableRecord,
  EngineeringUnit,
  JunctionBoxRecord,
  LoopReference,
  LoopScalingPoint,
} from './types';

/**
 * Pure linear 4–20 mA scaling helper without external UI/formula metadata dependencies.
 */
export function computeLinearScalingPoints(
  lrv: number,
  urv: number,
  unit: EngineeringUnit,
  currentsMa: readonly number[] = [4, 8, 12, 16, 20]
): readonly LoopScalingPoint[] {
  const span = urv - lrv;
  return currentsMa.map((currentMa) => {
    const ratio = (currentMa - 4) / 16;
    return {
      currentMa,
      percentSpan: Number((ratio * 100).toFixed(2)),
      engineeringValue: Number((lrv + ratio * span).toFixed(2)),
      unit,
    };
  });
}

/**
 * Logical cable reference register (ES-06).
 * No cable sizing, length, protection, routing, shield termination, earthing, or Ex suitability is assigned.
 */
export const CABLE_RECORDS: readonly CableRecord[] = [
  {
    cableId: 'CBL-PT101-01',
    associatedInstrumentTags: ['PT-101'],
    signalIds: ['PT101_PV'],
    fromReference: 'PT-101',
    toReference: 'JB-101',
    signalCategory: 'analog',
    documentReferences: ['ES-02', 'ES-03', 'ES-05', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Cáp nhánh minh họa từ PT-101 đến JB-101; chưa định cỡ hay bố trí tuyến vật lý.',
      en: 'Illustrative branch cable reference from PT-101 to JB-101; sizing and physical routing TBC.',
    },
  },
  {
    cableId: 'CBL-FT102-01',
    associatedInstrumentTags: ['FT-102'],
    signalIds: ['FT102_PV'],
    fromReference: 'FT-102',
    toReference: 'JB-101',
    signalCategory: 'analog',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Cáp nhánh minh họa từ FT-102 đến JB-101; chưa định cỡ hay bố trí tuyến vật lý.',
      en: 'Illustrative branch cable reference from FT-102 to JB-101; sizing and physical routing TBC.',
    },
  },
  {
    cableId: 'CBL-LT103-01',
    associatedInstrumentTags: ['LT-103'],
    signalIds: ['LT103_PV'],
    fromReference: 'LT-103',
    toReference: 'JB-101',
    signalCategory: 'analog',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Cáp nhánh minh họa từ LT-103 đến JB-101; chưa định cỡ hay bố trí tuyến vật lý.',
      en: 'Illustrative branch cable reference from LT-103 to JB-101; sizing and physical routing TBC.',
    },
  },
  {
    cableId: 'CBL-XV104-01',
    associatedInstrumentTags: ['XV-104'],
    signalIds: ['XV104_OPEN_CMD', 'XV104_OPEN_FB', 'XV104_CLOSED_FB'],
    fromReference: 'XV-104',
    toReference: 'JB-101',
    signalCategory: 'digital',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Cáp nhánh minh họa nhóm tín hiệu DI/DO của van XV-104; cấu tạo lõi và tiết diện TBC.',
      en: 'Illustrative grouped DI/DO cable reference for XV-104; core count and sizing TBC.',
    },
  },
  {
    cableId: 'CBL-JB101-01',
    associatedInstrumentTags: ['PT-101', 'FT-102', 'LT-103', 'XV-104'],
    signalIds: [
      'PT101_PV',
      'FT102_PV',
      'LT103_PV',
      'XV104_OPEN_CMD',
      'XV104_OPEN_FB',
      'XV104_CLOSED_FB',
    ],
    fromReference: 'JB-101',
    toReference: 'PLC-01',
    signalCategory: 'mixed_marshalling',
    documentReferences: ['ES-02', 'ES-03', 'ES-05', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Tham chiếu cáp trục logic từ JB-101 về PLC-01 (thực tế có thể tách riêng analog/digital tùy tiêu chuẩn dự án).',
      en: 'Logical marshalling trunk reference from JB-101 to PLC-01 (physical separation of analog/digital is subject to project spec).',
    },
  },
];

/**
 * Logical Junction Box allocation schedule (ES-07) for JB-101.
 * Uses logical connection references only (no approved physical terminal wiring instructions).
 */
export const JUNCTION_BOX_RECORDS: readonly JunctionBoxRecord[] = [
  {
    junctionBoxId: 'JB-101',
    instrumentTag: 'PT-101',
    signalId: 'PT101_PV',
    incomingCableId: 'CBL-PT101-01',
    outgoingCableId: 'CBL-JB101-01',
    logicalConnectionReference: 'JB101-LGC-AI01',
    destinationReference: 'PLC-01 / AI-01',
    documentReferences: ['ES-02', 'ES-03', 'ES-05', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Liên kết logic minh họa (chưa chỉ định cầu đấu vật lý hay sơ đồ nối shield).',
      en: 'Illustrative logical link (excludes physical terminal numbers or shield termination).',
    },
  },
  {
    junctionBoxId: 'JB-101',
    instrumentTag: 'FT-102',
    signalId: 'FT102_PV',
    incomingCableId: 'CBL-FT102-01',
    outgoingCableId: 'CBL-JB101-01',
    logicalConnectionReference: 'JB101-LGC-AI02',
    destinationReference: 'PLC-01 / AI-02',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Liên kết logic minh họa.',
      en: 'Illustrative logical link.',
    },
  },
  {
    junctionBoxId: 'JB-101',
    instrumentTag: 'LT-103',
    signalId: 'LT103_PV',
    incomingCableId: 'CBL-LT103-01',
    outgoingCableId: 'CBL-JB101-01',
    logicalConnectionReference: 'JB101-LGC-AI03',
    destinationReference: 'PLC-01 / AI-03',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Liên kết logic minh họa.',
      en: 'Illustrative logical link.',
    },
  },
  {
    junctionBoxId: 'JB-101',
    instrumentTag: 'XV-104',
    signalId: 'XV104_OPEN_CMD',
    incomingCableId: 'CBL-XV104-01',
    outgoingCableId: 'CBL-JB101-01',
    logicalConnectionReference: 'JB101-LGC-DO01',
    destinationReference: 'PLC-01 / DO-01',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Liên kết logic minh họa cho lệnh mở van.',
      en: 'Illustrative logical link for valve open command.',
    },
  },
  {
    junctionBoxId: 'JB-101',
    instrumentTag: 'XV-104',
    signalId: 'XV104_OPEN_FB',
    incomingCableId: 'CBL-XV104-01',
    outgoingCableId: 'CBL-JB101-01',
    logicalConnectionReference: 'JB101-LGC-DI01',
    destinationReference: 'PLC-01 / DI-01',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Liên kết logic minh họa cho phản hồi mở van.',
      en: 'Illustrative logical link for valve open feedback.',
    },
  },
  {
    junctionBoxId: 'JB-101',
    instrumentTag: 'XV-104',
    signalId: 'XV104_CLOSED_FB',
    incomingCableId: 'CBL-XV104-01',
    outgoingCableId: 'CBL-JB101-01',
    logicalConnectionReference: 'JB101-LGC-DI02',
    destinationReference: 'PLC-01 / DI-02',
    documentReferences: ['ES-02', 'ES-03', 'ES-06', 'ES-07'],
    remarks: {
      vi: 'Liên kết logic minh họa cho phản hồi đóng van.',
      en: 'Illustrative logical link for valve closed feedback.',
    },
  },
];

/**
 * Sample loop reference data for PT-101 (ES-05).
 */
export const PT101_LOOP_REFERENCE: LoopReference = {
  documentId: 'ES-05',
  instrumentTag: 'PT-101',
  signalId: 'PT101_PV',
  channelReference: 'AI-01',
  fieldCableId: 'CBL-PT101-01',
  junctionBoxId: 'JB-101',
  trunkCableId: 'CBL-JB101-01',
  systemId: 'PLC-01',
  hmiDisplayReference: 'HMI-PT101',
  signalStandard: '4–20 mA',
  lrv: 0,
  urv: 10,
  unit: 'bar',
  signalPath: [
    'PT-101',
    'CBL-PT101-01',
    'JB-101',
    'CBL-JB101-01',
    'PLC-01 / AI-01',
    'HMI-PT101',
  ],
  scalingPoints: computeLinearScalingPoints(0, 10, 'bar', [4, 8, 12, 16, 20]),
  connections: [
    {
      from: 'PT-101',
      via: 'CBL-PT101-01',
      to: 'JB-101',
      signalId: 'PT101_PV',
      description: {
        vi: 'Tín hiệu analog 4–20 mA từ cảm biến áp suất PT-101 đến hộp nối JB-101.',
        en: '4–20 mA analog signal path from pressure transmitter PT-101 to junction box JB-101.',
      },
    },
    {
      from: 'JB-101',
      via: 'CBL-JB101-01',
      to: 'PLC-01 / AI-01',
      signalId: 'PT101_PV',
      description: {
        vi: 'Chuyển tiếp tín hiệu logic từ hộp nối JB-101 về kênh AI-01 của PLC-01.',
        en: 'Logical signal continuation from junction box JB-101 to PLC-01 channel AI-01.',
      },
    },
    {
      from: 'PLC-01 / AI-01',
      via: 'Logical Tag Scaling',
      to: 'HMI-PT101',
      signalId: 'PT101_PV',
      description: {
        vi: 'Quy đổi tuyến tính giá trị đo 0–10 bar phục vụ hiển thị minh họa HMI-PT101.',
        en: 'Linear scaling of 0–10 bar process value for illustrative display HMI-PT101.',
      },
    },
  ],
  disclaimer: {
    vi: 'Chỉ minh họa đường dẫn tín hiệu logic và quy đổi tuyến tính; không bao gồm hướng dẫn đấu nối cầu đấu, nguồn cấp thực tế hoặc phân loại NAMUR NE 43.',
    en: 'Illustrates logical signal path and linear scaling only; excludes terminal wiring instructions, actual power supply design, or NAMUR NE 43 classification.',
  },
};

export const LOOP_REFERENCES: readonly LoopReference[] = [PT101_LOOP_REFERENCE];
