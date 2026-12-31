import React from 'react';
import type {
  EquipmentRecord,
  InstrumentRecord,
  SampleDocument,
  SampleLanguage,
  SampleProject,
  SignalRecord,
} from '../../engineering-samples/types';
import { EngineeringDocumentFrame } from './EngineeringDocumentFrame';

export interface SamplePidExtractProps {
  readonly lang: SampleLanguage;
  readonly document: SampleDocument;
  readonly project: SampleProject;
  readonly allDocuments: readonly SampleDocument[];
  readonly equipment: readonly EquipmentRecord[];
  readonly instruments: readonly InstrumentRecord[];
  readonly signals: readonly SignalRecord[];
}

const PID_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly diagramHeading: string;
      readonly diagramSubtitle: string;
      readonly svgTitle: string;
      readonly svgDesc: (tagsText: string, equipText: string) => string;
      readonly equipBandLabel: string;
      readonly tagBandLabel: string;
      readonly legendTitle: string;
      readonly legendInstrument: string;
      readonly legendEquipment: string;
      readonly legendAssociation: string;
      readonly signalSingular: string;
      readonly signalPlural: string;
      readonly noSignal: string;
      readonly swipeHint: string;
      readonly tableHeading: string;
      readonly tableCaption: string;
      readonly cols: {
        readonly tag: string;
        readonly type: string;
        readonly service: string;
        readonly equipment: string;
        readonly relatedDoc: string;
      };
      readonly notes: readonly string[];
      readonly commercialNote: string;
      readonly ctaLabel: string;
    }
  >
> = {
  vi: {
    diagramHeading: 'Minh họa trích xuất tag từ P&ID',
    diagramSubtitle:
      'Sơ đồ tham chiếu logic thể hiện các tag thiết bị đo và thiết bị công nghệ được liên kết trong bộ dữ liệu mẫu. Không mô tả tuyến ống, hướng dòng chảy hoặc logic liên động.',
    svgTitle: 'Minh họa trích xuất tag thiết bị đo từ P&ID HL-DEMO-WTP-001-PID-001',
    svgDesc: (tagsText, equipText) =>
      `Sơ đồ vector minh họa các ký hiệu tham chiếu tag ${tagsText} liên kết logic với thiết bị công nghệ ${equipText} theo bộ dữ liệu mẫu. Không biểu diễn tuyến đường ống hay hướng dòng chảy.`,
    equipBandLabel: 'THIẾT BỊ CÔNG NGHỆ THAM CHIẾU (TỪ DỮ LIỆU MẪU)',
    tagBandLabel: 'TAG THIẾT BỊ ĐO & ĐIỀU KHIỂN ĐÃ TRÍCH XUẤT',
    legendTitle: 'CHÚ GIẢI',
    legendInstrument: 'Ký hiệu tag tham chiếu (không tuyên bố tuân thủ đầy đủ ISA-5.1)',
    legendEquipment: 'Thiết bị công nghệ trong dữ liệu nguồn',
    legendAssociation: 'Liên kết dữ liệu đã xác minh (không phải tuyến ống)',
    signalSingular: 'tín hiệu',
    signalPlural: 'tín hiệu',
    noSignal: '0 tín hiệu',
    swipeHint: 'Vuốt ngang để xem đầy đủ bảng dữ liệu.',
    tableHeading: 'Bảng trích xuất thiết bị từ P&ID',
    tableCaption:
      'Danh mục tag thiết bị đo và điều khiển được trích xuất từ tài liệu ES-01 (HL-DEMO-WTP-001-PID-001).',
    cols: {
      tag: 'Mã tag',
      type: 'Loại thiết bị',
      service: 'Mô tả chức năng',
      equipment: 'Thiết bị liên quan',
      relatedDoc: 'Tài liệu liên quan',
    },
    notes: [
      'Không tự tạo tuyến ống, kích thước ống, số hiệu tuyến (line number), hướng dòng chảy, vị trí fail của van hoặc logic liên động an toàn.',
      'Thông tin áp suất vận hành, nhiệt độ vận hành và công suất thiết bị không được khai báo trong bản trích xuất này.',
      'Các ký hiệu vòng tròn dùng để minh họa tổ chức mã tag, không tuyên bố tuân thủ đầy đủ tiêu chuẩn ISA-5.1.',
    ],
    commercialNote:
      'Hải Lam E&C hỗ trợ trích xuất và đối chiếu danh mục thiết bị từ P&ID theo phạm vi, quy tắc đặt tag và biểu mẫu của từng dự án. Các thông tin chưa rõ được tổng hợp để khách hàng xem xét và xác nhận.',
    ctaLabel: 'Yêu cầu rà soát P&ID',
  },
  en: {
    diagramHeading: 'Illustrative P&ID Tag Extraction',
    diagramSubtitle:
      'Logical reference diagram illustrating instrument tags and associated process equipment verified in the sample dataset. Excludes pipeline routing, flow direction and interlock logic.',
    svgTitle: 'Illustrative P&ID tag extraction diagram for HL-DEMO-WTP-001-PID-001',
    svgDesc: (tagsText, equipText) =>
      `Vector reference diagram showing extracted instrument tags ${tagsText} mapped logically to process equipment ${equipText} in the sample dataset. Does not depict piping routes or flow direction.`,
    equipBandLabel: 'REFERENCED PROCESS EQUIPMENT (FROM DATASET)',
    tagBandLabel: 'EXTRACTED INSTRUMENT & CONTROL TAGS',
    legendTitle: 'LEGEND',
    legendInstrument: 'Reference tag bubble (no full ISA-5.1 compliance claim)',
    legendEquipment: 'Process equipment record in dataset',
    legendAssociation: 'Verified dataset link (not pipeline routing)',
    signalSingular: 'signal',
    signalPlural: 'signals',
    noSignal: '0 signals',
    swipeHint: 'Swipe horizontally to view the full table.',
    tableHeading: 'P&ID Instrument Tag Extraction',
    tableCaption:
      'Instrument and control tags extracted from sample document ES-01 (HL-DEMO-WTP-001-PID-001).',
    cols: {
      tag: 'Tag Number',
      type: 'Instrument Type',
      service: 'Service Description',
      equipment: 'Related Equipment',
      relatedDoc: 'Related Document',
    },
    notes: [
      'Pipeline routing, line sizes, line numbers, process flow directions, valve fail positions and safety interlock logic are intentionally omitted.',
      'Operating pressure, operating temperature and equipment capacity are not assigned in this extract.',
      'Circular tag markers illustrate logical tag extraction only and do not claim full ISA-5.1 compliance.',
    ],
    commercialNote:
      'Hải Lam E&C supports instrument tag extraction and reconciliation from P&IDs in accordance with project scope, tagging conventions and document templates. Missing or ambiguous information is recorded for clarification.',
    ctaLabel: 'Request a P&ID Review',
  },
};

function splitTag(tag: string): { prefix: string; num: string } {
  const idx = tag.indexOf('-');
  if (idx === -1) return { prefix: tag, num: '' };
  return {
    prefix: tag.slice(0, idx),
    num: tag.slice(idx + 1),
  };
}

const PROCESS_EQUIP_CATEGORIES: ReadonlySet<EquipmentRecord['category']> = new Set([
  'tank',
  'pump',
]);

/**
 * ES-01 detailed preview: Illustrative P&ID Tag Extraction SVG + structured extraction table.
 * Draws only verified dataset relationships — zero invented piping topology or flow arrows.
 */
export function SamplePidExtract({
  lang,
  document,
  project,
  allDocuments,
  equipment,
  instruments,
  signals,
}: SamplePidExtractProps): React.ReactElement {
  const copy = PID_COPY[lang];
  const docId = document.id;
  const extractedInstruments = instruments.filter((inst) =>
    inst.documentReferences.includes(docId)
  );
  const processEquipment = equipment.filter(
    (eq) =>
      PROCESS_EQUIP_CATEGORIES.has(eq.category) &&
      eq.documentReferences.includes(docId)
  );

  const signalCountByTag = new Map<string, number>();
  for (const sig of signals) {
    signalCountByTag.set(sig.parentTag, (signalCountByTag.get(sig.parentTag) ?? 0) + 1);
  }

  const svgWidth = 840;
  const svgHeight = 342;
  const svgTitleId = `hl-pid-svg-title-${docId.toLowerCase()}-${lang}`;
  const svgDescId = `hl-pid-svg-desc-${docId.toLowerCase()}-${lang}`;
  const gridPatternId = `hl-pid-grid-${docId.toLowerCase()}-${lang}`;

  // Layout coordinates for equipment reference boxes (top row)
  const equipBoxWidth = 240;
  const equipBoxHeight = 50;
  const equipY = 30;
  const equipGap = 140;
  const equipTotalW =
    processEquipment.length * equipBoxWidth +
    Math.max(0, processEquipment.length - 1) * equipGap;
  const equipStartX = (svgWidth - equipTotalW) / 2;
  const equipBoundsById = new Map<
    string,
    { x: number; w: number; centerX: number; bottomY: number }
  >();
  const equipNodes = processEquipment.map((eq, index) => {
    const x = equipStartX + index * (equipBoxWidth + equipGap);
    equipBoundsById.set(eq.equipmentId, {
      x,
      w: equipBoxWidth,
      centerX: x + equipBoxWidth / 2,
      bottomY: equipY + equipBoxHeight,
    });
    return { eq, x, y: equipY, w: equipBoxWidth, h: equipBoxHeight };
  });

  // Sort instruments dynamically by mean X of their associated equipment (dataset order tie-breaker)
  // so tags stay positioned directly beneath their linked equipment without crossing trunks.
  const orderedInstruments = extractedInstruments
    .map((inst, originalIndex) => {
      const matchedCenters = inst.associatedEquipmentIds
        .map((id) => equipBoundsById.get(id)?.centerX)
        .filter((val): val is number => val !== undefined);
      const avgX =
        matchedCenters.length > 0
          ? matchedCenters.reduce((sum, val) => sum + val, 0) / matchedCenters.length
          : svgWidth / 2;
      return { inst, avgX, originalIndex };
    })
    .sort((a, b) => a.avgX - b.avgX || a.originalIndex - b.originalIndex)
    .map((entry) => entry.inst);

  // Layout coordinates for extracted instrument bubbles (bottom row)
  const instCount = orderedInstruments.length;
  const bubbleRadius = 30;
  const bubbleCy = 184;
  const marginX = 120;
  const usableW = svgWidth - marginX * 2;
  const instNodes = orderedInstruments.map((inst, index) => {
    const cx =
      instCount <= 1
        ? svgWidth / 2
        : marginX + (usableW * index) / (instCount - 1);
    return { inst, cx, cy: bubbleCy };
  });

  // Build verified association links with distinct source ports, distinct equipment anchor ports,
  // and distinct horizontal routing lanes (zero shared bus segments, zero crossings with text).
  interface PidLink {
    key: string;
    from: string;
    to: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    laneY: number;
  }

  const draftLinks: Array<Omit<PidLink, 'x2' | 'laneY'>> = [];
  for (const node of instNodes) {
    const eqIds = node.inst.associatedEquipmentIds.filter((id) =>
      equipBoundsById.has(id)
    );
    eqIds.forEach((eqId, linkIdx) => {
      const target = equipBoundsById.get(eqId);
      if (!target) return;
      const sourceOffsetX =
        eqIds.length > 1 ? (linkIdx - (eqIds.length - 1) / 2) * 14 : 0;
      draftLinks.push({
        key: `${node.inst.tag}-${eqId}`,
        from: node.inst.tag,
        to: eqId,
        x1: Math.round(node.cx + sourceOffsetX),
        y1: node.cy - bubbleRadius,
        y2: target.bottomY,
      });
    });
  }

  // Spread target anchor ports left-to-right across each equipment box's bottom edge
  const anchorXByKey = new Map<string, number>();
  for (const [eqId, bounds] of equipBoundsById.entries()) {
    const incoming = draftLinks
      .filter((l) => l.to === eqId)
      .sort((a, b) => a.x1 - b.x1 || a.key.localeCompare(b.key));
    const portPad = 48;
    const portSpan = Math.max(0, bounds.w - portPad * 2);
    incoming.forEach((link, idx) => {
      const attachX =
        incoming.length <= 1
          ? bounds.centerX
          : bounds.x + portPad + (portSpan * idx) / (incoming.length - 1);
      anchorXByKey.set(link.key, Math.round(attachX));
    });
  }

  // Assign a unique horizontal laneY to every link ordered left-to-right (sourceX, then targetX)
  const laneTop = equipY + equipBoxHeight + 14; // 94
  const laneBottom = bubbleCy - bubbleRadius - 16; // 138
  const sortedForLanes = [...draftLinks].sort(
    (a, b) =>
      a.x1 - b.x1 ||
      (anchorXByKey.get(a.key) ?? 0) - (anchorXByKey.get(b.key) ?? 0) ||
      a.key.localeCompare(b.key)
  );
  const links: PidLink[] = sortedForLanes.map((link, idx) => {
    const laneY =
      sortedForLanes.length <= 1
        ? Math.round((laneTop + laneBottom) / 2)
        : Number(
            (
              laneTop +
              ((laneBottom - laneTop) * idx) / (sortedForLanes.length - 1)
            ).toFixed(1)
          );
    return {
      ...link,
      x2: anchorXByKey.get(link.key) ?? 0,
      laneY,
    };
  });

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
        <h4 className="hl-doc-section-heading">{copy.diagramHeading}</h4>
        <p className="hl-doc-section-desc">{copy.diagramSubtitle}</p>

        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>
        <div className="hl-doc-svg-wrap">
          <svg
            className="hl-pid-svg"
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            role="img"
            aria-labelledby={`${svgTitleId} ${svgDescId}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id={svgTitleId}>{copy.svgTitle}</title>
            <desc id={svgDescId}>
              {copy.svgDesc(
                extractedInstruments.map((i) => i.tag).join(', '),
                processEquipment.map((e) => e.equipmentId).join(', ')
              )}
            </desc>

            <defs>
              <pattern
                id={gridPatternId}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#E5EEEC"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>

            {/* Drawing sheet background */}
            <rect
              x="0"
              y="0"
              width={svgWidth}
              height={svgHeight}
              fill="#FAFCFB"
            />
            <rect
              x="0"
              y="0"
              width={svgWidth}
              height={svgHeight}
              fill={`url(#${gridPatternId})`}
            />
            <rect
              x="1"
              y="1"
              width={svgWidth - 2}
              height={svgHeight - 2}
              fill="none"
              stroke="#BFCFC9"
              strokeWidth="1"
            />

            {/* Top band label (completely above equipment boxes and connectors) */}
            <text
              data-band-label="equipment"
              x={svgWidth / 2}
              y="19"
              textAnchor="middle"
              fill="#4A5A57"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
            >
              {copy.equipBandLabel}
            </text>

            {/* Dashed dataset association lines with distinct lanes & anchors (behind nodes) */}
            {links.map((link) => (
              <path
                key={link.key}
                data-link-from={link.from}
                data-link-to={link.to}
                data-lane-y={link.laneY}
                data-attach-x={link.x2}
                d={`M ${link.x1} ${link.y1} L ${link.x1} ${link.laneY} L ${link.x2} ${link.laneY} L ${link.x2} ${link.y2}`}
                fill="none"
                stroke="#2F7D62"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
            ))}

            {/* Process equipment reference nodes */}
            {equipNodes.map(({ eq, x, y, w, h }) => (
              <g key={eq.equipmentId}>
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#0F2420"
                  strokeWidth="1.5"
                />
                <text
                  x={x + w / 2}
                  y={y + 20}
                  textAnchor="middle"
                  fill="#0F2420"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontSize="13"
                  fontWeight="700"
                >
                  {eq.equipmentId}
                </text>
                <text
                  x={x + w / 2}
                  y={y + 37}
                  textAnchor="middle"
                  fill="#202B29"
                  fontFamily="Inter, Segoe UI, sans-serif"
                  fontSize="10.5"
                  fontWeight="500"
                >
                  {eq.name[lang]}
                </text>
              </g>
            ))}

            {/* Instrument reference bubbles */}
            {instNodes.map(({ inst, cx, cy }) => {
              const { prefix, num } = splitTag(inst.tag);
              const sigCount = signalCountByTag.get(inst.tag) ?? 0;
              const sigText =
                sigCount === 0
                  ? copy.noSignal
                  : `${sigCount} ${sigCount === 1 ? copy.signalSingular : copy.signalPlural}`;
              return (
                <g key={inst.tag}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={bubbleRadius}
                    fill="#FFFFFF"
                    stroke="#2F7D62"
                    strokeWidth="2"
                  />
                  <line
                    x1={cx - bubbleRadius + 3}
                    y1={cy}
                    x2={cx + bubbleRadius - 3}
                    y2={cy}
                    stroke="#2F7D62"
                    strokeWidth="1.25"
                  />
                  <text
                    x={cx}
                    y={cy - 7}
                    textAnchor="middle"
                    fill="#0F2420"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="13"
                    fontWeight="700"
                  >
                    {prefix}
                  </text>
                  <text
                    x={cx}
                    y={cy + 15}
                    textAnchor="middle"
                    fill="#0F2420"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {num}
                  </text>
                  <text
                    x={cx}
                    y={cy + bubbleRadius + 16}
                    textAnchor="middle"
                    fill="#202B29"
                    fontFamily="JetBrains Mono, ui-monospace, monospace"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {inst.tag}
                  </text>
                  <text
                    x={cx}
                    y={cy + bubbleRadius + 30}
                    textAnchor="middle"
                    fill="#4A5A57"
                    fontFamily="Inter, Segoe UI, sans-serif"
                    fontSize="10"
                  >
                    {inst.associatedEquipmentIds.join(', ')} · {sigText}
                  </text>
                </g>
              );
            })}

            {/* Tag band label (cleanly below bubbles & sublabels, zero connector collision) */}
            <text
              data-band-label="tags"
              x={svgWidth / 2}
              y="264"
              textAnchor="middle"
              fill="#4A5A57"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.8"
            >
              {copy.tagBandLabel}
            </text>

            {/* Two-row legend bar (zero text overlap in VI/EN) */}
            <rect
              x="16"
              y="278"
              width={svgWidth - 32}
              height="50"
              rx="4"
              fill="#F1F6F4"
              stroke="#DCE6E2"
              strokeWidth="1"
            />
            <text
              x="30"
              y="297"
              fill="#0F2420"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="9.5"
              fontWeight="700"
            >
              {copy.legendTitle}
            </text>

            {/* Legend row 1: Instrument bubble */}
            <circle cx="106" cy="293" r="7" fill="#FFFFFF" stroke="#2F7D62" strokeWidth="1.5" />
            <line x1="100" y1="293" x2="112" y2="293" stroke="#2F7D62" strokeWidth="1" />
            <text
              x="120"
              y="297"
              fill="#202B29"
              fontFamily="Inter, Segoe UI, sans-serif"
              fontSize="10"
            >
              {copy.legendInstrument}
            </text>

            {/* Legend row 2 left: Equipment box */}
            <rect
              x="98"
              y="308"
              width="16"
              height="13"
              rx="2"
              fill="#FFFFFF"
              stroke="#0F2420"
              strokeWidth="1.3"
            />
            <text
              x="120"
              y="318"
              fill="#202B29"
              fontFamily="Inter, Segoe UI, sans-serif"
              fontSize="10"
            >
              {copy.legendEquipment}
            </text>

            {/* Legend row 2 right: Dashed dataset link */}
            <line
              x1="440"
              y1="314.5"
              x2="466"
              y2="314.5"
              stroke="#2F7D62"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x="474"
              y="318"
              fill="#202B29"
              fontFamily="Inter, Segoe UI, sans-serif"
              fontSize="10"
            >
              {copy.legendAssociation}
            </text>
          </svg>
        </div>
      </div>

      <div className="hl-doc-section">
        <h4 className="hl-doc-section-heading">{copy.tableHeading}</h4>
        <p className="hl-doc-swipe-hint">{copy.swipeHint}</p>

        <div className="hl-doc-table-wrap">
          <table className="hl-doc-table hl-doc-table--pid">
            <caption className="hl-doc-sr-only">{copy.tableCaption}</caption>
            <thead>
              <tr>
                <th scope="col">{copy.cols.tag}</th>
                <th scope="col">{copy.cols.type}</th>
                <th scope="col">{copy.cols.service}</th>
                <th scope="col">{copy.cols.equipment}</th>
                <th scope="col">{copy.cols.relatedDoc}</th>
              </tr>
            </thead>
            <tbody>
              {extractedInstruments.map((inst) => (
                <tr key={inst.tag}>
                  <td className="hl-doc-mono hl-doc-cell-tag">{inst.tag}</td>
                  <td>{inst.instrumentType[lang]}</td>
                  <td>{inst.service[lang]}</td>
                  <td className="hl-doc-mono">
                    {inst.associatedEquipmentIds.length > 0
                      ? inst.associatedEquipmentIds.join(', ')
                      : '—'}
                  </td>
                  <td className="hl-doc-mono">{document.documentNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </EngineeringDocumentFrame>
  );
}
