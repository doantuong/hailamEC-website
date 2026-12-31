/**
 * Pure TypeScript domain types for the Hải Lam E&C Engineering Sample Portfolio (Phase 12L.1).
 *
 * Rules:
 * - Zero DOM, window, Node.js, or React dependencies.
 * - Single engineering dataset with localized display text (VI/EN).
 * - Clear separation of defined values, illustrative assumptions, TBC, and N/A.
 */

export type SampleLanguage = 'vi' | 'en';

export interface LocalizedText {
  readonly vi: string;
  readonly en: string;
}

export type SampleRevision = 'R00' | 'R01';

export type SampleDocumentStatus =
  | 'ILLUSTRATIVE SAMPLE'
  | 'AS-RECEIVED SAMPLE'
  | 'NOT FOR CONSTRUCTION';

export type SampleDocumentId =
  | 'ES-01'
  | 'ES-02'
  | 'ES-03'
  | 'ES-04'
  | 'ES-05'
  | 'ES-06'
  | 'ES-07'
  | 'ES-08'
  | 'ES-09';

export type SampleDocumentRole = 'source_input' | 'review_output';

export type SampleDocumentFormat = 'HTML' | 'CSV' | 'PDF' | 'DWG' | 'XLSX';

export type EngineeringValueKind =
  | 'defined_sample'
  | 'illustrative_assumption'
  | 'to_be_confirmed'
  | 'not_applicable';

export type IoSignalType = 'AI' | 'AO' | 'DI' | 'DO';

export type SignalCategory = 'analog' | 'digital' | 'mixed_marshalling';

export type EngineeringUnit = 'bar' | 'm³/h' | 'm';

export type InstrumentTag = 'PT-101' | 'FT-102' | 'LT-103' | 'XV-104' | (string & {});

export type EquipmentId = 'TK-101' | 'P-101' | 'JB-101' | 'PLC-01' | 'HMI-01' | (string & {});

export interface SampleProject {
  readonly projectCode: string;
  readonly projectName: LocalizedText;
  readonly discipline: LocalizedText;
  readonly revision: SampleRevision;
  readonly documentStatus: SampleDocumentStatus;
  readonly drawingStatus: 'NOT FOR CONSTRUCTION';
  readonly companyLegalName: string;
  readonly brandName: string;
  readonly projectType: LocalizedText;
  readonly disclaimer: LocalizedText;
  readonly assumptions: readonly LocalizedText[];
}

export interface SampleDocument {
  readonly id: SampleDocumentId;
  readonly documentNumber: string;
  readonly title: LocalizedText;
  readonly revision: SampleRevision;
  readonly status: SampleDocumentStatus;
  readonly drawingStatus: 'NOT FOR CONSTRUCTION';
  readonly discipline: LocalizedText;
  readonly role: SampleDocumentRole;
  readonly anchor: string;
  readonly description: LocalizedText;
  readonly purpose: LocalizedText;
  readonly relatedDocumentIds: readonly SampleDocumentId[];
  readonly availableFormats: readonly SampleDocumentFormat[];
  readonly relatedServiceSlugs: readonly string[];
}

export interface EngineeringRange {
  readonly lower: number;
  readonly upper: number;
  readonly unit: EngineeringUnit;
  readonly basis: 'defined_sample' | 'illustrative';
  readonly basisNote?: LocalizedText;
}

export interface EquipmentRecord {
  readonly equipmentId: EquipmentId;
  readonly name: LocalizedText;
  readonly category: 'tank' | 'pump' | 'junction_box' | 'controller' | 'hmi';
  readonly description: LocalizedText;
  readonly documentReferences: readonly SampleDocumentId[];
}

export interface DigitalSignalConfiguration {
  readonly diCount: number;
  readonly doCount: number;
}

export interface InstrumentRecord {
  readonly tag: InstrumentTag;
  readonly instrumentType: LocalizedText;
  readonly service: LocalizedText;
  readonly signalStandard: string;
  readonly systemId: EquipmentId;
  readonly ioTypes: readonly IoSignalType[];
  readonly range: EngineeringRange | null;
  readonly rangeKind: EngineeringValueKind;
  readonly digitalConfiguration?: DigitalSignalConfiguration;
  readonly associatedEquipmentIds: readonly EquipmentId[];
  readonly documentReferences: readonly SampleDocumentId[];
  readonly notes: LocalizedText;
}

export interface SignalRecord {
  readonly signalId: string;
  readonly parentTag: InstrumentTag;
  readonly description: LocalizedText;
  readonly ioType: IoSignalType;
  readonly channelReference: string;
  readonly signalStandard: string;
  readonly systemId: EquipmentId;
  readonly engineeringRange: EngineeringRange | null;
  readonly documentReferences: readonly SampleDocumentId[];
  readonly remarks: LocalizedText;
}

export interface DatasheetField {
  readonly key: string;
  readonly label: LocalizedText;
  readonly valueKind: EngineeringValueKind;
  readonly value?: string | number | null;
  readonly unit?: string;
  readonly note?: LocalizedText;
}

export interface DatasheetGroup {
  readonly groupCode: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  readonly title: LocalizedText;
  readonly fields: readonly DatasheetField[];
}

export interface InstrumentDatasheet {
  readonly documentId: SampleDocumentId;
  readonly documentNumber: string;
  readonly revision: SampleRevision;
  readonly status: SampleDocumentStatus;
  readonly tag: InstrumentTag;
  readonly measuringRange: EngineeringRange;
  readonly outputSignal: string;
  readonly systemId: EquipmentId;
  readonly signalId: string;
  readonly channelReference: string;
  readonly groups: readonly DatasheetGroup[];
  readonly notes: LocalizedText;
}

export interface CableRecord {
  readonly cableId: string;
  readonly associatedInstrumentTags: readonly InstrumentTag[];
  readonly signalIds: readonly string[];
  readonly fromReference: string;
  readonly toReference: string;
  readonly signalCategory: SignalCategory;
  readonly documentReferences: readonly SampleDocumentId[];
  readonly remarks: LocalizedText;
}

export interface JunctionBoxRecord {
  readonly junctionBoxId: EquipmentId;
  readonly instrumentTag: InstrumentTag;
  readonly signalId: string;
  readonly incomingCableId: string;
  readonly outgoingCableId: string;
  readonly logicalConnectionReference: string;
  readonly destinationReference: string;
  readonly documentReferences: readonly SampleDocumentId[];
  readonly remarks: LocalizedText;
}

export interface ConnectionReference {
  readonly from: string;
  readonly via: string;
  readonly to: string;
  readonly signalId: string;
  readonly description: LocalizedText;
}

export interface LoopScalingPoint {
  readonly currentMa: number;
  readonly percentSpan: number;
  readonly engineeringValue: number;
  readonly unit: EngineeringUnit;
}

export interface LoopReference {
  readonly documentId: SampleDocumentId;
  readonly instrumentTag: InstrumentTag;
  readonly signalId: string;
  readonly channelReference: string;
  readonly fieldCableId: string;
  readonly junctionBoxId: EquipmentId;
  readonly trunkCableId: string;
  readonly systemId: EquipmentId;
  readonly hmiDisplayReference: string;
  readonly signalStandard: string;
  readonly lrv: number;
  readonly urv: number;
  readonly unit: EngineeringUnit;
  readonly signalPath: readonly string[];
  readonly scalingPoints: readonly LoopScalingPoint[];
  readonly connections: readonly ConnectionReference[];
  readonly disclaimer: LocalizedText;
}

export type ReviewFindingType =
  | 'missing_instrument_tag'
  | 'instrument_range_mismatch'
  | 'missing_signal_feedback'
  | 'cable_reference_mismatch'
  | 'missing_document_reference';

export type ReviewStatus =
  | 'Open'
  | 'For Clarification'
  | 'Resolved in Illustrative Revision';

export interface ReviewFinding {
  readonly findingId: string;
  readonly findingType: ReviewFindingType;
  readonly associatedTag: InstrumentTag;
  readonly associatedSignalId?: string;
  readonly sourceDocumentId: SampleDocumentId;
  readonly comparisonDocumentId: SampleDocumentId;
  readonly sourceValue: string;
  readonly comparisonValue: string;
  readonly observation: LocalizedText;
  readonly potentialImpact: LocalizedText;
  readonly recommendedAction: LocalizedText;
  readonly clarificationResponsibility: LocalizedText;
  readonly reviewStatus: ReviewStatus;
  readonly reconciledValue: string;
  readonly resolutionNote: LocalizedText;
}

export interface IoSummary {
  readonly ai: number;
  readonly ao: number;
  readonly di: number;
  readonly do: number;
  readonly total: number;
}

export interface EngineeringSampleDataset {
  readonly snapshotId: 'AS_RECEIVED_SAMPLE' | 'RECONCILED_SAMPLE_R01';
  readonly revision: SampleRevision;
  readonly project: SampleProject;
  readonly documents: readonly SampleDocument[];
  readonly equipment: readonly EquipmentRecord[];
  readonly pidTagReferences: readonly InstrumentTag[];
  readonly requiredInterfaceSignals: readonly string[];
  readonly instruments: readonly InstrumentRecord[];
  readonly signals: readonly SignalRecord[];
  readonly datasheets: readonly InstrumentDatasheet[];
  readonly loopReferences: readonly LoopReference[];
  readonly cables: readonly CableRecord[];
  readonly junctionBoxSchedule: readonly JunctionBoxRecord[];
}

export interface ReviewSnapshot {
  readonly snapshotId: 'AS_RECEIVED_SAMPLE' | 'RECONCILED_SAMPLE_R01';
  readonly label: LocalizedText;
  readonly dataset: EngineeringSampleDataset;
  readonly findings: readonly ReviewFinding[];
}

export interface EngineeringReviewSummary {
  readonly totalSampleDocuments: number;
  readonly sourceDocumentsReviewed: number;
  readonly reviewOutputDocuments: number;
  readonly totalEquipmentRecords: number;
  readonly totalInstrumentTags: number;
  readonly ioSummary: IoSummary;
  readonly totalCableReferences: number;
  readonly totalJunctionBoxEntries: number;
  readonly totalFindings: number;
  readonly findingsByCategory: Readonly<Record<ReviewFindingType, number>>;
  readonly outstandingClarifications: number;
  readonly reconciledFindings: number;
}

export type ValidationSeverity = 'error' | 'warning' | 'info';

export type ValidationCategory =
  | 'structural'
  | 'cross_reference'
  | 'review_discrepancy'
  | 'informational';

export interface ValidationIssue {
  readonly severity: ValidationSeverity;
  readonly category: ValidationCategory;
  readonly code: string;
  readonly recordId: string;
  readonly field: string;
  readonly relatedRecordId?: string;
  readonly message: LocalizedText;
}

export interface ValidationResult {
  readonly isValid: boolean;
  readonly structuralErrors: readonly ValidationIssue[];
  readonly crossReferenceErrors: readonly ValidationIssue[];
  readonly reviewDiscrepancies: readonly ValidationIssue[];
  readonly informationalItems: readonly ValidationIssue[];
  readonly issues: readonly ValidationIssue[];
  readonly summary: {
    readonly errorCount: number;
    readonly warningCount: number;
    readonly infoCount: number;
    readonly ioSummary: IoSummary;
  };
}
