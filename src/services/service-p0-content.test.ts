import assert from 'node:assert/strict';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import { ALLOWED_RFQ_SERVICE_MAP, resolveRfqQueryPrefill } from '../utils/contactForm';
import { ENGINEERING_OUTSOURCING_SERVICE } from './engineering-outsourcing';
import { INSTRUMENTATION_CONTROL_SERVICE } from './instrumentation-control';

const p0Services = [INSTRUMENTATION_CONTROL_SERVICE, ENGINEERING_OUTSOURCING_SERVICE] as const;

// 1. Slugs preserved
assert.equal(INSTRUMENTATION_CONTROL_SERVICE.slug, 'instrumentation-control');
assert.equal(ENGINEERING_OUTSOURCING_SERVICE.slug, 'engineering-outsourcing');

// 2. Exactly 8 capabilities cards per P0 service (7 work packages + 1 non-numbered REF card)
assert.equal(INSTRUMENTATION_CONTROL_SERVICE.capabilities.items.length, 8);
assert.equal(ENGINEERING_OUTSOURCING_SERVICE.capabilities.items.length, 8);

assert.deepEqual(
  INSTRUMENTATION_CONTROL_SERVICE.capabilities.items.slice(0, 7).map((c) => c.number),
  ['IC-01', 'IC-02', 'IC-03', 'IC-04', 'IC-05', 'IC-06', 'IC-07']
);
assert.deepEqual(
  ENGINEERING_OUTSOURCING_SERVICE.capabilities.items.slice(0, 7).map((c) => c.number),
  ['WP-01', 'WP-02', 'WP-03', 'WP-04', 'WP-05', 'WP-06', 'WP-07']
);

// 3. 8th supporting card does NOT carry an 8th work-package number ('08', 'IC-08', 'WP-08')
for (const svc of p0Services) {
  const eighth = svc.capabilities.items[7];
  assert.equal(eighth.number, 'REF', `${svc.slug}: 8th supporting card must use REF badge`);
  assert.ok(!/^(08|IC-08|WP-08)$/i.test(eighth.number), `${svc.slug}: 8th card must not carry package 08`);
}

// 4. R1-A headings & 8th card titles
assert.equal(
  INSTRUMENTATION_CONTROL_SERVICE.capabilities.heading.vi,
  'Phạm vi kỹ thuật Đo lường & Điều khiển'
);
assert.equal(
  INSTRUMENTATION_CONTROL_SERVICE.capabilities.heading.en,
  'Instrumentation & Control Engineering Scope'
);
assert.equal(
  INSTRUMENTATION_CONTROL_SERVICE.capabilities.items[7].title.vi,
  'Phạm vi thiết bị và trách nhiệm tích hợp'
);
assert.equal(
  INSTRUMENTATION_CONTROL_SERVICE.capabilities.items[7].title.en,
  'Equipment Scope & Integration Responsibilities'
);
assert.equal(
  ENGINEERING_OUTSOURCING_SERVICE.capabilities.heading.vi,
  'Phạm vi dịch vụ kỹ thuật thuê ngoài'
);
assert.equal(
  ENGINEERING_OUTSOURCING_SERVICE.capabilities.heading.en,
  'Engineering Outsourcing Scope'
);
assert.equal(
  ENGINEERING_OUTSOURCING_SERVICE.capabilities.items[7].title.vi,
  'Chuẩn hóa dữ liệu và quản lý hồ sơ bàn giao'
);
assert.equal(
  ENGINEERING_OUTSOURCING_SERVICE.capabilities.items[7].title.en,
  'Engineering Data & Document Management'
);

// 5. Exactly 8 FAQs per P0 service
assert.equal(INSTRUMENTATION_CONTROL_SERVICE.faq.items.length, 8);
assert.equal(ENGINEERING_OUTSOURCING_SERVICE.faq.items.length, 8);

// 6. R1-B: No "Đối chiếu 100%" or unverified 100% percentage claim in P0 services
for (const svc of p0Services) {
  const serialized = JSON.stringify(svc);
  assert.ok(!/Đối chiếu 100%/i.test(serialized), `${svc.slug}: must not contain 'Đối chiếu 100%'`);
  assert.ok(!/\b100\s*%/i.test(serialized), `${svc.slug}: must not contain unverified 100% claim`);
}

// 7. R1-B: Preserve technical 4–20 mA / 12 mA -> 50% illustrative example on I&C
const icSampleSerialized = JSON.stringify(INSTRUMENTATION_CONTROL_SERVICE.sample);
assert.ok(icSampleSerialized.includes('4–20 mA'), 'I&C sample must preserve 4–20 mA');
assert.ok(icSampleSerialized.includes('12.00 mA'), 'I&C sample must preserve 12.00 mA');
assert.ok(icSampleSerialized.includes('50%'), 'I&C sample must preserve 50% Span illustrative data');

// 8. Preserve illustrative sample disclaimers on both P0 services
assert.ok(
  /minh họa|synthetic sample/i.test(INSTRUMENTATION_CONTROL_SERVICE.sample.disclaimer.vi) &&
    /synthetic sample|not an actual client project/i.test(INSTRUMENTATION_CONTROL_SERVICE.sample.disclaimer.en)
);
assert.ok(
  /minh họa|không phản ánh/i.test(ENGINEERING_OUTSOURCING_SERVICE.sample.disclaimer.vi) &&
    /Synthetic illustrative data only|not represent past project/i.test(
      ENGINEERING_OUTSOURCING_SERVICE.sample.disclaimer.en
    )
);

// 9. R1-C: Bilingual commercial CTAs & B2B phrasing checks
assert.equal(ENGINEERING_OUTSOURCING_SERVICE.hero.primaryCta.vi, 'Yêu cầu báo giá gói hồ sơ');
assert.equal(ENGINEERING_OUTSOURCING_SERVICE.hero.primaryCta.en, 'Request a Quote');
assert.equal(INSTRUMENTATION_CONTROL_SERVICE.sample.ctaLabel.vi, 'Yêu cầu hồ sơ mẫu I&C');
assert.equal(INSTRUMENTATION_CONTROL_SERVICE.sample.ctaLabel.en, 'Request Sample Documents');

const eoSerialized = JSON.stringify(ENGINEERING_OUTSOURCING_SERVICE);
assert.ok(!/\bĐNA\b/.test(eoSerialized), 'Must not use ĐNA abbreviation');
assert.ok(!/\bAU\b/.test(eoSerialized), 'Must not use AU abbreviation');
assert.ok(!/\bUS\b/.test(eoSerialized), 'Must not use US abbreviation');
assert.ok(!/thuần túy|General drafters often miss/i.test(eoSerialized), 'Must avoid disparaging drafters');

// 10. No unapproved commercial pricing or unverified certification/platform claims
for (const svc of p0Services) {
  const serialized = JSON.stringify(svc);
  assert.ok(
    !/\b100\s*USD\b|\$\s*\d+|\bUSD\s*\/\s*giờ|\bUSD\s*\/\s*hour|ISO\/IEC 17025|BIM 3D|Revit|Plant 3D|EPLAN|SmartPlant/i.test(
      serialized
    ),
    `${svc.slug}: unapproved pricing or unverified tool/cert claim found`
  );
}

// 11. Preserve RFQ mappings & 12/12 round-trip prefill combinations
const validTools = new Set(CALCULATOR_SPECS.map((c) => c.slug));
for (const svc of p0Services) {
  assert.equal(svc.rfqOptionValue, ALLOWED_RFQ_SERVICE_MAP[svc.slug]);
  assert.ok(svc.relatedTools.toolSlugs.length >= 2);
  for (const toolSlug of svc.relatedTools.toolSlugs) {
    assert.ok(validTools.has(toolSlug), `Invalid tool slug: ${toolSlug}`);
  }
  for (const lang of ['vi', 'en'] as const) {
    for (const intent of ['quote', 'sample', 'consultation'] as const) {
      const prefill = resolveRfqQueryPrefill(`?service=${svc.slug}&intent=${intent}`, lang);
      assert.ok(prefill, `Missing prefill for ${svc.slug}/${lang}/${intent}`);
      assert.equal(prefill.serviceKey, svc.slug);
      assert.equal(prefill.serviceOptionValue, svc.rfqOptionValue);
      assert.equal(prefill.intent, intent);
      assert.ok(prefill.messageTemplate && prefill.messageTemplate.trim().length > 10);
    }
  }
}

console.log('SERVICE_P0_CONTENT_TESTS_PASSED: 2 P0 services verified across 12 regression assertions');
