import React from 'react';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  computeEngineeringReviewSummary,
  computeIoSummary,
  detectReviewFindings,
  validateEngineeringSampleData,
} from '../../engineering-samples';
import type {
  EngineeringSampleDataset,
  ReviewFinding,
  ReviewStatus,
  SampleDocument,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface EngineeringReviewReportModel {
  readonly sourceDocuments: readonly SampleDocument[];
  readonly outputDocuments: readonly SampleDocument[];
  readonly initialDocumentsReviewed: number;
  readonly initialTotalFindings: number;
  readonly initialForClarification: number;
  readonly initialOpen: number;
  readonly reconciledInstrumentCount: number;
  readonly reconciledIo: ReturnType<typeof computeIoSummary>;
  readonly reconciledCableCount: number;
  readonly reconciledJunctionBoxCount: number;
  readonly reconciledJunctionBoxRefCount: number;
  readonly reconciledDatasheetCount: number;
  readonly historicalFindingsCount: number;
  readonly reconciledRecordsCount: number;
  readonly remainingDetectedDiscrepancies: number;
  readonly remainingFindingIds: ReadonlySet<string>;
  readonly reconciledValidationErrors: number;
}

export interface SampleEngineeringReviewReportProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly asReceivedDataset?: EngineeringSampleDataset;
  readonly asReceivedFindings?: readonly ReviewFinding[];
  readonly reconciledDataset?: EngineeringSampleDataset;
  readonly reconciledFindings?: readonly ReviewFinding[];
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
    vi: 'Đã đối chiếu trong bản mẫu R01',
    en: 'Resolved in Illustrative Revision',
  },
};

const REPORT_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly sections: {
        readonly s1: string;
        readonly s2: string;
        readonly s3: string;
        readonly s4: string;
        readonly s5: string;
        readonly s6: string;
        readonly s7: string;
        readonly s8: string;
      };
      readonly execSummary: string;
      readonly summaryLabels: {
        readonly docsReviewed: string;
        readonly initialFindings: string;
        readonly forClarification: string;
        readonly open: string;
      };
      readonly scopeIntro: string;
      readonly scopeItems: readonly string[];
      readonly inputDocsHeading: string;
      readonly inputDocsNote: string;
      readonly inputDocsCaption: string;
      readonly outputDocsHeading: string;
      readonly docCols: {
        readonly id: string;
        readonly title: string;
        readonly docNo: string;
        readonly discipline: string;
        readonly role: string;
      };
      readonly inputRoleLabel: string;
      readonly outputRoleLabel: string;
      readonly swipeHint: string;
      readonly dataSummaryIntro: string;
      readonly dataSummaryNote: string;
      readonly dataLabels: {
        readonly instruments: string;
        readonly ai: string;
        readonly ao: string;
        readonly di: string;
        readonly do: string;
        readonly totalIo: string;
        readonly cables: string;
        readonly jbs: string;
        readonly jbRefs: string;
        readonly datasheets: string;
      };
      readonly methodologySteps: readonly string[];
      readonly methodologyNote: string;
      readonly keyFindingsIntro: string;
      readonly keyFindingsCaption: string;
      readonly keyFindingsCols: {
        readonly id: string;
        readonly tag: string;
        readonly summary: string;
        readonly status: string;
      };
      readonly keyFindingsLinkNote: string;
      readonly reconIntro: string;
      readonly reconMetrics: {
        readonly historical: string;
        readonly reconciled: string;
        readonly remaining: string;
      };
      readonly reconCaption: string;
      readonly reconCols: {
        readonly id: string;
        readonly initialStatus: string;
        readonly r01Status: string;
        readonly recheck: string;
      };
      readonly recheckPass: string;
      readonly recheckDetected: string;
      readonly reconSummaryStatement: string;
      readonly recHeading: string;
      readonly recommendations: readonly string[];
      readonly limHeading: string;
      readonly disclaimer: string;
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    sections: {
      s1: '01. Tóm tắt kết quả',
      s2: '02. Phạm vi rà soát',
      s3: '03. Danh mục hồ sơ đầu vào',
      s4: '04. Tổng hợp dữ liệu kỹ thuật',
      s5: '05. Phương pháp rà soát',
      s6: '06. Các phát hiện chính',
      s7: '07. Kết quả đối chiếu',
      s8: '08. Kiến nghị và giới hạn',
    },
    execSummary:
      'Báo cáo minh họa quá trình rà soát tính nhất quán của bộ hồ sơ Đo lường và Điều khiển thuộc hệ thống xử lý nước giả lập HL-DEMO-WTP-001. Nội dung tập trung vào việc đối chiếu tag thiết bị, danh mục tín hiệu, dải đo, tham chiếu cáp và liên kết giữa các tài liệu kỹ thuật.',
    summaryLabels: {
      docsReviewed: 'Hồ sơ đầu vào',
      initialFindings: 'Phát hiện ban đầu',
      forClarification: 'Cần làm rõ',
      open: 'Đang mở',
    },
    scopeIntro:
      'Các hạng mục kiểm tra dưới đây được thực hiện trực tiếp trên quan hệ dữ liệu hiện hữu của bộ hồ sơ mẫu:',
    scopeItems: [
      'Đối chiếu tính thống nhất mã tag thiết bị đo (Instrument tag reconciliation).',
      'So khớp danh mục thiết bị đo với tham chiếu P&ID (Instrument Index vs P&ID).',
      'Kiểm tra tính đầy đủ của danh mục tín hiệu I/O theo cơ sở giao diện minh họa (I/O List completeness).',
      'Kiểm tra tính nhất quán dải đo giữa Instrument Datasheet và I/O List (Measurement range consistency).',
      'Kiểm tra tính nhất quán tham chiếu tín hiệu và kênh logic (Signal reference consistency).',
      'Đối chiếu mã cáp giữa sơ đồ vòng đo và danh mục cáp (Cable reference reconciliation).',
      'Kiểm tra liên kết tham chiếu chéo giữa các tài liệu kỹ thuật (Document cross-references).',
    ],
    inputDocsHeading: 'Tài liệu đầu vào được rà soát',
    inputDocsNote:
      'Bảng chỉ liệt kê các tài liệu nguồn đầu vào. Hai tài liệu đầu ra ES-08 và ES-09 được tách riêng bên dưới. Báo cáo không tự gán mã phiên bản đầu vào khi bộ dữ liệu gốc không xác nhận.',
    inputDocsCaption: 'Danh mục 7 tài liệu đầu vào được rà soát trong báo cáo mẫu ES-09.',
    outputDocsHeading: 'Tài liệu đầu ra của đợt rà soát',
    docCols: {
      id: 'Mã mục',
      title: 'Tên tài liệu',
      docNo: 'Số hiệu tài liệu',
      discipline: 'Bộ môn',
      role: 'Vai trò',
    },
    inputRoleLabel: 'Hồ sơ đầu vào',
    outputRoleLabel: 'Hồ sơ đầu ra rà soát',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    dataSummaryIntro:
      'Các số liệu dưới đây được tính động từ bộ hồ sơ minh họa R01 sau khi đối chiếu (không phải thống kê của bộ đầu vào chưa đối chiếu).',
    dataSummaryNote:
      'Số lượng tín hiệu được tính duy nhất trên danh mục tín hiệu I/O; không đếm trùng khi một tín hiệu đi qua cả cáp nhánh hiện trường và cáp trục logic.',
    dataLabels: {
      instruments: 'Thiết bị đo (Instruments)',
      ai: 'Tín hiệu AI',
      ao: 'Tín hiệu AO',
      di: 'Tín hiệu DI',
      do: 'Tín hiệu DO',
      totalIo: 'Tổng tín hiệu I/O',
      cables: 'Tham chiếu cáp logic',
      jbs: 'Hộp nối (Junction Box)',
      jbRefs: 'Liên kết logic qua JB',
      datasheets: 'Phiếu thông số hiện có',
    },
    methodologySteps: [
      '01. Xác định bộ hồ sơ và phạm vi rà soát.',
      '02. Kiểm tra tag và tham chiếu tín hiệu.',
      '03. Đối chiếu các tài liệu kỹ thuật liên quan.',
      '04. Ghi nhận sai lệch và nội dung cần làm rõ.',
      '05. Cập nhật và kiểm tra lại bản minh họa.',
    ],
    methodologyNote:
      'Quy trình trên mô tả phương pháp kiểm tra nội bộ áp dụng cho bộ mẫu minh họa và không tuyên bố được chứng nhận bởi bất kỳ tổ chức bên ngoài nào.',
    keyFindingsIntro:
      'Tóm tắt 5 phát hiện được ghi nhận từ đợt rà soát bộ hồ sơ đầu vào. Xem mô tả chi tiết, bằng chứng đối chiếu và ảnh hưởng kỹ thuật tại tài liệu ES-08.',
    keyFindingsCaption: 'Bảng tóm tắt các phát hiện chính trong báo cáo mẫu ES-09.',
    keyFindingsCols: {
      id: 'Mã phát hiện',
      tag: 'Tag thiết bị',
      summary: 'Nội dung phát hiện',
      status: 'Trạng thái ban đầu',
    },
    keyFindingsLinkNote:
      'Nhấn vào mã phát hiện để mở thẻ đối chiếu chi tiết tại ES-08.',
    reconIntro:
      'Bảng liên kết từng phát hiện lịch sử với trạng thái trong bản minh họa R01 theo đúng mã phát hiện và kết quả chạy lại hàm kiểm tra sai lệch.',
    reconMetrics: {
      historical: 'Phát hiện lịch sử',
      reconciled: 'Bản ghi đối chiếu R01',
      remaining: 'Sai lệch còn phát hiện (R01)',
    },
    reconCaption: 'Bảng đối chiếu kết quả trước và sau cập nhật minh họa R01.',
    reconCols: {
      id: 'Mã phát hiện',
      initialStatus: 'Trạng thái ban đầu',
      r01Status: 'Trạng thái bản minh họa R01',
      recheck: 'Kết quả kiểm tra lại',
    },
    recheckPass: 'Không còn phát hiện trong bộ quy tắc R01',
    recheckDetected: 'Vẫn còn phát hiện',
    reconSummaryStatement:
      'Sau khi cập nhật bộ dữ liệu minh họa R01, các phép kiểm tra đã triển khai không còn phát hiện năm sai lệch nêu trên. Kết quả này chỉ phản ánh phạm vi kiểm tra của bộ mẫu.',
    recHeading: 'Kiến nghị cho hồ sơ dự án thực tế',
    recommendations: [
      'Xác nhận các dữ liệu thiết kế đầu vào còn chờ làm rõ trước khi chốt cấu hình.',
      'Duy trì tham chiếu tài liệu theo đúng kiểm soát phiên bản (revision control).',
      'Đối chiếu đồng bộ giữa Instrument Index và I/O List khi có thay đổi tag hoặc tín hiệu.',
      'Xác nhận dải đo áp dụng theo cơ sở thiết kế thống nhất trước khi phát hành mua sắm hoặc cấu hình.',
      'Rà soát nhất quán mã cáp và tham chiếu đấu nối trên sơ đồ vòng đo, danh mục cáp và bảng hộp nối.',
      'Ghi nhận đầy đủ các câu hỏi kỹ thuật (technical queries) còn mở để các bên có trách nhiệm xác nhận.',
    ],
    limHeading: 'Giới hạn áp dụng',
    disclaimer:
      'Báo cáo sử dụng dữ liệu giả lập nhằm minh họa phương pháp rà soát và tổ chức hồ sơ kỹ thuật. Kết quả không thay thế việc kiểm tra thiết kế, phê duyệt kỹ thuật hoặc xác nhận điều kiện thực tế của một dự án cụ thể.',
    notes: [
      'Bộ hồ sơ HL-DEMO-WTP-001 chỉ phục vụ minh họa cách tổ chức và kiểm tra chéo dữ liệu I&C.',
      'Báo cáo này không thay đổi lịch sử phát hiện ban đầu trong ES-08 và không tự tạo xếp hạng rủi ro hay cam kết chất lượng tuyệt đối.',
    ],
    commercialNote:
      'Hải Lam E&C có thể hỗ trợ rà soát từng nhóm tài liệu hoặc phối hợp theo gói công việc của dự án. Phạm vi, biểu mẫu bàn giao và số vòng rà soát được thống nhất trước khi triển khai.',
    ctaLabel: 'Trao đổi về gói rà soát hồ sơ',
  },
  en: {
    sections: {
      s1: '01. Executive Summary',
      s2: '02. Scope of Review',
      s3: '03. Documents Reviewed',
      s4: '04. Engineering Data Summary',
      s5: '05. Review Methodology',
      s6: '06. Key Findings',
      s7: '07. Reconciliation Summary',
      s8: '08. Recommendations & Limitations',
    },
    execSummary:
      'This report illustrates a consistency review of the Instrumentation & Control documentation for the fictional HL-DEMO-WTP-001 water treatment system. The review focuses on instrument tags, I/O signals, measurement ranges, cable references and cross-document traceability.',
    summaryLabels: {
      docsReviewed: 'Documents Reviewed',
      initialFindings: 'Initial Findings',
      forClarification: 'For Clarification',
      open: 'Open',
    },
    scopeIntro:
      'The following checks are executed directly against the verified relationships of the sample dataset:',
    scopeItems: [
      'Instrument tag reconciliation across source documents.',
      'Instrument Index vs P&ID reference alignment.',
      'I/O List completeness against the illustrative interface basis.',
      'Measurement range consistency between Instrument Datasheet and I/O List.',
      'Signal reference consistency and logical channel mapping.',
      'Cable reference reconciliation between Loop Diagram and Cable Schedule.',
      'Document cross-reference traceability across deliverables.',
    ],
    inputDocsHeading: 'Source Input Documents Reviewed',
    inputDocsNote:
      'This table includes only source input deliverables. Output documents ES-08 and ES-09 are listed separately below. Unconfirmed input revisions are not invented.',
    inputDocsCaption: 'Register of 7 source input documents reviewed in sample report ES-09.',
    outputDocsHeading: 'Review Output Deliverables',
    docCols: {
      id: 'Doc. ID',
      title: 'Document Title',
      docNo: 'Document Number',
      discipline: 'Discipline',
      role: 'Role',
    },
    inputRoleLabel: 'Source Input',
    outputRoleLabel: 'Review Output',
    swipeHint: 'Swipe horizontally to view the full table.',
    dataSummaryIntro:
      'Values below are computed dynamically from the reconciled illustrative revision R01 (not the initial unreconciled input package).',
    dataSummaryNote:
      'Signal counts are calculated uniquely from the I/O signal list and are not double-counted when referenced on both field cables and trunk cables.',
    dataLabels: {
      instruments: 'Instruments',
      ai: 'AI Signals',
      ao: 'AO Signals',
      di: 'DI Signals',
      do: 'DO Signals',
      totalIo: 'Total I/O',
      cables: 'Cable References',
      jbs: 'Junction Box',
      jbRefs: 'Logical JB References',
      datasheets: 'Available Instrument Datasheet',
    },
    methodologySteps: [
      '01. Establish the document set and review scope.',
      '02. Check instrument tags and signal references.',
      '03. Compare related engineering records.',
      '04. Record discrepancies and clarification items.',
      '05. Reconcile and recheck the illustrative revision.',
    ],
    methodologyNote:
      'This workflow reflects an internal illustrative review method and does not claim certification by any external organization.',
    keyFindingsIntro:
      'Summary of the 5 findings recorded during the initial input review. Refer to ES-08 for full comparison records, potential impact and recommended actions.',
    keyFindingsCaption: 'Summary of key findings in sample report ES-09.',
    keyFindingsCols: {
      id: 'Finding ID',
      tag: 'Instrument Tag',
      summary: 'Finding Summary',
      status: 'Initial Status',
    },
    keyFindingsLinkNote:
      'Select a Finding ID to jump to its detailed record in ES-08.',
    reconIntro:
      'Links each historical finding to its status in illustrative revision R01 by finding ID alongside live recheck output.',
    reconMetrics: {
      historical: 'Historical Findings',
      reconciled: 'Reconciled Illustrative Records',
      remaining: 'Remaining Detected Discrepancies (R01)',
    },
    reconCaption: 'Reconciliation summary linking initial findings with R01 recheck results.',
    reconCols: {
      id: 'Finding ID',
      initialStatus: 'Initial Status',
      r01Status: 'Illustrative Revision Status',
      recheck: 'Recheck Result',
    },
    recheckPass: 'Not detected by implemented R01 checks',
    recheckDetected: 'Still detected',
    reconSummaryStatement:
      'Following reconciliation of the illustrative R01 dataset, the implemented checks no longer detect the five discrepancies identified during the initial review. This result is limited to the scope of the sample checks.',
    recHeading: 'Recommendations for Actual Project Packages',
    recommendations: [
      'Confirm outstanding design inputs prior to finalizing configurations.',
      'Maintain revision-controlled document references across all deliverables.',
      'Reconcile Instrument Index and I/O List whenever tags or signals change.',
      'Confirm applicable instrument ranges against the agreed design basis.',
      'Review cable and connection references consistently across Loop Diagrams, Cable Schedules and JB Schedules.',
      'Record outstanding technical queries formally for confirmation by the responsible parties.',
    ],
    limHeading: 'Limitations',
    disclaimer:
      'This report uses fictional data to demonstrate engineering document review and reconciliation. It does not replace project-specific design verification, engineering approval or confirmation of actual site conditions.',
    notes: [
      'Sample package HL-DEMO-WTP-001 exists solely to illustrate I&C document organization and cross-checking.',
      'This report preserves the historical initial findings in ES-08 and makes no claim of absolute accuracy or formal approval.',
    ],
    commercialNote:
      'Hải Lam E&C can support individual document reviews or defined engineering work packages. The review scope, deliverable templates and revision cycles are agreed before work begins.',
    ctaLabel: 'Discuss a Document Review Package',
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
 * Pure dynamic view-model builder for ES-09 Engineering Review Report.
 * Reuses existing Phase 12L.1 helpers and keeps initial vs. R01 reconciled states strictly separate.
 */
export function buildEngineeringReviewReportModel(
  allDocuments: readonly SampleDocument[],
  asReceivedDataset: EngineeringSampleDataset = AS_RECEIVED_SAMPLE,
  asReceivedFindings: readonly ReviewFinding[] = AS_RECEIVED_FINDINGS,
  reconciledDataset: EngineeringSampleDataset = RECONCILED_SAMPLE_R01,
  reconciledFindings: readonly ReviewFinding[] = RECONCILED_FINDINGS_R01
): EngineeringReviewReportModel {
  const sourceDocuments = allDocuments.filter((doc) => doc.role === 'source_input');
  const outputDocuments = allDocuments.filter((doc) => doc.role === 'review_output');

  const initialSummary = computeEngineeringReviewSummary(
    asReceivedDataset,
    asReceivedFindings
  );
  const reconciledSummary = computeEngineeringReviewSummary(
    reconciledDataset,
    reconciledFindings
  );
  const reconciledIo = computeIoSummary(reconciledDataset.signals);
  const uniqueJbCount = new Set(
    reconciledDataset.junctionBoxSchedule.map((entry) => entry.junctionBoxId)
  ).size;

  const remainingFindings = detectReviewFindings(reconciledDataset, reconciledDataset);
  const remainingFindingIds = new Set(remainingFindings.map((f) => f.findingId));
  const validation = validateEngineeringSampleData(reconciledDataset, {
    expectedFindings: reconciledFindings,
  });

  return {
    sourceDocuments,
    outputDocuments,
    initialDocumentsReviewed: initialSummary.sourceDocumentsReviewed,
    initialTotalFindings: initialSummary.totalFindings,
    initialForClarification: asReceivedFindings.filter(
      (f) => f.reviewStatus === 'For Clarification'
    ).length,
    initialOpen: asReceivedFindings.filter((f) => f.reviewStatus === 'Open').length,
    reconciledInstrumentCount: reconciledSummary.totalInstrumentTags,
    reconciledIo,
    reconciledCableCount: reconciledSummary.totalCableReferences,
    reconciledJunctionBoxCount: uniqueJbCount,
    reconciledJunctionBoxRefCount: reconciledSummary.totalJunctionBoxEntries,
    reconciledDatasheetCount: reconciledDataset.datasheets.length,
    historicalFindingsCount: asReceivedFindings.length,
    reconciledRecordsCount: reconciledFindings.length,
    remainingDetectedDiscrepancies: remainingFindings.length,
    remainingFindingIds,
    reconciledValidationErrors:
      validation.structuralErrors.length + validation.crossReferenceErrors.length,
  };
}

/**
 * ES-09 detailed preview: Formal 8-section Engineering Review Report rendered statically at build time.
 */
export function SampleEngineeringReviewReport({
  lang,
  document,
  project,
  allDocuments,
  asReceivedDataset = AS_RECEIVED_SAMPLE,
  asReceivedFindings = AS_RECEIVED_FINDINGS,
  reconciledDataset = RECONCILED_SAMPLE_R01,
  reconciledFindings = RECONCILED_FINDINGS_R01,
}: SampleEngineeringReviewReportProps): React.ReactElement {
  const copy = REPORT_COPY[lang];
  const model = buildEngineeringReviewReportModel(
    allDocuments,
    asReceivedDataset,
    asReceivedFindings,
    reconciledDataset,
    reconciledFindings
  );
  const reconciledById = new Map(
    reconciledFindings.map((finding) => [finding.findingId, finding])
  );

  const execStrip = [
    { key: 'documents', label: copy.summaryLabels.docsReviewed, value: model.initialDocumentsReviewed },
    { key: 'findings', label: copy.summaryLabels.initialFindings, value: model.initialTotalFindings },
    { key: 'clarification', label: copy.summaryLabels.forClarification, value: model.initialForClarification },
    { key: 'open', label: copy.summaryLabels.open, value: model.initialOpen },
  ];

  const dataRows = [
    { key: 'instruments', label: copy.dataLabels.instruments, value: model.reconciledInstrumentCount },
    { key: 'ai', label: copy.dataLabels.ai, value: model.reconciledIo.ai },
    { key: 'ao', label: copy.dataLabels.ao, value: model.reconciledIo.ao },
    { key: 'di', label: copy.dataLabels.di, value: model.reconciledIo.di },
    { key: 'do', label: copy.dataLabels.do, value: model.reconciledIo.do },
    { key: 'total-io', label: copy.dataLabels.totalIo, value: model.reconciledIo.total },
    { key: 'cables', label: copy.dataLabels.cables, value: model.reconciledCableCount },
    { key: 'jbs', label: copy.dataLabels.jbs, value: model.reconciledJunctionBoxCount },
    { key: 'jb-refs', label: copy.dataLabels.jbRefs, value: model.reconciledJunctionBoxRefCount },
    { key: 'datasheets', label: copy.dataLabels.datasheets, value: model.reconciledDatasheetCount },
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
        href: `/${lang}/?service=engineering-outsourcing&intent=consultation#contact`,
      }}
    >
      {/* 01. Executive Summary */}
      <section className="hl-doc-section hl-er-section" data-er-section="01">
        <h4 className="hl-doc-section-heading">{copy.sections.s1}</h4>
        <p className="hl-er-prose">{copy.execSummary}</p>
        <dl
          className="hl-doc-summary-strip hl-doc-summary-strip--quad hl-er-strip"
          aria-label={copy.sections.s1}
        >
          {execStrip.map((item) => (
            <div
              key={item.key}
              className="hl-doc-summary-item"
              data-er-summary={item.key}
            >
              <dd className="hl-doc-summary-val">{pad2(item.value)}</dd>
              <dt className="hl-doc-summary-label">{item.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* 02. Scope of Review */}
      <section className="hl-doc-section hl-er-section" data-er-section="02">
        <h4 className="hl-doc-section-heading">{copy.sections.s2}</h4>
        <p className="hl-er-prose">{copy.scopeIntro}</p>
        <ul className="hl-er-list">
          {copy.scopeItems.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </section>

      {/* 03. Documents Reviewed */}
      <section className="hl-doc-section hl-er-section" data-er-section="03">
        <h4 className="hl-doc-section-heading">{copy.sections.s3}</h4>
        <h5 className="hl-er-subheading">{copy.inputDocsHeading}</h5>
        <p className="hl-er-note">{copy.inputDocsNote}</p>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>
        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--er-docs">
            <caption className="hl-doc-sr-only">{copy.inputDocsCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-cell-nowrap">{copy.docCols.id}</th>
                <th scope="col">{copy.docCols.title}</th>
                <th scope="col">{copy.docCols.docNo}</th>
                <th scope="col">{copy.docCols.discipline}</th>
                <th scope="col">{copy.docCols.role}</th>
              </tr>
            </thead>
            <tbody>
              {model.sourceDocuments.map((doc) => (
                <tr key={doc.id} data-er-input-doc={doc.id}>
                  <td className="hl-doc-mono hl-doc-cell-tag">{doc.id}</td>
                  <td>{doc.title[lang]}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{doc.documentNumber}</td>
                  <td>{doc.discipline[lang]}</td>
                  <td>{copy.inputRoleLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h5 className="hl-er-subheading hl-er-subheading--spaced">{copy.outputDocsHeading}</h5>
        <ul className="hl-er-output-list" data-er-output-list="true">
          {model.outputDocuments.map((doc) => (
            <li key={doc.id} data-er-output-doc={doc.id}>
              <span className="hl-doc-mono hl-er-output-id">{doc.id}</span>
              <span className="hl-er-output-title">{doc.title[lang]}</span>
              <span className="hl-doc-mono hl-er-output-num">{doc.documentNumber}</span>
              <span className="hl-er-output-role">{copy.outputRoleLabel}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 04. Engineering Data Summary (R01) */}
      <section className="hl-doc-section hl-er-section" data-er-section="04">
        <h4 className="hl-doc-section-heading">{copy.sections.s4}</h4>
        <p className="hl-er-prose">{copy.dataSummaryIntro}</p>
        <dl className="hl-er-data-grid" data-er-data-summary="R01">
          {dataRows.map((row) => (
            <div
              key={row.key}
              className={`hl-er-data-item${row.key === 'total-io' ? ' hl-er-data-item--accent' : ''}`}
              data-er-metric={row.key}
            >
              <dt>{row.label}</dt>
              <dd className="hl-doc-mono">{pad2(row.value)}</dd>
            </div>
          ))}
        </dl>
        <p className="hl-er-note">{copy.dataSummaryNote}</p>
      </section>

      {/* 05. Review Methodology */}
      <section className="hl-doc-section hl-er-section" data-er-section="05">
        <h4 className="hl-doc-section-heading">{copy.sections.s5}</h4>
        <ol className="hl-er-steps">
          {copy.methodologySteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
        <p className="hl-er-note">{copy.methodologyNote}</p>
      </section>

      {/* 06. Key Findings (AS_RECEIVED_FINDINGS) */}
      <section className="hl-doc-section hl-er-section" data-er-section="06">
        <h4 className="hl-doc-section-heading">{copy.sections.s6}</h4>
        <p className="hl-er-prose">{copy.keyFindingsIntro}</p>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>
        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--er-findings">
            <caption className="hl-doc-sr-only">{copy.keyFindingsCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-cell-nowrap">{copy.keyFindingsCols.id}</th>
                <th scope="col" className="hl-doc-cell-nowrap">{copy.keyFindingsCols.tag}</th>
                <th scope="col">{copy.keyFindingsCols.summary}</th>
                <th scope="col" className="hl-doc-cell-nowrap">{copy.keyFindingsCols.status}</th>
              </tr>
            </thead>
            <tbody>
              {asReceivedFindings.map((finding) => {
                const statusKey = statusModifier(finding.reviewStatus);
                return (
                  <tr key={finding.findingId} data-er-finding-row={finding.findingId}>
                    <td className="hl-doc-mono hl-doc-cell-tag">
                      <a
                        href={`#es08-${finding.findingId.toLowerCase()}-${lang}`}
                        className="hl-dr-finding-link"
                      >
                        {finding.findingId}
                      </a>
                    </td>
                    <td className="hl-doc-mono hl-doc-cell-nowrap">{finding.associatedTag}</td>
                    <td className="hl-dr-obs-cell">{finding.observation[lang]}</td>
                    <td className="hl-doc-cell-nowrap">
                      <span
                        className={`hl-dr-status hl-dr-status--${statusKey}`}
                        data-er-initial-status={finding.reviewStatus}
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
        <p className="hl-er-note">{copy.keyFindingsLinkNote}</p>
      </section>

      {/* 07. Reconciliation Summary */}
      <section className="hl-doc-section hl-er-section" data-er-section="07">
        <h4 className="hl-doc-section-heading">{copy.sections.s7}</h4>
        <p className="hl-er-prose">{copy.reconIntro}</p>

        <dl className="hl-er-recon-metrics" data-er-recon-metrics="true">
          <div className="hl-er-recon-metric" data-er-recon="historical">
            <dd className="hl-doc-mono">{pad2(model.historicalFindingsCount)}</dd>
            <dt>{copy.reconMetrics.historical}</dt>
          </div>
          <div className="hl-er-recon-metric" data-er-recon="reconciled">
            <dd className="hl-doc-mono">{pad2(model.reconciledRecordsCount)}</dd>
            <dt>{copy.reconMetrics.reconciled}</dt>
          </div>
          <div className="hl-er-recon-metric hl-er-recon-metric--zero" data-er-recon="remaining">
            <dd className="hl-doc-mono">{pad2(model.remainingDetectedDiscrepancies)}</dd>
            <dt>{copy.reconMetrics.remaining}</dt>
          </div>
        </dl>

        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>
        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--er-recon">
            <caption className="hl-doc-sr-only">{copy.reconCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-cell-nowrap">{copy.reconCols.id}</th>
                <th scope="col" className="hl-doc-cell-nowrap">{copy.reconCols.initialStatus}</th>
                <th scope="col">{copy.reconCols.r01Status}</th>
                <th scope="col">{copy.reconCols.recheck}</th>
              </tr>
            </thead>
            <tbody>
              {asReceivedFindings.map((initial) => {
                const reconciled = reconciledById.get(initial.findingId);
                const initKey = statusModifier(initial.reviewStatus);
                const recStatus = reconciled?.reviewStatus ?? initial.reviewStatus;
                const recKey = statusModifier(recStatus);
                const stillDetected = model.remainingFindingIds.has(initial.findingId);
                return (
                  <tr key={initial.findingId} data-er-recon-row={initial.findingId}>
                    <td className="hl-doc-mono hl-doc-cell-tag">{initial.findingId}</td>
                    <td className="hl-doc-cell-nowrap">
                      <span className={`hl-dr-status hl-dr-status--${initKey}`}>
                        {STATUS_LABELS[initial.reviewStatus][lang]}
                      </span>
                    </td>
                    <td>
                      <span className={`hl-dr-status hl-dr-status--${recKey}`}>
                        {STATUS_LABELS[recStatus][lang]}
                      </span>
                    </td>
                    <td className="hl-dr-obs-cell">
                      {stillDetected ? copy.recheckDetected : copy.recheckPass}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="hl-er-statement">{copy.reconSummaryStatement}</p>
      </section>

      {/* 08. Recommendations & Limitations */}
      <section className="hl-doc-section hl-er-section" data-er-section="08">
        <h4 className="hl-doc-section-heading">{copy.sections.s8}</h4>
        <h5 className="hl-er-subheading">{copy.recHeading}</h5>
        <ul className="hl-er-list">
          {copy.recommendations.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <div className="hl-er-disclaimer-box" data-er-disclaimer="true">
          <h5 className="hl-er-subheading">{copy.limHeading}</h5>
          <p className="hl-er-prose">{copy.disclaimer}</p>
        </div>
      </section>
    </EngineeringDocumentFrame>
  );
}
