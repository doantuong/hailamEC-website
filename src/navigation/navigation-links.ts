import type {
  NavigationLanguage,
  NavigationServiceSlug,
  NavigationToolSlug,
} from './navigation-types';

export function resolveNavigationHref(template: string, lang: NavigationLanguage): string {
  return template.replace(/\{lang\}/g, lang);
}

export function buildHomeHref(lang: NavigationLanguage, baseUrl = '/'): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return lang === 'en' ? `${normalizedBase}en/` : `${normalizedBase}vi/`;
}

export function buildServiceHref(lang: NavigationLanguage, slug: NavigationServiceSlug): string {
  return `/${lang}/services/${slug}/`;
}

export function buildKnowledgeHref(
  lang: NavigationLanguage,
  type?: 'video' | 'article'
): string {
  if (type === 'video') return `/${lang}/knowledge/?type=video`;
  if (type === 'article') return `/${lang}/knowledge/?type=article`;
  return `/${lang}/knowledge/`;
}

export function buildToolHref(lang: NavigationLanguage, slug?: NavigationToolSlug): string {
  if (!slug) return `/${lang}/tools/`;
  return `/${lang}/tools/${slug}/`;
}

export function isInternalSafeHref(href: string): boolean {
  return href.startsWith('#') || (href.startsWith('/') && !href.startsWith('//'));
}
