import React from 'react';
import type {
  CableRecord,
  EquipmentRecord,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalCategory,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface CableScheduleSummary {
  readonly totalCables: number;
  readonly fieldCables: number;
  readonly trunkCables: number;
  readonly uniqueSignals: number;
}

export interface SampleCableScheduleProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly equipment: readonly EquipmentRecord[];
  readonly cables: readonly CableRecord[];
}

const SIGNAL_CATEGORY_LABELS: Readonly<
  Record<SignalCategory, Readonly<Record<SampleLanguage, string>>>
> = {
  analog: {
    vi: 'Tín hiệu tương tự (Analog)',
    en: 'Analog',
  },
  digital: {
    vi: 'Tín hiệu số (Digital)',
    en: 'Digital',
  },
  mixed_marshalling: {
    vi: 'Tập trung hỗn hợp (logic)',
    en: 'Mixed Marshalling (Logical)',
  },
};

const CABLE_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly summaryHeading: string;
      readonly summaryLabels: {
        readonly total: string;
        readonly field: string;
        readonly trunk: string;
        readonly signals: string;
      };
      readonly tableHeading: string;
      readonly tableSubtitle: string;
      readonly tableCaption: string;
      readonly swipeHint: string;
      readonly cols: {
        readonly itemNo: string;
        readonly cableId: string;
        readonly from: string;
        readonly to: string;
        readonly tags: string;
        readonly signals: string;
        readonly signalCount: string;
        readonly category: string;
        readonly docs: string;
        readonly remarks: string;
      };
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    summaryHeading: 'Tổng hợp danh mục tham chiếu cáp logic',
    summaryLabels: {
      total: 'Tổng mã cáp tham chiếu',
      field: 'Cáp nhánh hiện trường',
      trunk: 'Cáp trục logic',
      signals: 'Số tín hiệu duy nhất',
    },
    tableHeading: 'Danh mục cáp logic (Cable Schedule)',
    tableSubtitle:
      'Liên kết logic giữa thiết bị đo hiện trường, hộp nối JB-101 và hệ thống điều khiển PLC-01 dựa trên bộ dữ liệu mẫu R01.',
    tableCaption:
      'Danh mục cáp logic thuộc tài liệu mẫu ES-06 (HL-DEMO-WTP-001-CS-001).',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    cols: {
      itemNo: 'STT',
      cableId: 'Mã cáp',
      from: 'Điểm đầu',
      to: 'Điểm cuối',
      tags: 'Thiết bị liên quan',
      signals: 'Mã tín hiệu',
      signalCount: 'Số tín hiệu',
      category: 'Nhóm tín hiệu',
      docs: 'Hồ sơ liên quan',
      remarks: 'Ghi chú',
    },
    notes: [
      'Danh mục này chỉ quản lý mã tham chiếu cáp logic và quan hệ liên kết giữa thiết bị đo, hộp nối JB-101 và PLC-01.',
      'Chưa chỉ định tiết diện dây dẫn, chiều dài tuyến, số lõi/cặp dự phòng, cấu tạo cáp, điện áp định mức, cấp chống cháy, phương án kéo rải, máng cáp hoặc yêu cầu chống nhiễu/nối shield.',
      'Việc gom tín hiệu tương tự (analog) và tín hiệu số (digital) trên tham chiếu cáp trục CBL-JB101-01 chỉ phục vụ minh họa cấu trúc logic; thiết kế thực tế phải tách riêng theo tiêu chuẩn kỹ thuật của từng dự án.',
    ],
    commercialNote:
      'Hải Lam E&C hỗ trợ lập, chuẩn hóa và kiểm tra chéo Cable Schedule với Instrument Index, I/O List và Junction Box Schedule nhằm giảm thiểu sai sót trước khi phát hành hồ sơ.',
    ctaLabel: 'Yêu cầu báo giá lập danh mục cáp',
  },
  en: {
    summaryHeading: 'Logical Cable Reference Summary',
    summaryLabels: {
      total: 'Total Cable References',
      field: 'Field Cable References',
      trunk: 'Trunk Cable References',
      signals: 'Unique Signals',
    },
    tableHeading: 'Logical Cable Schedule',
    tableSubtitle:
      'Tracks logical associations between field instruments, junction box JB-101 and PLC-01 based on sample revision R01.',
    tableCaption:
      'Logical cable schedule for sample document ES-06 (HL-DEMO-WTP-001-CS-001).',
    swipeHint: 'Swipe horizontally to view the full table.',
    cols: {
      itemNo: 'Item No.',
      cableId: 'Cable ID',
      from: 'From',
      to: 'To',
      tags: 'Associated Instrument Tags',
      signals: 'Signal References',
      signalCount: 'Signal Count',
      category: 'Signal Category',
      docs: 'Related Documents',
      remarks: 'Remarks',
    },
    notes: [
      'This schedule manages logical cable references and equipment associations only across field instruments, JB-101 and PLC-01.',
      'Conductor cross-section, cable length, core/pair count, spare pairs, cable construction, voltage rating, fire rating, tray/routing layout and shielding specifications are intentionally unassigned.',
      'Grouping analog and digital signals inside trunk reference CBL-JB101-01 is strictly illustrative; physical cable separation must follow the applicable project specification.',
    ],
    commercialNote:
      'Hải Lam E&C prepares, structures and cross-checks Cable Schedules against Instrument Indexes, I/O Lists and Junction Box Schedules before engineering issue.',
    ctaLabel: 'Request a Cable Schedule Quote',
  },
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Classifies field vs. trunk cable references from equipment categories rather than cable name strings.
 * Counts unique signal references with a Set so signals carried by both branch and trunk cables are not double-counted.
 */
export function computeCableScheduleSummary(
  cables: readonly CableRecord[],
  equipment: readonly EquipmentRecord[]
): CableScheduleSummary {
  const categoryByEquipId = new Map(equipment.map((eq) => [eq.equipmentId, eq.category]));
  let fieldCables = 0;
  let trunkCables = 0;
  const uniqueSignalSet = new Set<string>();

  for (const cable of cables) {
    const fromCategory = categoryByEquipId.get(cable.fromReference);
    const toCategory = categoryByEquipId.get(cable.toReference);
    if (fromCategory === 'junction_box' && toCategory === 'controller') {
      trunkCables += 1;
    } else if (toCategory === 'junction_box' && fromCategory !== 'junction_box') {
      fieldCables += 1;
    }
    for (const sigId of cable.signalIds) {
      uniqueSignalSet.add(sigId);
    }
  }

  return {
    totalCables: cables.length,
    fieldCables,
    trunkCables,
    uniqueSignals: uniqueSignalSet.size,
  };
}

/**
 * ES-06 detailed preview: Dynamic 4-card Cable Summary strip + semantic 10-column logical Cable Schedule.
 */
export function SampleCableSchedule({
  lang,
  document,
  project,
  allDocuments,
  equipment,
  cables,
}: SampleCableScheduleProps): React.ReactElement {
  const copy = CABLE_COPY[lang];
  const docCables = cables.filter((c) => c.documentReferences.includes(document.id));
  const summary = computeCableScheduleSummary(docCables, equipment);

  const summaryItems = [
    { key: 'total', label: copy.summaryLabels.total, value: summary.totalCables },
    { key: 'field', label: copy.summaryLabels.field, value: summary.fieldCables },
    { key: 'trunk', label: copy.summaryLabels.trunk, value: summary.trunkCables },
    { key: 'signals', label: copy.summaryLabels.signals, value: summary.uniqueSignals },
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
              data-cable-summary={item.key}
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
          <table className="hl-doc-table hl-doc-table--cable">
            <caption className="hl-doc-sr-only">{copy.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-col-num">
                  {copy.cols.itemNo}
                </th>
                <th scope="col">{copy.cols.cableId}</th>
                <th scope="col">{copy.cols.from}</th>
                <th scope="col">{copy.cols.to}</th>
                <th scope="col">{copy.cols.tags}</th>
                <th scope="col">{copy.cols.signals}</th>
                <th scope="col" className="hl-doc-col-num">
                  {copy.cols.signalCount}
                </th>
                <th scope="col">{copy.cols.category}</th>
                <th scope="col">{copy.cols.docs}</th>
                <th scope="col">{copy.cols.remarks}</th>
              </tr>
            </thead>
            <tbody>
              {docCables.map((cable, idx) => (
                <tr key={cable.cableId} data-cable-ref={cable.cableId}>
                  <td className="hl-doc-mono hl-doc-num">{pad2(idx + 1)}</td>
                  <td className="hl-doc-mono hl-doc-cell-tag">{cable.cableId}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{cable.fromReference}</td>
                  <td className="hl-doc-mono hl-doc-cell-nowrap">{cable.toReference}</td>
                  <td className="hl-doc-mono">
                    {cable.associatedInstrumentTags.join(', ')}
                  </td>
                  <td className="hl-doc-mono">
                    <ul className="hl-doc-io-list">
                      {cable.signalIds.map((sigId) => (
                        <li key={sigId}>{sigId}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="hl-doc-mono hl-doc-num">
                    {pad2(cable.signalIds.length)}
                  </td>
                  <td className="hl-doc-cell-nowrap">
                    {SIGNAL_CATEGORY_LABELS[cable.signalCategory][lang]}
                  </td>
                  <td className="hl-doc-mono">
                    {cable.documentReferences.join(', ')}
                  </td>
                  <td className="hl-doc-cell-remarks">{cable.remarks[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </EngineeringDocumentFrame>
  );
}
