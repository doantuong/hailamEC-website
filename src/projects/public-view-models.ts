import { CALCULATOR_SPECS, type CalculatorMeta, type CalculatorSlug } from '../engineering/formulas';
import {
  getPublishedStandaloneArticles,
  isStandalonePublishedArticle,
} from '../knowledge/articles';
import {
  CANONICAL_SERVICE_LINKS,
  buildRfqHref,
  getRfqIntentCtaLabel,
  getServiceLinkInfo,
} from '../knowledge/service-mapping';
import type { KnowledgeArticle } from '../knowledge/types';
import type { ServiceSlug } from '../services/types';
import { ALLOWED_RFQ_SERVICE_MAP, type RfqIntent } from '../utils/contactForm';
import { PROJECT_RECORDS } from './project-data';
import {
  evaluatePublicationEligibility,
  getPublishedProjects,
  getRelatedProjects,
  isCompanyProjectRecord,
  toProjectCardSummary,
} from './registry';
import type {
  ProjectCardSummary,
  ProjectCompanyRole,
  ProjectConfidentialityLevel,
  ProjectDiscipline,
  ProjectExecutionStatus,
  ProjectIndustry,
  ProjectLang,
  ProjectMediaType,
  ProjectRecord,
  ProjectRecordType,
  ProjectValidationContext,
} from './types';

const PROJECT_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const APPROVED_SERVICE_SLUGS = new Set<ServiceSlug>(
  Object.keys(CANONICAL_SERVICE_LINKS) as ServiceSlug[]
);

const APPROVED_RFQ_INTENTS = new Set<RfqIntent>(['quote', 'sample', 'consultation']);

const CALCULATOR_MAP = new Map<CalculatorSlug, CalculatorMeta>(
  CALCULATOR_SPECS.map((spec) => [spec.slug, spec])
);

export const RECORD_TYPE_LABELS: Readonly<
  Record<ProjectRecordType, Readonly<Record<ProjectLang, string>>>
> = {
  company_project: {
    vi: 'Dự án công ty thực hiện',
    en: 'Company Project',
  },
  engineering_deliverable: {
    vi: 'Dịch vụ & Hồ sơ kỹ thuật',
    en: 'Engineering Services & Deliverables',
  },
  equipment_supply: {
    vi: 'Cung cấp thiết bị & giải pháp',
    en: 'Equipment Supply',
  },
  commissioning_troubleshooting: {
    vi: 'Chạy thử & Xử lý sự cố',
    en: 'Commissioning & Troubleshooting',
  },
  team_experience: {
    vi: 'Kinh nghiệm đội ngũ kỹ sư',
    en: 'Prior Team Experience',
  },
};

export const TEAM_EXPERIENCE_DISCLOSURES: Readonly<Record<ProjectLang, string>> = {
  vi: 'Kinh nghiệm chuyên môn trước đây của đội ngũ kỹ sư chủ chốt; không phải hợp đồng do HAILAM E&C trực tiếp ký kết hoặc bàn giao.',
  en: 'Prior professional experience of key HAILAM E&C engineers; not a contract delivered or signed by HAILAM E&C.',
};

export const DISCIPLINE_LABELS: Readonly<
  Record<ProjectDiscipline, Readonly<Record<ProjectLang, string>>>
> = {
  'engineering-outsourcing': CANONICAL_SERVICE_LINKS['engineering-outsourcing'].label,
  'instrumentation-control': CANONICAL_SERVICE_LINKS['instrumentation-control'].label,
  'industrial-automation': CANONICAL_SERVICE_LINKS['industrial-automation'].label,
  'industrial-electrical': CANONICAL_SERVICE_LINKS['industrial-electrical'].label,
  'environmental-monitoring': CANONICAL_SERVICE_LINKS['environmental-monitoring'].label,
  'commissioning-troubleshooting': CANONICAL_SERVICE_LINKS['commissioning-troubleshooting'].label,
  'equipment-supply': {
    vi: 'Cung cấp thiết bị đo lường & điều khiển',
    en: 'Instrumentation & Control Equipment Supply',
  },
};

export const COMPANY_ROLE_LABELS: Readonly<
  Record<ProjectCompanyRole, Readonly<Record<ProjectLang, string>>>
> = {
  engineering_design: {
    vi: 'Thiết kế kỹ thuật',
    en: 'Engineering Design',
  },
  engineering_subcontractor: {
    vi: 'Nhà thầu phụ kỹ thuật',
    en: 'Engineering Subcontractor',
  },
  system_integration: {
    vi: 'Tích hợp hệ thống',
    en: 'System Integration',
  },
  equipment_supply: {
    vi: 'Cung cấp thiết bị',
    en: 'Equipment Supply',
  },
  installation: {
    vi: 'Lắp đặt tại hiện trường',
    en: 'Field Installation',
  },
  testing_commissioning: {
    vi: 'Kiểm tra & Chạy thử',
    en: 'Testing & Commissioning',
  },
  troubleshooting: {
    vi: 'Xử lý sự cố kỹ thuật',
    en: 'Field Troubleshooting',
  },
  technical_consulting: {
    vi: 'Tư vấn kỹ thuật',
    en: 'Technical Consulting',
  },
  previous_team_experience: {
    vi: 'Kinh nghiệm cá nhân trước đây',
    en: 'Prior Individual Experience',
  },
};

export const INDUSTRY_LABELS: Readonly<
  Record<ProjectIndustry, Readonly<Record<ProjectLang, string>>>
> = {
  manufacturing: {
    vi: 'Sản xuất công nghiệp',
    en: 'Industrial Manufacturing',
  },
  water_wastewater: {
    vi: 'Cấp nước & Xử lý nước thải',
    en: 'Water & Wastewater',
  },
  environmental_monitoring: {
    vi: 'Quan trắc môi trường',
    en: 'Environmental Monitoring',
  },
  power_energy: {
    vi: 'Điện lực & Năng lượng',
    en: 'Power & Energy',
  },
  oil_gas_petrochemical: {
    vi: 'Dầu khí & Hóa dầu',
    en: 'Oil, Gas & Petrochemical',
  },
  food_beverage: {
    vi: 'Thực phẩm & Đồ uống (F&B)',
    en: 'Food & Beverage',
  },
  pharmaceutical: {
    vi: 'Dược phẩm & Y tế',
    en: 'Pharmaceutical',
  },
  utilities_infrastructure: {
    vi: 'Hạ tầng kỹ thuật & Tiện ích',
    en: 'Utilities & Infrastructure',
  },
  commercial_buildings: {
    vi: 'Tòa nhà thương mại & BMS',
    en: 'Commercial Buildings & BMS',
  },
  other_industrial: {
    vi: 'Ngành công nghiệp khác',
    en: 'Other Industrial',
  },
};

export const EXECUTION_STATUS_LABELS: Readonly<
  Record<ProjectExecutionStatus, Readonly<Record<ProjectLang, string>>>
> = {
  completed: {
    vi: 'Đã hoàn thành',
    en: 'Completed',
  },
  in_progress: {
    vi: 'Đang triển khai',
    en: 'In Progress',
  },
  delivered: {
    vi: 'Đã bàn giao',
    en: 'Delivered',
  },
  engineering_reference: {
    vi: 'Hồ sơ tham chiếu kỹ thuật',
    en: 'Engineering Reference',
  },
};

export interface ProjectRecordTypePresentation {
  recordType: ProjectRecordType;
  label: string;
  isCompanyContracted: boolean;
  isSubcontractedWork: boolean;
  isEquipmentSupply: boolean;
  isEngineeringService: boolean;
  isTeamExperience: boolean;
  disclosure?: string;
}

export interface PublicProjectMediaItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  mediaType: ProjectMediaType;
  isCover: boolean;
  isIllustrative: boolean;
  width?: number;
  height?: number;
}

export interface PublicProjectClientInfo {
  isClientNameDisclosed: boolean;
  displayLabel?: string;
}

export interface PublicProjectDeliverable {
  name: string;
  format?: string;
  quantityNote?: string;
}

export interface PublicProjectVerifiedResult {
  statement: string;
  basisNote?: string;
}

export interface PublicProjectServiceLink {
  slug: ServiceSlug;
  label: string;
  href: string;
}

export interface PublicProjectRfqLink {
  serviceSlug: ServiceSlug;
  intent: RfqIntent;
  label: string;
  href: string;
}

export interface PublicProjectRelatedArticle {
  slug: string;
  title: string;
  href: string;
}

export interface PublicProjectRelatedCalculator {
  slug: CalculatorSlug;
  title: string;
  shortLabel: string;
  href: string;
}

export interface PublicProjectSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  alternatePaths: {
    vi: string;
    en: string;
  };
}

/**
 * 1. Public portfolio card view model.
 * Extends Phase 12B `ProjectCardSummary` with localized labels, route URLs,
 * record-type disclosures, and allowlisted service/RFQ links.
 */
export interface PublicProjectCardViewModel extends ProjectCardSummary {
  lang: ProjectLang;
  href: string;
  recordTypeLabel: string;
  teamExperienceDisclosure?: string;
  isCompanyContracted: boolean;
  isSubcontractedWork: boolean;
  isEquipmentSupply: boolean;
  industryLabel: string;
  primaryDisciplineLabel: string;
  companyRoleLabels: readonly string[];
  executionStatusLabel: string;
  clientDisplayLabel?: string;
  isClientNameDisclosed: boolean;
  technologies?: readonly string[];
  primaryServiceLink?: PublicProjectServiceLink;
  rfqLink?: PublicProjectRfqLink;
}

/**
 * 4. Lightweight related-project summary for case study cross-links.
 */
export interface RelatedProjectSummaryViewModel {
  id: string;
  slug: string;
  lang: ProjectLang;
  href: string;
  title: string;
  summary: string;
  recordType: ProjectRecordType;
  recordTypeLabel: string;
  industryLabel: string;
  primaryDisciplineLabel: string;
  executionStatusLabel: string;
  location?: string;
  periodLabel?: string;
  coverImage?: ProjectCardSummary['coverImage'];
  isTeamExperience: boolean;
  teamExperienceDisclosure?: string;
  isEquipmentSupply: boolean;
}

/**
 * 2. Full public-safe project case study detail view model.
 */
export interface PublicProjectCaseStudyDetail {
  id: string;
  slug: string;
  lang: ProjectLang;
  href: string;
  alternateHref: string;
  title: string;
  summary: string;
  recordType: ProjectRecordType;
  recordTypePresentation: ProjectRecordTypePresentation;
  industry: ProjectIndustry;
  industryLabel: string;
  primaryDiscipline: ProjectDiscipline;
  primaryDisciplineLabel: string;
  secondaryDisciplines?: readonly { id: ProjectDiscipline; label: string }[];
  companyRoles: readonly ProjectCompanyRole[];
  companyRoleLabels: readonly string[];
  executionStatus: ProjectExecutionStatus;
  executionStatusLabel: string;
  confidentialityLevel: Exclude<ProjectConfidentialityLevel, 'internal_only'>;
  location?: string;
  periodLabel?: string;
  periodYear?: number;
  periodEndYear?: number;
  client: PublicProjectClientInfo;
  background?: string;
  challenge?: string;
  scopeOfWork: string;
  technicalSolution?: string;
  technologies?: readonly string[];
  deliverables?: readonly PublicProjectDeliverable[];
  testingAndCommissioning?: string;
  verifiedResults?: readonly PublicProjectVerifiedResult[];
  media: readonly PublicProjectMediaItem[];
  coverImage?: PublicProjectMediaItem;
  primaryService?: PublicProjectServiceLink;
  relatedServices: readonly PublicProjectServiceLink[];
  relatedArticles: readonly PublicProjectRelatedArticle[];
  relatedCalculators: readonly PublicProjectRelatedCalculator[];
  rfqLink?: PublicProjectRfqLink;
  relatedProjects: readonly RelatedProjectSummaryViewModel[];
  featured: boolean;
  seo: PublicProjectSeoMetadata;
}

/**
 * 3. Public bilingual project portfolio collection view model.
 */
export interface PublicProjectPortfolioCollection {
  lang: ProjectLang;
  portfolioHref: string;
  alternatePortfolioHref: string;
  totalCount: number;
  isEmpty: boolean;
  items: readonly PublicProjectCardViewModel[];
  featuredItems: readonly PublicProjectCardViewModel[];
  availableDisciplines: readonly { id: ProjectDiscipline; label: string; count: number }[];
  availableIndustries: readonly { id: ProjectIndustry; label: string; count: number }[];
  availableRecordTypes: readonly { id: ProjectRecordType; label: string; count: number }[];
  hasTeamExperienceItems: boolean;
  hasEquipmentSupplyItems: boolean;
  seo: PublicProjectSeoMetadata & { indexable: boolean };
}

export interface PublicViewModelOptions extends Omit<ProjectValidationContext, 'allRecords'> {
  /** Optional collection context when projecting a single record outside a collection call. */
  allRecords?: readonly ProjectRecord[];
  /** Optional published article pool override (only published standalone articles are used). */
  publishedArticlesPool?: readonly KnowledgeArticle[];
}

export function isValidProjectLang(lang: unknown): lang is ProjectLang {
  return lang === 'vi' || lang === 'en';
}

export function isValidProjectSlug(slug: unknown): slug is string {
  return typeof slug === 'string' && PROJECT_SLUG_PATTERN.test(slug);
}

export function isApprovedServiceSlug(slug: unknown): slug is ServiceSlug {
  return (
    typeof slug === 'string' &&
    APPROVED_SERVICE_SLUGS.has(slug as ServiceSlug) &&
    Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, slug)
  );
}

export function isApprovedRfqIntent(intent: unknown): intent is RfqIntent {
  return typeof intent === 'string' && APPROVED_RFQ_INTENTS.has(intent as RfqIntent);
}

function assertValidLang(lang: ProjectLang): void {
  if (!isValidProjectLang(lang)) {
    throw new Error(`Unsupported language "${String(lang)}". Allowed: vi, en.`);
  }
}

function trimOptional(value: string | undefined): string | undefined {
  if (typeof value !== 'string') return undefined;
  const cleaned = value.trim();
  return cleaned.length > 0 ? cleaned : undefined;
}

export function buildProjectPortfolioHref(lang: ProjectLang): string {
  assertValidLang(lang);
  return `/${lang}/projects/`;
}

export function buildProjectDetailHref(slug: string, lang: ProjectLang): string {
  assertValidLang(lang);
  if (!isValidProjectSlug(slug)) {
    throw new Error(`Invalid project slug "${String(slug)}". Expected lowercase kebab-case ASCII.`);
  }
  return `/${lang}/projects/${slug}/`;
}

export function buildProjectServiceHref(
  serviceSlug: string,
  lang: ProjectLang
): string | null {
  assertValidLang(lang);
  if (!isApprovedServiceSlug(serviceSlug)) {
    return null;
  }
  return `/${lang}/${CANONICAL_SERVICE_LINKS[serviceSlug].routeBase}/`;
}

export function buildProjectRfqHref(
  serviceSlug: string,
  intent: RfqIntent | undefined,
  lang: ProjectLang
): string | null {
  assertValidLang(lang);
  if (!isApprovedServiceSlug(serviceSlug)) {
    return null;
  }
  if (intent !== undefined && !isApprovedRfqIntent(intent)) {
    return null;
  }
  const safeIntent: RfqIntent = intent ?? 'consultation';
  return buildRfqHref(lang, serviceSlug, safeIntent);
}

export function getProjectRecordTypeLabel(
  recordType: ProjectRecordType,
  lang: ProjectLang
): string {
  assertValidLang(lang);
  return RECORD_TYPE_LABELS[recordType][lang];
}

export function getProjectDisciplineLabel(
  discipline: ProjectDiscipline,
  lang: ProjectLang
): string {
  assertValidLang(lang);
  return DISCIPLINE_LABELS[discipline][lang];
}

export function getProjectIndustryLabel(
  industry: ProjectIndustry,
  lang: ProjectLang,
  customLabel?: { vi?: string; en?: string }
): string {
  assertValidLang(lang);
  return trimOptional(customLabel?.[lang]) ?? INDUSTRY_LABELS[industry][lang];
}

export function getProjectExecutionStatusLabel(
  status: ProjectExecutionStatus,
  lang: ProjectLang
): string {
  assertValidLang(lang);
  return EXECUTION_STATUS_LABELS[status][lang];
}

export function getProjectCompanyRoleLabel(
  role: ProjectCompanyRole,
  lang: ProjectLang
): string {
  assertValidLang(lang);
  return COMPANY_ROLE_LABELS[role][lang];
}

export function buildProjectRecordTypePresentation(
  record: Pick<ProjectRecord, 'recordType' | 'primaryDiscipline' | 'companyRoles'>,
  lang: ProjectLang
): ProjectRecordTypePresentation {
  assertValidLang(lang);
  const isTeamExperience = record.recordType === 'team_experience';
  const isCompanyContracted = isCompanyProjectRecord(record);
  const isSubcontractedWork = record.companyRoles.includes('engineering_subcontractor');
  const isEquipmentSupply =
    record.recordType === 'equipment_supply' || record.primaryDiscipline === 'equipment-supply';
  const isEngineeringService =
    record.recordType === 'engineering_deliverable' ||
    record.recordType === 'commissioning_troubleshooting';

  const presentation: ProjectRecordTypePresentation = {
    recordType: record.recordType,
    label: RECORD_TYPE_LABELS[record.recordType][lang],
    isCompanyContracted,
    isSubcontractedWork,
    isEquipmentSupply,
    isEngineeringService,
    isTeamExperience,
  };

  if (isTeamExperience) {
    presentation.disclosure = TEAM_EXPERIENCE_DISCLOSURES[lang];
  }

  return presentation;
}

function buildPublicClientInfo(
  record: Pick<ProjectRecord, 'confidentialityLevel' | 'clientDisclosure'>,
  lang: ProjectLang
): PublicProjectClientInfo {
  if (
    record.confidentialityLevel === 'public' &&
    record.clientDisclosure.allowClientName === true
  ) {
    const approvedName = trimOptional(record.clientDisclosure.approvedClientName);
    if (approvedName) {
      return {
        isClientNameDisclosed: true,
        displayLabel: approvedName,
      };
    }
  }

  const descriptor = trimOptional(record.clientDisclosure.anonymizedDescriptor?.[lang]);
  return descriptor
    ? {
        isClientNameDisclosed: false,
        displayLabel: descriptor,
      }
    : {
        isClientNameDisclosed: false,
      };
}

function buildServiceLink(
  slug: ServiceSlug | undefined,
  lang: ProjectLang
): PublicProjectServiceLink | undefined {
  if (!slug || !isApprovedServiceSlug(slug)) return undefined;
  const info = getServiceLinkInfo(slug, lang);
  if (!info) return undefined;
  return {
    slug: info.slug,
    label: info.label,
    href: info.href,
  };
}

function resolveCommercialRfqLink(
  record: Pick<ProjectRecord, 'primaryService' | 'primaryDiscipline' | 'relatedServices' | 'rfqIntent'>,
  lang: ProjectLang
): PublicProjectRfqLink | undefined {
  let serviceSlug: ServiceSlug | undefined;
  if (record.primaryService && isApprovedServiceSlug(record.primaryService)) {
    serviceSlug = record.primaryService;
  } else if (isApprovedServiceSlug(record.primaryDiscipline)) {
    serviceSlug = record.primaryDiscipline;
  } else if (record.relatedServices) {
    serviceSlug = record.relatedServices.find((candidate) => isApprovedServiceSlug(candidate));
  }

  if (!serviceSlug) return undefined;
  if (!record.primaryService && !record.rfqIntent) return undefined;

  const intent: RfqIntent =
    record.rfqIntent && isApprovedRfqIntent(record.rfqIntent) ? record.rfqIntent : 'consultation';
  const href = buildProjectRfqHref(serviceSlug, intent, lang);
  if (!href) return undefined;

  return {
    serviceSlug,
    intent,
    label: getRfqIntentCtaLabel(intent, lang),
    href,
  };
}

function resolvePublishedArticleLookup(
  options: PublicViewModelOptions
): Map<string, KnowledgeArticle> {
  const rawPool = options.publishedArticlesPool ?? getPublishedStandaloneArticles();
  const allowedSlugFilter = options.validPublishedArticleSlugs;
  const map = new Map<string, KnowledgeArticle>();

  for (const article of rawPool) {
    if (!isStandalonePublishedArticle(article)) continue;
    if (allowedSlugFilter && !allowedSlugFilter.has(article.slug)) continue;
    if (!map.has(article.slug)) {
      map.set(article.slug, article);
    }
  }

  return map;
}

function resolveValidationContext(
  options: PublicViewModelOptions
): ProjectValidationContext {
  if (options.validPublishedArticleSlugs) {
    return options;
  }
  if (options.publishedArticlesPool) {
    const publishedSet = new Set(
      options.publishedArticlesPool
        .filter((article) => isStandalonePublishedArticle(article))
        .map((article) => article.slug)
    );
    return {
      ...options,
      validPublishedArticleSlugs: publishedSet,
    };
  }
  return options;
}

function formatPeriodLabel(
  record: Pick<ProjectRecord, 'approvedPeriod'>,
  lang: ProjectLang
): string | undefined {
  const label = trimOptional(record.approvedPeriod?.label?.[lang]);
  if (label) return label;
  const year = record.approvedPeriod?.year;
  if (!year) return undefined;
  const endYear = record.approvedPeriod?.endYear;
  if (endYear && endYear !== year) {
    return `${year}–${endYear}`;
  }
  return String(year);
}

function buildSanitizedTechnologies(
  items: readonly string[] | undefined
): readonly string[] | undefined {
  if (!items || items.length === 0) return undefined;
  const cleaned = Array.from(
    new Set(items.map((item) => item.trim()).filter((item) => item.length > 0))
  );
  return cleaned.length > 0 ? cleaned : undefined;
}

function assertEligibleRecord(
  record: ProjectRecord,
  context: ProjectValidationContext
): void {
  const eligibility = evaluatePublicationEligibility(record, context);
  if (!eligibility.eligible || record.confidentialityLevel === 'internal_only') {
    const codes = eligibility.reasons.map((reason) => reason.code).join(', ');
    throw new Error(
      `Refusing to expose ineligible project "${eligibility.projectId}" in public view models (${codes || 'INTERNAL_ONLY_RECORD'}).`
    );
  }
}

/**
 * 1. Projects a publication-eligible ProjectRecord into a public portfolio card view model.
 */
export function toPublicProjectCardViewModel(
  record: ProjectRecord,
  lang: ProjectLang,
  options: PublicViewModelOptions = {}
): PublicProjectCardViewModel {
  assertValidLang(lang);
  const validationContext = resolveValidationContext(options);
  const baseCard = toProjectCardSummary(record, lang, validationContext);
  const presentation = buildProjectRecordTypePresentation(record, lang);
  const clientInfo = buildPublicClientInfo(record, lang);
  const primaryServiceLink = buildServiceLink(record.primaryService, lang);
  const rfqLink = resolveCommercialRfqLink(record, lang);
  const technologies = buildSanitizedTechnologies(record.equipmentAndTechnologies);

  return {
    ...baseCard,
    lang,
    href: buildProjectDetailHref(baseCard.slug, lang),
    recordTypeLabel: presentation.label,
    ...(presentation.disclosure ? { teamExperienceDisclosure: presentation.disclosure } : {}),
    isCompanyContracted: presentation.isCompanyContracted,
    isSubcontractedWork: presentation.isSubcontractedWork,
    isEquipmentSupply: presentation.isEquipmentSupply,
    industryLabel: getProjectIndustryLabel(record.industry, lang, record.industryLabel),
    primaryDisciplineLabel: getProjectDisciplineLabel(record.primaryDiscipline, lang),
    companyRoleLabels: record.companyRoles.map((role) => getProjectCompanyRoleLabel(role, lang)),
    executionStatusLabel: getProjectExecutionStatusLabel(record.executionStatus, lang),
    ...(clientInfo.displayLabel ? { clientDisplayLabel: clientInfo.displayLabel } : {}),
    isClientNameDisclosed: clientInfo.isClientNameDisclosed,
    ...(technologies ? { technologies } : {}),
    ...(primaryServiceLink ? { primaryServiceLink } : {}),
    ...(rfqLink ? { rfqLink } : {}),
  };
}

/**
 * 4. Projects a publication-eligible ProjectRecord into a lightweight related-project summary.
 */
export function toRelatedProjectSummary(
  record: ProjectRecord,
  lang: ProjectLang,
  options: PublicViewModelOptions = {}
): RelatedProjectSummaryViewModel {
  assertValidLang(lang);
  const validationContext = resolveValidationContext(options);
  const card = toProjectCardSummary(record, lang, validationContext);
  const presentation = buildProjectRecordTypePresentation(record, lang);

  return {
    id: card.id,
    slug: card.slug,
    lang,
    href: buildProjectDetailHref(card.slug, lang),
    title: card.title,
    summary: card.summary,
    recordType: card.recordType,
    recordTypeLabel: presentation.label,
    industryLabel: getProjectIndustryLabel(record.industry, lang, record.industryLabel),
    primaryDisciplineLabel: getProjectDisciplineLabel(record.primaryDiscipline, lang),
    executionStatusLabel: getProjectExecutionStatusLabel(record.executionStatus, lang),
    ...(card.location ? { location: card.location } : {}),
    ...(card.periodLabel ? { periodLabel: card.periodLabel } : {}),
    ...(card.coverImage ? { coverImage: card.coverImage } : {}),
    isTeamExperience: presentation.isTeamExperience,
    ...(presentation.disclosure ? { teamExperienceDisclosure: presentation.disclosure } : {}),
    isEquipmentSupply: presentation.isEquipmentSupply,
  };
}

/**
 * 2. Projects a publication-eligible ProjectRecord into a full bilingual-safe
 * case study detail view model using strict allowlisted field mapping.
 */
export function toPublicProjectCaseStudyDetail(
  record: ProjectRecord,
  lang: ProjectLang,
  options: PublicViewModelOptions = {}
): PublicProjectCaseStudyDetail {
  assertValidLang(lang);
  const validationContext = resolveValidationContext(options);
  assertEligibleRecord(record, validationContext);

  const peerLang: ProjectLang = lang === 'vi' ? 'en' : 'vi';
  const presentation = buildProjectRecordTypePresentation(record, lang);
  const client = buildPublicClientInfo(record, lang);
  const location = trimOptional(record.approvedLocation?.[lang]);
  const periodLabel = formatPeriodLabel(record, lang);
  const background = trimOptional(record.background?.[lang]);
  const challenge = trimOptional(record.challenge?.[lang]);
  const technicalSolution = trimOptional(record.technicalSolution?.[lang]);
  const testingAndCommissioning = trimOptional(record.testingAndCommissioning?.[lang]);
  const technologies = buildSanitizedTechnologies(record.equipmentAndTechnologies);

  const secondaryDisciplines =
    record.secondaryDisciplines && record.secondaryDisciplines.length > 0
      ? Array.from(new Set(record.secondaryDisciplines))
          .filter((disc) => disc !== record.primaryDiscipline)
          .map((disc) => ({
            id: disc,
            label: getProjectDisciplineLabel(disc, lang),
          }))
      : undefined;

  const deliverables: PublicProjectDeliverable[] | undefined =
    record.deliverables && record.deliverables.length > 0
      ? record.deliverables
          .map((item): PublicProjectDeliverable | null => {
            const name = trimOptional(item.name?.[lang]);
            if (!name) return null;
            const format = trimOptional(item.format);
            const quantityNote = trimOptional(item.quantityNote);
            return {
              name,
              ...(format ? { format } : {}),
              ...(quantityNote ? { quantityNote } : {}),
            };
          })
          .filter((item): item is PublicProjectDeliverable => Boolean(item))
      : undefined;

  const verifiedResults: PublicProjectVerifiedResult[] | undefined =
    record.verifiedResults && record.verifiedResults.length > 0
      ? record.verifiedResults
          .map((item): PublicProjectVerifiedResult | null => {
            const statement = trimOptional(item.statement?.[lang]);
            if (!statement) return null;
            const basisNote = trimOptional(item.basisNote?.[lang]);
            return {
              statement,
              ...(basisNote ? { basisNote } : {}),
            };
          })
          .filter((item): item is PublicProjectVerifiedResult => Boolean(item))
      : undefined;

  // Strictly include ONLY approved media items with allowlisted fields (no rightsNote/approvalStatus).
  const media: PublicProjectMediaItem[] = record.media
    .filter((item) => item.approvalStatus === 'approved')
    .map((item): PublicProjectMediaItem => {
      const caption = trimOptional(item.caption?.[lang]);
      return {
        id: item.id,
        src: item.src,
        alt: item.alt[lang].trim(),
        ...(caption ? { caption } : {}),
        mediaType: item.mediaType,
        isCover: item.isCover === true,
        isIllustrative: item.isIllustrative === true,
        ...(item.width !== undefined ? { width: item.width } : {}),
        ...(item.height !== undefined ? { height: item.height } : {}),
      };
    });

  const coverImage = media.find((item) => item.isCover);

  const primaryServiceLink = buildServiceLink(record.primaryService, lang);
  const relatedServices: PublicProjectServiceLink[] = [];
  const seenServiceSlugs = new Set<ServiceSlug>(
    primaryServiceLink ? [primaryServiceLink.slug] : []
  );
  for (const svcSlug of record.relatedServices ?? []) {
    if (seenServiceSlugs.has(svcSlug)) continue;
    const svcLink = buildServiceLink(svcSlug, lang);
    if (svcLink) {
      seenServiceSlugs.add(svcLink.slug);
      relatedServices.push(svcLink);
    }
  }

  const publishedArticleLookup = resolvePublishedArticleLookup(options);
  const seenArticles = new Set<string>();
  const relatedArticles: PublicProjectRelatedArticle[] = [];
  for (const articleSlug of record.relatedArticleSlugs ?? []) {
    if (seenArticles.has(articleSlug)) continue;
    const article = publishedArticleLookup.get(articleSlug);
    if (!article) continue;
    seenArticles.add(article.slug);
    relatedArticles.push({
      slug: article.slug,
      title: article.title[lang],
      href: `/${lang}/knowledge/${article.slug}/`,
    });
  }

  const seenCalculators = new Set<CalculatorSlug>();
  const relatedCalculators: PublicProjectRelatedCalculator[] = [];
  for (const calcSlug of record.relatedCalculators ?? []) {
    if (seenCalculators.has(calcSlug)) continue;
    const calc = CALCULATOR_MAP.get(calcSlug);
    if (!calc) continue;
    seenCalculators.add(calc.slug);
    relatedCalculators.push({
      slug: calc.slug,
      title: calc.title[lang],
      shortLabel: calc.shortLabel[lang],
      href: `/${lang}/tools/${calc.slug}/`,
    });
  }

  const rfqLink = resolveCommercialRfqLink(record, lang);

  const pool = options.allRecords ?? [record];
  const { allRecords: _omittedAllRecords, ...relatedContext } = validationContext;
  void _omittedAllRecords;
  const relatedRecords = getRelatedProjects(record, pool, 3, relatedContext);
  const relatedProjects = relatedRecords.map((rel) =>
    toRelatedProjectSummary(rel, lang, { ...options, allRecords: pool })
  );

  const href = buildProjectDetailHref(record.slug, lang);
  const alternateHref = buildProjectDetailHref(record.slug, peerLang);

  return {
    id: record.id,
    slug: record.slug,
    lang,
    href,
    alternateHref,
    title: record.title[lang].trim(),
    summary: record.summary[lang].trim(),
    recordType: record.recordType,
    recordTypePresentation: presentation,
    industry: record.industry,
    industryLabel: getProjectIndustryLabel(record.industry, lang, record.industryLabel),
    primaryDiscipline: record.primaryDiscipline,
    primaryDisciplineLabel: getProjectDisciplineLabel(record.primaryDiscipline, lang),
    ...(secondaryDisciplines && secondaryDisciplines.length > 0 ? { secondaryDisciplines } : {}),
    companyRoles: [...record.companyRoles],
    companyRoleLabels: record.companyRoles.map((role) => getProjectCompanyRoleLabel(role, lang)),
    executionStatus: record.executionStatus,
    executionStatusLabel: getProjectExecutionStatusLabel(record.executionStatus, lang),
    confidentialityLevel: record.confidentialityLevel as Exclude<
      ProjectConfidentialityLevel,
      'internal_only'
    >,
    ...(location ? { location } : {}),
    ...(periodLabel ? { periodLabel } : {}),
    ...(record.approvedPeriod?.year !== undefined ? { periodYear: record.approvedPeriod.year } : {}),
    ...(record.approvedPeriod?.endYear !== undefined
      ? { periodEndYear: record.approvedPeriod.endYear }
      : {}),
    client,
    ...(background ? { background } : {}),
    ...(challenge ? { challenge } : {}),
    scopeOfWork: record.scopeOfWork[lang].trim(),
    ...(technicalSolution ? { technicalSolution } : {}),
    ...(technologies ? { technologies } : {}),
    ...(deliverables && deliverables.length > 0 ? { deliverables } : {}),
    ...(testingAndCommissioning ? { testingAndCommissioning } : {}),
    ...(verifiedResults && verifiedResults.length > 0 ? { verifiedResults } : {}),
    media,
    ...(coverImage ? { coverImage } : {}),
    ...(primaryServiceLink ? { primaryService: primaryServiceLink } : {}),
    relatedServices,
    relatedArticles,
    relatedCalculators,
    ...(rfqLink ? { rfqLink } : {}),
    relatedProjects,
    featured: record.featured === true,
    seo: {
      title: record.seoTitle[lang].trim(),
      description: record.seoDescription[lang].trim(),
      canonicalPath: href,
      alternatePaths: {
        vi: buildProjectDetailHref(record.slug, 'vi'),
        en: buildProjectDetailHref(record.slug, 'en'),
      },
    },
  };
}

/**
 * 3. Builds a publication-safe bilingual Project Portfolio collection view model.
 * Uses full dataset context so conflicting duplicate IDs or slugs are always excluded.
 */
export function buildProjectPortfolioCollection(
  lang: ProjectLang,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  options: Omit<PublicViewModelOptions, 'allRecords'> = {}
): PublicProjectPortfolioCollection {
  assertValidLang(lang);
  const peerLang: ProjectLang = lang === 'vi' ? 'en' : 'vi';
  const validationContext = resolveValidationContext(options);
  const published = getPublishedProjects(records, validationContext);
  const fullOptions: PublicViewModelOptions = {
    ...options,
    validPublishedArticleSlugs: validationContext.validPublishedArticleSlugs,
    allRecords: records,
  };

  const items = published.map((record) =>
    toPublicProjectCardViewModel(record, lang, fullOptions)
  );
  const featuredItems = items.filter((item) => item.featured);

  const disciplineCounts = new Map<ProjectDiscipline, number>();
  const industryCounts = new Map<ProjectIndustry, number>();
  const recordTypeCounts = new Map<ProjectRecordType, number>();

  for (const item of items) {
    disciplineCounts.set(
      item.primaryDiscipline,
      (disciplineCounts.get(item.primaryDiscipline) ?? 0) + 1
    );
    industryCounts.set(item.industry, (industryCounts.get(item.industry) ?? 0) + 1);
    recordTypeCounts.set(item.recordType, (recordTypeCounts.get(item.recordType) ?? 0) + 1);
  }

  const portfolioHref = buildProjectPortfolioHref(lang);
  const alternatePortfolioHref = buildProjectPortfolioHref(peerLang);

  return {
    lang,
    portfolioHref,
    alternatePortfolioHref,
    totalCount: items.length,
    isEmpty: items.length === 0,
    items,
    featuredItems,
    availableDisciplines: Array.from(disciplineCounts.entries()).map(([id, count]) => ({
      id,
      label: getProjectDisciplineLabel(id, lang),
      count,
    })),
    availableIndustries: Array.from(industryCounts.entries()).map(([id, count]) => ({
      id,
      label: getProjectIndustryLabel(id, lang),
      count,
    })),
    availableRecordTypes: Array.from(recordTypeCounts.entries()).map(([id, count]) => ({
      id,
      label: getProjectRecordTypeLabel(id, lang),
      count,
    })),
    hasTeamExperienceItems: items.some((item) => item.isTeamExperience),
    hasEquipmentSupplyItems: items.some((item) => item.isEquipmentSupply),
    seo: {
      title:
        lang === 'vi'
          ? 'Dự án tiêu biểu & Hồ sơ năng lực thực tế | HAILAM E&C'
          : 'Project Portfolio & Engineering Case Studies | HAILAM E&C',
      description:
        lang === 'vi'
          ? 'Tổng hợp các dự án kỹ thuật, hồ sơ thiết kế, tích hợp PLC/SCADA, cung cấp thiết bị và dịch vụ chạy thử đã được HAILAM E&C xác minh công khai.'
          : 'Verified industrial electrical, instrumentation, PLC/SCADA, equipment supply, and commissioning projects delivered by HAILAM E&C.',
      canonicalPath: portfolioHref,
      alternatePaths: {
        vi: buildProjectPortfolioHref('vi'),
        en: buildProjectPortfolioHref('en'),
      },
      indexable: items.length > 0,
    },
  };
}

/**
 * Looks up a single publication-eligible case study detail by slug using full
 * collection context (returns null for invalid, unpublished, or duplicate slugs).
 */
export function buildProjectCaseStudyBySlug(
  slug: string,
  lang: ProjectLang,
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  options: Omit<PublicViewModelOptions, 'allRecords'> = {}
): PublicProjectCaseStudyDetail | null {
  assertValidLang(lang);
  if (!isValidProjectSlug(slug)) {
    return null;
  }

  const validationContext = resolveValidationContext(options);
  const published = getPublishedProjects(records, validationContext);
  const match = published.find((record) => record.slug === slug);
  if (!match) {
    return null;
  }

  return toPublicProjectCaseStudyDetail(match, lang, {
    ...options,
    validPublishedArticleSlugs: validationContext.validPublishedArticleSlugs,
    allRecords: records,
  });
}
