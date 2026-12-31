import React from 'react';
import type {
  JunctionBoxRecord,
  SampleDocument,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface JunctionBoxSummary {
  readonly uniqueJunctionBoxes: number;
  readonly logicalSignalReferences: number;
  readonly incomingCableReferences: number;
  readonly outgoingCableReferences: number;
}

export interface SampleJunctionBoxScheduleProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly junctionBoxRecords: readonly JunctionBoxRecord[];
}

const JB_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly summaryHeading: string;
      readonly summaryLabels: {
        readonly boxes: string;
        readonly signals: string;
        readonly incoming: string;
        readonly outgoing: string;
      };
      readonly tableHeading: string;
      readonly tableSubtitle: string;
      readonly tableCaption: string;
      readonly swipeHint: string;
      readonly cols: {
        readonly itemNo: string;
        readonly jbId: string;
        readonly tag: string;
        readonly signalId: string;
        readonly incoming: string;
        readonly logicalRef: string;
        readonly outgoing: string;
        readonly destination: string;
        readonly remarks: string;
      };
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    summaryHeading: 'Tổng hợp phân bổ hộp nối JB-101',
    summaryLabels: {
      boxes: 'Số hộp nối duy nhất',
      signals: 'Tham chiếu tín hiệu logic',
      incoming: 'Mã cáp đến duy nhất',
      outgoing: 'Mã cáp đi duy nhất',
    },
    tableHeading: 'Bảng phân bổ đấu nối logic hộp nối (Junction Box Schedule)',
    tableSubtitle:
      'Truy xuất điểm chuyển tiếp logic từ cáp nhánh hiện trường qua hộp nối minh họa JB-101 về kênh tín hiệu đích trên PLC-01.',
    tableCaption:
      'Bảng phân bổ logic hộp nối JB-101 thuộc tài liệu mẫu ES-07 (HL-DEMO-WTP-001-JBS-001).',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    cols: {
      itemNo: 'STT',
      jbId: 'Mã hộp nối',
      tag: 'Mã thiết bị',
      signalId: 'Mã tín hiệu',
      incoming: 'Cáp đến',
      logicalRef: 'Tham chiếu liên kết logic',
      outgoing: 'Cáp đi',
      destination: 'Đích tín hiệu',
      remarks: 'Ghi chú',
    },
    notes: [
      'Các mã JB101-LGC-AI01..03, JB101-LGC-DO01 và JB101-LGC-DI01..02 chỉ là mã tham chiếu liên kết logic phục vụ đối chiếu dữ liệu; không phải số thứ tự cầu đấu vật lý (terminal strip/block).',
      'Bảng này không chứa sơ đồ bố trí thanh cầu đấu, số lõi dây, cặp dây dự phòng, nhãn ferrule, cực tính đấu nối hay hướng dẫn nối shield/tiếp địa.',
      'Thông tin chi tiết về cáp vật lý và thiết bị bảo vệ cần được thiết lập theo hồ sơ thiết kế chi tiết và tiêu chuẩn dự án.',
    ],
    commercialNote:
      'Hải Lam E&C hỗ trợ xây dựng và đối chiếu Junction Box Schedule đồng bộ với Cable Schedule và I/O List để đảm bảo khả năng truy xuất xuyên suốt trước khi lập bản vẽ đấu nối chi tiết.',
    ctaLabel: 'Yêu cầu lập hồ sơ Junction Box',
  },
  en: {
    summaryHeading: 'JB-101 Logical Allocation Summary',
    summaryLabels: {
      boxes: 'Unique Junction Boxes',
      signals: 'Logical Signal References',
      incoming: 'Incoming Cable References',
      outgoing: 'Outgoing Cable References',
    },
    tableHeading: 'Logical Junction Box Schedule',
    tableSubtitle:
      'Tracks end-to-end logical continuity from incoming field cables through illustrative junction box JB-101 to destination PLC-01 channels.',
    tableCaption:
      'Logical junction box allocation schedule for sample document ES-07 (HL-DEMO-WTP-001-JBS-001).',
    swipeHint: 'Swipe horizontally to view the full table.',
    cols: {
      itemNo: 'Item No.',
      jbId: 'Junction Box ID',
      tag: 'Instrument Tag',
      signalId: 'Signal ID',
      incoming: 'Incoming Cable',
      logicalRef: 'Logical Connection Reference',
      outgoing: 'Outgoing Cable',
      destination: 'Destination Reference',
      remarks: 'Remarks',
    },
    notes: [
      'Identifiers JB101-LGC-AI01..03, JB101-LGC-DO01 and JB101-LGC-DI01..02 are logical link references for traceability only; they do not represent physical terminal strip or terminal block numbers.',
      'This schedule excludes physical terminal layouts, wire/core numbers, spare pairs, ferrule tags, polarity details, shielding and earthing termination instructions.',
      'Physical termination details and protective components must be established during detailed engineering in accordance with the project specification.',
    ],
    commercialNote:
      'Hải Lam E&C prepares and reconciles Junction Box Schedules against Cable Schedules and I/O Lists so every signal remains traceable before detailed wiring drawings are produced.',
    ctaLabel: 'Request a Junction Box Schedule Quote',
  },
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Dynamically computes Junction Box Schedule summary metrics from logical records.
 */
export function computeJunctionBoxSummary(
  records: readonly JunctionBoxRecord[]
): JunctionBoxSummary {
  const uniqueBoxes = new Set<string>();
  const incomingCables = new Set<string>();
  const outgoingCables = new Set<string>();

  for (const rec of records) {
    uniqueBoxes.add(rec.junctionBoxId);
    incomingCables.add(rec.incomingCableId);
    outgoingCables.add(rec.outgoingCableId);
  }

  return {
    uniqueJunctionBoxes: uniqueBoxes.size,
    logicalSignalReferences: records.length,
    incomingCableReferences: incomingCables.size,
    outgoingCableReferences: outgoingCables.size,
  };
}

/**
 * ES-07 detailed preview: Dynamic 4-card JB summary strip + semantic 9-column logical Junction Box Schedule.
 */
export function SampleJunctionBoxSchedule({
  lang,
  document,
  project,
  allDocuments,
  junctionBoxRecords,
}: SampleJunctionBoxScheduleProps): React.ReactElement {
  const copy = JB_COPY[lang];
  const docRecords = junctionBoxRecords.filter((rec) =>
    rec.documentReferences.includes(document.id)
  );
  const summary = computeJunctionBoxSummary(docRecords);

  const summaryItems = [
    { key: 'boxes', label: copy.summaryLabels.boxes, value: summary.uniqueJunctionBoxes },
    { key: 'signals', label: copy.summaryLabels.signals, value: summary.logicalSignalReferences },
    { key: 'incoming', label: copy.summaryLabels.incoming, value: summary.incomingCableReferences },
    { key: 'outgoing', label: copy.summaryLabels.outgoing, value: summary.outgoingCableReferences },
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
        <h4 className="hl-doc-section-heading">{copy.summaryHeading}</h4>
        <dl
          className="hl-doc-summary-strip hl-doc-summary-strip--quad"
          aria-label={copy.summaryHeading}
        >
          {summaryItems.map((item) => (
            <div
              key={item.key}
              className="hl-doc-summary-item"
              data-jb-summary={item.key}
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
          <table className="hl-doc-table hl-doc-table--jb">
            <caption className="hl-doc-sr-only">{copy.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-col-num">
                  {copy.cols.itemNo}
                </th>
                <th scope="col">{copy.cols.jbId}</th>
                <th scope="col">{copy.cols.tag}</th>
                <th scope="col">{copy.cols.signalId}</th>
                <th scope="col">{copy.cols.incoming}</th>
                <th scope="col">{copy.cols.logicalRef}</th>
                <th scope="col">{copy.cols.outgoing}</th>
                <th scope="col">{copy.cols.destination}</th>
                <th scope="col">{copy.cols.remarks}</th>
              </tr>
            </thead>
            <tbody>
              {docRecords.map((rec, idx) => (
                <tr
                  key={`${rec.junctionBoxId}-${rec.signalId}`}
                  data-jb-ref={rec.junctionBoxId}
                  data-jb-signal={rec.signalId}
                >
                  <td className="hl-doc-mono hl-doc-num">{pad2(idx + 1)}</td>
                  <td className="hl-doc-mono hl-doc-cell-tag">{rec.junctionBoxId}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{rec.instrumentTag}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{rec.signalId}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{rec.incomingCableId}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">
                    {rec.logicalConnectionReference}
                  </td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{rec.outgoingCableId}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">
                    {rec.destinationReference}
                  </td>
                  <td className="hl-doc-cell-remarks">{rec.remarks[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </EngineeringDocumentFrame>
  );
}
