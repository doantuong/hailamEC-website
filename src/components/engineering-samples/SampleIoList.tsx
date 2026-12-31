import React from 'react';
import { computeIoSummary } from '../../engineering-samples';
import type {
  InstrumentRecord,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalRecord,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface SampleIoListProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly instruments: readonly InstrumentRecord[];
  readonly signals: readonly SignalRecord[];
}

const IO_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly summaryHeading: string;
      readonly summaryLabels: {
        readonly ai: string;
        readonly ao: string;
        readonly di: string;
        readonly do: string;
        readonly total: string;
      };
      readonly tableHeading: string;
      readonly tableSubtitle: string;
      readonly tableCaption: string;
      readonly swipeHint: string;
      readonly cols: {
        readonly itemNo: string;
        readonly tag: string;
        readonly signalId: string;
        readonly description: string;
        readonly ioType: string;
        readonly signalStandard: string;
        readonly range: string;
        readonly unit: string;
        readonly system: string;
        readonly channel: string;
        readonly remarks: string;
      };
      readonly highlightHeading: (tag: string) => string;
      readonly highlightCopy: (tag: string, doCh: string, diChs: string) => string;
      readonly highlightTagLabel: string;
      readonly highlightSignalLabel: string;
      readonly highlightTypeLabel: string;
      readonly highlightChannelLabel: string;
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    summaryHeading: 'Tổng hợp số lượng điểm tín hiệu I/O',
    summaryLabels: {
      ai: 'AI (Tín hiệu vào tương tự)',
      ao: 'AO (Tín hiệu ra tương tự)',
      di: 'DI (Tín hiệu vào số)',
      do: 'DO (Tín hiệu ra số)',
      total: 'TỔNG SỐ I/O',
    },
    tableHeading: 'Danh mục tín hiệu vào/ra (I/O List)',
    tableSubtitle:
      'Mỗi dòng tương ứng với một điểm tín hiệu logic độc lập liên kết từ mã tag thiết bị hiện trường đến mã kênh tham chiếu của PLC-01.',
    tableCaption:
      'Danh mục tín hiệu vào/ra logic thuộc tài liệu mẫu ES-03 (HL-DEMO-WTP-001-IOL-001).',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    cols: {
      itemNo: 'STT',
      tag: 'Mã tag',
      signalId: 'Mã tín hiệu',
      description: 'Mô tả tín hiệu',
      ioType: 'Loại I/O',
      signalStandard: 'Chuẩn tín hiệu',
      range: 'Dải đo',
      unit: 'Đơn vị',
      system: 'Hệ thống',
      channel: 'Mã kênh logic',
      remarks: 'Ghi chú',
    },
    highlightHeading: (tag) => `Quan hệ một thiết bị – nhiều tín hiệu (${tag})`,
    highlightCopy: (tag, doCh, diChs) =>
      `Một mã tag thiết bị có thể bao gồm nhiều điểm tín hiệu I/O độc lập. Trong bộ dữ liệu minh họa này, ${tag} gồm 1 lệnh điều khiển (${doCh}) và 2 tín hiệu phản hồi vị trí (${diChs}).`,
    highlightTagLabel: 'Thiết bị',
    highlightSignalLabel: 'Mã tín hiệu',
    highlightTypeLabel: 'Loại',
    highlightChannelLabel: 'Kênh logic',
    notes: [
      'Các mã kênh AI-01..AI-03, DI-01..DI-02 và DO-01 chỉ là tham chiếu logic minh họa; không đại diện cho địa chỉ bộ nhớ PLC hay phân bổ rack/slot vật lý.',
      'Chưa gán loại tiếp điểm (Normally Open / Normally Closed, Dry / Wet Contact), vị trí fail của van, cấp SIL hoặc ngưỡng cảnh báo (alarm setpoint).',
      'Đối với các tín hiệu rời rạc của XV-104, dải đo và đơn vị kỹ thuật không áp dụng (N/A). Đơn vị bar của PT-101 chưa gán cơ sở đo gauge hoặc absolute.',
    ],
    commercialNote:
      'Hải Lam E&C hỗ trợ lập, chuẩn hóa và đối chiếu I/O List với Instrument Index và sơ đồ đấu nối theo đúng tiêu chuẩn dự án, giúp phát hiện sớm thiếu sót hoặc chênh lệch số lượng tín hiệu.',
    ctaLabel: 'Yêu cầu rà soát I/O List',
  },
  en: {
    summaryHeading: 'Dynamic I/O Point Summary',
    summaryLabels: {
      ai: 'AI (Analog Input)',
      ao: 'AO (Analog Output)',
      di: 'DI (Digital Input)',
      do: 'DO (Digital Output)',
      total: 'TOTAL I/O',
    },
    tableHeading: 'Master I/O Signal List',
    tableSubtitle:
      'Each row represents one independent logical signal mapped from its parent field instrument tag to an illustrative PLC-01 channel reference.',
    tableCaption:
      'Logical I/O signal register for sample document ES-03 (HL-DEMO-WTP-001-IOL-001).',
    swipeHint: 'Swipe horizontally to view the full table.',
    cols: {
      itemNo: 'Item No.',
      tag: 'Instrument Tag',
      signalId: 'Signal ID',
      description: 'Signal Description',
      ioType: 'I/O Type',
      signalStandard: 'Signal Standard',
      range: 'Engineering Range',
      unit: 'Unit',
      system: 'System Reference',
      channel: 'Channel Reference',
      remarks: 'Remarks',
    },
    highlightHeading: (tag) => `One Instrument Tag – Multiple Signals (${tag})`,
    highlightCopy: (tag, doCh, diChs) =>
      `A single instrument tag may map to multiple independent I/O signals. In this illustrative dataset, ${tag} comprises 1 command signal (${doCh}) and 2 position feedback signals (${diChs}).`,
    highlightTagLabel: 'Parent Tag',
    highlightSignalLabel: 'Signal ID',
    highlightTypeLabel: 'Type',
    highlightChannelLabel: 'Logical Channel',
    notes: [
      'Channel references AI-01..AI-03, DI-01..DI-02 and DO-01 are illustrative logical codes only and do not represent physical PLC rack/slot assignments or memory addresses.',
      'Contact type (Normally Open / Normally Closed, Dry / Wet Contact), valve fail position, SIL rating and alarm setpoints are intentionally unassigned.',
      'Engineering range and unit are not applicable (N/A) for discrete XV-104 signals. The bar unit for PT-101 remains unassigned for gauge or absolute reference.',
    ],
    commercialNote:
      'Hải Lam E&C prepares, structures and reconciles I/O Lists against Instrument Indexes and wiring schedules to catch missing feedback signals or channel mismatches before engineering freeze.',
    ctaLabel: 'Request an I/O List Review',
  },
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * ES-03 detailed preview: Dynamic I/O Summary strip + semantic 11-column I/O List
 * + multi-signal parent tag relationship highlight (XV-104).
 */
export function SampleIoList({
  lang,
  document,
  project,
  allDocuments,
  signals,
}: SampleIoListProps): React.ReactElement {
  const copy = IO_COPY[lang];
  const docSignals = signals.filter((sig) =>
    sig.documentReferences.includes(document.id)
  );
  const summary = computeIoSummary(docSignals);

  // Group signals by parentTag to dynamically highlight multi-signal tags (e.g., XV-104)
  const signalsByTag = new Map<string, SignalRecord[]>();
  for (const sig of docSignals) {
    const list = signalsByTag.get(sig.parentTag) ?? [];
    list.push(sig);
    signalsByTag.set(sig.parentTag, list);
  }
  const multiSignalGroups = [...signalsByTag.entries()].filter(
    ([, list]) => list.length > 1
  );

  const summaryItems: Array<{
    key: string;
    label: string;
    value: number;
    isTotal?: boolean;
  }> = [
    { key: 'ai', label: copy.summaryLabels.ai, value: summary.ai },
    { key: 'ao', label: copy.summaryLabels.ao, value: summary.ao },
    { key: 'di', label: copy.summaryLabels.di, value: summary.di },
    { key: 'do', label: copy.summaryLabels.do, value: summary.do },
    {
      key: 'total',
      label: copy.summaryLabels.total,
      value: summary.total,
      isTotal: true,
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
        <h4 className="hl-doc-section-heading">{copy.summaryHeading}</h4>
        <dl
          className="hl-doc-summary-strip hl-doc-summary-strip--io"
          aria-label={copy.summaryHeading}
        >
          {summaryItems.map((item) => (
            <div
              key={item.key}
              className={
                item.isTotal
                  ? 'hl-doc-summary-item hl-doc-summary-item--total'
                  : 'hl-doc-summary-item'
              }
              data-io-summary={item.key}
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
          <table className="hl-doc-table hl-doc-table--io">
            <caption className="hl-doc-sr-only">{copy.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-col-num">
                  {copy.cols.itemNo}
                </th>
                <th scope="col">{copy.cols.tag}</th>
                <th scope="col">{copy.cols.signalId}</th>
                <th scope="col">{copy.cols.description}</th>
                <th scope="col">{copy.cols.ioType}</th>
                <th scope="col">{copy.cols.signalStandard}</th>
                <th scope="col" className="hl-doc-col-num">
                  {copy.cols.range}
                </th>
                <th scope="col">{copy.cols.unit}</th>
                <th scope="col">{copy.cols.system}</th>
                <th scope="col">{copy.cols.channel}</th>
                <th scope="col">{copy.cols.remarks}</th>
              </tr>
            </thead>
            <tbody>
              {docSignals.map((sig, idx) => (
                <tr key={sig.signalId} data-signal-id={sig.signalId}>
                  <td className="hl-doc-mono hl-doc-num">{pad2(idx + 1)}</td>
                  <td className="hl-doc-mono hl-doc-cell-tag">{sig.parentTag}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{sig.signalId}</td>
                  <td>{sig.description[lang]}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{sig.ioType}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">
                    {sig.signalStandard}
                  </td>
                  <td className="hl-doc-mono hl-doc-num">
                    {sig.engineeringRange
                      ? `${sig.engineeringRange.lower}–${sig.engineeringRange.upper}`
                      : 'N/A'}
                  </td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">
                    {sig.engineeringRange ? sig.engineeringRange.unit : 'N/A'}
                  </td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{sig.systemId}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">
                    {sig.channelReference}
                  </td>
                  <td className="hl-doc-cell-remarks">{sig.remarks[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {multiSignalGroups.map(([parentTag, groupSignals]) => {
        const doChs = groupSignals
          .filter((s) => s.ioType === 'DO')
          .map((s) => s.channelReference)
          .join(', ');
        const diChs = groupSignals
          .filter((s) => s.ioType === 'DI')
          .map((s) => s.channelReference)
          .join(', ');
        return (
          <div
            key={parentTag}
            className="hl-doc-section hl-doc-rel-highlight"
            data-multi-signal-tag={parentTag}
          >
            <h4 className="hl-doc-section-heading">
              {copy.highlightHeading(parentTag)}
            </h4>
            <p className="hl-doc-section-desc">
              {copy.highlightCopy(parentTag, doChs || '—', diChs || '—')}
            </p>
            <ul className="hl-doc-rel-grid" aria-label={copy.highlightHeading(parentTag)}>
              {groupSignals.map((sig) => (
                <li key={sig.signalId} className="hl-doc-rel-card">
                  <span className="hl-doc-rel-card-desc">
                    {sig.description[lang]}
                  </span>
                  <span className="hl-doc-mono hl-doc-rel-card-id">
                    {sig.signalId}
                  </span>
                  <span className="hl-doc-mono hl-doc-rel-card-ch">
                    {sig.ioType} · {sig.channelReference}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </EngineeringDocumentFrame>
  );
}
