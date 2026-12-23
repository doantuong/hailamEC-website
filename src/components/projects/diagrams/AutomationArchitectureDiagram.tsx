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

export function AutomationArchitectureDiagram({
  lang,
  className,
  decorative,
  detail = 'full',
}: DiagramComponentProps) {
  const title =
    lang === 'vi'
      ? 'Sơ đồ kiến trúc tự động hóa PLC / SCADA 3 lớp'
      : 'Three-level PLC / SCADA industrial control architecture';
  const description =
    lang === 'vi'
      ? 'Kiến trúc 3 cấp với các kênh I/O độc lập: Supervisory (SCADA, HMI), Control (Ethernet switch, PLC CPU và mô-đun AI-01, AI-02, AO-01, DI-01, DO-01), và Field (PT → AI-01, FT → AI-02, AO-01 → van điều khiển, phản hồi RUN → DI-01, lệnh RUN ← DO-01).'
      : 'Three-level architecture with independent I/O channels: Supervisory (SCADA, HMI), Control (Ethernet switch, PLC CPU and AI-01, AI-02, AO-01, DI-01, DO-01 modules), and Field devices (PT → AI-01, FT → AI-02, AO-01 → control valve, drive RUN feedback → DI-01, drive RUN command ← DO-01).';

  if (detail === 'compact') {
    return (
      <DiagramSvgShell
        title={title}
        description={description}
        background={P.graphite}
        frameStroke="#3E544F"
        headerLeft="CONTROL ARCHITECTURE"
        headerRight="3-LEVEL CONCEPT"
        headerColor={P.mint}
        headerMutedColor={P.textMutedDark}
        hideHeader
        className={className}
        decorative={decorative}
      >
        <TechnicalGrid stroke={P.lightMint} opacity={0.055} step={20} />

        {/* Level 3: Supervisory */}
        <EquipmentFrame
          x={76}
          y={28}
          width={136}
          height={46}
          fill={P.graphiteSurface}
          stroke={P.mint}
          strokeWidth={1.8}
          rx={2}
        >
          <EngineeringLabel x={144} y={56.5} anchor="middle" fill={P.white} fontSize={16} weight={700} letterSpacing="0.05em">
            SCADA
          </EngineeringLabel>
        </EquipmentFrame>

        <EquipmentFrame
          x={268}
          y={28}
          width={136}
          height={46}
          fill={P.graphiteSurface}
          stroke={P.lightMint}
          strokeWidth={1.7}
          rx={2}
        >
          <EngineeringLabel x={336} y={56.5} anchor="middle" fill={P.white} fontSize={16} weight={700} letterSpacing="0.05em">
            HMI
          </EngineeringLabel>
        </EquipmentFrame>

        {/* Industrial Ethernet links (solid mint, visually distinct from field I/O) */}
        <ConnectionLine d="M144 74 V94" stroke={P.mint} strokeWidth={3} />
        <ConnectionLine d="M336 74 V94" stroke={P.mint} strokeWidth={3} />
        <ConnectionNode cx={144} cy={74} r={3} fill={P.mint} />
        <ConnectionNode cx={336} cy={74} r={3} fill={P.mint} />

        {/* Ethernet Switch */}
        <EquipmentFrame
          x={84}
          y={94}
          width={312}
          height={28}
          fill={P.deepForest}
          stroke={P.mint}
          strokeWidth={1.8}
          rx={2}
        >
          <EngineeringLabel x={240} y={113} anchor="middle" fill={P.mint} fontSize={15} weight={700} letterSpacing="0.08em">
            ETHERNET
          </EngineeringLabel>
        </EquipmentFrame>

        {/* Switch -> PLC CPU Ethernet link */}
        <ConnectionLine d="M96 122 V140" stroke={P.mint} strokeWidth={3} />
        <ConnectionNode cx={96} cy={122} r={2.8} fill={P.mint} />
        <ConnectionNode cx={96} cy={140} r={2.8} fill={P.mint} />

        {/* PLC Modular Rack */}
        <EquipmentFrame
          x={40}
          y={140}
          width={400}
          height={52}
          fill={P.deepForest}
          stroke={P.lightMint}
          strokeWidth={1.6}
          rx={2}
        >
          {[
            { x: 46, w: 86, label: 'PLC', fill: P.graphiteSurface, stroke: P.mint, text: P.white, size: 16 },
            { x: 138, w: 118, label: 'AI', fill: P.graphiteSurface, stroke: P.lightMint, text: P.mint, size: 16 },
            { x: 262, w: 56, label: 'AO', fill: P.graphiteSurface, stroke: P.lightMint, text: P.mint, size: 15.5 },
            { x: 324, w: 52, label: 'DI', fill: P.graphiteSurface, stroke: P.borderDark, text: P.lightMint, size: 15.5 },
            { x: 382, w: 52, label: 'DO', fill: P.graphiteSurface, stroke: P.borderDark, text: P.lightMint, size: 15.5 },
          ].map((mod) => (
            <g key={mod.label}>
              <rect
                x={mod.x}
                y={146}
                width={mod.w}
                height={40}
                rx="1.5"
                fill={mod.fill}
                stroke={mod.stroke}
                strokeWidth={mod.label === 'PLC' ? 1.8 : 1.3}
              />
              <EngineeringLabel
                x={mod.x + mod.w / 2}
                y={171.5}
                anchor="middle"
                fill={mod.text}
                fontSize={mod.size}
                weight={700}
              >
                {mod.label}
              </EngineeringLabel>
            </g>
          ))}
        </EquipmentFrame>

        {/* Independent Field I/O connections (dashed light mint, ZERO merging) */}
        {/* PT -> AI channel 1 */}
        <ConnectionLine d="M86 220 V206 H168 V197" stroke={P.lightMint} strokeWidth={1.9} dashed="4 3" />
        <DirectionArrow x={168} y={193} direction="up" fill={P.lightMint} size={5.5} />
        <ConnectionNode cx={168} cy={192} r={2.2} fill={P.mint} />

        {/* FT -> AI channel 2 (independent straight path) */}
        <ConnectionLine d="M228 220 V197" stroke={P.lightMint} strokeWidth={1.9} dashed="4 3" />
        <DirectionArrow x={228} y={193} direction="up" fill={P.lightMint} size={5.5} />
        <ConnectionNode cx={228} cy={192} r={2.2} fill={P.mint} />

        {/* AO -> Control Valve */}
        <ConnectionLine d="M290 192 V222" stroke={P.lightMint} strokeWidth={1.9} dashed="4 3" />
        <DirectionArrow x={290} y={226} direction="down" fill={P.lightMint} size={5.5} />
        <ConnectionNode cx={290} cy={192} r={2.2} fill={P.lightMint} />

        {/* Drive RUN feedback -> DI */}
        <ConnectionLine d="M372 224 V208 H350 V197" stroke={P.lightMint} strokeWidth={1.8} dashed="4 3" />
        <DirectionArrow x={350} y={193} direction="up" fill={P.lightMint} size={5.2} />
        <ConnectionNode cx={350} cy={192} r={2.2} fill={P.lightMint} />

        {/* DO -> Drive RUN command */}
        <ConnectionLine d="M408 192 V208 H396 V221" stroke={P.lightMint} strokeWidth={1.8} dashed="4 3" />
        <DirectionArrow x={396} y={224} direction="down" fill={P.lightMint} size={5.2} />
        <ConnectionNode cx={408} cy={192} r={2.2} fill={P.lightMint} />

        {/* Field Devices */}
        {/* PT */}
        <g>
          <circle cx="86" cy="242" r="22" fill={P.deepForest} stroke={P.mint} strokeWidth="1.9" />
          <EngineeringLabel x={86} y={247.5} anchor="middle" fill={P.white} fontSize={15.5} weight={700}>
            PT
          </EngineeringLabel>
        </g>

        {/* FT */}
        <g>
          <circle cx="228" cy="242" r="22" fill={P.deepForest} stroke={P.mint} strokeWidth="1.9" />
          <EngineeringLabel x={228} y={247.5} anchor="middle" fill={P.white} fontSize={15.5} weight={700}>
            FT
          </EngineeringLabel>
        </g>

        {/* Control Valve (CV) */}
        <g>
          <path d="M276 232 Q290 220 304 232 Z" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.5" />
          <line x1="290" y1="232" x2="290" y2="245" stroke={P.lightMint} strokeWidth="1.6" />
          <polygon points="270,235 290,245 270,255" fill={P.graphiteSurface} stroke={P.mint} strokeWidth="1.7" />
          <polygon points="310,235 290,245 310,255" fill={P.graphiteSurface} stroke={P.mint} strokeWidth="1.7" />
          <EngineeringLabel x={290} y={274} anchor="middle" fill={P.lightMint} fontSize={15} weight={700}>
            CV
          </EngineeringLabel>
        </g>

        {/* Motor / Drive (M) */}
        <g>
          <circle cx="384" cy="242" r="22" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.9" />
          <EngineeringLabel x={384} y={247.5} anchor="middle" fill={P.white} fontSize={16} weight={700}>
            M
          </EngineeringLabel>
        </g>
      </DiagramSvgShell>
    );
  }

  return (
    <DiagramSvgShell
      title={title}
      description={description}
      background={P.graphite}
      frameStroke="#3E544F"
      headerLeft="CONTROL ARCHITECTURE"
      headerRight="3-LEVEL CONCEPT"
      headerColor={P.mint}
      headerMutedColor={P.textMutedDark}
      className={className}
      decorative={decorative}
    >
      <TechnicalGrid stroke={P.lightMint} opacity={0.055} step={20} />

      {/* Horizontal layer dividers */}
      <line x1="26" y1="103" x2="454" y2="103" stroke="#3B504B" strokeWidth="0.9" strokeDasharray="3 4" />
      <line x1="26" y1="201" x2="454" y2="201" stroke="#3B504B" strokeWidth="0.9" strokeDasharray="3 4" />

      {/* Layer tags (left column) */}
      <EngineeringLabel x={24} y={64} fill={P.textMutedDark} fontSize={6.8} weight={700} letterSpacing="0.06em">
        LVL 3
      </EngineeringLabel>
      <EngineeringLabel x={24} y={74} fill={P.lightMint} fontSize={6.6} weight={600}>
        SUPV.
      </EngineeringLabel>

      <EngineeringLabel x={24} y={162} fill={P.textMutedDark} fontSize={6.8} weight={700} letterSpacing="0.06em">
        LVL 2
      </EngineeringLabel>
      <EngineeringLabel x={24} y={172} fill={P.lightMint} fontSize={6.6} weight={600}>
        CTRL.
      </EngineeringLabel>

      <EngineeringLabel x={24} y={236} fill={P.textMutedDark} fontSize={6.8} weight={700} letterSpacing="0.06em">
        LVL 1
      </EngineeringLabel>
      <EngineeringLabel x={24} y={246} fill={P.lightMint} fontSize={6.6} weight={600}>
        FIELD
      </EngineeringLabel>

      {/* ============ LEVEL 3: SUPERVISORY (SCADA + HMI) ============ */}
      <EquipmentFrame
        x={96}
        y={40}
        width={132}
        height={52}
        fill={P.graphiteSurface}
        stroke={P.mint}
        strokeWidth={1.6}
        rx={2}
      >
        <rect x="103" y="47" width="118" height="32" fill={P.deepForest} stroke="#3B504B" strokeWidth="0.9" />
        <rect x="112" y="55" width="18" height="16" rx="1" fill="none" stroke={P.lightMint} strokeWidth="1.2" />
        <line x1="130" y1="63" x2="148" y2="63" stroke={P.mint} strokeWidth="1.2" />
        <circle cx="154" cy="63" r="5" fill="none" stroke={P.mint} strokeWidth="1.2" />
        <polyline points="168,72 179,66 191,69 203,58 214,61" fill="none" stroke={P.mint} strokeWidth="1.4" />
        <EngineeringLabel x={162} y={88.5} anchor="middle" fill={P.white} fontSize={7.8} weight={700} letterSpacing="0.06em">
          SCADA
        </EngineeringLabel>
      </EquipmentFrame>

      <EquipmentFrame
        x={280}
        y={40}
        width={120}
        height={52}
        fill={P.graphiteSurface}
        stroke={P.lightMint}
        strokeWidth={1.5}
        rx={2}
      >
        <rect x="288" y="47" width="104" height="32" fill={P.deepForest} stroke="#3B504B" strokeWidth="0.9" />
        <rect x="298" y="59" width="10" height="14" fill={P.engineeringGreen} />
        <rect x="313" y="53" width="10" height="20" fill={P.mint} fillOpacity="0.8" />
        <rect x="328" y="62" width="10" height="11" fill={P.lightMint} fillOpacity="0.55" />
        <polyline points="348,71 358,64 368,67 382,56" fill="none" stroke={P.lightMint} strokeWidth="1.4" />
        <EngineeringLabel x={340} y={88.5} anchor="middle" fill={P.white} fontSize={7.8} weight={700} letterSpacing="0.06em">
          HMI
        </EngineeringLabel>
      </EquipmentFrame>

      {/* Industrial Ethernet communication lines (solid mint, thicker) */}
      <ConnectionLine d="M162 92 V112" stroke={P.mint} strokeWidth={2.6} />
      <ConnectionLine d="M340 92 V112" stroke={P.mint} strokeWidth={2.6} />
      <ConnectionNode cx={162} cy={92} r={2.8} fill={P.mint} />
      <ConnectionNode cx={340} cy={92} r={2.8} fill={P.mint} />

      {/* ============ LEVEL 2: CONTROL (ETHERNET SWITCH + PLC RACK) ============ */}
      <EquipmentFrame
        x={100}
        y={112}
        width={296}
        height={22}
        fill={P.deepForest}
        stroke={P.mint}
        strokeWidth={1.6}
        rx={2}
      >
        <EngineeringLabel x={248} y={126} anchor="middle" fill={P.mint} fontSize={8} weight={700} letterSpacing="0.08em">
          ETHERNET
        </EngineeringLabel>
        {[114, 126, 138, 150].map((px) => (
          <rect key={`lp-${px}`} x={px} y="119" width="7" height="7" fill={P.graphiteSurface} stroke={P.lightMint} strokeWidth="0.9" />
        ))}
        {[338, 350, 362, 374].map((px) => (
          <rect key={`rp-${px}`} x={px} y="119" width="7" height="7" fill={P.graphiteSurface} stroke={P.lightMint} strokeWidth="0.9" />
        ))}
        <circle cx="168" cy="123" r="2" fill={P.mint} />
        <circle cx="328" cy="123" r="2" fill={P.mint} />
      </EquipmentFrame>

      {/* Switch -> PLC CPU Ethernet link (solid mint) */}
      <ConnectionLine d="M129 134 V144" stroke={P.mint} strokeWidth={2.6} />
      <ConnectionNode cx={129} cy={134} r={2.6} fill={P.mint} />
      <ConnectionNode cx={129} cy={144} r={2.6} fill={P.mint} />

      {/* PLC Modular Rack with explicit conceptual channel labels */}
      <EquipmentFrame
        x={60}
        y={144}
        width={388}
        height={48}
        fill={P.deepForest}
        stroke={P.lightMint}
        strokeWidth={1.5}
        rx={2}
      >
        <line x1="66" y1="150" x2="442" y2="150" stroke="#3B504B" strokeWidth="1" />

        {/* PSU */}
        <g>
          <rect x="66" y="149" width="30" height="38" rx="1" fill="#1A473A" stroke={P.borderDark} strokeWidth="1.1" />
          <circle cx="73" cy="155" r="1.8" fill={P.engineeringGreen} />
          <EngineeringLabel x={81} y={172} anchor="middle" fill={P.lightMint} fontSize={7.8} weight={700}>
            PSU
          </EngineeringLabel>
        </g>

        {/* PLC CPU */}
        <g>
          <rect x="100" y="149" width="58" height="38" rx="1" fill={P.graphiteSurface} stroke={P.mint} strokeWidth="1.5" />
          <circle cx="108" cy="155" r="1.8" fill={P.mint} />
          <circle cx="115" cy="155" r="1.8" fill={P.signatureRed} fillOpacity="0.85" />
          <EngineeringLabel x={129} y={172} anchor="middle" fill={P.white} fontSize={7.8} weight={700}>
            PLC CPU
          </EngineeringLabel>
        </g>

        {/* AI Module — two independent channels AI-01 and AI-02 */}
        <g>
          <rect x="162" y="149" width="84" height="38" rx="1" fill={P.graphiteSurface} stroke={P.lightMint} strokeWidth="1.2" />
          <circle cx="170" cy="155" r="1.8" fill={P.mint} />
          <EngineeringLabel x={204} y={165} anchor="middle" fill={P.mint} fontSize={8.5} weight={700}>
            AI
          </EngineeringLabel>
          <line x1="204" y1="169" x2="204" y2="186" stroke="#3B504B" strokeWidth="0.8" />
          <EngineeringLabel x={184} y={180} anchor="middle" fill={P.lightMint} fontSize={6.5} weight={700}>
            AI-01
          </EngineeringLabel>
          <EngineeringLabel x={224} y={180} anchor="middle" fill={P.lightMint} fontSize={6.5} weight={700}>
            AI-02
          </EngineeringLabel>
        </g>

        {/* AO Module — AO-01 */}
        <g>
          <rect x="250" y="149" width="58" height="38" rx="1" fill={P.graphiteSurface} stroke={P.lightMint} strokeWidth="1.2" />
          <circle cx="258" cy="155" r="1.8" fill={P.engineeringGreen} />
          <EngineeringLabel x={279} y={165} anchor="middle" fill={P.mint} fontSize={8.5} weight={700}>
            AO
          </EngineeringLabel>
          <EngineeringLabel x={279} y={180} anchor="middle" fill={P.lightMint} fontSize={6.5} weight={700}>
            AO-01
          </EngineeringLabel>
        </g>

        {/* DI Module — DI-01 */}
        <g>
          <rect x="312" y="149" width="64" height="38" rx="1" fill={P.graphiteSurface} stroke={P.borderDark} strokeWidth="1.1" />
          <circle cx="320" cy="155" r="1.8" fill={P.engineeringGreen} />
          <EngineeringLabel x={344} y={165} anchor="middle" fill={P.lightMint} fontSize={8.5} weight={700}>
            DI
          </EngineeringLabel>
          <EngineeringLabel x={344} y={180} anchor="middle" fill={P.textMutedDark} fontSize={6.5} weight={700}>
            DI-01
          </EngineeringLabel>
        </g>

        {/* DO Module — DO-01 */}
        <g>
          <rect x="380" y="149" width="62" height="38" rx="1" fill={P.graphiteSurface} stroke={P.borderDark} strokeWidth="1.1" />
          <circle cx="388" cy="155" r="1.8" fill={P.engineeringGreen} />
          <EngineeringLabel x={411} y={165} anchor="middle" fill={P.lightMint} fontSize={8.5} weight={700}>
            DO
          </EngineeringLabel>
          <EngineeringLabel x={411} y={180} anchor="middle" fill={P.textMutedDark} fontSize={6.5} weight={700}>
            DO-01
          </EngineeringLabel>
        </g>
      </EquipmentFrame>

      {/* ============ LEVEL 1: INDEPENDENT FIELD I/O CONNECTIONS (DASHED) ============ */}
      {/* PT -> AI-01 (independent input channel, arrow UP into AI-01) */}
      <ConnectionLine d="M104 221 V205 H184 V196" stroke={P.lightMint} strokeWidth={1.6} dashed="4 3" />
      <DirectionArrow x={184} y={192} direction="up" fill={P.lightMint} size={4.8} />
      <ConnectionNode cx={184} cy={191} r={2} fill={P.mint} />

      {/* FT -> AI-02 (independent straight input channel, arrow UP into AI-02) */}
      <ConnectionLine d="M224 221 V196" stroke={P.lightMint} strokeWidth={1.6} dashed="4 3" />
      <DirectionArrow x={224} y={192} direction="up" fill={P.lightMint} size={4.8} />
      <ConnectionNode cx={224} cy={191} r={2} fill={P.mint} />

      {/* AO-01 -> Control Valve (output command, arrow DOWN into valve actuator) */}
      <ConnectionLine d="M279 192 V220" stroke={P.lightMint} strokeWidth={1.6} dashed="4 3" />
      <DirectionArrow x={279} y={223} direction="down" fill={P.lightMint} size={4.8} />
      <ConnectionNode cx={279} cy={191} r={2} fill={P.lightMint} />

      {/* Drive RUN feedback -> DI-01 (input feedback, arrow UP into DI-01) */}
      <ConnectionLine d="M366 225 V208 H344 V196" stroke={P.lightMint} strokeWidth={1.5} dashed="4 3" />
      <DirectionArrow x={344} y={192} direction="up" fill={P.lightMint} size={4.6} />
      <ConnectionNode cx={344} cy={191} r={2} fill={P.lightMint} />
      <EngineeringLabel x={338} y={214} anchor="end" fill={P.textMutedDark} fontSize={5.8} weight={600}>
        RUN FB
      </EngineeringLabel>

      {/* DO-01 -> Drive RUN command (output command, arrow DOWN into drive) */}
      <ConnectionLine d="M411 192 V208 H390 V222" stroke={P.lightMint} strokeWidth={1.5} dashed="4 3" />
      <DirectionArrow x={390} y={225} direction="down" fill={P.lightMint} size={4.6} />
      <ConnectionNode cx={411} cy={191} r={2} fill={P.lightMint} />
      <EngineeringLabel x={416} y={214} fill={P.textMutedDark} fontSize={5.8} weight={600}>
        RUN CMD
      </EngineeringLabel>

      {/* Pressure Transmitter */}
      <g>
        <circle cx="104" cy="238" r="17" fill={P.deepForest} stroke={P.mint} strokeWidth="1.6" />
        <line x1="87" y1="238" x2="121" y2="238" stroke={P.mint} strokeWidth="0.9" />
        <EngineeringLabel x={104} y={235} anchor="middle" fill={P.white} fontSize={7.8} weight={700}>
          PT
        </EngineeringLabel>
        <EngineeringLabel x={104} y={247} anchor="middle" fill={P.textMutedDark} fontSize={6.2} weight={600}>
          PRESS.
        </EngineeringLabel>
      </g>

      {/* Flow Transmitter */}
      <g>
        <circle cx="224" cy="238" r="17" fill={P.deepForest} stroke={P.mint} strokeWidth="1.6" />
        <line x1="207" y1="238" x2="241" y2="238" stroke={P.mint} strokeWidth="0.9" />
        <EngineeringLabel x={224} y={235} anchor="middle" fill={P.white} fontSize={7.8} weight={700}>
          FT
        </EngineeringLabel>
        <EngineeringLabel x={224} y={247} anchor="middle" fill={P.textMutedDark} fontSize={6.2} weight={600}>
          FLOW
        </EngineeringLabel>
      </g>

      {/* Control Valve */}
      <g>
        <path d="M267 230 Q279 220 291 230 Z" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.3" />
        <line x1="279" y1="230" x2="279" y2="242" stroke={P.lightMint} strokeWidth="1.5" />
        <polygon points="262,234 279,242 262,250" fill={P.graphiteSurface} stroke={P.mint} strokeWidth="1.5" />
        <polygon points="296,234 279,242 296,250" fill={P.graphiteSurface} stroke={P.mint} strokeWidth="1.5" />
        <EngineeringLabel x={279} y={261} anchor="middle" fill={P.textMutedDark} fontSize={6.4} weight={600}>
          VALVE
        </EngineeringLabel>
      </g>

      {/* Motor / Drive */}
      <g>
        <circle cx="378" cy="238" r="18" fill={P.deepForest} stroke={P.lightMint} strokeWidth="1.6" />
        <EngineeringLabel x={378} y={242} anchor="middle" fill={P.white} fontSize={11.5} weight={700}>
          M
        </EngineeringLabel>
        <EngineeringLabel x={378} y={264} anchor="middle" fill={P.textMutedDark} fontSize={6.4} weight={600}>
          DRIVE
        </EngineeringLabel>
      </g>

      {/* ============ BOTTOM LEGEND ============ */}
      <line x1="28" y1="274" x2="54" y2="274" stroke={P.mint} strokeWidth="2.6" />
      <EngineeringLabel x={60} y={277} fill={P.mint} fontSize={6.6} weight={700}>
        ETHERNET COMM.
      </EngineeringLabel>

      <line x1="158" y1="274" x2="184" y2="274" stroke={P.lightMint} strokeWidth="1.6" strokeDasharray="4 3" />
      <EngineeringLabel x={190} y={277} fill={P.textMutedDark} fontSize={6.6} weight={600}>
        FIELD I/O SIGNALS
      </EngineeringLabel>

      <EngineeringLabel x={452} y={277} anchor="end" fill={P.textMutedDark} fontSize={6.4} weight={500}>
        CONCEPTUAL TOPOLOGY
      </EngineeringLabel>
    </DiagramSvgShell>
  );
}
