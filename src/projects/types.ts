import type { CalculatorSlug } from '../engineering/formulas';
import type { BilingualText, ServiceSlug } from '../services/types';
import type { RfqIntent } from '../utils/contactForm';

export type ProjectLang = 'vi' | 'en';

export type { BilingualText };

/**
 * A. Business record type (kept independent from technical discipline,
 * company role, execution status, and publication status).
 */
export type ProjectRecordType =
  | 'company_project'
  | 'engineering_deliverable'
  | 'equipment_supply'
  | 'commissioning_troubleshooting'
  | 'team_experience';

/**
 * B. Primary technical discipline.
 * Reuses the six canonical Phase 10 service slugs and adds `equipment-supply`
 * strictly as a portfolio classification (no seventh service landing page).
 */
export type ProjectDiscipline = ServiceSlug | 'equipment-supply';

/**
 * C. Specific role(s) performed.
 * Team experience is explicitly distinct from company-contracted roles.
 */
export type ProjectCompanyRole =
  | 'engineering_design'
  | 'engineering_subcontractor'
  | 'system_integration'
  | 'equipment_supply'
  | 'installation'
  | 'testing_commissioning'
  | 'troubleshooting'
  | 'technical_consulting'
  | 'previous_team_experience';

/**
 * D. Controlled industry / application classification.
 */
export type ProjectIndustry =
  | 'manufacturing'
  | 'water_wastewater'
  | 'environmental_monitoring'
  | 'power_energy'
  | 'oil_gas_petrochemical'
  | 'food_beverage'
  | 'pharmaceutical'
  | 'utilities_infrastructure'
  | 'commercial_buildings'
  | 'other_industrial';

/**
 * E. Execution / completion status.
 */
export type ProjectExecutionStatus =
  | 'completed'
  | 'in_progress'
  | 'delivered'
  | 'engineering_reference';

/**
 * F. Editorial publication lifecycle status.
 */
export type ProjectPublicationStatus =
  | 'draft'
  | 'ready_for_review'
  | 'published'
  | 'archived';

/**
 * G. Fact verification status (independent from publicationStatus).
 */
export type ProjectVerificationStatus =
  | 'unverified'
  | 'owner_confirmed'
  | 'evidence_reviewed';

/**
 * H. Public disclosure / confidentiality level.
 * NOTE: Never store confidential contracts, NDAs, invoices, credentials, or
 * private client data anywhere in a public repository — even as `internal_only`.
 */
export type ProjectConfidentialityLevel =
  | 'public'
  | 'anonymized'
  | 'internal_only';

export type ProjectMediaType =
  | 'project_photo'
  | 'engineering_deliverable'
  | 'technical_illustration'
  | 'equipment_photo';

export type ProjectMediaApprovalStatus = 'pending' | 'approved' | 'rejected';

export type ProjectMediaFormat = 'webp' | 'jpeg' | 'png' | 'svg';

export interface ProjectMediaItem {
  id: string;
  /** Must be a local approved asset path under `/projects/...` (no external URLs). */
  src: string;
  alt: BilingualText;
  caption?: BilingualText;
  mediaType: ProjectMediaType;
  isCover: boolean;
  approvalStatus: ProjectMediaApprovalStatus;
  /** True when the asset is an illustrative/schematic diagram rather than a real photo. */
  isIllustrative: boolean;
  width?: number;
  height?: number;
  rightsNote?: string;
}

/**
 * Client naming disclosure policy.
 *
 * NOTE: Automated validation enforces structural disclosure rules only and
 * CANNOT detect confidential details embedded inside arbitrary free-text prose
 * or photographs. Owner review remains mandatory before publication.
 */
export interface ProjectClientDisclosure {
  allowClientName: boolean;
  /**
   * Required and non-empty ONLY when confidentialityLevel === 'public' and
   * allowClientName === true. Must be omitted or empty in all other cases.
   */
  approvedClientName?: string;
  /** Optional sanitized descriptor (e.g. "Food processing plant") for anonymized cases. */
  anonymizedDescriptor?: BilingualText;
}

export interface ProjectExecutionPeriod {
  year?: number;
  endYear?: number;
  label?: BilingualText;
}

export interface ProjectDeliverableItem {
  name: BilingualText;
  format?: string;
  quantityNote?: string;
}

export interface ProjectVerifiedResult {
  statement: BilingualText;
  /** Concise non-confidential basis for the stated result (required when published). */
  basisNote?: BilingualText;
}

/**
 * Public-safe owner approval marker (do not attach internal approval memos,
 * signatures, or confidential reference files).
 */
export interface ProjectOwnerApproval {
  approved: boolean;
  approvedDate?: string;
  scopeNote?: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: BilingualText;
  summary: BilingualText;

  // Independent classifications
  recordType: ProjectRecordType;
  industry: ProjectIndustry;
  industryLabel?: BilingualText;
  primaryDiscipline: ProjectDiscipline;
  secondaryDisciplines?: readonly ProjectDiscipline[];
  companyRoles: readonly ProjectCompanyRole[];
  executionStatus: ProjectExecutionStatus;
  publicationStatus: ProjectPublicationStatus;
  verificationStatus: ProjectVerificationStatus;
  confidentialityLevel: ProjectConfidentialityLevel;
  ownerApproval: ProjectOwnerApproval;

  // Public-safe project details (optional where unavailable — never fabricate)
  approvedLocation?: BilingualText;
  approvedPeriod?: ProjectExecutionPeriod;
  clientDisclosure: ProjectClientDisclosure;
  background?: BilingualText;
  challenge?: BilingualText;
  scopeOfWork: BilingualText;
  technicalSolution?: BilingualText;
  equipmentAndTechnologies?: readonly string[];
  deliverables?: readonly ProjectDeliverableItem[];
  testingAndCommissioning?: BilingualText;
  verifiedResults?: readonly ProjectVerifiedResult[];

  // Cross-links (validated against existing registries and allowlists)
  primaryService?: ServiceSlug;
  relatedServices?: readonly ServiceSlug[];
  relatedArticleSlugs?: readonly string[];
  relatedCalculators?: readonly CalculatorSlug[];
  rfqIntent?: RfqIntent;
  relatedProjectIds?: readonly string[];

  // Media
  media: readonly ProjectMediaItem[];

  // Presentation & ordering
  featured?: boolean;
  sortOrder?: number;

  // SEO
  seoTitle: BilingualText;
  seoDescription: BilingualText;
}

/**
 * Lightweight projection for homepage/service/knowledge cards so full case study
 * text is never bundled into unrelated JavaScript chunks.
 */
export interface ProjectCardSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  recordType: ProjectRecordType;
  industry: ProjectIndustry;
  primaryDiscipline: ProjectDiscipline;
  companyRoles: readonly ProjectCompanyRole[];
  executionStatus: ProjectExecutionStatus;
  confidentialityLevel: Exclude<ProjectConfidentialityLevel, 'internal_only'>;
  location?: string;
  periodLabel?: string;
  coverImage?: {
    src: string;
    alt: string;
    mediaType: ProjectMediaType;
    isIllustrative: boolean;
    width?: number;
    height?: number;
  };
  primaryService?: ServiceSlug;
  rfqIntent?: RfqIntent;
  featured: boolean;
  isTeamExperience: boolean;
}

export interface ProjectValidationIssue {
  code: string;
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ProjectValidationResult {
  projectId: string;
  valid: boolean;
  errors: ProjectValidationIssue[];
  warnings: ProjectValidationIssue[];
}

export interface ProjectEligibilityResult {
  projectId: string;
  eligible: boolean;
  reasons: ProjectValidationIssue[];
}

export interface MediaFileInspection {
  exists: boolean;
  format?: ProjectMediaFormat | 'unknown';
  corrupted?: boolean;
  byteLength?: number;
  reason?: string;
}

export interface ProjectValidationContext {
  /** Optional override for valid published knowledge article slugs (tests/custom builds). */
  validPublishedArticleSlugs?: ReadonlySet<string>;
  /**
   * Optional build-time/test-time filesystem inspector (never imported in browser bundles).
   * Required by publication eligibility checks whenever a record references media.
   */
  inspectMediaFile?: (localPath: string) => MediaFileInspection;
  /**
   * When true, any referenced media item fails validation if `inspectMediaFile` is not provided.
   * Defaults to false for pure schema validation (`validateProjectRecord`) and is always
   * enforced as true inside `evaluatePublicationEligibility`.
   */
  requireMediaInspection?: boolean;
  /** Optional full collection context for cross-record checks (uniqueness, related refs). */
  allRecords?: readonly ProjectRecord[];
}
