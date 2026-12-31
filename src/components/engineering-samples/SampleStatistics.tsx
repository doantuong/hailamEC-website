import React from 'react';
import type {
  EngineeringReviewSummary,
  SampleLanguage,
  SampleProject,
} from '../../engineering-samples/types';

export interface SampleStatisticsProps {
  readonly lang: SampleLanguage;
  readonly summary: EngineeringReviewSummary;
  readonly project: SampleProject;
}

const STATS_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly contextLabel: string;
      readonly instrumentsLabel: string;
      readonly ioLabel: string;
      readonly documentsLabel: string;
      readonly findingsLabel: string;
      readonly disclaimerTitle: string;
    }
  >
> = {
  vi: {
    contextLabel: 'Thông tin bộ hồ sơ minh họa',
    instrumentsLabel: 'Thiết bị đo và điều khiển',
    ioLabel: 'Điểm tín hiệu I/O',
    documentsLabel: 'Hồ sơ kỹ thuật mẫu',
    findingsLabel: 'Sai lệch minh họa',
    disclaimerTitle: 'Lưu ý phạm vi kỹ thuật',
  },
  en: {
    contextLabel: 'Sample Package Summary',
    instrumentsLabel: 'Instrument Tags',
    ioLabel: 'I/O Points',
    documentsLabel: 'Sample Documents',
    findingsLabel: 'Illustrative Findings',
    disclaimerTitle: 'Technical Scope Notice',
  },
};

function formatTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export function SampleStatistics({
  lang,
  summary,
  project,
}: SampleStatisticsProps): React.ReactElement {
  const copy = STATS_COPY[lang];

  const items = [
    { key: 'instruments', value: summary.totalInstrumentTags, label: copy.instrumentsLabel },
    { key: 'io', value: summary.ioSummary.total, label: copy.ioLabel },
    { key: 'documents', value: summary.totalSampleDocuments, label: copy.documentsLabel },
    { key: 'findings', value: summary.totalFindings, label: copy.findingsLabel },
  ] as const;

  return (
    <section className="hl-samples-stats" aria-labelledby="hl-samples-stats-heading">
      <div className="hl-samples-container hl-samples-container--stats">
        <h2 id="hl-samples-stats-heading" className="hl-samples-stats-kicker">
          {copy.contextLabel}
        </h2>

        <dl className="hl-samples-stats-grid">
          {items.map((item) => (
            <div key={item.key} className="hl-samples-stat-card">
              <dd className="hl-samples-stat-value">{formatTwoDigits(item.value)}</dd>
              <dt className="hl-samples-stat-label">{item.label}</dt>
            </div>
          ))}
        </dl>

        <aside className="hl-samples-disclaimer" aria-labelledby="hl-samples-disclaimer-heading">
          <svg
            className="hl-samples-disclaimer-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9.5" />
            <line x1="12" y1="10" x2="12" y2="16" />
            <circle cx="12" cy="7" r="0.6" fill="currentColor" stroke="none" />
          </svg>
          <div className="hl-samples-disclaimer-body">
            <h3 id="hl-samples-disclaimer-heading" className="hl-samples-disclaimer-title">
              {copy.disclaimerTitle}
            </h3>
            <p>{project.disclaimer[lang]}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
