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

const PROBE_SIGNAL_DASH = '8 3 2 3';
const DIGITAL_DATA_DASH = '4 3';

export function EnvironmentalMonitoringDiagram({
  lang,
  className,
  decorative,
  detail = 'full',
}: DiagramComponentProps) {
  const title =
    lang === 'vi'
      ? 'Sơ đồ kiến trúc quan trắc môi trường CEMS / WQMS minh họa'
      : 'Illustrative CEMS / WQMS environmental monitoring architecture';
  const description =
    lang === 'vi'
      ? 'Hai nhánh đo độc lập với 3 loại đường truyền phân biệt: lấy mẫu khí thải từ ống khói vào bộ phân tích khí (nét liền), tín hiệu đầu dò nước vào bộ phân tích nước (nét chấm gạch), và dữ liệu số từ hai bộ phân tích về Data Logger và trạm giám sát (nét đứt).'
      : 'Two independent monitoring branches with three distinct line styles: stack gas sampling to a dedicated gas analyzer (solid), submerged water probe signal to a dedicated water analyzer (dash-dot), and digital data to the central Data Logger and monitoring workstation (dashed).';

  if (detail === 'compact') {
    return (
      <DiagramSvgShell
        title={title}
        description={description}
        background={P.techBg}
        frameStroke={P.borderLight}
        headerLeft="CEMS / WQMS ARCHITECTURE"
        headerRight="CONCEPTUAL DATA FLOW"
        headerColor={P.engineeringGreen}
        headerMutedColor={P.textMutedLight}
        hideHeader
        className={className}
        decorative={decorative}
      >
        <TechnicalGrid stroke={P.gridLight} opacity={0.5} step={20} />

        {/* Branch labels */}
        <EngineeringLabel x={78} y={66} anchor="middle" fill={P.deepForest} fontSize={16} weight={700} letterSpacing="0.05em">
          CEMS
        </EngineeringLabel>
        <EngineeringLabel x={402} y={66} anchor="middle" fill={P.deepForest} fontSize={16} weight={700} letterSpacing="0.05em">
          WQMS
        </EngineeringLabel>

        {/* Top Monitoring block */}
        <EquipmentFrame
          x={148}
          y={28}
          width={184}
          height={42}
          fill={P.deepForest}
          stroke={P.deepForest}
          strokeWidth={1.8}
          rx={2}
        >
          <EngineeringLabel x={240} y={54.5} anchor="middle" fill={P.mint} fontSize={15.5} weight={700} letterSpacing="0.05em">
            MONITORING
          </EngineeringLabel>
        </EquipmentFrame>

        {/* Central Data Logger block */}
        <EquipmentFrame
          x={148}
          y={98}
          width={184}
          height={46}
          fill={P.deepForest}
          stroke={P.engineeringGreen}
          strokeWidth={1.8}
          rx={2}
        >
          <rect x="149" y="99" width="182" height="4" fill={P.mint} />
          <EngineeringLabel x={240} y={128} anchor="middle" fill={P.white} fontSize={15.5} weight={700} letterSpacing="0.04em">
            DATA LOGGER
          </EngineeringLabel>
        </EquipmentFrame>

        {/* (C) Digital data uplink: DATA LOGGER -> MONITORING (dashed green) */}
        <ConnectionLine d="M240 98 V74" stroke={P.engineeringGreen} strokeWidth={2.4} dashed={DIGITAL_DATA_DASH} />
        <DirectionArrow x={240} y={70} direction="up" fill={P.engineeringGreen} size={6} />

        {/* LEFT BRANCH: CEMS (Exhaust Stack + Gas Analyzer) */}
        <path
          d="M34 256 L39 112 H59 L64 256 Z"
          fill="#E3ECE8"
          stroke={P.graphite}
          strokeWidth="1.9"
        />
        <line x1="28" y1="256" x2="70" y2="256" stroke={P.graphite} strokeWidth="2.2" />
        <line x1="38" y1="132" x2="60" y2="132" stroke={P.signatureRed} strokeWidth="2.4" />
        <circle cx="56" cy="158" r="3.5" fill={P.signatureRed} />

        {/* (A) Gas sample path (SOLID graphite) */}
        <ConnectionLine d="M56 158 H128 V189" stroke={P.graphite} strokeWidth={2.6} />
        <DirectionArrow x={128} y={193} direction="down" fill={P.graphite} size={5.8} />

        {/* Dedicated Gas Analyzer */}
        <EquipmentFrame
          x={84}
          y={194}
          width={88}
          height={52}
          fill={P.white}
          stroke={P.engineeringGreen}
          strokeWidth={1.8}
          rx={2}
          headerHeight={9}
          headerFill={P.lightMint}
        >
          <EngineeringLabel x={128} y={229} anchor="middle" fill={P.deepForest} fontSize={16} weight={700}>
            GAS
          </EngineeringLabel>
        </EquipmentFrame>

        {/* (C) Digital data: Gas Analyzer -> Data Logger (dashed green) */}
        <ConnectionLine d="M172 220 H198 V149" stroke={P.engineeringGreen} strokeWidth={2.4} dashed={DIGITAL_DATA_DASH} />
        <DirectionArrow x={198} y={145} direction="up" fill={P.engineeringGreen} size={5.8} />

        {/* RIGHT BRANCH: WQMS (Water Basin + Probe + Water Analyzer) */}
        <rect x="408" y="176" width="44" height="80" fill={P.lightMint} stroke={P.graphite} strokeWidth="1.9" />
        <path d="M408 189 Q419 184 430 189 T452 189" fill="none" stroke={P.engineeringGreen} strokeWidth="1.5" />
        <rect x="426" y="186" width="8" height="36" rx="1.2" fill={P.graphite} />
        <circle cx="430" cy="226" r="2.8" fill={P.probeSignal} />

        {/* (B) Water probe signal path (DASH-DOT probeSignal) */}
        <ConnectionLine
          d="M430 186 V158 H352 V189"
          stroke={P.probeSignal}
          strokeWidth={2.4}
          dashed={PROBE_SIGNAL_DASH}
        />
        <DirectionArrow x={352} y={193} direction="down" fill={P.probeSignal} size={5.8} />

        {/* Dedicated Water Analyzer */}
        <EquipmentFrame
          x={308}
          y={194}
          width={88}
          height={52}
          fill={P.white}
          stroke={P.probeSignal}
          strokeWidth={1.8}
          rx={2}
          headerHeight={9}
          headerFill="#D3E4E9"
        >
          <EngineeringLabel x={352} y={229} anchor="middle" fill={P.deepForest} fontSize={15.5} weight={700}>
            WATER
          </EngineeringLabel>
        </EquipmentFrame>

        {/* (C) Digital data: Water Analyzer -> Data Logger (dashed green) */}
        <ConnectionLine d="M308 220 H282 V149" stroke={P.engineeringGreen} strokeWidth={2.4} dashed={DIGITAL_DATA_DASH} />
        <DirectionArrow x={282} y={145} direction="up" fill={P.engineeringGreen} size={5.8} />
      </DiagramSvgShell>
    );
  }

  return (
    <DiagramSvgShell
      title={title}
      description={description}
      background={P.techBg}
      frameStroke={P.borderLight}
      headerLeft="CEMS / WQMS ARCHITECTURE"
      headerRight="CONCEPTUAL DATA FLOW"
      headerColor={P.engineeringGreen}
      headerMutedColor={P.textMutedLight}
      className={className}
      decorative={decorative}
    >
      <TechnicalGrid stroke={P.gridLight} opacity={0.55} step={20} />

      {/* Subtle branch divider zones */}
      <rect x="26" y="102" width="132" height="148" rx="2" fill={P.white} fillOpacity="0.55" stroke={P.borderLight} strokeWidth="0.9" strokeDasharray="3 3" />
      <rect x="322" y="102" width="132" height="148" rx="2" fill={P.white} fillOpacity="0.55" stroke={P.borderLight} strokeWidth="0.9" strokeDasharray="3 3" />

      {/* ============ UPPER MONITORING LAYER ============ */}
      <EquipmentFrame
        x={168}
        y={40}
        width={144}
        height={56}
        fill={P.white}
        stroke={P.deepForest}
        strokeWidth={1.6}
        rx={2}
        headerHeight={16}
        headerFill={P.deepForest}
      >
        <EngineeringLabel x={240} y={51} anchor="middle" fill={P.mint} fontSize={7.2} weight={700} letterSpacing="0.06em">
          MONITORING
        </EngineeringLabel>
        <line x1="180" y1="84" x2="300" y2="84" stroke={P.borderLight} strokeWidth="0.9" />
        <line x1="180" y1="62" x2="180" y2="84" stroke={P.borderLight} strokeWidth="0.9" />
        <polyline points="184,78 202,72 220,76 238,67 256,71 274,64 294,68" fill="none" stroke={P.engineeringGreen} strokeWidth="1.6" />
        <polyline points="184,81 206,79 228,80 250,74 272,77 294,73" fill="none" stroke={P.mint} strokeWidth="1.3" />
      </EquipmentFrame>

      {/* ============ CENTRAL DATA LAYER ============ */}
      <EquipmentFrame
        x={176}
        y={128}
        width={128}
        height={54}
        fill={P.deepForest}
        stroke={P.engineeringGreen}
        strokeWidth={1.6}
        rx={2}
      >
        <rect x="177" y="129" width="126" height="4" fill={P.mint} />
        <EngineeringLabel x={240} y={150} anchor="middle" fill={P.white} fontSize={8.2} weight={700} letterSpacing="0.05em">
          DATA LOGGER
        </EngineeringLabel>
        <EngineeringLabel x={240} y={163} anchor="middle" fill={P.lightMint} fontSize={6.6} weight={600}>
          DATA ACQUISITION
        </EngineeringLabel>
        <ConnectionNode cx={176} cy={156} r={2.8} fill={P.mint} />
        <ConnectionNode cx={304} cy={156} r={2.8} fill={P.mint} />
        <circle cx="240" cy="173" r="1.8" fill={P.mint} />
      </EquipmentFrame>

      {/* (C) Digital uplink: DATA LOGGER -> MONITORING (dashed green) */}
      <ConnectionLine d="M240 128 V99" stroke={P.engineeringGreen} strokeWidth={2} dashed={DIGITAL_DATA_DASH} />
      <DirectionArrow x={240} y={96} direction="up" fill={P.engineeringGreen} size={5.5} />

      {/* ============ LEFT BRANCH — CEMS (EXHAUST STACK & GAS ANALYZER) ============ */}
      <EngineeringLabel x={92} y={117} anchor="middle" fill={P.deepForest} fontSize={8.5} weight={700} letterSpacing="0.06em">
        CEMS
      </EngineeringLabel>

      {/* Industrial exhaust stack silhouette */}
      <path
        d="M42 228 L46 130 H64 L68 228 Z"
        fill="#E3ECE8"
        stroke={P.graphite}
        strokeWidth="1.6"
      />
      <line x1="36" y1="228" x2="74" y2="228" stroke={P.graphite} strokeWidth="2" />
      <line x1="45" y1="150" x2="65" y2="150" stroke={P.signatureRed} strokeWidth="2" />
      <path d="M51 124 Q55 117 61 119" fill="none" stroke={P.textMutedLight} strokeWidth="1" strokeOpacity="0.65" />
      <path d="M56 116 Q63 110 70 112" fill="none" stroke={P.textMutedLight} strokeWidth="0.9" strokeOpacity="0.5" />

      {/* (A) Physical gas sampling line: Stack -> Gas Analyzer (SOLID graphite) */}
      <circle cx="58" cy="184" r="3" fill={P.signatureRed} />
      <ConnectionLine d="M58 184 H118 V193" stroke={P.graphite} strokeWidth={2.2} />
      <DirectionArrow x={118} y={196} direction="down" fill={P.graphite} size={4.8} />
      <EngineeringLabel x={115} y={178} anchor="middle" fill={P.graphite} fontSize={5.8} weight={700}>
        GAS
      </EngineeringLabel>

      {/* Dedicated Gas Analyzer */}
      <EquipmentFrame
        x={80}
        y={196}
        width={70}
        height={40}
        fill={P.white}
        stroke={P.engineeringGreen}
        strokeWidth={1.4}
        rx={2}
        headerHeight={13}
        headerFill={P.lightMint}
      >
        <EngineeringLabel x={115} y={205.5} anchor="middle" fill={P.deepForest} fontSize={6.2} weight={700}>
          GAS
        </EngineeringLabel>
        <EngineeringLabel x={115} y={221} anchor="middle" fill={P.textDark} fontSize={6.8} weight={700}>
          ANALYZER
        </EngineeringLabel>
        <line x1="92" y1="229" x2="138" y2="229" stroke={P.borderLight} strokeWidth="1" />
      </EquipmentFrame>

      {/* (C) Digital transmission: Gas Analyzer -> Data Logger (dashed green) */}
      <ConnectionLine d="M150 216 H162 V156 H173" stroke={P.engineeringGreen} strokeWidth={2} dashed={DIGITAL_DATA_DASH} />
      <DirectionArrow x={175} y={156} direction="right" fill={P.engineeringGreen} size={5} />

      {/* ============ RIGHT BRANCH — WQMS (WATER CHANNEL & WATER ANALYZER) ============ */}
      <EngineeringLabel x={388} y={117} anchor="middle" fill={P.deepForest} fontSize={8.5} weight={700} letterSpacing="0.06em">
        WQMS
      </EngineeringLabel>

      {/* Water treatment basin / channel cross section */}
      <rect x="406" y="176" width="38" height="52" fill={P.lightMint} stroke={P.graphite} strokeWidth="1.6" />
      <line x1="406" y1="176" x2="444" y2="176" stroke={P.engineeringGreen} strokeWidth="1.2" />
      <path d="M406 186 Q415 182 425 186 T444 186" fill="none" stroke={P.engineeringGreen} strokeWidth="1.2" />
      <path d="M408 202 Q417 199 426 202 T442 202" fill="none" stroke={P.engineeringGreen} strokeOpacity="0.45" strokeWidth="1" />

      {/* Submerged water probe */}
      <rect x="422" y="182" width="6" height="28" rx="1" fill={P.graphite} />
      <circle cx="425" cy="212" r="2.2" fill={P.probeSignal} />

      {/* (B) Water probe signal line: Submerged probe -> Water Analyzer (DASH-DOT probeSignal) */}
      <ConnectionLine
        d="M425 182 V166 H365 V193"
        stroke={P.probeSignal}
        strokeWidth={2}
        dashed={PROBE_SIGNAL_DASH}
      />
      <DirectionArrow x={365} y={196} direction="down" fill={P.probeSignal} size={4.8} />
      <EngineeringLabel x={395} y={160} anchor="middle" fill={P.probeSignal} fontSize={5.8} weight={700}>
        PROBE
      </EngineeringLabel>

      {/* Dedicated Water Analyzer */}
      <EquipmentFrame
        x={330}
        y={196}
        width={70}
        height={40}
        fill={P.white}
        stroke={P.probeSignal}
        strokeWidth={1.4}
        rx={2}
        headerHeight={13}
        headerFill="#D3E4E9"
      >
        <EngineeringLabel x={365} y={205.5} anchor="middle" fill={P.deepForest} fontSize={6.2} weight={700}>
          WATER
        </EngineeringLabel>
        <EngineeringLabel x={365} y={221} anchor="middle" fill={P.textDark} fontSize={6.8} weight={700}>
          ANALYZER
        </EngineeringLabel>
        <line x1="342" y1="229" x2="388" y2="229" stroke={P.borderLight} strokeWidth="1" />
      </EquipmentFrame>

      {/* (C) Digital transmission: Water Analyzer -> Data Logger (dashed green) */}
      <ConnectionLine d="M330 216 H318 V156 H307" stroke={P.engineeringGreen} strokeWidth={2} dashed={DIGITAL_DATA_DASH} />
      <DirectionArrow x={305} y={156} direction="left" fill={P.engineeringGreen} size={5} />

      {/* ============ BOTTOM LEGEND (3 DISTINCT LINE TYPES) ============ */}
      <line x1="26" y1="262" x2="454" y2="262" stroke={P.borderLight} strokeWidth="0.8" />

      <line x1="26" y1="274" x2="48" y2="274" stroke={P.graphite} strokeWidth="2.2" />
      <EngineeringLabel x={53} y={276.5} fill={P.textDark} fontSize={6.4} weight={700}>
        GAS SAMPLE
      </EngineeringLabel>

      <line x1="112" y1="274" x2="138" y2="274" stroke={P.probeSignal} strokeWidth="2" strokeDasharray={PROBE_SIGNAL_DASH} />
      <EngineeringLabel x={143} y={276.5} fill={P.probeSignal} fontSize={6.4} weight={700}>
        PROBE SIGNAL
      </EngineeringLabel>

      <line x1="212" y1="274" x2="234" y2="274" stroke={P.engineeringGreen} strokeWidth="2" strokeDasharray={DIGITAL_DATA_DASH} />
      <EngineeringLabel x={239} y={276.5} fill={P.engineeringGreen} fontSize={6.4} weight={700}>
        DIGITAL DATA
      </EngineeringLabel>

      <EngineeringLabel x={454} y={276.5} anchor="end" fill={P.textMutedLight} fontSize={6.2} weight={500}>
        INDEPENDENT · NO THRESHOLDS
      </EngineeringLabel>
    </DiagramSvgShell>
  );
}
