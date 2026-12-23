import React from 'react';
import {
  DIAGRAM_PALETTE as P,
  DiagramSvgShell,
  EngineeringLabel,
  EquipmentFrame,
  TechnicalGrid,
  type DiagramComponentProps,
} from './DiagramPrimitives';

export function ControlPanelDiagram({
  lang,
  className,
  decorative,
  detail = 'full',
}: DiagramComponentProps) {
  const title =
    lang === 'vi'
      ? 'Bản vẽ bố trí tủ điện điều khiển minh họa'
      : 'Illustrative industrial control cabinet arrangement drawing';
  const description =
    lang === 'vi'
      ? 'Mặt trước tủ điện điều khiển khái niệm gồm thiết bị bảo vệ QF, bộ nguồn PSU, cụm PLC và I/O, rơ-le trung gian K, hàng cầu đấu TB và khu vực cáp vào phía dưới.'
      : 'Conceptual front-view control panel layout showing protective devices QF, power supply PSU, PLC and I/O modules, interface relays K, terminal block row TB, and bottom cable entry area.';

  if (detail === 'compact') {
    return (
      <DiagramSvgShell
        title={title}
        description={description}
        background={P.techBg}
        frameStroke={P.borderLight}
        headerLeft="PANEL ARRANGEMENT"
        headerRight="CONCEPTUAL — NOT FOR FABRICATION"
        headerColor={P.engineeringGreen}
        headerMutedColor={P.textMutedLight}
        hideHeader
        className={className}
        decorative={decorative}
      >
        <TechnicalGrid stroke={P.gridLight} opacity={0.55} step={20} />

        {/* Bold simplified cabinet front elevation */}
        <EquipmentFrame
          x={68}
          y={28}
          width={344}
          height={244}
          fill="#E1ECE8"
          stroke={P.graphite}
          strokeWidth={2.2}
          rx={2}
        >
          {/* Inner mounting plate */}
          <rect
            x="80"
            y="40"
            width="320"
            height="220"
            fill={P.white}
            stroke={P.borderLight}
            strokeWidth="1.4"
          />

          {/* Side vertical wiring ducts */}
          <rect x="86" y="46" width="12" height="208" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.9" />
          <rect x="382" y="46" width="12" height="208" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.9" />

          {/* Horizontal wiring ducts between rows */}
          <rect x="98" y="100" width="284" height="8" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.8" />
          <rect x="98" y="162" width="284" height="8" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.8" />
          <rect x="98" y="212" width="284" height="8" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.8" />

          {/* Row 1: Protective devices (QF) & Power supply (PSU) */}
          <rect x="104" y="50" width="128" height="44" rx="2" fill={P.techBg} stroke={P.graphite} strokeWidth="1.6" />
          <rect x="114" y="62" width="14" height="20" fill={P.signatureRed} fillOpacity="0.85" />
          <rect x="134" y="62" width="14" height="20" fill={P.graphite} fillOpacity="0.85" />
          <EngineeringLabel x={190} y={77.5} anchor="middle" fill={P.textDark} fontSize={16} weight={700}>
            QF
          </EngineeringLabel>

          <rect x="246" y="50" width="130" height="44" rx="2" fill={P.deepForest} stroke={P.graphite} strokeWidth="1.6" />
          <circle cx="262" cy="62" r="3" fill={P.mint} />
          <EngineeringLabel x={316} y={77.5} anchor="middle" fill={P.white} fontSize={16} weight={700}>
            PSU
          </EngineeringLabel>

          {/* Row 2: Control zone (PLC + I/O) */}
          <rect
            x="100"
            y="111"
            width="280"
            height="48"
            rx="2"
            fill={P.lightMint}
            fillOpacity="0.45"
            stroke={P.engineeringGreen}
            strokeWidth="1.1"
            strokeDasharray="4 2.5"
          />
          <rect x="106" y="116" width="126" height="38" rx="1.5" fill={P.deepForest} stroke={P.engineeringGreen} strokeWidth="1.6" />
          <rect x="106" y="116" width="126" height="5" fill={P.mint} />
          <EngineeringLabel x={169} y={142} anchor="middle" fill={P.white} fontSize={16} weight={700}>
            PLC
          </EngineeringLabel>

          <rect x="246" y="116" width="128" height="38" rx="1.5" fill={P.white} stroke={P.engineeringGreen} strokeWidth="1.6" />
          <rect x="246" y="116" width="128" height="5" fill={P.engineeringGreen} />
          <EngineeringLabel x={310} y={142} anchor="middle" fill={P.textDark} fontSize={16} weight={700}>
            I/O
          </EngineeringLabel>

          {/* Row 3: Interface relays (K) */}
          <rect x="106" y="174" width="268" height="34" rx="1.5" fill={P.techBg} stroke={P.graphite} strokeWidth="1.4" />
          {[150, 194, 286, 330].map((kx) => (
            <line key={`ck-${kx}`} x1={kx} y1="174" x2={kx} y2="208" stroke={P.borderLight} strokeWidth="1" />
          ))}
          <rect x="218" y="179" width="44" height="24" rx="1.5" fill={P.white} stroke={P.borderLight} strokeWidth="1" />
          <EngineeringLabel x={240} y={196.5} anchor="middle" fill={P.textDark} fontSize={16} weight={700}>
            K
          </EngineeringLabel>

          {/* Row 4: Terminal block strip (TB) */}
          <rect x="106" y="224" width="268" height="28" rx="1.5" fill={P.techBg} stroke={P.graphite} strokeWidth="1.4" />
          {Array.from({ length: 10 }, (_, i) => 106 + i * 26.8).map((tx, idx) =>
            idx > 0 ? (
              <line key={`ctb-${idx}`} x1={tx} y1="224" x2={tx} y2="252" stroke={P.borderLight} strokeWidth="0.9" />
            ) : null
          )}
          <rect x="214" y="227" width="52" height="22" rx="1.5" fill={P.white} stroke={P.borderLight} strokeWidth="1" />
          <EngineeringLabel x={240} y={243.5} anchor="middle" fill={P.textDark} fontSize={15.5} weight={700}>
            TB
          </EngineeringLabel>
        </EquipmentFrame>
      </DiagramSvgShell>
    );
  }

  return (
    <DiagramSvgShell
      title={title}
      description={description}
      background={P.techBg}
      frameStroke={P.borderLight}
      headerLeft="PANEL ARRANGEMENT"
      headerRight="CONCEPTUAL — NOT FOR FABRICATION"
      headerColor={P.engineeringGreen}
      headerMutedColor={P.textMutedLight}
      className={className}
      decorative={decorative}
    >
      <TechnicalGrid stroke={P.gridLight} opacity={0.6} step={20} />

      {/* Outer cabinet front elevation */}
      <EquipmentFrame
        x={96}
        y={42}
        width={266}
        height={224}
        fill="#E1ECE8"
        stroke={P.graphite}
        strokeWidth={2}
        rx={2}
      >
        {/* Inner mounting plate */}
        <rect
          x="106"
          y="52"
          width="246"
          height="204"
          fill={P.white}
          stroke={P.borderLight}
          strokeWidth="1.2"
        />

        {/* Vertical slotted wiring ducts (left & right) */}
        <rect x="112" y="58" width="12" height="176" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.9" />
        <rect x="334" y="58" width="12" height="176" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.9" />
        {[66, 78, 90, 102, 114, 126, 138, 150, 162, 174, 186, 198, 210, 222].map((sy) => (
          <g key={`duct-${sy}`}>
            <line x1="115" y1={sy} x2="121" y2={sy} stroke="#8EA9A0" strokeWidth="0.8" />
            <line x1="337" y1={sy} x2="343" y2={sy} stroke="#8EA9A0" strokeWidth="0.8" />
          </g>
        ))}

        {/* Horizontal wiring ducts between rows */}
        <rect x="124" y="102" width="210" height="9" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.8" />
        <rect x="124" y="156" width="210" height="9" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.8" />
        <rect x="124" y="206" width="210" height="8" fill="#D5E3DE" stroke={P.borderLight} strokeWidth="0.8" />

        {/* ============ ROW 1: POWER DISTRIBUTION (QF + PSU) ============ */}
        <rect x="128" y="76" width="202" height="6" fill="#CBDAD4" stroke={P.borderLight} strokeWidth="0.6" />
        {[136, 162, 188].map((qx, idx) => (
          <g key={`qf-${qx}`}>
            <rect x={qx} y="61" width="22" height="36" rx="1" fill={P.techBg} stroke={P.graphite} strokeWidth="1.2" />
            <rect x={qx + 6} y="71" width="10" height="10" fill={idx === 0 ? P.signatureRed : P.graphite} fillOpacity={0.85} />
            <EngineeringLabel x={qx + 11} y={92} anchor="middle" fill={P.textDark} fontSize={6.3} weight={700}>
              QF
            </EngineeringLabel>
          </g>
        ))}
        <g>
          <rect x="266" y="60" width="52" height="38" rx="1" fill={P.deepForest} stroke={P.graphite} strokeWidth="1.3" />
          {[274, 281, 288, 295, 302].map((vx) => (
            <line key={`psu-v-${vx}`} x1={vx} y1="65" x2={vx} y2="71" stroke={P.mint} strokeOpacity="0.65" strokeWidth="1" />
          ))}
          <circle cx="310" cy="68" r="2" fill={P.mint} />
          <EngineeringLabel x={292} y={88} anchor="middle" fill={P.white} fontSize={8} weight={700}>
            PSU
          </EngineeringLabel>
        </g>

        {/* ============ ROW 2: CONTROL EQUIPMENT (PLC + I/O) ============ */}
        <rect
          x="132"
          y="113"
          width="194"
          height="41"
          rx="1"
          fill={P.lightMint}
          fillOpacity="0.5"
          stroke={P.engineeringGreen}
          strokeWidth="0.9"
          strokeDasharray="3 2"
        />
        <rect x="128" y="131" width="202" height="6" fill="#CBDAD4" stroke={P.borderLight} strokeWidth="0.6" />
        <g>
          <rect x="138" y="116" width="46" height="35" rx="1" fill={P.deepForest} stroke={P.engineeringGreen} strokeWidth="1.4" />
          <rect x="138" y="116" width="46" height="4" fill={P.mint} />
          <circle cx="145" cy="126" r="1.8" fill={P.mint} />
          <circle cx="152" cy="126" r="1.8" fill={P.lightMint} fillOpacity="0.5" />
          <EngineeringLabel x={161} y={142} anchor="middle" fill={P.white} fontSize={8.2} weight={700}>
            PLC
          </EngineeringLabel>
        </g>
        {[190, 232, 274].map((ix, idx) => (
          <g key={`io-${ix}`}>
            <rect x={ix} y="116" width="38" height="35" rx="1" fill={P.white} stroke={P.engineeringGreen} strokeWidth="1.2" />
            <rect x={ix} y="116" width="38" height="4" fill={idx === 0 ? P.engineeringGreen : P.borderLight} />
            <circle cx={ix + 7} cy="126" r="1.5" fill={P.engineeringGreen} />
            <circle cx={ix + 13} cy="126" r="1.5" fill={P.borderLight} />
            <EngineeringLabel x={ix + 19} y={142} anchor="middle" fill={P.textDark} fontSize={7.8} weight={700}>
              I/O
            </EngineeringLabel>
          </g>
        ))}

        {/* ============ ROW 3: SIGNAL INTERFACE (RELAYS K) ============ */}
        <rect x="128" y="182" width="202" height="6" fill="#CBDAD4" stroke={P.borderLight} strokeWidth="0.6" />
        {[140, 168, 196, 224, 252, 280].map((kx) => (
          <g key={`k-${kx}`}>
            <rect x={kx} y="170" width="20" height="32" rx="1" fill={P.techBg} stroke={P.graphite} strokeWidth="1.1" />
            <rect x={kx + 5} y="175" width="10" height="5" fill={P.borderLight} />
            <EngineeringLabel x={kx + 10} y={194} anchor="middle" fill={P.textDark} fontSize={7.5} weight={700}>
              K
            </EngineeringLabel>
          </g>
        ))}

        {/* ============ ROW 4: FIELD TERMINATION (TB) ============ */}
        <rect x="136" y="218" width="186" height="16" fill={P.techBg} stroke={P.graphite} strokeWidth="1.1" />
        {Array.from({ length: 14 }, (_, i) => 136 + i * 13.2).map((tx, idx) => (
          <g key={`tb-${idx}`}>
            {idx > 0 && (
              <line x1={tx} y1="218" x2={tx} y2="234" stroke={P.borderLight} strokeWidth="0.8" />
            )}
            <circle cx={tx + 6.6} cy="222.5" r="1.4" fill={P.textMutedLight} />
            <circle cx={tx + 6.6} cy="229.5" r="1.4" fill={P.textMutedLight} />
          </g>
        ))}
        <EngineeringLabel x={316} y={244} anchor="end" fill={P.textDark} fontSize={7} weight={700}>
          TB
        </EngineeringLabel>

        {/* Bottom cable entry gland plate */}
        <rect
          x="124"
          y="244"
          width="172"
          height="10"
          fill="#EBF2EF"
          stroke={P.borderLight}
          strokeWidth="0.9"
          strokeDasharray="3 2"
        />
        {[144, 168, 192, 216, 240, 264, 282].map((gx) => (
          <circle key={`g-${gx}`} cx={gx} cy="249" r="2.2" fill={P.white} stroke={P.textMutedLight} strokeWidth="0.9" />
        ))}
      </EquipmentFrame>

      {/* ============ LEFT CALLOUTS ============ */}
      <EngineeringLabel x={84} y={82} anchor="end" fill={P.textMutedLight} fontSize={6.8} weight={600}>
        FRONT
      </EngineeringLabel>
      <EngineeringLabel x={84} y={92} anchor="end" fill={P.textMutedLight} fontSize={6.8} weight={600}>
        VIEW
      </EngineeringLabel>

      {/* Bottom cable entry note */}
      <EngineeringLabel x={229} y={276} anchor="middle" fill={P.textMutedLight} fontSize={6.6} weight={600} letterSpacing="0.05em">
        CABLE ENTRY AREA
      </EngineeringLabel>

      {/* ============ RIGHT ZONE CALLOUTS ============ */}
      {[
        { y: 79, label: 'POWER', sub: 'QF / PSU', highlight: false },
        { y: 134, label: 'CONTROL', sub: 'PLC / I/O', highlight: true },
        { y: 186, label: 'INTERFACE', sub: 'RELAY K', highlight: false },
        { y: 226, label: 'TERMINAL', sub: 'FIELD TB', highlight: false },
      ].map((zone) => (
        <g key={zone.label}>
          <line
            x1="362"
            y1={zone.y}
            x2="380"
            y2={zone.y}
            stroke={zone.highlight ? P.engineeringGreen : P.borderLight}
            strokeWidth={zone.highlight ? 1.4 : 1}
          />
          <circle
            cx="362"
            cy={zone.y}
            r="2"
            fill={zone.highlight ? P.engineeringGreen : P.borderLight}
          />
          <EngineeringLabel
            x={386}
            y={zone.y - 1}
            fill={zone.highlight ? P.deepForest : P.textDark}
            fontSize={7.6}
            weight={700}
            letterSpacing="0.05em"
          >
            {zone.label}
          </EngineeringLabel>
          <EngineeringLabel
            x={386}
            y={zone.y + 9}
            fill={zone.highlight ? P.engineeringGreen : P.textMutedLight}
            fontSize={6.8}
            weight={600}
          >
            {zone.sub}
          </EngineeringLabel>
        </g>
      ))}
    </DiagramSvgShell>
  );
}
