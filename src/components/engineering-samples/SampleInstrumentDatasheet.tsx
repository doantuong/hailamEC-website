import React from 'react';
import { computeLinearScalingPoints } from '../../engineering-samples';
import type {
  InstrumentDatasheet,
  InstrumentRecord,
  LoopReference,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalRecord,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface SampleInstrumentDatasheetProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly instruments: readonly InstrumentRecord[];
  readonly signals: readonly SignalRecord[];
  readonly datasheets: readonly InstrumentDatasheet[];
  readonly loopReferences: readonly LoopReference[];
}

const PREVIEW_DOC_IDS: ReadonlySet<string> = new Set([
  'ES-01',
  'ES-02',
  'ES-03',
  'ES-04',
]);

const DATASHEET_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly secA: string;
      readonly secB: string;
      readonly secC: string;
      readonly secD: string;
      readonly secE: string;
      readonly secESub: string;
      readonly fields: {
        readonly tag: string;
        readonly type: string;
        readonly service: string;
        readonly equipment: string;
        readonly projectId: string;
        readonly docRef: string;
        readonly rev: string;
        readonly measuredVar: string;
        readonly lrv: string;
        readonly urv: string;
        readonly span: string;
        readonly unit: string;
        readonly signalRange: string;
        readonly signalId: string;
        readonly signalType: string;
        readonly signalStandard: string;
        readonly controlSystem: string;
        readonly channelRef: string;
        readonly junctionBox: string;
        readonly hmiRef: string;
        readonly loopDoc: string;
      };
      readonly measuredVarPressure: string;
      readonly signalTypeLabels: Readonly<Record<string, string>>;
      readonly relDocsCaption: string;
      readonly relDocsCols: {
        readonly id: string;
        readonly docNo: string;
        readonly title: string;
      };
      readonly scalingCaption: string;
      readonly scalingCols: {
        readonly current: string;
        readonly percent: string;
        readonly value: (unit: string) => string;
      };
      readonly scalingLinkLabel: string;
      readonly swipeHint: string;
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    secA: 'A. Thông tin chung',
    secB: 'B. Thông số đo lường',
    secC: 'C. Tín hiệu và giao diện điều khiển',
    secD: 'D. Tham chiếu hồ sơ liên quan',
    secE: 'E. Minh họa quy đổi tín hiệu',
    secESub:
      'Bảng quy đổi tuyến tính được tính từ giá trị cận dưới (LRV) và cận trên (URV) của dải đo PT-101 trong phiên bản hồ sơ minh họa R01.',
    fields: {
      tag: 'Mã thiết bị (Instrument Tag)',
      type: 'Loại thiết bị (Instrument Type)',
      service: 'Mô tả chức năng (Service)',
      equipment: 'Thiết bị công nghệ liên quan',
      projectId: 'Mã dự án (Project ID)',
      docRef: 'Số hiệu tài liệu',
      rev: 'Phiên bản',
      measuredVar: 'Đại lượng đo',
      lrv: 'Giá trị cận dưới (LRV)',
      urv: 'Giá trị cận trên (URV)',
      span: 'Khoảng đo (Measuring Span)',
      unit: 'Đơn vị kỹ thuật',
      signalRange: 'Dải tín hiệu',
      signalId: 'Mã tín hiệu (Signal ID)',
      signalType: 'Loại tín hiệu',
      signalStandard: 'Chuẩn tín hiệu',
      controlSystem: 'Hệ thống điều khiển',
      channelRef: 'Mã kênh logic',
      junctionBox: 'Hộp nối tín hiệu (JB)',
      hmiRef: 'Tham chiếu hiển thị HMI',
      loopDoc: 'Tài liệu vòng đo',
    },
    measuredVarPressure: 'Áp suất (Pressure)',
    signalTypeLabels: {
      AI: 'Tín hiệu vào tương tự (Analog Input)',
      AO: 'Tín hiệu ra tương tự (Analog Output)',
      DI: 'Tín hiệu vào số (Digital Input)',
      DO: 'Tín hiệu ra số (Digital Output)',
    },
    relDocsCaption:
      'Danh mục hồ sơ kỹ thuật liên quan đến thiết bị PT-101 trong bộ mẫu.',
    relDocsCols: {
      id: 'Mã mục',
      docNo: 'Số hiệu tài liệu',
      title: 'Tên tài liệu',
    },
    scalingCaption:
      'Bảng quy đổi tuyến tính 3 điểm 4–20 mA cho PT-101 theo dải đo 0–10 bar.',
    scalingCols: {
      current: 'Dòng tín hiệu (mA)',
      percent: 'Tỷ lệ khoảng đo (%)',
      value: (unit) => `Giá trị quy đổi (${unit})`,
    },
    scalingLinkLabel: 'Kiểm tra quy đổi tín hiệu 4–20 mA',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    notes: [
      'Phiếu thông số này chỉ minh họa cách tổ chức thông tin kỹ thuật cho tag PT-101; chưa bao gồm vật liệu tiếp xúc, cấp bảo vệ vỏ, phân vùng nguy hiểm hay yêu cầu chứng nhận phục vụ mua sắm.',
      'Áp suất làm việc, áp suất thiết kế, khả năng chịu quá áp, độ chính xác, tỷ lệ turndown và nhiệt độ quá trình chưa được khai báo và không được suy diễn từ dải đo 0–10 bar.',
      'Đơn vị áp suất sử dụng là bar do chưa xác định cơ sở đo tương đối (gauge) hay tuyệt đối (absolute). Giao thức truyền thông số, cấu hình dây đấu nối và nguồn cấp chưa được chỉ định.',
    ],
    commercialNote:
      'Hải Lam E&C hỗ trợ lập và kiểm tra Instrument Datasheet theo biểu mẫu dự án, tách bạch rõ dữ liệu đã xác nhận với các thông số cần nhà cung cấp hoặc chủ đầu tư làm rõ.',
    ctaLabel: 'Yêu cầu lập Instrument Datasheet',
  },
  en: {
    secA: 'A. General Information',
    secB: 'B. Measurement Data',
    secC: 'C. Signal & Control Interface',
    secD: 'D. Related Document References',
    secE: 'E. Linear Scaling Reference',
    secESub:
      'The linear scaling values are calculated from the lower range value (LRV) and upper range value (URV) of PT-101 in sample revision R01.',
    fields: {
      tag: 'Instrument Tag',
      type: 'Instrument Type',
      service: 'Service Description',
      equipment: 'Equipment Reference',
      projectId: 'Project ID',
      docRef: 'Document Reference',
      rev: 'Revision',
      measuredVar: 'Measured Variable',
      lrv: 'Lower Range Value (LRV)',
      urv: 'Upper Range Value (URV)',
      span: 'Measuring Span',
      unit: 'Engineering Unit',
      signalRange: 'Signal Range',
      signalId: 'Signal ID',
      signalType: 'Signal Type',
      signalStandard: 'Signal Standard',
      controlSystem: 'Control System',
      channelRef: 'Channel Reference',
      junctionBox: 'Junction Box',
      hmiRef: 'HMI Reference',
      loopDoc: 'Loop Document',
    },
    measuredVarPressure: 'Pressure',
    signalTypeLabels: {
      AI: 'Analog Input',
      AO: 'Analog Output',
      DI: 'Digital Input',
      DO: 'Digital Output',
    },
    relDocsCaption:
      'Engineering documents associated with PT-101 in the sample package.',
    relDocsCols: {
      id: 'Doc. ID',
      docNo: 'Document Number',
      title: 'Document Title',
    },
    scalingCaption:
      'Three-point 4–20 mA linear scaling reference for PT-101 across 0–10 bar.',
    scalingCols: {
      current: 'Signal Current (mA)',
      percent: 'Span (%)',
      value: (unit) => `Measured Value (${unit})`,
    },
    scalingLinkLabel: 'Verify 4–20 mA Scaling',
    swipeHint: 'Swipe horizontally to view the full table.',
    notes: [
      'This datasheet illustrates structured technical presentation for PT-101 only; wetted materials, enclosure rating, hazardous area classification and procurement certification requirements are unassigned.',
      'Operating pressure, design pressure, overpressure rating, accuracy, turndown ratio and process temperature are unassigned and must not be inferred from the 0–10 bar measuring range.',
      'The pressure unit is listed as bar pending confirmation of gauge or absolute measurement reference. Digital communication protocols, wiring configuration and power supply are not specified.',
    ],
    commercialNote:
      'Hải Lam E&C prepares and reviews Instrument Datasheets using project-specific templates, clearly distinguishing confirmed engineering inputs from open clarification items.',
    ctaLabel: 'Request Instrument Datasheet Preparation',
  },
};

function renderFieldRow(
  label: string,
  value: string,
  mono = false
): React.ReactElement {
  return (
    <div key={label} className="hl-doc-ds-row">
      <dt>{label}</dt>
      <dd className={mono ? 'hl-doc-mono' : undefined}>{value}</dd>
    </div>
  );
}

/**
 * ES-04 detailed preview: Structured Instrument Datasheet (Sections A–E) for PT-101.
 * Computes Measuring Span and 3-point linear scaling dynamically from dataset records.
 */
export function SampleInstrumentDatasheet({
  lang,
  document,
  project,
  allDocuments,
  instruments,
  signals,
  datasheets,
  loopReferences,
}: SampleInstrumentDatasheetProps): React.ReactElement {
  const copy = DATASHEET_COPY[lang];
  const datasheet =
    datasheets.find((ds) => ds.documentId === document.id) ?? datasheets[0];
  const instrument = instruments.find((i) => i.tag === datasheet.tag);
  const signal = signals.find((s) => s.signalId === datasheet.signalId);
  const loopRef = loopReferences.find(
    (lr) => lr.instrumentTag === datasheet.tag
  );
  const loopDoc = loopRef
    ? allDocuments.find((d) => d.id === loopRef.documentId)
    : undefined;

  const { lower: lrv, upper: urv, unit } = datasheet.measuringRange;
  const span = urv - lrv;
  const scalingPoints = computeLinearScalingPoints(lrv, urv, unit, [4, 12, 20]);

  const docById = new Map(allDocuments.map((d) => [d.id, d]));
  const relatedDocs = (instrument?.documentReferences ?? [])
    .filter((id) => id !== document.id)
    .map((id) => docById.get(id))
    .filter((d): d is SampleDocument => d !== undefined);

  const signalTypeText = signal
    ? copy.signalTypeLabels[signal.ioType] ?? signal.ioType
    : '—';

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
        href: `/${lang}/?service=instrumentation-control&intent=quote#contact`,
      }}
    >
      {/* Section A: General Information */}
      <section className="hl-doc-section hl-doc-ds-section">
        <h4 className="hl-doc-ds-heading">{copy.secA}</h4>
        <dl className="hl-doc-ds-grid">
          {renderFieldRow(copy.fields.tag, datasheet.tag, true)}
          {renderFieldRow(
            copy.fields.type,
            instrument ? instrument.instrumentType[lang] : '—'
          )}
          {renderFieldRow(
            copy.fields.service,
            instrument ? instrument.service[lang] : '—'
          )}
          {renderFieldRow(
            copy.fields.equipment,
            instrument && instrument.associatedEquipmentIds.length > 0
              ? instrument.associatedEquipmentIds.join(', ')
              : '—',
            true
          )}
          {renderFieldRow(copy.fields.projectId, project.projectCode, true)}
          {renderFieldRow(copy.fields.docRef, datasheet.documentNumber, true)}
          {renderFieldRow(copy.fields.rev, datasheet.revision, true)}
        </dl>
      </section>

      {/* Section B: Measurement Data */}
      <section className="hl-doc-section hl-doc-ds-section">
        <h4 className="hl-doc-ds-heading">{copy.secB}</h4>
        <dl className="hl-doc-ds-grid">
          {renderFieldRow(copy.fields.measuredVar, copy.measuredVarPressure)}
          {renderFieldRow(copy.fields.lrv, `${lrv} ${unit}`, true)}
          {renderFieldRow(copy.fields.urv, `${urv} ${unit}`, true)}
          {renderFieldRow(copy.fields.span, `${span} ${unit}`, true)}
          {renderFieldRow(copy.fields.unit, unit, true)}
          {renderFieldRow(copy.fields.signalRange, datasheet.outputSignal, true)}
        </dl>
      </section>

      {/* Section C: Signal & Control Interface */}
      <section className="hl-doc-section hl-doc-ds-section">
        <h4 className="hl-doc-ds-heading">{copy.secC}</h4>
        <dl className="hl-doc-ds-grid">
          {renderFieldRow(copy.fields.signalId, datasheet.signalId, true)}
          {renderFieldRow(copy.fields.signalType, signalTypeText)}
          {renderFieldRow(
            copy.fields.signalStandard,
            signal ? signal.signalStandard : datasheet.outputSignal,
            true
          )}
          {renderFieldRow(copy.fields.controlSystem, datasheet.systemId, true)}
          {renderFieldRow(
            copy.fields.channelRef,
            datasheet.channelReference,
            true
          )}
          {renderFieldRow(
            copy.fields.junctionBox,
            loopRef ? loopRef.junctionBoxId : '—',
            true
          )}
          {renderFieldRow(
            copy.fields.hmiRef,
            loopRef ? loopRef.hmiDisplayReference : '—',
            true
          )}
          {renderFieldRow(
            copy.fields.loopDoc,
            loopDoc ? loopDoc.documentNumber : '—',
            true
          )}
        </dl>
      </section>

      {/* Section D: Related Document References */}
      <section className="hl-doc-section hl-doc-ds-section">
        <h4 className="hl-doc-ds-heading">{copy.secD}</h4>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>
        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--ds-docs">
            <caption className="hl-doc-sr-only">{copy.relDocsCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{copy.relDocsCols.id}</th>
                <th scope="col">{copy.relDocsCols.docNo}</th>
                <th scope="col">{copy.relDocsCols.title}</th>
              </tr>
            </thead>
            <tbody>
              {relatedDocs.map((rel) => {
                const hasPreview = PREVIEW_DOC_IDS.has(rel.id);
                return (
                  <tr key={rel.id} data-related-doc={rel.id}>
                    <td className="hl-doc-mono hl-doc-cell-tag">
                      {hasPreview ? (
                        <a
                          href={`#register-${rel.id.toLowerCase()}`}
                          className="hl-doc-inline-ref"
                        >
                          {rel.id}
                        </a>
                      ) : (
                        rel.id
                      )}
                    </td>
                    <td className="hl-doc-mono hl-doc-cell-nowrap">
                      {rel.documentNumber}
                    </td>
                    <td>{rel.title[lang]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section E: Linear Scaling Reference */}
      <section className="hl-doc-section hl-doc-ds-section">
        <h4 className="hl-doc-ds-heading">{copy.secE}</h4>
        <p className="hl-doc-section-desc">{copy.secESub}</p>
        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--scaling">
            <caption className="hl-doc-sr-only">{copy.scalingCaption}</caption>
            <thead>
              <tr>
                <th scope="col" className="hl-doc-col-num">
                  {copy.scalingCols.current}
                </th>
                <th scope="col" className="hl-doc-col-num">
                  {copy.scalingCols.percent}
                </th>
                <th scope="col" className="hl-doc-col-num">
                  {copy.scalingCols.value(unit)}
                </th>
              </tr>
            </thead>
            <tbody>
              {scalingPoints.map((pt) => {
                const isMidpoint = pt.percentSpan === 50;
                return (
                  <tr
                    key={pt.currentMa}
                    className={isMidpoint ? 'hl-doc-scaling-row--mid' : undefined}
                    data-scaling-ma={pt.currentMa}
                  >
                    <td className="hl-doc-mono hl-doc-num">
                      {pt.currentMa.toFixed(2)} mA
                    </td>
                    <td className="hl-doc-mono hl-doc-num">
                      {pt.percentSpan}%
                    </td>
                    <td className="hl-doc-mono hl-doc-num">
                      {pt.engineeringValue.toFixed(2)} {pt.unit}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="hl-doc-ds-calc-link-wrap">
          <a
            href={`/${lang}/tools/4-20ma-loop-scaling/`}
            className="hl-doc-inline-ref"
          >
            {copy.scalingLinkLabel} →
          </a>
        </p>
      </section>
    </EngineeringDocumentFrame>
  );
}
