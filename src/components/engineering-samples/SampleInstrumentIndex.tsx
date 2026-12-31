import React from 'react';
import type {
  InstrumentDatasheet,
  InstrumentRecord,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalRecord,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface SampleInstrumentIndexProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly instruments: readonly InstrumentRecord[];
  readonly signals: readonly SignalRecord[];
  readonly datasheets: readonly InstrumentDatasheet[];
}

export interface InstrumentIndexSummary {
  readonly totalInstruments: number;
  readonly instrumentsWithIo: number;
  readonly availableDatasheets: number;
}

/**
 * Dynamically computes unique-tag counts for ES-02 Instrument Index.
 * Never double-counts an instrument with multiple I/O signals (e.g., XV-104).
 */
export function computeInstrumentIndexSummary(
  instruments: readonly InstrumentRecord[],
  signals: readonly SignalRecord[],
  datasheets: readonly InstrumentDatasheet[]
): InstrumentIndexSummary {
  const uniqueTags = new Set(instruments.map((inst) => inst.tag));
  const tagsWithSignals = new Set<string>();
  for (const sig of signals) {
    if (uniqueTags.has(sig.parentTag)) {
      tagsWithSignals.add(sig.parentTag);
    }
  }
  const tagsWithDatasheets = new Set<string>();
  for (const ds of datasheets) {
    if (uniqueTags.has(ds.tag)) {
      tagsWithDatasheets.add(ds.tag);
    }
  }
  return {
    totalInstruments: uniqueTags.size,
    instrumentsWithIo: tagsWithSignals.size,
    availableDatasheets: tagsWithDatasheets.size,
  };
}

const INDEX_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly summaryLabel: string;
      readonly summary: {
        readonly total: string;
        readonly withIo: string;
        readonly datasheets: string;
      };
      readonly tableHeading: string;
      readonly tableCaption: string;
      readonly swipeHint: string;
      readonly cols: {
        readonly itemNo: string;
        readonly tag: string;
        readonly type: string;
        readonly service: string;
        readonly equipment: string;
        readonly range: string;
        readonly unit: string;
        readonly signalType: string;
        readonly ioRef: string;
        readonly datasheetRef: string;
        readonly remarks: string;
      };
      readonly notApplicable: string;
      readonly tbc: string;
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    summaryLabel: 'Tổng quan số liệu Instrument Index',
    summary: {
      total: 'Tổng số thiết bị',
      withIo: 'Thiết bị có tham chiếu I/O',
      datasheets: 'Phiếu thông số hiện có',
    },
    tableHeading: 'Bảng danh mục thiết bị đo và điều khiển',
    tableCaption:
      'Danh mục Instrument Index ES-02 (HL-DEMO-WTP-001-INS-001) trích xuất từ dữ liệu nguồn thống nhất.',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    cols: {
      itemNo: 'STT',
      tag: 'Mã tag',
      type: 'Loại thiết bị',
      service: 'Mô tả chức năng',
      equipment: 'Thiết bị liên quan',
      range: 'Dải đo',
      unit: 'Đơn vị',
      signalType: 'Loại tín hiệu',
      ioRef: 'Tham chiếu I/O',
      datasheetRef: 'Tham chiếu Datasheet',
      remarks: 'Ghi chú',
    },
    notApplicable: 'N/A',
    tbc: '—',
    notes: [
      'Phân biệt rõ giữa Instrument Tag (ví dụ XV-104), Signal ID (ví dụ XV104_OPEN_CMD), kênh logic (DO-01 / DI-01 / DI-02), Equipment Reference và Document Reference.',
      'Không gán dải đo cho tín hiệu rời rạc (discrete) và không mặc định 4–20 mA cho mọi thiết bị.',
      'Các thông số Hãng sản xuất, Model, Kết nối quá trình, Độ chính xác và Phân vùng khu vực nguy hiểm không được tự điền khi chưa có dữ liệu nguồn.',
    ],
    commercialNote:
      'Danh mục thiết bị được tổ chức để hỗ trợ đối chiếu giữa P&ID, thông số thiết bị, danh mục I/O và các hồ sơ kết nối liên quan. Cấu trúc trường dữ liệu, biểu mẫu và quy tắc quản lý phiên bản có thể được điều chỉnh theo yêu cầu của từng dự án.',
    ctaLabel: 'Yêu cầu báo giá Instrument Index',
  },
  en: {
    summaryLabel: 'Instrument Index Summary Counts',
    summary: {
      total: 'Total Instruments',
      withIo: 'Instruments with I/O References',
      datasheets: 'Available Datasheets',
    },
    tableHeading: 'Instrument Index Schedule',
    tableCaption:
      'Instrument Index ES-02 (HL-DEMO-WTP-001-INS-001) generated directly from the unified sample dataset.',
    swipeHint: 'Swipe horizontally to view the full table.',
    cols: {
      itemNo: 'Item No.',
      tag: 'Tag Number',
      type: 'Instrument Type',
      service: 'Service Description',
      equipment: 'Equipment Reference',
      range: 'Measuring Range',
      unit: 'Engineering Unit',
      signalType: 'Signal Type',
      ioRef: 'I/O Reference',
      datasheetRef: 'Datasheet Reference',
      remarks: 'Remarks',
    },
    notApplicable: 'N/A',
    tbc: '—',
    notes: [
      'Clearly distinguishes Instrument Tag (e.g., XV-104), Signal ID (e.g., XV104_OPEN_CMD), logical channel (DO-01 / DI-01 / DI-02), Equipment Reference and Document Reference.',
      'Measuring ranges are omitted for discrete signals and 4–20 mA is never assumed by default across all instruments.',
      'Manufacturer, Model, Process Connection, Accuracy and Hazardous Area Classification are intentionally left unassigned pending project source data.',
    ],
    commercialNote:
      "The Instrument Index supports reconciliation across P&IDs, instrument datasheets, I/O lists and related connection documents. Data fields, document templates and revision requirements can be aligned with the customer's project standards.",
    ctaLabel: 'Request an Instrument Index Quote',
  },
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * ES-02 detailed preview: Dynamic summary strip + semantic 11-column Instrument Index table.
 * Renders only unique instrument records from the dataset and hides any column that is completely empty.
 */
export function SampleInstrumentIndex({
  lang,
  document,
  project,
  allDocuments,
  instruments,
  signals,
  datasheets,
}: SampleInstrumentIndexProps): React.ReactElement {
  const copy = INDEX_COPY[lang];
  const indexInstruments = instruments.filter((inst) =>
    inst.documentReferences.includes(document.id)
  );
  const summary = computeInstrumentIndexSummary(indexInstruments, signals, datasheets);

  const signalsByTag = new Map<string, SignalRecord[]>();
  for (const sig of signals) {
    const existing = signalsByTag.get(sig.parentTag);
    if (existing) existing.push(sig);
    else signalsByTag.set(sig.parentTag, [sig]);
  }

  const datasheetsByTag = new Map<string, InstrumentDatasheet[]>();
  for (const ds of datasheets) {
    const existing = datasheetsByTag.get(ds.tag);
    if (existing) existing.push(ds);
    else datasheetsByTag.set(ds.tag, [ds]);
  }

  // Only render columns that have real data in at least one row
  const hasEquipment = indexInstruments.some((i) => i.associatedEquipmentIds.length > 0);
  const hasRange = indexInstruments.some((i) => i.range !== null);
  const hasUnit = indexInstruments.some((i) => i.range !== null && i.range.unit.length > 0);
  const hasSignalType = indexInstruments.some((i) => i.signalStandard.trim().length > 0);
  const hasIoRef = indexInstruments.some((i) => (signalsByTag.get(i.tag)?.length ?? 0) > 0);
  const hasDatasheetRef = indexInstruments.some(
    (i) => (datasheetsByTag.get(i.tag)?.length ?? 0) > 0
  );
  const hasRemarks = indexInstruments.some((i) => i.notes[lang].trim().length > 0);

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
      <dl className="hl-doc-summary-strip" aria-label={copy.summaryLabel}>
        <div className="hl-doc-summary-item">
          <dd className="hl-doc-summary-val">{pad2(summary.totalInstruments)}</dd>
          <dt className="hl-doc-summary-label">{copy.summary.total}</dt>
        </div>
        <div className="hl-doc-summary-item">
          <dd className="hl-doc-summary-val">{pad2(summary.instrumentsWithIo)}</dd>
          <dt className="hl-doc-summary-label">{copy.summary.withIo}</dt>
        </div>
        <div className="hl-doc-summary-item">
          <dd className="hl-doc-summary-val">{pad2(summary.availableDatasheets)}</dd>
          <dt className="hl-doc-summary-label">{copy.summary.datasheets}</dt>
        </div>
      </dl>

      <div className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.tableHeading}</h4>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>

        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--index">
            <caption className="hl-doc-sr-only">{copy.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-col-num">{copy.cols.itemNo}</th>
                <th scope="col">{copy.cols.tag}</th>
                <th scope="col">{copy.cols.type}</th>
                <th scope="col">{copy.cols.service}</th>
                {hasEquipment && <th scope="col">{copy.cols.equipment}</th>}
                {hasRange && <th scope="col" className="hl-doc-col-num">{copy.cols.range}</th>}
                {hasUnit && <th scope="col">{copy.cols.unit}</th>}
                {hasSignalType && <th scope="col">{copy.cols.signalType}</th>}
                {hasIoRef && <th scope="col">{copy.cols.ioRef}</th>}
                {hasDatasheetRef && <th scope="col">{copy.cols.datasheetRef}</th>}
                {hasRemarks && <th scope="col">{copy.cols.remarks}</th>}
              </tr>
            </thead>
            <tbody>
              {indexInstruments.map((inst, idx) => {
                const instSignals = signalsByTag.get(inst.tag) ?? [];
                const instDatasheets = datasheetsByTag.get(inst.tag) ?? [];
                return (
                  <tr key={inst.tag}>
                    <td className="hl-doc-mono hl-doc-num">{pad2(idx + 1)}</td>
                    <td className="hl-doc-mono hl-doc-cell-tag">{inst.tag}</td>
                    <td>{inst.instrumentType[lang]}</td>
                    <td>{inst.service[lang]}</td>
                    {hasEquipment && (
                      <td className="hl-doc-mono">
                        {inst.associatedEquipmentIds.length > 0
                          ? inst.associatedEquipmentIds.join(', ')
                          : copy.tbc}
                      </td>
                    )}
                    {hasRange && (
                      <td className="hl-doc-mono hl-doc-num">
                        {inst.range
                          ? `${inst.range.lower}–${inst.range.upper}`
                          : copy.notApplicable}
                      </td>
                    )}
                    {hasUnit && (
                      <td className="hl-doc-mono">
                        {inst.range ? inst.range.unit : copy.notApplicable}
                      </td>
                    )}
                    {hasSignalType && (
                      <td className="hl-doc-mono">{inst.signalStandard}</td>
                    )}
                    {hasIoRef && (
                      <td>
                        {instSignals.length > 0 ? (
                          <ul className="hl-doc-io-list">
                            {instSignals.map((sig) => (
                              <li key={sig.signalId} className="hl-doc-mono">
                                <span>{sig.signalId}</span>
                                <span className="hl-doc-io-meta">
                                  {' '}
                                  ({sig.ioType} / {sig.channelReference})
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          copy.tbc
                        )}
                      </td>
                    )}
                    {hasDatasheetRef && (
                      <td className="hl-doc-mono">
                        {instDatasheets.length > 0
                          ? instDatasheets.map((ds) => (
                              <div key={ds.documentNumber}>
                                <a
                                  href={`#register-${ds.documentId.toLowerCase()}`}
                                  className="hl-doc-inline-ref"
                                >
                                  {ds.documentNumber}
                                </a>
                              </div>
                            ))
                          : copy.tbc}
                      </td>
                    )}
                    {hasRemarks && (
                      <td className="hl-doc-cell-remarks">{inst.notes[lang]}</td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </EngineeringDocumentFrame>
  );
}
