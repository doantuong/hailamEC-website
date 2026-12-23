import React from 'react';
import {
  DIAGRAM_PALETTE as P,
  ConnectionLine,
  ConnectionNode,
  DiagramSvgShell,
  DocumentTable,
  EngineeringLabel,
  EquipmentFrame,
  TechnicalGrid,
  type DiagramComponentProps,
} from './DiagramPrimitives';

export type { DiagramComponentProps };

const FULL_COLUMNS = [
  { label: 'TAG NO.', width: 72, mono: true },
  { label: 'TYPE', width: 84, mono: true },
  { label: 'SERVICE', width: 74, mono: true },
  { label: 'SIGNAL', width: 78, mono: true },
] as const;

const FULL_ROWS = [
  ['PT-101', 'PRESSURE', 'AIR', '4–20 mA'],
  ['FT-102', 'FLOW', 'WATER', '4–20 mA'],
  ['LT-103', 'LEVEL', 'TANK', '4–20 mA'],
  ['TT-104', 'TEMP.', 'LINE', '4–20 mA'],
] as const;

const COMPACT_ROWS = [
  { tag: 'PT-101', type: 'PRESS.', signal: '4–20 mA', highlight: true },
  { tag: 'FT-102', type: 'FLOW', signal: '4–20 mA', highlight: false },
  { tag: 'LT-103', type: 'LEVEL', signal: '4–20 mA', highlight: false },
] as const;

export function InstrumentIndexDiagram({
  lang,
  className,
  decorative,
  detail = 'full',
}: DiagramComponentProps) {
  const title =
    lang === 'vi'
      ? 'Bản vẽ minh họa danh mục thiết bị đo (Instrument Index)'
      : 'Illustrative Instrument Index engineering register';
  const description =
    lang === 'vi'
      ? 'Bảng dữ liệu thiết bị đo mẫu gồm các tag PT-101, FT-102, LT-103 với tín hiệu 4–20 mA và minh họa hồ sơ Datasheet.'
      : 'Sample instrument register table listing PT-101, FT-102, and LT-103 with 4–20 mA signals and illustrative datasheet styling.';

  return (
    <DiagramSvgShell
      title={title}
      description={description}
      background={P.techBg}
      frameStroke={P.borderLight}
      headerLeft="DOC · REGISTER"
      headerRight="ILLUSTRATIVE SAMPLE"
      headerColor={P.engineeringGreen}
      headerMutedColor={P.textMutedLight}
      hideHeader={detail === 'compact'}
      className={className}
      decorative={decorative}
    >
      <TechnicalGrid stroke={P.gridLight} opacity={0.65} step={20} />

      {detail === 'compact' ? (
        <EquipmentFrame
          x={28}
          y={32}
          width={424}
          height={236}
          fill={P.white}
          stroke={P.borderLight}
          strokeWidth={1.6}
          rx={2}
        >
          {/* Prominent compact document header */}
          <rect x="29" y="33" width="422" height="52" fill={P.white} />
          <rect x="29" y="33" width="5" height="52" fill={P.engineeringGreen} />
          <EngineeringLabel
            x={46}
            y={66}
            fill={P.deepForest}
            fontSize={18}
            weight={700}
            letterSpacing="0.03em"
          >
            INSTRUMENT INDEX
          </EngineeringLabel>
          <EngineeringLabel
            x={438}
            y={65}
            anchor="end"
            fill={P.engineeringGreen}
            fontSize={15}
            weight={700}
          >
            SAMPLE
          </EngineeringLabel>
          <line x1="28" y1="85" x2="452" y2="85" stroke={P.borderLight} strokeWidth="1.2" />

          {/* Column header bar */}
          <rect x="29" y="86" width="422" height="34" fill={P.deepForest} />
          <EngineeringLabel x={46} y={109} fill={P.lightMint} fontSize={15} weight={700}>
            TAG
          </EngineeringLabel>
          <EngineeringLabel x={170} y={109} fill={P.lightMint} fontSize={15} weight={700}>
            TYPE
          </EngineeringLabel>
          <EngineeringLabel x={306} y={109} fill={P.lightMint} fontSize={15} weight={700}>
            SIGNAL
          </EngineeringLabel>

          {/* Three high-readability representative rows */}
          {COMPACT_ROWS.map((row, idx) => {
            const ry = 120 + idx * 48;
            return (
              <g key={row.tag}>
                {row.highlight && (
                  <>
                    <rect x="29" y={ry} width="422" height="48" fill={P.lightMint} />
                    <rect x="29" y={ry} width="5" height="48" fill={P.engineeringGreen} />
                  </>
                )}
                {idx > 0 && (
                  <line x1="28" y1={ry} x2="452" y2={ry} stroke={P.borderLight} strokeWidth="1" />
                )}
                <EngineeringLabel x={46} y={ry + 30} fill={P.deepForest} fontSize={16.5} weight={700}>
                  {row.tag}
                </EngineeringLabel>
                <EngineeringLabel x={170} y={ry + 30} fill={P.textDark} fontSize={15.5} weight={600}>
                  {row.type}
                </EngineeringLabel>
                <EngineeringLabel x={306} y={ry + 30} fill={P.textDark} fontSize={15.5} weight={600}>
                  {row.signal}
                </EngineeringLabel>
              </g>
            );
          })}

          {/* Vertical column rules */}
          <line x1="154" y1="86" x2="154" y2="267" stroke={P.borderLight} strokeOpacity="0.55" strokeWidth="0.9" />
          <line x1="290" y1="86" x2="290" y2="267" stroke={P.borderLight} strokeOpacity="0.55" strokeWidth="0.9" />
        </EquipmentFrame>
      ) : (
        <>
          {/* Main engineering document sheet */}
          <EquipmentFrame
            x={28}
            y={42}
            width={334}
            height={224}
            fill={P.white}
            stroke={P.borderLight}
            strokeWidth={1.5}
            rx={2}
          >
            {/* Document header band */}
            <rect x="29" y="43" width="332" height="36" fill={P.white} />
            <rect x="29" y="43" width="4" height="36" fill={P.engineeringGreen} />
            <EngineeringLabel
              x={42}
              y={60}
              fill={P.deepForest}
              fontSize={12.5}
              weight={700}
              letterSpacing="0.04em"
            >
              INSTRUMENT INDEX
            </EngineeringLabel>
            <EngineeringLabel
              x={42}
              y={72}
              fill={P.textMutedLight}
              fontSize={7.2}
              weight={600}
              letterSpacing="0.06em"
            >
              ILLUSTRATIVE SAMPLE
            </EngineeringLabel>
            <EngineeringLabel
              x={350}
              y={62}
              anchor="end"
              fill={P.engineeringGreen}
              fontSize={7.5}
              weight={700}
            >
              I&amp;C REGISTER
            </EngineeringLabel>
            <line x1="28" y1="79" x2="362" y2="79" stroke={P.borderLight} strokeWidth="1" />

            {/* Compact document metadata bar */}
            <rect x="29" y="80" width="332" height="20" fill={P.techBg} />
            <EngineeringLabel x={42} y={93} fill={P.textMutedLight} fontSize={7} weight={600}>
              DISCIPLINE: I&amp;C
            </EngineeringLabel>
            <line x1="138" y1="80" x2="138" y2="100" stroke={P.borderLight} strokeWidth="0.7" />
            <EngineeringLabel x={148} y={93} fill={P.textMutedLight} fontSize={7} weight={600}>
              DATA: TAG · SPEC · SIGNAL
            </EngineeringLabel>
            <line x1="292" y1="80" x2="292" y2="100" stroke={P.borderLight} strokeWidth="0.7" />
            <EngineeringLabel x={302} y={93} fill={P.engineeringGreen} fontSize={7} weight={700}>
              REV: —
            </EngineeringLabel>
            <line x1="28" y1="100" x2="362" y2="100" stroke={P.borderLight} strokeWidth="1" />

            {/* Structured instrument register table */}
            <DocumentTable
              x={41}
              y={112}
              columns={FULL_COLUMNS}
              rows={FULL_ROWS}
              headerHeight={24}
              rowHeight={27}
              highlightedRowIndex={0}
              headerFill={P.deepForest}
              headerTextColor={P.lightMint}
              borderColor={P.borderLight}
              textColor={P.textDark}
              highlightFill={P.lightMint}
              highlightAccent={P.engineeringGreen}
            />

            {/* Sheet footer reference line */}
            <line x1="41" y1="250" x2="349" y2="250" stroke={P.borderLight} strokeWidth="0.7" />
            <EngineeringLabel x={41} y={260} fill={P.textMutedLight} fontSize={6.8} weight={500}>
              RELATED: DATASHEET · SPECIFICATION · I/O LIST · LOOP REF.
            </EngineeringLabel>
          </EquipmentFrame>

          {/* Callout link from highlighted PT-101 row to Datasheet card */}
          <ConnectionLine d="M349 150 H378" stroke={P.engineeringGreen} strokeWidth={1.4} dashed="3 2" />
          <ConnectionNode cx={349} cy={150} r={2.6} fill={P.engineeringGreen} />
          <ConnectionNode cx={378} cy={150} r={2.6} fill={P.white} stroke={P.engineeringGreen} strokeWidth={1.4} />

          {/* Back offset paper sheet for miniature datasheet */}
          <rect x="384" y="68" width="68" height="172" rx="2" fill="#DCE8E3" stroke={P.borderLight} strokeWidth="0.9" />

          {/* Miniature Datasheet Card */}
          <EquipmentFrame
            x={378}
            y={62}
            width={68}
            height={172}
            fill={P.white}
            stroke={P.engineeringGreen}
            strokeWidth={1.4}
            rx={2}
            headerHeight={22}
            headerFill={P.deepForest}
          >
            <EngineeringLabel x={412} y={76} anchor="middle" fill={P.mint} fontSize={7.2} weight={700} letterSpacing="0.06em">
              DATASHEET
            </EngineeringLabel>

            <rect x="386" y="92" width="52" height="18" fill={P.lightMint} stroke={P.engineeringGreen} strokeWidth="0.9" />
            <EngineeringLabel x={412} y={104} anchor="middle" fill={P.deepForest} fontSize={8.5} weight={700}>
              PT-101
            </EngineeringLabel>

            <circle cx="412" cy="130" r="11" fill={P.techBg} stroke={P.deepForest} strokeWidth="1.3" />
            <line x1="401" y1="130" x2="423" y2="130" stroke={P.engineeringGreen} strokeWidth="0.9" />
            <EngineeringLabel x={412} y={127} fill={P.deepForest} fontSize={6.8} weight={700} anchor="middle">
              PT
            </EngineeringLabel>

            <EngineeringLabel x={386} y={156} fill={P.textMutedLight} fontSize={6.2} weight={700}>
              SERVICE
            </EngineeringLabel>
            <line x1="386" y1="162" x2="436" y2="162" stroke={P.borderLight} strokeWidth="1.6" />

            <EngineeringLabel x={386} y={177} fill={P.textMutedLight} fontSize={6.2} weight={700}>
              SIGNAL
            </EngineeringLabel>
            <line x1="386" y1="183" x2="428" y2="183" stroke={P.engineeringGreen} strokeWidth="1.6" />

            <EngineeringLabel x={386} y={198} fill={P.textMutedLight} fontSize={6.2} weight={700}>
              RANGE / CONN.
            </EngineeringLabel>
            <line x1="386" y1="204" x2="434" y2="204" stroke={P.borderLight} strokeWidth="1.6" />

            <rect x="386" y="216" width="52" height="10" fill={P.techBg} stroke={P.borderLight} strokeWidth="0.7" />
            <rect x="386" y="216" width="3" height="10" fill={P.signatureRed} />
            <EngineeringLabel x={393} y={223.5} fill={P.textMutedLight} fontSize={6} weight={600}>
              SPEC TEMPLATE
            </EngineeringLabel>
          </EquipmentFrame>
        </>
      )}
    </DiagramSvgShell>
  );
}
