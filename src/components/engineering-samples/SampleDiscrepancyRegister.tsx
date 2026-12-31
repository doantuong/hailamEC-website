import React from 'react';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  computeEngineeringReviewSummary,
} from '../../engineering-samples/sample-review';
import type {
  EngineeringSampleDataset,
  ReviewFinding,
  ReviewStatus,
  SampleDocument,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';
import { computeDr002ComparisonModel } from './SampleReviewSpotlight';

export interface DiscrepancyRegisterSummary {
  readonly documentsReviewed: number;
  readonly totalFindings: number;
  readonly forClarificationCount: number;
  readonly openCount: number;
}

export interface SampleDiscrepancyRegisterProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly dataset?: EngineeringSampleDataset;
  readonly findings?: readonly ReviewFinding[];
}

const STATUS_LABELS: Readonly<
  Record<ReviewStatus, Readonly<Record<SampleLanguage, string>>>
> = {
  'For Clarification': {
    vi: 'Cần làm rõ',
    en: 'For Clarification',
  },
  Open: {
    vi: 'Đang mở',
    en: 'Open',
  },
  'Resolved in Illustrative Revision': {
    vi: 'Đã đối chiếu mẫu',
    en: 'Resolved in Sample',
  },
};

const DISCREPANCY_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly intro: string;
      readonly summaryHeading: string;
      readonly summaryLabels: {
        readonly documents: string;
        readonly findings: string;
        readonly clarification: string;
        readonly open: string;
      };
      readonly tableHeading: string;
      readonly tableSubtitle: string;
      readonly tableCaption: string;
      readonly swipeHint: string;
      readonly cols: {
        readonly findingId: string;
        readonly tag: string;
        readonly sourceDoc: string;
        readonly comparisonDoc: string;
        readonly summary: string;
        readonly status: string;
      };
      readonly detailsHeading: string;
      readonly detailsIntro: string;
      readonly cardLabels: {
        readonly tag: string;
        readonly signal: string;
        readonly status: string;
        readonly observation: string;
        readonly comparison: string;
        readonly sourceDoc: string;
        readonly comparisonDoc: string;
        readonly impact: string;
        readonly action: string;
      };
      readonly dr002Example: {
        readonly heading: string;
        readonly note: string;
        readonly inputLabel: string;
        readonly valueALabel: string;
        readonly valueBLabel: string;
        readonly diffLabel: string;
        readonly linkLabel: string;
      };
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    intro:
      'Danh mục này minh họa cách Hải Lam E&C ghi nhận các điểm không nhất quán giữa P&ID, Instrument Index, I/O List, Instrument Datasheet và hồ sơ kết nối. Mỗi phát hiện được liên kết với tài liệu nguồn, ảnh hưởng kỹ thuật tiềm năng và đề xuất xử lý để các bên xem xét.',
    summaryHeading: 'Kết quả rà soát hồ sơ đầu vào',
    summaryLabels: {
      documents: 'Hồ sơ đầu vào',
      findings: 'Phát hiện',
      clarification: 'Cần làm rõ',
      open: 'Đang mở',
    },
    tableHeading: 'Bảng tổng hợp sai lệch hồ sơ',
    tableSubtitle:
      'Tổng hợp các phát hiện ban đầu từ quá trình đối chiếu chéo 7 tài liệu đầu vào minh họa (ES-01..ES-07).',
    tableCaption:
      'Danh mục sai lệch hồ sơ kỹ thuật thuộc tài liệu mẫu ES-08 (HL-DEMO-WTP-001-DR-001).',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    cols: {
      findingId: 'Mã phát hiện',
      tag: 'Tag thiết bị',
      sourceDoc: 'Tài liệu nguồn',
      comparisonDoc: 'Tài liệu đối chiếu',
      summary: 'Nội dung phát hiện',
      status: 'Trạng thái ban đầu',
    },
    detailsHeading: 'Chi tiết từng phát hiện kỹ thuật',
    detailsIntro:
      'Mỗi mục dưới đây trình bày nội dung ghi nhận, hai giá trị cần đối chiếu theo nhãn trung lập, ảnh hưởng tiềm ẩn và đề xuất xử lý tiếp theo.',
    cardLabels: {
      tag: 'Tag thiết bị',
      signal: 'Mã tín hiệu',
      status: 'Trạng thái ban đầu',
      observation: 'A. Nội dung phát hiện',
      comparison: 'B. Đối chiếu tài liệu',
      sourceDoc: 'Tài liệu nguồn',
      comparisonDoc: 'Tài liệu đối chiếu',
      impact: 'C. Ảnh hưởng kỹ thuật tiềm năng',
      action: 'D. Đề xuất xử lý',
    },
    dr002Example: {
      heading: 'Minh họa ảnh hưởng quy đổi tuyến tính (4–20 mA)',
      note: 'Số liệu dưới đây thể hiện chênh lệch giá trị quy đổi giữa hai cấu hình dải đo minh họa, không phải sai số của thiết bị đo.',
      inputLabel: 'Tín hiệu đầu vào',
      valueALabel: 'Giá trị quy đổi A (ES-04)',
      valueBLabel: 'Giá trị quy đổi B (ES-03)',
      diffLabel: 'Chênh lệch quy đổi',
      linkLabel: 'Xem ví dụ phân tích sai lệch dải đo',
    },
    notes: [
      'Các phát hiện được xây dựng từ dữ liệu giả lập nhằm minh họa phương pháp rà soát hồ sơ kỹ thuật. Việc xử lý sai lệch trong dự án thực tế cần dựa trên tài liệu hiện hành và xác nhận của các bên có trách nhiệm.',
      'Trạng thái ban đầu chỉ phản ánh kết quả ghi nhận tại vòng rà soát hồ sơ đầu vào; việc chốt phương án xử lý cần xác nhận theo tài liệu dự án áp dụng.',
      'Phát hiện DR-003 được đối chiếu với cơ sở giao diện tín hiệu minh họa, không suy luận yêu cầu tín hiệu phản hồi chỉ từ ký hiệu P&ID.',
    ],
    commercialNote:
      'Bạn có P&ID, Instrument Index hoặc I/O List cần đối chiếu? Hãy cho chúng tôi biết số lượng tài liệu, số tag dự kiến và phạm vi rà soát để xác định phương án thực hiện.',
    ctaLabel: 'Yêu cầu rà soát hồ sơ I&C',
  },
  en: {
    intro:
      'This register illustrates how Hải Lam E&C identifies and documents inconsistencies across P&IDs, instrument indexes, I/O lists, datasheets and connection documents. Each finding is linked to its source documents, potential engineering impact and recommended action for review.',
    summaryHeading: 'Initial Document Review Findings',
    summaryLabels: {
      documents: 'Documents Reviewed',
      findings: 'Findings',
      clarification: 'For Clarification',
      open: 'Open',
    },
    tableHeading: 'Discrepancy Register Summary',
    tableSubtitle:
      'Summary of initial findings identified during cross-checking of the 7 illustrative source input documents (ES-01..ES-07).',
    tableCaption:
      'Engineering discrepancy register for sample document ES-08 (HL-DEMO-WTP-001-DR-001).',
    swipeHint: 'Swipe horizontally to view the full table.',
    cols: {
      findingId: 'Finding ID',
      tag: 'Instrument Tag',
      sourceDoc: 'Source Document',
      comparisonDoc: 'Comparison Document',
      summary: 'Finding Summary',
      status: 'Initial Status',
    },
    detailsHeading: 'Detailed Engineering Findings',
    detailsIntro:
      'Each record documents the observation, neutral source and comparison references, potential engineering impact and recommended action for review.',
    cardLabels: {
      tag: 'Instrument Tag',
      signal: 'Signal ID',
      status: 'Initial Status',
      observation: 'A. Observation',
      comparison: 'B. Document Comparison',
      sourceDoc: 'Source document',
      comparisonDoc: 'Comparison document',
      impact: 'C. Potential Engineering Impact',
      action: 'D. Recommended Action',
    },
    dr002Example: {
      heading: 'Linear Scaling Conversion Summary (4–20 mA)',
      note: 'Values below represent the converted engineering difference between two illustrative scaling configurations, not an instrument accuracy error.',
      inputLabel: 'Input signal',
      valueALabel: 'Engineering value A (ES-04)',
      valueBLabel: 'Engineering value B (ES-03)',
      diffLabel: 'Difference',
      linkLabel: 'View the Range Discrepancy Example',
    },
    notes: [
      'The findings are based on fictional data to demonstrate an engineering document review. Resolution of actual project discrepancies requires current project documents and confirmation from the responsible parties.',
      'Initial statuses reflect the intake review cycle only; resolution decisions require confirmation against the applicable project documents.',
      'Finding DR-003 is cross-checked against the illustrative signal interface basis rather than inferring feedback requirements from P&ID symbols alone.',
    ],
    commercialNote:
      'Need a cross-check of your P&IDs, instrument index or I/O list? Share the document count, approximate tag count and required review scope to discuss a suitable work package.',
    ctaLabel: 'Request an I&C Document Review',
  },
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function statusModifier(status: ReviewStatus): string {
  if (status === 'For Clarification') return 'clarification';
  if (status === 'Open') return 'open';
  return 'resolved';
}

/**
 * Pure dynamic summary calculation for ES-08.
 * Reuses computeEngineeringReviewSummary() for source_input document counting (7)
 * and total findings (5), while counting For Clarification and Open separately.
 */
export function computeDiscrepancyRegisterSummary(
  dataset: EngineeringSampleDataset,
  findings: readonly ReviewFinding[]
): DiscrepancyRegisterSummary {
  const reviewSummary = computeEngineeringReviewSummary(dataset, findings);
  const forClarificationCount = findings.filter(
    (finding) => finding.reviewStatus === 'For Clarification'
  ).length;
  const openCount = findings.filter(
    (finding) => finding.reviewStatus === 'Open'
  ).length;

  return {
    documentsReviewed: reviewSummary.sourceDocumentsReviewed,
    totalFindings: reviewSummary.totalFindings,
    forClarificationCount,
    openCount,
  };
}

/**
 * Presentation-level localization for English descriptive phrases stored in
 * sourceValue / comparisonValue, preserving tags, signal IDs, doc IDs and units.
 */
export function localizeComparisonValue(
  rawValue: string,
  lang: SampleLanguage
): string {
  if (lang === 'en') return rawValue;

  const patterns: ReadonlyArray<readonly [RegExp, string]> = [
    [/^(.+) present on P&ID$/, '$1 có trên P&ID đầu vào'],
    [/^(.+) missing from Instrument Index$/, '$1 thiếu trong Instrument Index đầu vào'],
    [/^(.+) required in interface basis$/, '$1 được yêu cầu trong cơ sở giao diện minh họa'],
    [/^(.+) missing from I\/O List$/, '$1 thiếu trong I/O List đầu vào'],
    [/^(.+) missing (ES-\d+) reference$/, '$1 thiếu tham chiếu $2'],
    [/^Missing cable ID$/, 'Thiếu mã cáp'],
  ];

  for (const [regex, replacement] of patterns) {
    if (regex.test(rawValue)) {
      return rawValue.replace(regex, replacement);
    }
  }

  return rawValue;
}

/**
 * ES-08 detailed preview: Engineering Discrepancy Register built directly from
 * the initial unreconciled intake snapshot and findings array.
 */
export function SampleDiscrepancyRegister({
  lang,
  document,
  project,
  allDocuments,
  dataset = AS_RECEIVED_SAMPLE,
  findings = AS_RECEIVED_FINDINGS,
}: SampleDiscrepancyRegisterProps): React.ReactElement {
  const copy = DISCREPANCY_COPY[lang];
  const summary = computeDiscrepancyRegisterSummary(dataset, findings);
  const docById = new Map(allDocuments.map((doc) => [doc.id, doc]));

  const hasDr002 = findings.some((f) => f.findingId === 'DR-002');
  const dr002Model = hasDr002
    ? computeDr002ComparisonModel(dataset, findings, 12)
    : null;

  const summaryItems = [
    {
      key: 'documents',
      label: copy.summaryLabels.documents,
      value: summary.documentsReviewed,
    },
    {
      key: 'findings',
      label: copy.summaryLabels.findings,
      value: summary.totalFindings,
    },
    {
      key: 'clarification',
      label: copy.summaryLabels.clarification,
      value: summary.forClarificationCount,
    },
    {
      key: 'open',
      label: copy.summaryLabels.open,
      value: summary.openCount,
    },
  ];

  return (
    <EngineeringDocumentFrame
      lang={lang}
      document={document}
      project={project}
      allDocuments={allDocuments}
      notes={copy.notes}
      commercialNote={copy.commercialNote}
      cta={{
        label: copy.ctaLabel,
        href: `/${lang}/?service=engineering-outsourcing&intent=quote#contact`,
      }}
    >
      <div className="hl-doc-section">
        <p className="hl-dr-intro">{copy.intro}</p>
      </div>

      <div className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.summaryHeading}</h4>
        <dl
          className="hl-doc-summary-strip hl-doc-summary-strip--quad"
          aria-label={copy.summaryHeading}
        >
          {summaryItems.map((item) => (
            <div
              key={item.key}
              className="hl-doc-summary-item"
              data-discrepancy-summary={item.key}
            >
              <dd className="hl-doc-summary-val">{pad2(item.value)}</dd>
              <dt className="hl-doc-summary-label">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.tableHeading}</h4>
        <p className="hl-doc-section-desc">{copy.tableSubtitle}</p>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>

        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--discrepancy">
            <caption className="hl-doc-sr-only">{copy.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-cell-nowrap">
                  {copy.cols.findingId}
                </th>
                <th scope="col" className="hl-doc-cell-nowrap">
                  {copy.cols.tag}
                </th>
                <th scope="col">{copy.cols.sourceDoc}</th>
                <th scope="col">{copy.cols.comparisonDoc}</th>
                <th scope="col">{copy.cols.summary}</th>
                <th scope="col" className="hl-doc-cell-nowrap">
                  {copy.cols.status}
                </th>
              </tr>
            </thead>
            <tbody>
              {findings.map((finding) => {
                const srcDoc = docById.get(finding.sourceDocumentId);
                const cmpDoc = docById.get(finding.comparisonDocumentId);
                const statusKey = statusModifier(finding.reviewStatus);
                return (
                  <tr key={finding.findingId} data-finding-row={finding.findingId}>
                    <td className="hl-doc-mono hl-doc-cell-tag">
                      <a
                        href={`#es08-${finding.findingId.toLowerCase()}-${lang}`}
                        className="hl-dr-finding-link"
                      >
                        {finding.findingId}
                      </a>
                    </td>
                    <td className="hl-doc-mono hl-doc-cell-nowrap">
                      {finding.associatedTag}
                    </td>
                    <td className="hl-dr-doc-cell">
                      <span className="hl-doc-mono hl-dr-doc-code">
                        {finding.sourceDocumentId}
                      </span>
                      {srcDoc && (
                        <span className="hl-dr-doc-title">{srcDoc.title[lang]}</span>
                      )}
                    </td>
                    <td className="hl-dr-doc-cell">
                      <span className="hl-doc-mono hl-dr-doc-code">
                        {finding.comparisonDocumentId}
                      </span>
                      {cmpDoc && (
                        <span className="hl-dr-doc-title">{cmpDoc.title[lang]}</span>
                      )}
                    </td>
                    <td className="hl-dr-obs-cell">{finding.observation[lang]}</td>
                    <td className="hl-doc-cell-nowrap">
                      <span
                        className={`hl-dr-status hl-dr-status--${statusKey}`}
                        data-review-status={finding.reviewStatus}
                      >
                        {STATUS_LABELS[finding.reviewStatus][lang]}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.detailsHeading}</h4>
        <p className="hl-doc-section-desc">{copy.detailsIntro}</p>

        <div className="hl-dr-card-list">
          {findings.map((finding) => {
            const srcDoc = docById.get(finding.sourceDocumentId);
            const cmpDoc = docById.get(finding.comparisonDocumentId);
            const statusKey = statusModifier(finding.reviewStatus);
            const cardHeadingId = `es08-${finding.findingId.toLowerCase()}-${lang}`;

            return (
              <article
                key={finding.findingId}
                id={cardHeadingId}
                className="hl-dr-card"
                data-finding-id={finding.findingId}
                aria-labelledby={`${cardHeadingId}-title`}
              >
                <header className="hl-dr-card-head">
                  <div className="hl-dr-card-id-group">
                    <h5 id={`${cardHeadingId}-title`} className="hl-dr-card-id hl-doc-mono">
                      {finding.findingId}
                    </h5>
                    <span className="hl-dr-card-meta">
                      <span className="hl-dr-meta-label">{copy.cardLabels.tag}:</span>{' '}
                      <span className="hl-doc-mono hl-dr-meta-val">
                        {finding.associatedTag}
                      </span>
                    </span>
                    {finding.associatedSignalId && (
                      <span className="hl-dr-card-meta">
                        <span className="hl-dr-meta-label">{copy.cardLabels.signal}:</span>{' '}
                        <span className="hl-doc-mono hl-dr-meta-val">
                          {finding.associatedSignalId}
                        </span>
                      </span>
                    )}
                  </div>

                  <span
                    className={`hl-dr-status hl-dr-status--${statusKey}`}
                    data-review-status={finding.reviewStatus}
                  >
                    {STATUS_LABELS[finding.reviewStatus][lang]}
                  </span>
                </header>

                <div className="hl-dr-card-body">
                  <div className="hl-dr-field">
                    <h6 className="hl-dr-field-label">{copy.cardLabels.observation}</h6>
                    <p className="hl-dr-field-text">{finding.observation[lang]}</p>
                  </div>

                  <div className="hl-dr-field">
                    <h6 className="hl-dr-field-label">{copy.cardLabels.comparison}</h6>
                    <div className="hl-dr-compare-grid">
                      <div className="hl-dr-compare-box" data-comparison-side="source">
                        <span className="hl-dr-compare-label">
                          {copy.cardLabels.sourceDoc}
                        </span>
                        <span className="hl-dr-compare-doc">
                          <span className="hl-doc-mono">{finding.sourceDocumentId}</span>
                          {srcDoc ? ` — ${srcDoc.title[lang]}` : ''}
                        </span>
                        <span className="hl-dr-compare-val">
                          {localizeComparisonValue(finding.sourceValue, lang)}
                        </span>
                      </div>

                      <div className="hl-dr-compare-box" data-comparison-side="comparison">
                        <span className="hl-dr-compare-label">
                          {copy.cardLabels.comparisonDoc}
                        </span>
                        <span className="hl-dr-compare-doc">
                          <span className="hl-doc-mono">{finding.comparisonDocumentId}</span>
                          {cmpDoc ? ` — ${cmpDoc.title[lang]}` : ''}
                        </span>
                        <span className="hl-dr-compare-val">
                          {localizeComparisonValue(finding.comparisonValue, lang)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="hl-dr-impact-action-grid">
                    <div className="hl-dr-field">
                      <h6 className="hl-dr-field-label">{copy.cardLabels.impact}</h6>
                      <p className="hl-dr-field-text">{finding.potentialImpact[lang]}</p>
                    </div>

                    <div className="hl-dr-field">
                      <h6 className="hl-dr-field-label">{copy.cardLabels.action}</h6>
                      <p className="hl-dr-field-text">{finding.recommendedAction[lang]}</p>
                    </div>
                  </div>

                  {finding.findingId === 'DR-002' && dr002Model && (
                    <div
                      className="hl-dr-example-box"
                      data-dr002-example="true"
                    >
                      <p className="hl-dr-example-heading">
                        {copy.dr002Example.heading}
                      </p>
                      <dl className="hl-dr-example-grid">
                        <div className="hl-dr-example-item">
                          <dt>{copy.dr002Example.inputLabel}</dt>
                          <dd className="hl-doc-mono">
                            {dr002Model.testCurrentMa.toFixed(2)} mA
                          </dd>
                        </div>
                        <div className="hl-dr-example-item">
                          <dt>{copy.dr002Example.valueALabel}</dt>
                          <dd className="hl-doc-mono">
                            {dr002Model.caseAPv.toFixed(2)} {dr002Model.unit}
                          </dd>
                        </div>
                        <div className="hl-dr-example-item">
                          <dt>{copy.dr002Example.valueBLabel}</dt>
                          <dd className="hl-doc-mono">
                            {dr002Model.caseBPv.toFixed(2)} {dr002Model.unit}
                          </dd>
                        </div>
                        <div className="hl-dr-example-item hl-dr-example-item--diff">
                          <dt>{copy.dr002Example.diffLabel}</dt>
                          <dd className="hl-doc-mono">
                            {dr002Model.absoluteDifference.toFixed(2)} {dr002Model.unit}
                          </dd>
                        </div>
                      </dl>
                      <p className="hl-dr-example-note">{copy.dr002Example.note}</p>
                      <p className="hl-dr-example-link-wrap">
                        <a href="#sample-review" className="hl-doc-calc-link">
                          {copy.dr002Example.linkLabel}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </EngineeringDocumentFrame>
  );
}
