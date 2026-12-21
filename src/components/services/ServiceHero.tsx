import React from 'react';
import type { Lang, ServicePageData } from '../../services/types';
import { ServiceHeroDiagram } from './ServiceDiagrams';

interface ServiceHeroProps {
  service: ServicePageData;
  lang: Lang;
}

export function ServiceHero({ service, lang }: ServiceHeroProps) {
  const { hero } = service;
  return (
    <section className="relative overflow-hidden bg-[#101B1A] svc-grid-surface border-b border-[#55E6C1]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
        >
          <a href={`/${lang}/`} className="hover:text-[#55E6C1] transition-colors">
            {lang === 'vi' ? 'Trang chủ' : 'Home'}
          </a>
          <span aria-hidden="true" className="text-slate-500">
            /
          </span>
          <a href={`/${lang}/#services`} className="hover:text-[#55E6C1] transition-colors">
            {lang === 'vi' ? 'Dịch vụ' : 'Services'}
          </a>
          <span aria-hidden="true" className="text-slate-500">
            /
          </span>
          <span className="text-white font-medium" aria-current="page">
            {service.breadcrumbLabel[lang]}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#55E6C1]">
              {hero.eyebrow[lang]}
            </p>
            <h1 className="svc-balance mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-bold leading-[1.12] tracking-tight text-white">
              {hero.h1[lang]}
            </h1>
            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-slate-200 max-w-[58ch]">
              {hero.description[lang]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`/${lang}/?service=${service.slug}&intent=quote#contact`}
                className="svc-interactive inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-md bg-[#C81010] hover:bg-[#A30E0E] text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]"
              >
                {hero.primaryCta[lang]}
              </a>
              <a
                href="#deliverables"
                className="svc-interactive inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md border border-[#55E6C1]/45 bg-[#124E40]/35 hover:bg-[#124E40]/65 text-sm font-semibold text-[#F5F8F7] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]"
              >
                {hero.secondaryCta[lang]}
              </a>
            </div>

            <p className="mt-6 pt-5 border-t border-white/10 text-xs leading-relaxed text-slate-300 max-w-[56ch]">
              {hero.audienceNote[lang]}
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure
              data-service-diagram-figure="true"
              className="rounded-md border border-[#55E6C1]/25 bg-[#0C1514] p-3 sm:p-4"
            >
              {service.slug !== 'engineering-outsourcing' ? (
                <ServiceHeroDiagram slug={service.slug} lang={lang} />
              ) : (
              <svg
                viewBox="0 0 600 420"
                className="w-full h-auto block"
                role="img"
                aria-label={
                  lang === 'vi'
                    ? 'Sơ đồ luồng hồ sơ kỹ thuật minh họa từ P&ID đến Instrument Index, Datasheet, I/O List, Loop Diagram và Cable Schedule'
                    : 'Illustrative engineering documentation workflow from P&ID to Instrument Index, Datasheet, I/O List, Loop Diagram and Cable Schedule'
                }
              >
                <defs>
                  <pattern
                    id="hlDraftGrid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="#55E6C1"
                      strokeOpacity="0.08"
                      strokeWidth="0.75"
                    />
                  </pattern>
                  <marker
                    id="hlArrow"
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

                {/* Sheet background & engineering border */}
                <rect x="0" y="0" width="600" height="420" fill="#0E1918" rx="4" />
                <rect x="0" y="0" width="600" height="420" fill="url(#hlDraftGrid)" rx="4" />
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

                {/* Corner registration ticks */}
                <path d="M10 34 H18 M10 386 H18 M590 34 H582 M590 386 H582" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                <text x="24" y="29" fill="#55E6C1" fillOpacity="0.75" fontSize="9" fontFamily="'JetBrains Mono', monospace" letterSpacing="0.08em">
                  I&amp;C DOCUMENTATION FLOW · ILLUSTRATIVE
                </text>
                <text x="576" y="29" textAnchor="end" fill="#94A3B8" fontSize="9" fontFamily="'JetBrains Mono', monospace">
                  SHEET 01 / 01
                </text>

                {/* Connector lines: orthogonal engineering leaders */}
                {/* 01 -> 02 */}
                <line x1="186" y1="108" x2="218" y2="108" stroke="#55E6C1" strokeWidth="1.4" markerEnd="url(#hlArrow)" />
                {/* 02 -> 03 */}
                <line x1="382" y1="108" x2="414" y2="108" stroke="#55E6C1" strokeWidth="1.4" markerEnd="url(#hlArrow)" />
                {/* 03 -> 04 (orthogonal drop down) */}
                <path d="M 498 164 L 498 190 L 104 190 L 104 214" fill="none" stroke="#55E6C1" strokeOpacity="0.8" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#hlArrow)" />
                {/* Cross-ref line from 02 straight down to 04 */}
                <path d="M 300 164 L 300 190" fill="none" stroke="#087F65" strokeWidth="1.1" strokeDasharray="2 3" />
                {/* 04 -> 05 */}
                <line x1="186" y1="274" x2="218" y2="274" stroke="#55E6C1" strokeWidth="1.4" markerEnd="url(#hlArrow)" />
                {/* 05 -> 06 */}
                <line x1="382" y1="274" x2="414" y2="274" stroke="#55E6C1" strokeWidth="1.4" markerEnd="url(#hlArrow)" />

                {/* Node 01: P&ID */}
                <g transform="translate(24,52)">
                  <rect width="162" height="112" rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                  <rect width="162" height="22" rx="4" fill="#124E40" />
                  <rect y="18" width="162" height="4" fill="#124E40" />
                  <text x="10" y="14.5" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">01 · P&amp;ID</text>
                  {/* Pipe & ISA bubbles */}
                  <line x1="16" y1="78" x2="146" y2="78" stroke="#94A3B8" strokeWidth="2.2" />
                  <path d="M74 70 L90 86 L90 70 L74 86 Z" fill="#132220" stroke="#55E6C1" strokeWidth="1.2" />
                  <line x1="38" y1="54" x2="38" y2="78" stroke="#55E6C1" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="38" cy="48" r="12" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.2" />
                  <line x1="26" y1="48" x2="50" y2="48" stroke="#55E6C1" strokeWidth="0.8" />
                  <text x="38" y="45.5" textAnchor="middle" fill="#F5F8F7" fontSize="6.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">PT</text>
                  <text x="38" y="54.5" textAnchor="middle" fill="#94A3B8" fontSize="6" fontFamily="'JetBrains Mono', monospace">101</text>

                  <line x1="122" y1="54" x2="122" y2="78" stroke="#55E6C1" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="122" cy="48" r="12" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.2" />
                  <line x1="110" y1="48" x2="134" y2="48" stroke="#55E6C1" strokeWidth="0.8" />
                  <text x="122" y="45.5" textAnchor="middle" fill="#F5F8F7" fontSize="6.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">FT</text>
                  <text x="122" y="54.5" textAnchor="middle" fill="#94A3B8" fontSize="6" fontFamily="'JetBrains Mono', monospace">102</text>

                  <text x="10" y="100" fill="#CBD5E1" fontSize="8.5" fontFamily="'Inter', sans-serif">Process tags &amp; line refs</text>
                </g>

                {/* Node 02: Instrument Index */}
                <g transform="translate(220,52)">
                  <rect width="162" height="112" rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                  <rect width="162" height="22" rx="4" fill="#124E40" />
                  <rect y="18" width="162" height="4" fill="#124E40" />
                  <text x="10" y="14.5" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">02 · INSTRUMENT INDEX</text>
                  {/* Mini register table */}
                  <rect x="12" y="34" width="138" height="52" fill="#0E1918" stroke="#334155" strokeWidth="0.9" />
                  <line x1="12" y1="47" x2="150" y2="47" stroke="#55E6C1" strokeOpacity="0.4" strokeWidth="0.9" />
                  <line x1="12" y1="60" x2="150" y2="60" stroke="#334155" strokeWidth="0.7" />
                  <line x1="12" y1="73" x2="150" y2="73" stroke="#334155" strokeWidth="0.7" />
                  <line x1="56" y1="34" x2="56" y2="86" stroke="#334155" strokeWidth="0.7" />
                  <line x1="102" y1="34" x2="102" y2="86" stroke="#334155" strokeWidth="0.7" />
                  <text x="17" y="43" fill="#55E6C1" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">TAG</text>
                  <text x="61" y="43" fill="#55E6C1" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">TYPE</text>
                  <text x="107" y="43" fill="#55E6C1" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">SIGNAL</text>
                  <text x="17" y="56" fill="#E2E8F0" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">PT-101</text>
                  <text x="61" y="56" fill="#94A3B8" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">Press.</text>
                  <text x="107" y="56" fill="#94A3B8" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">4–20mA</text>
                  <text x="17" y="69" fill="#E2E8F0" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">FT-102</text>
                  <text x="61" y="69" fill="#94A3B8" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">Flow</text>
                  <text x="107" y="69" fill="#94A3B8" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">4–20mA</text>
                  <text x="17" y="82" fill="#E2E8F0" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">LT-103</text>
                  <text x="61" y="82" fill="#94A3B8" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">Level</text>
                  <text x="107" y="82" fill="#94A3B8" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">4–20mA</text>
                  <text x="10" y="100" fill="#CBD5E1" fontSize="8.5" fontFamily="'Inter', sans-serif">Normalized tag register</text>
                </g>

                {/* Node 03: Instrument Datasheet */}
                <g transform="translate(416,52)">
                  <rect width="160" height="112" rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                  <rect width="160" height="22" rx="4" fill="#124E40" />
                  <rect y="18" width="160" height="4" fill="#124E40" />
                  <text x="10" y="14.5" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">03 · DATASHEET</text>
                  {/* Spec sheet lines */}
                  <rect x="14" y="34" width="132" height="52" fill="#0E1918" stroke="#334155" strokeWidth="0.9" />
                  <text x="20" y="45" fill="#55E6C1" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">SPECIFICATION SHEET</text>
                  <line x1="20" y1="53" x2="72" y2="53" stroke="#64748B" strokeWidth="2" />
                  <line x1="82" y1="53" x2="138" y2="53" stroke="#94A3B8" strokeWidth="2" />
                  <line x1="20" y1="62" x2="64" y2="62" stroke="#64748B" strokeWidth="2" />
                  <line x1="82" y1="62" x2="130" y2="62" stroke="#94A3B8" strokeWidth="2" />
                  <line x1="20" y1="71" x2="68" y2="71" stroke="#64748B" strokeWidth="2" />
                  <line x1="82" y1="71" x2="136" y2="71" stroke="#94A3B8" strokeWidth="2" />
                  <line x1="20" y1="80" x2="58" y2="80" stroke="#64748B" strokeWidth="2" />
                  <line x1="82" y1="80" x2="122" y2="80" stroke="#55E6C1" strokeOpacity="0.65" strokeWidth="2" />
                  <text x="10" y="100" fill="#CBD5E1" fontSize="8.5" fontFamily="'Inter', sans-serif">Range, material &amp; notes</text>
                </g>

                {/* Node 04: I/O List */}
                <g transform="translate(24,218)">
                  <rect width="162" height="112" rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                  <rect width="162" height="22" rx="4" fill="#124E40" />
                  <rect y="18" width="162" height="4" fill="#124E40" />
                  <text x="10" y="14.5" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">04 · I/O LIST</text>
                  {/* Signal channel bars */}
                  <g fontFamily="'JetBrains Mono', monospace" fontSize="7">
                    <rect x="14" y="36" width="28" height="13" fill="#0E1918" stroke="#55E6C1" strokeOpacity="0.5" />
                    <text x="28" y="45" textAnchor="middle" fill="#55E6C1">AI</text>
                    <line x1="50" y1="42.5" x2="132" y2="42.5" stroke="#55E6C1" strokeWidth="4" strokeOpacity="0.7" />
                    <rect x="14" y="54" width="28" height="13" fill="#0E1918" stroke="#087F65" />
                    <text x="28" y="63" textAnchor="middle" fill="#A7F3D0">AO</text>
                    <line x1="50" y1="60.5" x2="96" y2="60.5" stroke="#087F65" strokeWidth="4" />
                    <rect x="14" y="72" width="28" height="13" fill="#0E1918" stroke="#94A3B8" strokeOpacity="0.6" />
                    <text x="28" y="81" textAnchor="middle" fill="#E2E8F0">DI/O</text>
                    <line x1="50" y1="78.5" x2="146" y2="78.5" stroke="#64748B" strokeWidth="4" />
                  </g>
                  <text x="10" y="100" fill="#CBD5E1" fontSize="8.5" fontFamily="'Inter', sans-serif">AI / AO / DI / DO mapping</text>
                </g>

                {/* Node 05: Loop Diagram */}
                <g transform="translate(220,218)">
                  <rect width="162" height="112" rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                  <rect width="162" height="22" rx="4" fill="#124E40" />
                  <rect y="18" width="162" height="4" fill="#124E40" />
                  <text x="10" y="14.5" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">05 · LOOP DIAGRAM</text>
                  {/* Field -> JB -> PLC schematic */}
                  <text x="32" y="40" textAnchor="middle" fill="#94A3B8" fontSize="6" fontFamily="'JetBrains Mono', monospace">FIELD</text>
                  <text x="81" y="40" textAnchor="middle" fill="#94A3B8" fontSize="6" fontFamily="'JetBrains Mono', monospace">JB</text>
                  <text x="131" y="40" textAnchor="middle" fill="#94A3B8" fontSize="6" fontFamily="'JetBrains Mono', monospace">PLC</text>

                  <circle cx="32" cy="61" r="11" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.2" />
                  <text x="32" y="63.5" textAnchor="middle" fill="#F5F8F7" fontSize="6.5" fontFamily="'JetBrains Mono', monospace">TX</text>

                  <rect x="68" y="48" width="26" height="26" fill="#0E1918" stroke="#94A3B8" strokeWidth="1" />
                  <circle cx="81" cy="56" r="2.2" fill="#55E6C1" />
                  <circle cx="81" cy="66" r="2.2" fill="#55E6C1" />

                  <rect x="114" y="48" width="34" height="26" fill="#0E1918" stroke="#55E6C1" strokeWidth="1.2" />
                  <text x="131" y="63" textAnchor="middle" fill="#55E6C1" fontSize="6.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">AI-01</text>

                  <line x1="43" y1="56" x2="79" y2="56" stroke="#55E6C1" strokeWidth="1.1" />
                  <line x1="43" y1="66" x2="79" y2="66" stroke="#087F65" strokeWidth="1.1" />
                  <line x1="83" y1="56" x2="114" y2="56" stroke="#55E6C1" strokeWidth="1.1" />
                  <line x1="83" y1="66" x2="114" y2="66" stroke="#087F65" strokeWidth="1.1" />
                  <text x="10" y="100" fill="#CBD5E1" fontSize="8.5" fontFamily="'Inter', sans-serif">Terminal-to-terminal check</text>
                </g>

                {/* Node 06: Cable Schedule */}
                <g transform="translate(416,218)">
                  <rect width="160" height="112" rx="4" fill="#132220" stroke="#55E6C1" strokeOpacity="0.45" strokeWidth="1" />
                  <rect width="160" height="22" rx="4" fill="#124E40" />
                  <rect y="18" width="160" height="4" fill="#124E40" />
                  <text x="10" y="14.5" fill="#F5F8F7" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">06 · CABLE SCHEDULE</text>
                  {/* Multi-core routing graphic */}
                  <rect x="14" y="34" width="132" height="52" fill="#0E1918" stroke="#334155" strokeWidth="0.9" />
                  <g fontFamily="'JetBrains Mono', monospace" fontSize="6.5">
                    <text x="20" y="47" fill="#55E6C1">CBL-I-101</text>
                    <line x1="68" y1="44.5" x2="138" y2="44.5" stroke="#55E6C1" strokeWidth="1.4" />
                    <text x="20" y="61" fill="#E2E8F0">CBL-I-102</text>
                    <line x1="68" y1="58.5" x2="138" y2="58.5" stroke="#087F65" strokeWidth="1.4" />
                    <text x="20" y="75" fill="#94A3B8">CBL-D-104</text>
                    <line x1="68" y1="72.5" x2="138" y2="72.5" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2" />
                  </g>
                  <text x="10" y="100" fill="#CBD5E1" fontSize="8.5" fontFamily="'Inter', sans-serif">Core allocation &amp; routing</text>
                </g>

                {/* Engineering Title Block */}
                <g transform="translate(24,352)">
                  <rect width="552" height="44" fill="#0B1312" stroke="#55E6C1" strokeOpacity="0.3" strokeWidth="0.9" />
                  <line x1="286" y1="0" x2="286" y2="44" stroke="#55E6C1" strokeOpacity="0.25" strokeWidth="0.9" />
                  <line x1="436" y1="0" x2="436" y2="44" stroke="#55E6C1" strokeOpacity="0.25" strokeWidth="0.9" />
                  <text x="12" y="17" fill="#94A3B8" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">DISCIPLINE</text>
                  <text x="12" y="33" fill="#F5F8F7" fontSize="9.5" fontWeight="600" fontFamily="'Inter', sans-serif">Electrical, Instrumentation &amp; Control (I&amp;C)</text>
                  <text x="298" y="17" fill="#94A3B8" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">PREPARED BY</text>
                  <text x="298" y="33" fill="#55E6C1" fontSize="9.5" fontWeight="700" fontFamily="'JetBrains Mono', monospace">HAILAM E&amp;C</text>
                  <text x="448" y="17" fill="#94A3B8" fontSize="7.5" fontFamily="'JetBrains Mono', monospace">STATUS</text>
                  <text x="448" y="33" fill="#E2E8F0" fontSize="9" fontWeight="600" fontFamily="'JetBrains Mono', monospace">ILLUSTRATIVE</text>
                </g>
              </svg>
              )}
              <div className="mt-2.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                <figcaption className="text-[11px] leading-relaxed text-slate-400">
                  {hero.diagramCaption[lang]}
                </figcaption>
                <button
                  type="button"
                  data-diagram-zoom-trigger="true"
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  className="svc-interactive svc-diagram-zoom-btn shrink-0 self-start inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded border border-[#55E6C1]/40 bg-[#124E40]/40 hover:bg-[#124E40]/75 text-[12px] font-medium text-[#F5F8F7] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]"
                >
                  <svg
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 text-[#55E6C1]"
                  >
                    <polyline points="10 2 14 2 14 6" />
                    <polyline points="6 14 2 14 2 10" />
                    <line x1="14" y1="2" x2="9.5" y2="6.5" />
                    <line x1="2" y1="14" x2="6.5" y2="9.5" />
                  </svg>
                  <span>{lang === 'vi' ? 'Phóng to sơ đồ' : 'Enlarge diagram'}</span>
                </button>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
