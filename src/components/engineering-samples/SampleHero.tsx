import React from 'react';
import type {
  EquipmentRecord,
  InstrumentRecord,
  LoopReference,
  SampleDocument,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';
import { SampleHeroDiagram } from './SampleHeroDiagram';

export interface SampleHeroProps {
  readonly lang: SampleLanguage;
  readonly project: SampleProject;
  readonly loopRef: LoopReference;
  readonly loopDocument: SampleDocument;
  readonly instrument: InstrumentRecord;
  readonly junctionBox: EquipmentRecord;
  readonly controller: EquipmentRecord;
}

const HERO_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly eyebrow: string;
      readonly h1: string;
      readonly intro: string;
      readonly primaryCta: string;
      readonly secondaryCta: string;
      readonly rfqHref: string;
    }
  >
> = {
  vi: {
    eyebrow: 'ĐO LƯỜNG & ĐIỀU KHIỂN · KỸ THUẬT THUÊ NGOÀI',
    h1: 'Hồ sơ kỹ thuật mẫu',
    intro:
      'Khám phá cách Hải Lam E&C xây dựng, quản lý và đối chiếu dữ liệu kỹ thuật từ P&ID, Instrument Index đến I/O List, Loop Diagram và báo cáo rà soát hồ sơ.',
    primaryCta: 'Xem bộ hồ sơ mẫu',
    secondaryCta: 'Yêu cầu báo giá',
    rfqHref: '/vi/?service=engineering-outsourcing&intent=quote#contact',
  },
  en: {
    eyebrow: 'INSTRUMENTATION & CONTROL · ENGINEERING OUTSOURCING',
    h1: 'Engineering Sample Portfolio',
    intro:
      'Explore how Hải Lam E&C develops and cross-checks engineering documentation, from P&IDs and instrument indexes to I/O lists, loop diagrams and engineering review reports.',
    primaryCta: 'Explore Sample Documents',
    secondaryCta: 'Request a Quote',
    rfqHref: '/en/?service=engineering-outsourcing&intent=quote#contact',
  },
};

export function SampleHero({
  lang,
  project,
  loopRef,
  loopDocument,
  instrument,
  junctionBox,
  controller,
}: SampleHeroProps): React.ReactElement {
  const copy = HERO_COPY[lang];

  return (
    <section className="hl-samples-hero" aria-labelledby="hl-samples-hero-title">
      <div className="hl-samples-hero-grid" aria-hidden="true" />
      <div className="hl-samples-hero-inner">
        <div className="hl-samples-hero-content">
          <p className="hl-samples-hero-eyebrow">{copy.eyebrow}</p>
          <h1 id="hl-samples-hero-title" className="hl-samples-hero-title">
            {copy.h1}
          </h1>
          <p className="hl-samples-hero-intro">{copy.intro}</p>
          <div className="hl-samples-hero-actions">
            <a href="#sample-documents" className="hl-samples-btn hl-samples-btn--primary">
              <span>{copy.primaryCta}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <a href={copy.rfqHref} className="hl-samples-btn hl-samples-btn--secondary">
              <span>{copy.secondaryCta}</span>
            </a>
          </div>
        </div>

        <div className="hl-samples-hero-preview">
          <SampleHeroDiagram
            lang={lang}
            project={project}
            loopRef={loopRef}
            loopDocument={loopDocument}
            instrument={instrument}
            junctionBox={junctionBox}
            controller={controller}
          />
        </div>
      </div>
    </section>
  );
}
