import React from 'react';
import type { Lang, ServiceSlug } from '../../services/types';

interface ServiceDiagramProps {
  slug: ServiceSlug;
  lang: Lang;
}

function DiagramFrame({
  title,
  sheet,
  discipline,
  ariaLabel,
  children,
}: {
  title: string;
  sheet: string;
  discipline: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const uid = title.replace(/[^a-z0-9]/gi, '').slice(0, 8);
  const gridId = `hlGrid_${uid}`;
  const arrowId = `hlArr_${uid}`;

  return (
    <svg
      viewBox="0 0 600 420"
      className="w-full h-auto block"
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#55E6C1"
            strokeOpacity="0.08"
            strokeWidth="0.75"
          />
        </pattern>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#55E6C1" />
        </marker>
      </defs>

      <rect x="0" y="0" width="600" height="420" fill="#0E1918" rx="4" />
      <rect x="0" y="0" width="600" height="420" fill={`url(#${gridId})`} rx="4" />
      <rect
        x="10"
        y="10"
        width="580"
        height="400"
        fill="none"
        stroke="#55E6C1"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <path
        d="M10 34 H18 M10 386 H18 M590 34 H582 M590 386 H582"
        stroke="#55E6C1"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <text
        x="24"
        y="29"
        fill="#55E6C1"
        fillOpacity="0.8"
        fontSize="9"
        fontFamily="'JetBrains Mono', monospace"
        letterSpacing="0.07em"
      >
        {title}
      </text>
      <text
        x="576"
        y="29"
        textAnchor="end"
        fill="#94A3B8"
        fontSize="9"
        fontFamily="'JetBrains Mono', monospace"
      >
        {sheet}
      </text>

      {children}

      <g transform="translate(24,352)">
        <rect
          width="552"
          height="44"
          fill="#0B1312"
          stroke="#55E6C1"
          strokeOpacity="0.3"
          strokeWidth="0.9"
        />
        <line x1="296" y1="0" x2="296" y2="44" stroke="#55E6C1" strokeOpacity="0.25" strokeWidth="0.9" />
        <line x1="440" y1="0" x2="440" y2="44" stroke="#55E6C1" strokeOpacity="0.25" strokeWidth="0.9" />
        <text x="12" y="17" fill="#94A3B8" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">
          DISCIPLINE
        </text>
        <text x="12" y="33" fill="#F5F8F7" fontSize="9.5" fontWeight="600" fontFamily="'Inter', sans-serif">
          {discipline}
        </text>
        <text x="308" y="17" fill="#94A3B8" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">
          PREPARED BY
        </text>
        <text x="308" y="33" fill="#55E6C1" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
          HAILAM E&amp;C
        </text>
        <text x="452" y="17" fill="#94A3B8" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">
          STATUS
        </text>
        <text x="452" y="33" fill="#E2E8F0" fontSize="9" fontWeight="600" fontFamily="'JetBrains Mono', monospace">
          ILLUSTRATIVE
        </text>
      </g>
    </svg>
  );
}

function NodeBox({
  x,
  y,
  w,
  h,
  label,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect width={w} height={h} rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
      <rect width={w} height="22" rx="4" fill="#124E40" />
      <rect y="18" width={w} height="4" fill="#124E40" />
      <text x="10" y="14.5" fill="#F5F8F7" fontSize="9" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
        {label}
      </text>
      {children}
    </g>
  );
}

function ArrowLine({ x1, y1, x2, y2, dashed = false }: { x1: number; y1: number; x2: number; y2: number; dashed?: boolean }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const isHoriz = Math.abs(dx) >= Math.abs(dy);
  const head = isHoriz
    ? dx >= 0
      ? `${x2},${y2} ${x2 - 7},${y2 - 3.5} ${x2 - 7},${y2 + 3.5}`
      : `${x2},${y2} ${x2 + 7},${y2 - 3.5} ${x2 + 7},${y2 + 3.5}`
    : `${x2},${y2} ${x2 - 3.5},${y2 - 7} ${x2 + 3.5},${y2 - 7}`;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#55E6C1"
        strokeWidth="1.5"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <polygon points={head} fill="#55E6C1" />
    </g>
  );
}

export function ServiceHeroDiagram({ slug, lang }: ServiceDiagramProps) {
  if (slug === 'instrumentation-control') {
    const aria =
      lang === 'vi'
        ? 'Sơ đồ vòng đo minh họa: Đường ống công nghệ đến PT-101, Hộp đấu nối, Tủ Marshalling, PLC/DCS và HMI'
        : 'Illustrative signal loop: Process Pipe to PT-101, Junction Box, Marshalling Cabinet, PLC/DCS and HMI';
    return (
      <DiagramFrame
        title="I&amp;C SIGNAL LOOP · PT-101 ILLUSTRATIVE"
        sheet="SHEET 01 / 01"
        discipline="Instrumentation &amp; Control (I&amp;C)"
        ariaLabel={aria}
      >
        <ArrowLine x1={186} y1={112} x2={218} y2={112} />
        <ArrowLine x1={382} y1={112} x2={414} y2={112} />
        <path d="M496 168 L496 192 L105 192 L105 216" fill="none" stroke="#55E6C1" strokeWidth="1.4" strokeDasharray="4 3" />
        <polygon points="105,218 101.5,210 108.5,210" fill="#55E6C1" />
        <ArrowLine x1={186} y1={274} x2={218} y2={274} />
        <ArrowLine x1={382} y1={274} x2={414} y2={274} />

        <NodeBox x={24} y={56} w={162} h={112} label="01 · PROCESS PIPE">
          <rect x="16" y="54" width="130" height="22" rx="2" fill="#0E1918" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="16" y1="65" x2="146" y2="65" stroke="#55E6C1" strokeOpacity="0.4" strokeDasharray="6 4" />
          <polygon points="78,61 90,65 78,69" fill="#55E6C1" />
          <text x="16" y="45" fill="#94A3B8" fontSize="7" fontFamily="'JetBrains Mono', monospace">PROCESS WATER</text>
          <text x="16" y="96" fill="#CBD5E1" fontSize="8" fontFamily="'JetBrains Mono', monospace">0–10 bar · 5.00 bar</text>
        </NodeBox>

        <NodeBox x={220} y={56} w={162} h={112} label="02 · PT-101">
          <circle cx="81" cy="56" r="22" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.5" />
          <line x1="59" y1="56" x2="103" y2="56" stroke="#55E6C1" strokeWidth="0.9" />
          <text x="81" y="52" textAnchor="middle" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">PT</text>
          <text x="81" y="65" textAnchor="middle" fill="#55E6C1" fontSize="8.5" fontFamily="'JetBrains Mono', monospace">101</text>
          <text x="81" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontFamily="'JetBrains Mono', monospace">4–20 mA · 12.00 mA</text>
        </NodeBox>

        <NodeBox x={416} y={56} w={160} h={112} label="03 · JUNCTION BOX">
          <rect x="20" y="36" width="120" height="46" fill="#0E1918" stroke="#64748B" strokeWidth="1" />
          <circle cx="48" cy="52" r="3" fill="#55E6C1" />
          <circle cx="80" cy="52" r="3" fill="#55E6C1" />
          <circle cx="112" cy="52" r="3" fill="#087F65" />
          <line x1="48" y1="55" x2="48" y2="74" stroke="#55E6C1" strokeWidth="1.2" />
          <line x1="80" y1="55" x2="80" y2="74" stroke="#55E6C1" strokeWidth="1.2" />
          <line x1="112" y1="55" x2="112" y2="74" stroke="#64748B" strokeWidth="1.2" />
          <text x="80" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontFamily="'JetBrains Mono', monospace">JB-101 · TB-1 / TB-2</text>
        </NodeBox>

        <NodeBox x={24} y={218} w={162} h={112} label="04 · MARSHALLING">
          <rect x="18" y="34" width="126" height="48" fill="#0E1918" stroke="#334155" strokeWidth="1" />
          <line x1="18" y1="50" x2="144" y2="50" stroke="#334155" strokeWidth="0.9" />
          <line x1="18" y1="66" x2="144" y2="66" stroke="#334155" strokeWidth="0.9" />
          <text x="26" y="45" fill="#55E6C1" fontSize="7" fontFamily="'JetBrains Mono', monospace">SHIELD · TB-M01</text>
          <text x="26" y="61" fill="#CBD5E1" fontSize="7" fontFamily="'JetBrains Mono', monospace">ISOLATOR / FUSE</text>
          <text x="26" y="77" fill="#94A3B8" fontSize="7" fontFamily="'JetBrains Mono', monospace">24 VDC LOOP PWR</text>
          <text x="16" y="98" fill="#CBD5E1" fontSize="8" fontFamily="'Inter', sans-serif">Cross-wired terminal rack</text>
        </NodeBox>

        <NodeBox x={220} y={218} w={162} h={112} label="05 · PLC / DCS">
          <rect x="16" y="34" width="38" height="48" fill="#0E1918" stroke="#55E6C1" strokeOpacity="0.6" />
          <text x="35" y="61" textAnchor="middle" fill="#55E6C1" fontSize="8" fontWeight="700" fontFamily="'JetBrains Mono', monospace">CPU</text>
          <rect x="62" y="34" width="84" height="48" fill="#0E1918" stroke="#334155" />
          <text x="70" y="50" fill="#A7F3D0" fontSize="7" fontFamily="'JetBrains Mono', monospace">AI-01: 12.00 mA</text>
          <text x="70" y="63" fill="#E2E8F0" fontSize="7" fontFamily="'JetBrains Mono', monospace">SPAN : 50.0%</text>
          <text x="70" y="76" fill="#94A3B8" fontSize="7" fontFamily="'JetBrains Mono', monospace">PV   : 5.00 bar</text>
          <text x="16" y="98" fill="#CBD5E1" fontSize="8" fontFamily="'Inter', sans-serif">Scaling &amp; alarm logic</text>
        </NodeBox>

        <NodeBox x={416} y={218} w={160} h={112} label="06 · HMI DISPLAY">
          <rect x="18" y="34" width="124" height="48" rx="2" fill="#0B1312" stroke="#55E6C1" strokeOpacity="0.5" />
          <text x="26" y="49" fill="#94A3B8" fontSize="7" fontFamily="'JetBrains Mono', monospace">PT-101 PRESSURE</text>
          <text x="26" y="69" fill="#55E6C1" fontSize="14" fontWeight="700" fontFamily="'JetBrains Mono', monospace">5.00 bar</text>
          <rect x="108" y="58" width="24" height="12" rx="1" fill="#124E40" />
          <text x="120" y="67" textAnchor="middle" fill="#A7F3D0" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">50%</text>
          <text x="16" y="98" fill="#CBD5E1" fontSize="8" fontFamily="'Inter', sans-serif">Operator readout &amp; trend</text>
        </NodeBox>
      </DiagramFrame>
    );
  }

  if (slug === 'industrial-automation') {
    const aria =
      lang === 'vi'
        ? 'Sơ đồ tự động hóa minh họa: Thiết bị trường đến Remote I/O, PLC, Mạng công nghiệp và SCADA/Historian'
        : 'Illustrative automation architecture: Field Instruments to Remote I/O, PLC, Industrial Network and SCADA/Historian';
    return (
      <DiagramFrame
        title="AUTOMATION ARCHITECTURE · ILLUSTRATIVE"
        sheet="SHEET 01 / 01"
        discipline="PLC / HMI / SCADA &amp; Networks"
        ariaLabel={aria}
      >
        <ArrowLine x1={194} y1={126} x2={218} y2={126} />
        <ArrowLine x1={382} y1={126} x2={406} y2={126} />
        <path d="M491 196 L491 214 L152 214 L152 228" fill="none" stroke="#55E6C1" strokeWidth="1.4" />
        <polygon points="152,232 148.5,224 155.5,224" fill="#55E6C1" />
        <ArrowLine x1={280} y1={280} x2={318} y2={280} />

        <NodeBox x={24} y={58} w={170} h={138} label="01 · FIELD INSTRUMENTS">
          <g fontFamily="'JetBrains Mono', monospace" fontSize="7.5">
            <rect x="14" y="34" width="142" height="22" fill="#0E1918" stroke="#334155" />
            <text x="22" y="48" fill="#55E6C1">P-101</text>
            <text x="64" y="48" fill="#E2E8F0">RUN / TRIP / Hz</text>
            <rect x="14" y="62" width="142" height="22" fill="#0E1918" stroke="#334155" />
            <text x="22" y="76" fill="#55E6C1">PT-101</text>
            <text x="64" y="76" fill="#E2E8F0">4–20 mA Pressure</text>
            <rect x="14" y="90" width="142" height="22" fill="#0E1918" stroke="#334155" />
            <text x="22" y="104" fill="#55E6C1">VFD-01</text>
            <text x="64" y="104" fill="#E2E8F0">Speed / Fault</text>
          </g>
          <text x="14" y="128" fill="#94A3B8" fontSize="7.8" fontFamily="'Inter', sans-serif">Sensors, drives &amp; actuators</text>
        </NodeBox>

        <NodeBox x={220} y={58} w={162} h={138} label="02 · REMOTE I/O">
          <rect x="14" y="36" width="30" height="72" fill="#0E1918" stroke="#55E6C1" strokeOpacity="0.6" />
          <text x="29" y="75" textAnchor="middle" fill="#55E6C1" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">IM</text>
          <rect x="50" y="36" width="30" height="72" fill="#0E1918" stroke="#334155" />
          <text x="65" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">DI</text>
          <rect x="86" y="36" width="30" height="72" fill="#0E1918" stroke="#334155" />
          <text x="101" y="75" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">DO</text>
          <rect x="122" y="36" width="26" height="72" fill="#0E1918" stroke="#087F65" />
          <text x="135" y="75" textAnchor="middle" fill="#A7F3D0" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">AI</text>
          <text x="14" y="128" fill="#94A3B8" fontSize="7.8" fontFamily="'Inter', sans-serif">Distributed signal acquisition</text>
        </NodeBox>

        <NodeBox x={408} y={58} w={168} h={138} label="03 · PLC CONTROLLER">
          <rect x="14" y="36" width="140" height="72" fill="#0E1918" stroke="#55E6C1" strokeOpacity="0.45" />
          <text x="24" y="54" fill="#55E6C1" fontSize="7.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">SEQUENCE &amp; INTERLOCK</text>
          <line x1="24" y1="64" x2="144" y2="64" stroke="#334155" />
          <text x="24" y="79" fill="#E2E8F0" fontSize="7" fontFamily="'JetBrains Mono', monospace">MODE: AUTO / MAN</text>
          <text x="24" y="93" fill="#E2E8F0" fontSize="7" fontFamily="'JetBrains Mono', monospace">ALARM &amp; SCALING</text>
          <text x="14" y="128" fill="#94A3B8" fontSize="7.8" fontFamily="'Inter', sans-serif">Deterministic control logic</text>
        </NodeBox>

        <NodeBox x={24} y={232} w={256} h={98} label="04 · INDUSTRIAL NETWORK">
          <line x1="22" y1="54" x2="234" y2="54" stroke="#55E6C1" strokeWidth="2.2" />
          <circle cx="48" cy="54" r="5" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.5" />
          <circle cx="128" cy="54" r="5" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.5" />
          <circle cx="208" cy="54" r="5" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.5" />
          <text x="128" y="79" textAnchor="middle" fill="#CBD5E1" fontSize="7.3" fontFamily="'JetBrains Mono', monospace">
            PROFINET · Modbus TCP · EtherNet/IP · OPC UA
          </text>
        </NodeBox>

        <NodeBox x={320} y={232} w={256} h={98} label="05 · SCADA / HISTORIAN">
          <rect x="14" y="34" width="110" height="50" fill="#0B1312" stroke="#55E6C1" strokeOpacity="0.5" />
          <text x="22" y="49" fill="#94A3B8" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">P-101 TREND</text>
          <polyline points="22,74 42,66 64,68 84,56 104,59 116,52" fill="none" stroke="#55E6C1" strokeWidth="1.6" />
          <rect x="134" y="34" width="108" height="50" fill="#0B1312" stroke="#334155" />
          <text x="142" y="49" fill="#A7F3D0" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">HISTORIAN DB</text>
          <text x="142" y="63" fill="#CBD5E1" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">TAGS &amp; ALARMS</text>
          <text x="142" y="76" fill="#94A3B8" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">REPORTS</text>
        </NodeBox>
      </DiagramFrame>
    );
  }

  if (slug === 'industrial-electrical') {
    const aria =
      lang === 'vi'
        ? 'Sơ đồ phân phối điện minh họa: Nguồn điện đến MDB, MCC, Nhánh cấp động cơ và Động cơ M-101 15 kW 400 V'
        : 'Illustrative power distribution diagram: Power Source to MDB, MCC, Motor Feeder and M-101 15 kW 400 V Motor';
    return (
      <DiagramFrame
        title="LV POWER DISTRIBUTION · ILLUSTRATIVE SLD"
        sheet="SHEET 01 / 01"
        discipline="Industrial Electrical Engineering"
        ariaLabel={aria}
      >
        <ArrowLine x1={126} y1={154} x2={146} y2={154} />
        <ArrowLine x1={252} y1={154} x2={272} y2={154} />
        <ArrowLine x1={378} y1={154} x2={398} y2={154} />
        <ArrowLine x1={490} y1={154} x2={508} y2={154} />

        <NodeBox x={24} y={96} w={102} h={118} label="SOURCE">
          <circle cx="51" cy="60" r="22" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.5" />
          <path d="M38 60 Q44 48 51 60 T64 60" fill="none" stroke="#55E6C1" strokeWidth="1.5" />
          <text x="51" y="102" textAnchor="middle" fill="#CBD5E1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">400 V / 3Ø</text>
        </NodeBox>

        <NodeBox x={148} y={76} w={104} h={158} label="MDB">
          <line x1="22" y1="42" x2="82" y2="42" stroke="#55E6C1" strokeWidth="3" />
          <line x1="52" y1="42" x2="52" y2="62" stroke="#E2E8F0" strokeWidth="1.4" />
          <rect x="42" y="62" width="20" height="20" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.2" />
          <text x="52" y="75" textAnchor="middle" fill="#55E6C1" fontSize="7" fontFamily="'JetBrains Mono', monospace">ACB</text>
          <line x1="52" y1="82" x2="52" y2="120" stroke="#E2E8F0" strokeWidth="1.4" />
          <line x1="24" y1="100" x2="80" y2="100" stroke="#94A3B8" strokeWidth="1.6" />
          <text x="52" y="140" textAnchor="middle" fill="#CBD5E1" fontSize="7" fontFamily="'JetBrains Mono', monospace">Main Switchboard</text>
        </NodeBox>

        <NodeBox x={274} y={76} w={104} h={158} label="MCC">
          <line x1="18" y1="42" x2="86" y2="42" stroke="#55E6C1" strokeWidth="2.6" />
          <rect x="18" y="56" width="68" height="22" fill="#0E1918" stroke="#334155" />
          <text x="52" y="70" textAnchor="middle" fill="#E2E8F0" fontSize="7" fontFamily="'JetBrains Mono', monospace">F1 · M-101</text>
          <rect x="18" y="84" width="68" height="22" fill="#0E1918" stroke="#334155" />
          <text x="52" y="98" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="'JetBrains Mono', monospace">F2 · SPARE</text>
          <rect x="18" y="112" width="68" height="22" fill="#0E1918" stroke="#334155" />
          <text x="52" y="126" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="'JetBrains Mono', monospace">F3 · AUX</text>
        </NodeBox>

        <NodeBox x={400} y={96} w={90} h={118} label="FEEDER">
          <line x1="45" y1="36" x2="45" y2="54" stroke="#55E6C1" strokeWidth="1.4" />
          <rect x="23" y="54" width="44" height="22" fill="#0E1918" stroke="#087F65" strokeWidth="1.2" />
          <text x="45" y="68" textAnchor="middle" fill="#A7F3D0" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">DOL/VFD</text>
          <line x1="45" y1="76" x2="45" y2="92" stroke="#55E6C1" strokeWidth="1.4" />
          <text x="45" y="106" textAnchor="middle" fill="#CBD5E1" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">TBD BY INPUT</text>
        </NodeBox>

        <NodeBox x={510} y={96} w={66} h={118} label="M-101">
          <circle cx="33" cy="58" r="20" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.5" />
          <text x="33" y="63" textAnchor="middle" fill="#F5F8F7" fontSize="14" fontWeight="700" fontFamily="'JetBrains Mono', monospace">M</text>
          <text x="33" y="96" textAnchor="middle" fill="#55E6C1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">15 kW</text>
          <text x="33" y="108" textAnchor="middle" fill="#94A3B8" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">400 V</text>
        </NodeBox>

        {/* Bottom engineering note bar */}
        <g transform="translate(24,264)">
          <rect width="552" height="66" rx="4" fill="#132220" stroke="#334155" strokeWidth="1" />
          <text x="16" y="23" fill="#55E6C1" fontSize="8" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
            ENGINEERING INPUTS REQUIRED FOR FINAL SIZING (NOT ASSUMED)
          </text>
          <text x="16" y="42" fill="#CBD5E1" fontSize="8" fontFamily="'JetBrains Mono', monospace">
            Efficiency (η)  ·  Power Factor (cos φ)  ·  Starting Method  ·  Cable Route &amp; Length
          </text>
          <text x="16" y="56" fill="#94A3B8" fontSize="8" fontFamily="'JetBrains Mono', monospace">
            Operating Duty  ·  Installation Conditions  ·  Fault Level &amp; Protection Coordination
          </text>
        </g>
      </DiagramFrame>
    );
  }

  if (slug === 'environmental-monitoring') {
    const aria =
      lang === 'vi'
        ? 'Sơ đồ quan trắc môi trường minh họa: Thiết bị phân tích CEMS/WQMS đến Thu thập tín hiệu, Data Logger, SCADA nội bộ và Hệ thống tiếp nhận'
        : 'Illustrative environmental monitoring architecture: Analyzers to Signal Acquisition, Data Logger, Local SCADA and Authorized Receiving System';
    return (
      <DiagramFrame
        title="CEMS &amp; WQMS ARCHITECTURE · ILLUSTRATIVE"
        sheet="SHEET 01 / 01"
        discipline="Environmental Monitoring Systems"
        ariaLabel={aria}
      >
        {/* Top split: CEMS & WQMS analyzers */}
        <NodeBox x={24} y={54} w={156} h={108} label="CEMS · EMISSIONS">
          <text x="14" y="44" fill="#55E6C1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">Gas Analyzers</text>
          <text x="14" y="59" fill="#CBD5E1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">SO₂ · NOₓ · CO · O₂</text>
          <text x="14" y="74" fill="#CBD5E1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">Dust · Stack Flow</text>
          <text x="14" y="94" fill="#94A3B8" fontSize="7" fontFamily="'Inter', sans-serif">Sampling &amp; conditioning</text>
        </NodeBox>

        <NodeBox x={24} y={182} w={156} h={108} label="WQMS · WATER QUALITY">
          <text x="14" y="44" fill="#A7F3D0" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">Water Analyzers</text>
          <text x="14" y="59" fill="#CBD5E1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">pH · Temp · Flow · Cond.</text>
          <text x="14" y="74" fill="#CBD5E1" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">DO · COD · TSS · NH₄</text>
          <text x="14" y="94" fill="#94A3B8" fontSize="7" fontFamily="'Inter', sans-serif">Auto sampler &amp; probes</text>
        </NodeBox>

        {/* Converging connectors */}
        <path d="M180 108 L200 108 L200 172 L214 172" fill="none" stroke="#55E6C1" strokeWidth="1.4" />
        <path d="M180 236 L200 236 L200 172 L214 172" fill="none" stroke="#55E6C1" strokeWidth="1.4" />
        <polygon points="216,172 209,168.5 209,175.5" fill="#55E6C1" />

        <NodeBox x={216} y={116} w={104} h={112} label="SIGNAL ACQ">
          <text x="52" y="48" textAnchor="middle" fill="#55E6C1" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">4–20 mA</text>
          <text x="52" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">RS-485</text>
          <text x="52" y="80" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">Modbus</text>
          <text x="52" y="98" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="'Inter', sans-serif">DI Status</text>
        </NodeBox>

        <ArrowLine x1={320} y1={172} x2={342} y2={172} />

        <NodeBox x={344} y={116} w={104} h={112} label="DATA LOGGER">
          <rect x="14" y="34" width="76" height="44" fill="#0E1918" stroke="#55E6C1" strokeOpacity="0.5" />
          <text x="52" y="51" textAnchor="middle" fill="#55E6C1" fontSize="7" fontFamily="'JetBrains Mono', monospace">LOGGING</text>
          <text x="52" y="66" textAnchor="middle" fill="#A7F3D0" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">BUFFER / TX</text>
          <text x="52" y="98" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="'Inter', sans-serif">Timestamped</text>
        </NodeBox>

        {/* Branch right to Local SCADA (top) & Receiving System (bottom) */}
        <path d="M448 156 L468 156 L468 108 L480 108" fill="none" stroke="#55E6C1" strokeWidth="1.4" />
        <polygon points="482,108 475,104.5 475,111.5" fill="#55E6C1" />
        <path d="M448 188 L468 188 L468 236 L480 236" fill="none" stroke="#55E6C1" strokeWidth="1.4" strokeDasharray="4 3" />
        <polygon points="482,236 475,232.5 475,239.5" fill="#55E6C1" />

        <NodeBox x={482} y={58} w={94} h={100} label="LOCAL SCADA">
          <rect x="12" y="32" width="70" height="38" fill="#0B1312" stroke="#334155" />
          <polyline points="18,62 32,52 46,56 60,44 76,48" fill="none" stroke="#55E6C1" strokeWidth="1.4" />
          <text x="47" y="86" textAnchor="middle" fill="#CBD5E1" fontSize="6.8" fontFamily="'JetBrains Mono', monospace">DASHBOARD</text>
        </NodeBox>

        <NodeBox x={482} y={186} w={94} h={100} label="RECEIVING">
          <rect x="12" y="34" width="70" height="38" fill="#0B1312" stroke="#087F65" />
          <text x="47" y="51" textAnchor="middle" fill="#A7F3D0" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">AUTHORIZED</text>
          <text x="47" y="63" textAnchor="middle" fill="#CBD5E1" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">SYSTEM</text>
          <text x="47" y="86" textAnchor="middle" fill="#94A3B8" fontSize="6.5" fontFamily="'Inter', sans-serif">Per project spec</text>
        </NodeBox>

        <text x="24" y="324" fill="#94A3B8" fontSize="8" fontFamily="'Inter', sans-serif">
          Parameter list &amp; transmission rules depend on applicable site requirements — no universal thresholds implied.
        </text>
      </DiagramFrame>
    );
  }

  // commissioning-troubleshooting
  const aria =
    lang === 'vi'
      ? 'Sơ đồ quy trình chạy thử và kiểm tra minh họa: Thiết bị trường đến Xác minh tín hiệu, PLC, HMI, Kiểm tra chức năng và Hồ sơ nghiệm thu'
      : 'Illustrative commissioning verification flow: Field Device to Signal Verification, PLC, HMI, Functional Verification and Test Record';
  return (
    <DiagramFrame
      title="COMMISSIONING &amp; VERIFICATION · ILLUSTRATIVE"
      sheet="SHEET 01 / 01"
      discipline="Commissioning &amp; Troubleshooting"
      ariaLabel={aria}
    >
      <ArrowLine x1={186} y1={112} x2={218} y2={112} />
      <ArrowLine x1={382} y1={112} x2={414} y2={112} />
      <path d="M496 168 L496 192 L105 192 L105 216" fill="none" stroke="#55E6C1" strokeWidth="1.4" strokeDasharray="4 3" />
      <polygon points="105,218 101.5,210 108.5,210" fill="#55E6C1" />
      <ArrowLine x1={186} y1={274} x2={218} y2={274} />
      <ArrowLine x1={382} y1={274} x2={414} y2={274} />

      <NodeBox x={24} y={56} w={162} h={112} label="01 · FIELD DEVICE">
        <circle cx="81" cy="54" r="20" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.4" />
        <text x="81" y="57" textAnchor="middle" fill="#F5F8F7" fontSize="8.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">PT</text>
        <text x="81" y="94" textAnchor="middle" fill="#A7F3D0" fontSize="8.5" fontFamily="'JetBrains Mono', monospace">FIELD: 5.00 bar</text>
      </NodeBox>

      <NodeBox x={220} y={56} w={162} h={112} label="02 · SIGNAL CHECK">
        <rect x="16" y="36" width="130" height="44" fill="#0E1918" stroke="#334155" />
        <text x="24" y="54" fill="#55E6C1" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">CONTINUITY / LOOP</text>
        <text x="24" y="70" fill="#CBD5E1" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">TERMINALS &amp; POLARITY</text>
        <text x="16" y="96" fill="#94A3B8" fontSize="7.5" fontFamily="'Inter', sans-serif">Per safe site procedures</text>
      </NodeBox>

      <NodeBox x={416} y={56} w={160} h={112} label="03 · PLC INPUT">
        <rect x="16" y="36" width="128" height="44" fill="#0E1918" stroke="#55E6C1" strokeOpacity="0.5" />
        <text x="80" y="54" textAnchor="middle" fill="#94A3B8" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">SCALED VALUE</text>
        <text x="80" y="72" textAnchor="middle" fill="#55E6C1" fontSize="11.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">5.00 bar</text>
        <text x="80" y="96" textAnchor="middle" fill="#A7F3D0" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">MATCHES FIELD</text>
      </NodeBox>

      <NodeBox x={24} y={218} w={162} h={112} label="04 · HMI / SCADA">
        <rect x="16" y="36" width="130" height="44" fill="#0E1918" stroke="#C81010" strokeOpacity="0.85" />
        <text x="81" y="53" textAnchor="middle" fill="#FCA5A5" fontSize="7.2" fontFamily="'JetBrains Mono', monospace">CHECK STALE VALUE</text>
        <text x="81" y="70" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="'JetBrains Mono', monospace">MAP / QUALITY / TIME</text>
        <text x="16" y="96" fill="#94A3B8" fontSize="7.5" fontFamily="'Inter', sans-serif">Diagnostic review point</text>
      </NodeBox>

      <NodeBox x={220} y={218} w={162} h={112} label="05 · FUNCTIONAL TEST">
        <rect x="16" y="36" width="130" height="44" fill="#0E1918" stroke="#334155" />
        <text x="24" y="54" fill="#55E6C1" fontSize="7.3" fontFamily="'JetBrains Mono', monospace">INTERLOCK &amp; ALARM</text>
        <text x="24" y="70" fill="#CBD5E1" fontSize="7.3" fontFamily="'JetBrains Mono', monospace">SEQUENCE / FAT / SAT</text>
        <text x="16" y="96" fill="#94A3B8" fontSize="7.5" fontFamily="'Inter', sans-serif">Safety interlocks intact</text>
      </NodeBox>

      <NodeBox x={416} y={218} w={160} h={112} label="06 · TEST RECORD">
        <rect x="16" y="34" width="128" height="48" fill="#0E1918" stroke="#087F65" />
        <line x1="26" y1="48" x2="132" y2="48" stroke="#334155" />
        <line x1="26" y1="60" x2="120" y2="60" stroke="#334155" />
        <line x1="26" y1="72" x2="108" y2="72" stroke="#55E6C1" strokeOpacity="0.7" />
        <text x="16" y="98" fill="#CBD5E1" fontSize="7.5" fontFamily="'Inter', sans-serif">Punch list &amp; handover</text>
      </NodeBox>
    </DiagramFrame>
  );
}
