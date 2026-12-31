import {
  CABLE_RECORDS,
  JUNCTION_BOX_RECORDS,
  LOOP_REFERENCES,
} from './sample-connections';
import { INSTRUMENT_DATASHEETS } from './sample-datasheets';
import { SAMPLE_DOCUMENTS } from './sample-documents';
import { INSTRUMENT_RECORDS } from './sample-instruments';
import { IO_SIGNAL_RECORDS, computeIoSummary } from './sample-io-list';
import { EQUIPMENT_RECORDS, SAMPLE_PROJECT } from './sample-project';
import type {
  EngineeringReviewSummary,
  EngineeringSampleDataset,
  ReviewFinding,
  ReviewFindingType,
  ReviewSnapshot,
} from './types';

function deepClone<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item)) as unknown as T;
  }
  const cloned: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    cloned[k] = deepClone(v);
  }
  return cloned as T;
}

/**
 * Clean, reconciled illustrative dataset (Revision R01).
 */
export const RECONCILED_SAMPLE_R01: EngineeringSampleDataset = {
  snapshotId: 'RECONCILED_SAMPLE_R01',
  revision: 'R01',
  project: deepClone(SAMPLE_PROJECT),
  documents: deepClone(SAMPLE_DOCUMENTS),
  equipment: deepClone(EQUIPMENT_RECORDS),
  pidTagReferences: ['PT-101', 'FT-102', 'LT-103', 'XV-104'],
  requiredInterfaceSignals: [
    'PT101_PV',
    'FT102_PV',
    'LT103_PV',
    'XV104_OPEN_CMD',
    'XV104_OPEN_FB',
    'XV104_CLOSED_FB',
  ],
  instruments: deepClone(INSTRUMENT_RECORDS),
  signals: deepClone(IO_SIGNAL_RECORDS),
  datasheets: deepClone(INSTRUMENT_DATASHEETS),
  loopReferences: deepClone(LOOP_REFERENCES),
  cables: deepClone(CABLE_RECORDS),
  junctionBoxSchedule: deepClone(JUNCTION_BOX_RECORDS),
};

function buildAsReceivedSample(): EngineeringSampleDataset {
  const base = deepClone(RECONCILED_SAMPLE_R01);

  // DR-001: Remove LT-103 from as-received Instrument Index (remains in pidTagReferences)
  const instruments = base.instruments.filter((inst) => inst.tag !== 'LT-103');

  // DR-002: Change PT-101 I/O List range to 0–16 bar while Datasheet remains 0–10 bar
  // DR-003: Remove XV104_CLOSED_FB from as-received I/O List (remains in requiredInterfaceSignals)
  // DR-005: Remove ES-01 (P&ID reference) from FT102_PV documentReferences
  const signals = base.signals
    .filter((sig) => sig.signalId !== 'XV104_CLOSED_FB')
    .map((sig) => {
      if (sig.signalId === 'PT101_PV' && sig.engineeringRange) {
        return {
          ...sig,
          engineeringRange: {
            ...sig.engineeringRange,
            upper: 16,
          },
        };
      }
      if (sig.signalId === 'FT102_PV') {
        return {
          ...sig,
          documentReferences: sig.documentReferences.filter((ref) => ref !== 'ES-01'),
        };
      }
      return sig;
    });

  // DR-004: Cable Schedule uses CBL-PT101-02 while Loop Diagram references CBL-PT101-01
  const cables = base.cables.map((cable) =>
    cable.cableId === 'CBL-PT101-01' ? { ...cable, cableId: 'CBL-PT101-02' } : cable
  );

  const junctionBoxSchedule = base.junctionBoxSchedule.map((entry) =>
    entry.incomingCableId === 'CBL-PT101-01'
      ? { ...entry, incomingCableId: 'CBL-PT101-02' }
      : entry
  );

  const documents = base.documents.map((doc) => ({
    ...doc,
    revision: 'R00' as const,
    status: 'AS-RECEIVED SAMPLE' as const,
  }));

  return {
    ...base,
    snapshotId: 'AS_RECEIVED_SAMPLE',
    revision: 'R00',
    project: {
      ...base.project,
      revision: 'R00',
      documentStatus: 'AS-RECEIVED SAMPLE',
    },
    documents,
    instruments,
    signals,
    cables,
    junctionBoxSchedule,
  };
}

/**
 * Isolated simulated input snapshot containing exactly 5 deliberate review discrepancies.
 */
export const AS_RECEIVED_SAMPLE: EngineeringSampleDataset = buildAsReceivedSample();

function formatRange(range: { lower: number; upper: number; unit: string } | null): string {
  if (!range) return 'N/A';
  return `${range.lower}–${range.upper} ${range.unit}`;
}

/**
 * Dynamically detects discrepancies by inspecting actual data in `asReceived`
 * and comparing against `reconciled` (when provided).
 */
export function detectReviewFindings(
  asReceived: EngineeringSampleDataset,
  reconciled: EngineeringSampleDataset = RECONCILED_SAMPLE_R01
): readonly ReviewFinding[] {
  const findings: ReviewFinding[] = [];
  const resolved = asReceived.snapshotId === 'RECONCILED_SAMPLE_R01';
  const indexTags = new Set(asReceived.instruments.map((i) => i.tag));
  const signalById = new Map(asReceived.signals.map((s) => [s.signalId, s]));
  const reconciledSignalById = new Map(reconciled.signals.map((s) => [s.signalId, s]));
  const cableIds = new Set(asReceived.cables.map((c) => c.cableId));

  // DR-001: Tag present in P&ID references but missing from Instrument Index
  for (const pidTag of asReceived.pidTagReferences) {
    if (!indexTags.has(pidTag)) {
      const reconciledInst = reconciled.instruments.find((i) => i.tag === pidTag);
      findings.push({
        findingId: 'DR-001',
        findingType: 'missing_instrument_tag',
        associatedTag: pidTag,
        sourceDocumentId: 'ES-01',
        comparisonDocumentId: 'ES-02',
        sourceValue: `${pidTag} present on P&ID`,
        comparisonValue: `${pidTag} missing from Instrument Index`,
        observation: {
          vi: `${pidTag} xuất hiện trên P&ID đầu vào nhưng thiếu trong Instrument Index đầu vào.`,
          en: `${pidTag} appears on the as-received P&ID but is missing from the as-received Instrument Index.`,
        },
        potentialImpact: {
          vi: 'Danh mục thiết bị đo và các tài liệu kỹ thuật hạ nguồn (I/O List, Cable Schedule, JB Schedule) không đầy đủ.',
          en: 'Incomplete instrument register and downstream documentation.',
        },
        recommendedAction: {
          vi: 'Xác nhận yêu cầu thiết bị đo và đối chiếu bổ sung danh mục Instrument Index theo P&ID áp dụng.',
          en: 'Confirm the instrument requirement and reconcile the instrument register with the applicable P&ID.',
        },
        clarificationResponsibility: {
          vi: 'Kỹ sư I&C / Chủ trì công nghệ',
          en: 'I&C Engineer / Process Lead',
        },
        reviewStatus: resolved ? 'Resolved in Illustrative Revision' : 'For Clarification',
        reconciledValue: reconciledInst ? `${reconciledInst.tag} included in ES-02` : 'TBC',
        resolutionNote: {
          vi: `Đã bổ sung ${pidTag} vào bản minh họa R01 sau khi đối chiếu với P&ID mẫu.`,
          en: `Added ${pidTag} to illustrative revision R01 following cross-check against the sample P&ID.`,
        },
      });
    }
  }

  // DR-002: Instrument Datasheet vs I/O List range mismatch
  for (const ds of asReceived.datasheets) {
    const ioSig = signalById.get(ds.signalId);
    if (
      ioSig?.engineeringRange &&
      (ioSig.engineeringRange.lower !== ds.measuringRange.lower ||
        ioSig.engineeringRange.upper !== ds.measuringRange.upper ||
        ioSig.engineeringRange.unit !== ds.measuringRange.unit)
    ) {
      const recSig = reconciledSignalById.get(ds.signalId);
      findings.push({
        findingId: 'DR-002',
        findingType: 'instrument_range_mismatch',
        associatedTag: ds.tag,
        associatedSignalId: ds.signalId,
        sourceDocumentId: 'ES-04',
        comparisonDocumentId: 'ES-03',
        sourceValue: formatRange(ds.measuringRange),
        comparisonValue: formatRange(ioSig.engineeringRange),
        observation: {
          vi: `${ds.tag} Datasheet ghi ${formatRange(ds.measuringRange)}, trong khi I/O List đầu vào ghi ${formatRange(ioSig.engineeringRange)}.`,
          en: `${ds.tag} Datasheet states ${formatRange(ds.measuringRange)}, whereas the as-received I/O List states ${formatRange(ioSig.engineeringRange)}.`,
        },
        potentialImpact: {
          vi: 'Sai lệch hệ số quy đổi (scaling) giữa thiết bị đo, PLC/HMI và bộ hồ sơ kỹ thuật.',
          en: 'Inconsistent engineering scaling and documentation.',
        },
        recommendedAction: {
          vi: 'Xác nhận dải hiệu chuẩn theo cơ sở thiết kế thống nhất trước khi đồng bộ tài liệu.',
          en: 'Confirm the calibrated range against the agreed design basis before document reconciliation.',
        },
        clarificationResponsibility: {
          vi: 'Kỹ sư I&C / Chủ trì dự án',
          en: 'I&C Engineer / Project Lead',
        },
        reviewStatus: resolved ? 'Resolved in Illustrative Revision' : 'For Clarification',
        reconciledValue: formatRange(recSig?.engineeringRange ?? ds.measuringRange),
        resolutionNote: {
          vi: `Phiên bản minh họa R01 thống nhất sử dụng ${formatRange(ds.measuringRange)} làm giả định mẫu.`,
          en: `Illustrative revision R01 adopts ${formatRange(ds.measuringRange)} as the sample assumption.`,
        },
      });
    }
  }

  // DR-003: Required interface signal missing from I/O List
  for (const requiredSignalId of asReceived.requiredInterfaceSignals) {
    if (!signalById.has(requiredSignalId)) {
      const recSig = reconciledSignalById.get(requiredSignalId);
      findings.push({
        findingId: 'DR-003',
        findingType: 'missing_signal_feedback',
        associatedTag: recSig?.parentTag ?? 'XV-104',
        associatedSignalId: requiredSignalId,
        sourceDocumentId: 'ES-01',
        comparisonDocumentId: 'ES-03',
        sourceValue: `${requiredSignalId} required in interface basis`,
        comparisonValue: `${requiredSignalId} missing from I/O List`,
        observation: {
          vi: `${requiredSignalId} tồn tại trong yêu cầu giao diện giả lập nhưng thiếu trong I/O List đầu vào.`,
          en: `${requiredSignalId} exists in the illustrative interface requirement but is missing from the as-received I/O List.`,
        },
        potentialImpact: {
          vi: 'Định nghĩa tín hiệu giao tiếp van–PLC không đầy đủ.',
          en: 'Incomplete signal definition.',
        },
        recommendedAction: {
          vi: 'Xác nhận yêu cầu tín hiệu phản hồi vị trí trước khi cập nhật danh mục tín hiệu.',
          en: 'Confirm feedback requirements before updating the signal register.',
        },
        clarificationResponsibility: {
          vi: 'Kỹ sư Tự động hóa / I&C',
          en: 'Automation / I&C Engineer',
        },
        reviewStatus: resolved ? 'Resolved in Illustrative Revision' : 'For Clarification',
        reconciledValue: recSig
          ? `${recSig.signalId} (${recSig.ioType} / ${recSig.channelReference})`
          : requiredSignalId,
        resolutionNote: {
          vi: `Đã bổ sung ${requiredSignalId} vào I/O List bản minh họa R01.`,
          en: `Added ${requiredSignalId} to the illustrative R01 I/O List.`,
        },
      });
    }
  }

  // DR-004: Loop Diagram cable reference mismatch against Cable Schedule
  for (const loop of asReceived.loopReferences) {
    if (!cableIds.has(loop.fieldCableId)) {
      const altCable = asReceived.cables.find(
        (c) =>
          c.signalIds.includes(loop.signalId) &&
          c.fromReference === loop.instrumentTag
      );
      findings.push({
        findingId: 'DR-004',
        findingType: 'cable_reference_mismatch',
        associatedTag: loop.instrumentTag,
        associatedSignalId: loop.signalId,
        sourceDocumentId: 'ES-05',
        comparisonDocumentId: 'ES-06',
        sourceValue: loop.fieldCableId,
        comparisonValue: altCable?.cableId ?? 'Missing cable ID',
        observation: {
          vi: `Loop Diagram tham chiếu cáp ${loop.fieldCableId}, trong khi Cable Schedule đầu vào ghi ${altCable?.cableId ?? 'thiếu mã cáp'}.`,
          en: `Loop Diagram references ${loop.fieldCableId}, while the as-received Cable Schedule references ${altCable?.cableId ?? 'a missing cable ID'}.`,
        },
        potentialImpact: {
          vi: 'Sai lệch mã nhận dạng cáp giữa các bản vẽ và danh mục kỹ thuật.',
          en: 'Inconsistent cable identification across documents.',
        },
        recommendedAction: {
          vi: 'Kiểm tra mã cáp áp dụng và đồng bộ toàn bộ các tài liệu liên quan.',
          en: 'Verify the applicable cable reference and reconcile related documentation.',
        },
        clarificationResponsibility: {
          vi: 'Kỹ sư Thiết kế E&I',
          en: 'E&I Design Engineer',
        },
        reviewStatus: resolved ? 'Resolved in Illustrative Revision' : 'Open',
        reconciledValue: loop.fieldCableId,
        resolutionNote: {
          vi: `Đã đồng bộ mã cáp về ${loop.fieldCableId} trên Cable Schedule và JB Schedule bản R01.`,
          en: `Reconciled cable ID to ${loop.fieldCableId} across Cable Schedule and JB Schedule in R01.`,
        },
      });
    }
  }

  // DR-005: Signal in I/O List missing P&ID document reference (ES-01)
  for (const sig of asReceived.signals) {
    if (!sig.documentReferences.includes('ES-01')) {
      findings.push({
        findingId: 'DR-005',
        findingType: 'missing_document_reference',
        associatedTag: sig.parentTag,
        associatedSignalId: sig.signalId,
        sourceDocumentId: 'ES-03',
        comparisonDocumentId: 'ES-01',
        sourceValue: `${sig.signalId} missing ES-01 reference`,
        comparisonValue: 'ES-01 (HL-DEMO-WTP-001-PID-001)',
        observation: {
          vi: `${sig.signalId} có trong I/O List đầu vào nhưng thiếu tham chiếu P&ID (ES-01).`,
          en: `${sig.signalId} exists in the as-received I/O List but is missing its P&ID reference (ES-01).`,
        },
        potentialImpact: {
          vi: 'Giảm khả năng truy xuất nguồn gốc tài liệu khi kiểm tra chéo.',
          en: 'Reduced document traceability.',
        },
        recommendedAction: {
          vi: 'Xác định tài liệu nguồn áp dụng và hoàn thiện tham chiếu chéo.',
          en: 'Identify the applicable source document and complete the cross-reference.',
        },
        clarificationResponsibility: {
          vi: 'Kỹ sư Quản lý hồ sơ I&C',
          en: 'I&C Documentation Engineer',
        },
        reviewStatus: resolved ? 'Resolved in Illustrative Revision' : 'Open',
        reconciledValue: 'ES-01 linked in R01',
        resolutionNote: {
          vi: `Đã bổ sung tham chiếu ES-01 cho ${sig.signalId} trong bản minh họa R01.`,
          en: `Added ES-01 cross-reference for ${sig.signalId} in illustrative revision R01.`,
        },
      });
    }
  }

  return findings;
}

/**
 * Snapshot findings detected from AS_RECEIVED_SAMPLE vs RECONCILED_SAMPLE_R01.
 */
export const AS_RECEIVED_FINDINGS: readonly ReviewFinding[] = detectReviewFindings(
  AS_RECEIVED_SAMPLE,
  RECONCILED_SAMPLE_R01
);

/**
 * Reconciled register for ES-08 (documents DR-001..DR-005 as resolved in illustrative revision R01).
 */
export const RECONCILED_FINDINGS_R01: readonly ReviewFinding[] = AS_RECEIVED_FINDINGS.map(
  (finding) => ({
    ...finding,
    reviewStatus: 'Resolved in Illustrative Revision',
  })
);

export const AS_RECEIVED_SNAPSHOT: ReviewSnapshot = {
  snapshotId: 'AS_RECEIVED_SAMPLE',
  label: {
    vi: 'Bộ hồ sơ đầu vào giả lập (chưa đối chiếu)',
    en: 'Simulated As-Received Input Package (Unreconciled)',
  },
  dataset: AS_RECEIVED_SAMPLE,
  findings: AS_RECEIVED_FINDINGS,
};

export const RECONCILED_SNAPSHOT_R01: ReviewSnapshot = {
  snapshotId: 'RECONCILED_SAMPLE_R01',
  label: {
    vi: 'Bộ hồ sơ mẫu đã đối chiếu (R01)',
    en: 'Reconciled Illustrative Package (R01)',
  },
  dataset: RECONCILED_SAMPLE_R01,
  findings: RECONCILED_FINDINGS_R01,
};

/**
 * Pure summary calculation derived strictly from the supplied dataset and findings list.
 * Distinguishes total sample documents (9) from source documents reviewed (7) and review output documents (2).
 */
export function computeEngineeringReviewSummary(
  dataset: EngineeringSampleDataset,
  findings: readonly ReviewFinding[] = AS_RECEIVED_FINDINGS
): EngineeringReviewSummary {
  const sourceDocumentsReviewed = dataset.documents.filter((d) => d.role === 'source_input').length;
  const reviewOutputDocuments = dataset.documents.filter((d) => d.role === 'review_output').length;

  const findingsByCategory: Record<ReviewFindingType, number> = {
    missing_instrument_tag: 0,
    instrument_range_mismatch: 0,
    missing_signal_feedback: 0,
    cable_reference_mismatch: 0,
    missing_document_reference: 0,
  };

  let outstandingClarifications = 0;
  let reconciledFindings = 0;

  for (const finding of findings) {
    findingsByCategory[finding.findingType] += 1;
    if (finding.reviewStatus === 'Resolved in Illustrative Revision') {
      reconciledFindings += 1;
    } else {
      outstandingClarifications += 1;
    }
  }

  return {
    totalSampleDocuments: dataset.documents.length,
    sourceDocumentsReviewed,
    reviewOutputDocuments,
    totalEquipmentRecords: dataset.equipment.length,
    totalInstrumentTags: dataset.instruments.length,
    ioSummary: computeIoSummary(dataset.signals),
    totalCableReferences: dataset.cables.length,
    totalJunctionBoxEntries: dataset.junctionBoxSchedule.length,
    totalFindings: findings.length,
    findingsByCategory,
    outstandingClarifications,
    reconciledFindings,
  };
}
