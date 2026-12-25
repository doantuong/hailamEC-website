import React, { useEffect, useState } from 'react';
import type { CapabilityDiagramType } from '../../projects/capabilities';
import type { PublicProjectCardViewModel } from '../../projects/public-view-models';
import type { ProjectDiscipline, ProjectLang } from '../../projects/types';
import { CapabilityDiagram } from './CapabilityDiagram';

export interface ProjectCardProps {
  card: PublicProjectCardViewModel;
  lang?: ProjectLang;
  variant?: 'default' | 'featured' | 'compact';
  /**
   * When true (standalone card usage), embeds the fallback CapabilityDiagram SVG
   * directly inside the hidden fallback container. Set false inside ProjectHub
   * where shared <template> diagrams are emitted once per unique diagramType.
   */
  renderInlineFallbackDiagram?: boolean;
}

const DISCIPLINE_DIAGRAM_MAP: Readonly<Record<ProjectDiscipline, CapabilityDiagramType>> = {
  'engineering-outsourcing': 'instrument-index',
  'instrumentation-control': 'instrument-loop',
  'industrial-automation': 'automation-architecture',
  'industrial-electrical': 'control-panel',
  'environmental-monitoring': 'environmental-monitoring',
  'commissioning-troubleshooting': 'commissioning-checklist',
  'equipment-supply': 'instrument-index',
};

export function resolveDiagramTypeForDiscipline(
  discipline: ProjectDiscipline
): CapabilityDiagramType {
  return DISCIPLINE_DIAGRAM_MAP[discipline] ?? 'instrument-loop';
}

const CARD_COPY: Readonly<
  Record<
    ProjectLang,
    {
      illustrativeDiagramCaption: string;
      industryTerm: string;
      clientTerm: string;
      locationTerm: string;
      periodTerm: string;
      roleTerm: string;
      statusTerm: string;
      teamDisclosureHeading: string;
      fallbackTeamDisclosure: string;
      viewCaseStudy: string;
    }
  >
> = {
  vi: {
    illustrativeDiagramCaption: 'Sơ đồ minh họa kỹ thuật',
    industryTerm: 'Ngành:',
    clientTerm: 'Khách hàng:',
    locationTerm: 'Địa điểm:',
    periodTerm: 'Thời gian:',
    roleTerm: 'Vai trò:',
    statusTerm: 'Trạng thái:',
    teamDisclosureHeading: 'Lưu ý kinh nghiệm đội ngũ',
    fallbackTeamDisclosure:
      'Kinh nghiệm chuyên môn trước đây của đội ngũ kỹ sư chủ chốt; không phải hợp đồng do HAILAM E&C trực tiếp ký kết hoặc bàn giao.',
    viewCaseStudy: 'Xem hồ sơ chi tiết',
  },
  en: {
    illustrativeDiagramCaption: 'Illustrative Engineering Diagram',
    industryTerm: 'Industry:',
    clientTerm: 'Client:',
    locationTerm: 'Location:',
    periodTerm: 'Period:',
    roleTerm: 'Role:',
    statusTerm: 'Status:',
    teamDisclosureHeading: 'Team Experience Disclosure',
    fallbackTeamDisclosure:
      'Prior professional experience of key HAILAM E&C engineers; not a contract delivered or signed by HAILAM E&C.',
    viewCaseStudy: 'View Case Study',
  },
};

export interface ProjectCardMediaProps {
  card: Pick<
    PublicProjectCardViewModel,
    'coverImage' | 'primaryDiscipline' | 'title'
  >;
  lang: ProjectLang;
  renderInlineFallbackDiagram?: boolean;
}

export function ProjectCardMedia({
  card,
  lang,
  renderInlineFallbackDiagram = true,
}: ProjectCardMediaProps) {
  const cover = card.coverImage;
  const coverSrc = cover?.src?.trim() ?? '';
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [coverSrc]);

  const hasCoverSrc = coverSrc.length > 0;
  const showImage = hasCoverSrc && !hasImageError;
  const diagramType = resolveDiagramTypeForDiscipline(card.primaryDiscipline);
  const captionText = CARD_COPY[lang].illustrativeDiagramCaption;
  const showDiagramCaption = !showImage || cover?.isIllustrative === true;

  return (
    <div
      className={`hl-project-media${showImage ? '' : ' hl-project-media--diagram'}`}
      data-hl-media-mode={showImage ? 'image' : 'diagram'}
      data-hl-diagram-type={diagramType}
      data-hl-fallback-applied={hasImageError ? '1' : undefined}
    >
      {hasCoverSrc ? (
        <>
          <img
            src={coverSrc}
            alt={cover?.alt || card.title}
            width={cover?.width ?? 800}
            height={cover?.height ?? 500}
            loading="lazy"
            decoding="async"
            className="hl-project-media-img"
            data-hl-project-img
            hidden={!showImage}
            aria-hidden={!showImage ? true : undefined}
            onError={() => {
              if (!hasImageError) {
                setHasImageError(true);
              }
            }}
          />
          <div
            className="hl-project-media-fallback"
            data-hl-media-fallback
            data-hl-diagram-type={diagramType}
            role={hasImageError ? 'img' : undefined}
            aria-label={hasImageError ? `${captionText}: ${card.title}` : undefined}
            data-fallback-aria-label={`${captionText}: ${card.title}`}
            hidden={showImage}
            aria-hidden={showImage ? true : undefined}
          >
            {renderInlineFallbackDiagram || hasImageError ? (
              <CapabilityDiagram type={diagramType} lang={lang} detail="compact" decorative />
            ) : null}
          </div>
        </>
      ) : (
        <CapabilityDiagram type={diagramType} lang={lang} detail="compact" decorative />
      )}

      <span
        className="hl-project-media-caption"
        data-hl-media-caption
        hidden={!showDiagramCaption}
      >
        {captionText}
      </span>
    </div>
  );
}

export function ProjectCard({
  card,
  lang: langOverride,
  variant = 'default',
  renderInlineFallbackDiagram = true,
}: ProjectCardProps) {
  const lang = langOverride ?? card.lang;
  const copy = CARD_COPY[lang];
  const visibleTechnologies =
    variant === 'compact' ? [] : (card.technologies ?? []).slice(0, 3);
  const roleLabel =
    card.companyRoleLabels.length > 0 ? card.companyRoleLabels.join(', ') : undefined;

  const cardClasses = [
    'hl-project-card',
    variant === 'featured' ? 'hl-project-card--featured-lead' : '',
    variant === 'compact' ? 'hl-project-card--compact' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const recordTagClasses = [
    'hl-project-record-tag',
    card.isEquipmentSupply ? 'hl-project-record-tag--supply' : '',
    card.isTeamExperience ? 'hl-project-record-tag--team' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const linkAriaLabel =
    lang === 'vi'
      ? `${copy.viewCaseStudy}: ${card.title}`
      : `${copy.viewCaseStudy}: ${card.title}`;

  return (
    <article className={cardClasses} data-hl-record-type={card.recordType}>
      <ProjectCardMedia
        card={card}
        lang={lang}
        renderInlineFallbackDiagram={renderInlineFallbackDiagram}
      />

      <div className="hl-project-card-main-col">
        <div className="hl-project-card-body">
          <div className="hl-project-card-classifications">
            <span className="hl-project-discipline-label">
              {card.primaryDisciplineLabel}
            </span>
            <span className={recordTagClasses}>{card.recordTypeLabel}</span>
          </div>

          <h3 className="hl-project-card-title">{card.title}</h3>
          <p className="hl-project-card-summary">{card.summary}</p>

          <dl className="hl-project-meta-list">
            <div className="hl-project-meta-row">
              <dt className="hl-project-meta-term">{copy.industryTerm}</dt>
              <dd className="hl-project-meta-value">{card.industryLabel}</dd>
            </div>

            {card.clientDisplayLabel && (
              <div className="hl-project-meta-row">
                <dt className="hl-project-meta-term">{copy.clientTerm}</dt>
                <dd className="hl-project-meta-value">{card.clientDisplayLabel}</dd>
              </div>
            )}

            {card.location && (
              <div className="hl-project-meta-row">
                <dt className="hl-project-meta-term">{copy.locationTerm}</dt>
                <dd className="hl-project-meta-value">{card.location}</dd>
              </div>
            )}

            {card.periodLabel && (
              <div className="hl-project-meta-row">
                <dt className="hl-project-meta-term">{copy.periodTerm}</dt>
                <dd className="hl-project-meta-value">{card.periodLabel}</dd>
              </div>
            )}

            {roleLabel && (
              <div className="hl-project-meta-row">
                <dt className="hl-project-meta-term">{copy.roleTerm}</dt>
                <dd className="hl-project-meta-value">{roleLabel}</dd>
              </div>
            )}

            <div className="hl-project-meta-row">
              <dt className="hl-project-meta-term">{copy.statusTerm}</dt>
              <dd className="hl-project-meta-value">{card.executionStatusLabel}</dd>
            </div>
          </dl>

          {visibleTechnologies.length > 0 && (
            <ul className="hl-project-tech-list">
              {visibleTechnologies.map((tech) => (
                <li key={tech} className="hl-project-tech-item">
                  {tech}
                </li>
              ))}
            </ul>
          )}

          {card.isTeamExperience && (
            <div className="hl-project-disclosure" role="note">
              <p className="hl-project-disclosure-title">
                {copy.teamDisclosureHeading}
              </p>
              <p className="hl-project-disclosure-text">
                {card.teamExperienceDisclosure ?? copy.fallbackTeamDisclosure}
              </p>
            </div>
          )}
        </div>

        <div className="hl-project-card-footer">
          <a
            href={card.href}
            className="hl-project-card-link"
            aria-label={linkAriaLabel}
          >
            <span>{copy.viewCaseStudy}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
