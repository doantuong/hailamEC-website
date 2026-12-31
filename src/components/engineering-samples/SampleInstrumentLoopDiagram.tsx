import React from 'react';
import { computeLinearScalingPoints } from '../../engineering-samples';
import type {
  CableRecord,
  EquipmentRecord,
  InstrumentRecord,
  JunctionBoxRecord,
  LoopReference,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalRecord,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface SampleInstrumentLoopDiagramProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly equipment: readonly EquipmentRecord[];
  readonly instruments: readonly InstrumentRecord[];
  readonly signals: readonly SignalRecord[];
  readonly loopReferences: readonly LoopReference[];
  readonly cables: readonly CableRecord[];
  readonly junctionBoxRecords: readonly JunctionBoxRecord[];
}

const LOOP_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly diagramHeading: string;
      readonly diagramSubtitle: string;
      readonly diagramSwipeHint: string;
      readonly svgTitle: (tag: string) => string;
      readonly svgDesc: (tag: string, jb: string, sys: string, ch: string, hmi: string) => string;
      readonly zones: {
        readonly field: string;
        readonly jb: string;
        readonly control: string;
        readonly hmi: string;
      };
      readonly nodeSubs: {
        readonly field: string;
        readonly jb: string;
        readonly jbLink: string;
        readonly hmi: string;
      };
      readonly dataLinkLabel: string;
      readonly legendAnalog: string;
      readonly legendData: string;
      readonly legendStatus: string;
      readonly scalingHeading: string;
      readonly scalingSubtitle: string;
      readonly scalingCaption: string;
      readonly scalingCols: {
        readonly current: string;
        readonly percent: string;
        readonly value: (unit: string) => string;
      };
      readonly scalingLinkLabel: string;
      readonly traceHeading: string;
      readonly traceSubtitle: string;
      readonly traceCaption: string;
      readonly traceCols: {
        readonly id: string;
        readonly title: string;
        readonly reference: string;
      };
      readonly swipeHint: string;
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    diagramHeading: 'Sơ đồ vòng đo logic PT-101',
    diagramSubtitle:
      'Minh họa đường dẫn tín hiệu logic từ thiết bị hiện trường qua hộp nối JB-101 đến kênh I/O PLC-01 và hiển thị HMI-PT101.',
    diagramSwipeHint: 'Vuốt ngang để xem đầy đủ sơ đồ.',
    svgTitle: (tag) => `Sơ đồ vòng đo logic ${tag}`,
    svgDesc: (tag, jb, sys, ch, hmi) =>
      `Đường đi tín hiệu logic minh họa cho ${tag} qua ${jb} về ${sys}/${ch} và hiển thị tại ${hmi}. Không bao gồm đấu nối cầu đấu vật lý.`,
    zones: {
      field: '01 FIELD INSTRUMENT',
      jb: '02 FIELD JUNCTION BOX',
      control: '03 CONTROL SYSTEM',
      hmi: '04 OPERATOR INTERFACE',
    },
    nodeSubs: {
      field: 'Cảm biến áp suất',
      jb: 'Hộp nối tín hiệu',
      jbLink: 'Liên kết logic',
      hmi: 'Hiển thị vận hành',
    },
    dataLinkLabel: 'DỮ LIỆU LOGIC',
    legendAnalog: 'Tham chiếu tín hiệu analog 4–20 mA',
    legendData: 'Tham chiếu dữ liệu logic PLC–HMI',
    legendStatus: 'MINH HỌA · KHÔNG ĐẤU NỐI CẦU ĐẤU',
    scalingHeading: 'Bảng quy đổi tín hiệu tuyến tính 4–20 mA',
    scalingSubtitle:
      'Giá trị 5 điểm được tính trực tiếp từ LRV và URV của vòng đo PT-101 trong phiên bản hồ sơ minh họa R01.',
    scalingCaption:
      'Bảng quy đổi tuyến tính 5 điểm 4–20 mA cho vòng đo PT-101 (0–10 bar).',
    scalingCols: {
      current: 'Dòng tín hiệu (mA)',
      percent: 'Tỷ lệ khoảng đo (%)',
      value: (unit) => `Giá trị kỹ thuật (${unit})`,
    },
    scalingLinkLabel: 'Kiểm tra quy đổi tín hiệu 4–20 mA',
    traceHeading: 'Truy xuất chéo hồ sơ liên quan đến PT-101',
    traceSubtitle:
      'Tổng hợp các tham chiếu kỹ thuật đồng bộ của mã tag PT-101 xuyên suốt từ tài liệu P&ID đến bảng hộp nối minh họa.',
    traceCaption:
      'Bảng truy xuất hồ sơ kỹ thuật liên quan đến mã tag PT-101 (ES-01 đến ES-07).',
    traceCols: {
      id: 'Mã mục',
      title: 'Tên tài liệu',
      reference: 'Tham chiếu kỹ thuật',
    },
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    notes: [
      'Sơ đồ này chỉ minh họa đường dẫn tín hiệu logic và mối liên kết giữa các tài liệu kỹ thuật; không phải bản vẽ thi công đấu nối và không bao gồm số cầu đấu, số lõi dây, cực tính, nguồn cấp, cầu chì, nối shield hoặc tiếp địa.',
      'Chưa gán yêu cầu thiết bị cách ly/chống nổ (barrier, Ex), phân cấp an toàn chức năng (SIL), ngưỡng cảnh báo (alarm) hay tiêu chuẩn phân loại dòng lỗi tín hiệu.',
      'Đơn vị áp suất sử dụng là bar do chưa xác nhận cơ sở đo gauge hoặc absolute. Bảng quy đổi tuyến tính phản ánh dải đo 0–10 bar của phiên bản hồ sơ minh họa R01.',
    ],
    commercialNote:
      'Hải Lam E&C hỗ trợ xây dựng và rà soát Instrument Loop Diagram đồng bộ với P&ID, I/O List, Cable Schedule và Junction Box Schedule theo tiêu chuẩn của từng dự án.',
    ctaLabel: 'Yêu cầu lập Loop Diagram',
  },
  en: {
    diagramHeading: 'PT-101 Logical Loop Diagram',
    diagramSubtitle:
      'Illustrates the logical signal path from the field transmitter through junction box JB-101 to PLC-01/AI-01 and operator display HMI-PT101.',
    diagramSwipeHint: 'Swipe horizontally to view the full diagram.',
    svgTitle: (tag) => `${tag} Logical Instrument Loop Diagram`,
    svgDesc: (tag, jb, sys, ch, hmi) =>
      `Illustrative logical signal path for ${tag} via ${jb} to ${sys}/${ch} and ${hmi}. Excludes physical terminal wiring.`,
    zones: {
      field: '01 FIELD INSTRUMENT',
      jb: '02 FIELD JUNCTION BOX',
      control: '03 CONTROL SYSTEM',
      hmi: '04 OPERATOR INTERFACE',
    },
    nodeSubs: {
      field: 'Pressure Transmitter',
      jb: 'Junction Box',
      jbLink: 'Logical link',
      hmi: 'Operator Display',
    },
    dataLinkLabel: 'LOGICAL DATA',
    legendAnalog: 'Analog 4–20 mA signal reference',
    legendData: 'PLC-to-HMI logical data reference',
    legendStatus: 'ILLUSTRATIVE · NO TERMINAL WIRING',
    scalingHeading: '4–20 mA Linear Scaling Reference',
    scalingSubtitle:
      'Five-point scaling table calculated directly from the PT-101 LRV and URV values in sample revision R01.',
    scalingCaption:
      'Five-point 4–20 mA linear scaling reference table for loop PT-101 (0–10 bar).',
    scalingCols: {
      current: 'Signal Current (mA)',
      percent: 'Percent Span (%)',
      value: (unit) => `Engineering Value (${unit})`,
    },
    scalingLinkLabel: 'Verify 4–20 mA Scaling',
    traceHeading: 'PT-101 Cross-Document Traceability',
    traceSubtitle:
      'Consolidated references showing how tag PT-101 links consistently from the P&ID extract through the junction box schedule.',
    traceCaption:
      'Cross-document traceability table for instrument tag PT-101 (ES-01 through ES-07).',
    traceCols: {
      id: 'Document ID',
      title: 'Document Title',
      reference: 'Engineering Reference',
    },
    swipeHint: 'Swipe horizontally to view the full table.',
    notes: [
      'This diagram illustrates logical signal flow and cross-document relationships only; it is not a construction wiring drawing and excludes terminal numbers, core/wire numbers, polarity, power supply wiring, fuses, shields and earthing.',
      'Intrinsic safety barriers, hazardous-area classification (Ex), safety integrity level (SIL), alarm thresholds and signal fault-current band classifications are intentionally unassigned.',
      'The pressure unit is listed as bar pending confirmation of gauge or absolute measurement reference. Linear scaling reflects the 0–10 bar range in illustrative revision R01.',
    ],
    commercialNote:
      'Hải Lam E&C prepares and reviews Instrument Loop Diagrams aligned with P&IDs, I/O Lists, Cable Schedules and Junction Box Schedules to project documentation standards.',
    ctaLabel: 'Request a Loop Diagram Quote',
  },
};

function buildTraceReference(
  docId: string,
  doc: SampleDocument,
  loopRef: LoopReference,
  instrument: InstrumentRecord | undefined,
  jbRecord: JunctionBoxRecord | undefined
): string {
  const equipRef = instrument?.associatedEquipmentIds.join(', ') ?? '';
  switch (docId) {
    case 'ES-01':
      return equipRef ? `${loopRef.instrumentTag} → ${equipRef}` : loopRef.instrumentTag;
    case 'ES-02':
      return `${loopRef.instrumentTag} · ${loopRef.signalStandard} · ${loopRef.lrv}–${loopRef.urv} ${loopRef.unit}`;
    case 'ES-03':
      return `${loopRef.signalId} · ${loopRef.systemId} / ${loopRef.channelReference}`;
    case 'ES-04':
      return `${doc.documentNumber} · ${doc.revision}`;
    case 'ES-05':
      return `${loopRef.instrumentTag} → ${loopRef.junctionBoxId} → ${loopRef.systemId}/${loopRef.channelReference} → ${loopRef.hmiDisplayReference}`;
    case 'ES-06':
      return `${loopRef.fieldCableId} · ${loopRef.trunkCableId}`;
    case 'ES-07':
      return jbRecord
        ? `${jbRecord.junctionBoxId} · ${jbRecord.logicalConnectionReference}`
        : loopRef.junctionBoxId;
    default:
      return doc.documentNumber;
  }
}

/**
 * ES-05 detailed preview: Container-responsive dual inline SVG Loop Diagram
 * (desktop horizontal 1000x326 + mobile/tablet vertical stacked 360x720) tuned
 * for >=10.5px legend, >=12px cable/signal/description, and 16-17px main tags
 * at natural 1.0x scale with local horizontal scrolling when narrower.
 */
export function SampleInstrumentLoopDiagram({
  lang,
  document,
  project,
  allDocuments,
  equipment,
  instruments,
  signals,
  loopReferences,
  cables,
  junctionBoxRecords,
}: SampleInstrumentLoopDiagramProps): React.ReactElement {
  const copy = LOOP_COPY[lang];
  const loopRef =
    loopReferences.find((lr) => lr.documentId === document.id) ?? loopReferences[0];
  const instrument = instruments.find((inst) => inst.tag === loopRef.instrumentTag);
  const signal = signals.find((sig) => sig.signalId === loopRef.signalId);
  const jbEquip = equipment.find((eq) => eq.equipmentId === loopRef.junctionBoxId);
  const fieldCable = cables.find((c) => c.cableId === loopRef.fieldCableId);
  const trunkCable = cables.find((c) => c.cableId === loopRef.trunkCableId);
  const jbRecord = junctionBoxRecords.find((r) => r.signalId === loopRef.signalId);

  const rangeText = `${loopRef.lrv}–${loopRef.urv} ${loopRef.unit}`;
  const fieldCableLabel = fieldCable?.cableId ?? loopRef.fieldCableId;
  const trunkCableLabel = trunkCable?.cableId ?? loopRef.trunkCableId;
  const jbLogicalRef = jbRecord?.logicalConnectionReference ?? '—';
  const jbDisplayName = jbEquip?.equipmentId ?? loopRef.junctionBoxId;
  const signalIdLabel = signal?.signalId ?? loopRef.signalId;

  const scalingPoints = computeLinearScalingPoints(
    loopRef.lrv,
    loopRef.urv,
    loopRef.unit,
    [4, 8, 12, 16, 20]
  );

  const docById = new Map(allDocuments.map((d) => [d.id, d]));
  const traceDocs = (instrument?.documentReferences ?? [])
    .map((id) => docById.get(id))
    .filter((d): d is SampleDocument => d !== undefined);

  const dTitleId = `hl-loop-d-title-${lang}`;
  const dDescId = `hl-loop-d-desc-${lang}`;
  const dArrowAnalogId = `hl-loop-d-arrow-analog-${lang}`;
  const dArrowDataId = `hl-loop-d-arrow-data-${lang}`;

  const mTitleId = `hl-loop-m-title-${lang}`;
  const mDescId = `hl-loop-m-desc-${lang}`;
  const mArrowAnalogId = `hl-loop-m-arrow-analog-${lang}`;
  const mArrowDataId = `hl-loop-m-arrow-data-${lang}`;

  const svgTitle = copy.svgTitle(loopRef.instrumentTag);
  const svgDesc = copy.svgDesc(
    loopRef.instrumentTag,
    jbDisplayName,
    loopRef.systemId,
    loopRef.channelReference,
    loopRef.hmiDisplayReference
  );
  const textFallbackPath = `${loopRef.instrumentTag} → ${jbDisplayName} → ${loopRef.systemId} / ${loopRef.channelReference} → ${loopRef.hmiDisplayReference}`;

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
      {/* Inline SVG Loop Diagram (Container-responsive Desktop Horizontal + Mobile/Tablet Vertical Stacked) */}
      <div className="hl-doc-section hl-loop-diagram-box">
        <h4 className="hl-doc-section-heading">{copy.diagramHeading}</h4>
        <p className="hl-doc-section-desc">{copy.diagramSubtitle}</p>
        <p className="hl-doc-sr-only" data-loop-text-fallback="true">
          {textFallbackPath}
        </p>
        <p className="hl-loop-swipe-hint">{copy.diagramSwipeHint}</p>

        <div className="hl-loop-svg-wrap">
          {/* Desktop Horizontal SVG (natural readable width: 1000px) */}
          <svg
            className="hl-loop-svg hl-loop-svg--desktop"
            viewBox="0 0 1000 326"
            role="img"
            aria-labelledby={`${dTitleId} ${dDescId}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id={dTitleId}>{svgTitle}</title>
            <desc id={dDescId}>{svgDesc}</desc>
            <defs>
              <marker
                id={dArrowAnalogId}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2F7D62" />
              </marker>
              <marker
                id={dArrowDataId}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F2420" />
              </marker>
            </defs>

            <rect x="0" y="0" width="1000" height="326" fill="#FAFCFB" rx="6" />

            {/* Zone 01: Field Instrument */}
            <g data-loop-zone="field">
              <rect
                x="10"
                y="16"
                width="162"
                height="236"
                rx="6"
                fill="#FFFFFF"
                stroke="#C3D3CD"
                strokeWidth="1"
              />
              <text
                x="91"
                y="40"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.04em"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {copy.zones.field}
              </text>
              <line x1="20" y1="52" x2="162" y2="52" stroke="#DCE6E2" strokeWidth="1" />
              <rect
                x="18"
                y="68"
                width="146"
                height="144"
                rx="5"
                fill="#F1F6F4"
                stroke="#0F2420"
                strokeWidth="1.5"
              />
              <text
                x="91"
                y="99"
                textAnchor="middle"
                fill="#0F2420"
                fontSize="17"
                fontWeight="800"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.instrumentTag}
              </text>
              <text
                x="91"
                y="120"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="12"
                fontFamily="Inter, Segoe UI, sans-serif"
              >
                {copy.nodeSubs.field}
              </text>
              <line x1="30" y1="134" x2="152" y2="134" stroke="#C3D3CD" strokeWidth="1" />
              <text
                x="91"
                y="156"
                textAnchor="middle"
                fill="#124E40"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {signalIdLabel}
              </text>
              <text
                x="91"
                y="176"
                textAnchor="middle"
                fill="#202B29"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.signalStandard}
              </text>
              <text
                x="91"
                y="196"
                textAnchor="middle"
                fill="#202B29"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {rangeText}
              </text>
            </g>

            {/* Zone 02: Field Junction Box */}
            <g data-loop-zone="jb">
              <rect
                x="282"
                y="16"
                width="162"
                height="236"
                rx="6"
                fill="#FFFFFF"
                stroke="#C3D3CD"
                strokeWidth="1"
              />
              <text
                x="363"
                y="40"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.04em"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {copy.zones.jb}
              </text>
              <line x1="292" y1="52" x2="434" y2="52" stroke="#DCE6E2" strokeWidth="1" />
              <rect
                x="290"
                y="68"
                width="146"
                height="144"
                rx="5"
                fill="#F1F6F4"
                stroke="#0F2420"
                strokeWidth="1.5"
              />
              <text
                x="363"
                y="99"
                textAnchor="middle"
                fill="#0F2420"
                fontSize="17"
                fontWeight="800"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {jbDisplayName}
              </text>
              <text
                x="363"
                y="120"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="12"
                fontFamily="Inter, Segoe UI, sans-serif"
              >
                {copy.nodeSubs.jb}
              </text>
              <line x1="302" y1="134" x2="424" y2="134" stroke="#C3D3CD" strokeWidth="1" />
              <text
                x="363"
                y="160"
                textAnchor="middle"
                fill="#124E40"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {jbLogicalRef}
              </text>
              <text
                x="363"
                y="182"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="12"
                fontFamily="Inter, Segoe UI, sans-serif"
              >
                {copy.nodeSubs.jbLink}
              </text>
            </g>

            {/* Zone 03: Control System */}
            <g data-loop-zone="control">
              <rect
                x="554"
                y="16"
                width="162"
                height="236"
                rx="6"
                fill="#FFFFFF"
                stroke="#C3D3CD"
                strokeWidth="1"
              />
              <text
                x="635"
                y="40"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.04em"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {copy.zones.control}
              </text>
              <line x1="564" y1="52" x2="706" y2="52" stroke="#DCE6E2" strokeWidth="1" />
              <rect
                x="562"
                y="68"
                width="146"
                height="144"
                rx="5"
                fill="#F1F6F4"
                stroke="#0F2420"
                strokeWidth="1.5"
              />
              <text
                x="635"
                y="99"
                textAnchor="middle"
                fill="#0F2420"
                fontSize="17"
                fontWeight="800"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.systemId}
              </text>
              <text
                x="635"
                y="121"
                textAnchor="middle"
                fill="#2F7D62"
                fontSize="13"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.channelReference}
              </text>
              <line x1="574" y1="134" x2="696" y2="134" stroke="#C3D3CD" strokeWidth="1" />
              <text
                x="635"
                y="156"
                textAnchor="middle"
                fill="#124E40"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {signalIdLabel}
              </text>
              <text
                x="635"
                y="176"
                textAnchor="middle"
                fill="#202B29"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.signalStandard}
              </text>
              <text
                x="635"
                y="196"
                textAnchor="middle"
                fill="#202B29"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {`→ ${rangeText}`}
              </text>
            </g>

            {/* Zone 04: Operator Interface */}
            <g data-loop-zone="hmi">
              <rect
                x="828"
                y="16"
                width="162"
                height="236"
                rx="6"
                fill="#FFFFFF"
                stroke="#C3D3CD"
                strokeWidth="1"
              />
              <text
                x="909"
                y="40"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.04em"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {copy.zones.hmi}
              </text>
              <line x1="838" y1="52" x2="980" y2="52" stroke="#DCE6E2" strokeWidth="1" />
              <rect
                x="836"
                y="68"
                width="146"
                height="144"
                rx="5"
                fill="#0F2420"
                stroke="#0F2420"
                strokeWidth="1.5"
              />
              <text
                x="909"
                y="99"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="16"
                fontWeight="800"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.hmiDisplayReference}
              </text>
              <text
                x="909"
                y="121"
                textAnchor="middle"
                fill="#55E6C1"
                fontSize="13"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {rangeText}
              </text>
              <line x1="848" y1="134" x2="970" y2="134" stroke="#2A4D45" strokeWidth="1" />
              <text
                x="909"
                y="160"
                textAnchor="middle"
                fill="#DCE6E2"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {signalIdLabel}
              </text>
              <text
                x="909"
                y="182"
                textAnchor="middle"
                fill="#A8D4C7"
                fontSize="12"
                fontFamily="Inter, Segoe UI, sans-serif"
              >
                {copy.nodeSubs.hmi}
              </text>
            </g>

            {/* Connector 1: Field -> JB (Solid 4-20 mA) */}
            <g data-loop-connector="field-to-jb">
              <text
                x="227"
                y="123"
                textAnchor="middle"
                fill="#124E40"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {fieldCableLabel}
              </text>
              <line
                x1="164"
                y1="140"
                x2="288"
                y2="140"
                stroke="#2F7D62"
                strokeWidth="2.2"
                markerEnd={`url(#${dArrowAnalogId})`}
              />
              <text
                x="227"
                y="162"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.signalStandard}
              </text>
            </g>

            {/* Connector 2: JB -> PLC (Solid 4-20 mA) */}
            <g data-loop-connector="jb-to-plc">
              <text
                x="499"
                y="123"
                textAnchor="middle"
                fill="#124E40"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {trunkCableLabel}
              </text>
              <line
                x1="436"
                y1="140"
                x2="560"
                y2="140"
                stroke="#2F7D62"
                strokeWidth="2.2"
                markerEnd={`url(#${dArrowAnalogId})`}
              />
              <text
                x="499"
                y="162"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {loopRef.signalStandard}
              </text>
            </g>

            {/* Connector 3: PLC -> HMI (Dashed Logical Data) */}
            <g data-loop-connector="plc-to-hmi">
              <text
                x="772"
                y="123"
                textAnchor="middle"
                fill="#0F2420"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {copy.dataLinkLabel}
              </text>
              <line
                x1="708"
                y1="140"
                x2="834"
                y2="140"
                stroke="#0F2420"
                strokeWidth="2"
                strokeDasharray="6 4"
                markerEnd={`url(#${dArrowDataId})`}
              />
              <text
                x="772"
                y="162"
                textAnchor="middle"
                fill="#4A5A57"
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {signalIdLabel}
              </text>
            </g>

            {/* Legend Strip */}
            <g data-loop-legend="desktop">
              <rect
                x="10"
                y="268"
                width="980"
                height="46"
                rx="5"
                fill="#F1F6F4"
                stroke="#DCE6E2"
                strokeWidth="1"
              />
              <line x1="26" y1="291" x2="62" y2="291" stroke="#2F7D62" strokeWidth="2.2" />
              <text
                x="70"
                y="295"
                fill="#202B29"
                fontSize="12"
                fontWeight="600"
                fontFamily="Inter, Segoe UI, sans-serif"
              >
                {copy.legendAnalog}
              </text>

              <line
                x1="340"
                y1="291"
                x2="376"
                y2="291"
                stroke="#0F2420"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text
                x="384"
                y="295"
                fill="#202B29"
                fontSize="12"
                fontWeight="600"
                fontFamily="Inter, Segoe UI, sans-serif"
              >
                {copy.legendData}
              </text>

              <text
                x="974"
                y="295"
                textAnchor="end"
                fill="#4A5A57"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.03em"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {copy.legendStatus}
              </text>
            </g>
          </svg>

          {/* Mobile & Narrow-Tablet Vertical Stacked SVG (natural readable width: 360px) */}
          <svg
            className="hl-loop-svg hl-loop-svg--mobile"
            viewBox="0 0 360 720"
            role="img"
            aria-labelledby={`${mTitleId} ${mDescId}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id={mTitleId}>{svgTitle}</title>
            <desc id={mDescId}>{svgDesc}</desc>
            <defs>
              <marker
                id={mArrowAnalogId}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2F7D62" />
              </marker>
              <marker
                id={mArrowDataId}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F2420" />
              </marker>
            </defs>

            <rect x="0" y="0" width="360" height="720" fill="#FAFCFB" rx="6" />

            {/* Zone 01 */}
            <g data-loop-zone="field-mobile">
              <rect x="10" y="10" width="340" height="100" rx="6" fill="#FFFFFF" stroke="#C3D3CD" strokeWidth="1" />
              <text x="22" y="29" fill="#4A5A57" fontSize="10.5" fontWeight="700" letterSpacing="0.04em" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {copy.zones.field}
              </text>
              <rect x="18" y="38" width="324" height="62" rx="4" fill="#F1F6F4" stroke="#0F2420" strokeWidth="1.4" />
              <text x="30" y="64" fill="#0F2420" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {loopRef.instrumentTag}
              </text>
              <text x="30" y="86" fill="#4A5A57" fontSize="12" fontFamily="Inter, Segoe UI, sans-serif">
                {copy.nodeSubs.field}
              </text>
              <text x="330" y="63" textAnchor="end" fill="#124E40" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {signalIdLabel}
              </text>
              <text x="330" y="86" textAnchor="end" fill="#202B29" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {`${loopRef.signalStandard} · ${rangeText}`}
              </text>
            </g>

            {/* Connector 1 */}
            <line x1="120" y1="110" x2="120" y2="168" stroke="#2F7D62" strokeWidth="2.2" markerEnd={`url(#${mArrowAnalogId})`} />
            <text x="136" y="135" fill="#124E40" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
              {fieldCableLabel}
            </text>
            <text x="136" y="155" fill="#4A5A57" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, ui-monospace, monospace">
              {loopRef.signalStandard}
            </text>

            {/* Zone 02 */}
            <g data-loop-zone="jb-mobile">
              <rect x="10" y="170" width="340" height="100" rx="6" fill="#FFFFFF" stroke="#C3D3CD" strokeWidth="1" />
              <text x="22" y="189" fill="#4A5A57" fontSize="10.5" fontWeight="700" letterSpacing="0.04em" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {copy.zones.jb}
              </text>
              <rect x="18" y="198" width="324" height="62" rx="4" fill="#F1F6F4" stroke="#0F2420" strokeWidth="1.4" />
              <text x="30" y="224" fill="#0F2420" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {jbDisplayName}
              </text>
              <text x="30" y="246" fill="#4A5A57" fontSize="12" fontFamily="Inter, Segoe UI, sans-serif">
                {copy.nodeSubs.jb}
              </text>
              <text x="330" y="223" textAnchor="end" fill="#124E40" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {jbLogicalRef}
              </text>
              <text x="330" y="246" textAnchor="end" fill="#4A5A57" fontSize="12" fontFamily="Inter, Segoe UI, sans-serif">
                {copy.nodeSubs.jbLink}
              </text>
            </g>

            {/* Connector 2 */}
            <line x1="120" y1="270" x2="120" y2="328" stroke="#2F7D62" strokeWidth="2.2" markerEnd={`url(#${mArrowAnalogId})`} />
            <text x="136" y="295" fill="#124E40" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
              {trunkCableLabel}
            </text>
            <text x="136" y="315" fill="#4A5A57" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, ui-monospace, monospace">
              {loopRef.signalStandard}
            </text>

            {/* Zone 03 */}
            <g data-loop-zone="control-mobile">
              <rect x="10" y="330" width="340" height="100" rx="6" fill="#FFFFFF" stroke="#C3D3CD" strokeWidth="1" />
              <text x="22" y="349" fill="#4A5A57" fontSize="10.5" fontWeight="700" letterSpacing="0.04em" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {copy.zones.control}
              </text>
              <rect x="18" y="358" width="324" height="62" rx="4" fill="#F1F6F4" stroke="#0F2420" strokeWidth="1.4" />
              <text x="30" y="384" fill="#0F2420" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {loopRef.systemId}
              </text>
              <text x="30" y="406" fill="#2F7D62" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {loopRef.channelReference}
              </text>
              <text x="330" y="383" textAnchor="end" fill="#124E40" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {signalIdLabel}
              </text>
              <text x="330" y="406" textAnchor="end" fill="#202B29" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {`${loopRef.signalStandard} → ${rangeText}`}
              </text>
            </g>

            {/* Connector 3 */}
            <line x1="120" y1="430" x2="120" y2="488" stroke="#0F2420" strokeWidth="2" strokeDasharray="6 4" markerEnd={`url(#${mArrowDataId})`} />
            <text x="136" y="455" fill="#0F2420" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
              {copy.dataLinkLabel}
            </text>
            <text x="136" y="475" fill="#4A5A57" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
              {signalIdLabel}
            </text>

            {/* Zone 04 */}
            <g data-loop-zone="hmi-mobile">
              <rect x="10" y="490" width="340" height="100" rx="6" fill="#FFFFFF" stroke="#C3D3CD" strokeWidth="1" />
              <text x="22" y="509" fill="#4A5A57" fontSize="10.5" fontWeight="700" letterSpacing="0.04em" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {copy.zones.hmi}
              </text>
              <rect x="18" y="518" width="324" height="62" rx="4" fill="#0F2420" stroke="#0F2420" strokeWidth="1.4" />
              <text x="30" y="544" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {loopRef.hmiDisplayReference}
              </text>
              <text x="30" y="566" fill="#A8D4C7" fontSize="12" fontFamily="Inter, Segoe UI, sans-serif">
                {copy.nodeSubs.hmi}
              </text>
              <text x="330" y="543" textAnchor="end" fill="#55E6C1" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {rangeText}
              </text>
              <text x="330" y="566" textAnchor="end" fill="#DCE6E2" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {signalIdLabel}
              </text>
            </g>

            {/* Mobile Legend */}
            <g data-loop-legend="mobile">
              <rect x="10" y="610" width="340" height="96" rx="5" fill="#F1F6F4" stroke="#DCE6E2" strokeWidth="1" />
              <line x1="24" y1="636" x2="58" y2="636" stroke="#2F7D62" strokeWidth="2.2" />
              <text x="66" y="640" fill="#202B29" fontSize="11.5" fontWeight="600" fontFamily="Inter, Segoe UI, sans-serif">
                {copy.legendAnalog}
              </text>
              <line x1="24" y1="664" x2="58" y2="664" stroke="#0F2420" strokeWidth="2" strokeDasharray="6 4" />
              <text x="66" y="668" fill="#202B29" fontSize="11.5" fontWeight="600" fontFamily="Inter, Segoe UI, sans-serif">
                {copy.legendData}
              </text>
              <text x="180" y="693" textAnchor="middle" fill="#4A5A57" fontSize="10.5" fontWeight="700" letterSpacing="0.03em" fontFamily="JetBrains Mono, ui-monospace, monospace">
                {copy.legendStatus}
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Signal Scaling Reference (5 points) */}
      <section className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.scalingHeading}</h4>
        <p className="hl-doc-section-desc">{copy.scalingSubtitle}</p>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>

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
                  {copy.scalingCols.value(loopRef.unit)}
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
                    <td className="hl-doc-mono hl-doc-num">{pt.percentSpan}%</td>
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

      {/* PT-101 Document Traceability Table */}
      <section className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.traceHeading}</h4>
        <p className="hl-doc-section-desc">{copy.traceSubtitle}</p>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>

        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--trace">
            <caption className="hl-doc-sr-only">{copy.traceCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{copy.traceCols.id}</th>
                <th scope="col">{copy.traceCols.title}</th>
                <th scope="col">{copy.traceCols.reference}</th>
              </tr>
            </thead>
            <tbody>
              {traceDocs.map((doc) => (
                <tr key={doc.id} data-trace-doc={doc.id}>
                  <td className="hl-doc-mono hl-doc-cell-tag">{doc.id}</td>
                  <td>{doc.title[lang]}</td>
                  <td className="hl-doc-mono hl-doc-cell-trace-ref">
                    {buildTraceReference(doc.id, doc, loopRef, instrument, jbRecord)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </EngineeringDocumentFrame>
  );
}
