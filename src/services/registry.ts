import { COMMISSIONING_TROUBLESHOOTING_SERVICE } from './commissioning-troubleshooting';
import { ENGINEERING_OUTSOURCING_SERVICE } from './engineering-outsourcing';
import { ENVIRONMENTAL_MONITORING_SERVICE } from './environmental-monitoring';
import { INDUSTRIAL_AUTOMATION_SERVICE } from './industrial-automation';
import { INDUSTRIAL_ELECTRICAL_SERVICE } from './industrial-electrical';
import { INSTRUMENTATION_CONTROL_SERVICE } from './instrumentation-control';
import type { ServicePageData, ServiceSlug } from './types';

export const ALL_SERVICE_PAGES: readonly ServicePageData[] = [
  ENGINEERING_OUTSOURCING_SERVICE,
  INSTRUMENTATION_CONTROL_SERVICE,
  INDUSTRIAL_AUTOMATION_SERVICE,
  INDUSTRIAL_ELECTRICAL_SERVICE,
  ENVIRONMENTAL_MONITORING_SERVICE,
  COMMISSIONING_TROUBLESHOOTING_SERVICE,
];

/**
 * Only completed, production-enabled services are emitted by the static generator,
 * included in sitemap.xml, and linked in shared navigation and related-service grids.
 */
export const ENABLED_SERVICE_PAGES: readonly ServicePageData[] = ALL_SERVICE_PAGES.filter(
  (service) => service.enabled !== false
);

export function getServiceBySlug(
  slug: string,
  pool: readonly ServicePageData[] = ALL_SERVICE_PAGES
): ServicePageData | undefined {
  return pool.find((service) => service.slug === slug);
}

export function getRelatedServices(
  service: ServicePageData,
  enabledPool: readonly ServicePageData[] = ENABLED_SERVICE_PAGES
): ServicePageData[] {
  const bySlug = new Map<ServiceSlug, ServicePageData>(
    enabledPool.map((item) => [item.slug, item])
  );
  const explicit = (service.relatedServiceSlugs ?? [])
    .filter((slug) => slug !== service.slug)
    .map((slug) => bySlug.get(slug))
    .filter((item): item is ServicePageData => Boolean(item));

  if (explicit.length > 0) {
    return explicit;
  }

  return enabledPool.filter((item) => item.slug !== service.slug).slice(0, 3);
}
