import assert from 'node:assert/strict';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import { ALLOWED_RFQ_SERVICE_MAP, resolveRfqQueryPrefill } from '../utils/contactForm';
import { INDUSTRIAL_ELECTRICAL_SERVICE } from './industrial-electrical';
import { ALL_SERVICE_PAGES, ENABLED_SERVICE_PAGES, getRelatedServices } from './registry';

const ie = INDUSTRIAL_ELECTRICAL_SERVICE;

// 1. Enabled, slug unchanged, rfqOptionValue unchanged, shortLabel preserved
assert.equal(ie.enabled, true, 'Industrial Electrical must remain enabled');
assert.equal(ie.slug, 'industrial-electrical', 'Slug must remain industrial-electrical');
assert.equal(ie.routeBase, 'services/industrial-electrical');
assert.equal(
  ie.rfqOptionValue,
  'Industrial Electrical Engineering',
  'rfqOptionValue must remain Industrial Electrical Engineering'
);
assert.equal(ie.rfqOptionValue, ALLOWED_RFQ_SERVICE_MAP['industrial-electrical']);
assert.equal(ie.shortLabel?.vi, 'Điện công nghiệp & Phân phối điện');
assert.equal(ie.shortLabel?.en, 'Industrial Electrical Engineering');

// 2. IE-01..IE-05 & REF-1..REF-3 (exactly 8 unique cards, no IE-06..08)
assert.equal(ie.capabilities.items.length, 8, 'Expected 5 work packages + 3 REF cards');
assert.deepEqual(
  ie.capabilities.items.slice(0, 5).map((c) => c.number),
  ['IE-01', 'IE-02', 'IE-03', 'IE-04', 'IE-05']
);
assert.deepEqual(
  ie.capabilities.items.slice(5).map((c) => c.number),
  ['REF-1', 'REF-2', 'REF-3']
);
assert.equal(new Set(ie.capabilities.items.map((c) => c.number)).size, 8, 'Capability badges must be unique');
for (const badge of ie.capabilities.items.slice(5).map((c) => c.number)) {
  assert.ok(!/^(06|07|08|IE-0[6-8])$/i.test(badge), 'REF cards must not impersonate IE-06..08');
}

// 3. Bilingual Hero exact match & 320px safe CTA lengths
assert.equal(ie.hero.eyebrow.vi, 'ĐIỆN CÔNG NGHIỆP · MCC · ĐIỀU KHIỂN');
assert.equal(ie.hero.eyebrow.en, 'INDUSTRIAL ELECTRICAL · MCC · CONTROL INTERFACES');
assert.equal(ie.hero.h1.vi, 'Kỹ thuật điện công nghiệp và hệ thống điều khiển');
assert.equal(ie.hero.h1.en, 'Industrial Electrical & Control Engineering');
assert.equal(ie.hero.primaryCta.vi, 'Yêu cầu báo giá điện');
assert.equal(ie.hero.primaryCta.en, 'Request a Quote');
assert.equal(ie.hero.secondaryCta.vi, 'Xem hồ sơ bàn giao');
assert.equal(ie.hero.secondaryCta.en, 'View Deliverables');
assert.ok(ie.hero.description.vi.includes('MCC') && ie.hero.description.vi.includes('PLC/SCADA'));
assert.ok(ie.hero.description.en.includes('MCC') && ie.hero.description.en.includes('PLC/SCADA'));
assert.ok(ie.hero.audienceNote.vi.includes('chủ đầu tư') && ie.hero.audienceNote.vi.includes('xưởng tủ điện'));
assert.ok(ie.hero.audienceNote.en.includes('plant owners') && ie.hero.audienceNote.en.includes('panel builders'));
assert.ok(ie.hero.primaryCta.vi.length <= 28 && ie.hero.primaryCta.en.length <= 28);
assert.ok(ie.hero.secondaryCta.vi.length <= 28 && ie.hero.secondaryCta.en.length <= 28);
assert.ok(ie.finalCta.primaryCta.vi.length <= 28 && ie.finalCta.primaryCta.en.length <= 28);
assert.ok(ie.finalCta.secondaryCta.vi.length <= 28 && ie.finalCta.secondaryCta.en.length <= 28);

// 4. Technical scope (3 groups)
assert.ok(ie.technicalScope, 'technicalScope is required');
assert.equal(ie.technicalScope.groups.length, 3, 'technicalScope must have 3 groups');
assert.deepEqual(
  ie.technicalScope.groups.map((g) => g.title.en),
  [
    'Power Distribution & Load Documentation',
    'MCC, Control Panel & Cable Engineering',
    'Electrical–Control Interface Review',
  ]
);

// 5. Customer inputs (10 items + confidentiality note)
assert.ok(ie.customerInputs, 'customerInputs is required');
assert.equal(ie.customerInputs.items.vi.length, 10, 'Expected 10 VI customer inputs');
assert.equal(ie.customerInputs.items.en.length, 10, 'Expected 10 EN customer inputs');
assert.ok(/không bắt buộc|không cần|tài liệu mật/i.test(ie.customerInputs.note?.vi ?? ''));
assert.ok(/confidential/i.test(ie.customerInputs.note?.en ?? ''));

// 6. Customer challenges (6 items)
assert.ok(ie.challenges, 'challenges is required');
assert.equal(ie.challenges.items.length, 6, 'Expected 6 customer challenges');
const challengesText = JSON.stringify(ie.challenges);
assert.ok(/Load List/.test(challengesText) && /SLD/.test(challengesText));
assert.ok(/Local\/Remote/.test(challengesText));
assert.ok(/Cable Schedule/.test(challengesText));
assert.ok(/VFD/.test(challengesText));

// 7. Engineering deliverables (12 items)
assert.equal(ie.deliverables.rows.length, 12, 'Expected 12 electrical deliverables');
const expectedDeliverables = [
  'Electrical Load List',
  'Single Line Diagram',
  'Electrical Equipment Schedule',
  'Panel Schedule',
  'Panel General Arrangement',
  'Power & Control Schematic',
  'Electrical Bill of Materials',
  'Cable Schedule',
  'Wiring & Termination Diagram',
  'MCC–PLC Interface List',
  'Engineering Discrepancy Register',
  'Inspection & Testing Documentation',
];
assert.deepEqual(
  ie.deliverables.rows.map((r) => r.deliverable.en),
  expectedDeliverables
);

// 8. Motor M-101 illustration + MCC-PLC interface review + disclaimer
const sampleText = JSON.stringify(ie.sample);
assert.ok(sampleText.includes('M-101'), 'Sample must preserve Motor M-101');
assert.ok(sampleText.includes('15 kW') && sampleText.includes('400 V'), 'Sample must preserve 15 kW / 400 V');
assert.ok(sampleText.includes('Local/Remote'), 'Sample must illustrate Local/Remote interface review');
assert.ok(sampleText.includes('Motor Run feedback') && sampleText.includes('Motor Trip feedback'));
assert.deepEqual(ie.sample.relationChain, [
  'MCC Schematic',
  'Interface List',
  'PLC I/O List',
  'Wiring Diagram',
  'Review Register',
]);
assert.equal(
  ie.sample.disclaimer.vi,
  'Ví dụ minh họa kỹ thuật, không đại diện cho hồ sơ dự án thực tế và không được sử dụng để lựa chọn thiết bị cuối cùng.'
);
assert.equal(
  ie.sample.disclaimer.en,
  'Illustrative engineering example. It does not represent actual project documentation and must not be used for final equipment selection.'
);
assert.equal(ie.sample.ctaLabel.vi, 'Yêu cầu hồ sơ mẫu');
assert.equal(ie.sample.ctaLabel.en, 'Request Sample Documents');

// 9. Pre-quote guidance (insight)
assert.ok(ie.insight, 'insight pre-quote guidance is required');
assert.equal(ie.insight.ctaIntent, 'quote');
assert.equal(ie.insight.ctaLabel?.vi, 'Gửi thông số phụ tải');
assert.equal(ie.insight.ctaLabel?.en, 'Submit Load Details');
assert.equal(ie.insight.points.vi.length, 9);
assert.equal(ie.insight.points.en.length, 9);
assert.ok(!/hỗ trợ tải tệp|upload files/i.test(ie.insight.intro.vi + ' ' + ie.insight.intro.en));

// 10. Three commercial engagement options (A/B/C mapped to IE scopes)
assert.equal(ie.engagement.options.length, 3);
assert.deepEqual(ie.engagement.options.map((o) => o.code), ['A', 'B', 'C']);
assert.equal(ie.engagement.options[0].title.vi, 'Gói hồ sơ kỹ thuật điện công nghiệp');
assert.equal(ie.engagement.options[0].title.en, 'Electrical Engineering Documentation Package');
assert.ok(ie.engagement.options[0].description.en.includes('IE-01, IE-02, IE-04'));
assert.equal(ie.engagement.options[1].title.vi, 'Gói thiết kế hồ sơ tủ MCC và tủ điều khiển');
assert.equal(ie.engagement.options[1].title.en, 'MCC & Control Panel Engineering Package');
assert.ok(ie.engagement.options[1].description.en.includes('IE-03'));
assert.equal(ie.engagement.options[2].title.vi, 'Gói rà soát giao diện Điện – Điều khiển');
assert.equal(ie.engagement.options[2].title.en, 'Electrical–Control Interface Review Package');
assert.ok(ie.engagement.options[2].description.en.includes('IE-05'));

// 11. Workflow (6 steps)
assert.equal(ie.workflow.steps.length, 6);

// 12. Exactly 8 FAQs with commercial FAQ #6 panel fabrication boundary
assert.equal(ie.faq.items.length, 8);
assert.equal(
  ie.faq.items[5].question.vi,
  'Hải Lam E&C có trực tiếp gia công và lắp ráp tủ điện không?'
);
assert.ok(
  /thiết kế kỹ thuật, lập hồ sơ tủ điện/.test(ie.faq.items[5].answer.vi) &&
    /cung cấp thiết bị, gia công, lắp ráp và thử nghiệm/.test(ie.faq.items[5].answer.vi) &&
    /trong báo giá từng dự án/.test(ie.faq.items[5].answer.vi) &&
    /electrical engineering, panel documentation/.test(ie.faq.items[5].answer.en) &&
    /panel fabrication, assembly or testing/.test(ie.faq.items[5].answer.en) &&
    /defined in the project quotation/.test(ie.faq.items[5].answer.en) &&
    !/sở hữu xưởng|own a panel fabrication workshop/i.test(
      ie.faq.items[5].answer.vi + ' ' + ie.faq.items[5].answer.en
    ),
  'FAQ #6 must define engineering vs supply/fabrication/assembly/testing clearly without ownership or internal editorial wording'
);

// 13. Related service slugs & calculator slugs
assert.deepEqual(ie.relatedServiceSlugs, [
  'instrumentation-control',
  'industrial-automation',
  'engineering-outsourcing',
  'commissioning-troubleshooting',
]);
const related = getRelatedServices(ie, ENABLED_SERVICE_PAGES);
assert.equal(related.length, 4);
assert.ok(related.every((r) => r.slug !== 'industrial-electrical'));
assert.ok(!JSON.stringify(ie.relatedServiceSlugs).includes('equipment-supply'));

const validTools = new Set(CALCULATOR_SPECS.map((c) => c.slug));
assert.deepEqual(ie.relatedTools.toolSlugs, ['motor-rated-current', 'voltage-drop']);
for (const slug of ie.relatedTools.toolSlugs) {
  assert.ok(validTools.has(slug), `Invalid calculator slug: ${slug}`);
}

// 14. SEO exact titles, descriptions & uniqueness across all 6 services
assert.equal(ie.seo.title.vi, 'Kỹ thuật điện công nghiệp & thiết kế tủ MCC | Hải Lam E&C');
assert.equal(ie.seo.title.en, 'Industrial Electrical & MCC Engineering | Hải Lam E&C');
assert.equal(
  ie.seo.description.vi,
  'Hỗ trợ lập hồ sơ điện công nghiệp, thiết kế tủ MCC, danh mục phụ tải, Cable Schedule và rà soát giao diện điều khiển giữa MCC với PLC/SCADA.'
);
assert.equal(
  ie.seo.description.en,
  'Industrial electrical engineering support for MCC design, load lists, cable schedules and MCC-to-PLC interface reviews.'
);
assert.equal(new Set(ALL_SERVICE_PAGES.map((s) => s.seo.title.vi)).size, 6);
assert.equal(new Set(ALL_SERVICE_PAGES.map((s) => s.seo.title.en)).size, 6);
assert.equal(new Set(ALL_SERVICE_PAGES.map((s) => s.seo.description.vi)).size, 6);
assert.equal(new Set(ALL_SERVICE_PAGES.map((s) => s.seo.description.en)).size, 6);

// 15. No unsupported manufacturing, certification, software license, pricing, or brand-casing issues
const serialized = JSON.stringify(ie);
assert.ok(!/\bHAILAM\b/i.test(serialized), 'Use Hải Lam E&C instead of HAILAM');
assert.ok(!/\bOV-0\d\b|CẦN XÁC MINH/i.test(serialized), 'No internal review markers');
assert.ok(
  !/\b100\s*USD\b|\$\s*\d+|\bUSD\s*\/\s*giờ|\bUSD\s*\/\s*hour/i.test(serialized),
  'No unapproved pricing'
);
assert.ok(
  !/VIMCERTS|ISO\/IEC 17025|ISO 17025|SIL\s*[1-4]/i.test(serialized),
  'No unverified certification claims'
);
assert.ok(
  !/\bETAP\b|\bEPLAN\b|\bRevit\b|\bSmartPlant\b|BIM 3D/i.test(serialized),
  'No unverified specialized software license claims'
);
assert.ok(
  !/\bSiemens\b|\bRockwell\b|\bSchneider\b|\bMitsubishi\b|\bAllen-Bradley\b/i.test(serialized),
  'No unverified vendor partner claims'
);
assert.ok(
  !/tổng thầu EPC trọn gói|turnkey EPC contractor/i.test(serialized),
  'No turnkey EPC contractor claims'
);
assert.ok(
  !/không tuyên bố bao phủ mọi cấp điện áp|rather than claiming all voltage classes|không tuyên bố bản quyền phần mềm|No unverified specialized software licenses are claimed|Không công khai đơn giá cố định|không tuyên bố sở hữu xưởng|do not claim to own a panel fabrication workshop/i.test(
    serialized
  ),
  'No internal editorial wording should remain in customer-facing copy'
);
assert.ok(
  !/\b100\s*%/i.test(serialized),
  'No unverified 100% percentage claims'
);

// 16. Total 34 commercial work packages across all 6 services (IC=7, EO/WP=7, IA=5, EM=5, CT=5, IE=5)
const expectedWorkPackages: Record<string, string[]> = {
  'instrumentation-control': ['IC-01', 'IC-02', 'IC-03', 'IC-04', 'IC-05', 'IC-06', 'IC-07'],
  'engineering-outsourcing': ['WP-01', 'WP-02', 'WP-03', 'WP-04', 'WP-05', 'WP-06', 'WP-07'],
  'industrial-automation': ['IA-01', 'IA-02', 'IA-03', 'IA-04', 'IA-05'],
  'environmental-monitoring': ['EM-01', 'EM-02', 'EM-03', 'EM-04', 'EM-05'],
  'commissioning-troubleshooting': ['CT-01', 'CT-02', 'CT-03', 'CT-04', 'CT-05'],
  'industrial-electrical': ['IE-01', 'IE-02', 'IE-03', 'IE-04', 'IE-05'],
};
let totalWorkPackages = 0;
for (const svc of ALL_SERVICE_PAGES) {
  const actualWp = svc.capabilities.items
    .map((c) => c.number)
    .filter((num) => !/^REF(-\d+)?$/i.test(num));
  assert.deepEqual(
    actualWp,
    expectedWorkPackages[svc.slug],
    `Work package mismatch on ${svc.slug}`
  );
  totalWorkPackages += actualWp.length;
}
assert.equal(totalWorkPackages, 34, 'Total commercial work packages must equal 34 (7+7+5+5+5+5)');

// 17. Full RFQ matrix: 6 services × 3 intents × 2 languages = 36 combinations via resolveRfqQueryPrefill()
let rfqCombinations = 0;
for (const svc of ALL_SERVICE_PAGES) {
  assert.equal(svc.rfqOptionValue, ALLOWED_RFQ_SERVICE_MAP[svc.slug]);
  for (const lang of ['vi', 'en'] as const) {
    for (const intent of ['quote', 'sample', 'consultation'] as const) {
      const prefill = resolveRfqQueryPrefill(`?service=${svc.slug}&intent=${intent}`, lang);
      assert.ok(prefill, `Missing prefill for ${svc.slug}/${lang}/${intent}`);
      assert.equal(prefill.serviceKey, svc.slug);
      assert.equal(prefill.serviceOptionValue, svc.rfqOptionValue);
      assert.equal(prefill.intent, intent);
      assert.ok(prefill.messageTemplate && prefill.messageTemplate.trim().length > 10);
      rfqCombinations += 1;
    }
  }
}
assert.equal(rfqCombinations, 36, 'Expected 36/36 RFQ prefill combinations');

console.log(
  `SERVICE_P2_CONTENT_TESTS_PASSED: industrial-electrical verified (5 IE + 3 REF, 12 deliverables, 6 challenges, 10 inputs, 8 FAQs), ${totalWorkPackages} total work packages, ${rfqCombinations}/36 RFQ combinations PASS`
);
