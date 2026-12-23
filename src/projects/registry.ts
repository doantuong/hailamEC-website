import type { ServiceSlug } from '../services/types';
import { PROJECT_RECORDS } from './project-data';
import type {
  ProjectCardSummary,
  ProjectDiscipline,
  ProjectIndustry,
  ProjectLang,
  ProjectRecord,
  ProjectRecordType,
  ProjectValidationContext,
} from './types';
import {
  evaluatePublicationEligibility,
  findDuplicateIdentifiers,
  isCompanyProjectRecord,
  validateProjectCollection,
  validateProjectRecord,
} from './validation';

function compareProjectsDeterministic(a: ProjectRecord, b: ProjectRecord): number {
  const orderA = a.sortOrder ?? Number.MAX_SAFE_INTEGER;
  const orderB = b.sortOrder ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) return orderA - orderB;

  const yearA = a.approvedPeriod?.endYear ?? a.approvedPeriod?.year ?? 0;
  const yearB = b.approvedPeriod?.endYear ?? b.approvedPeriod?.year ?? 0;
  if (yearA !== yearB) return yearB - yearA;

  return a.id.localeCompare(b.id);
}

/**
 * Returns ONLY records that strictly pass publication eligibility checks,
 * in deterministic order.
 *
 * - Never exposes draft, ready_for_review, archived, unverified, unapproved,
 *   or internal_only records.
 * - Requires build-time media inspection for any record referencing media.
 * - Excludes EVERY record participating in a duplicate ID or slug conflict
 *   across the complete collection (never picks first or last).
 */
export function getPublishedProjects(
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  const fullContext: ProjectValidationContext = { ...context, allRecords: records };
  const eligible: ProjectRecord[] = [];

  for (const record of records) {
    if (evaluatePublicationEligibility(record, fullContext).eligible) {
      eligible.push(record);
    }
  }

  return eligible.sort(compareProjectsDeterministic);
}

export function getProjectBySlug(
  slug: string,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord | undefined {
  return getPublishedProjects(records, context).find((record) => record.slug === slug);
}

export function getProjectsByDiscipline(
  discipline: ProjectDiscipline,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  return getPublishedProjects(records, context).filter(
    (record) =>
      record.primaryDiscipline === discipline ||
      (record.secondaryDisciplines?.includes(discipline) ?? false)
  );
}

export function getProjectsByService(
  serviceSlug: ServiceSlug,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  return getPublishedProjects(records, context).filter(
    (record) =>
      record.primaryService === serviceSlug ||
      (record.relatedServices?.includes(serviceSlug) ?? false)
  );
}

export function getProjectsByIndustry(
  industry: ProjectIndustry,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  return getPublishedProjects(records, context).filter((record) => record.industry === industry);
}

export function getProjectsByRecordType(
  recordType: ProjectRecordType,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  return getPublishedProjects(records, context).filter((record) => record.recordType === recordType);
}

export function getFeaturedProjects(
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  limit = 4,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  if (limit <= 0) return [];
  return getPublishedProjects(records, context)
    .filter((record) => record.featured === true)
    .slice(0, limit);
}

export function getRelatedProjects(
  project: ProjectRecord,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  limit = 3,
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): ProjectRecord[] {
  if (limit <= 0) return [];
  const { duplicateIds, duplicateSlugs } = findDuplicateIdentifiers(records);
  if (duplicateIds.has(project.id?.trim()) || duplicateSlugs.has(project.slug?.trim())) {
    return [];
  }
  const published = getPublishedProjects(records, context).filter(
    (candidate) => candidate.id !== project.id && candidate.slug !== project.slug
  );
  const byId = new Map(published.map((candidate) => [candidate.id, candidate]));
  const picked: ProjectRecord[] = [];
  const pickedIds = new Set<string>();

  for (const explicitId of project.relatedProjectIds ?? []) {
    const match = byId.get(explicitId);
    if (match && !pickedIds.has(match.id)) {
      picked.push(match);
      pickedIds.add(match.id);
    }
    if (picked.length >= limit) return picked;
  }

  for (const candidate of published) {
    if (pickedIds.has(candidate.id)) continue;
    const sharesService =
      project.primaryService !== undefined &&
      (candidate.primaryService === project.primaryService ||
        (candidate.relatedServices?.includes(project.primaryService) ?? false));
    const sharesIndustry = candidate.industry === project.industry;
    if (sharesService || sharesIndustry) {
      picked.push(candidate);
      pickedIds.add(candidate.id);
    }
    if (picked.length >= limit) return picked;
  }

  return picked;
}

/**
 * Projects a strictly publication-eligible ProjectRecord into a lightweight
 * public summary object without internal notes or approval metadata.
 *
 * Reuses `evaluatePublicationEligibility()` so draft, ready_for_review,
 * archived, unverified, internal_only, unapproved, malformed, duplicate (when
 * `context.allRecords` is provided), or media-unverified records are always
 * rejected.
 */
export function toProjectCardSummary(
  record: ProjectRecord,
  lang: ProjectLang,
  context: ProjectValidationContext = {}
): ProjectCardSummary {
  if (lang !== 'vi' && lang !== 'en') {
    throw new Error(`Unsupported language "${String(lang)}" for public card summary.`);
  }

  const eligibility = evaluatePublicationEligibility(record, context);
  if (!eligibility.eligible || record.confidentialityLevel === 'internal_only') {
    const codes = eligibility.reasons.map((reason) => reason.code).join(', ');
    throw new Error(
      `Refusing to project ineligible project "${eligibility.projectId}" into a public card summary (${codes || 'INTERNAL_ONLY_RECORD'}).`
    );
  }

  const cover = record.media.find((item) => item.isCover && item.approvalStatus === 'approved');
  const periodLabel = record.approvedPeriod?.label
    ? record.approvedPeriod.label[lang]
    : record.approvedPeriod?.year
      ? record.approvedPeriod.endYear && record.approvedPeriod.endYear !== record.approvedPeriod.year
        ? `${record.approvedPeriod.year}–${record.approvedPeriod.endYear}`
        : String(record.approvedPeriod.year)
      : undefined;

  return {
    id: record.id,
    slug: record.slug,
    title: record.title[lang],
    summary: record.summary[lang],
    recordType: record.recordType,
    industry: record.industry,
    primaryDiscipline: record.primaryDiscipline,
    companyRoles: record.companyRoles,
    executionStatus: record.executionStatus,
    confidentialityLevel: record.confidentialityLevel,
    location: record.approvedLocation?.[lang],
    periodLabel,
    coverImage: cover
      ? {
          src: cover.src,
          alt: cover.alt[lang],
          mediaType: cover.mediaType,
          isIllustrative: cover.isIllustrative,
          width: cover.width,
          height: cover.height,
        }
      : undefined,
    primaryService: record.primaryService,
    rfqIntent: record.rfqIntent,
    featured: record.featured === true,
    isTeamExperience: record.recordType === 'team_experience',
  };
}

export {
  evaluatePublicationEligibility,
  findDuplicateIdentifiers,
  isCompanyProjectRecord,
  validateProjectCollection,
  validateProjectRecord,
};
