import assert from 'node:assert/strict';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import { ALLOWED_RFQ_SERVICE_MAP } from '../utils/contactForm';
import { ALL_SERVICE_PAGES, ENABLED_SERVICE_PAGES, getRelatedServices, getServiceBySlug } from './registry';

const EXPECTED_SLUGS = [
  'engineering-outsourcing',
  'instrumentation-control',
  'industrial-automation',
  'industrial-electrical',
  'environmental-monitoring',
  'commissioning-troubleshooting',
] as const;

// 1. Registry completeness & uniqueness
assert.equal(ALL_SERVICE_PAGES.length, 6, 'Expected 6 registered services');
assert.equal(ENABLED_SERVICE_PAGES.length, 6, 'Expected 6 enabled services');

const seenSlugs = new Set<string>();
const seenViTitles = new Set<string>();
const seenEnTitles = new Set<string>();
const seenViDesc = new Set<string>();
const seenEnDesc = new Set<string>();
const validToolSlugs = new Set(CALCULATOR_SPECS.map((c) => c.slug));

for (const svc of ENABLED_SERVICE_PAGES) {
  assert.ok(!seenSlugs.has(svc.slug), `Duplicate slug: ${svc.slug}`);
  seenSlugs.add(svc.slug);
  assert.equal(svc.routeBase, `services/${svc.slug}`);

  // Unique localized SEO metadata
  assert.ok(!seenViTitles.has(svc.seo.title.vi), `Duplicate VI title: ${svc.slug}`);
  assert.ok(!seenEnTitles.has(svc.seo.title.en), `Duplicate EN title: ${svc.slug}`);
  assert.ok(!seenViDesc.has(svc.seo.description.vi), `Duplicate VI desc: ${svc.slug}`);
  assert.ok(!seenEnDesc.has(svc.seo.description.en), `Duplicate EN desc: ${svc.slug}`);
  seenViTitles.add(svc.seo.title.vi);
  seenEnTitles.add(svc.seo.title.en);
  seenViDesc.add(svc.seo.description.vi);
  seenEnDesc.add(svc.seo.description.en);

  // Exactly 8 service-specific FAQs per page
  assert.equal(svc.faq.items.length, 8, `Service ${svc.slug} must have 8 FAQs`);

  // Valid calculator links
  assert.ok(svc.relatedTools.toolSlugs.length >= 2, `Service ${svc.slug} should link calculators`);
  for (const tSlug of svc.relatedTools.toolSlugs) {
    assert.ok(validToolSlugs.has(tSlug), `Invalid calculator slug ${tSlug} on ${svc.slug}`);
  }

  // Exact RFQ mapping consistency
  const mappedOption = ALLOWED_RFQ_SERVICE_MAP[svc.slug];
  assert.ok(mappedOption, `Missing RFQ mapping for ${svc.slug}`);
  assert.equal(svc.rfqOptionValue, mappedOption, `RFQ option mismatch for ${svc.slug}`);

  // Related services exist and never self-reference
  const related = getRelatedServices(svc, ENABLED_SERVICE_PAGES);
  assert.ok(related.length >= 2, `Service ${svc.slug} should have >=2 related services`);
  for (const rel of related) {
    assert.notEqual(rel.slug, svc.slug, `Self-reference in related services: ${svc.slug}`);
  }
}

for (const slug of EXPECTED_SLUGS) {
  assert.ok(getServiceBySlug(slug), `Missing expected service slug: ${slug}`);
}

// 2. Disabled services are excluded safely
const filtered = getRelatedServices(ENABLED_SERVICE_PAGES[0], ENABLED_SERVICE_PAGES.slice(0, 2));
assert.ok(filtered.every((s) => s.slug !== 'industrial-automation' && s.slug !== 'industrial-electrical'));

console.log('SERVICE_REGISTRY_TESTS_PASSED: 6/6 bilingual services verified');
