import React from 'react';
import {
  AS_RECEIVED_FINDINGS,
  AS_RECEIVED_SAMPLE,
  CABLE_RECORDS,
  EQUIPMENT_RECORDS,
  INSTRUMENT_RECORDS,
  PT101_LOOP_REFERENCE,
  RECONCILED_FINDINGS_R01,
  RECONCILED_SAMPLE_R01,
  SAMPLE_DOCUMENTS,
  computeEngineeringReviewSummary,
} from '../../engineering-samples';
import type { SampleLanguage, SampleProject } from '../../engineering-samples/types';
import { SampleCommercialCta } from './SampleCommercialCta';
import { SampleDocumentRegister } from './SampleDocumentRegister';
import { SampleHero } from './SampleHero';
import { SampleProjectOverview } from './SampleProjectOverview';
import {
  SampleReviewSpotlight,
  computeDr002ComparisonModel,
} from './SampleReviewSpotlight';
import { SampleStatistics } from './SampleStatistics';
import { SampleTraceability } from './SampleTraceability';

export interface EngineeringSamplesPageProps {
  readonly lang: SampleLanguage;
  readonly project: SampleProject;
}

const BREADCRUMB_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly homeLabel: string;
      readonly breadcrumbCurrent: string;
    }
  >
> = {
  vi: {
    homeLabel: 'Trang chủ',
    breadcrumbCurrent: 'Hồ sơ kỹ thuật mẫu',
  },
  en: {
    homeLabel: 'Home',
    breadcrumbCurrent: 'Engineering Sample Portfolio',
  },
};

function requireById<T>(item: T | undefined, label: string): T {
  if (item === undefined) {
    throw new Error(`EngineeringSamplesPage missing required Phase 12L.1 record: ${label}`);
  }
  return item;
}

/**
 * Phase 12L.2C SSR page shell for `/vi/engineering-samples/` and `/en/engineering-samples/`.
 * Renders strictly from the Phase 12L.1 unified dataset:
 * Breadcrumb → Hero & PT-101 SVG → Overview → Statistics & Disclaimer
 * → Document Register → Data Traceability → Review Spotlight (DR-002) → Commercial Engagement & Final RFQ Strip.
 */
export function EngineeringSamplesPage({
  lang,
  project,
}: EngineeringSamplesPageProps): React.ReactElement {
  const breadcrumb = BREADCRUMB_COPY[lang];
  const homeHref = `/${lang}/`;

  const loopDocument = requireById(
    SAMPLE_DOCUMENTS.find((doc) => doc.id === 'ES-05'),
    'SAMPLE_DOCUMENTS[ES-05]'
  );
  const instrument = requireById(
    INSTRUMENT_RECORDS.find((rec) => rec.tag === PT101_LOOP_REFERENCE.instrumentTag),
    `INSTRUMENT_RECORDS[${PT101_LOOP_REFERENCE.instrumentTag}]`
  );
  const junctionBox = requireById(
    EQUIPMENT_RECORDS.find((eq) => eq.equipmentId === PT101_LOOP_REFERENCE.junctionBoxId),
    `EQUIPMENT_RECORDS[${PT101_LOOP_REFERENCE.junctionBoxId}]`
  );
  const controller = requireById(
    EQUIPMENT_RECORDS.find((eq) => eq.equipmentId === PT101_LOOP_REFERENCE.systemId),
    `EQUIPMENT_RECORDS[${PT101_LOOP_REFERENCE.systemId}]`
  );
  const summary = computeEngineeringReviewSummary(
    RECONCILED_SAMPLE_R01,
    RECONCILED_FINDINGS_R01
  );
  const dr002Model = computeDr002ComparisonModel(
    AS_RECEIVED_SAMPLE,
    AS_RECEIVED_FINDINGS,
    12
  );

  return (
    <div id="engineering-samples" className="hl-samples">
      <div className="hl-samples-breadcrumb-bar">
        <div className="hl-samples-container hl-samples-container--breadcrumb">
          <nav className="hl-samples-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href={homeHref}>{breadcrumb.homeLabel}</a>
              </li>
              <li className="hl-samples-breadcrumb-sep" aria-hidden="true">
                /
              </li>
              <li>
                <span aria-current="page">{breadcrumb.breadcrumbCurrent}</span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <SampleHero
        lang={lang}
        project={project}
        loopRef={PT101_LOOP_REFERENCE}
        loopDocument={loopDocument}
        instrument={instrument}
        junctionBox={junctionBox}
        controller={controller}
      />

      <SampleProjectOverview lang={lang} project={project} />

      <SampleStatistics lang={lang} summary={summary} project={project} />

      <SampleDocumentRegister
        lang={lang}
        documents={SAMPLE_DOCUMENTS}
        instruments={INSTRUMENT_RECORDS}
      />

      <section className="hl-es-files" aria-labelledby="sample-files-title">
        <h2 id="sample-files-title">{lang === 'vi' ? 'Tải hồ sơ mẫu' : 'Download sample files'}</h2>
        <p>{lang === 'vi'
          ? 'HL-DEMO-WTP-001 · R01 · Dữ liệu minh họa, không dùng để thi công.'
          : 'HL-DEMO-WTP-001 · R01 · Illustrative data, not for construction.'}</p>
        <div>
          {[
            ['Portfolio', 'pdf', 'Tổng hợp 9 hồ sơ', 'Portfolio summary', 'PDF · 9'],
            ['Review', 'pdf', 'Báo cáo rà soát', 'Review report', 'PDF · 2'],
            ['Engineering', 'xlsx', 'Bảng dữ liệu kỹ thuật', 'Engineering workbook', 'XLSX · 9'],
            ['CSV', 'zip', 'Dữ liệu CSV', 'CSV tables', 'ZIP · 9'],
          ].map(([file, ext, vi, en, format]) => (
            <a key={file} download href={`/engineering-samples/HaiLam-${file}-${lang.toUpperCase()}-R01.${ext}`}>
              {lang === 'vi' ? vi : en}
              <span>{format} {ext === 'pdf' ? (lang === 'vi' ? 'trang' : 'pages')
                : ext === 'zip' ? (lang === 'vi' ? 'tệp' : 'files') : (lang === 'vi' ? 'bảng' : 'sheets')} ↓</span>
            </a>
          ))}
        </div>
      </section>

      <SampleTraceability
        lang={lang}
        instrument={instrument}
        loopRef={PT101_LOOP_REFERENCE}
        junctionBox={junctionBox}
        controller={controller}
        cables={CABLE_RECORDS}
      />

      <SampleReviewSpotlight lang={lang} model={dr002Model} />

      <SampleCommercialCta lang={lang} />
    </div>
  );
}
