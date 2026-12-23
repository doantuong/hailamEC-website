import React from 'react';
import {
  DIAGRAM_PALETTE as P,
  ConnectionLine,
  ConnectionNode,
  DiagramSvgShell,
  DirectionArrow,
  EngineeringLabel,
  EquipmentFrame,
  TechnicalGrid,
  type DiagramComponentProps,
} from './DiagramPrimitives';

export function InstrumentLoopDiagram({
  lang,
  className,
  decorative,
  detail = 'full',
}: DiagramComponentProps) {
  const title =
    lang === 'vi'
      ? 'Sơ đồ vòng đo áp suất PT-101 minh họa'
      : 'Illustrative PT-101 instrumentation signal loop diagram';
  const description =
    lang === 'vi'
      ? 'Đường tín hiệu khái niệm 4–20 mA liên tục theo trục ngang từ thiết bị đo áp suất hiện trường PT-101 qua hộp nối JB-01, tủ Marshalling đến mô-đun PLC AI.'
      : 'Continuous conceptual horizontal 4–20 mA signal path from field pressure transmitter PT-101 through junction box JB-01 and marshalling terminal nodes to a PLC AI module.';

  const isCompact = detail === 'compact';

  return (
    <DiagramSvgShell
      title={title}
      description={description}
      background={P.deepForest}
      frameStroke={P.borderDark}
      headerLeft="LOOP DIAGRAM · PT-101"
      headerRight="CONCEPTUAL LOOP — NOT FOR WIRING"
      headerColor={P.mint}
      headerMutedColor={P.textMutedDark}
      hideHeader={isCompact}
      className={className}
      decorative={decorative}
    >
      <TechnicalGrid stroke={P.gridDark} opacity={0.08} step={20} />

      {isCompact ? (
        <>
          {/* Large continuous horizontal 4–20 mA signal line straight through terminals */}
          <EngineeringLabel x={240} y={62} anchor="middle" fill={P.mint} fontSize={16} weight={700} letterSpacing="0.04em">
            4–20 mA
          </EngineeringLabel>
          <ConnectionLine d="M98 128 H388" stroke={P.mint} strokeWidth={2.6} />
          <DirectionArrow x={128} y={128} direction="right" fill={P.mint} size={7} />
          <DirectionArrow x={224} y={128} direction="right" fill={P.mint} size={7} />
          <DirectionArrow x={378} y={128} direction="right" fill={P.mint} size={7} />

          {/* Process pipe & vertical sensing tap (visually distinct from signal line) */}
          <rect x="26" y="218" width="84" height="24" fill={P.deepForestSurface} stroke="#9EBAB1" strokeWidth="1.8" />
          <line x1="26" y1="230" x2="110" y2="230" stroke={P.lightMint} strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="6 4" />
          <line x1="66" y1="218" x2="66" y2="162" stroke={P.lightMint} strokeWidth="2.2" />
          <polygon points="58,196 74,196 66,188" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.4" />
          <polygon points="58,180 74,180 66,188" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.4" />
          <circle cx="66" cy="218" r="3.4" fill={P.signatureRed} />

          {/* Field Transmitter Bubble PT-101 */}
          <circle cx="66" cy="128" r="32" fill={P.deepForestSurface} stroke={P.mint} strokeWidth="2.2" />
          <line x1="34" y1="128" x2="98" y2="128" stroke={P.mint} strokeWidth="1.2" />
          <EngineeringLabel x={66} y={122} anchor="middle" fill={P.white} fontSize={15} weight={700}>
            PT
          </EngineeringLabel>
          <EngineeringLabel x={66} y={146} anchor="middle" fill={P.mint} fontSize={15} weight={700}>
            101
          </EngineeringLabel>
          <EngineeringLabel x={66} y={84} anchor="middle" fill={P.lightMint} fontSize={15} weight={700}>
            PT-101
          </EngineeringLabel>

          {/* Junction Box JB-01 (continuous horizontal path through terminal dots) */}
          <EquipmentFrame
            x={136}
            y={94}
            width={78}
            height={68}
            fill={P.deepForestSurface}
            stroke={P.lightMint}
            strokeWidth={1.8}
            rx={2}
          >
            <line x1="136" y1="128" x2="214" y2="128" stroke={P.mint} strokeWidth="2.6" />
            <ConnectionNode cx={158} cy={128} r={4.2} fill={P.mint} stroke={P.deepForest} strokeWidth={1.2} />
            <ConnectionNode cx={192} cy={128} r={4.2} fill={P.mint} stroke={P.deepForest} strokeWidth={1.2} />
            <EngineeringLabel x={175} y={186} anchor="middle" fill={P.white} fontSize={15} weight={700}>
              JB-01
            </EngineeringLabel>
          </EquipmentFrame>

          {/* Marshalling Terminal (continuous horizontal path through terminal dots) */}
          <EquipmentFrame
            x={236}
            y={94}
            width={126}
            height={68}
            fill={P.deepForestSurface}
            stroke={P.lightMint}
            strokeWidth={1.8}
            rx={2}
          >
            <line x1="236" y1="128" x2="362" y2="128" stroke={P.mint} strokeWidth="2.6" />
            <ConnectionNode cx={268} cy={128} r={4.2} fill={P.mint} stroke={P.deepForest} strokeWidth={1.2} />
            <ConnectionNode cx={330} cy={128} r={4.2} fill={P.mint} stroke={P.deepForest} strokeWidth={1.2} />
            <EngineeringLabel x={299} y={186} anchor="middle" fill={P.lightMint} fontSize={15} weight={700}>
              MARSHALLING
            </EngineeringLabel>
          </EquipmentFrame>

          {/* PLC Analog Input Module AI */}
          <EquipmentFrame
            x={388}
            y={86}
            width={64}
            height={84}
            fill={P.engineeringGreen}
            stroke={P.mint}
            strokeWidth={2}
            rx={2}
          >
            <ConnectionNode cx={388} cy={128} r={4.2} fill={P.mint} stroke={P.deepForest} strokeWidth={1.2} />
            <EngineeringLabel x={420} y={134} anchor="middle" fill={P.white} fontSize={18} weight={700}>
              AI
            </EngineeringLabel>
            <EngineeringLabel x={420} y={192} anchor="middle" fill={P.mint} fontSize={15} weight={700}>
              PLC
            </EngineeringLabel>
          </EquipmentFrame>
        </>
      ) : (
        <>
          {/* Subtle architectural zone dividers */}
          <line x1="184" y1="44" x2="184" y2="236" stroke={P.borderDark} strokeWidth="0.9" strokeDasharray="4 4" />
          <line x1="292" y1="44" x2="292" y2="236" stroke={P.borderDark} strokeWidth="0.9" strokeDasharray="4 4" />

          <EngineeringLabel x={100} y={54} anchor="middle" fill={P.textMutedDark} fontSize={7.2} weight={600} letterSpacing="0.08em">
            FIELD AREA
          </EngineeringLabel>
          <EngineeringLabel x={238} y={54} anchor="middle" fill={P.textMutedDark} fontSize={7.2} weight={600} letterSpacing="0.08em">
            JUNCTION
          </EngineeringLabel>
          <EngineeringLabel x={374} y={54} anchor="middle" fill={P.textMutedDark} fontSize={7.2} weight={600} letterSpacing="0.08em">
            CONTROL ROOM
          </EngineeringLabel>

          {/* ============ FIELD: PROCESS PIPE & PT-101 ============ */}
          <rect x="30" y="196" width="138" height="24" fill={P.deepForestSurface} stroke="#9EBAB1" strokeWidth="1.6" />
          <line x1="30" y1="208" x2="168" y2="208" stroke={P.lightMint} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="6 4" />
          <DirectionArrow x={66} y={208} direction="right" fill="#9EBAB1" size={5} />
          <DirectionArrow x={144} y={208} direction="right" fill="#9EBAB1" size={5} />
          <EngineeringLabel x={99} y={232} anchor="middle" fill={P.textMutedDark} fontSize={7} weight={600} letterSpacing="0.05em">
            PROCESS LINE
          </EngineeringLabel>

          {/* Vertical pressure sensing connection & isolation valve */}
          <line x1="99" y1="196" x2="99" y2="148" stroke={P.lightMint} strokeWidth="1.9" />
          <polygon points="92,179 106,179 99,171" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.2" />
          <polygon points="92,163 106,163 99,171" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.2" />
          <circle cx="99" cy="196" r="3" fill={P.signatureRed} />

          {/* Circular ISA-style instrument bubble PT-101 centered on y=120 */}
          <circle cx="99" cy="120" r="28" fill={P.deepForestSurface} stroke={P.mint} strokeWidth="2" />
          <line x1="71" y1="120" x2="127" y2="120" stroke={P.mint} strokeWidth="1.1" />
          <EngineeringLabel x={99} y={115} anchor="middle" fill={P.white} fontSize={11.5} weight={700}>
            PT
          </EngineeringLabel>
          <EngineeringLabel x={99} y={134} anchor="middle" fill={P.mint} fontSize={10.5} weight={600}>
            101
          </EngineeringLabel>
          <EngineeringLabel x={99} y={78} anchor="middle" fill={P.lightMint} fontSize={7.2} weight={600}>
            PT-101
          </EngineeringLabel>

          {/* ============ CONTINUOUS ORTHOGONAL 4–20 mA SIGNAL LINE (y=120) ============ */}
          <EngineeringLabel x={165} y={108} anchor="middle" fill={P.mint} fontSize={8} weight={700}>
            4–20 mA
          </EngineeringLabel>

          {/* ============ JUNCTION BOX: JB-01 ============ */}
          <EquipmentFrame
            x={203}
            y={82}
            width={70}
            height={110}
            fill={P.deepForestSurface}
            stroke={P.lightMint}
            strokeWidth={1.6}
            rx={2}
            headerHeight={20}
            headerFill={P.engineeringGreen}
          >
            <EngineeringLabel x={238} y={95.5} anchor="middle" fill={P.white} fontSize={8.2} weight={700} letterSpacing="0.05em">
              JB-01
            </EngineeringLabel>
            <rect x="219" y="108" width="38" height="72" fill={P.deepForest} stroke={P.borderDark} strokeWidth="1" />
            {[120, 138, 156, 172].map((ty, idx) => (
              <g key={ty}>
                <line x1="223" y1={ty} x2="253" y2={ty} stroke={idx === 0 ? P.mint : P.borderDark} strokeWidth={idx === 0 ? 1.8 : 0.9} />
                <ConnectionNode
                  cx={228}
                  cy={ty}
                  r={3}
                  fill={idx === 0 ? P.mint : P.deepForestSurface}
                  stroke={idx === 0 ? P.mint : P.lightMint}
                  strokeWidth={1.1}
                />
                <ConnectionNode
                  cx={248}
                  cy={ty}
                  r={3}
                  fill={idx === 0 ? P.mint : P.deepForestSurface}
                  stroke={idx === 0 ? P.mint : P.lightMint}
                  strokeWidth={1.1}
                />
              </g>
            ))}
          </EquipmentFrame>

          {/* ============ MARSHALLING TERMINAL ============ */}
          <EquipmentFrame
            x={307}
            y={82}
            width={68}
            height={110}
            fill={P.deepForestSurface}
            stroke={P.lightMint}
            strokeWidth={1.5}
            rx={2}
            headerHeight={20}
            headerFill="#1A473A"
          >
            <EngineeringLabel x={341} y={95} anchor="middle" fill={P.lightMint} fontSize={6.8} weight={700} letterSpacing="0.03em">
              MARSHALLING
            </EngineeringLabel>
            {[120, 142, 164].map((my, idx) => (
              <g key={my}>
                <rect
                  x="317"
                  y={my - 7}
                  width="48"
                  height="14"
                  fill={P.deepForest}
                  stroke={idx === 0 ? P.mint : P.borderDark}
                  strokeWidth="1"
                />
                <ConnectionNode cx={324} cy={my} r={2.5} fill={idx === 0 ? P.mint : P.textMutedDark} />
                <line
                  x1="326.5"
                  y1={my}
                  x2="355.5"
                  y2={my}
                  stroke={idx === 0 ? P.mint : P.borderDark}
                  strokeWidth={idx === 0 ? 1.8 : 1}
                  strokeDasharray={idx === 0 ? undefined : '2 2'}
                />
                <ConnectionNode cx={358} cy={my} r={2.5} fill={idx === 0 ? P.mint : P.textMutedDark} />
              </g>
            ))}
            <EngineeringLabel x={341} y={185} anchor="middle" fill={P.textMutedDark} fontSize={6.3} weight={500}>
              TERMINAL
            </EngineeringLabel>
          </EquipmentFrame>

          {/* ============ PLC ANALOG INPUT MODULE ============ */}
          <EquipmentFrame
            x={392}
            y={82}
            width={60}
            height={110}
            fill={P.deepForestSurface}
            stroke={P.mint}
            strokeWidth={1.8}
            rx={2}
            headerHeight={20}
            headerFill={P.engineeringGreen}
          >
            <EngineeringLabel x={422} y={95.5} anchor="middle" fill={P.white} fontSize={8.2} weight={700} letterSpacing="0.06em">
              PLC
            </EngineeringLabel>
            <rect x="401" y="108" width="42" height="60" fill={P.deepForest} stroke={P.mint} strokeWidth="1.2" />
            <EngineeringLabel x={422} y={140} anchor="middle" fill={P.mint} fontSize={12} weight={700}>
              AI
            </EngineeringLabel>
            <EngineeringLabel x={422} y={154} anchor="middle" fill={P.textMutedDark} fontSize={6.5} weight={600}>
              INPUT
            </EngineeringLabel>
            <circle cx="408" cy="179" r="2.2" fill={P.mint} />
            <circle cx="417" cy="179" r="2.2" fill={P.lightMint} fillOpacity="0.45" />
            <circle cx="426" cy="179" r="2.2" fill={P.lightMint} fillOpacity="0.45" />
            <circle cx="435" cy="179" r="2.2" fill={P.lightMint} fillOpacity="0.45" />
          </EquipmentFrame>

          {/* Single strictly horizontal continuous 4–20 mA overlay segments linking exact terminal coordinates */}
          <ConnectionLine d="M127 120 H225" stroke={P.mint} strokeWidth={2.2} />
          <ConnectionLine d="M251 120 H321.5" stroke={P.mint} strokeWidth={2.2} />
          <ConnectionLine d="M360.5 120 H398" stroke={P.mint} strokeWidth={2.2} />
          <DirectionArrow x={170} y={120} direction="right" fill={P.mint} size={5.5} />
          <DirectionArrow x={294} y={120} direction="right" fill={P.mint} size={5.5} />
          <DirectionArrow x={392} y={120} direction="right" fill={P.mint} size={5.5} />
          <ConnectionNode cx={401} cy={120} r={2.8} fill={P.mint} />

          {/* ============ BOTTOM LEGEND BAR ============ */}
          <line x1="28" y1="248" x2="452" y2="248" stroke={P.borderDark} strokeWidth="0.9" />
          <line x1="28" y1="266" x2="54" y2="266" stroke={P.lightMint} strokeWidth="2" />
          <EngineeringLabel x={60} y={269} fill={P.textMutedDark} fontSize={6.8} weight={600}>
            PROCESS CONN.
          </EngineeringLabel>

          <line x1="142" y1="266" x2="168" y2="266" stroke={P.mint} strokeWidth="2.2" />
          <DirectionArrow x={168} y={266} direction="right" fill={P.mint} size={4.5} />
          <EngineeringLabel x={174} y={269} fill={P.mint} fontSize={6.8} weight={700}>
            4–20 mA SIGNAL
          </EngineeringLabel>

          <EngineeringLabel x={452} y={269} anchor="end" fill={P.textMutedDark} fontSize={6.6} weight={500}>
            CONCEPTUAL LOOP — NOT FOR WIRING
          </EngineeringLabel>
        </>
      )}
    </DiagramSvgShell>
  );
}
