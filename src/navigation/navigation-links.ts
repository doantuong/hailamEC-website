import {
  resolveRfqQueryPrefill,
  type RfqIntent,
  type RfqQueryService,
} from '../utils/contactForm';
import {
  NAVIGATION_SERVICE_SLUGS,
  NAVIGATION_TOOL_SLUGS,
} from './navigation-data';
import type {
  NavigationLanguage,
  NavigationServiceSlug,
  NavigationToolSlug,
} from './navigation-types';

export const NAVIGATION_DEFAULT_BASE_URL = '/';

export const NAVIGATION_ALLOWED_ORIGINS: readonly string[] = [
  'https://hailamec.com',
  'https://www.hailamec.com',
];

export const NAVIGATION_SHARED_PUBLIC_ANCHORS: ReadonlySet<string> = new Set<string>([
  'hero',
  'about',
  'services',
  'service-epc',
  'service-instrumentation',
  'smart-dashboard',
  'why-us',
  'projects',
  'react-projects-root',
  'react-faq-root',
  'process',
  'cta',
  'technical',
  'technical-plc',
  'technical-electrical',
  'profile',
  'contact',
]);

export const NAVIGATION_ENGINEERING_SAMPLES_ANCHORS: ReadonlySet<string> = new Set<string>([
  'sample-overview',
  'sample-documents',
  'sample-traceability',
  'sample-review',
  'sample-enquiry',
]);

export const NAVIGATION_ALLOWED_SERVICE_SLUGS: ReadonlySet<string> = new Set<string>(
  NAVIGATION_SERVICE_SLUGS
);

export const NAVIGATION_ALLOWED_TOOL_SLUGS: ReadonlySet<string> = new Set<string>(
  NAVIGATION_TOOL_SLUGS
);

export const NAVIGATION_ALLOWED_KNOWLEDGE_TYPES: ReadonlySet<string> = new Set<string>([
  'video',
  'article',
  'both',
]);

export const NAVIGATION_ALLOWED_RFQ_INTENTS: ReadonlySet<RfqIntent> = new Set<RfqIntent>([
  'quote',
  'sample',
  'consultation',
]);

const SAFE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_QUERY_KEY_PATTERN = /^[a-z0-9_-]+$/i;
const CONTROL_CHAR_PATTERN = /[\u0000-\u001F\u007F-\u009F]/;
const UNSAFE_SCHEME_PATTERN = /^[a-z][a-z0-9+.-]*:/i;

export interface ResolveSectionHrefOptions {
  readonly baseUrl?: string;
  readonly isHomePage?: boolean;
}

export interface ResolveKnowledgeHrefOptions {
  readonly baseUrl?: string;
  readonly type?: string | null;
  readonly q?: string | null;
  readonly category?: string | null;
  readonly collection?: string | null;
}

export interface LanguageSwitchInput {
  readonly targetLang: string;
  readonly pathname: string;
  readonly search?: string;
  readonly hash?: string;
  readonly baseUrl?: string;
  readonly alternateHref?: string | null;
  readonly alternateOrigins?: readonly string[];
  readonly allowProjectRoutes?: boolean;
}

export function normalizeNavigationLang(raw: unknown): NavigationLanguage | null {
  if (raw === 'vi' || raw === 'en') return raw;
  return null;
}

export function normalizeBaseUrl(rawBase: string = NAVIGATION_DEFAULT_BASE_URL): string {
  const trimmed = (rawBase || '/').trim();
  if (!trimmed || trimmed === '/') return '/';
  if (
    CONTROL_CHAR_PATTERN.test(trimmed) ||
    trimmed.includes('\\') ||
    trimmed.startsWith('//') ||
    UNSAFE_SCHEME_PATTERN.test(trimmed)
  ) {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function stripBaseUrl(
  pathname: string,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string {
  const normalizedBase = normalizeBaseUrl(baseUrl);
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0] || '/';
  const withLeading = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  if (normalizedBase !== '/' && withLeading.startsWith(normalizedBase)) {
    const rest = withLeading.slice(normalizedBase.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return withLeading;
}

export function isInternalSafeHref(href: string): boolean {
  if (!href || CONTROL_CHAR_PATTERN.test(href) || href.includes('\\')) return false;
  if (href.startsWith('#')) return !href.slice(1).includes('#');
  return href.startsWith('/') && !href.startsWith('//');
}

export function normalizeSafeAnchor(
  rawHash?: string | null,
  allowedAnchors: ReadonlySet<string> = NAVIGATION_SHARED_PUBLIC_ANCHORS
): string {
  if (!rawHash || rawHash === '#') return '';
  if (CONTROL_CHAR_PATTERN.test(rawHash)) return '';
  const cleaned = rawHash.trim();
  const id = cleaned.startsWith('#') ? cleaned.slice(1) : cleaned;
  if (!id || id.includes('#')) return '';
  return allowedAnchors.has(id) ? `#${id}` : '';
}

export function normalizeSafeAlternateHref(
  rawHref: string | null | undefined,
  allowedOrigins: readonly string[] = NAVIGATION_ALLOWED_ORIGINS,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string | null {
  if (!rawHref) return null;
  const trimmed = rawHref.trim();
  if (
    !trimmed ||
    CONTROL_CHAR_PATTERN.test(trimmed) ||
    trimmed.includes('\\') ||
    trimmed.startsWith('//')
  ) {
    return null;
  }

  // Root-relative internal path
  if (trimmed.startsWith('/')) {
    try {
      const parsed = new URL(trimmed, 'https://hailamec.com');
      if (parsed.origin !== 'https://hailamec.com') return null;
      return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    } catch {
      return null;
    }
  }

  // Absolute URL: allow only explicitly allowlisted https/same-origin URLs
  if (UNSAFE_SCHEME_PATTERN.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return null;
      }
      const allowedSet = new Set(allowedOrigins.map((o) => o.replace(/\/+$/, '').toLowerCase()));
      if (!allowedSet.has(parsed.origin.toLowerCase())) {
        return null;
      }
      const rel = stripBaseUrl(parsed.pathname, baseUrl);
      const prefix = normalizeBaseUrl(baseUrl);
      const normalizedPath = `${prefix}${rel.replace(/^\/+/, '')}`;
      return `${normalizedPath}${parsed.search}${parsed.hash}`;
    } catch {
      return null;
    }
  }

  return null;
}

export function resolveNavigationHref(template: string, lang: NavigationLanguage): string {
  const safeLang = normalizeNavigationLang(lang) ?? 'vi';
  return template.replace(/\{lang\}/g, safeLang);
}

export function buildHomeHref(
  lang: NavigationLanguage,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string {
  const safeLang = normalizeNavigationLang(lang) ?? 'vi';
  const normalizedBase = normalizeBaseUrl(baseUrl);
  return `${normalizedBase}${safeLang}/`;
}

export function resolveHomeHref(
  lang: string,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string {
  const safeLang = normalizeNavigationLang(lang) ?? 'vi';
  return buildHomeHref(safeLang, baseUrl);
}

export function resolveSectionHref(
  lang: string,
  sectionId: string,
  options: ResolveSectionHrefOptions = {}
): string {
  const safeLang = normalizeNavigationLang(lang) ?? 'vi';
  const safeAnchor = normalizeSafeAnchor(sectionId);
  if (!safeAnchor) {
    return buildHomeHref(safeLang, options.baseUrl);
  }
  if (options.isHomePage) {
    return safeAnchor;
  }
  return `${buildHomeHref(safeLang, options.baseUrl)}${safeAnchor}`;
}

export function buildServiceHref(lang: NavigationLanguage, slug: NavigationServiceSlug): string {
  return `/${lang}/services/${slug}/`;
}

export function resolveServiceHref(
  lang: string,
  slug: string,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string | null {
  const safeLang = normalizeNavigationLang(lang);
  if (!safeLang) return null;
  const cleanSlug = (slug || '').trim();
  if (!NAVIGATION_ALLOWED_SERVICE_SLUGS.has(cleanSlug)) {
    return null;
  }
  const normalizedBase = normalizeBaseUrl(baseUrl);
  return `${normalizedBase}${safeLang}/services/${cleanSlug}/`;
}

function buildKnowledgeQueryString(rawSearch: string | undefined): string {
  if (!rawSearch || rawSearch === '?') return '';
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(rawSearch);
  } catch {
    return '';
  }

  const out = new URLSearchParams();

  const qValues = params.getAll('q');
  if (qValues.length === 1) {
    const q = qValues[0].replace(CONTROL_CHAR_PATTERN, '').trim();
    if (q) out.set('q', q);
  }

  const catValues = params.getAll('category');
  if (catValues.length === 1) {
    const cat = catValues[0].trim();
    if (SAFE_SLUG_PATTERN.test(cat)) out.set('category', cat);
  }

  const colValues = params.getAll('collection');
  if (colValues.length === 1) {
    const col = colValues[0].trim();
    if (SAFE_SLUG_PATTERN.test(col)) out.set('collection', col);
  }

  const typeValues = params.getAll('type');
  if (typeValues.length === 1) {
    const typeVal = typeValues[0].trim();
    if (NAVIGATION_ALLOWED_KNOWLEDGE_TYPES.has(typeVal)) {
      out.set('type', typeVal);
    }
  }

  const encoded = out.toString();
  return encoded ? `?${encoded}` : '';
}

export function buildKnowledgeHref(
  lang: NavigationLanguage,
  type?: 'video' | 'article'
): string {
  if (type === 'video') return `/${lang}/knowledge/?type=video`;
  if (type === 'article') return `/${lang}/knowledge/?type=article`;
  return `/${lang}/knowledge/`;
}

export function resolveKnowledgeHref(
  lang: string,
  options: ResolveKnowledgeHrefOptions = {}
): string {
  const safeLang = normalizeNavigationLang(lang) ?? 'vi';
  const normalizedBase = normalizeBaseUrl(options.baseUrl);
  const params = new URLSearchParams();

  if (options.q) {
    const q = options.q.replace(CONTROL_CHAR_PATTERN, '').trim();
    if (q) params.set('q', q);
  }
  if (options.category && SAFE_SLUG_PATTERN.test(options.category.trim())) {
    params.set('category', options.category.trim());
  }
  if (options.collection && SAFE_SLUG_PATTERN.test(options.collection.trim())) {
    params.set('collection', options.collection.trim());
  }
  if (options.type && NAVIGATION_ALLOWED_KNOWLEDGE_TYPES.has(options.type.trim())) {
    params.set('type', options.type.trim());
  }

  const qs = params.toString();
  return `${normalizedBase}${safeLang}/knowledge/${qs ? `?${qs}` : ''}`;
}

export function buildToolHref(lang: NavigationLanguage, slug?: NavigationToolSlug): string {
  if (!slug) return `/${lang}/tools/`;
  return `/${lang}/tools/${slug}/`;
}

export function resolveToolHref(
  lang: string,
  slug?: string | null,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string {
  const safeLang = normalizeNavigationLang(lang) ?? 'vi';
  const normalizedBase = normalizeBaseUrl(baseUrl);
  const cleanSlug = (slug ?? '').trim();
  if (cleanSlug && NAVIGATION_ALLOWED_TOOL_SLUGS.has(cleanSlug)) {
    return `${normalizedBase}${safeLang}/tools/${cleanSlug}/`;
  }
  return `${normalizedBase}${safeLang}/tools/`;
}

/**
 * Builds a validated bilingual RFQ link reusing `resolveRfqQueryPrefill()` from contactForm.ts.
 * Rejects invalid languages, invalid service slugs (including `equipment-supply`),
 * and omits invalid intents safely.
 */
export function resolveNavigationRfqHref(
  lang: string,
  service: string,
  intent?: string | null,
  baseUrl: string = NAVIGATION_DEFAULT_BASE_URL
): string | null {
  const safeLang = normalizeNavigationLang(lang);
  if (!safeLang) return null;

  const cleanService = (service || '').trim();
  const cleanIntent = (intent ?? '').trim();
  const candidateParams = new URLSearchParams();
  if (SAFE_QUERY_KEY_PATTERN.test('service') && cleanService) {
    candidateParams.set('service', cleanService);
  }
  if (cleanIntent && NAVIGATION_ALLOWED_RFQ_INTENTS.has(cleanIntent as RfqIntent)) {
    candidateParams.set('intent', cleanIntent);
  }

  const prefill = resolveRfqQueryPrefill(`?${candidateParams.toString()}`, safeLang);
  if (!prefill) return null;

  const outParams = new URLSearchParams();
  outParams.set('service', prefill.serviceKey as RfqQueryService);
  if (prefill.intent) {
    outParams.set('intent', prefill.intent);
  }

  const normalizedBase = normalizeBaseUrl(baseUrl);
  return `${normalizedBase}${safeLang}/?${outParams.toString()}#contact`;
}

function buildValidatedRfqQueryString(
  rawSearch: string | undefined,
  targetLang: NavigationLanguage
): string {
  if (!rawSearch || rawSearch === '?') return '';
  const prefill = resolveRfqQueryPrefill(rawSearch, targetLang);
  if (!prefill) return '';
  const out = new URLSearchParams();
  out.set('service', prefill.serviceKey);
  if (prefill.intent) {
    out.set('intent', prefill.intent);
  }
  const qs = out.toString();
  return qs ? `?${qs}` : '';
}

function extractToolSlugFromQuery(rawSearch: string | undefined): string | null {
  if (!rawSearch || rawSearch === '?') return null;
  try {
    const params = new URLSearchParams(rawSearch);
    const values = params.getAll('tool').map((v) => v.trim());
    if (values.length !== 1) return null;
    return NAVIGATION_ALLOWED_TOOL_SLUGS.has(values[0]) ? values[0] : null;
  } catch {
    return null;
  }
}

/**
 * Pure bilingual route resolver used by #lang-vi and #lang-en across static GitHub Pages routes.
 * Preserves validated RFQ params, Knowledge Hub filters, safe anchors, and alternate hreflang targets
 * without leaking unpublished project routes or unsafe URLs.
 */
export function resolveLanguageSwitchHref(input: LanguageSwitchInput): string {
  const targetLang = normalizeNavigationLang(input.targetLang) ?? 'vi';
  const baseUrl = normalizeBaseUrl(input.baseUrl);
  const safeHash = normalizeSafeAnchor(input.hash);
  const relPath = stripBaseUrl(input.pathname, baseUrl);
  const homeHref = buildHomeHref(targetLang, baseUrl);

  // 1. Root / Homepages (/, /index.html, /vi/, /vi/index.html, /en/, /en/index.html)
  if (/^\/(?:index\.html|(?:vi|en)\/(?:index\.html)?)?$/.test(relPath)) {
    const rfqQuery = buildValidatedRfqQueryString(input.search, targetLang);
    return `${homeHref}${rfqQuery}${safeHash}`;
  }

  // 2. Service pages (/(vi|en)/services/{slug}/)
  const serviceMatch = relPath.match(/^\/(?:vi|en)\/services\/([^/]+)\/?(?:index\.html)?$/);
  if (serviceMatch) {
    const resolved = resolveServiceHref(targetLang, serviceMatch[1], baseUrl);
    if (resolved) return `${resolved}${safeHash}`;
    return `${homeHref}#services`;
  }

  // 3. Knowledge Hub (/(vi|en)/knowledge/)
  if (/^\/(?:vi|en)\/knowledge\/?(?:index\.html)?$/.test(relPath)) {
    const knowledgeQuery = buildKnowledgeQueryString(input.search);
    return `${baseUrl}${targetLang}/knowledge/${knowledgeQuery}${safeHash}`;
  }

  // 4. Knowledge Detail (/(vi|en)/knowledge/{slug}/)
  // Always prioritize verified alternate hreflang / data-alternate-href; never blindly assume VI/EN slugs match.
  if (/^\/(?:vi|en)\/knowledge\/[^/]+\/?(?:index\.html)?$/.test(relPath)) {
    const safeAlt = normalizeSafeAlternateHref(
      input.alternateHref,
      input.alternateOrigins ?? NAVIGATION_ALLOWED_ORIGINS,
      baseUrl
    );
    if (safeAlt) {
      const altRel = stripBaseUrl(safeAlt, baseUrl);
      const targetPrefix = `/${targetLang}/knowledge/`;
      if (altRel.startsWith(targetPrefix) && altRel !== targetPrefix) {
        const cleanAlt = safeAlt.split('#')[0];
        return `${cleanAlt}${safeHash}`;
      }
    }
    return `${baseUrl}${targetLang}/knowledge/`;
  }

  // 5. Legacy /tools.html compatibility route
  if (relPath === '/tools.html') {
    const toolSlug = extractToolSlugFromQuery(input.search);
    return `${resolveToolHref(targetLang, toolSlug, baseUrl)}${safeHash}`;
  }

  // 6. Tools hub (/(vi|en)/tools/)
  if (/^\/(?:vi|en)\/tools\/?(?:index\.html)?$/.test(relPath)) {
    const toolSlug = extractToolSlugFromQuery(input.search);
    return `${resolveToolHref(targetLang, toolSlug, baseUrl)}${safeHash}`;
  }

  // 7. Dedicated calculator pages (/(vi|en)/tools/{slug}/)
  const toolMatch = relPath.match(/^\/(?:vi|en)\/tools\/([^/]+)\/?(?:index\.html)?$/);
  if (toolMatch) {
    const resolved = resolveToolHref(targetLang, toolMatch[1], baseUrl);
    return `${resolved}${safeHash}`;
  }

  // 8. Projects routes (disabled on production while PROJECT_RECORDS = [])
  const projectHubMatch = /^\/(?:vi|en)\/projects\/?(?:index\.html)?$/.test(relPath);
  const projectDetailMatch = relPath.match(/^\/(?:vi|en)\/projects\/([^/]+)\/?(?:index\.html)?$/);
  if (projectHubMatch || projectDetailMatch) {
    if (!input.allowProjectRoutes) {
      return `${homeHref}#projects`;
    }
    if (projectDetailMatch) {
      const safeAlt = normalizeSafeAlternateHref(
        input.alternateHref,
        input.alternateOrigins ?? NAVIGATION_ALLOWED_ORIGINS,
        baseUrl
      );
      if (safeAlt) {
        const altRel = stripBaseUrl(safeAlt, baseUrl);
        if (altRel.startsWith(`/${targetLang}/projects/`)) {
          return `${safeAlt.split('#')[0]}${safeHash}`;
        }
      }
      return `${baseUrl}${targetLang}/projects/`;
    }
    return `${baseUrl}${targetLang}/projects/${safeHash}`;
  }

  // 8b. Engineering Samples routes (/(vi|en)/engineering-samples/)
  if (/^\/(?:vi|en)\/engineering-samples\/?(?:index\.html)?$/.test(relPath)) {
    const sampleHash = normalizeSafeAnchor(
      input.hash,
      NAVIGATION_ENGINEERING_SAMPLES_ANCHORS
    );
    return `${baseUrl}${targetLang}/engineering-samples/${sampleHash}`;
  }

  // 9. Safe fallback for any unrecognized path
  return `${homeHref}${safeHash}`;
}
