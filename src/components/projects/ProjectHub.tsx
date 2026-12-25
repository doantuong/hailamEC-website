import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CANONICAL_SERVICE_LINKS } from '../../knowledge/service-mapping';
import type { CapabilityDiagramType } from '../../projects/capabilities';
import {
  DEFAULT_PROJECT_FILTER_STATE,
  computeProjectHubDisplayState,
  extractPublicSearchText,
  normalizeProjectSearchText,
  resolveProjectFilterOptions,
  type ProjectFilterState,
} from '../../projects/project-filters';
import type { PublicProjectPortfolioCollection } from '../../projects/public-view-models';
import type { ProjectLang } from '../../projects/types';
import type { ServiceSlug } from '../../services/types';
import { CapabilityDiagram } from './CapabilityDiagram';
import { FeaturedProjects } from './FeaturedProjects';
import { ProjectCard, resolveDiagramTypeForDiscipline } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';

export interface ProjectHubProps {
  collection: PublicProjectPortfolioCollection;
  initialFilterState?: Partial<ProjectFilterState>;
}

const APPROVED_SERVICE_ORDER: readonly ServiceSlug[] = [
  'instrumentation-control',
  'engineering-outsourcing',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'commissioning-troubleshooting',
];

const HUB_COPY: Readonly<
  Record<
    ProjectLang,
    {
      breadcrumbHome: string;
      breadcrumbProjects: string;
      eyebrow: string;
      h1: string;
      lead: string;
      primaryHeroCta: string;
      secondaryHeroCta: string;
      teamNoticeLabel: string;
      teamNoticeBody: string;
      catalogHeading: string;
      additionalHeading: string;
      browseHeading: string;
      filteredHeading: string;
      emptyTitle: string;
      emptyDesc: string;
      clearFilters: string;
      capabilitiesHeading: string;
      capabilitiesDesc: string;
      ctaEyebrow: string;
      ctaHeading: string;
      ctaDesc: string;
      ctaPrimary: string;
      ctaSecondary: string;
    }
  >
> = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbProjects: 'Dự án',
    eyebrow: 'HAILAM E&C · PROJECT PORTFOLIO',
    h1: 'Dự án & Hồ sơ năng lực thực tế',
    lead: 'Tổng hợp các dự án kỹ thuật, hồ sơ thiết kế I&C, tích hợp PLC/SCADA, cung cấp thiết bị và dịch vụ chạy thử do Hải Lam E&C thực hiện hoặc đã được xác minh minh bạch.',
    primaryHeroCta: 'Thảo luận nhu cầu dự án',
    secondaryHeroCta: 'Khám phá dịch vụ kỹ thuật',
    teamNoticeLabel: 'MINH BẠCH HỒ SƠ',
    teamNoticeBody:
      'Một số hồ sơ thuộc nhóm kinh nghiệm chuyên môn trước đây của đội ngũ kỹ sư chủ chốt và được ghi rõ trực tiếp trên từng thẻ hồ sơ để phân biệt với hợp đồng do HAILAM E&C trực tiếp ký kết.',
    catalogHeading: 'Danh mục dự án & hồ sơ năng lực',
    additionalHeading: 'Tất cả dự án & hồ sơ khác',
    browseHeading: 'Tìm kiếm & Lọc hồ sơ',
    filteredHeading: 'Kết quả lọc hồ sơ',
    emptyTitle: 'Không tìm thấy hồ sơ phù hợp.',
    emptyDesc: 'Thử thay đổi từ khóa hoặc bộ lọc.',
    clearFilters: 'Xóa bộ lọc',
    capabilitiesHeading: 'Khám phá năng lực kỹ thuật',
    capabilitiesDesc:
      'Xem chi tiết các dịch vụ kỹ thuật, chuẩn bàn giao hồ sơ và giải pháp tự động hóa công nghiệp của HAILAM E&C.',
    ctaEyebrow: 'COMMERCIAL & ENGINEERING INQUIRY',
    ctaHeading: 'Bạn cần hỗ trợ cho dự án công nghiệp tiếp theo?',
    ctaDesc:
      'Trao đổi với đội ngũ kỹ sư Hải Lam E&C về hồ sơ I&C, hệ thống PLC/SCADA, cung cấp thiết bị hoặc chạy thử tại hiện trường.',
    ctaPrimary: 'Trao đổi với kỹ sư',
    ctaSecondary: 'Yêu cầu hồ sơ mẫu',
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbProjects: 'Projects',
    eyebrow: 'HAILAM E&C · PROJECT PORTFOLIO',
    h1: 'Engineering Projects & Technical References',
    lead: 'Verified engineering projects, I&C documentation packages, PLC/SCADA integration, equipment supply and commissioning references delivered or documented by HAILAM E&C.',
    primaryHeroCta: 'Discuss Your Project Scope',
    secondaryHeroCta: 'Explore Engineering Services',
    teamNoticeLabel: 'RECORD TRANSPARENCY',
    teamNoticeBody:
      'Selected references document prior professional experience of key engineers and are explicitly labeled on each card to distinguish them from contracts signed and delivered directly by HAILAM E&C.',
    catalogHeading: 'Project & Reference Directory',
    additionalHeading: 'Additional Projects & References',
    browseHeading: 'Search & Filter References',
    filteredHeading: 'Filtered Records',
    emptyTitle: 'No matching references found.',
    emptyDesc: 'Try another keyword or adjust your filters.',
    clearFilters: 'Clear filters',
    capabilitiesHeading: 'Explore Our Engineering Capabilities',
    capabilitiesDesc:
      'Review our six core industrial engineering services, technical documentation standards, and field execution support.',
    ctaEyebrow: 'COMMERCIAL & ENGINEERING INQUIRY',
    ctaHeading: 'Need Engineering Support for Your Next Industrial Project?',
    ctaDesc:
      'Discuss your I&C engineering deliverables, PLC/SCADA integration, instrumentation supply or site commissioning scope with HAILAM E&C.',
    ctaPrimary: 'Talk to an Engineer',
    ctaSecondary: 'Request Sample Documents',
  },
};

export function ProjectHub({ collection, initialFilterState }: ProjectHubProps) {
  const lang: ProjectLang = collection?.lang === 'en' ? 'en' : 'vi';
  const copy = HUB_COPY[lang];

  const [filters, setFilters] = useState<ProjectFilterState>(() => ({
    query: initialFilterState?.query ?? DEFAULT_PROJECT_FILTER_STATE.query,
    discipline:
      initialFilterState?.discipline ?? DEFAULT_PROJECT_FILTER_STATE.discipline,
    recordType:
      initialFilterState?.recordType ?? DEFAULT_PROJECT_FILTER_STATE.recordType,
    industry: initialFilterState?.industry ?? DEFAULT_PROJECT_FILTER_STATE.industry,
  }));

  const availableFilters = useMemo(
    () =>
      collection
        ? resolveProjectFilterOptions(collection)
        : {
            disciplines: [],
            recordTypes: [],
            industries: [],
            showSearch: false,
            showDisciplineFilter: false,
            showRecordTypeFilter: false,
            showIndustryFilter: false,
            hasAnyControls: false,
          },
    [collection]
  );

  const displayState = useMemo(
    () =>
      collection
        ? computeProjectHubDisplayState(collection, filters)
        : {
            hasActiveFilters: false,
            showFeaturedSection: false,
            featuredItems: [],
            gridItems: [],
            matchedCount: 0,
            totalCount: 0,
            isFilteredEmpty: false,
          },
    [collection, filters]
  );

  const itemOrderMap = useMemo(() => {
    const map = new Map<string, number>();
    if (!collection) return map;
    collection.items.forEach((item, index) => {
      map.set(item.id, index);
    });
    return map;
  }, [collection]);

  const fallbackTemplateTypes = useMemo(() => {
    if (!collection) return [] as CapabilityDiagramType[];
    const needed = new Set<CapabilityDiagramType>();
    for (const item of collection.items) {
      if (item.coverImage?.src?.trim()) {
        needed.add(resolveDiagramTypeForDiscipline(item.primaryDiscipline));
      }
    }
    return Array.from(needed);
  }, [collection]);

  if (!collection || collection.isEmpty || collection.items.length === 0) {
    return null;
  }

  const handleReset = () => {
    setFilters({ ...DEFAULT_PROJECT_FILTER_STATE });
  };

  const homeHref = `/${lang}/`;
  const heroPrimaryHref = `/${lang}/#contact`;
  const heroSecondaryHref = `/${lang}/#services`;
  const bottomPrimaryRfqHref = `/${lang}/?service=instrumentation-control&intent=consultation#contact`;
  const bottomSecondaryRfqHref = `/${lang}/?service=engineering-outsourcing&intent=sample#contact`;

  const gridItems = displayState.gridItems;
  const gridClass =
    gridItems.length === 1
      ? 'hl-project-grid hl-project-grid--single'
      : gridItems.length === 2
        ? 'hl-project-grid hl-project-grid--pair'
        : 'hl-project-grid';

  const defaultHeading = displayState.showFeaturedSection
    ? gridItems.length > 0
      ? copy.additionalHeading
      : copy.browseHeading
    : copy.catalogHeading;

  const directoryHeading = displayState.hasActiveFilters
    ? copy.filteredHeading
    : defaultHeading;

  const shouldRenderCatalogSection =
    availableFilters.hasAnyControls ||
    gridItems.length > 0 ||
    displayState.isFilteredEmpty;

  const shouldRenderEmptyBox =
    availableFilters.hasAnyControls || displayState.isFilteredEmpty;

  const shouldRenderGridContainer =
    availableFilters.hasAnyControls || gridItems.length > 0;

  return (
    <div
      className="hl-project-hub"
      data-hl-project-hub
      data-lang={lang}
      data-total-count={collection.totalCount}
    >
      <div className="hl-project-container">
        {/* 1. Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hl-project-breadcrumb">
          <a href={homeHref} className="hl-project-breadcrumb-link">
            {copy.breadcrumbHome}
          </a>
          <span className="hl-project-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <span className="hl-project-breadcrumb-current" aria-current="page">
            {copy.breadcrumbProjects}
          </span>
        </nav>

        {/* 2. Compact Engineering Portfolio Hero */}
        <header className="hl-project-hero">
          <div className="hl-project-hero-layout">
            <div className="hl-project-hero-copy">
              <p className="hl-project-eyebrow">{copy.eyebrow}</p>
              <h1 className="hl-project-h1">{copy.h1}</h1>
              <p className="hl-project-lead">{copy.lead}</p>
            </div>

            <div className="hl-project-hero-actions">
              <a href={heroPrimaryHref} className="hl-project-btn-primary">
                {copy.primaryHeroCta}
              </a>
              <a href={heroSecondaryHref} className="hl-project-btn-secondary">
                {copy.secondaryHeroCta}
              </a>
            </div>
          </div>
        </header>

        {/* Conditional transparency notice when team_experience records are included */}
        {collection.hasTeamExperienceItems && (
          <div className="hl-project-notice-banner" role="note">
            <span className="hl-project-notice-label">{copy.teamNoticeLabel}</span>
            <span>{copy.teamNoticeBody}</span>
          </div>
        )}

        {/* 3. Featured Projects Showcase (hidden when filtering or empty) */}
        {displayState.showFeaturedSection && (
          <FeaturedProjects
            items={displayState.featuredItems}
            lang={lang}
            itemOrderMap={itemOrderMap}
            renderInlineFallbackDiagram={false}
          />
        )}

        {/* 4. Filterable Portfolio Catalog */}
        {shouldRenderCatalogSection && (
          <section
            className="hl-project-section"
            aria-labelledby="hl-project-catalog-heading"
          >
            <div className="hl-project-section-head">
              <h2
                id="hl-project-catalog-heading"
                className="hl-project-h2"
                data-hl-catalog-heading
                data-heading-default={defaultHeading}
                data-heading-filtered={copy.filteredHeading}
              >
                {directoryHeading}
              </h2>
            </div>

            <ProjectFilters
              lang={lang}
              filters={filters}
              availableFilters={availableFilters}
              matchedCount={displayState.matchedCount}
              totalCount={displayState.totalCount}
              hasActiveFilters={displayState.hasActiveFilters}
              onQueryChange={(query) =>
                setFilters((prev) => ({ ...prev, query }))
              }
              onDisciplineChange={(discipline) =>
                setFilters((prev) => ({ ...prev, discipline }))
              }
              onRecordTypeChange={(recordType) =>
                setFilters((prev) => ({ ...prev, recordType }))
              }
              onIndustryChange={(industry) =>
                setFilters((prev) => ({ ...prev, industry }))
              }
              onReset={handleReset}
            />

            {shouldRenderEmptyBox && (
              <div
                className="hl-project-empty-results"
                role="status"
                aria-live="polite"
                hidden={!displayState.isFilteredEmpty}
                data-hl-project-empty
              >
                <h3 className="hl-project-empty-title">{copy.emptyTitle}</h3>
                <p className="hl-project-empty-desc">{copy.emptyDesc}</p>
                <button
                  type="button"
                  className="hl-project-reset-btn"
                  onClick={handleReset}
                  data-hl-project-reset
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>{copy.clearFilters}</span>
                </button>
              </div>
            )}

            {shouldRenderGridContainer && (
              <div
                className={gridClass}
                hidden={gridItems.length === 0}
                data-hl-project-grid
              >
                {gridItems.map((item) => (
                  <div
                    key={item.id}
                    className="hl-project-grid-item"
                    data-hl-project-item
                    data-sort-index={itemOrderMap.get(item.id) ?? 0}
                    data-discipline={item.primaryDiscipline}
                    data-record-type={item.recordType}
                    data-industry={item.industry}
                    data-featured={item.featured ? '1' : '0'}
                    data-search-text={normalizeProjectSearchText(
                      extractPublicSearchText(item)
                    )}
                  >
                    <ProjectCard
                      card={item}
                      lang={lang}
                      variant="default"
                      renderInlineFallbackDiagram={false}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Shared hidden SVG templates for static progressive image fallback (1 per unique type) */}
        {fallbackTemplateTypes.length > 0 && (
          <div className="hl-project-diagram-templates" hidden aria-hidden="true">
            {fallbackTemplateTypes.map((diagramType) => (
              <template key={diagramType} data-hl-diagram-template={diagramType}>
                <CapabilityDiagram type={diagramType} lang={lang} detail="compact" decorative />
              </template>
            ))}
          </div>
        )}

        {/* 5. Engineering Services Cross-Links (only canonical 6 service slugs) */}
        <section
          className="hl-project-capabilities"
          aria-labelledby="hl-project-capabilities-heading"
        >
          <div className="hl-project-section-head">
            <h2 id="hl-project-capabilities-heading" className="hl-project-h2">
              {copy.capabilitiesHeading}
            </h2>
            <p className="hl-project-section-sub">{copy.capabilitiesDesc}</p>
          </div>

          <div className="hl-project-services-grid">
            {APPROVED_SERVICE_ORDER.map((slug) => {
              const serviceMeta = CANONICAL_SERVICE_LINKS[slug];
              return (
                <a
                  key={slug}
                  href={`/${lang}/${serviceMeta.routeBase}/`}
                  className="hl-project-service-card-link"
                >
                  <span>{serviceMeta.label[lang]}</span>
                  <span className="hl-project-service-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* 6. Commercial RFQ Conversion CTA Banner */}
        <aside className="hl-project-cta" aria-label={copy.ctaHeading}>
          <div className="hl-project-cta-copy">
            <p className="hl-project-cta-eyebrow">{copy.ctaEyebrow}</p>
            <h2 className="hl-project-cta-heading">{copy.ctaHeading}</h2>
            <p className="hl-project-cta-desc">{copy.ctaDesc}</p>
          </div>

          <div className="hl-project-cta-actions">
            <a href={bottomPrimaryRfqHref} className="hl-project-cta-primary">
              {copy.ctaPrimary}
            </a>
            <a href={bottomSecondaryRfqHref} className="hl-project-cta-secondary">
              <span>{copy.ctaSecondary}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ProjectHub;
