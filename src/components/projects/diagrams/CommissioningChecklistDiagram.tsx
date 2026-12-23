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

const CHECKLIST_ITEMS = [
  { label: 'TAG CHECK', compactLabel: 'TAG', accentRed: false },
  { label: 'SIGNAL', compactLabel: 'SIGNAL', accentRed: false },
  { label: 'SCALING', compactLabel: 'SCALING', accentRed: false },
  { label: 'HMI', compactLabel: 'HMI', accentRed: false },
  { label: 'ALARM', compactLabel: 'ALARM', accentRed: true },
] as const;

export function CommissioningChecklistDiagram({
  lang,
  className,
  decorative,
  detail = 'full',
}: DiagramComponentProps) {
  const title =
    lang === 'vi'
      ? 'Sơ đồ quy trình kiểm tra vòng đo và biểu mẫu Loop Check'
      : 'Illustrative signal verification workflow and blank Loop Check sheet';
  const description =
    lang === 'vi'
      ? 'Bên trái thể hiện chuỗi kiểm tra từ thiết bị hiện trường, tín hiệu, đầu vào PLC đến hiển thị HMI. Bên phải là biểu mẫu LOOP CHECK trống gồm các hạng mục TAG CHECK, SIGNAL, SCALING, HMI và ALARM (chưa có kết quả nghiệm thu hay chữ ký).'
      : 'Left side illustrates the verification chain from field instrument and signal reference through PLC input to HMI indication. Right side shows a blank LOOP CHECK template with TAG CHECK, SIGNAL, SCALING, HMI, and ALARM rows (no fabricated checkmarks or signatures).';

  if (detail === 'compact') {
    return (
      <DiagramSvgShell
        title={title}
        description={description}
        background={P.deepForest}
        frameStroke={P.borderDark}
        headerLeft="COMMISSIONING METHOD"
        headerRight="BLANK TEMPLATE"
        headerColor={P.mint}
        headerMutedColor={P.textMutedDark}
        hideHeader
        className={className}
        decorative={decorative}
      >
        <TechnicalGrid stroke={P.gridDark} opacity={0.075} step={20} />

        {/* Left compact verification chain: PT -> PLC -> HMI */}
        <circle cx="96" cy="68" r="26" fill={P.deepForestSurface} stroke={P.mint} strokeWidth="2" />
        <EngineeringLabel x={96} y={73.5} anchor="middle" fill={P.white} fontSize={16} weight={700}>
          PT
        </EngineeringLabel>

        <ConnectionLine d="M96 94 V120" stroke={P.mint} strokeWidth={2.4} />
        <DirectionArrow x={96} y={124} direction="down" fill={P.mint} size={6} />

        <EquipmentFrame x={46} y={126} width={100} height={44} fill={P.deepForestSurface} stroke={P.lightMint} strokeWidth={1.7} rx={2}>
          <EngineeringLabel x={96} y={153.5} anchor="middle" fill={P.white} fontSize={16} weight={700}>
            PLC
          </EngineeringLabel>
        </EquipmentFrame>

        <ConnectionLine d="M96 170 V196" stroke={P.mint} strokeWidth={2.4} />
        <DirectionArrow x={96} y={200} direction="down" fill={P.mint} size={6} />

        <EquipmentFrame x={46} y={202} width={100} height={44} fill={P.deepForestSurface} stroke={P.lightMint} strokeWidth={1.7} rx={2}>
          <EngineeringLabel x={96} y={229.5} anchor="middle" fill={P.white} fontSize={16} weight={700}>
            HMI
          </EngineeringLabel>
        </EquipmentFrame>

        {/* Correlation dashed links */}
        <ConnectionLine d="M146 148 H182" stroke={P.mint} strokeWidth={1.4} dashed="4 3" opacity={0.8} />
        <ConnectionLine d="M146 224 H182" stroke={P.mint} strokeWidth={1.4} dashed="4 3" opacity={0.8} />
        <ConnectionNode cx={146} cy={148} r={2.6} fill={P.mint} />
        <ConnectionNode cx={146} cy={224} r={2.6} fill={P.mint} />

        {/* Right bold white blank LOOP CHECK sheet */}
        <EquipmentFrame
          x={182}
          y={28}
          width={266}
          height={244}
          fill={P.white}
          stroke={P.mint}
          strokeWidth={1.8}
          rx={2}
        >
          <rect x="183" y="29" width="264" height="46" fill={P.techBg} />
          <rect x="183" y="29" width="5" height="46" fill={P.engineeringGreen} />
          <EngineeringLabel x={200} y={59} fill={P.deepForest} fontSize={18} weight={700} letterSpacing="0.05em">
            LOOP CHECK
          </EngineeringLabel>
          <line x1="182" y1="75" x2="448" y2="75" stroke={P.borderLight} strokeWidth="1.2" />

          {/* Blank checklist rows */}
          {CHECKLIST_ITEMS.map((item, idx) => {
            const ry = 76 + idx * 38;
            return (
              <g key={item.compactLabel}>
                {idx > 0 && (
                  <line
                    x1="196"
                    y1={ry}
                    x2="434"
                    y2={ry}
                    stroke={P.borderLight}
                    strokeOpacity="0.7"
                    strokeWidth="0.9"
                  />
                )}
                {item.accentRed && (
                  <rect x="196" y={ry + 12} width="4" height="14" fill={P.signatureRed} />
                )}
                <EngineeringLabel
                  x={item.accentRed ? 208 : 200}
                  y={ry + 25}
                  fill={P.textDark}
                  fontSize={16}
                  weight={700}
                  letterSpacing="0.04em"
                >
                  {item.compactLabel}
                </EngineeringLabel>
                {/* Blank outlined checkbox (no checkmarks, no results) */}
                <rect
                  x="408"
                  y={ry + 10}
                  width="18"
                  height="18"
                  rx="2"
                  fill={P.white}
                  stroke={P.textMutedLight}
                  strokeWidth="1.6"
                />
              </g>
            );
          })}
        </EquipmentFrame>
      </DiagramSvgShell>
    );
  }

  return (
    <DiagramSvgShell
      title={title}
      description={description}
      background={P.deepForest}
      frameStroke={P.borderDark}
      headerLeft="COMMISSIONING METHOD"
      headerRight="BLANK TEMPLATE"
      headerColor={P.mint}
      headerMutedColor={P.textMutedDark}
      className={className}
      decorative={decorative}
    >
      <TechnicalGrid stroke={P.gridDark} opacity={0.075} step={20} />

      {/* ============ LEFT: SIGNAL VERIFICATION WORKFLOW ============ */}
      <EngineeringLabel x={118} y={54} anchor="middle" fill={P.textMutedDark} fontSize={7} weight={700} letterSpacing="0.08em">
        VERIFICATION PATH
      </EngineeringLabel>

      {/* Stage 1: Field Instrument */}
      <g>
        <circle cx="52" cy="84" r="14" fill={P.deepForestSurface} stroke={P.mint} strokeWidth="1.6" />
        <line x1="38" y1="84" x2="66" y2="84" stroke={P.mint} strokeWidth="0.9" />
        <EngineeringLabel x={52} y={80.5} anchor="middle" fill={P.white} fontSize={7.2} weight={700}>
          PT
        </EngineeringLabel>
        <line x1="66" y1="84" x2="80" y2="84" stroke={P.mint} strokeWidth="1.6" />
        <EquipmentFrame x={80} y={66} width={118} height={36} fill={P.deepForestSurface} stroke={P.lightMint} strokeWidth={1.4} rx={2}>
          <EngineeringLabel x={139} y={82} anchor="middle" fill={P.white} fontSize={8.2} weight={700} letterSpacing="0.04em">
            INSTRUMENT
          </EngineeringLabel>
          <EngineeringLabel x={139} y={94} anchor="middle" fill={P.textMutedDark} fontSize={6.3} weight={600}>
            FIELD SOURCE
          </EngineeringLabel>
        </EquipmentFrame>
      </g>

      <ConnectionLine d="M139 102 V118" stroke={P.mint} strokeWidth={2} />
      <DirectionArrow x={139} y={118} direction="down" fill={P.mint} size={5} />

      {/* Stage 2: Signal Reference */}
      <EquipmentFrame x={80} y={118} width={118} height={36} fill={P.deepForestSurface} stroke={P.mint} strokeWidth={1.4} rx={2}>
        <line x1="94" y1="138" x2="124" y2="138" stroke={P.mint} strokeWidth="1.6" />
        <circle cx="109" cy="138" r="2.2" fill={P.mint} />
        <EngineeringLabel x={156} y={134} anchor="middle" fill={P.mint} fontSize={7.8} weight={700}>
          SIGNAL
        </EngineeringLabel>
        <EngineeringLabel x={156} y={146} anchor="middle" fill={P.textMutedDark} fontSize={6.2} weight={600}>
          4–20 mA REF
        </EngineeringLabel>
      </EquipmentFrame>

      <ConnectionLine d="M139 154 V170" stroke={P.mint} strokeWidth={2} />
      <DirectionArrow x={139} y={170} direction="down" fill={P.mint} size={5} />

      {/* Stage 3: PLC Input */}
      <EquipmentFrame x={80} y={170} width={118} height={36} fill={P.deepForestSurface} stroke={P.lightMint} strokeWidth={1.4} rx={2}>
        <rect x="88" y="177" width="22" height="22" fill={P.deepForest} stroke={P.mint} strokeWidth="1" />
        <EngineeringLabel x={99} y={191} anchor="middle" fill={P.mint} fontSize={6.8} weight={700}>
          AI
        </EngineeringLabel>
        <EngineeringLabel x={152} y={186} anchor="middle" fill={P.white} fontSize={8} weight={700}>
          PLC INPUT
        </EngineeringLabel>
        <EngineeringLabel x={152} y={198} anchor="middle" fill={P.textMutedDark} fontSize={6.2} weight={600}>
          RAW &amp; SCALING
        </EngineeringLabel>
      </EquipmentFrame>

      <ConnectionLine d="M139 206 V222" stroke={P.mint} strokeWidth={2} />
      <DirectionArrow x={139} y={222} direction="down" fill={P.mint} size={5} />

      {/* Stage 4: HMI Indication */}
      <EquipmentFrame x={80} y={222} width={118} height={38} fill={P.deepForestSurface} stroke={P.lightMint} strokeWidth={1.4} rx={2}>
        <rect x="88" y="230" width="28" height="22" fill={P.deepForest} stroke={P.borderDark} strokeWidth="1" />
        <rect x="92" y="241" width="20" height="4" fill={P.engineeringGreen} />
        <rect x="92" y="241" width="11" height="4" fill={P.mint} />
        <EngineeringLabel x={155} y={239} anchor="middle" fill={P.white} fontSize={8} weight={700}>
          HMI VIEW
        </EngineeringLabel>
        <EngineeringLabel x={155} y={251} anchor="middle" fill={P.textMutedDark} fontSize={6.2} weight={600}>
          DISPLAY &amp; ALARM
        </EngineeringLabel>
      </EquipmentFrame>

      {/* Subtle dotted correlation lines linking workflow to checklist */}
      <ConnectionLine d="M198 136 H236" stroke={P.mint} strokeWidth={1.1} dashed="3 3" opacity={0.7} />
      <ConnectionLine d="M198 188 H236" stroke={P.mint} strokeWidth={1.1} dashed="3 3" opacity={0.7} />
      <ConnectionLine d="M198 240 H236" stroke={P.mint} strokeWidth={1.1} dashed="3 3" opacity={0.7} />
      <ConnectionNode cx={198} cy={136} r={2} fill={P.mint} />
      <ConnectionNode cx={198} cy={188} r={2} fill={P.mint} />
      <ConnectionNode cx={198} cy={240} r={2} fill={P.mint} />

      {/* ============ RIGHT: BLANK ENGINEERING TEST SHEET (LOOP CHECK) ============ */}
      <EquipmentFrame
        x={236}
        y={44}
        width={216}
        height={220}
        fill={P.white}
        stroke={P.mint}
        strokeWidth={1.6}
        rx={2}
      >
        <rect x="237" y="45" width="214" height="36" fill={P.techBg} />
        <rect x="237" y="45" width="4" height="36" fill={P.engineeringGreen} />
        <EngineeringLabel x={250} y={62} fill={P.deepForest} fontSize={12} weight={700} letterSpacing="0.06em">
          LOOP CHECK
        </EngineeringLabel>
        <EngineeringLabel x={250} y={74} fill={P.textMutedLight} fontSize={6.6} weight={600} letterSpacing="0.05em">
          TEST SHEET TEMPLATE
        </EngineeringLabel>
        <EngineeringLabel x={440} y={63} anchor="end" fill={P.engineeringGreen} fontSize={6.8} weight={700}>
          STATUS: BLANK
        </EngineeringLabel>
        <line x1="236" y1="81" x2="452" y2="81" stroke={P.borderLight} strokeWidth="1" />

        <EngineeringLabel x={252} y={96} fill={P.textMutedLight} fontSize={6.6} weight={700} letterSpacing="0.06em">
          VERIFICATION ITEM
        </EngineeringLabel>
        <EngineeringLabel x={436} y={96} anchor="end" fill={P.textMutedLight} fontSize={6.6} weight={700} letterSpacing="0.06em">
          CHECK
        </EngineeringLabel>
        <line x1="248" y1="102" x2="440" y2="102" stroke={P.borderLight} strokeWidth="0.9" />

        {CHECKLIST_ITEMS.map((item, idx) => {
          const ry = 102 + idx * 28;
          return (
            <g key={item.label}>
              {idx > 0 && (
                <line
                  x1="248"
                  y1={ry}
                  x2="440"
                  y2={ry}
                  stroke={P.borderLight}
                  strokeOpacity="0.6"
                  strokeWidth="0.7"
                />
              )}
              {item.accentRed && (
                <rect x="249" y={ry + 11} width="3" height="6" fill={P.signatureRed} />
              )}
              <EngineeringLabel
                x={item.accentRed ? 257 : 252}
                y={ry + 17.5}
                fill={P.textDark}
                fontSize={8.8}
                weight={700}
                letterSpacing="0.04em"
              >
                {item.label}
              </EngineeringLabel>
              <line
                x1="366"
                y1={ry + 14.5}
                x2="404"
                y2={ry + 14.5}
                stroke={P.borderLight}
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              <rect
                x="418"
                y={ry + 7.5}
                width="14"
                height="14"
                rx="1.5"
                fill={P.white}
                stroke={P.textMutedLight}
                strokeWidth="1.3"
              />
            </g>
          );
        })}

        <line x1="248" y1="244" x2="440" y2="244" stroke={P.borderLight} strokeWidth="0.8" />
        <EngineeringLabel x={344} y={256} anchor="middle" fill={P.textMutedLight} fontSize={6.2} weight={600} letterSpacing="0.04em">
          ILLUSTRATIVE CHECKLIST — NO SIGN-OFF RECORDED
        </EngineeringLabel>
      </EquipmentFrame>
    </DiagramSvgShell>
  );
}
