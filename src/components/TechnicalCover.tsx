import React, { useId } from 'react';
import {
  COVER_SURFACE_PALETTES,
  getVerifiedCardThumbnail,
  resolveTechnicalCover,
  type CoverSurfacePalette,
  type TechnicalCoverFamily,
} from '../knowledge/cover';
import type {
  KnowledgeArticleCardData,
  Lang,
  VideoAspectRatio,
} from '../knowledge/types';

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Full-width landscape engineering schematic artwork drawn cleanly inside a
 * 320x132 working band (positioned at y=26..158 on a 320x200 16:10 canvas or
 * scaled onto 320x180 / 180x320 canvases). Every family has a distinct
 * silhouette, line density, and structural composition.
 */
function LandscapeSchematic({
  family,
  p,
}: {
  family: TechnicalCoverFamily;
  p: CoverSurfacePalette;
}) {
  switch (family) {
    case 'pressure-transmitter':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Process pipe run */}
          <rect x="20" y="96" width="280" height="22" fill={p.panel} stroke={p.border} strokeWidth="1.6" />
          <line x1="20" y1="107" x2="300" y2="107" stroke={p.gridMajor} strokeWidth="1" strokeDasharray="6 4" />
          {/* Impulse lines & isolation valves */}
          <path d="M98 96 V60 H136" stroke={p.accent} strokeWidth="1.8" fill="none" />
          <path d="M188 96 V60 H164" stroke={p.secondary} strokeWidth="1.8" fill="none" />
          <polygon points="91,82 105,82 98,72" fill={p.accent} fillOpacity="0.25" stroke={p.accent} strokeWidth="1.2" />
          <polygon points="181,82 195,82 188,72" fill={p.secondary} fillOpacity="0.25" stroke={p.secondary} strokeWidth="1.2" />
          {/* DP / PT manifold + transmitter housing */}
          <rect x="130" y="48" width="40" height="24" rx="2" fill={p.panel} stroke={p.accent} strokeWidth="1.8" />
          <line x1="150" y1="48" x2="150" y2="34" stroke={p.secondary} strokeWidth="1.8" />
          <circle cx="150" cy="22" r="18" fill={p.bg} stroke={p.accent} strokeWidth="2" />
          <circle cx="150" cy="22" r="12" stroke={p.border} strokeWidth="1.1" strokeDasharray="2.5 2" />
          <line x1="150" y1="22" x2="158" y2="14" stroke={p.accent} strokeWidth="2" />
          <circle cx="150" cy="22" r="2.2" fill={p.secondary} />
          {/* Pressure differential scale on right */}
          <g transform="translate(216, 18)">
            <rect x="0" y="0" width="80" height="58" rx="2" fill={p.bg} fillOpacity="0.7" stroke={p.border} strokeWidth="1.2" />
            <text x="8" y="14" fill={p.muted} fontSize="7" fontFamily="monospace" fontWeight="600">ΔP = P₁ − P₂</text>
            <line x1="8" y1="24" x2="70" y2="24" stroke={p.gridMajor} strokeWidth="1" />
            <rect x="8" y="30" width="54" height="5" fill={p.gridMajor} />
            <rect x="8" y="30" width="38" height="5" fill={p.accent} />
            <text x="8" y="49" fill={p.secondary} fontSize="7.5" fontFamily="monospace">0.0 – 2.5 bar</text>
          </g>
          {/* Low/High tap markers */}
          <text x="82" y="64" textAnchor="end" fill={p.accent} fontSize="7.5" fontFamily="monospace" fontWeight="700">HP</text>
          <text x="204" y="64" fill={p.secondary} fontSize="7.5" fontFamily="monospace" fontWeight="700">LP</text>
          {/* Flow arrows */}
          <path d="M36 107 H62 M56 103 L62 107 L56 111" stroke={p.accent} strokeWidth="1.5" fill="none" />
          <path d="M244 107 H270 M264 103 L270 107 L264 111" stroke={p.accent} strokeWidth="1.5" fill="none" />
          <text x="150" y="63" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">DP/PT</text>
        </g>
      );

    case 'temperature-sensor':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Pipe & thermowell assembly */}
          <rect x="24" y="78" width="166" height="36" fill={p.panel} stroke={p.border} strokeWidth="1.6" />
          <path d="M100 32 H114 V98 L107 107 L100 98 Z" fill={p.bg} stroke={p.secondary} strokeWidth="1.6" />
          <rect x="92" y="16" width="30" height="18" rx="3" fill={p.panel} stroke={p.accent} strokeWidth="1.8" />
          <line x1="107" y1="34" x2="107" y2="96" stroke={p.accent} strokeWidth="1.6" strokeDasharray="3 2" />
          {/* Lead wire to 3-wire RTD bridge */}
          <path d="M122 25 H208 V34" stroke={p.accent} strokeWidth="1.5" fill="none" />
          <path d="M122 29 H198 V56" stroke={p.secondary} strokeWidth="1.3" strokeDasharray="4 2" fill="none" />
          {/* Right diagnostic panel */}
          <rect x="198" y="18" width="98" height="96" rx="2" fill={p.bg} fillOpacity="0.78" stroke={p.border} strokeWidth="1.4" />
          <text x="208" y="33" fill={p.muted} fontSize="7" fontFamily="monospace" fontWeight="700">RTD · Pt100 (3-W)</text>
          <path d="M210 96 L228 82 L248 64 L268 48 L286 38" stroke={p.accent} strokeWidth="2" fill="none" />
          <line x1="210" y1="96" x2="286" y2="96" stroke={p.gridMajor} strokeWidth="1.2" />
          <line x1="210" y1="96" x2="210" y2="38" stroke={p.gridMajor} strokeWidth="1.2" />
          <circle cx="248" cy="64" r="3" fill={p.accent} />
          <text x="208" y="108" fill={p.secondary} fontSize="7" fontFamily="monospace">Ω → °C LINEAR</text>
          <text x="40" y="99" fill={p.muted} fontSize="7.5" fontFamily="monospace">THERMOWELL</text>
          <text x="107" y="28" textAnchor="middle" fill={p.label} fontSize="7" fontFamily="monospace" fontWeight="700">TT</text>
        </g>
      );

    case 'loop-4-20ma':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Field TX block */}
          <rect x="24" y="22" width="66" height="58" rx="3" fill={p.panel} stroke={p.accent} strokeWidth="1.8" />
          <text x="57" y="45" textAnchor="middle" fill={p.accent} fontSize="10" fontFamily="monospace" fontWeight="700">TX</text>
          <text x="57" y="59" textAnchor="middle" fill={p.muted} fontSize="7" fontFamily="monospace">4–20 mA</text>
          <text x="57" y="70" textAnchor="middle" fill={p.secondary} fontSize="6.5" fontFamily="monospace">FIELD</text>
          {/* Power supply node */}
          <circle cx="152" cy="34" r="16" fill={p.bg} stroke={p.secondary} strokeWidth="1.7" />
          <text x="152" y="32" textAnchor="middle" fill={p.label} fontSize="7" fontFamily="monospace" fontWeight="700">24V</text>
          <text x="152" y="41" textAnchor="middle" fill={p.muted} fontSize="6" fontFamily="monospace">DC</text>
          {/* PLC AI block */}
          <rect x="218" y="22" width="78" height="58" rx="3" fill={p.panel} stroke={p.secondary} strokeWidth="1.8" />
          <text x="257" y="45" textAnchor="middle" fill={p.secondary} fontSize="10" fontFamily="monospace" fontWeight="700">PLC AI</text>
          <text x="257" y="59" textAnchor="middle" fill={p.muted} fontSize="7" fontFamily="monospace">R = 250 Ω</text>
          <text x="257" y="70" textAnchor="middle" fill={p.accent} fontSize="6.5" fontFamily="monospace">1–5 VDC</text>
          {/* Loop wiring */}
          <path d="M90 34 H136" stroke={p.accent} strokeWidth="2" />
          <path d="M168 34 H218" stroke={p.accent} strokeWidth="2" />
          <path d="M218 68 H90" stroke={p.secondary} strokeWidth="1.6" strokeDasharray="5 3" />
          <path d="M112 29 L120 34 L112 39" stroke={p.accent} strokeWidth="1.6" fill="none" />
          {/* Scaling curve across bottom */}
          <line x1="28" y1="112" x2="292" y2="112" stroke={p.gridMajor} strokeWidth="1.2" />
          <path d="M40 110 L84 110 L236 90 L280 90" stroke={p.accent} strokeWidth="2.2" fill="none" />
          <circle cx="84" cy="110" r="3" fill={p.accent} />
          <circle cx="236" cy="90" r="3" fill={p.secondary} />
          <text x="84" y="124" textAnchor="middle" fill={p.muted} fontSize="7.5" fontFamily="monospace">4 mA · 0%</text>
          <text x="160" y="106" textAnchor="middle" fill={p.secondary} fontSize="7" fontFamily="monospace">12 mA · 50%</text>
          <text x="236" y="124" textAnchor="middle" fill={p.accent} fontSize="7.5" fontFamily="monospace">20 mA · 100%</text>
        </g>
      );

    case 'flowmeter':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Pipe flanges & body */}
          <rect x="18" y="64" width="284" height="34" fill={p.panel} stroke={p.border} strokeWidth="1.8" />
          <rect x="108" y="56" width="84" height="50" rx="2" fill={p.bg} stroke={p.accent} strokeWidth="2" />
          <line x1="102" y1="48" x2="102" y2="114" stroke={p.secondary} strokeWidth="2.6" />
          <line x1="198" y1="48" x2="198" y2="114" stroke={p.secondary} strokeWidth="2.6" />
          {/* Velocity profile arrows */}
          <path d="M36 74 H74 M68 70 L74 74 L68 78" stroke={p.secondary} strokeWidth="1.5" fill="none" opacity="0.65" />
          <path d="M32 81 H84 M78 77 L84 81 L78 85" stroke={p.accent} strokeWidth="2" fill="none" />
          <path d="M36 88 H74 M68 84 L74 88 L68 92" stroke={p.secondary} strokeWidth="1.5" fill="none" opacity="0.65" />
          <path d="M216 81 H268 M262 77 L268 81 L262 85" stroke={p.accent} strokeWidth="2" fill="none" />
          {/* Flow sensor / vortex bluff body */}
          <polygon points="138,68 164,81 138,94" fill={p.accent} fillOpacity="0.22" stroke={p.accent} strokeWidth="1.6" />
          {/* Neck + Transmitter head */}
          <line x1="150" y1="56" x2="150" y2="38" stroke={p.secondary} strokeWidth="2.2" />
          <rect x="116" y="10" width="68" height="30" rx="4" fill={p.panel} stroke={p.accent} strokeWidth="1.9" />
          <path d="M126 27 Q134 16 142 27 T158 27 T174 27" stroke={p.accent} strokeWidth="1.8" fill="none" />
          {/* Straight-run dimension line */}
          <line x1="26" y1="118" x2="100" y2="118" stroke={p.muted} strokeWidth="1" />
          <line x1="200" y1="118" x2="294" y2="118" stroke={p.muted} strokeWidth="1" />
          <text x="63" y="128" textAnchor="middle" fill={p.muted} fontSize="7" fontFamily="monospace">10D UPSTREAM</text>
          <text x="247" y="128" textAnchor="middle" fill={p.muted} fontSize="7" fontFamily="monospace">5D DOWNSTREAM</text>
          <text x="150" y="128" textAnchor="middle" fill={p.accent} fontSize="7.5" fontFamily="monospace" fontWeight="700">m³/h · ΔV</text>
        </g>
      );

    case 'radar-level':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Storage tank cross section */}
          <path d="M44 26 V112 Q44 120 52 120 H156 Q164 120 164 112 V26" fill={p.panel} stroke={p.border} strokeWidth="2" />
          <line x1="36" y1="26" x2="172" y2="26" stroke={p.secondary} strokeWidth="2.2" />
          {/* Horn antenna + transmitter */}
          <rect x="94" y="6" width="20" height="20" rx="2" fill={p.bg} stroke={p.accent} strokeWidth="1.8" />
          <polygon points="96,26 112,26 121,42 87,42" fill={p.accent} fillOpacity="0.2" stroke={p.accent} strokeWidth="1.6" />
          {/* Microwave echo arcs */}
          <path d="M92 50 Q104 58 116 50" stroke={p.accent} strokeWidth="1.7" fill="none" />
          <path d="M84 61 Q104 71 124 61" stroke={p.secondary} strokeWidth="1.5" fill="none" opacity="0.85" />
          <path d="M76 72 Q104 84 132 72" stroke={p.accent} strokeWidth="1.3" fill="none" opacity="0.6" />
          {/* Liquid fill */}
          <path d="M46 88 Q74 82 104 88 T162 88 V112 Q162 118 156 118 H52 Q46 118 46 112 Z" fill={p.accent} fillOpacity="0.22" stroke={p.accent} strokeWidth="1.5" />
          {/* Echo curve panel right */}
          <rect x="190" y="18" width="106" height="96" rx="2" fill={p.bg} fillOpacity="0.8" stroke={p.border} strokeWidth="1.4" />
          <text x="200" y="33" fill={p.muted} fontSize="7" fontFamily="monospace" fontWeight="700">ECHO PROFILE</text>
          <path d="M200 96 H228 L234 52 L240 96 H256 L262 74 L268 96 H286" stroke={p.accent} strokeWidth="1.8" fill="none" />
          <circle cx="234" cy="52" r="2.6" fill={p.accent} />
          <text x="200" y="108" fill={p.secondary} fontSize="6.8" fontFamily="monospace">80 GHz FMCW</text>
          <text x="104" y="108" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">LT-101</text>
        </g>
      );

    case 'ultrasonic-level':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Open basin / tank */}
          <path d="M44 28 V118 H164 V28" fill={p.panel} stroke={p.border} strokeWidth="2" />
          <line x1="36" y1="28" x2="172" y2="28" stroke={p.secondary} strokeWidth="2" />
          <rect x="92" y="8" width="24" height="20" rx="3" fill={p.bg} stroke={p.secondary} strokeWidth="1.8" />
          {/* Dead band zone */}
          <rect x="48" y="31" width="112" height="24" fill="#3A2816" fillOpacity="0.58" stroke="#E2B87A" strokeWidth="1.2" strokeDasharray="4 2.5" />
          <text x="104" y="46" textAnchor="middle" fill="#F2CFA0" fontSize="7.5" fontFamily="monospace" fontWeight="700">DEAD BAND</text>
          {/* Acoustic wave rings */}
          <path d="M92 64 Q104 71 116 64" stroke={p.accent} strokeWidth="1.7" fill="none" />
          <path d="M82 76 Q104 86 126 76" stroke={p.secondary} strokeWidth="1.4" fill="none" opacity="0.75" />
          {/* Surface */}
          <rect x="46" y="92" width="116" height="24" fill={p.accent} fillOpacity="0.2" stroke={p.accent} strokeWidth="1.4" />
          {/* Right reference card */}
          <rect x="190" y="20" width="106" height="94" rx="2" fill={p.bg} fillOpacity="0.8" stroke={p.border} strokeWidth="1.4" />
          <text x="200" y="36" fill={p.muted} fontSize="7" fontFamily="monospace" fontWeight="700">TIME OF FLIGHT</text>
          <text x="200" y="54" fill={p.label} fontSize="8.5" fontFamily="monospace" fontWeight="700">d = (c × t) / 2</text>
          <line x1="200" y1="64" x2="284" y2="64" stroke={p.gridMajor} strokeWidth="1" />
          <text x="200" y="78" fill="#E2B87A" fontSize="6.8" fontFamily="monospace">Blanking: 0.25–0.5m</text>
          <text x="200" y="92" fill={p.secondary} fontSize="6.8" fontFamily="monospace">Temp compensation</text>
          <text x="200" y="106" fill={p.accent} fontSize="6.8" fontFamily="monospace">Vapor / Foam sensitive</text>
        </g>
      );

    case 'control-valve':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Process pipeline */}
          <line x1="22" y1="88" x2="86" y2="88" stroke={p.secondary} strokeWidth="3.2" />
          <line x1="174" y1="88" x2="298" y2="88" stroke={p.secondary} strokeWidth="3.2" />
          {/* Diaphragm actuator */}
          <path d="M90 36 Q130 6 170 36 Z" fill={p.panel} stroke={p.accent} strokeWidth="2" />
          <line x1="90" y1="36" x2="170" y2="36" stroke={p.secondary} strokeWidth="1.8" />
          <line x1="130" y1="36" x2="130" y2="88" stroke={p.label} strokeWidth="2.4" />
          {/* Positioner module */}
          <rect x="140" y="48" width="44" height="22" rx="2" fill={p.bg} stroke={p.accent} strokeWidth="1.6" />
          <text x="162" y="62" textAnchor="middle" fill={p.accent} fontSize="7" fontFamily="monospace" fontWeight="700">I/P POS</text>
          <line x1="130" y1="59" x2="140" y2="59" stroke={p.secondary} strokeWidth="1.4" />
          {/* Globe valve bowtie */}
          <polygon points="86,68 130,88 86,108" fill={p.accent} fillOpacity="0.22" stroke={p.accent} strokeWidth="2" />
          <polygon points="174,68 130,88 174,108" fill={p.accent} fillOpacity="0.22" stroke={p.accent} strokeWidth="2" />
          <circle cx="130" cy="88" r="4.5" fill={p.accent} />
          {/* Cv & Opening curve panel right */}
          <rect x="206" y="18" width="90" height="60" rx="2" fill={p.bg} fillOpacity="0.8" stroke={p.border} strokeWidth="1.3" />
          <path d="M216 68 Q248 64 284 28" stroke={p.accent} strokeWidth="1.8" fill="none" />
          <path d="M216 68 L284 28" stroke={p.secondary} strokeWidth="1.2" strokeDasharray="3 2" fill="none" />
          <text x="216" y="30" fill={p.muted} fontSize="6.5" fontFamily="monospace">EQ% / LIN</text>
          <text x="130" y="124" textAnchor="middle" fill={p.secondary} fontSize="7.5" fontFamily="monospace">4–20 mA → 0–100% STROKE · FC / FO</text>
        </g>
      );

    case 'plc-network':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* DIN rail & PLC chassis */}
          <rect x="26" y="28" width="268" height="72" rx="3" fill={p.panel} stroke={p.accent} strokeWidth="1.9" />
          {[
            { x: 38, w: 36, label: 'PSU', fill: '#124E40' },
            { x: 80, w: 46, label: 'CPU', fill: '#0E2D26' },
            { x: 132, w: 36, label: 'DI', fill: p.bg },
            { x: 174, w: 36, label: 'DO', fill: p.bg },
            { x: 216, w: 36, label: 'AI', fill: p.bg },
            { x: 258, w: 28, label: 'CM', fill: p.bg },
          ].map((slot) => (
            <g key={slot.label}>
              <rect x={slot.x} y="38" width={slot.w} height="52" rx="2" fill={slot.fill} stroke={slot.label === 'CPU' ? p.accent : p.border} strokeWidth="1.3" />
              <circle cx={slot.x + 8} cy="48" r="2.1" fill={p.accent} />
              <circle cx={slot.x + 15} cy="48" r="2.1" fill={slot.label === 'CM' ? '#E2B87A' : p.secondary} />
              <line x1={slot.x + 6} y1="60" x2={slot.x + slot.w - 6} y2="60" stroke={p.gridMajor} strokeWidth="1.5" />
              <line x1={slot.x + 6} y1="67" x2={slot.x + slot.w - 6} y2="67" stroke={p.gridMajor} strokeWidth="1.5" />
              <text x={slot.x + slot.w / 2} y="82" textAnchor="middle" fill={p.label} fontSize="7" fontFamily="monospace" fontWeight="700">
                {slot.label}
              </text>
            </g>
          ))}
          {/* Backplane & fieldbus line */}
          <path d="M103 28 V14 H272 V28" stroke={p.secondary} strokeWidth="1.6" fill="none" />
          <text x="188" y="10" textAnchor="middle" fill={p.secondary} fontSize="7" fontFamily="monospace">SCADA / HMI</text>
          <path d="M150 100 V118 H234 V100" stroke={p.accent} strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
          <text x="192" y="129" textAnchor="middle" fill={p.muted} fontSize="7.2" fontFamily="monospace">FIELD SIGNALS · 24 VDC · 4–20 mA</text>
        </g>
      );

    case 'industrial-comm':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Managed Ethernet Switch */}
          <rect x="112" y="18" width="96" height="36" rx="3" fill={p.panel} stroke={p.accent} strokeWidth="1.9" />
          <text x="160" y="34" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">IND. SWITCH</text>
          <text x="160" y="45" textAnchor="middle" fill={p.secondary} fontSize="6.5" fontFamily="monospace">RJ45 · SFP · RING</text>
          {/* Topology branches */}
          <path d="M132 54 V72 H58 V88" stroke={p.accent} strokeWidth="1.7" fill="none" />
          <path d="M160 54 V88" stroke={p.secondary} strokeWidth="1.7" fill="none" />
          <path d="M188 54 V72 H262 V88" stroke={p.accent} strokeWidth="1.7" fill="none" />
          {/* Nodes */}
          {[
            { x: 26, title: 'SCADA', sub: 'OPC UA' },
            { x: 128, title: 'PLC', sub: 'PROFINET' },
            { x: 230, title: 'RIO / VFD', sub: 'MODBUS TCP' },
          ].map((node) => (
            <g key={node.title}>
              <rect x={node.x} y="88" width="64" height="34" rx="2.5" fill={p.bg} stroke={p.border} strokeWidth="1.5" />
              <text x={node.x + 32} y="103" textAnchor="middle" fill={p.accent} fontSize="7.5" fontFamily="monospace" fontWeight="700">{node.title}</text>
              <text x={node.x + 32} y="114" textAnchor="middle" fill={p.muted} fontSize="6.5" fontFamily="monospace">{node.sub}</text>
            </g>
          ))}
          <circle cx="132" cy="54" r="2.6" fill={p.accent} />
          <circle cx="160" cy="54" r="2.6" fill={p.secondary} />
          <circle cx="188" cy="54" r="2.6" fill={p.accent} />
          <text x="160" y="10" textAnchor="middle" fill={p.muted} fontSize="6.8" fontFamily="monospace">CAT6A SHIELDED · T568B</text>
        </g>
      );

    case 'electrical-panel':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Main 3-phase busbars */}
          <line x1="28" y1="20" x2="292" y2="20" stroke={p.accent} strokeWidth="2.8" />
          <line x1="28" y1="28" x2="292" y2="28" stroke={p.secondary} strokeWidth="2.2" />
          <line x1="28" y1="36" x2="292" y2="36" stroke={p.border} strokeWidth="2.2" />
          <text x="292" y="13" textAnchor="end" fill={p.muted} fontSize="6.8" fontFamily="monospace">L1 / L2 / L3 · 400 VAC</text>
          {/* Three feeder columns */}
          {[
            { x: 56, label: 'MCCB', sub: '250A' },
            { x: 140, label: 'VFD', sub: '37 kW' },
            { x: 224, label: 'DOL', sub: '11 kW' },
          ].map((col, idx) => (
            <g key={col.label}>
              <line x1={col.x + 22} y1={20 + idx * 8} x2={col.x + 22} y2="54" stroke={p.secondary} strokeWidth="1.6" />
              <circle cx={col.x + 22} cy={20 + idx * 8} r="2.8" fill={p.accent} />
              <rect x={col.x} y="54" width="44" height="36" rx="2" fill={p.panel} stroke={p.border} strokeWidth="1.5" />
              <text x={col.x + 22} y="70" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">{col.label}</text>
              <text x={col.x + 22} y="81" textAnchor="middle" fill={p.accent} fontSize="6.8" fontFamily="monospace">{col.sub}</text>
              <line x1={col.x + 22} y1="90" x2={col.x + 22} y2="104" stroke={p.secondary} strokeWidth="1.4" />
              <circle cx={col.x + 22} cy="113" r="9" fill={p.bg} stroke={p.accent} strokeWidth="1.5" />
              <text x={col.x + 22} y="116" textAnchor="middle" fill={p.secondary} fontSize="7" fontFamily="monospace">M</text>
            </g>
          ))}
        </g>
      );

    case 'instrument-index':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="14" width="272" height="108" rx="3" fill={p.panel} stroke={p.border} strokeWidth="1.7" />
          <rect x="24" y="14" width="272" height="22" rx="2" fill={p.accent} fillOpacity="0.18" />
          <line x1="24" y1="36" x2="296" y2="36" stroke={p.accent} strokeWidth="1.2" />
          <text x="36" y="28" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">TAG ID</text>
          <text x="108" y="28" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">SERVICE</text>
          <text x="196" y="28" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">SIGNAL</text>
          <text x="258" y="28" fill={p.accent} fontSize="7.5" fontFamily="monospace" fontWeight="700">I/O</text>
          {[
            { tag: 'PT-101', svc: 'Feed Pressure', sig: '4–20 mA', io: 'AI-01' },
            { tag: 'FT-204', svc: 'Cooling Flow', sig: 'HART', io: 'AI-04' },
            { tag: 'LT-302', svc: 'Sump Level', sig: '4–20 mA', io: 'AI-07' },
            { tag: 'FV-204', svc: 'Control Valve', sig: '4–20 mA', io: 'AO-02' },
          ].map((row, idx) => {
            const y = 52 + idx * 19;
            return (
              <g key={row.tag}>
                {idx > 0 && <line x1="24" y1={y - 12} x2="296" y2={y - 12} stroke={p.gridMajor} strokeWidth="0.9" />}
                <text x="36" y={y} fill={idx === 0 ? p.accent : p.secondary} fontSize="7.2" fontFamily="monospace" fontWeight="700">{row.tag}</text>
                <text x="108" y={y} fill={p.muted} fontSize="7" fontFamily="sans-serif">{row.svc}</text>
                <text x="196" y={y} fill={p.label} fontSize="7" fontFamily="monospace">{row.sig}</text>
                <text x="258" y={y} fill={p.accent} fontSize="7" fontFamily="monospace">{row.io}</text>
              </g>
            );
          })}
        </g>
      );

    case 'engineering-doc':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Back sheet */}
          <rect x="46" y="10" width="212" height="106" rx="2" fill={p.bg} stroke={p.gridMajor} strokeWidth="1.4" />
          {/* Front specification datasheet */}
          <rect x="30" y="20" width="212" height="102" rx="2" fill={p.panel} stroke={p.accent} strokeWidth="1.7" />
          <rect x="44" y="32" width="66" height="8" rx="1" fill={p.accent} />
          <line x1="44" y1="50" x2="224" y2="50" stroke={p.secondary} strokeWidth="1.4" />
          <line x1="44" y1="62" x2="188" y2="62" stroke={p.muted} strokeWidth="1.2" />
          <line x1="44" y1="74" x2="210" y2="74" stroke={p.muted} strokeWidth="1.2" />
          {/* Title block */}
          <rect x="44" y="88" width="180" height="24" rx="1" fill={p.bg} stroke={p.border} strokeWidth="1.1" />
          <line x1="126" y1="88" x2="126" y2="112" stroke={p.border} strokeWidth="1" />
          <line x1="176" y1="88" x2="176" y2="112" stroke={p.border} strokeWidth="1" />
          <text x="85" y="103" textAnchor="middle" fill={p.muted} fontSize="7" fontFamily="monospace">DATASHEET</text>
          <text x="151" y="103" textAnchor="middle" fill={p.secondary} fontSize="7" fontFamily="monospace">ISA</text>
          <text x="200" y="103" textAnchor="middle" fill={p.accent} fontSize="7" fontFamily="monospace">REV</text>
          {/* Floating tag callout right */}
          <rect x="252" y="34" width="46" height="62" rx="2" fill={p.bg} stroke={p.secondary} strokeWidth="1.3" />
          <text x="275" y="52" textAnchor="middle" fill={p.accent} fontSize="7" fontFamily="monospace" fontWeight="700">SPEC</text>
          <line x1="260" y1="60" x2="290" y2="60" stroke={p.gridMajor} strokeWidth="1" />
          <text x="275" y="72" textAnchor="middle" fill={p.muted} fontSize="6.5" fontFamily="monospace">BOM</text>
          <text x="275" y="84" textAnchor="middle" fill={p.muted} fontSize="6.5" fontFamily="monospace">MTO</text>
        </g>
      );

    case 'pid-diagram':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Main process line */}
          <line x1="20" y1="90" x2="300" y2="90" stroke={p.secondary} strokeWidth="2.8" />
          {/* Vessel / pump block */}
          <rect x="44" y="64" width="44" height="52" rx="4" fill={p.panel} stroke={p.accent} strokeWidth="1.8" />
          <text x="66" y="93" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">V-101</text>
          {/* Instrument bubbles */}
          <circle cx="142" cy="36" r="19" fill={p.bg} stroke={p.accent} strokeWidth="1.9" />
          <line x1="123" y1="36" x2="161" y2="36" stroke={p.accent} strokeWidth="1.3" />
          <text x="142" y="32" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">PIC</text>
          <text x="142" y="47" textAnchor="middle" fill={p.accent} fontSize="7" fontFamily="monospace">101</text>
          <line x1="142" y1="55" x2="142" y2="90" stroke={p.accent} strokeWidth="1.6" />
          {/* Dashed signal link to control valve */}
          <path d="M161 36 H226 V74" stroke={p.secondary} strokeWidth="1.6" strokeDasharray="4 3" fill="none" />
          <polygon points="204,76 226,90 204,104" fill={p.accent} fillOpacity="0.22" stroke={p.accent} strokeWidth="1.7" />
          <polygon points="248,76 226,90 248,104" fill={p.accent} fillOpacity="0.22" stroke={p.accent} strokeWidth="1.7" />
          {/* ESD bubble */}
          <rect x="256" y="20" width="42" height="32" rx="2" fill={p.panel} stroke="#E2B87A" strokeWidth="1.4" />
          <text x="277" y="34" textAnchor="middle" fill="#F2CFA0" fontSize="6.8" fontFamily="monospace" fontWeight="700">ESD</text>
          <text x="277" y="45" textAnchor="middle" fill={p.muted} fontSize="6" fontFamily="monospace">C&amp;E</text>
          <path d="M256 36 H232" stroke="#E2B87A" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="160" y="124" textAnchor="middle" fill={p.muted} fontSize="7.2" fontFamily="monospace">ISA 5.1 · PROCESS &amp; INSTRUMENTATION</text>
        </g>
      );

    case 'cable-jbox':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Junction Box enclosure */}
          <rect x="28" y="16" width="112" height="102" rx="4" fill={p.panel} stroke={p.accent} strokeWidth="1.9" />
          <rect x="42" y="30" width="84" height="72" rx="2" fill={p.bg} stroke={p.border} strokeWidth="1.2" />
          {[46, 62, 78, 92].map((y, idx) => (
            <g key={y}>
              <line x1="48" y1={y} x2="120" y2={y} stroke={p.gridMajor} strokeWidth="1.2" />
              <circle cx="58" cy={y} r="3" fill={idx === 3 ? '#E2B87A' : p.accent} />
              <circle cx="110" cy={y} r="3" fill={p.secondary} />
            </g>
          ))}
          <text x="84" y="25" textAnchor="middle" fill={p.secondary} fontSize="6.8" fontFamily="monospace" fontWeight="700">JB-101 · TB</text>
          {/* Shielded twisted pair cable run to PLC */}
          <path d="M140 46 H244" stroke={p.accent} strokeWidth="1.8" />
          <path d="M140 62 H244" stroke={p.secondary} strokeWidth="1.8" />
          <path d="M140 78 H212 V112" stroke="#E2B87A" strokeWidth="1.5" strokeDasharray="4 2.5" fill="none" />
          {/* Single-point ground symbol */}
          <line x1="200" y1="112" x2="224" y2="112" stroke="#E2B87A" strokeWidth="1.8" />
          <line x1="204" y1="117" x2="220" y2="117" stroke="#E2B87A" strokeWidth="1.5" />
          <line x1="208" y1="122" x2="216" y2="122" stroke="#E2B87A" strokeWidth="1.2" />
          {/* Marshalling block right */}
          <rect x="244" y="28" width="52" height="58" rx="3" fill={p.panel} stroke={p.secondary} strokeWidth="1.7" />
          <text x="270" y="54" textAnchor="middle" fill={p.label} fontSize="7.5" fontFamily="monospace" fontWeight="700">MARSH</text>
          <text x="270" y="67" textAnchor="middle" fill={p.accent} fontSize="6.5" fontFamily="monospace">SHLD</text>
          <text x="190" y="38" textAnchor="middle" fill={p.muted} fontSize="6.5" fontFamily="monospace">2P × 1.5 mm²</text>
        </g>
      );

    case 'commissioning-check':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Handheld calibrator */}
          <rect x="30" y="18" width="84" height="100" rx="5" fill={p.panel} stroke={p.accent} strokeWidth="1.9" />
          <rect x="40" y="30" width="64" height="36" rx="2" fill={p.bg} stroke={p.secondary} strokeWidth="1.3" />
          <text x="72" y="48" textAnchor="middle" fill={p.accent} fontSize="11" fontFamily="monospace" fontWeight="700">12.00</text>
          <text x="72" y="60" textAnchor="middle" fill={p.muted} fontSize="6.5" fontFamily="monospace">mA · 50.0%</text>
          <rect x="42" y="76" width="16" height="10" rx="1.5" fill={p.gridMajor} />
          <rect x="64" y="76" width="16" height="10" rx="1.5" fill={p.gridMajor} />
          <rect x="86" y="76" width="16" height="10" rx="1.5" fill={p.accent} fillOpacity="0.45" />
          <rect x="42" y="92" width="60" height="12" rx="1.5" fill={p.bg} stroke={p.border} strokeWidth="1" />
          {/* Loop check checklist right */}
          <rect x="144" y="18" width="152" height="100" rx="3" fill={p.bg} fillOpacity="0.82" stroke={p.border} strokeWidth="1.5" />
          <text x="158" y="34" fill={p.secondary} fontSize="7" fontFamily="monospace" fontWeight="700">LOOP CHECK · SAT</text>
          {[
            { y: 52, text: '0%   →   4.00 mA' },
            { y: 70, text: '50%  →  12.00 mA' },
            { y: 88, text: '100% →  20.00 mA' },
            { y: 106, text: 'SCADA Scaling OK' },
          ].map((item) => (
            <g key={item.text}>
              <rect x="158" y={item.y - 8} width="9" height="9" rx="1.5" fill={p.accent} fillOpacity="0.2" stroke={p.accent} strokeWidth="1.1" />
              <path d={`M160 ${item.y - 3.5} L162 ${item.y - 1.5} L165.5 ${item.y - 6}`} stroke={p.accent} strokeWidth="1.2" fill="none" />
              <text x="174" y={item.y - 0.5} fill={p.label} fontSize="7.4" fontFamily="monospace">{item.text}</text>
            </g>
          ))}
        </g>
      );

    case 'energy-conversion':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Solar input node */}
          <circle cx="58" cy="56" r="22" fill={p.panel} stroke={p.accent} strokeWidth="1.8" />
          <path d="M58 24 V16 M58 96 V88 M26 56 H18 M98 56 H90" stroke={p.secondary} strokeWidth="1.6" />
          <text x="58" y="59" textAnchor="middle" fill={p.accent} fontSize="8" fontFamily="monospace" fontWeight="700">PV</text>
          {/* Flow connector */}
          <path d="M84 56 H122" stroke={p.accent} strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Electrolyzer / H2 reactor */}
          <rect x="122" y="28" width="76" height="58" rx="4" fill={p.accent} fillOpacity="0.16" stroke={p.accent} strokeWidth="1.9" />
          <text x="160" y="54" textAnchor="middle" fill={p.label} fontSize="13" fontFamily="monospace" fontWeight="700">H₂</text>
          <text x="160" y="70" textAnchor="middle" fill={p.secondary} fontSize="6.8" fontFamily="monospace">ELECTROLYSIS</text>
          {/* Energy output */}
          <path d="M198 56 H232" stroke={p.secondary} strokeWidth="1.8" />
          <polygon points="262,28 240,62 258,62 246,94 276,54 256,54" fill={p.accent} fillOpacity="0.88" />
          <text x="160" y="114" textAnchor="middle" fill={p.muted} fontSize="7.2" fontFamily="monospace">SOLAR → ELECTROLYSIS → FUEL CELL / POWER</text>
        </g>
      );

    case 'signal-analysis':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Scope frame */}
          <rect x="24" y="16" width="272" height="94" rx="3" fill={p.bg} fillOpacity="0.88" stroke={p.accent} strokeWidth="1.8" />
          <line x1="24" y1="63" x2="296" y2="63" stroke={p.gridMajor} strokeWidth="1" strokeDasharray="4 3" />
          <line x1="160" y1="16" x2="160" y2="110" stroke={p.gridMajor} strokeWidth="1" strokeDasharray="4 3" />
          {/* DC + Step signal */}
          <path
            d="M34 86 H88 L104 38 H186 L202 86 H286"
            stroke={p.accent}
            strokeWidth="2.3"
            fill="none"
          />
          {/* FSK HART overlay */}
          <path
            d="M34 70 Q44 60 54 70 T74 60 T94 70 T114 60 T134 70 T154 60 T174 70 T194 60 T214 70 T234 60 T254 70 T274 60 T286 68"
            stroke={p.secondary}
            strokeWidth="1.3"
            fill="none"
            opacity="0.8"
          />
          <text x="36" y="30" fill={p.muted} fontSize="7" fontFamily="monospace">DC + FSK 1.2 / 2.2 kHz</text>
          <text x="284" y="30" textAnchor="end" fill={p.accent} fontSize="7" fontFamily="monospace" fontWeight="700">HART / 0–10 V</text>
          <text x="160" y="125" textAnchor="middle" fill={p.muted} fontSize="7.2" fontFamily="monospace">ANALOG &amp; DIGITAL SUPERIMPOSED WAVEFORM</text>
        </g>
      );
  }
}

export interface TechnicalCoverProps {
  article: Pick<
    KnowledgeArticleCardData,
    | 'slug'
    | 'title'
    | 'category'
    | 'categoryLabel'
    | 'image'
    | 'verifiedThumbnailUrl'
    | 'videoAspectRatio'
  >;
  lang: Lang;
  aspectRatio?: VideoAspectRatio | '16:10';
  className?: string;
}

export default function TechnicalCover({
  article,
  lang,
  aspectRatio = '16:10',
  className = '',
}: TechnicalCoverProps) {
  const rawUid = useId();
  const uid = sanitizeId(rawUid);
  const gridMinorId = `hlcov-g1-${uid}`;
  const gridMajorId = `hlcov-g2-${uid}`;
  const bgGradId = `hlcov-bg-${uid}`;

  const verifiedThumb = getVerifiedCardThumbnail(article);
  const cover = resolveTechnicalCover({
    slug: article.slug,
    title: article.title,
    category: article.category,
  });
  const palette = COVER_SURFACE_PALETTES[cover.tone];

  const aspectClass =
    aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '16:9'
      ? 'aspect-[16/9]'
      : 'aspect-[16/10]';

  if (verifiedThumb) {
    return (
      <div className={`relative overflow-hidden ${aspectClass} ${className}`} style={{ backgroundColor: palette.bg }}>
        <img
          src={verifiedThumb.src}
          alt={verifiedThumb.alt || article.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const isVertical = aspectRatio === '9:16';
  const w = isVertical ? 180 : 320;
  const h = isVertical ? 320 : aspectRatio === '16:9' ? 180 : 200;

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={bgGradId} x1="0" y1="0" x2={w} y2={h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.bg} />
            <stop offset="100%" stopColor={palette.bgEnd} />
          </linearGradient>
          <pattern id={gridMinorId} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke={palette.grid} strokeWidth="0.6" />
          </pattern>
          <pattern id={gridMajorId} width="64" height="64" patternUnits="userSpaceOnUse">
            <rect width="64" height="64" fill={`url(#${gridMinorId})`} />
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke={palette.gridMajor} strokeWidth="0.9" />
          </pattern>
        </defs>

        <rect width={w} height={h} fill={`url(#${bgGradId})`} />
        <rect width={w} height={h} fill={`url(#${gridMajorId})`} opacity="0.85" />

        {/* Subtle technical datum corner ticks */}
        <path
          d={
            isVertical
              ? 'M10 18 V10 H18 M170 18 V10 H162 M10 302 V310 H18 M170 302 V310 H162'
              : `M10 18 V10 H18 M${w - 10} 18 V10 H${w - 18} M10 ${h - 18} V${h - 10} H18 M${w - 10} ${h - 18} V${h - 10} H${w - 18}`
          }
          stroke={palette.border}
          strokeWidth="1.2"
        />

        {/* Top hairline engineering header */}
        <text
          x="18"
          y={isVertical ? 24 : 21}
          fill={palette.secondary}
          fontSize="6.8"
          fontFamily="monospace"
          letterSpacing="1.2"
          fontWeight="600"
        >
          HAILAM E&amp;C
        </text>
        {isVertical && (
          <text
            x={w - 18}
            y="24"
            textAnchor="end"
            fill={palette.muted}
            fontSize="6.8"
            fontFamily="monospace"
            fontWeight="600"
          >
            {cover.schematicCode}
          </text>
        )}

        {/* Full-frame technical schematic artwork */}
        {isVertical ? (
          <g transform="translate(8, 108) scale(0.51)">
            <LandscapeSchematic family={cover.family} p={palette} />
          </g>
        ) : (
          <g transform={`translate(0, ${aspectRatio === '16:9' ? 24 : 30})`}>
            <LandscapeSchematic family={cover.family} p={palette} />
          </g>
        )}

        {/* Unboxed editorial bottom hairline footer (no heavy pill box) */}
        <line
          x1="18"
          y1={h - 26}
          x2={w - 18}
          y2={h - 26}
          stroke={palette.border}
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />
        <text
          x="18"
          y={h - 11.5}
          fill={palette.label}
          fontSize={isVertical ? 7.6 : 8.2}
          fontFamily="Inter, sans-serif"
          fontWeight="600"
          letterSpacing="0.2"
        >
          {cover.badgeLabel[lang]}
        </text>
        {!isVertical && (
          <text
            x={w - 18}
            y={h - 11.5}
            textAnchor="end"
            fill={palette.accent}
            fontSize="6.8"
            fontFamily="monospace"
            fontWeight="700"
          >
            {cover.schematicCode}
          </text>
        )}
      </svg>
    </div>
  );
}
