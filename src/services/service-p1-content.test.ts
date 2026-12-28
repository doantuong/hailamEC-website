import assert from 'node:assert/strict';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import { ALLOWED_RFQ_SERVICE_MAP, resolveRfqQueryPrefill } from '../utils/contactForm';
import { COMMISSIONING_TROUBLESHOOTING_SERVICE } from './commissioning-troubleshooting';
import { ENVIRONMENTAL_MONITORING_SERVICE } from './environmental-monitoring';
import { INDUSTRIAL_AUTOMATION_SERVICE } from './industrial-automation';

const p1Services = [
  INDUSTRIAL_AUTOMATION_SERVICE,
  ENVIRONMENTAL_MONITORING_SERVICE,
  COMMISSIONING_TROUBLESHOOTING_SERVICE,
] as const;

// 1. Slugs preserved
assert.equal(INDUSTRIAL_AUTOMATION_SERVICE.slug, 'industrial-automation');
assert.equal(ENVIRONMENTAL_MONITORING_SERVICE.slug, 'environmental-monitoring');
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.slug, 'commissioning-troubleshooting');

// 2. Exactly 8 capabilities cards per P1 service (5 work packages + 3 unique REF-1..REF-3 cards)
assert.equal(INDUSTRIAL_AUTOMATION_SERVICE.capabilities.items.length, 8);
assert.equal(ENVIRONMENTAL_MONITORING_SERVICE.capabilities.items.length, 8);
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.capabilities.items.length, 8);

assert.deepEqual(
  INDUSTRIAL_AUTOMATION_SERVICE.capabilities.items.slice(0, 5).map((c) => c.number),
  ['IA-01', 'IA-02', 'IA-03', 'IA-04', 'IA-05']
);
assert.deepEqual(
  ENVIRONMENTAL_MONITORING_SERVICE.capabilities.items.slice(0, 5).map((c) => c.number),
  ['EM-01', 'EM-02', 'EM-03', 'EM-04', 'EM-05']
);
assert.deepEqual(
  COMMISSIONING_TROUBLESHOOTING_SERVICE.capabilities.items.slice(0, 5).map((c) => c.number),
  ['CT-01', 'CT-02', 'CT-03', 'CT-04', 'CT-05']
);

for (const svc of p1Services) {
  const badges = svc.capabilities.items.map((c) => c.number);
  // Unique React keys across all 8 cards
  assert.equal(new Set(badges).size, 8, `${svc.slug}: capability card numbers must be unique`);
  // Cards 6–8 must use non-work-package REF-1..REF-3 badges
  assert.deepEqual(
    badges.slice(5),
    ['REF-1', 'REF-2', 'REF-3'],
    `${svc.slug}: supporting cards must use REF-1..REF-3`
  );
  for (const badge of badges.slice(5)) {
    assert.ok(
      !/^(06|07|08|IA-0[6-8]|EM-0[6-8]|CT-0[6-8])$/i.test(badge),
      `${svc.slug}: supporting card must not impersonate WP 6..8`
    );
  }
}

// 3. Added optional sections & preserved structural contracts
for (const svc of p1Services) {
  assert.ok(svc.technicalScope, `${svc.slug}: technicalScope is required`);
  assert.ok(svc.challenges && svc.challenges.items.length >= 3, `${svc.slug}: >=3 challenges required`);
  assert.ok(svc.insight, `${svc.slug}: insight pre-quote checklist required`);
  assert.equal(svc.faq.items.length, 8, `${svc.slug}: exactly 8 FAQs required`);
}

// Industrial Automation specific contracts
assert.equal(INDUSTRIAL_AUTOMATION_SERVICE.insight?.ctaIntent, 'consultation');
assert.ok(
  INDUSTRIAL_AUTOMATION_SERVICE.deliverables.rows.some(
    (r) => r.deliverable.en === 'Existing System Assessment Report'
  ),
  'IA deliverables must include Existing System Assessment Report'
);

// Environmental Monitoring specific contracts (Phase 12I.6B.2-R1 + Phase 12K.3-R1)
assert.equal(ENVIRONMENTAL_MONITORING_SERVICE.technicalScope?.layout, 'split');
assert.equal(ENVIRONMENTAL_MONITORING_SERVICE.insight?.ctaIntent, 'quote');

const em05 = ENVIRONMENTAL_MONITORING_SERVICE.capabilities.items[4];
assert.equal(em05.title.vi, 'Bảo trì định kỳ hệ thống quan trắc CEMS/WQMS');
assert.equal(em05.title.en, 'Periodic CEMS & WQMS Maintenance');
const em05Text = JSON.stringify(em05);
assert.ok(/Analyzer/i.test(em05Text) && /Sensor/i.test(em05Text), 'EM-05 must cover Analyzer & Sensor');
assert.ok(/UPS/.test(em05Text), 'EM-05 must cover UPS/power');
assert.ok(/4–20 mA/.test(em05Text) && /Modbus/.test(em05Text), 'EM-05 must cover 4–20 mA & Modbus');
assert.ok(/Data Logger/.test(em05Text), 'EM-05 must cover Data Logger');
assert.ok(/lấy mẫu|sampling/i.test(em05Text), 'EM-05 must cover sampling & auxiliary units');

const emInputsVi = ENVIRONMENTAL_MONITORING_SERVICE.customerInputs?.items.vi.join(' ') ?? '';
const emInputsEn = ENVIRONMENTAL_MONITORING_SERVICE.customerInputs?.items.en.join(' ') ?? '';
assert.ok(/Địa điểm và số lượng trạm/i.test(emInputsVi) && /location/i.test(emInputsEn), 'EM inputs must include site location');
assert.ok(/Tần suất bảo trì/i.test(emInputsVi) && /maintenance frequency/i.test(emInputsEn), 'EM inputs must include maintenance frequency');
assert.ok(/mật khẩu|passwords/i.test(ENVIRONMENTAL_MONITORING_SERVICE.customerInputs?.note?.vi ?? '') && /passwords/i.test(ENVIRONMENTAL_MONITORING_SERVICE.customerInputs?.note?.en ?? ''), 'EM inputs must warn against sharing passwords');

const emOptionC = ENVIRONMENTAL_MONITORING_SERVICE.engagement.options[2];
assert.equal(emOptionC.title.vi, 'Bảo trì định kỳ và hỗ trợ vận hành');
assert.equal(emOptionC.title.en, 'Periodic Maintenance & Operations Support');
assert.ok(/hàng tháng, hàng quý/.test(emOptionC.description.vi), 'EM Option C VI must state monthly/quarterly maintenance');
assert.ok(/scheduled maintenance programs/i.test(emOptionC.description.en), 'EM Option C EN must state scheduled maintenance programs');

const expectedEmMaintDeliverablesEn = [
  'Maintenance Checklist',
  'Maintenance Service Report',
  'Equipment Condition Record',
  'Fault & Discrepancy Register',
  'Recommended Corrective Actions',
  'Spare Parts & Consumables Recommendations',
];
const expectedEmMaintDeliverablesVi = [
  'Checklist kiểm tra và bảo trì',
  'Biên bản thực hiện dịch vụ',
  'Ghi nhận tình trạng thiết bị',
  'Danh sách lỗi và bất thường',
  'Đề xuất biện pháp khắc phục',
  'Danh mục vật tư tiêu hao và phụ tùng đề xuất',
];
for (const name of expectedEmMaintDeliverablesEn) {
  assert.ok(
    ENVIRONMENTAL_MONITORING_SERVICE.deliverables.rows.some((r) => r.deliverable.en === name),
    `Missing EM maintenance deliverable (EN): ${name}`
  );
}
for (const name of expectedEmMaintDeliverablesVi) {
  assert.ok(
    ENVIRONMENTAL_MONITORING_SERVICE.deliverables.rows.some((r) => r.deliverable.vi === name),
    `Missing EM maintenance deliverable (VI): ${name}`
  );
}

const emText = JSON.stringify(ENVIRONMENTAL_MONITORING_SERVICE);
assert.ok(/Vật tư tiêu hao, phụ tùng thay thế/.test(emText) && /Consumables, replacement parts and additional repairs are quoted separately/.test(emText), 'EM must state spare parts & consumables quoted separately');
assert.equal(
  ENVIRONMENTAL_MONITORING_SERVICE.faq.items[5].question.vi,
  'Hải Lam E&C có nhận bảo trì định kỳ trạm quan trắc nước thải và khí thải không?'
);
assert.equal(
  ENVIRONMENTAL_MONITORING_SERVICE.faq.items[5].question.en,
  'Does Hải Lam E&C provide periodic maintenance for CEMS and water quality monitoring stations?'
);

// Commissioning & Troubleshooting specific contracts (Phase 12K.3-R1)
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.insight?.ctaIntent, 'consultation');
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.hero.primaryCta.vi, 'Yêu cầu báo giá hỗ trợ');
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.hero.primaryCta.en, 'Request a Quote');
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.hero.secondaryCta.vi, 'Xem hồ sơ bàn giao');
assert.equal(COMMISSIONING_TROUBLESHOOTING_SERVICE.hero.secondaryCta.en, 'View Deliverables');
assert.equal(
  COMMISSIONING_TROUBLESHOOTING_SERVICE.hero.audienceNote.vi,
  'Hỗ trợ đội ngũ dự án và vận hành trong quá trình kiểm tra tín hiệu, chạy thử hệ thống và xử lý sự cố I&C, PLC, HMI và SCADA. Phương án hỗ trợ từ xa hoặc tại hiện trường được xác định theo tình trạng thiết bị và yêu cầu dự án.'
);
assert.equal(
  COMMISSIONING_TROUBLESHOOTING_SERVICE.hero.audienceNote.en,
  'Engineering support for project and operations teams during signal verification, system commissioning and troubleshooting of instrumentation, PLC, HMI and SCADA systems. Remote or onsite support is arranged according to equipment conditions and project requirements.'
);

// Commercial disclaimer consistency: 24/7 & fixed repair time consolidated into FAQ #1 only (not repeated in Hero/REF-3/technicalScope/review)
const ctNonFaq = JSON.stringify({
  hero: COMMISSIONING_TROUBLESHOOTING_SERVICE.hero,
  ref3: COMMISSIONING_TROUBLESHOOTING_SERVICE.capabilities.items[7],
  technicalScope: COMMISSIONING_TROUBLESHOOTING_SERVICE.technicalScope,
  review: COMMISSIONING_TROUBLESHOOTING_SERVICE.review,
});
assert.ok(!/24\/7|emergency standby|fixed repair|thời gian sửa chữa cố định|trực khẩn cấp/i.test(ctNonFaq), 'CT non-FAQ sections must not repeat 24/7 or fixed repair-time disclaimers');
assert.ok(/24\/7/.test(COMMISSIONING_TROUBLESHOOTING_SERVICE.faq.items[0].answer.vi) && /24\/7/.test(COMMISSIONING_TROUBLESHOOTING_SERVICE.faq.items[0].answer.en), 'CT FAQ #1 must state the 24/7 scheduling boundary');

const ctInputsVi = COMMISSIONING_TROUBLESHOOTING_SERVICE.customerInputs?.items.vi.join(' ') ?? '';
const ctInputsEn = COMMISSIONING_TROUBLESHOOTING_SERVICE.customerInputs?.items.en.join(' ') ?? '';
assert.ok(/Địa điểm hiện trường/.test(ctInputsVi) && /Site location/i.test(ctInputsEn), 'CT inputs must include site location for onsite work');
assert.ok(/mật khẩu/.test(COMMISSIONING_TROUBLESHOOTING_SERVICE.customerInputs?.note?.vi ?? '') && /source code/i.test(COMMISSIONING_TROUBLESHOOTING_SERVICE.customerInputs?.note?.en ?? ''), 'CT inputs note must warn against sending passwords/source code');

assert.ok(
  COMMISSIONING_TROUBLESHOOTING_SERVICE.sample.docTitle.en.includes('STALE SCADA VALUE'),
  'CT sample must preserve STALE SCADA VALUE trace'
);
assert.ok(
  (COMMISSIONING_TROUBLESHOOTING_SERVICE.sample.explanationItems?.en.length ?? 0) >= 4,
  'CT sample must preserve explanationItems'
);
assert.ok(
  COMMISSIONING_TROUBLESHOOTING_SERVICE.faq.items[4].question.en.includes(
    'Emergency System Troubleshooting'
  ),
  'CT FAQ #5 must preserve distinction vs Emergency System Troubleshooting'
);

// 4. Priority commercial themes present in VI & EN
const iaText = JSON.stringify(INDUSTRIAL_AUTOMATION_SERVICE);
assert.ok(/nâng cấp PLC\/HMI\/SCADA|PLC\/HMI\/SCADA upgrades/i.test(iaText));
assert.ok(/Tích hợp & thay thế thiết bị|Device Integration & Replacement/i.test(iaText));
assert.ok(/trung lập nền tảng|platform-agnostic/i.test(iaText));

assert.ok(/Bảo trì định kỳ|Periodic Maintenance/i.test(emText));
assert.ok(/Data Logger/.test(emText));
assert.ok(/truyền dữ liệu|data transmission/i.test(emText));
assert.ok(/thay thế thiết bị|equipment.*replacement|compatible replacement/i.test(emText));

const ctText = JSON.stringify(COMMISSIONING_TROUBLESHOOTING_SERVICE);
assert.ok(/Loop Check/.test(ctText));
assert.ok(/I\/O Verification/.test(ctText));
assert.ok(/Điều tra kỹ thuật|Technical Investigation/i.test(ctText));
assert.ok(/LOTO/.test(ctText));

// 5. Brand casing, forbidden markers, unverified claims & abbreviations
for (const svc of p1Services) {
  const serialized = JSON.stringify(svc);
  assert.ok(!/\bHAILAM\b/i.test(serialized), `${svc.slug}: use 'Hải Lam E&C' instead of 'HAILAM'`);
  assert.ok(!/\bOV-0\d\b|CẦN XÁC MINH/i.test(serialized), `${svc.slug}: internal review markers must not appear`);
  assert.ok(
    !/\b100\s*USD\b|\$\s*\d+|\bUSD\s*\/\s*giờ|\bUSD\s*\/\s*hour/i.test(serialized),
    `${svc.slug}: unapproved pricing must not appear`
  );
  assert.ok(
    !/\b(ĐNA|AU|US|SEA)\b/.test(serialized),
    `${svc.slug}: region abbreviations must not appear`
  );
  assert.ok(
    !/Đối chiếu 100%|(?<![0-9/–-])100\s*%/i.test(serialized),
    `${svc.slug}: unverified 100% claim must not appear (ranges like 0–100% are allowed)`
  );
  assert.ok(
    !/VIMCERTS|ISO\/IEC 17025|ISO 17025|SIL\s*[1-4]/i.test(serialized),
    `${svc.slug}: unverified certification claims must not appear`
  );
  assert.ok(
    !/\bSiemens\b|\bRockwell\b|\bSchneider\b|\bMitsubishi\b|\bAllen-Bradley\b/i.test(serialized),
    `${svc.slug}: keep platform-agnostic without unverified brand lock-in`
  );
}

// 6. Concise Hero CTAs safe for 320px viewport (whitespace-nowrap in ServiceHero)
for (const svc of p1Services) {
  assert.ok(svc.hero.primaryCta.vi.length <= 28, `${svc.slug}: VI primaryCta too long`);
  assert.ok(svc.hero.primaryCta.en.length <= 28, `${svc.slug}: EN primaryCta too long`);
  assert.ok(svc.hero.secondaryCta.vi.length <= 28, `${svc.slug}: VI secondaryCta too long`);
  assert.ok(svc.hero.secondaryCta.en.length <= 28, `${svc.slug}: EN secondaryCta too long`);
}

// 7. RFQ mappings, valid tools & 18/18 round-trip prefill combinations
const validTools = new Set(CALCULATOR_SPECS.map((c) => c.slug));
let rfqChecks = 0;
for (const svc of p1Services) {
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
      rfqChecks += 1;
    }
  }
}
assert.equal(rfqChecks, 18);

console.log(
  `SERVICE_P1_CONTENT_TESTS_PASSED: 3 P1 services, 15 work packages, EM-05 maintenance refinement, CT disclaimer consolidation, ${rfqChecks}/18 RFQ prefills verified`
);
