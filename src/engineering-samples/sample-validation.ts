import { computeIoSummary } from './sample-io-list';
import type {
  EngineeringSampleDataset,
  LocalizedText,
  ReviewFinding,
  ReviewStatus,
  SampleRevision,
  ValidationCategory,
  ValidationIssue,
  ValidationResult,
  ValidationSeverity,
} from './types';

const ALLOWED_REVISIONS = new Set<SampleRevision>(['R00', 'R01']);
const ALLOWED_REVIEW_STATUSES = new Set<ReviewStatus>([
  'Open',
  'For Clarification',
  'Resolved in Illustrative Revision',
]);

function hasBilingualText(text: LocalizedText | undefined | null): boolean {
  if (!text) return false;
  return text.vi.trim().length > 0 && text.en.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function pushIssue(
  issues: ValidationIssue[],
  severity: ValidationSeverity,
  category: ValidationCategory,
  code: string,
  recordId: string,
  field: string,
  vi: string,
  en: string,
  relatedRecordId?: string
): void {
  issues.push({
    severity,
    category,
    code,
    recordId,
    field,
    ...(relatedRecordId ? { relatedRecordId } : {}),
    message: { vi, en },
  });
}

export interface ValidateOptions {
  readonly expectedFindings?: readonly ReviewFinding[];
  readonly expectedSummaryTotals?: {
    readonly documents?: number;
    readonly instruments?: number;
    readonly ioTotal?: number;
  };
}

/**
 * Validates an EngineeringSampleDataset across all 25 structural, cross-reference,
 * review-discrepancy, and informational TBC rules without mutating the dataset.
 *
 * NOTE: 0 validation errors means the illustrative dataset is internally consistent —
 * it does NOT mean the documents are approved or suitable for construction.
 */
export function validateEngineeringSampleData(
  dataset: EngineeringSampleDataset,
  options: ValidateOptions = {}
): ValidationResult {
  const issues: ValidationIssue[] = [];

  // 20. Project bilingual text
  if (
    !hasBilingualText(dataset.project.projectName) ||
    !hasBilingualText(dataset.project.discipline) ||
    !hasBilingualText(dataset.project.projectType) ||
    !hasBilingualText(dataset.project.disclaimer)
  ) {
    pushIssue(
      issues,
      'error',
      'structural',
      'MISSING_BILINGUAL_TEXT',
      dataset.project.projectCode,
      'project',
      'Thiếu nội dung song ngữ VI/EN ở thông tin dự án.',
      'Missing VI/EN bilingual text in project metadata.'
    );
  }

  // 01, 02, 03, 20, 21. Documents
  const docIds = new Set<string>();
  const docNumbers = new Set<string>();
  const docAnchors = new Set<string>();
  for (const doc of dataset.documents) {
    if (docIds.has(doc.id)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_DOCUMENT_ID',
        doc.id,
        'id',
        `Trùng mã tài liệu ${doc.id}.`,
        `Duplicate document ID ${doc.id}.`
      );
    }
    docIds.add(doc.id);

    if (docNumbers.has(doc.documentNumber)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_DOCUMENT_NUMBER',
        doc.id,
        'documentNumber',
        `Trùng số hiệu tài liệu ${doc.documentNumber}.`,
        `Duplicate document number ${doc.documentNumber}.`
      );
    }
    docNumbers.add(doc.documentNumber);

    if (docAnchors.has(doc.anchor)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_DOCUMENT_ANCHOR',
        doc.id,
        'anchor',
        `Trùng anchor tài liệu ${doc.anchor}.`,
        `Duplicate document anchor ${doc.anchor}.`
      );
    }
    docAnchors.add(doc.anchor);

    if (!ALLOWED_REVISIONS.has(doc.revision)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INVALID_DOCUMENT_REVISION',
        doc.id,
        'revision',
        `Phiên bản tài liệu không hợp lệ: ${doc.revision}.`,
        `Invalid document revision: ${doc.revision}.`
      );
    }

    if (
      !hasBilingualText(doc.title) ||
      !hasBilingualText(doc.description) ||
      !hasBilingualText(doc.purpose)
    ) {
      pushIssue(
        issues,
        'error',
        'structural',
        'MISSING_BILINGUAL_TEXT',
        doc.id,
        'title/description/purpose',
        `Tài liệu ${doc.id} thiếu nội dung song ngữ VI/EN.`,
        `Document ${doc.id} is missing VI/EN bilingual text.`
      );
    }
  }

  for (const doc of dataset.documents) {
    for (const relId of doc.relatedDocumentIds) {
      if (!docIds.has(relId)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_DOCUMENT_REF',
          doc.id,
          'relatedDocumentIds',
          `Tài liệu ${doc.id} tham chiếu tới tài liệu không tồn tại ${relId}.`,
          `Document ${doc.id} references unknown document ${relId}.`,
          relId
        );
      }
    }
  }

  // 05. Equipment
  const equipmentIds = new Set<string>();
  for (const eq of dataset.equipment) {
    if (equipmentIds.has(eq.equipmentId)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_EQUIPMENT_ID',
        eq.equipmentId,
        'equipmentId',
        `Trùng mã thiết bị công nghệ ${eq.equipmentId}.`,
        `Duplicate equipment ID ${eq.equipmentId}.`
      );
    }
    equipmentIds.add(eq.equipmentId);

    if (!hasBilingualText(eq.name) || !hasBilingualText(eq.description)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'MISSING_BILINGUAL_TEXT',
        eq.equipmentId,
        'name/description',
        `Thiết bị ${eq.equipmentId} thiếu nội dung song ngữ VI/EN.`,
        `Equipment ${eq.equipmentId} is missing VI/EN bilingual text.`
      );
    }

    for (const docRef of eq.documentReferences) {
      if (!docIds.has(docRef)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_DOCUMENT_REF',
          eq.equipmentId,
          'documentReferences',
          `Thiết bị ${eq.equipmentId} tham chiếu tài liệu không tồn tại ${docRef}.`,
          `Equipment ${eq.equipmentId} references unknown document ${docRef}.`,
          docRef
        );
      }
    }
  }

  // 04, 09, 10, 14, 15, 20, 25. Instruments
  const instrumentByTag = new Map<string, (typeof dataset.instruments)[number]>();
  for (const inst of dataset.instruments) {
    if (instrumentByTag.has(inst.tag)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_INSTRUMENT_TAG',
        inst.tag,
        'tag',
        `Trùng mã tag thiết bị đo ${inst.tag}.`,
        `Duplicate instrument tag ${inst.tag}.`
      );
    } else {
      instrumentByTag.set(inst.tag, inst);
    }

    if (
      !hasBilingualText(inst.instrumentType) ||
      !hasBilingualText(inst.service) ||
      !hasBilingualText(inst.notes)
    ) {
      pushIssue(
        issues,
        'error',
        'structural',
        'MISSING_BILINGUAL_TEXT',
        inst.tag,
        'instrumentType/service/notes',
        `Tag ${inst.tag} thiếu nội dung song ngữ VI/EN.`,
        `Instrument ${inst.tag} is missing VI/EN bilingual text.`
      );
    }

    if (!equipmentIds.has(inst.systemId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_EQUIPMENT_REF',
        inst.tag,
        'systemId',
        `Tag ${inst.tag} tham chiếu hệ thống không tồn tại ${inst.systemId}.`,
        `Instrument ${inst.tag} references unknown system ${inst.systemId}.`,
        inst.systemId
      );
    }

    for (const eqId of inst.associatedEquipmentIds) {
      if (!equipmentIds.has(eqId)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_EQUIPMENT_REF',
          inst.tag,
          'associatedEquipmentIds',
          `Tag ${inst.tag} liên kết tới thiết bị không tồn tại ${eqId}.`,
          `Instrument ${inst.tag} references unknown equipment ${eqId}.`,
          eqId
        );
      }
    }

    for (const docRef of inst.documentReferences) {
      if (!docIds.has(docRef)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_DOCUMENT_REF',
          inst.tag,
          'documentReferences',
          `Tag ${inst.tag} tham chiếu tài liệu không tồn tại ${docRef}.`,
          `Instrument ${inst.tag} references unknown document ${docRef}.`,
          docRef
        );
      }
    }

    const isAnalog = inst.ioTypes.includes('AI') || inst.ioTypes.includes('AO');
    if (isAnalog && !inst.range) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INVALID_ENGINEERING_RANGE',
        inst.tag,
        'range',
        `Thiết bị analog ${inst.tag} thiếu dải đo kỹ thuật.`,
        `Analog instrument ${inst.tag} is missing an engineering range.`
      );
    }
    if (!isAnalog && inst.range !== null) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INVALID_ENGINEERING_RANGE',
        inst.tag,
        'range',
        `Thiết bị số ${inst.tag} không nên gán dải đo analog.`,
        `Digital instrument ${inst.tag} should not carry an analog engineering range.`
      );
    }
    if (inst.range) {
      if (!isFiniteNumber(inst.range.lower) || !isFiniteNumber(inst.range.upper)) {
        pushIssue(
          issues,
          'error',
          'structural',
          'NON_FINITE_NUMBER',
          inst.tag,
          'range',
          `Dải đo của ${inst.tag} chứa giá trị không hữu hạn (NaN/Infinity).`,
          `Range for ${inst.tag} contains a non-finite number (NaN/Infinity).`
        );
      } else if (inst.range.lower >= inst.range.upper) {
        pushIssue(
          issues,
          'error',
          'structural',
          'RANGE_ORDER_INVALID',
          inst.tag,
          'range',
          `Cận dưới phải nhỏ hơn cận trên cho ${inst.tag}.`,
          `Lower range must be less than upper range for ${inst.tag}.`
        );
      }
    }
  }

  // Review discrepancy check DR-001: Tag in P&ID references missing from Instrument Index
  for (const pidTag of dataset.pidTagReferences) {
    if (!instrumentByTag.has(pidTag)) {
      pushIssue(
        issues,
        'warning',
        'review_discrepancy',
        'DR-001_MISSING_INSTRUMENT_TAG',
        pidTag,
        'pidTagReferences',
        `${pidTag} có trên P&ID nhưng thiếu trong Instrument Index.`,
        `${pidTag} is listed on P&ID references but missing from the Instrument Index.`,
        'ES-02'
      );
    }
  }

  // 06, 07, 08, 10, 14, 15, 16, 17, 18, 19, 20, 25. Signals (I/O List)
  const signalById = new Map<string, (typeof dataset.signals)[number]>();
  const channelSet = new Set<string>();
  const digitalCountsByTag = new Map<string, { di: number; doCount: number }>();

  for (const sig of dataset.signals) {
    if (signalById.has(sig.signalId)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_SIGNAL_ID',
        sig.signalId,
        'signalId',
        `Trùng mã tín hiệu ${sig.signalId}.`,
        `Duplicate signal ID ${sig.signalId}.`
      );
    } else {
      signalById.set(sig.signalId, sig);
    }

    const chKey = `${sig.systemId}::${sig.channelReference}`;
    if (channelSet.has(chKey)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_LOGICAL_CHANNEL',
        sig.signalId,
        'channelReference',
        `Trùng kênh PLC logic ${sig.channelReference} trên ${sig.systemId}.`,
        `Duplicate logical PLC channel ${sig.channelReference} on ${sig.systemId}.`
      );
    }
    channelSet.add(chKey);

    if (!hasBilingualText(sig.description) || !hasBilingualText(sig.remarks)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'MISSING_BILINGUAL_TEXT',
        sig.signalId,
        'description/remarks',
        `Tín hiệu ${sig.signalId} thiếu nội dung song ngữ VI/EN.`,
        `Signal ${sig.signalId} is missing VI/EN bilingual text.`
      );
    }

    const parent = instrumentByTag.get(sig.parentTag);
    if (!parent) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_PARENT_INSTRUMENT',
        sig.signalId,
        'parentTag',
        `Tín hiệu ${sig.signalId} tham chiếu tag cha không tồn tại ${sig.parentTag}.`,
        `Signal ${sig.signalId} references unknown parent instrument ${sig.parentTag}.`,
        sig.parentTag
      );
    } else {
      if (!parent.ioTypes.includes(sig.ioType)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'INCONSISTENT_SIGNAL_TYPE',
          sig.signalId,
          'ioType',
          `Loại tín hiệu ${sig.ioType} của ${sig.signalId} không khớp với ${parent.tag}.`,
          `Signal type ${sig.ioType} on ${sig.signalId} is inconsistent with parent ${parent.tag}.`,
          parent.tag
        );
      }

      if (parent.range && sig.engineeringRange) {
        if (parent.range.unit !== sig.engineeringRange.unit) {
          pushIssue(
            issues,
            'error',
            'cross_reference',
            'INCONSISTENT_UNIT',
            sig.signalId,
            'engineeringRange.unit',
            `Đơn vị ${sig.engineeringRange.unit} của ${sig.signalId} không khớp với ${parent.range.unit} của ${parent.tag}.`,
            `Unit ${sig.engineeringRange.unit} on ${sig.signalId} mismatches ${parent.range.unit} on ${parent.tag}.`,
            parent.tag
          );
        } else if (
          parent.range.lower !== sig.engineeringRange.lower ||
          parent.range.upper !== sig.engineeringRange.upper
        ) {
          pushIssue(
            issues,
            'warning',
            'review_discrepancy',
            'ANALOG_RANGE_MISMATCH',
            sig.signalId,
            'engineeringRange',
            `Dải đo ${sig.engineeringRange.lower}–${sig.engineeringRange.upper} ${sig.engineeringRange.unit} của ${sig.signalId} không khớp với ${parent.range.lower}–${parent.range.upper} ${parent.range.unit}.`,
            `Range ${sig.engineeringRange.lower}–${sig.engineeringRange.upper} ${sig.engineeringRange.unit} on ${sig.signalId} mismatches ${parent.range.lower}–${parent.range.upper} ${parent.range.unit}.`,
            parent.tag
          );
        }
      }
    }

    if (!equipmentIds.has(sig.systemId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_EQUIPMENT_REF',
        sig.signalId,
        'systemId',
        `Tín hiệu ${sig.signalId} tham chiếu hệ thống không tồn tại ${sig.systemId}.`,
        `Signal ${sig.signalId} references unknown system ${sig.systemId}.`,
        sig.systemId
      );
    }

    for (const docRef of sig.documentReferences) {
      if (!docIds.has(docRef)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_DOCUMENT_REF',
          sig.signalId,
          'documentReferences',
          `Tín hiệu ${sig.signalId} tham chiếu tài liệu không tồn tại ${docRef}.`,
          `Signal ${sig.signalId} references unknown document ${docRef}.`,
          docRef
        );
      }
    }

    // DR-005: Missing P&ID reference ES-01
    if (!sig.documentReferences.includes('ES-01')) {
      pushIssue(
        issues,
        'warning',
        'review_discrepancy',
        'DR-005_MISSING_PID_REF',
        sig.signalId,
        'documentReferences',
        `Tín hiệu ${sig.signalId} thiếu tham chiếu P&ID (ES-01).`,
        `Signal ${sig.signalId} is missing its P&ID cross-reference (ES-01).`,
        'ES-01'
      );
    }

    const isAnalog = sig.ioType === 'AI' || sig.ioType === 'AO';
    if (isAnalog && !sig.engineeringRange) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INVALID_ENGINEERING_RANGE',
        sig.signalId,
        'engineeringRange',
        `Tín hiệu analog ${sig.signalId} thiếu dải quy đổi.`,
        `Analog signal ${sig.signalId} is missing an engineering range.`
      );
    }
    if (!isAnalog && sig.engineeringRange !== null) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INVALID_ENGINEERING_RANGE',
        sig.signalId,
        'engineeringRange',
        `Tín hiệu số ${sig.signalId} không nên có dải đo analog.`,
        `Digital signal ${sig.signalId} should not carry an analog range.`
      );
    }
    if (sig.engineeringRange) {
      if (
        !isFiniteNumber(sig.engineeringRange.lower) ||
        !isFiniteNumber(sig.engineeringRange.upper)
      ) {
        pushIssue(
          issues,
          'error',
          'structural',
          'NON_FINITE_NUMBER',
          sig.signalId,
          'engineeringRange',
          `Dải quy đổi của ${sig.signalId} chứa giá trị không hữu hạn (NaN/Infinity).`,
          `Engineering range for ${sig.signalId} contains a non-finite number.`
        );
      } else if (sig.engineeringRange.lower >= sig.engineeringRange.upper) {
        pushIssue(
          issues,
          'error',
          'structural',
          'RANGE_ORDER_INVALID',
          sig.signalId,
          'engineeringRange',
          `Cận dưới phải nhỏ hơn cận trên cho ${sig.signalId}.`,
          `Lower range must be less than upper range for ${sig.signalId}.`
        );
      }
    }

    if (sig.ioType === 'DI' || sig.ioType === 'DO') {
      const entry = digitalCountsByTag.get(sig.parentTag) ?? { di: 0, doCount: 0 };
      if (sig.ioType === 'DI') entry.di += 1;
      if (sig.ioType === 'DO') entry.doCount += 1;
      digitalCountsByTag.set(sig.parentTag, entry);
    }
  }

  // 17. Validate digital configuration counts (e.g., XV-104: 1 DO, 2 DI)
  for (const inst of dataset.instruments) {
    if (inst.digitalConfiguration) {
      const actual = digitalCountsByTag.get(inst.tag) ?? { di: 0, doCount: 0 };
      if (
        actual.di !== inst.digitalConfiguration.diCount ||
        actual.doCount !== inst.digitalConfiguration.doCount
      ) {
        pushIssue(
          issues,
          'warning',
          'review_discrepancy',
          'INVALID_DIGITAL_CONFIG',
          inst.tag,
          'digitalConfiguration',
          `Cấu hình DI/DO của ${inst.tag} là ${actual.di} DI / ${actual.doCount} DO, khác với cấu hình dự kiến ${inst.digitalConfiguration.diCount} DI / ${inst.digitalConfiguration.doCount} DO.`,
          `Digital configuration for ${inst.tag} has ${actual.di} DI / ${actual.doCount} DO, expected ${inst.digitalConfiguration.diCount} DI / ${inst.digitalConfiguration.doCount} DO.`
        );
      }
    }
  }

  // DR-003: Missing required interface signals
  for (const reqSig of dataset.requiredInterfaceSignals) {
    if (!signalById.has(reqSig)) {
      pushIssue(
        issues,
        'warning',
        'review_discrepancy',
        'DR-003_MISSING_SIGNAL_FEEDBACK',
        reqSig,
        'requiredInterfaceSignals',
        `Thiếu tín hiệu yêu cầu ${reqSig} trong I/O List.`,
        `Required interface signal ${reqSig} is missing from the I/O List.`,
        'ES-03'
      );
    }
  }

  // Datasheets & Informational TBC items
  for (const ds of dataset.datasheets) {
    if (!docIds.has(ds.documentId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_DOCUMENT_REF',
        ds.tag,
        'documentId',
        `Datasheet ${ds.tag} tham chiếu tài liệu không tồn tại ${ds.documentId}.`,
        `Datasheet ${ds.tag} references unknown document ${ds.documentId}.`,
        ds.documentId
      );
    }
    if (!instrumentByTag.has(ds.tag)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_PARENT_INSTRUMENT',
        ds.documentNumber,
        'tag',
        `Datasheet tham chiếu tag không tồn tại ${ds.tag}.`,
        `Datasheet references unknown instrument tag ${ds.tag}.`,
        ds.tag
      );
    }
    const sig = signalById.get(ds.signalId);
    if (!sig) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_SIGNAL_REF',
        ds.documentNumber,
        'signalId',
        `Datasheet ${ds.tag} tham chiếu tín hiệu không tồn tại ${ds.signalId}.`,
        `Datasheet ${ds.tag} references unknown signal ${ds.signalId}.`,
        ds.signalId
      );
    } else if (sig.engineeringRange) {
      if (sig.engineeringRange.unit !== ds.measuringRange.unit) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'INCONSISTENT_UNIT',
          ds.documentNumber,
          'measuringRange.unit',
          `Đơn vị Datasheet ${ds.measuringRange.unit} khác với I/O List ${sig.engineeringRange.unit}.`,
          `Datasheet unit ${ds.measuringRange.unit} mismatches I/O List unit ${sig.engineeringRange.unit}.`,
          sig.signalId
        );
      } else if (
        sig.engineeringRange.lower !== ds.measuringRange.lower ||
        sig.engineeringRange.upper !== ds.measuringRange.upper
      ) {
        pushIssue(
          issues,
          'warning',
          'review_discrepancy',
          'DR-002_DATASHEET_IO_RANGE_MISMATCH',
          ds.tag,
          'measuringRange',
          `Datasheet ghi ${ds.measuringRange.lower}–${ds.measuringRange.upper} ${ds.measuringRange.unit} nhưng I/O List ghi ${sig.engineeringRange.lower}–${sig.engineeringRange.upper} ${sig.engineeringRange.unit}.`,
          `Datasheet states ${ds.measuringRange.lower}–${ds.measuringRange.upper} ${ds.measuringRange.unit} while I/O List states ${sig.engineeringRange.lower}–${sig.engineeringRange.upper} ${sig.engineeringRange.unit}.`,
          sig.signalId
        );
      }
    }

    for (const grp of ds.groups) {
      for (const field of grp.fields) {
        if (field.valueKind === 'to_be_confirmed') {
          pushIssue(
            issues,
            'info',
            'informational',
            'TBC_FIELD',
            ds.tag,
            `${grp.groupCode}.${field.key}`,
            `Trường ${field.label.vi} đang ở trạng thái TBC (cần xác nhận khi có hồ sơ dự án thực tế).`,
            `Field ${field.label.en} is TBC (to be confirmed for actual project design).`
          );
        }
      }
    }
  }

  // 11, 12, 23. Cables & orphan signal/cable detection
  const cableIds = new Set<string>();
  const signalsCoveredByCable = new Set<string>();
  for (const cable of dataset.cables) {
    if (cableIds.has(cable.cableId)) {
      pushIssue(
        issues,
        'error',
        'structural',
        'DUP_CABLE_ID',
        cable.cableId,
        'cableId',
        `Trùng mã cáp ${cable.cableId}.`,
        `Duplicate cable ID ${cable.cableId}.`
      );
    }
    cableIds.add(cable.cableId);

    if (cable.signalIds.length === 0) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'ORPHAN_CABLE',
        cable.cableId,
        'signalIds',
        `Cáp ${cable.cableId} không liên kết tín hiệu nào.`,
        `Cable ${cable.cableId} has no associated signals.`
      );
    }

    for (const tag of cable.associatedInstrumentTags) {
      if (!instrumentByTag.has(tag)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_PARENT_INSTRUMENT',
          cable.cableId,
          'associatedInstrumentTags',
          `Cáp ${cable.cableId} tham chiếu tag không tồn tại ${tag}.`,
          `Cable ${cable.cableId} references unknown instrument tag ${tag}.`,
          tag
        );
      }
    }

    for (const sid of cable.signalIds) {
      signalsCoveredByCable.add(sid);
      if (!signalById.has(sid)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_SIGNAL_REF',
          cable.cableId,
          'signalIds',
          `Cáp ${cable.cableId} tham chiếu tín hiệu không tồn tại ${sid}.`,
          `Cable ${cable.cableId} references unknown signal ${sid}.`,
          sid
        );
      }
    }

    for (const docRef of cable.documentReferences) {
      if (!docIds.has(docRef)) {
        pushIssue(
          issues,
          'error',
          'cross_reference',
          'MISSING_DOCUMENT_REF',
          cable.cableId,
          'documentReferences',
          `Cáp ${cable.cableId} tham chiếu tài liệu không tồn tại ${docRef}.`,
          `Cable ${cable.cableId} references unknown document ${docRef}.`,
          docRef
        );
      }
    }
  }

  for (const sig of dataset.signals) {
    if (!signalsCoveredByCable.has(sig.signalId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'ORPHAN_SIGNAL',
        sig.signalId,
        'cables',
        `Tín hiệu mồ côi ${sig.signalId} không có tham chiếu cáp tương ứng.`,
        `Orphan signal ${sig.signalId} has no matching cable reference.`
      );
    }
  }

  // 13. Junction Box Schedule
  for (const jb of dataset.junctionBoxSchedule) {
    if (!equipmentIds.has(jb.junctionBoxId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_JB_REF',
        jb.logicalConnectionReference,
        'junctionBoxId',
        `Hộp nối không tồn tại ${jb.junctionBoxId}.`,
        `Unknown junction box reference ${jb.junctionBoxId}.`,
        jb.junctionBoxId
      );
    }
    if (!instrumentByTag.has(jb.instrumentTag)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_PARENT_INSTRUMENT',
        jb.logicalConnectionReference,
        'instrumentTag',
        `Bảng JB tham chiếu tag không tồn tại ${jb.instrumentTag}.`,
        `JB schedule references unknown instrument tag ${jb.instrumentTag}.`,
        jb.instrumentTag
      );
    }
    if (!signalById.has(jb.signalId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_SIGNAL_REF',
        jb.logicalConnectionReference,
        'signalId',
        `Bảng JB tham chiếu tín hiệu không tồn tại ${jb.signalId}.`,
        `JB schedule references unknown signal ${jb.signalId}.`,
        jb.signalId
      );
    }
    if (!cableIds.has(jb.incomingCableId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_CABLE_REF',
        jb.logicalConnectionReference,
        'incomingCableId',
        `Bảng JB tham chiếu cáp đến không tồn tại ${jb.incomingCableId}.`,
        `JB schedule references unknown incoming cable ${jb.incomingCableId}.`,
        jb.incomingCableId
      );
    }
    if (!cableIds.has(jb.outgoingCableId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_CABLE_REF',
        jb.logicalConnectionReference,
        'outgoingCableId',
        `Bảng JB tham chiếu cáp đi không tồn tại ${jb.outgoingCableId}.`,
        `JB schedule references unknown outgoing cable ${jb.outgoingCableId}.`,
        jb.outgoingCableId
      );
    }
  }

  // Loop references & DR-004 cable reference mismatch
  for (const loop of dataset.loopReferences) {
    if (!isFiniteNumber(loop.lrv) || !isFiniteNumber(loop.urv) || loop.lrv >= loop.urv) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INVALID_ENGINEERING_RANGE',
        loop.instrumentTag,
        'loop.lrv/urv',
        `Dải đo vòng đo ${loop.instrumentTag} không hợp lệ.`,
        `Loop range for ${loop.instrumentTag} is invalid.`
      );
    }
    for (const pt of loop.scalingPoints) {
      if (
        !isFiniteNumber(pt.currentMa) ||
        !isFiniteNumber(pt.percentSpan) ||
        !isFiniteNumber(pt.engineeringValue)
      ) {
        pushIssue(
          issues,
          'error',
          'structural',
          'NON_FINITE_NUMBER',
          loop.instrumentTag,
          'scalingPoints',
          `Điểm quy đổi vòng đo ${loop.instrumentTag} chứa giá trị không hữu hạn.`,
          `Scaling point for ${loop.instrumentTag} contains a non-finite number.`
        );
      }
    }
    if (!equipmentIds.has(loop.junctionBoxId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_JB_REF',
        loop.instrumentTag,
        'junctionBoxId',
        `Loop Diagram ${loop.instrumentTag} tham chiếu hộp nối không tồn tại ${loop.junctionBoxId}.`,
        `Loop Diagram ${loop.instrumentTag} references unknown junction box ${loop.junctionBoxId}.`,
        loop.junctionBoxId
      );
    }
    if (!cableIds.has(loop.fieldCableId)) {
      pushIssue(
        issues,
        'warning',
        'review_discrepancy',
        'DR-004_CABLE_REFERENCE_MISMATCH',
        loop.instrumentTag,
        'fieldCableId',
        `Loop Diagram tham chiếu ${loop.fieldCableId} không có trong Cable Schedule.`,
        `Loop Diagram references ${loop.fieldCableId} which is absent from the Cable Schedule.`,
        loop.fieldCableId
      );
    }
    if (!cableIds.has(loop.trunkCableId)) {
      pushIssue(
        issues,
        'error',
        'cross_reference',
        'MISSING_CABLE_REF',
        loop.instrumentTag,
        'trunkCableId',
        `Loop Diagram ${loop.instrumentTag} tham chiếu cáp trục không tồn tại ${loop.trunkCableId}.`,
        `Loop Diagram ${loop.instrumentTag} references unknown trunk cable ${loop.trunkCableId}.`,
        loop.trunkCableId
      );
    }
  }

  // 22. Review findings status validation (when supplied)
  if (options.expectedFindings) {
    for (const finding of options.expectedFindings) {
      if (!ALLOWED_REVIEW_STATUSES.has(finding.reviewStatus)) {
        pushIssue(
          issues,
          'error',
          'structural',
          'INVALID_REVIEW_STATUS',
          finding.findingId,
          'reviewStatus',
          `Trạng thái rà soát không hợp lệ: ${finding.reviewStatus}.`,
          `Invalid review status: ${finding.reviewStatus}.`
        );
      }
      if (
        !hasBilingualText(finding.observation) ||
        !hasBilingualText(finding.potentialImpact) ||
        !hasBilingualText(finding.recommendedAction) ||
        !hasBilingualText(finding.clarificationResponsibility) ||
        !hasBilingualText(finding.resolutionNote)
      ) {
        pushIssue(
          issues,
          'error',
          'structural',
          'MISSING_BILINGUAL_TEXT',
          finding.findingId,
          'findingText',
          `Finding ${finding.findingId} thiếu nội dung song ngữ VI/EN.`,
          `Finding ${finding.findingId} is missing VI/EN bilingual text.`
        );
      }
    }
  }

  // 24. Summary totals verification (when supplied)
  const ioSummary = computeIoSummary(dataset.signals);
  if (options.expectedSummaryTotals) {
    const exp = options.expectedSummaryTotals;
    if (exp.documents !== undefined && exp.documents !== dataset.documents.length) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INCORRECT_SUMMARY_TOTAL',
        dataset.snapshotId,
        'documents.length',
        `Tổng tài liệu thực tế (${dataset.documents.length}) khác với giá trị kỳ vọng (${exp.documents}).`,
        `Document count (${dataset.documents.length}) mismatches expected (${exp.documents}).`
      );
    }
    if (exp.instruments !== undefined && exp.instruments !== dataset.instruments.length) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INCORRECT_SUMMARY_TOTAL',
        dataset.snapshotId,
        'instruments.length',
        `Tổng tag thiết bị đo thực tế (${dataset.instruments.length}) khác với giá trị kỳ vọng (${exp.instruments}).`,
        `Instrument tag count (${dataset.instruments.length}) mismatches expected (${exp.instruments}).`
      );
    }
    if (exp.ioTotal !== undefined && exp.ioTotal !== ioSummary.total) {
      pushIssue(
        issues,
        'error',
        'structural',
        'INCORRECT_SUMMARY_TOTAL',
        dataset.snapshotId,
        'ioSummary.total',
        `Tổng điểm I/O thực tế (${ioSummary.total}) khác với giá trị kỳ vọng (${exp.ioTotal}).`,
        `I/O point total (${ioSummary.total}) mismatches expected (${exp.ioTotal}).`
      );
    }
  }

  const structuralErrors = issues.filter((i) => i.category === 'structural');
  const crossReferenceErrors = issues.filter((i) => i.category === 'cross_reference');
  const reviewDiscrepancies = issues.filter((i) => i.category === 'review_discrepancy');
  const informationalItems = issues.filter((i) => i.category === 'informational');

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const infoCount = issues.filter((i) => i.severity === 'info').length;

  return {
    isValid: errorCount === 0 && reviewDiscrepancies.length === 0,
    structuralErrors,
    crossReferenceErrors,
    reviewDiscrepancies,
    informationalItems,
    issues,
    summary: {
      errorCount,
      warningCount,
      infoCount,
      ioSummary,
    },
  };
}
