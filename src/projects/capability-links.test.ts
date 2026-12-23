import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildRfqHref, getServiceLinkInfo } from '../knowledge/service-mapping';
import { ALL_SERVICE_PAGES } from '../services/registry';
import {
  ALLOWED_RFQ_SERVICE_MAP,
  RFQ_SERVICE_PREFILL_TEMPLATES,
  resolveRfqQueryPrefill,
  type RfqIntent,
} from '../utils/contactForm';
import { ENGINEERING_CAPABILITIES } from './capabilities';
import {
  buildCapabilityRfqHref,
  buildCapabilityServiceHref,
  resolveCapabilityLinks,
  resolveSectionOutsourcingCtaLinks,
} from './capability-links';
import { PROJECT_RECORDS } from './project-data';

const APPROVED_SERVICE_SLUGS = new Set(ALL_SERVICE_PAGES.map((s) => s.slug));
const APPROVED_INTENTS = new Set<RfqIntent>(['quote', 'sample', 'consultation']);
const LANGS = ['vi', 'en'] as const;

const EXPECTED_CARD_CONTRACT: ReadonlyArray<{
  order: number;
  serviceSlug: string;
  rfqIntent: RfqIntent;
  expectedOption: string;
  expectedRfqLabel: { vi: string; en: string };
}> = [
  {
    order: 1,
    serviceSlug: 'engineering-outsourcing',
    rfqIntent: 'sample',
    expectedOption: 'Global Remote Engineering / BIM',
    expectedRfqLabel: { vi: 'Yêu cầu hồ sơ mẫu', en: 'Request Sample Documents' },
  },
  {
    order: 2,
    serviceSlug: 'instrumentation-control',
    rfqIntent: 'consultation',
    expectedOption: 'Instrumentation & Control',
    expectedRfqLabel: { vi: 'Trao đổi với kỹ sư', en: 'Talk to an Engineer' },
  },
  {
    order: 3,
    serviceSlug: 'industrial-automation',
    rfqIntent: 'quote',
    expectedOption: 'PLC / SCADA Programming',
    expectedRfqLabel: { vi: 'Yêu cầu báo giá', en: 'Request a Quote' },
  },
  {
    order: 4,
    serviceSlug: 'industrial-electrical',
    rfqIntent: 'quote',
    expectedOption: 'Industrial Electrical Engineering',
    expectedRfqLabel: { vi: 'Yêu cầu báo giá', en: 'Request a Quote' },
  },
  {
    order: 5,
    serviceSlug: 'environmental-monitoring',
    rfqIntent: 'consultation',
    expectedOption: 'Environmental Monitoring (CEMS/WQMS)',
    expectedRfqLabel: { vi: 'Trao đổi với kỹ sư', en: 'Talk to an Engineer' },
  },
  {
    order: 6,
    serviceSlug: 'commissioning-troubleshooting',
    rfqIntent: 'consultation',
    expectedOption: 'Commissioning & Troubleshooting',
    expectedRfqLabel: { vi: 'Trao đổi với kỹ sư', en: 'Talk to an Engineer' },
  },
];

function assertValidRfqDestination(
  href: string,
  lang: 'vi' | 'en',
  expectedService: keyof typeof ALLOWED_RFQ_SERVICE_MAP,
  expectedIntent: RfqIntent
) {
  assert.ok(!/^https?:\/\//i.test(href) && !href.startsWith('//'), `External destination forbidden: ${href}`);
  assert.ok(href.startsWith(`/${lang}/?`), `Must start with canonical /${lang}/?: ${href}`);
  assert.ok(href.endsWith('#contact'), `Must end with #contact anchor: ${href}`);

  const queryPart = href.slice(`/${lang}/`.length, href.indexOf('#'));
  const params = new URLSearchParams(queryPart);
  const keys = [...params.keys()];
  assert.deepEqual(keys.sort(), ['intent', 'service'], `Unsupported or duplicate query params: ${href}`);
  assert.equal(params.getAll('service').length, 1, `Duplicate service param: ${href}`);
  assert.equal(params.getAll('intent').length, 1, `Duplicate intent param: ${href}`);

  const parsed = resolveRfqQueryPrefill(queryPart, lang);
  assert.ok(parsed, `resolveRfqQueryPrefill failed for ${href}`);
  assert.equal(parsed.serviceKey, expectedService);
  assert.equal(parsed.serviceOptionValue, ALLOWED_RFQ_SERVICE_MAP[expectedService]);
  assert.equal(parsed.intent, expectedIntent);
  assert.equal(
    parsed.messageTemplate,
    RFQ_SERVICE_PREFILL_TEMPLATES[expectedService][expectedIntent][lang]
  );

  // Parity with knowledge service-mapping resolver
  assert.equal(href, buildRfqHref(lang, expectedService, expectedIntent));
}

function assertValidServiceDestination(
  href: string,
  lang: 'vi' | 'en',
  expectedSlug: keyof typeof ALLOWED_RFQ_SERVICE_MAP
) {
  assert.ok(!/^https?:\/\//i.test(href) && !href.startsWith('//'), `External destination forbidden: ${href}`);
  assert.equal(href, `/${lang}/services/${expectedSlug}/`);
  assert.ok(href.endsWith('/'), `Trailing slash required: ${href}`);
  const canonical = getServiceLinkInfo(expectedSlug, lang);
  assert.ok(canonical, `Service slug missing in CANONICAL_SERVICE_LINKS: ${expectedSlug}`);
  assert.equal(href, canonical.href);
}

// 1-13. Verify all 6 capabilities in both VI and EN (12 service + 12 RFQ destinations)
assert.equal(PROJECT_RECORDS.length, 0, 'No project records should be published');
assert.equal(ENGINEERING_CAPABILITIES.length, 6, 'Expected 6 capability records');

for (const lang of LANGS) {
  for (let i = 0; i < ENGINEERING_CAPABILITIES.length; i += 1) {
    const cap = ENGINEERING_CAPABILITIES[i];
    const spec = EXPECTED_CARD_CONTRACT[i];
    assert.equal(cap.order, spec.order);
    assert.equal(cap.serviceSlug, spec.serviceSlug);
    assert.equal(cap.rfqIntent, spec.rfqIntent);
    assert.ok(APPROVED_SERVICE_SLUGS.has(cap.serviceSlug), `Slug not in registry: ${cap.serviceSlug}`);
    assert.ok(APPROVED_INTENTS.has(cap.rfqIntent), `Intent not allowlisted: ${cap.rfqIntent}`);
    assert.equal(ALLOWED_RFQ_SERVICE_MAP[cap.serviceSlug], spec.expectedOption);

    const links = resolveCapabilityLinks(cap, lang);
    assert.equal(links.serviceLabel, lang === 'vi' ? 'Chi tiết dịch vụ' : 'Explore Service');
    assert.equal(links.rfqLabel, spec.expectedRfqLabel[lang]);
    assert.equal(links.serviceHref, buildCapabilityServiceHref(cap.serviceSlug, lang));
    assert.equal(links.rfqHref, buildCapabilityRfqHref(cap.serviceSlug, cap.rfqIntent, lang));

    assertValidServiceDestination(links.serviceHref, lang, cap.serviceSlug);
    assertValidRfqDestination(links.rfqHref, lang, cap.serviceSlug, cap.rfqIntent);
  }

  // Section-level outsourcing CTA destinations
  const sectionCta = resolveSectionOutsourcingCtaLinks(lang);
  assertValidRfqDestination(sectionCta.primaryRfqHref, lang, 'engineering-outsourcing', 'consultation');
  assertValidServiceDestination(sectionCta.secondaryServiceHref, lang, 'engineering-outsourcing');
}

// Verify capability-links.ts stays lightweight with zero heavy catalog imports
const linksSource = fs.readFileSync(
  path.join(process.cwd(), 'src', 'projects', 'capability-links.ts'),
  'utf8'
);
assert.ok(!/from\s+['"][^'"]*knowledge\//.test(linksSource), 'Must not import knowledge catalog');
assert.ok(!/from\s+['"][^'"]*services\/registry/.test(linksSource), 'Must not pull full services registry');
assert.ok(!/from\s+['"][^'"]*data\/projects/.test(linksSource), 'Must not import legacy projects');
assert.ok(!/from\s+['"]node:/.test(linksSource), 'Must not import Node.js built-ins');

console.log(
  'PHASE12C4_CAPABILITY_LINKS_TESTS_PASSED: 12 service links, 12 card RFQ links, 4 section CTA links & prefill parity verified'
);
