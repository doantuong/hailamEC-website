import type { CalculatorSlug } from '../engineering/formulas';
import type { ServiceCategory } from '../utils/analytics';
import type { ServiceSlug } from '../services/types';
import type { RfqIntent } from '../utils/contactForm';
import type { KnowledgeArticle, KnowledgeCategoryId, Lang } from './types';

interface CanonicalServiceLinkMeta {
  routeBase: string;
  label: { vi: string; en: string };
}

/**
 * Lightweight mirror of ENABLED_SERVICE_PAGES slugs, routes, and labels so
 * calculator/knowledge bundles never pull all 6 full service landing page payloads.
 * Exact parity with src/services/registry.ts and ALLOWED_RFQ_SERVICE_MAP is enforced
 * by src/knowledge/phase11c-f.test.ts.
 */
export const CANONICAL_SERVICE_LINKS: Readonly<Record<ServiceSlug, CanonicalServiceLinkMeta>> = {
  'engineering-outsourcing': {
    routeBase: 'services/engineering-outsourcing',
    label: {
      vi: 'Thuê ngoài kỹ thuật (E&I, I&C, CAD/BIM)',
      en: 'Engineering Outsourcing (E&I, I&C, CAD/BIM)',
    },
  },
  'instrumentation-control': {
    routeBase: 'services/instrumentation-control',
    label: {
      vi: 'Đo lường & Điều khiển (I&C)',
      en: 'Instrumentation & Control (I&C)',
    },
  },
  'industrial-automation': {
    routeBase: 'services/industrial-automation',
    label: {
      vi: 'Tự động hóa PLC, HMI & SCADA',
      en: 'Industrial Automation (PLC, HMI & SCADA)',
    },
  },
  'industrial-electrical': {
    routeBase: 'services/industrial-electrical',
    label: {
      vi: 'Điện công nghiệp & Phân phối điện',
      en: 'Industrial Electrical Engineering',
    },
  },
  'environmental-monitoring': {
    routeBase: 'services/environmental-monitoring',
    label: {
      vi: 'Quan trắc môi trường (CEMS & WQMS)',
      en: 'Environmental Monitoring (CEMS & WQMS)',
    },
  },
  'commissioning-troubleshooting': {
    routeBase: 'services/commissioning-troubleshooting',
    label: {
      vi: 'Chạy thử & Xử lý sự cố công nghiệp',
      en: 'Commissioning & Troubleshooting',
    },
  },
};

export interface ArticleServiceMapping {
  primaryService: ServiceSlug;
  secondaryServices: readonly ServiceSlug[];
  rfqIntent: RfqIntent;
}

const VALID_INTENTS = new Set<RfqIntent>(['quote', 'sample', 'consultation']);

/**
 * Verified Phase 11A commercial mapping from topic ID to canonical Phase 10
 * service slugs and allowlisted RFQ intents. Keeps content/video-catalog.csv intact.
 */
export const TOPIC_SERVICE_MAP: Readonly<Record<string, ArticleServiceMapping>> = {
  'HLVID-001': {
    primaryService: 'industrial-automation',
    secondaryServices: ['instrumentation-control', 'commissioning-troubleshooting'],
    rfqIntent: 'consultation',
  },
  'HLVID-002': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['commissioning-troubleshooting'],
    rfqIntent: 'consultation',
  },
  'HLVID-003': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['engineering-outsourcing'],
    rfqIntent: 'quote',
  },
  'HLVID-004': {
    primaryService: 'industrial-electrical',
    secondaryServices: ['industrial-automation', 'environmental-monitoring'],
    rfqIntent: 'consultation',
  },
  'HLVID-005': {
    primaryService: 'commissioning-troubleshooting',
    secondaryServices: ['instrumentation-control', 'industrial-automation'],
    rfqIntent: 'consultation',
  },
  'HLVID-006': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'sample',
  },
  'HLVID-007': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['engineering-outsourcing'],
    rfqIntent: 'quote',
  },
  'HLVID-008': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['industrial-electrical', 'instrumentation-control'],
    rfqIntent: 'sample',
  },
  'HLVID-009': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control', 'commissioning-troubleshooting'],
    rfqIntent: 'sample',
  },
  'HLVID-010': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['industrial-automation', 'commissioning-troubleshooting'],
    rfqIntent: 'consultation',
  },
  'HLVID-011': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'sample',
  },
  'HLVID-012': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['industrial-automation', 'instrumentation-control'],
    rfqIntent: 'sample',
  },
  'HLVID-013': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'sample',
  },
  'HLVID-014': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control', 'industrial-automation'],
    rfqIntent: 'sample',
  },
  'HLVID-015': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'consultation',
  },
  'HLVID-016': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'quote',
  },
  'HLVID-017': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['environmental-monitoring'],
    rfqIntent: 'quote',
  },
  'HLVID-018': {
    primaryService: 'industrial-automation',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'consultation',
  },
  'HLVID-019': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['commissioning-troubleshooting'],
    rfqIntent: 'quote',
  },
  'HLVID-020': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['commissioning-troubleshooting'],
    rfqIntent: 'consultation',
  },
  'HLVID-021': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['industrial-automation'],
    rfqIntent: 'consultation',
  },
  'HLVID-022': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['engineering-outsourcing'],
    rfqIntent: 'quote',
  },
  'HLVID-023': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['environmental-monitoring'],
    rfqIntent: 'quote',
  },
  'HLVID-024': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['commissioning-troubleshooting'],
    rfqIntent: 'consultation',
  },
  'HLVID-025': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['environmental-monitoring'],
    rfqIntent: 'consultation',
  },
  'HLVID-026': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['environmental-monitoring'],
    rfqIntent: 'consultation',
  },
  'HLVID-027': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['industrial-automation'],
    rfqIntent: 'consultation',
  },
  'HLVID-028': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['environmental-monitoring'],
    rfqIntent: 'quote',
  },
  'HLVID-029': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['commissioning-troubleshooting', 'environmental-monitoring'],
    rfqIntent: 'consultation',
  },
  'HLVID-030': {
    primaryService: 'commissioning-troubleshooting',
    secondaryServices: ['industrial-electrical', 'instrumentation-control'],
    rfqIntent: 'consultation',
  },
  'HLVID-031': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['environmental-monitoring'],
    rfqIntent: 'consultation',
  },
  'HLVID-032': {
    primaryService: 'instrumentation-control',
    secondaryServices: ['industrial-electrical', 'engineering-outsourcing'],
    rfqIntent: 'consultation',
  },
  'HLVID-033': {
    primaryService: 'industrial-automation',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'consultation',
  },
  'HLVID-034': {
    primaryService: 'commissioning-troubleshooting',
    secondaryServices: ['industrial-automation'],
    rfqIntent: 'consultation',
  },
};

const CATEGORY_DEFAULT_SERVICE: Readonly<Record<KnowledgeCategoryId, ArticleServiceMapping>> = {
  instrumentation: {
    primaryService: 'instrumentation-control',
    secondaryServices: ['engineering-outsourcing'],
    rfqIntent: 'consultation',
  },
  'plc-scada': {
    primaryService: 'industrial-automation',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'consultation',
  },
  'industrial-automation': {
    primaryService: 'industrial-automation',
    secondaryServices: ['commissioning-troubleshooting'],
    rfqIntent: 'consultation',
  },
  'industrial-electrical': {
    primaryService: 'industrial-electrical',
    secondaryServices: ['engineering-outsourcing'],
    rfqIntent: 'consultation',
  },
  'environmental-monitoring': {
    primaryService: 'environmental-monitoring',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'consultation',
  },
  'energy-efficiency': {
    primaryService: 'industrial-electrical',
    secondaryServices: ['industrial-automation'],
    rfqIntent: 'consultation',
  },
  'engineering-practice': {
    primaryService: 'engineering-outsourcing',
    secondaryServices: ['instrumentation-control'],
    rfqIntent: 'sample',
  },
};

export function resolveArticleServiceMapping(
  article: Pick<KnowledgeArticle, 'topicId' | 'category'>
): ArticleServiceMapping {
  if (article.topicId && Object.prototype.hasOwnProperty.call(TOPIC_SERVICE_MAP, article.topicId)) {
    return TOPIC_SERVICE_MAP[article.topicId];
  }
  return CATEGORY_DEFAULT_SERVICE[article.category];
}

export function buildRfqHref(
  lang: Lang,
  service: ServiceSlug,
  intent: RfqIntent = 'consultation'
): string {
  const safeService: ServiceSlug = Object.prototype.hasOwnProperty.call(
    CANONICAL_SERVICE_LINKS,
    service
  )
    ? service
    : 'instrumentation-control';
  const safeIntent: RfqIntent = VALID_INTENTS.has(intent) ? intent : 'consultation';
  return `/${lang}/?service=${encodeURIComponent(safeService)}&intent=${encodeURIComponent(safeIntent)}#contact`;
}

export function getServiceLinkInfo(
  slug: ServiceSlug,
  lang: Lang
): { slug: ServiceSlug; label: string; href: string } | null {
  if (!Object.prototype.hasOwnProperty.call(CANONICAL_SERVICE_LINKS, slug)) {
    return null;
  }
  const meta = CANONICAL_SERVICE_LINKS[slug];
  return {
    slug,
    label: meta.label[lang],
    href: `/${lang}/${meta.routeBase}/`,
  };
}

export function mapCalculatorCategoryToServiceSlug(
  category: ServiceCategory
): ServiceSlug {
  switch (category) {
    case 'electrical_epc':
      return 'industrial-electrical';
    case 'plc_scada_automation':
      return 'industrial-automation';
    case 'instrumentation_cems':
      return 'instrumentation-control';
  }
}

export function getRelatedArticlesForCalculator(
  calculatorSlug: CalculatorSlug,
  pool: readonly KnowledgeArticle[],
  limit = 4
): KnowledgeArticle[] {
  return pool
    .filter(
      (article) =>
        (article.publicationStatus === 'published' ||
          article.publicationStatus === 'homepage_anchor') &&
        article.relatedTools.includes(calculatorSlug)
    )
    .slice(0, limit);
}

export function getRfqIntentCtaLabel(intent: RfqIntent, lang: Lang): string {
  if (intent === 'quote') {
    return lang === 'vi' ? 'Yêu cầu báo giá kỹ thuật' : 'Request Engineering Quote';
  }
  if (intent === 'sample') {
    return lang === 'vi' ? 'Yêu cầu hồ sơ mẫu' : 'Request Sample Deliverable';
  }
  return lang === 'vi' ? 'Trao đổi với kỹ sư HAILAM E&C' : 'Discuss with HAILAM E&C';
}
