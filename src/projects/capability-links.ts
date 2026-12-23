import type { EngineeringCapability } from './capabilities';
import type { Lang, ServiceSlug } from '../services/types';
import type { RfqIntent } from '../utils/contactForm';

const APPROVED_SERVICE_SLUGS: ReadonlySet<ServiceSlug> = new Set<ServiceSlug>([
  'engineering-outsourcing',
  'instrumentation-control',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'commissioning-troubleshooting',
]);

const APPROVED_RFQ_INTENTS: ReadonlySet<RfqIntent> = new Set<RfqIntent>([
  'quote',
  'sample',
  'consultation',
]);

const SERVICE_LINK_LABELS: Readonly<Record<Lang, string>> = {
  vi: 'Chi tiết dịch vụ',
  en: 'Explore Service',
};

const RFQ_ACTION_LABELS: Readonly<Record<RfqIntent, Readonly<Record<Lang, string>>>> = {
  sample: {
    vi: 'Yêu cầu hồ sơ mẫu',
    en: 'Request Sample Documents',
  },
  consultation: {
    vi: 'Trao đổi với kỹ sư',
    en: 'Talk to an Engineer',
  },
  quote: {
    vi: 'Yêu cầu báo giá',
    en: 'Request a Quote',
  },
};

export interface CapabilityCommercialLinks {
  serviceSlug: ServiceSlug;
  rfqIntent: RfqIntent;
  serviceHref: string;
  serviceLabel: string;
  serviceAriaLabel: string;
  rfqHref: string;
  rfqLabel: string;
  rfqAriaLabel: string;
}

export function buildCapabilityServiceHref(serviceSlug: ServiceSlug, lang: Lang): string {
  const safeSlug: ServiceSlug = APPROVED_SERVICE_SLUGS.has(serviceSlug)
    ? serviceSlug
    : 'engineering-outsourcing';
  return `/${lang}/services/${safeSlug}/`;
}

export function buildCapabilityRfqHref(
  serviceSlug: ServiceSlug,
  intent: RfqIntent,
  lang: Lang
): string {
  const safeSlug: ServiceSlug = APPROVED_SERVICE_SLUGS.has(serviceSlug)
    ? serviceSlug
    : 'engineering-outsourcing';
  const safeIntent: RfqIntent = APPROVED_RFQ_INTENTS.has(intent)
    ? intent
    : 'consultation';
  return `/${lang}/?service=${encodeURIComponent(safeSlug)}&intent=${encodeURIComponent(safeIntent)}#contact`;
}

export function getCapabilityServiceLabel(lang: Lang): string {
  return SERVICE_LINK_LABELS[lang];
}

export function getCapabilityRfqLabel(intent: RfqIntent, lang: Lang): string {
  return RFQ_ACTION_LABELS[intent][lang];
}

export function resolveCapabilityLinks(
  capability: Pick<EngineeringCapability, 'title' | 'serviceSlug' | 'rfqIntent'>,
  lang: Lang
): CapabilityCommercialLinks {
  const title = capability.title[lang];
  const serviceLabel = getCapabilityServiceLabel(lang);
  const rfqLabel = getCapabilityRfqLabel(capability.rfqIntent, lang);

  const serviceAriaLabel =
    lang === 'vi'
      ? `Xem chi tiết dịch vụ cho ${title}`
      : `Explore service for ${title}`;

  const rfqAriaLabel =
    lang === 'vi'
      ? `${rfqLabel} cho hạng mục ${title}`
      : `${rfqLabel} for ${title}`;

  return {
    serviceSlug: capability.serviceSlug,
    rfqIntent: capability.rfqIntent,
    serviceHref: buildCapabilityServiceHref(capability.serviceSlug, lang),
    serviceLabel,
    serviceAriaLabel,
    rfqHref: buildCapabilityRfqHref(capability.serviceSlug, capability.rfqIntent, lang),
    rfqLabel,
    rfqAriaLabel,
  };
}

export function resolveSectionOutsourcingCtaLinks(lang: Lang): {
  primaryRfqHref: string;
  secondaryServiceHref: string;
} {
  return {
    primaryRfqHref: buildCapabilityRfqHref('engineering-outsourcing', 'consultation', lang),
    secondaryServiceHref: buildCapabilityServiceHref('engineering-outsourcing', lang),
  };
}
