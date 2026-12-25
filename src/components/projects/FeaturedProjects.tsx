import React from 'react';
import {
  extractPublicSearchText,
  normalizeProjectSearchText,
} from '../../projects/project-filters';
import type { PublicProjectCardViewModel } from '../../projects/public-view-models';
import type { ProjectLang } from '../../projects/types';
import { ProjectCard } from './ProjectCard';

export interface FeaturedProjectsProps {
  items: readonly PublicProjectCardViewModel[];
  lang: ProjectLang;
  itemOrderMap?: ReadonlyMap<string, number>;
  renderInlineFallbackDiagram?: boolean;
}

const FEATURED_COPY: Readonly<
  Record<ProjectLang, { heading: string; subtitle: string }>
> = {
  vi: {
    heading: 'Hồ sơ tiêu biểu',
    subtitle: 'Các dự án, gói hồ sơ kỹ thuật và giải pháp được ưu tiên giới thiệu.',
  },
  en: {
    heading: 'Featured Projects & References',
    subtitle: 'Highlighted engineering deliveries, I&C packages, and technical references.',
  },
};

export function FeaturedProjects({
  items,
  lang,
  itemOrderMap,
  renderInlineFallbackDiagram = true,
}: FeaturedProjectsProps) {
  const visibleItems = items.slice(0, 3);
  if (visibleItems.length === 0) {
    return null;
  }

  const copy = FEATURED_COPY[lang];
  const layoutClass =
    visibleItems.length === 1
      ? 'hl-project-featured-grid hl-project-featured-grid--single'
      : visibleItems.length === 2
        ? 'hl-project-featured-grid hl-project-featured-grid--pair'
        : 'hl-project-featured-grid hl-project-featured-grid--triple';

  const renderWrappedCard = (
    item: PublicProjectCardViewModel,
    fallbackIndex: number,
    variant: 'default' | 'featured' | 'compact'
  ) => (
    <div
      key={item.id}
      className="hl-project-grid-item"
      data-hl-project-item
      data-sort-index={itemOrderMap?.get(item.id) ?? fallbackIndex}
      data-discipline={item.primaryDiscipline}
      data-record-type={item.recordType}
      data-industry={item.industry}
      data-featured="1"
      data-search-text={normalizeProjectSearchText(extractPublicSearchText(item))}
    >
      <ProjectCard
        card={item}
        lang={lang}
        variant={variant}
        renderInlineFallbackDiagram={renderInlineFallbackDiagram}
      />
    </div>
  );

  return (
    <section
      className="hl-project-section"
      aria-labelledby="hl-project-featured-heading"
      data-hl-featured-section
    >
      <div className="hl-project-section-head">
        <h2 id="hl-project-featured-heading" className="hl-project-h2">
          {copy.heading}
        </h2>
        <p className="hl-project-section-sub">{copy.subtitle}</p>
      </div>

      {visibleItems.length === 3 ? (
        <div className={layoutClass}>
          <div className="hl-project-featured-slot-lead">
            {renderWrappedCard(visibleItems[0], 0, 'featured')}
          </div>
          <div className="hl-project-featured-stack">
            {renderWrappedCard(visibleItems[1], 1, 'compact')}
            {renderWrappedCard(visibleItems[2], 2, 'compact')}
          </div>
        </div>
      ) : (
        <div className={layoutClass}>
          {visibleItems.map((item, idx) =>
            renderWrappedCard(
              item,
              idx,
              visibleItems.length === 1 && idx === 0 ? 'featured' : 'default'
            )
          )}
        </div>
      )}
    </section>
  );
}

export default FeaturedProjects;
