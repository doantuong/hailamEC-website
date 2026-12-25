import React from 'react';
import type {
  PublicProjectCaseStudyDetail,
  PublicProjectMediaItem,
  PublicProjectServiceLink,
  RelatedProjectSummaryViewModel,
} from '../../projects/public-view-models';
import type { ProjectLang } from '../../projects/types';
import { CapabilityDiagram } from './CapabilityDiagram';
import { resolveDiagramTypeForDiscipline } from './ProjectCard';

export interface ProjectCaseStudyProps {
  detail: PublicProjectCaseStudyDetail;
  lang?: ProjectLang;
}

const CASE_STUDY_COPY: Readonly<
  Record<
    ProjectLang,
    {
      breadcrumbHome: string;
      breadcrumbProjects: string;
      illustrativeDiagramCaption: string;
      illustrativeMediaNote: string;
      overviewHeading: string;
      factRecordType: string;
      factDiscipline: string;
      factSecondaryDisciplines: string;
      factIndustry: string;
      factRole: string;
      factStatus: string;
      factClient: string;
      factLocation: string;
      factPeriod: string;
      backgroundSubheading: string;
      challengeSubheading: string;
      backgroundSectionHeading: string;
      scopeHeading: string;
      scopeRoleLabel: string;
      subcontractorNote: string;
      technicalSolutionHeading: string;
      technologiesHeading: string;
      deliverablesHeading: string;
      deliverableColName: string;
      deliverableColFormat: string;
      deliverableColQty: string;
      testingHeading: string;
      resultsHeading: string;
      galleryHeading: string;
      relatedHeading: string;
      relatedServicesHeading: string;
      relatedArticlesHeading: string;
      relatedCalculatorsHeading: string;
      relatedProjectsHeading: string;
      teamDisclosureHeading: string;
      fallbackTeamDisclosure: string;
      teamExperienceShortNote: string;
      heroPrimaryCta: string;
      ctaEyebrow: string;
      ctaHeading: string;
      ctaBody: string;
      ctaButton: string;
      ctaBackToPortfolio: string;
      viewProjectLabel: string;
    }
  >
> = {
  vi: {
    breadcrumbHome: 'Trang chủ',
    breadcrumbProjects: 'Dự án',
    illustrativeDiagramCaption: 'Sơ đồ minh họa kỹ thuật',
    illustrativeMediaNote: 'Hình minh họa kỹ thuật',
    overviewHeading: 'Tổng quan dự án',
    factRecordType: 'Loại hồ sơ',
    factDiscipline: 'Lĩnh vực chính',
    factSecondaryDisciplines: 'Lĩnh vực phối hợp',
    factIndustry: 'Ngành ứng dụng',
    factRole: 'Vai trò thực hiện',
    factStatus: 'Trạng thái',
    factClient: 'Khách hàng',
    factLocation: 'Địa điểm',
    factPeriod: 'Thời gian',
    backgroundSectionHeading: 'Bối cảnh & Yêu cầu kỹ thuật',
    backgroundSubheading: 'Bối cảnh dự án',
    challengeSubheading: 'Yêu cầu và thách thức kỹ thuật',
    scopeHeading: 'Phạm vi công việc',
    scopeRoleLabel: 'Vai trò đã xác nhận:',
    subcontractorNote:
      'Trong hồ sơ này, HAILAM E&C tham gia với vai trò nhà thầu phụ kỹ thuật theo phạm vi đã nêu, không bao hàm trách nhiệm tổng thầu EPC.',
    technicalSolutionHeading: 'Giải pháp kỹ thuật',
    technologiesHeading: 'Hệ thống & Công nghệ sử dụng',
    deliverablesHeading: 'Hồ sơ và hạng mục bàn giao',
    deliverableColName: 'Hạng mục bàn giao',
    deliverableColFormat: 'Định dạng',
    deliverableColQty: 'Ghi chú / Khối lượng',
    testingHeading: 'Kiểm tra và chạy thử',
    resultsHeading: 'Kết quả thực hiện',
    galleryHeading: 'Hình ảnh & Tài liệu minh họa đã duyệt',
    relatedHeading: 'Nội dung liên quan',
    relatedServicesHeading: 'Dịch vụ kỹ thuật liên quan',
    relatedArticlesHeading: 'Bài viết kiến thức liên quan',
    relatedCalculatorsHeading: 'Công cụ tính kỹ thuật liên quan',
    relatedProjectsHeading: 'Dự án & hồ sơ liên quan',
    teamDisclosureHeading: 'Lưu ý kinh nghiệm đội ngũ',
    fallbackTeamDisclosure:
      'Kinh nghiệm chuyên môn trước đây của đội ngũ kỹ sư chủ chốt; không phải hợp đồng do HAILAM E&C trực tiếp ký kết hoặc bàn giao.',
    teamExperienceShortNote: 'Kinh nghiệm cá nhân trước đây của đội ngũ kỹ sư.',
    heroPrimaryCta: 'Trao đổi với kỹ sư',
    ctaEyebrow: 'COMMERCIAL & ENGINEERING INQUIRY',
    ctaHeading: 'Bạn đang triển khai một dự án tương tự?',
    ctaBody:
      'Trao đổi với Hải Lam E&C về yêu cầu kỹ thuật, phạm vi công việc và hồ sơ cần bàn giao.',
    ctaButton: 'Trao đổi với kỹ sư',
    ctaBackToPortfolio: 'Xem tất cả dự án',
    viewProjectLabel: 'Xem hồ sơ',
  },
  en: {
    breadcrumbHome: 'Home',
    breadcrumbProjects: 'Projects',
    illustrativeDiagramCaption: 'Illustrative Engineering Diagram',
    illustrativeMediaNote: 'Illustrative engineering visual',
    overviewHeading: 'Project Overview',
    factRecordType: 'Record Type',
    factDiscipline: 'Primary Discipline',
    factSecondaryDisciplines: 'Secondary Disciplines',
    factIndustry: 'Industry',
    factRole: 'Company Role',
    factStatus: 'Status',
    factClient: 'Client',
    factLocation: 'Location',
    factPeriod: 'Period',
    backgroundSectionHeading: 'Background & Engineering Requirements',
    backgroundSubheading: 'Project Background',
    challengeSubheading: 'Engineering Requirements & Challenges',
    scopeHeading: 'Scope of Work',
    scopeRoleLabel: 'Confirmed Role:',
    subcontractorNote:
      'In this reference, HAILAM E&C performed the stated engineering subcontractor scope without implying overall EPC contractor responsibility.',
    technicalSolutionHeading: 'Technical Solution',
    technologiesHeading: 'Systems & Technologies',
    deliverablesHeading: 'Engineering Deliverables',
    deliverableColName: 'Deliverable Item',
    deliverableColFormat: 'Format',
    deliverableColQty: 'Quantity / Note',
    testingHeading: 'Testing & Commissioning',
    resultsHeading: 'Verified Project Outcomes',
    galleryHeading: 'Approved Project Visuals & Documentation',
    relatedHeading: 'Related Content',
    relatedServicesHeading: 'Related Engineering Services',
    relatedArticlesHeading: 'Related Knowledge Articles',
    relatedCalculatorsHeading: 'Related Engineering Calculators',
    relatedProjectsHeading: 'Related Projects & References',
    teamDisclosureHeading: 'Team Experience Disclosure',
    fallbackTeamDisclosure:
      'Prior professional experience of key HAILAM E&C engineers; not a contract delivered or signed by HAILAM E&C.',
    teamExperienceShortNote: 'Prior individual experience of key engineers.',
    heroPrimaryCta: 'Talk to an Engineer',
    ctaEyebrow: 'COMMERCIAL & ENGINEERING INQUIRY',
    ctaHeading: 'Planning a Similar Engineering Project?',
    ctaBody:
      'Discuss your technical requirements, scope of work and expected deliverables with HAILAM E&C.',
    ctaButton: 'Talk to an Engineer',
    ctaBackToPortfolio: 'View All Projects',
    viewProjectLabel: 'View Case Study',
  },
};

function splitParagraphs(text: string): string[] {
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0);
}

function renderProseBlocks(text: string, keyPrefix: string) {
  const paragraphs = splitParagraphs(text);
  return paragraphs.map((paragraph, idx) => (
    <p key={`${keyPrefix}-${idx}`} className="hl-project-cs-prose">
      {paragraph}
    </p>
  ));
}

function dedupeServices(
  primaryService: PublicProjectServiceLink | undefined,
  relatedServices: readonly PublicProjectServiceLink[]
): PublicProjectServiceLink[] {
  const seen = new Set<string>();
  const out: PublicProjectServiceLink[] = [];
  if (primaryService && primaryService.href) {
    seen.add(primaryService.slug);
    out.push(primaryService);
  }
  for (const svc of relatedServices) {
    if (!svc.href || seen.has(svc.slug)) continue;
    seen.add(svc.slug);
    out.push(svc);
  }
  return out;
}

function renderMediaFigure(
  media: PublicProjectMediaItem,
  copy: (typeof CASE_STUDY_COPY)[ProjectLang],
  isHero: boolean
) {
  const frameClass =
    media.mediaType === 'technical_illustration'
      ? 'hl-project-cs-media-frame hl-project-cs-media-frame--diagram'
      : 'hl-project-cs-media-frame';
  const captionParts: string[] = [];
  if (media.caption) captionParts.push(media.caption);
  if (media.isIllustrative) {
    captionParts.push(copy.illustrativeMediaNote);
  }

  return (
    <figure className="hl-project-cs-figure">
      <div className={frameClass}>
        <img
          src={media.src}
          alt={media.alt}
          width={media.width ?? 1200}
          height={media.height ?? 750}
          loading={isHero ? 'eager' : 'lazy'}
          decoding="async"
          className="hl-project-cs-img"
        />
      </div>
      {captionParts.length > 0 && (
        <figcaption className="hl-project-cs-figcaption">
          {captionParts.join(' · ')}
        </figcaption>
      )}
    </figure>
  );
}

function renderRelatedProjectCard(
  project: RelatedProjectSummaryViewModel,
  copy: (typeof CASE_STUDY_COPY)[ProjectLang]
) {
  const tagClass = [
    'hl-project-record-tag',
    project.isEquipmentSupply ? 'hl-project-record-tag--supply' : '',
    project.isTeamExperience ? 'hl-project-record-tag--team' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article key={project.slug} className="hl-project-cs-rel-card">
      <div className="hl-project-cs-rel-meta">
        <span className="hl-project-discipline-label">
          {project.primaryDisciplineLabel}
        </span>
        <span className={tagClass}>{project.recordTypeLabel}</span>
      </div>
      <h4 className="hl-project-cs-rel-title">
        <a href={project.href} className="hl-project-cs-rel-link">
          {project.title}
        </a>
      </h4>
      <p className="hl-project-cs-rel-summary">{project.summary}</p>
      {(project.location || project.periodLabel) && (
        <p className="hl-project-cs-rel-facts">
          {[project.location, project.periodLabel].filter(Boolean).join(' · ')}
        </p>
      )}
      {project.isTeamExperience && (
        <p className="hl-project-cs-rel-disclosure" role="note">
          {project.teamExperienceDisclosure ?? copy.teamExperienceShortNote}
        </p>
      )}
    </article>
  );
}

/**
 * Isolated bilingual Engineering Case Study Detail presentation component.
 * - Consumes strictly allowlisted `PublicProjectCaseStudyDetail`.
 * - Pure static markup compatible with `renderToStaticMarkup` (zero hooks required).
 * - Omits every missing optional section cleanly with zero placeholders or private metadata.
 */
export function ProjectCaseStudy({ detail, lang: langOverride }: ProjectCaseStudyProps) {
  const lang: ProjectLang = langOverride ?? (detail.lang === 'en' ? 'en' : 'vi');
  const copy = CASE_STUDY_COPY[lang];
  const presentation = detail.recordTypePresentation;

  const homeHref = `/${lang}/`;
  const portfolioHref = `/${lang}/projects/`;
  const rfqHref = detail.rfqLink?.href ?? `/${lang}/#contact`;

  const roleLine =
    detail.companyRoleLabels.length > 0 ? detail.companyRoleLabels.join(', ') : undefined;
  const secondaryDisciplinesLine =
    detail.secondaryDisciplines && detail.secondaryDisciplines.length > 0
      ? detail.secondaryDisciplines.map((d) => d.label).join(', ')
      : undefined;

  const recordTagClasses = [
    'hl-project-record-tag',
    presentation.isEquipmentSupply ? 'hl-project-record-tag--supply' : '',
    presentation.isTeamExperience ? 'hl-project-record-tag--team' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const overviewFacts: Array<{ term: string; value: string }> = [
    { term: copy.factRecordType, value: presentation.label },
    { term: copy.factDiscipline, value: detail.primaryDisciplineLabel },
  ];
  if (secondaryDisciplinesLine) {
    overviewFacts.push({
      term: copy.factSecondaryDisciplines,
      value: secondaryDisciplinesLine,
    });
  }
  overviewFacts.push({ term: copy.factIndustry, value: detail.industryLabel });
  if (roleLine) {
    overviewFacts.push({ term: copy.factRole, value: roleLine });
  }
  overviewFacts.push({ term: copy.factStatus, value: detail.executionStatusLabel });
  if (detail.client.displayLabel) {
    overviewFacts.push({ term: copy.factClient, value: detail.client.displayLabel });
  }
  if (detail.location) {
    overviewFacts.push({ term: copy.factLocation, value: detail.location });
  }
  if (detail.periodLabel) {
    overviewFacts.push({ term: copy.factPeriod, value: detail.periodLabel });
  }

  const hasBackground = Boolean(detail.background && detail.background.trim().length > 0);
  const hasChallenge = Boolean(detail.challenge && detail.challenge.trim().length > 0);
  const hasBackgroundOrChallenge = hasBackground || hasChallenge;

  const hasTechnicalSolutionText = Boolean(
    detail.technicalSolution && detail.technicalSolution.trim().length > 0
  );
  const technologies = detail.technologies ?? [];
  const hasTechnologies = technologies.length > 0;
  const hasTechnicalSection = hasTechnicalSolutionText || hasTechnologies;

  const deliverables = detail.deliverables ?? [];
  const hasDeliverables = deliverables.length > 0;
  const showFormatCol = deliverables.some((item) => Boolean(item.format));
  const showQtyCol = deliverables.some((item) => Boolean(item.quantityNote));

  const hasTesting = Boolean(
    detail.testingAndCommissioning && detail.testingAndCommissioning.trim().length > 0
  );

  const verifiedResults = detail.verifiedResults ?? [];
  const hasResults = verifiedResults.length > 0;

  const coverMedia = detail.coverImage;
  const diagramType = resolveDiagramTypeForDiscipline(detail.primaryDiscipline);
  const galleryMedia = detail.media.filter((item) => !coverMedia || item.src !== coverMedia.src);
  const hasGallery = galleryMedia.length > 0;

  const allServices = dedupeServices(detail.primaryService, detail.relatedServices);
  const hasRelatedServices = allServices.length > 0;
  const hasRelatedArticles = detail.relatedArticles.length > 0;
  const hasRelatedCalculators = detail.relatedCalculators.length > 0;
  const hasRelatedProjects = detail.relatedProjects.length > 0;
  const hasAnyRelated =
    hasRelatedServices || hasRelatedArticles || hasRelatedCalculators || hasRelatedProjects;

  return (
    <article
      className="hl-project-cs"
      data-hl-project-case-study
      data-lang={lang}
      data-hl-record-type={detail.recordType}
    >
      <div className="hl-project-cs-container">
        {/* A. Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hl-project-breadcrumb">
          <a href={homeHref} className="hl-project-breadcrumb-link">
            {copy.breadcrumbHome}
          </a>
          <span className="hl-project-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <a href={portfolioHref} className="hl-project-breadcrumb-link">
            {copy.breadcrumbProjects}
          </a>
          <span className="hl-project-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <span className="hl-project-breadcrumb-current" aria-current="page">
            {detail.title}
          </span>
        </nav>

        {/* B. Project Hero */}
        <header className="hl-project-cs-hero">
          <div className="hl-project-cs-hero-grid">
            <div className="hl-project-cs-hero-copy">
              <div className="hl-project-cs-hero-meta">
                <span className="hl-project-discipline-label">
                  {detail.primaryDisciplineLabel}
                </span>
                <span className={recordTagClasses}>{presentation.label}</span>
              </div>

              <h1 className="hl-project-cs-h1">{detail.title}</h1>
              <p className="hl-project-cs-summary">{detail.summary}</p>

              {roleLine && (
                <p className="hl-project-cs-hero-role">
                  <span className="hl-project-cs-hero-role-label">{copy.factRole}:</span>{' '}
                  <span className="hl-project-cs-hero-role-value">{roleLine}</span>
                </p>
              )}

              <div className="hl-project-cs-hero-actions">
                <a href={rfqHref} className="hl-project-btn-primary">
                  {copy.heroPrimaryCta}
                </a>
                <a href={portfolioHref} className="hl-project-btn-secondary">
                  {copy.ctaBackToPortfolio}
                </a>
              </div>
            </div>

            <div className="hl-project-cs-hero-media">
              {coverMedia ? (
                renderMediaFigure(coverMedia, copy, true)
              ) : (
                <figure className="hl-project-cs-figure">
                  <div className="hl-project-cs-media-frame hl-project-cs-media-frame--diagram">
                    <CapabilityDiagram
                      type={diagramType}
                      lang={lang}
                      detail="compact"
                      decorative
                    />
                  </div>
                  <figcaption className="hl-project-cs-figcaption">
                    {copy.illustrativeDiagramCaption}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </header>

        {/* Mandatory Prominent Team Experience Disclosure */}
        {presentation.isTeamExperience && (
          <div
            className="hl-project-cs-disclosure"
            role="note"
            data-hl-team-disclosure
          >
            <p className="hl-project-disclosure-title">{copy.teamDisclosureHeading}</p>
            <p className="hl-project-disclosure-text">
              {presentation.disclosure ?? copy.fallbackTeamDisclosure}
            </p>
          </div>
        )}

        {/* C. Project Overview */}
        <section
          className="hl-project-cs-overview"
          aria-labelledby="hl-project-cs-overview-heading"
        >
          <h2 id="hl-project-cs-overview-heading" className="hl-project-cs-h2">
            {copy.overviewHeading}
          </h2>
          <dl className="hl-project-cs-facts">
            {overviewFacts.map((fact) => (
              <div key={fact.term} className="hl-project-cs-fact-item">
                <dt className="hl-project-cs-fact-term">{fact.term}</dt>
                <dd className="hl-project-cs-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Main Readable Engineering Body */}
        <div className="hl-project-cs-body">
          {/* D. Background and Challenges */}
          {hasBackgroundOrChallenge && (
            <section
              className="hl-project-cs-section"
              aria-labelledby="hl-project-cs-bg-heading"
            >
              <h2 id="hl-project-cs-bg-heading" className="hl-project-cs-h2">
                {copy.backgroundSectionHeading}
              </h2>

              {hasBackground && (
                <div className="hl-project-cs-subblock">
                  <h3 className="hl-project-cs-h3">{copy.backgroundSubheading}</h3>
                  {renderProseBlocks(detail.background!, 'bg')}
                </div>
              )}

              {hasChallenge && (
                <div className="hl-project-cs-subblock">
                  <h3 className="hl-project-cs-h3">{copy.challengeSubheading}</h3>
                  {renderProseBlocks(detail.challenge!, 'ch')}
                </div>
              )}
            </section>
          )}

          {/* E. Scope of Work */}
          <section
            className="hl-project-cs-section"
            aria-labelledby="hl-project-cs-scope-heading"
          >
            <h2 id="hl-project-cs-scope-heading" className="hl-project-cs-h2">
              {copy.scopeHeading}
            </h2>

            {roleLine && (
              <p className="hl-project-cs-role-banner">
                <span className="hl-project-cs-role-banner-label">
                  {copy.scopeRoleLabel}
                </span>{' '}
                <span>{roleLine}</span>
              </p>
            )}

            {presentation.isSubcontractedWork && (
              <p className="hl-project-cs-role-note" role="note">
                {copy.subcontractorNote}
              </p>
            )}

            {renderProseBlocks(detail.scopeOfWork, 'scope')}
          </section>

          {/* F. Technical Solution */}
          {hasTechnicalSection && (
            <section
              className="hl-project-cs-section"
              aria-labelledby="hl-project-cs-tech-heading"
            >
              <h2 id="hl-project-cs-tech-heading" className="hl-project-cs-h2">
                {copy.technicalSolutionHeading}
              </h2>

              {hasTechnicalSolutionText &&
                renderProseBlocks(detail.technicalSolution!, 'sol')}

              {hasTechnologies && (
                <div className="hl-project-cs-tech-block">
                  <h3 className="hl-project-cs-h3">{copy.technologiesHeading}</h3>
                  <ul className="hl-project-cs-tech-list">
                    {technologies.map((tech) => (
                      <li key={tech} className="hl-project-cs-tech-item">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* G. Engineering Deliverables */}
          {hasDeliverables && (
            <section
              className="hl-project-cs-section"
              aria-labelledby="hl-project-cs-deliv-heading"
            >
              <h2 id="hl-project-cs-deliv-heading" className="hl-project-cs-h2">
                {copy.deliverablesHeading}
              </h2>
              <div className="hl-project-cs-table-wrap">
                <table className="hl-project-cs-table">
                  <thead>
                    <tr>
                      <th scope="col">{copy.deliverableColName}</th>
                      {showFormatCol && <th scope="col">{copy.deliverableColFormat}</th>}
                      {showQtyCol && <th scope="col">{copy.deliverableColQty}</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {deliverables.map((item, idx) => (
                      <tr key={`${item.name}-${idx}`}>
                        <td className="hl-project-cs-cell-name">{item.name}</td>
                        {showFormatCol && (
                          <td className="hl-project-cs-cell-mono">{item.format ?? ''}</td>
                        )}
                        {showQtyCol && <td>{item.quantityNote ?? ''}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* H. Testing and Commissioning */}
          {hasTesting && (
            <section
              className="hl-project-cs-section"
              aria-labelledby="hl-project-cs-testing-heading"
            >
              <h2 id="hl-project-cs-testing-heading" className="hl-project-cs-h2">
                {copy.testingHeading}
              </h2>
              {renderProseBlocks(detail.testingAndCommissioning!, 'test')}
            </section>
          )}

          {/* I. Verified Results */}
          {hasResults && (
            <section
              className="hl-project-cs-section"
              aria-labelledby="hl-project-cs-results-heading"
            >
              <h2 id="hl-project-cs-results-heading" className="hl-project-cs-h2">
                {copy.resultsHeading}
              </h2>
              <ul className="hl-project-cs-results-list">
                {verifiedResults.map((res, idx) => (
                  <li key={`${res.statement}-${idx}`} className="hl-project-cs-result-item">
                    <p className="hl-project-cs-result-statement">{res.statement}</p>
                    {res.basisNote && (
                      <p className="hl-project-cs-result-basis">{res.basisNote}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Additional Approved Media Gallery (omitted if no extra media beyond cover) */}
          {hasGallery && (
            <section
              className="hl-project-cs-section"
              aria-labelledby="hl-project-cs-gallery-heading"
            >
              <h2 id="hl-project-cs-gallery-heading" className="hl-project-cs-h2">
                {copy.galleryHeading}
              </h2>
              <div className="hl-project-cs-gallery">
                {galleryMedia.map((media) => (
                  <React.Fragment key={media.id}>
                    {renderMediaFigure(media, copy, false)}
                  </React.Fragment>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* J. Related Content */}
        {hasAnyRelated && (
          <section
            className="hl-project-cs-related"
            aria-labelledby="hl-project-cs-related-heading"
          >
            <h2 id="hl-project-cs-related-heading" className="hl-project-cs-h2">
              {copy.relatedHeading}
            </h2>

            <div className="hl-project-cs-related-groups">
              {hasRelatedServices && (
                <div className="hl-project-cs-rel-group">
                  <h3 className="hl-project-cs-h3">{copy.relatedServicesHeading}</h3>
                  <ul className="hl-project-cs-link-grid">
                    {allServices.map((svc) => (
                      <li key={svc.slug}>
                        <a href={svc.href} className="hl-project-service-card-link">
                          <span>{svc.label}</span>
                          <span className="hl-project-service-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasRelatedArticles && (
                <div className="hl-project-cs-rel-group">
                  <h3 className="hl-project-cs-h3">{copy.relatedArticlesHeading}</h3>
                  <ul className="hl-project-cs-link-grid">
                    {detail.relatedArticles.map((art) => (
                      <li key={art.slug}>
                        <a href={art.href} className="hl-project-service-card-link">
                          <span>{art.title}</span>
                          <span className="hl-project-service-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasRelatedCalculators && (
                <div className="hl-project-cs-rel-group">
                  <h3 className="hl-project-cs-h3">{copy.relatedCalculatorsHeading}</h3>
                  <ul className="hl-project-cs-link-grid">
                    {detail.relatedCalculators.map((calc) => (
                      <li key={calc.slug}>
                        <a href={calc.href} className="hl-project-service-card-link">
                          <span>{calc.title}</span>
                          <span className="hl-project-service-arrow" aria-hidden="true">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasRelatedProjects && (
                <div className="hl-project-cs-rel-group">
                  <h3 className="hl-project-cs-h3">{copy.relatedProjectsHeading}</h3>
                  <div className="hl-project-cs-rel-projects-grid">
                    {detail.relatedProjects.map((proj) =>
                      renderRelatedProjectCard(proj, copy)
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* K. Commercial CTA */}
        <aside className="hl-project-cta" aria-label={copy.ctaHeading}>
          <div className="hl-project-cta-copy">
            <p className="hl-project-cta-eyebrow">{copy.ctaEyebrow}</p>
            <h2 className="hl-project-cta-heading">{copy.ctaHeading}</h2>
            <p className="hl-project-cta-desc">{copy.ctaBody}</p>
          </div>

          <div className="hl-project-cta-actions">
            <a href={rfqHref} className="hl-project-cta-primary">
              {copy.ctaButton}
            </a>
            <a href={portfolioHref} className="hl-project-cta-secondary">
              <span>{copy.ctaBackToPortfolio}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </div>
    </article>
  );
}

export default ProjectCaseStudy;
