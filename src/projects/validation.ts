import { CALCULATOR_SPECS, type CalculatorSlug } from '../engineering/formulas';
import { getPublishedStandaloneArticles } from '../knowledge/articles';
import { CANONICAL_SERVICE_LINKS } from '../knowledge/service-mapping';
import type { ServiceSlug } from '../services/types';
import type { RfqIntent } from '../utils/contactForm';
import type {
  ProjectCompanyRole,
  ProjectDiscipline,
  ProjectEligibilityResult,
  ProjectExecutionStatus,
  ProjectIndustry,
  ProjectMediaApprovalStatus,
  ProjectMediaFormat,
  ProjectMediaItem,
  ProjectMediaType,
  ProjectPublicationStatus,
  ProjectRecord,
  ProjectRecordType,
  ProjectValidationContext,
  ProjectValidationIssue,
  ProjectValidationResult,
  ProjectVerificationStatus,
} from './types';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOCAL_MEDIA_PREFIX = '/projects/';

const VALID_RECORD_TYPES = new Set<ProjectRecordType>([
  'company_project',
  'engineering_deliverable',
  'equipment_supply',
  'commissioning_troubleshooting',
  'team_experience',
]);

const VALID_SERVICE_SLUGS = new Set<ServiceSlug>(
  Object.keys(CANONICAL_SERVICE_LINKS) as ServiceSlug[]
);

const VALID_DISCIPLINES = new Set<ProjectDiscipline>([
  ...VALID_SERVICE_SLUGS,
  'equipment-supply',
]);

const VALID_COMPANY_ROLES = new Set<ProjectCompanyRole>([
  'engineering_design',
  'engineering_subcontractor',
  'system_integration',
  'equipment_supply',
  'installation',
  'testing_commissioning',
  'troubleshooting',
  'technical_consulting',
  'previous_team_experience',
]);

const VALID_INDUSTRIES = new Set<ProjectIndustry>([
  'manufacturing',
  'water_wastewater',
  'environmental_monitoring',
  'power_energy',
  'oil_gas_petrochemical',
  'food_beverage',
  'pharmaceutical',
  'utilities_infrastructure',
  'commercial_buildings',
  'other_industrial',
]);

const VALID_EXECUTION_STATUSES = new Set<ProjectExecutionStatus>([
  'completed',
  'in_progress',
  'delivered',
  'engineering_reference',
]);

const VALID_PUBLICATION_STATUSES = new Set<ProjectPublicationStatus>([
  'draft',
  'ready_for_review',
  'published',
  'archived',
]);

const VALID_VERIFICATION_STATUSES = new Set<ProjectVerificationStatus>([
  'unverified',
  'owner_confirmed',
  'evidence_reviewed',
]);

const VALID_MEDIA_TYPES = new Set<ProjectMediaType>([
  'project_photo',
  'engineering_deliverable',
  'technical_illustration',
  'equipment_photo',
]);

const VALID_MEDIA_APPROVAL_STATUSES = new Set<ProjectMediaApprovalStatus>([
  'pending',
  'approved',
  'rejected',
]);

const VALID_MEDIA_EXTENSIONS: Readonly<Record<string, ProjectMediaFormat>> = {
  '.webp': 'webp',
  '.jpg': 'jpeg',
  '.jpeg': 'jpeg',
  '.png': 'png',
  '.svg': 'svg',
};

const VALID_CALCULATOR_SLUGS = new Set<CalculatorSlug>(
  CALCULATOR_SPECS.map((spec) => spec.slug)
);

const VALID_RFQ_INTENTS = new Set<RfqIntent>(['quote', 'sample', 'consultation']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isEmptyOrOmittedString(value: unknown): boolean {
  return value === undefined || (typeof value === 'string' && value.trim().length === 0);
}

function getMediaExtension(src: string): string | null {
  const clean = src.split(/[?#]/)[0];
  const lastDot = clean.lastIndexOf('.');
  if (lastDot === -1) return null;
  return clean.slice(lastDot).toLowerCase();
}

function isSafeLocalProjectMediaPath(src: unknown): src is string {
  if (!isNonEmptyString(src)) return false;
  if (/^(https?:)?\/\//i.test(src) || /^data:/i.test(src)) return false;
  if (!src.startsWith(LOCAL_MEDIA_PREFIX)) return false;
  if (
    src.includes('\\') ||
    src.includes('..') ||
    src.includes('?') ||
    src.includes('#') ||
    src.includes('\0')
  ) {
    return false;
  }
  const relative = src.slice(LOCAL_MEDIA_PREFIX.length);
  if (!relative || relative.startsWith('/')) return false;
  const ext = getMediaExtension(src);
  return Boolean(ext && ext in VALID_MEDIA_EXTENSIONS);
}

/**
 * Finds all project IDs and slugs appearing more than once across a collection
 * (regardless of publicationStatus). Every record sharing a conflicting ID or
 * slug must be excluded from public output.
 */
export function findDuplicateIdentifiers(
  records: readonly ProjectRecord[]
): { duplicateIds: Set<string>; duplicateSlugs: Set<string> } {
  const idCounts = new Map<string, number>();
  const slugCounts = new Map<string, number>();

  for (const record of records) {
    if (!isPlainObject(record)) continue;
    if (isNonEmptyString(record.id)) {
      const normalizedId = record.id.trim();
      idCounts.set(normalizedId, (idCounts.get(normalizedId) ?? 0) + 1);
    }
    if (isNonEmptyString(record.slug)) {
      const normalizedSlug = record.slug.trim();
      slugCounts.set(normalizedSlug, (slugCounts.get(normalizedSlug) ?? 0) + 1);
    }
  }

  const duplicateIds = new Set<string>();
  for (const [id, count] of idCounts) {
    if (count > 1) duplicateIds.add(id);
  }

  const duplicateSlugs = new Set<string>();
  for (const [slug, count] of slugCounts) {
    if (count > 1) duplicateSlugs.add(slug);
  }

  return { duplicateIds, duplicateSlugs };
}

/**
 * Pure helper distinguishing true company-contracted projects from equipment
 * supply, engineering deliverables, or individual team experience.
 */
export function isCompanyProjectRecord(record: Pick<ProjectRecord, 'recordType' | 'companyRoles'>): boolean {
  if (record.recordType !== 'company_project') return false;
  return !record.companyRoles.every((role) => role === 'previous_team_experience');
}

function getDefaultPublishedArticleSlugs(): ReadonlySet<string> {
  return new Set(getPublishedStandaloneArticles().map((article) => article.slug));
}

function validateMediaItem(
  item: ProjectMediaItem,
  index: number,
  record: ProjectRecord,
  context: ProjectValidationContext,
  issues: ProjectValidationIssue[]
): void {
  const fieldPrefix = `media[${index}]`;
  const isPublishedTarget = record.publicationStatus === 'published';

  if (!isPlainObject(item)) {
    issues.push({
      code: 'MEDIA_INVALID_ITEM',
      field: fieldPrefix,
      message: `Media entry at index ${index} must be a valid object.`,
      severity: 'error',
    });
    return;
  }

  if (!isNonEmptyString(item.id)) {
    issues.push({
      code: 'MEDIA_MISSING_ID',
      field: `${fieldPrefix}.id`,
      message: 'Media item requires a non-empty id.',
      severity: 'error',
    });
  }

  if (!VALID_MEDIA_TYPES.has(item.mediaType)) {
    issues.push({
      code: 'MEDIA_INVALID_TYPE',
      field: `${fieldPrefix}.mediaType`,
      message: `Invalid mediaType "${String(item.mediaType)}".`,
      severity: 'error',
    });
  }

  if (!VALID_MEDIA_APPROVAL_STATUSES.has(item.approvalStatus)) {
    issues.push({
      code: 'MEDIA_INVALID_APPROVAL_STATUS',
      field: `${fieldPrefix}.approvalStatus`,
      message: `Invalid media approvalStatus "${String(item.approvalStatus)}".`,
      severity: 'error',
    });
  }

  if (!isSafeLocalProjectMediaPath(item.src)) {
    issues.push({
      code: 'MEDIA_INVALID_PATH',
      field: `${fieldPrefix}.src`,
      message: `Media path "${String(item.src)}" must be a local sanitized /projects/... file in webp/jpeg/png/svg format (external URLs and traversal are forbidden).`,
      severity: 'error',
    });
  } else if (typeof context.inspectMediaFile === 'function') {
    let inspection: ReturnType<NonNullable<ProjectValidationContext['inspectMediaFile']>>;
    try {
      inspection = context.inspectMediaFile(item.src);
    } catch (error) {
      issues.push({
        code: 'MEDIA_INSPECTION_FAILED',
        field: `${fieldPrefix}.src`,
        message: `Media inspection threw an error for "${item.src}": ${error instanceof Error ? error.message : String(error)}.`,
        severity: 'error',
      });
      inspection = null as never;
    }

    if (inspection && !isPlainObject(inspection)) {
      issues.push({
        code: 'MEDIA_INSPECTION_FAILED',
        field: `${fieldPrefix}.src`,
        message: `Media inspector returned a malformed result for "${item.src}".`,
        severity: 'error',
      });
    } else if (inspection) {
      if (!inspection.exists) {
        issues.push({
          code: 'MEDIA_FILE_MISSING',
          field: `${fieldPrefix}.src`,
          message: inspection.reason ?? `Referenced media file "${item.src}" does not exist.`,
          severity: 'error',
        });
      } else if (inspection.corrupted || inspection.format === 'unknown') {
        issues.push({
          code: 'MEDIA_FILE_CORRUPTED',
          field: `${fieldPrefix}.src`,
          message: inspection.reason ?? `Referenced media file "${item.src}" is corrupted or has an invalid file signature.`,
          severity: 'error',
        });
      } else {
        const ext = getMediaExtension(item.src);
        const expectedFormat = ext ? VALID_MEDIA_EXTENSIONS[ext] : undefined;
        if (!inspection.format || !expectedFormat || inspection.format !== expectedFormat) {
          issues.push({
            code: 'MEDIA_FORMAT_MISMATCH',
            field: `${fieldPrefix}.src`,
            message: `Media "${item.src}" extension expects "${String(expectedFormat)}" but file signature is "${String(inspection.format)}".`,
            severity: 'error',
          });
        }
      }
    }
  } else if (context.requireMediaInspection === true) {
    issues.push({
      code: 'MEDIA_INSPECTOR_REQUIRED',
      field: `${fieldPrefix}.src`,
      message: `Build-time media inspection is required to verify "${item.src}" before publication eligibility can be granted.`,
      severity: 'error',
    });
  }

  if (!isPlainObject(item.alt) || !isNonEmptyString(item.alt.vi)) {
    issues.push({
      code: 'MEDIA_MISSING_ALT_VI',
      field: `${fieldPrefix}.alt.vi`,
      message: 'Vietnamese alt text is required for every project media item.',
      severity: 'error',
    });
  }

  if (!isPlainObject(item.alt) || !isNonEmptyString(item.alt.en)) {
    issues.push({
      code: 'MEDIA_MISSING_ALT_EN',
      field: `${fieldPrefix}.alt.en`,
      message: 'English alt text is required for every project media item.',
      severity: 'error',
    });
  }

  if (isPublishedTarget && item.approvalStatus !== 'approved') {
    issues.push({
      code: 'MEDIA_NOT_APPROVED',
      field: `${fieldPrefix}.approvalStatus`,
      message: `Media "${String(item.id)}" must have approvalStatus="approved" before publication.`,
      severity: 'error',
    });
  }

  if (item.mediaType === 'technical_illustration' && item.isIllustrative !== true) {
    issues.push({
      code: 'MEDIA_ILLUSTRATIVE_FLAG_REQUIRED',
      field: `${fieldPrefix}.isIllustrative`,
      message: 'technical_illustration media must set isIllustrative=true.',
      severity: 'error',
    });
  }
}

/**
 * Pure schema validator for a single ProjectRecord (browser-safe; no Node.js fs).
 *
 * - Validates structural integrity, bilingual content, classifications,
 *   client disclosure rules, cross-links, and media metadata.
 * - Does NOT detect confidential prose or sensitive details inside photographs;
 *   owner review remains required before publication.
 * - When `context.inspectMediaFile` is provided, verifies disk existence and
 *   file signature integrity. For publication gating, use
 *   `evaluatePublicationEligibility()` which always enforces media inspection
 *   whenever a record references media.
 */
export function validateProjectRecord(
  record: ProjectRecord,
  context: ProjectValidationContext = {}
): ProjectValidationResult {
  const issues: ProjectValidationIssue[] = [];

  if (!isPlainObject(record)) {
    return {
      projectId: '(invalid-record)',
      valid: false,
      errors: [
        {
          code: 'INVALID_RECORD_STRUCTURE',
          field: 'record',
          message: 'Project record must be a non-null plain object.',
          severity: 'error',
        },
      ],
      warnings: [],
    };
  }

  const publishedArticleSlugs =
    context.validPublishedArticleSlugs ?? getDefaultPublishedArticleSlugs();

  // Identity
  if (!isNonEmptyString(record.id)) {
    issues.push({ code: 'MISSING_ID', field: 'id', message: 'Project id is required.', severity: 'error' });
  }
  if (!isNonEmptyString(record.slug) || !SLUG_PATTERN.test(record.slug)) {
    issues.push({
      code: 'INVALID_SLUG',
      field: 'slug',
      message: `Invalid slug "${String(record.slug)}". Use lowercase kebab-case ASCII only.`,
      severity: 'error',
    });
  }

  // Required bilingual content
  const requiredBilingual: Array<[string, { vi?: string; en?: string } | undefined]> = [
    ['title', record.title],
    ['summary', record.summary],
    ['scopeOfWork', record.scopeOfWork],
    ['seoTitle', record.seoTitle],
    ['seoDescription', record.seoDescription],
  ];
  for (const [field, value] of requiredBilingual) {
    if (!isNonEmptyString(value?.vi)) {
      issues.push({
        code: 'MISSING_VI_CONTENT',
        field: `${field}.vi`,
        message: `Missing required Vietnamese content in ${field}.vi.`,
        severity: 'error',
      });
    }
    if (!isNonEmptyString(value?.en)) {
      issues.push({
        code: 'MISSING_EN_CONTENT',
        field: `${field}.en`,
        message: `Missing required English content in ${field}.en.`,
        severity: 'error',
      });
    }
  }

  // Independent classifications
  if (!VALID_RECORD_TYPES.has(record.recordType)) {
    issues.push({ code: 'INVALID_RECORD_TYPE', field: 'recordType', message: `Invalid recordType "${String(record.recordType)}".`, severity: 'error' });
  }
  if (!VALID_INDUSTRIES.has(record.industry)) {
    issues.push({ code: 'INVALID_INDUSTRY', field: 'industry', message: `Invalid industry "${String(record.industry)}".`, severity: 'error' });
  }
  if (!VALID_DISCIPLINES.has(record.primaryDiscipline)) {
    issues.push({ code: 'INVALID_PRIMARY_DISCIPLINE', field: 'primaryDiscipline', message: `Invalid primaryDiscipline "${String(record.primaryDiscipline)}".`, severity: 'error' });
  }
  if (record.secondaryDisciplines) {
    const seenDisc = new Set<string>([record.primaryDiscipline]);
    for (const d of record.secondaryDisciplines) {
      if (!VALID_DISCIPLINES.has(d)) {
        issues.push({ code: 'INVALID_SECONDARY_DISCIPLINE', field: 'secondaryDisciplines', message: `Invalid secondary discipline "${String(d)}".`, severity: 'error' });
      } else if (seenDisc.has(d)) {
        issues.push({ code: 'DUPLICATE_DISCIPLINE', field: 'secondaryDisciplines', message: `Duplicate discipline "${d}".`, severity: 'warning' });
      }
      seenDisc.add(d);
    }
  }

  if (!Array.isArray(record.companyRoles) || record.companyRoles.length === 0) {
    issues.push({
      code: 'MISSING_COMPANY_ROLE',
      field: 'companyRoles',
      message: 'At least one company role must be specified.',
      severity: 'error',
    });
  } else {
    for (const role of record.companyRoles) {
      if (!VALID_COMPANY_ROLES.has(role)) {
        issues.push({ code: 'INVALID_COMPANY_ROLE', field: 'companyRoles', message: `Invalid company role "${String(role)}".`, severity: 'error' });
      }
    }
    // Team experience attribution guard
    if (record.recordType === 'team_experience') {
      if (!record.companyRoles.includes('previous_team_experience')) {
        issues.push({
          code: 'TEAM_EXPERIENCE_ROLE_REQUIRED',
          field: 'companyRoles',
          message: 'team_experience records must include role "previous_team_experience".',
          severity: 'error',
        });
      }
      if (record.companyRoles.some((r) => r !== 'previous_team_experience')) {
        issues.push({
          code: 'TEAM_EXPERIENCE_MIXED_ROLE',
          field: 'companyRoles',
          message: 'team_experience records must not mix individual experience with company-contracted roles.',
          severity: 'error',
        });
      }
    } else if (record.companyRoles.includes('previous_team_experience')) {
      issues.push({
        code: 'COMPANY_RECORD_TEAM_ROLE_MISMATCH',
        field: 'companyRoles',
        message: 'Only recordType="team_experience" may use role "previous_team_experience".',
        severity: 'error',
      });
    }
  }

  if (!VALID_EXECUTION_STATUSES.has(record.executionStatus)) {
    issues.push({ code: 'INVALID_EXECUTION_STATUS', field: 'executionStatus', message: `Invalid executionStatus "${String(record.executionStatus)}".`, severity: 'error' });
  }
  if (!VALID_PUBLICATION_STATUSES.has(record.publicationStatus)) {
    issues.push({ code: 'INVALID_PUBLICATION_STATUS', field: 'publicationStatus', message: `Invalid publicationStatus "${String(record.publicationStatus)}".`, severity: 'error' });
  }
  if (!VALID_VERIFICATION_STATUSES.has(record.verificationStatus)) {
    issues.push({ code: 'INVALID_VERIFICATION_STATUS', field: 'verificationStatus', message: `Invalid verificationStatus "${String(record.verificationStatus)}".`, severity: 'error' });
  }

  // Confidentiality & strict client disclosure checks
  // NOTE: Automated checks enforce structural disclosure policy only and cannot
  // detect confidential prose or imagery inside free-text fields or photos.
  if (!['public', 'anonymized', 'internal_only'].includes(record.confidentialityLevel)) {
    issues.push({
      code: 'INVALID_CONFIDENTIALITY',
      field: 'confidentialityLevel',
      message: `Invalid confidentialityLevel "${String(record.confidentialityLevel)}".`,
      severity: 'error',
    });
  }

  if (!isPlainObject(record.clientDisclosure)) {
    issues.push({
      code: 'CLIENT_DISCLOSURE_INVALID',
      field: 'clientDisclosure',
      message: 'clientDisclosure must be a valid object.',
      severity: 'error',
    });
  } else {
    const disclosure = record.clientDisclosure;
    const allowClientName = disclosure.allowClientName;
    const approvedClientName = disclosure.approvedClientName;

    if (typeof allowClientName !== 'boolean') {
      issues.push({
        code: 'CLIENT_DISCLOSURE_INVALID',
        field: 'clientDisclosure.allowClientName',
        message: 'clientDisclosure.allowClientName must be an explicit boolean.',
        severity: 'error',
      });
    }

    if (approvedClientName !== undefined && typeof approvedClientName !== 'string') {
      issues.push({
        code: 'CLIENT_DISCLOSURE_INVALID',
        field: 'clientDisclosure.approvedClientName',
        message: 'clientDisclosure.approvedClientName must be a string when provided.',
        severity: 'error',
      });
    }

    if (disclosure.anonymizedDescriptor !== undefined) {
      if (
        !isPlainObject(disclosure.anonymizedDescriptor) ||
        !isNonEmptyString(disclosure.anonymizedDescriptor.vi) ||
        !isNonEmptyString(disclosure.anonymizedDescriptor.en)
      ) {
        issues.push({
          code: 'CLIENT_DISCLOSURE_INVALID',
          field: 'clientDisclosure.anonymizedDescriptor',
          message: 'clientDisclosure.anonymizedDescriptor must provide non-empty vi and en strings when specified.',
          severity: 'error',
        });
      }
    }

    if (record.confidentialityLevel === 'anonymized') {
      if (allowClientName !== false || !isEmptyOrOmittedString(approvedClientName)) {
        issues.push({
          code: 'ANONYMIZED_CLIENT_DISCLOSURE',
          field: 'clientDisclosure',
          message: 'Anonymized records must have allowClientName=false and omit or leave empty approvedClientName.',
          severity: 'error',
        });
      }
    } else if (record.confidentialityLevel === 'public') {
      if (allowClientName === false && typeof approvedClientName === 'string' && approvedClientName.trim().length > 0) {
        issues.push({
          code: 'CLIENT_NAME_NOT_ALLOWED',
          field: 'clientDisclosure.approvedClientName',
          message: 'approvedClientName must be omitted or empty when allowClientName=false on public records.',
          severity: 'error',
        });
      } else if (allowClientName === true && !isNonEmptyString(approvedClientName)) {
        issues.push({
          code: 'MISSING_APPROVED_CLIENT_NAME',
          field: 'clientDisclosure.approvedClientName',
          message: 'approvedClientName is required and must be non-empty when allowClientName=true on public records.',
          severity: 'error',
        });
      }
    }
  }

  // Service, knowledge article, calculator, and RFQ references
  if (record.primaryService !== undefined && !VALID_SERVICE_SLUGS.has(record.primaryService)) {
    issues.push({
      code: 'INVALID_SERVICE_REFERENCE',
      field: 'primaryService',
      message: `Invalid primaryService "${String(record.primaryService)}".`,
      severity: 'error',
    });
  }
  if (record.relatedServices) {
    const seenSvc = new Set<string>(record.primaryService ? [record.primaryService] : []);
    for (const svc of record.relatedServices) {
      if (!VALID_SERVICE_SLUGS.has(svc)) {
        issues.push({
          code: 'INVALID_RELATED_SERVICE',
          field: 'relatedServices',
          message: `Invalid related service "${String(svc)}".`,
          severity: 'error',
        });
      } else if (seenSvc.has(svc)) {
        issues.push({
          code: 'DUPLICATE_RELATED_SERVICE',
          field: 'relatedServices',
          message: `Duplicate or redundant service reference "${svc}".`,
          severity: 'warning',
        });
      }
      seenSvc.add(svc);
    }
  }
  if (record.relatedArticleSlugs) {
    const seenArt = new Set<string>();
    for (const artSlug of record.relatedArticleSlugs) {
      if (!publishedArticleSlugs.has(artSlug)) {
        issues.push({
          code: 'INVALID_ARTICLE_REFERENCE',
          field: 'relatedArticleSlugs',
          message: `Article slug "${artSlug}" is not a published standalone knowledge article.`,
          severity: 'error',
        });
      } else if (seenArt.has(artSlug)) {
        issues.push({
          code: 'DUPLICATE_ARTICLE_REFERENCE',
          field: 'relatedArticleSlugs',
          message: `Duplicate relatedArticleSlug "${artSlug}".`,
          severity: 'warning',
        });
      }
      seenArt.add(artSlug);
    }
  }
  if (record.relatedCalculators) {
    const seenCalc = new Set<string>();
    for (const calc of record.relatedCalculators) {
      if (!VALID_CALCULATOR_SLUGS.has(calc)) {
        issues.push({
          code: 'INVALID_CALCULATOR_REFERENCE',
          field: 'relatedCalculators',
          message: `Invalid calculator slug "${String(calc)}".`,
          severity: 'error',
        });
      } else if (seenCalc.has(calc)) {
        issues.push({
          code: 'DUPLICATE_CALCULATOR_REFERENCE',
          field: 'relatedCalculators',
          message: `Duplicate relatedCalculator "${calc}".`,
          severity: 'warning',
        });
      }
      seenCalc.add(calc);
    }
  }
  if (record.rfqIntent !== undefined && !VALID_RFQ_INTENTS.has(record.rfqIntent)) {
    issues.push({
      code: 'INVALID_RFQ_INTENT',
      field: 'rfqIntent',
      message: `Invalid rfqIntent "${String(record.rfqIntent)}". Allowed: quote, sample, consultation.`,
      severity: 'error',
    });
  }

  // Related projects: no duplicates, no self-reference, check existence if pool provided
  if (record.relatedProjectIds) {
    const seenRelated = new Set<string>();
    const knownIds = context.allRecords ? new Set(context.allRecords.map((r) => r.id)) : null;
    for (const relId of record.relatedProjectIds) {
      if (relId === record.id || relId === record.slug) {
        issues.push({
          code: 'SELF_REFERENCING_PROJECT',
          field: 'relatedProjectIds',
          message: `Project "${record.id}" must not reference itself in relatedProjectIds.`,
          severity: 'error',
        });
      } else if (seenRelated.has(relId)) {
        issues.push({
          code: 'DUPLICATE_RELATED_PROJECT',
          field: 'relatedProjectIds',
          message: `Duplicate relatedProjectId "${relId}".`,
          severity: 'error',
        });
      } else if (knownIds && !knownIds.has(relId)) {
        issues.push({
          code: 'UNKNOWN_RELATED_PROJECT',
          field: 'relatedProjectIds',
          message: `Referenced relatedProjectId "${relId}" does not exist in collection.`,
          severity: 'error',
        });
      }
      seenRelated.add(relId);
    }
  }

  // Media validation
  if (!Array.isArray(record.media)) {
    issues.push({
      code: 'MEDIA_INVALID_COLLECTION',
      field: 'media',
      message: 'media must be an array (use [] when no images are attached).',
      severity: 'error',
    });
  } else {
    let coverCount = 0;
    const seenMediaIds = new Set<string>();
    record.media.forEach((item, idx) => {
      if (isPlainObject(item) && isNonEmptyString(item.id)) {
        if (seenMediaIds.has(item.id)) {
          issues.push({
            code: 'MEDIA_DUPLICATE_ID',
            field: `media[${idx}].id`,
            message: `Duplicate media id "${item.id}".`,
            severity: 'error',
          });
        }
        seenMediaIds.add(item.id);
      }
      if (isPlainObject(item) && item.isCover === true) coverCount += 1;
      validateMediaItem(item, idx, record, context, issues);
    });
    if (coverCount > 1) {
      issues.push({
        code: 'MEDIA_DUPLICATE_COVER',
        field: 'media',
        message: `Expected at most 1 cover image, found ${coverCount}.`,
        severity: 'error',
      });
    }
  }

  // Verified results sanity check on published records
  if (record.publicationStatus === 'published' && record.verifiedResults && record.verifiedResults.length > 0) {
    for (let i = 0; i < record.verifiedResults.length; i += 1) {
      const res = record.verifiedResults[i];
      if (!isNonEmptyString(res.statement?.vi) || !isNonEmptyString(res.statement?.en)) {
        issues.push({
          code: 'RESULT_MISSING_TEXT',
          field: `verifiedResults[${i}]`,
          message: 'Verified result statement requires both Vietnamese and English text.',
          severity: 'error',
        });
      }
      if (record.verificationStatus !== 'evidence_reviewed' && !isNonEmptyString(res.basisNote?.vi)) {
        issues.push({
          code: 'RESULT_MISSING_BASIS',
          field: `verifiedResults[${i}].basisNote`,
          message: 'Published results require evidence_reviewed status or a documented basisNote.',
          severity: 'error',
        });
      }
    }
  }

  // Publication gate errors
  if (record.publicationStatus === 'published') {
    if (record.verificationStatus === 'unverified') {
      issues.push({
        code: 'PUBLISH_UNVERIFIED_BLOCKED',
        field: 'verificationStatus',
        message: 'Unverified records cannot be published.',
        severity: 'error',
      });
    }
    if (record.ownerApproval?.approved !== true) {
      issues.push({
        code: 'PUBLISH_APPROVAL_REQUIRED',
        field: 'ownerApproval.approved',
        message: 'Explicit owner approval (ownerApproval.approved=true) is required for publication.',
        severity: 'error',
      });
    }
    if (record.confidentialityLevel === 'internal_only') {
      issues.push({
        code: 'PUBLISH_INTERNAL_ONLY_BLOCKED',
        field: 'confidentialityLevel',
        message: 'internal_only records must never be published.',
        severity: 'error',
      });
    }
  }

  const errors = issues.filter((issue) => issue.severity === 'error');
  const warnings = issues.filter((issue) => issue.severity === 'warning');

  return {
    projectId: isNonEmptyString(record.id) ? record.id : '(missing-id)',
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Validates an entire project collection including cross-record uniqueness
 * for project IDs and slugs.
 */
export function validateProjectCollection(
  records: readonly ProjectRecord[],
  context: Omit<ProjectValidationContext, 'allRecords'> = {}
): {
  valid: boolean;
  recordResults: ProjectValidationResult[];
  collectionErrors: ProjectValidationIssue[];
} {
  const collectionErrors: ProjectValidationIssue[] = [];
  const { duplicateIds, duplicateSlugs } = findDuplicateIdentifiers(records);

  for (const dupId of duplicateIds) {
    collectionErrors.push({
      code: 'DUPLICATE_PROJECT_ID',
      field: 'id',
      message: `Duplicate project id "${dupId}" detected in collection.`,
      severity: 'error',
    });
  }
  for (const dupSlug of duplicateSlugs) {
    collectionErrors.push({
      code: 'DUPLICATE_PROJECT_SLUG',
      field: 'slug',
      message: `Duplicate project slug "${dupSlug}" detected in collection.`,
      severity: 'error',
    });
  }

  const recordResults = records.map((record) =>
    validateProjectRecord(record, { ...context, allRecords: records })
  );

  const valid =
    collectionErrors.length === 0 && recordResults.every((result) => result.valid);

  return { valid, recordResults, collectionErrors };
}

/**
 * Determines whether a record is strictly eligible for public rendering.
 *
 * Always enforces:
 * - Required build-time media inspection whenever a record references media.
 * - Collection-wide uniqueness for project ID and slug whenever `allRecords`
 *   is provided (excluding every conflicting record, never picking first/last).
 */
export function evaluatePublicationEligibility(
  record: ProjectRecord,
  context: ProjectValidationContext = {}
): ProjectEligibilityResult {
  if (!isPlainObject(record)) {
    return {
      projectId: '(invalid-record)',
      eligible: false,
      reasons: [
        {
          code: 'INVALID_RECORD_STRUCTURE',
          field: 'record',
          message: 'Project record must be a non-null plain object.',
          severity: 'error',
        },
      ],
    };
  }

  const reasons: ProjectValidationIssue[] = [];

  if (record.publicationStatus !== 'published') {
    reasons.push({
      code: 'NOT_PUBLISHED_STATUS',
      field: 'publicationStatus',
      message: `Record has publicationStatus="${String(record.publicationStatus)}".`,
      severity: 'error',
    });
  }

  if (record.verificationStatus === 'unverified') {
    reasons.push({
      code: 'UNVERIFIED_RECORD',
      field: 'verificationStatus',
      message: 'Unverified records are never eligible for public rendering.',
      severity: 'error',
    });
  }

  if (!isPlainObject(record.ownerApproval) || record.ownerApproval.approved !== true) {
    reasons.push({
      code: 'OWNER_APPROVAL_MISSING',
      field: 'ownerApproval.approved',
      message: 'Owner approval is required before public rendering.',
      severity: 'error',
    });
  }

  if (record.confidentialityLevel === 'internal_only') {
    reasons.push({
      code: 'INTERNAL_ONLY_RECORD',
      field: 'confidentialityLevel',
      message: 'internal_only records are never eligible for public rendering.',
      severity: 'error',
    });
  }

  if (Array.isArray(context.allRecords)) {
    const { duplicateIds, duplicateSlugs } = findDuplicateIdentifiers(context.allRecords);
    if (isNonEmptyString(record.id) && duplicateIds.has(record.id.trim())) {
      reasons.push({
        code: 'DUPLICATE_PROJECT_ID',
        field: 'id',
        message: `Project id "${record.id}" conflicts with another record in the collection and is excluded from public output.`,
        severity: 'error',
      });
    }
    if (isNonEmptyString(record.slug) && duplicateSlugs.has(record.slug.trim())) {
      reasons.push({
        code: 'DUPLICATE_PROJECT_SLUG',
        field: 'slug',
        message: `Project slug "${record.slug}" conflicts with another record in the collection and is excluded from public output.`,
        severity: 'error',
      });
    }
  }

  // Publication eligibility always requires real media inspection for any referenced media.
  const validation = validateProjectRecord(record, {
    ...context,
    requireMediaInspection: true,
  });
  for (const err of validation.errors) {
    if (!reasons.some((existing) => existing.code === err.code && existing.field === err.field)) {
      reasons.push(err);
    }
  }

  return {
    projectId: isNonEmptyString(record.id) ? record.id : '(missing-id)',
    eligible: reasons.length === 0,
    reasons,
  };
}
