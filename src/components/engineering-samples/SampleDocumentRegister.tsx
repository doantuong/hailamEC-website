import React from 'react';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  CABLE_RECORDS,
  EQUIPMENT_RECORDS,
  INSTRUMENT_DATASHEETS,
  IO_SIGNAL_RECORDS,
  JUNCTION_BOX_RECORDS,
  LOOP_REFERENCES,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  SAMPLE_PROJECT,
} from '../../engineering-samples';
import type {
  CableRecord,
  EngineeringSampleDataset,
  EquipmentRecord,
  InstrumentDatasheet,
  InstrumentRecord,
  JunctionBoxRecord,
  LoopReference,
  ReviewFinding,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalRecord,
} from '../../engineering-samples/types';
import { SampleCableSchedule } from './SampleCableSchedule';
import { SampleDiscrepancyRegister } from './SampleDiscrepancyRegister';
import { SampleEngineeringReviewReport } from './SampleEngineeringReviewReport';
import { SampleInstrumentDatasheet } from './SampleInstrumentDatasheet';
import { SampleInstrumentIndex } from './SampleInstrumentIndex';
import { SampleInstrumentLoopDiagram } from './SampleInstrumentLoopDiagram';
import { SampleIoList } from './SampleIoList';
import { SampleJunctionBoxSchedule } from './SampleJunctionBoxSchedule';
import { SamplePidExtract } from './SamplePidExtract';

export interface SampleDocumentRegisterProps {
  readonly lang: SampleLanguage;
  readonly documents: readonly SampleDocument[];
  readonly instruments: readonly InstrumentRecord[];
  readonly project?: SampleProject;
  readonly equipment?: readonly EquipmentRecord[];
  readonly signals?: readonly SignalRecord[];
  readonly datasheets?: readonly InstrumentDatasheet[];
  readonly loopReferences?: readonly LoopReference[];
  readonly cables?: readonly CableRecord[];
  readonly junctionBoxRecords?: readonly JunctionBoxRecord[];
  readonly asReceivedDataset?: EngineeringSampleDataset;
  readonly asReceivedFindings?: readonly ReviewFinding[];
  readonly reconciledDataset?: EngineeringSampleDataset;
  readonly reconciledFindings?: readonly ReviewFinding[];
}

const SERVICE_LABELS: Readonly<Record<string, Readonly<Record<SampleLanguage, string>>>> = {
  'instrumentation-control': {
    vi: 'Đo lường & Điều khiển (I&C)',
    en: 'Instrumentation & Control',
  },
  'engineering-outsourcing': {
    vi: 'Dịch vụ kỹ thuật thuê ngoài',
    en: 'Engineering Outsourcing',
  },
  'industrial-automation': {
    vi: 'Tự động hóa công nghiệp (PLC/SCADA)',
    en: 'Industrial Automation',
  },
  'commissioning-troubleshooting': {
    vi: 'Chạy thử & Xử lý sự cố',
    en: 'Commissioning & Troubleshooting',
  },
  'industrial-electrical': {
    vi: 'Điện công nghiệp',
    en: 'Industrial Electrical Engineering',
  },
  'environmental-monitoring': {
    vi: 'Quan trắc môi trường (CEMS/WQMS)',
    en: 'Environmental Monitoring',
  },
};

const REGISTER_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly heading: string;
      readonly intro: string;
      readonly listLabel: string;
      readonly cols: {
        readonly id: string;
        readonly title: string;
        readonly docNo: string;
        readonly rev: string;
        readonly scope: string;
      };
      readonly viewScope: string;
      readonly viewScopeAndSample: string;
      readonly detailedPreviewHint: string;
      readonly roleLabel: {
        readonly source_input: string;
        readonly review_output: string;
      };
      readonly labels: {
        readonly purpose: string;
        readonly description: string;
        readonly relatedInstruments: string;
        readonly relatedDocs: string;
        readonly relatedServices: string;
        readonly docNo: string;
        readonly rev: string;
        readonly statusNote: string;
      };
    }
  >
> = {
  vi: {
    heading: 'Danh mục hồ sơ kỹ thuật mẫu',
    intro:
      'Bộ hồ sơ gồm chín tài liệu minh họa cách Hải Lam E&C tổ chức dữ liệu thiết bị đo, xác định giao diện tín hiệu và đối chiếu thông tin giữa các tài liệu kỹ thuật I&C.',
    listLabel: 'Danh sách 9 tài liệu kỹ thuật mẫu',
    cols: {
      id: 'Mã mục',
      title: 'Tên tài liệu',
      docNo: 'Số hiệu tài liệu',
      rev: 'Phiên bản',
      scope: 'Phạm vi',
    },
    viewScope: 'Xem phạm vi',
    viewScopeAndSample: 'Xem phạm vi & mẫu',
    detailedPreviewHint: 'Có bản xem trước chi tiết',
    roleLabel: {
      source_input: 'Tài liệu nguồn minh họa',
      review_output: 'Kết quả rà soát minh họa',
    },
    labels: {
      purpose: 'Mục đích tài liệu',
      description: 'Mô tả phạm vi',
      relatedInstruments: 'Thiết bị liên quan',
      relatedDocs: 'Tài liệu liên quan',
      relatedServices: 'Dịch vụ kỹ thuật liên quan',
      docNo: 'Số hiệu',
      rev: 'Phiên bản',
      statusNote: 'Mục danh mục minh họa — chỉ hiển thị tóm tắt phạm vi tài liệu.',
    },
  },
  en: {
    heading: 'Engineering Document Register',
    intro:
      'This nine-document sample package demonstrates how Hải Lam E&C structures instrument data, defines signal interfaces and cross-checks I&C engineering documentation.',
    listLabel: 'Register of 9 sample engineering documents',
    cols: {
      id: 'Doc. ID',
      title: 'Document Title',
      docNo: 'Document Number',
      rev: 'Rev.',
      scope: 'Document Scope',
    },
    viewScope: 'View Scope',
    viewScopeAndSample: 'View Scope & Sample',
    detailedPreviewHint: 'Detailed preview included',
    roleLabel: {
      source_input: 'Illustrative Source Input',
      review_output: 'Illustrative Review Output',
    },
    labels: {
      purpose: 'Document Purpose',
      description: 'Scope Description',
      relatedInstruments: 'Related Instruments',
      relatedDocs: 'Related Documents',
      relatedServices: 'Relevant Engineering Service',
      docNo: 'Document No.',
      rev: 'Revision',
      statusNote: 'Illustrative register entry — document scope summary only.',
    },
  },
};

/**
 * Presentation-level scope copy overrides for detailed previews whose visual layout
 * differs from the full underlying Phase 12L.1 dataset schema (dataset remains intact).
 */
export const DOCUMENT_PREVIEW_SCOPE_OVERRIDES: Readonly<
  Record<string, Readonly<Record<SampleLanguage, string>>>
> = {
  'ES-04': {
    vi: 'Bản xem trước phiếu thông số PT-101 gồm thông tin thiết bị, dải đo, giao diện tín hiệu, tham chiếu hồ sơ và ví dụ quy đổi tuyến tính.',
    en: 'This PT-101 datasheet preview covers instrument identification, measurement range, signal interfaces, related document references and a linear scaling example.',
  },
  'ES-08': {
    vi: 'Danh mục minh họa các sai lệch được ghi nhận trong quá trình đối chiếu bộ hồ sơ đầu vào, kèm tham chiếu tài liệu và đề xuất xử lý.',
    en: 'An illustrative register of discrepancies identified during the initial document review, including document references and recommended actions.',
  },
};

export function resolveRegisterScopeDescription(
  doc: SampleDocument,
  lang: SampleLanguage
): string {
  return DOCUMENT_PREVIEW_SCOPE_OVERRIDES[doc.id]?.[lang] ?? doc.description[lang];
}

export function registerItemId(docId: string): string {
  return `register-${docId.toLowerCase()}`;
}

/**
 * Semantic single-DOM responsive Engineering Document Register (ES-01..ES-09).
 * Uses native <details>/<summary> so scope inspection works with keyboard and without JavaScript.
 */
export function SampleDocumentRegister({
  lang,
  documents,
  instruments,
  project = SAMPLE_PROJECT,
  equipment = EQUIPMENT_RECORDS,
  signals = IO_SIGNAL_RECORDS,
  datasheets = INSTRUMENT_DATASHEETS,
  loopReferences = LOOP_REFERENCES,
  cables = CABLE_RECORDS,
  junctionBoxRecords = JUNCTION_BOX_RECORDS,
  asReceivedDataset = AS_RECEIVED_SAMPLE,
  asReceivedFindings = AS_RECEIVED_FINDINGS,
  reconciledDataset = RECONCILED_SAMPLE_R01,
  reconciledFindings = RECONCILED_FINDINGS_R01,
}: SampleDocumentRegisterProps): React.ReactElement {
  const copy = REGISTER_COPY[lang];
  const docById = new Map(documents.map((d) => [d.id, d]));

  return (
    <section
      id="sample-documents"
      className="hl-samples-register"
      aria-labelledby="hl-samples-register-heading"
    >
      <div className="hl-samples-container">
        <header className="hl-samples-section-header">
          <span className="hl-samples-accent-rule" aria-hidden="true" />
          <h2 id="hl-samples-register-heading" className="hl-samples-section-heading">
            {copy.heading}
          </h2>
          <p className="hl-samples-section-intro">{copy.intro}</p>
        </header>

        <div className="hl-samples-reg-shell">
          <div className="hl-samples-reg-head" aria-hidden="true">
            <span className="hl-samples-reg-th">{copy.cols.id}</span>
            <span className="hl-samples-reg-th">{copy.cols.title}</span>
            <span className="hl-samples-reg-th">{copy.cols.docNo}</span>
            <span className="hl-samples-reg-th">{copy.cols.rev}</span>
            <span className="hl-samples-reg-th hl-samples-reg-th--scope">{copy.cols.scope}</span>
          </div>

          <ol className="hl-samples-reg-list" aria-label={copy.listLabel}>
            {documents.map((doc) => {
              const relatedInstruments = instruments.filter((inst) =>
                inst.documentReferences.includes(doc.id)
              );
              const relatedDocs = doc.relatedDocumentIds
                .map((id) => docById.get(id))
                .filter((d): d is SampleDocument => d !== undefined);
              const itemId = registerItemId(doc.id);
              const hasDetailedPreview =
                doc.id === 'ES-01' ||
                doc.id === 'ES-02' ||
                doc.id === 'ES-03' ||
                doc.id === 'ES-04' ||
                doc.id === 'ES-05' ||
                doc.id === 'ES-06' ||
                doc.id === 'ES-07' ||
                doc.id === 'ES-08' ||
                doc.id === 'ES-09';

              return (
                <li key={doc.id} id={itemId} className="hl-samples-reg-item">
                  <div className="hl-samples-reg-cells">
                    <div className="hl-samples-reg-cell hl-samples-reg-cell--id">
                      <span className="hl-samples-reg-id">{doc.id}</span>
                    </div>

                    <div className="hl-samples-reg-cell hl-samples-reg-cell--title">
                      <span className="hl-samples-reg-title">{doc.title[lang]}</span>
                      <span className="hl-samples-reg-role">
                        {copy.roleLabel[doc.role]}
                        {hasDetailedPreview && (
                          <>
                            <span className="hl-samples-reg-role-sep" aria-hidden="true">·</span>
                            <span className="hl-samples-reg-preview-hint">
                              {copy.detailedPreviewHint}
                            </span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="hl-samples-reg-cell hl-samples-reg-cell--docno">
                      <span className="hl-samples-reg-mlabel">{copy.labels.docNo}</span>
                      <span className="hl-samples-reg-docno">{doc.documentNumber}</span>
                    </div>

                    <div className="hl-samples-reg-cell hl-samples-reg-cell--rev">
                      <span className="hl-samples-reg-mlabel">{copy.labels.rev}</span>
                      <span className="hl-samples-reg-rev">{doc.revision}</span>
                    </div>
                  </div>

                  <details className="hl-samples-reg-details">
                    <summary className="hl-samples-reg-summary">
                      <span>
                        {hasDetailedPreview ? copy.viewScopeAndSample : copy.viewScope}
                      </span>
                      <svg
                        className="hl-samples-reg-chevron"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </summary>

                    <div className="hl-samples-reg-detail-body">
                      <div className="hl-samples-reg-detail-grid">
                        <div className="hl-samples-reg-detail-block">
                          <h3 className="hl-samples-reg-detail-label">{copy.labels.purpose}</h3>
                          <p>{doc.purpose[lang]}</p>
                        </div>

                        <div className="hl-samples-reg-detail-block">
                          <h3 className="hl-samples-reg-detail-label">{copy.labels.description}</h3>
                          <p>{resolveRegisterScopeDescription(doc, lang)}</p>
                        </div>
                      </div>

                      <div className="hl-samples-reg-meta-grid">
                        {relatedInstruments.length > 0 && (
                          <div className="hl-samples-reg-meta-col">
                            <h3 className="hl-samples-reg-detail-label">
                              {copy.labels.relatedInstruments}
                            </h3>
                            <ul className="hl-samples-reg-tags">
                              {relatedInstruments.map((inst) => (
                                <li key={inst.tag}>
                                  <span className="hl-samples-reg-tag">{inst.tag}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {relatedDocs.length > 0 && (
                          <div className="hl-samples-reg-meta-col">
                            <h3 className="hl-samples-reg-detail-label">
                              {copy.labels.relatedDocs}
                            </h3>
                            <ul className="hl-samples-reg-links">
                              {relatedDocs.map((rel) => (
                                <li key={rel.id}>
                                  <a
                                    href={`#${registerItemId(rel.id)}`}
                                    className="hl-samples-reg-doclink"
                                  >
                                    {rel.id}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {doc.relatedServiceSlugs.length > 0 && (
                          <div className="hl-samples-reg-meta-col">
                            <h3 className="hl-samples-reg-detail-label">
                              {copy.labels.relatedServices}
                            </h3>
                            <ul className="hl-samples-reg-services">
                              {doc.relatedServiceSlugs.map((slug) => (
                                <li key={slug}>
                                  <a
                                    href={`/${lang}/services/${slug}/`}
                                    className="hl-samples-reg-servicelink"
                                  >
                                    {SERVICE_LABELS[slug]?.[lang] ?? slug}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {doc.id === 'ES-01' && (
                        <SamplePidExtract
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          equipment={equipment}
                          instruments={instruments}
                          signals={signals}
                        />
                      )}

                      {doc.id === 'ES-02' && (
                        <SampleInstrumentIndex
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          instruments={instruments}
                          signals={signals}
                          datasheets={datasheets}
                        />
                      )}

                      {doc.id === 'ES-03' && (
                        <SampleIoList
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          instruments={instruments}
                          signals={signals}
                        />
                      )}

                      {doc.id === 'ES-04' && (
                        <SampleInstrumentDatasheet
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          instruments={instruments}
                          signals={signals}
                          datasheets={datasheets}
                          loopReferences={loopReferences}
                        />
                      )}

                      {doc.id === 'ES-05' && (
                        <SampleInstrumentLoopDiagram
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          equipment={equipment}
                          instruments={instruments}
                          signals={signals}
                          loopReferences={loopReferences}
                          cables={cables}
                          junctionBoxRecords={junctionBoxRecords}
                        />
                      )}

                      {doc.id === 'ES-06' && (
                        <SampleCableSchedule
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          equipment={equipment}
                          cables={cables}
                        />
                      )}

                      {doc.id === 'ES-07' && (
                        <SampleJunctionBoxSchedule
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          junctionBoxRecords={junctionBoxRecords}
                        />
                      )}

                      {doc.id === 'ES-08' && (
                        <SampleDiscrepancyRegister
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          dataset={asReceivedDataset}
                          findings={asReceivedFindings}
                        />
                      )}

                      {doc.id === 'ES-09' && (
                        <SampleEngineeringReviewReport
                          lang={lang}
                          document={doc}
                          project={project}
                          allDocuments={documents}
                          asReceivedDataset={asReceivedDataset}
                          asReceivedFindings={asReceivedFindings}
                          reconciledDataset={reconciledDataset}
                          reconciledFindings={reconciledFindings}
                        />
                      )}

                      {!hasDetailedPreview && (
                        <p className="hl-samples-reg-note">{copy.labels.statusNote}</p>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
