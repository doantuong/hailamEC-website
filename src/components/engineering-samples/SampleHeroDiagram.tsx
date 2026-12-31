import React from 'react';
import { computeLinearScalingPoints } from '../../engineering-samples/sample-connections';
import type {
  EquipmentRecord,
  InstrumentRecord,
  LoopReference,
  SampleDocument,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';

export interface SampleHeroDiagramProps {
  readonly lang: SampleLanguage;
  readonly project: SampleProject;
  readonly loopRef: LoopReference;
  readonly loopDocument: SampleDocument;
  readonly instrument: InstrumentRecord;
  readonly junctionBox: EquipmentRecord;
  readonly controller: EquipmentRecord;
}

const DIAGRAM_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly svgTitle: string;
      readonly svgDesc: string;
      readonly fieldGroup: string;
      readonly jbGroup: string;
      readonly plcGroup: string;
      readonly hmiGroup: string;
      readonly rangeLabel: string;
      readonly outputLabel: string;
      readonly channelLabel: string;
      readonly signalIdLabel: string;
      readonly displayLabel: string;
      readonly analogLegend: string;
      readonly dataLegend: string;
      readonly scalingInput: string;
      readonly scalingSpan: string;
      readonly scalingPv: string;
      readonly projectLabel: string;
      readonly docNoLabel: string;
      readonly revLabel: string;
      readonly statusLabel: string;
      readonly caption: string;
      readonly logicalFlowLabel: string;
    }
  >
> = {
  vi: {
    svgTitle: 'Sơ đồ vòng đo áp suất PT-101 — Biểu diễn tín hiệu logic',
    svgDesc:
      'Sơ đồ logic minh họa đường truyền tín hiệu analog 4–20 mA từ cảm biến áp suất PT-101 qua hộp nối hiện trường JB-101 đến kênh AI-01 của bộ điều khiển PLC-01 (PT101_PV), và quan hệ dữ liệu logic từ PLC-01 tới giao diện hiển thị HMI-PT101 với giá trị quy đổi 5.00 bar ở mức 12.00 mA (50% dải đo).',
    fieldGroup: '01 FIELD INSTRUMENT',
    jbGroup: '02 FIELD JUNCTION BOX',
    plcGroup: '03 CONTROL SYSTEM',
    hmiGroup: '04 OPERATOR INTERFACE',
    rangeLabel: 'Range',
    outputLabel: 'Output',
    channelLabel: 'Channel',
    signalIdLabel: 'Signal ID',
    displayLabel: 'Display value',
    analogLegend: 'Analog signal path (4–20 mA)',
    dataLegend: 'PLC → HMI logical data',
    scalingInput: 'INPUT SIGNAL',
    scalingSpan: 'SPAN',
    scalingPv: 'PROCESS VALUE',
    projectLabel: 'PROJECT',
    docNoLabel: 'DOCUMENT No.',
    revLabel: 'REV.',
    statusLabel: 'STATUS',
    caption:
      'Biểu diễn logic vòng đo PT-101 phục vụ minh họa cấu trúc hồ sơ I&C (không phải bản vẽ đấu nối thi công).',
    logicalFlowLabel: 'Quan hệ tín hiệu logic PT-101',
  },
  en: {
    svgTitle: 'PT-101 Pressure Measurement Loop — Logical Signal Representation',
    svgDesc:
      'Illustrative logical diagram showing the 4–20 mA analog signal path from pressure transmitter PT-101 through field junction box JB-101 to PLC-01 channel AI-01 (PT101_PV), and the logical data relationship from PLC-01 to operator display HMI-PT101 showing 5.00 bar at 12.00 mA (50% span).',
    fieldGroup: '01 FIELD INSTRUMENT',
    jbGroup: '02 FIELD JUNCTION BOX',
    plcGroup: '03 CONTROL SYSTEM',
    hmiGroup: '04 OPERATOR INTERFACE',
    rangeLabel: 'Range',
    outputLabel: 'Output',
    channelLabel: 'Channel',
    signalIdLabel: 'Signal ID',
    displayLabel: 'Display value',
    analogLegend: 'Analog signal path (4–20 mA)',
    dataLegend: 'PLC → HMI logical data',
    scalingInput: 'INPUT SIGNAL',
    scalingSpan: 'SPAN',
    scalingPv: 'PROCESS VALUE',
    projectLabel: 'PROJECT',
    docNoLabel: 'DOCUMENT No.',
    revLabel: 'REV.',
    statusLabel: 'STATUS',
    caption:
      'Logical signal representation for loop PT-101 illustrating I&C documentation structure (not a construction wiring drawing).',
    logicalFlowLabel: 'PT-101 logical signal relationships',
  },
};

export function SampleHeroDiagram({
  lang,
  project,
  loopRef,
  loopDocument,
  instrument,
  junctionBox,
  controller,
}: SampleHeroDiagramProps): React.ReactElement {
  const copy = DIAGRAM_COPY[lang];

  // Derive midpoint linear scaling strictly from Phase 12L.1 loop range & pure helper
  const midpoint =
    loopRef.scalingPoints.find((pt) => pt.currentMa === 12) ??
    computeLinearScalingPoints(loopRef.lrv, loopRef.urv, loopRef.unit, [12])[0];

  const currentMaText = `${midpoint.currentMa.toFixed(2)} mA`;
  const spanText = `${midpoint.percentSpan}%`;
  const pvText = `${midpoint.engineeringValue.toFixed(2)} ${midpoint.unit}`;
  const rangeText = `${loopRef.lrv}–${loopRef.urv} ${loopRef.unit}`;

  const [tagLetters, tagDigits] = loopRef.instrumentTag.split('-');
  const titleId = `hl-pt101-svg-title-${lang}`;
  const descId = `hl-pt101-svg-desc-${lang}`;
  const analogMarkerId = `hl-pt101-arrow-analog-${lang}`;
  const dataMarkerId = `hl-pt101-arrow-data-${lang}`;

  return (
    <figure className="hl-samples-drawing-wrap">
      <div className="hl-samples-drawing">
        <div className="hl-samples-drawing-inner">
          {/* Document Header */}
          <div className="hl-samples-drawing-head">
            <div className="hl-samples-drawing-brand">
              <img
                src="/hailam-ec-logo.png"
                alt={project.brandName}
                width={924}
                height={596}
                className="hl-samples-drawing-logo"
              />
              <span className="hl-samples-drawing-brand-text">
                <strong>HẢI LAM E&amp;C</strong>
                <span>INSTRUMENTATION &amp; CONTROL</span>
              </span>
            </div>
            <div className="hl-samples-drawing-subject">
              <span className="hl-samples-drawing-tag">{loopRef.instrumentTag}</span>
              <span className="hl-samples-drawing-loop-name">PRESSURE MEASUREMENT LOOP</span>
            </div>
          </div>

          {/* Desktop / Tablet crisp horizontal SVG logical loop diagram */}
          <div className="hl-samples-diagram-desktop">
            <svg
              className="hl-samples-svg"
              viewBox="0 0 640 206"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-labelledby={`${titleId} ${descId}`}
            >
              <title id={titleId}>{copy.svgTitle}</title>
              <desc id={descId}>{copy.svgDesc}</desc>
              <defs>
                <marker
                  id={analogMarkerId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#087F65" />
                </marker>
                <marker
                  id={dataMarkerId}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#3D5A54" />
                </marker>
              </defs>

              {/* Subtle drafting grid lines */}
              <g stroke="#0F2420" strokeOpacity="0.035" strokeWidth="1" aria-hidden="true">
                <line x1="0" y1="40" x2="640" y2="40" />
                <line x1="0" y1="80" x2="640" y2="80" />
                <line x1="0" y1="120" x2="640" y2="120" />
                <line x1="0" y1="160" x2="640" y2="160" />
                <line x1="80" y1="0" x2="80" y2="176" />
                <line x1="160" y1="0" x2="160" y2="176" />
                <line x1="240" y1="0" x2="240" y2="176" />
                <line x1="320" y1="0" x2="320" y2="176" />
                <line x1="400" y1="0" x2="400" y2="176" />
                <line x1="480" y1="0" x2="480" y2="176" />
                <line x1="560" y1="0" x2="560" y2="176" />
              </g>

              {/* Section group headers */}
              <g
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
                fontSize="8.2"
                fontWeight="700"
                fill="#4A5A57"
                letterSpacing="0.04em"
                textAnchor="middle"
              >
                <text x="68" y="20">01 FIELD INSTRUMENT</text>
                <text x="234" y="20">02 FIELD JUNCTION BOX</text>
                <text x="404" y="20">03 CONTROL SYSTEM</text>
                <text x="568" y="20">04 OPERATOR INTERFACE</text>
              </g>

              {/* 01 Field Instrument — ISA-style instrument bubble */}
              <g>
                <rect
                  x="8"
                  y="32"
                  width="120"
                  height="128"
                  rx="4"
                  fill="#FAFCFB"
                  stroke="#DCE6E2"
                  strokeWidth="1"
                />
                <circle cx="68" cy="72" r="26" fill="#FFFFFF" stroke="#0F2420" strokeWidth="1.75" />
                <line x1="42" y1="72" x2="94" y2="72" stroke="#0F2420" strokeWidth="1.1" />
                <text
                  x="68"
                  y="67"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#0F2420"
                >
                  {tagLetters}
                </text>
                <text
                  x="68"
                  y="85"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="11"
                  fontWeight="600"
                  fill="#124E40"
                >
                  {tagDigits}
                </text>
                <text
                  x="68"
                  y="116"
                  textAnchor="middle"
                  fontFamily="'Inter', sans-serif"
                  fontSize="9.2"
                  fontWeight="600"
                  fill="#202B29"
                >
                  {instrument.instrumentType.en}
                </text>
                <text
                  x="68"
                  y="132"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="9"
                  fill="#4A5A57"
                >
                  {rangeText}
                </text>
                <text
                  x="68"
                  y="147"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="9"
                  fontWeight="700"
                  fill="#087F65"
                >
                  {loopRef.signalStandard}
                </text>
              </g>

              {/* Analog path 1: PT-101 -> JB-101 */}
              <g>
                <line
                  x1="128"
                  y1="72"
                  x2="174"
                  y2="72"
                  stroke="#087F65"
                  strokeWidth="1.8"
                  markerEnd={`url(#${analogMarkerId})`}
                />
                <text
                  x="151"
                  y="62"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="7.4"
                  fontWeight="700"
                  fill="#087F65"
                >
                  4–20 mA
                </text>
                <text
                  x="151"
                  y="85"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="6.7"
                  fill="#4A5A57"
                >
                  {loopRef.fieldCableId}
                </text>
              </g>

              {/* 02 Field Junction Box — functional block */}
              <g>
                <rect
                  x="176"
                  y="32"
                  width="116"
                  height="128"
                  rx="4"
                  fill="#F6F9F8"
                  stroke="#124E40"
                  strokeWidth="1.5"
                />
                <rect x="192" y="48" width="84" height="48" rx="3" fill="#FFFFFF" stroke="#89A49B" strokeWidth="1.1" />
                <line x1="204" y1="62" x2="264" y2="62" stroke="#DCE6E2" strokeWidth="1" />
                <line x1="204" y1="72" x2="264" y2="72" stroke="#DCE6E2" strokeWidth="1" />
                <line x1="204" y1="82" x2="264" y2="82" stroke="#DCE6E2" strokeWidth="1" />
                <circle cx="204" cy="72" r="2.4" fill="#087F65" />
                <circle cx="264" cy="72" r="2.4" fill="#087F65" />
                <text
                  x="234"
                  y="116"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="12"
                  fontWeight="700"
                  fill="#0F2420"
                >
                  {loopRef.junctionBoxId}
                </text>
                <text
                  x="234"
                  y="133"
                  textAnchor="middle"
                  fontFamily="'Inter', sans-serif"
                  fontSize="9.2"
                  fontWeight="500"
                  fill="#202B29"
                >
                  {junctionBox.name.en}
                </text>
                <text
                  x="234"
                  y="147"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="8.2"
                  fill="#4A5A57"
                >
                  Logical Link
                </text>
              </g>

              {/* Analog path 2: JB-101 -> PLC-01 */}
              <g>
                <line
                  x1="292"
                  y1="72"
                  x2="340"
                  y2="72"
                  stroke="#087F65"
                  strokeWidth="1.8"
                  markerEnd={`url(#${analogMarkerId})`}
                />
                <text
                  x="316"
                  y="62"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="7.4"
                  fontWeight="700"
                  fill="#087F65"
                >
                  4–20 mA
                </text>
                <text
                  x="316"
                  y="85"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="6.7"
                  fill="#4A5A57"
                >
                  {loopRef.trunkCableId}
                </text>
              </g>

              {/* 03 Control System — PLC-01 / AI-01 / PT101_PV */}
              <g>
                <rect
                  x="342"
                  y="32"
                  width="124"
                  height="128"
                  rx="4"
                  fill="#F1F6F4"
                  stroke="#0F2420"
                  strokeWidth="1.6"
                />
                <rect x="356" y="46" width="96" height="24" rx="2" fill="#0F2420" />
                <text
                  x="404"
                  y="62"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {controller.equipmentId}
                </text>
                <text
                  x="404"
                  y="88"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="8.3"
                  fill="#4A5A57"
                >
                  {copy.channelLabel}
                </text>
                <text
                  x="404"
                  y="102"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="11"
                  fontWeight="700"
                  fill="#124E40"
                >
                  {loopRef.channelReference}
                </text>
                <line x1="362" y1="114" x2="446" y2="114" stroke="#DCE6E2" strokeWidth="1" />
                <text
                  x="404"
                  y="129"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="8.3"
                  fill="#4A5A57"
                >
                  {copy.signalIdLabel}
                </text>
                <text
                  x="404"
                  y="144"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="10.2"
                  fontWeight="700"
                  fill="#0F2420"
                >
                  {loopRef.signalId}
                </text>
              </g>

              {/* Logical Data relationship: PLC-01 -> HMI-PT101 (NOT 4-20 mA!) */}
              <g>
                <line
                  x1="466"
                  y1="72"
                  x2="508"
                  y2="72"
                  stroke="#3D5A54"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                  markerEnd={`url(#${dataMarkerId})`}
                />
                <text
                  x="487"
                  y="62"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="7.2"
                  fontWeight="700"
                  fill="#3D5A54"
                >
                  DATA
                </text>
                <text
                  x="487"
                  y="85"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="6.7"
                  fill="#4A5A57"
                >
                  Scaling
                </text>
              </g>

              {/* 04 Operator Interface — HMI-PT101 digital indication */}
              <g>
                <rect
                  x="510"
                  y="32"
                  width="120"
                  height="128"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#124E40"
                  strokeWidth="1.5"
                />
                <rect x="522" y="46" width="96" height="58" rx="4" fill="#0F2420" />
                <rect x="528" y="52" width="84" height="46" rx="2" fill="#17332D" />
                <text
                  x="570"
                  y="70"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="7.8"
                  fill="#A8D4C7"
                >
                  PV
                </text>
                <text
                  x="570"
                  y="88"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="14"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {pvText}
                </text>
                <text
                  x="570"
                  y="122"
                  textAnchor="middle"
                  fontFamily="'JetBrains Mono', ui-monospace, monospace"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#0F2420"
                >
                  {loopRef.hmiDisplayReference}
                </text>
                <text
                  x="570"
                  y="138"
                  textAnchor="middle"
                  fontFamily="'Inter', sans-serif"
                  fontSize="8.8"
                  fill="#4A5A57"
                >
                  {copy.displayLabel}
                </text>
              </g>

              {/* Line style legend */}
              <g transform="translate(12, 180)">
                <line x1="0" y1="6" x2="26" y2="6" stroke="#087F65" strokeWidth="2" />
                <polygon points="24,2.8 31,6 24,9.2" fill="#087F65" />
                <text
                  x="38"
                  y="9.5"
                  fontFamily="'Inter', sans-serif"
                  fontSize="9.2"
                  fill="#202B29"
                >
                  {copy.analogLegend}
                </text>

                <line
                  x1="230"
                  y1="6"
                  x2="256"
                  y2="6"
                  stroke="#3D5A54"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <polygon points="254,2.8 261,6 254,9.2" fill="#3D5A54" />
                <text
                  x="268"
                  y="9.5"
                  fontFamily="'Inter', sans-serif"
                  fontSize="9.2"
                  fill="#202B29"
                >
                  {copy.dataLegend}
                </text>
              </g>
            </svg>
          </div>

          {/* Mobile 2×2 / stacked legible logical flow (< 520px) */}
          <div className="hl-samples-diagram-mobile" role="list" aria-label={copy.logicalFlowLabel}>
            <div className="hl-samples-mnode" role="listitem">
              <span className="hl-samples-mnode-kicker">{copy.fieldGroup}</span>
              <strong className="hl-samples-mnode-code">{loopRef.instrumentTag}</strong>
              <span className="hl-samples-mnode-sub">{instrument.instrumentType.en}</span>
              <span className="hl-samples-mnode-meta">
                {rangeText} · {loopRef.signalStandard}
              </span>
            </div>

            <div className="hl-samples-mflow hl-samples-mflow--analog" aria-hidden="true">
              <span>{loopRef.fieldCableId} · 4–20 mA ↓</span>
            </div>

            <div className="hl-samples-mnode" role="listitem">
              <span className="hl-samples-mnode-kicker">{copy.jbGroup}</span>
              <strong className="hl-samples-mnode-code">{loopRef.junctionBoxId}</strong>
              <span className="hl-samples-mnode-sub">{junctionBox.name.en}</span>
              <span className="hl-samples-mnode-meta">Logical Link</span>
            </div>

            <div className="hl-samples-mflow hl-samples-mflow--analog" aria-hidden="true">
              <span>{loopRef.trunkCableId} · 4–20 mA ↓</span>
            </div>

            <div className="hl-samples-mnode" role="listitem">
              <span className="hl-samples-mnode-kicker">{copy.plcGroup}</span>
              <strong className="hl-samples-mnode-code">
                {controller.equipmentId} / {loopRef.channelReference}
              </strong>
              <span className="hl-samples-mnode-sub">
                {copy.signalIdLabel}: {loopRef.signalId}
              </span>
            </div>

            <div className="hl-samples-mflow hl-samples-mflow--data" aria-hidden="true">
              <span>PLC → HMI Logical Data ↓</span>
            </div>

            <div className="hl-samples-mnode hl-samples-mnode--hmi" role="listitem">
              <span className="hl-samples-mnode-kicker">{copy.hmiGroup}</span>
              <strong className="hl-samples-mnode-code">{loopRef.hmiDisplayReference}</strong>
              <span className="hl-samples-mnode-value">{pvText}</span>
              <span className="hl-samples-mnode-sub">{copy.displayLabel}</span>
            </div>
          </div>

          {/* Scaling Summary Strip */}
          <div className="hl-samples-scaling">
            <div className="hl-samples-scaling-cell">
              <span className="hl-samples-scaling-val">{currentMaText}</span>
              <span className="hl-samples-scaling-label">{copy.scalingInput}</span>
            </div>
            <span className="hl-samples-scaling-arrow" aria-hidden="true">
              →
            </span>
            <div className="hl-samples-scaling-cell">
              <span className="hl-samples-scaling-val">{spanText}</span>
              <span className="hl-samples-scaling-label">{copy.scalingSpan}</span>
            </div>
            <span className="hl-samples-scaling-arrow" aria-hidden="true">
              →
            </span>
            <div className="hl-samples-scaling-cell">
              <span className="hl-samples-scaling-val">{pvText}</span>
              <span className="hl-samples-scaling-label">{copy.scalingPv}</span>
            </div>
          </div>

          {/* Document Title Block */}
          <div className="hl-samples-titleblock">
            <div className="hl-samples-tb-cell">
              <span className="hl-samples-tb-label">{copy.projectLabel}</span>
              <span className="hl-samples-tb-value">{project.projectCode}</span>
            </div>
            <div className="hl-samples-tb-cell hl-samples-tb-cell--doc">
              <span className="hl-samples-tb-label">{copy.docNoLabel}</span>
              <span className="hl-samples-tb-value">{loopDocument.documentNumber}</span>
            </div>
            <div className="hl-samples-tb-cell hl-samples-tb-cell--rev">
              <span className="hl-samples-tb-label">{copy.revLabel}</span>
              <span className="hl-samples-tb-value">{loopDocument.revision}</span>
            </div>
            <div className="hl-samples-tb-cell hl-samples-tb-cell--status">
              <span className="hl-samples-tb-label">{copy.statusLabel}</span>
              <span className="hl-samples-tb-value">{loopDocument.status}</span>
              <span className="hl-samples-tb-nfc">{loopDocument.drawingStatus}</span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="hl-samples-drawing-caption">{copy.caption}</figcaption>
    </figure>
  );
}
