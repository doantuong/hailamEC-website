import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ServiceDeliverables } from '../components/services/ServiceDeliverables';
import { ServiceFAQ } from '../components/services/ServiceFAQ';
import { ALLOWED_RFQ_SERVICE_MAP, resolveRfqQueryPrefill } from '../utils/contactForm';
import { INDUSTRIAL_ELECTRICAL_SERVICE } from './industrial-electrical';
import { ALL_SERVICE_PAGES, ENABLED_SERVICE_PAGES, getRelatedServices } from './registry';

const ie = INDUSTRIAL_ELECTRICAL_SERVICE;

function renderFaqFor(service: typeof ie, lang: 'vi' | 'en') {
  return renderToStaticMarkup(
    React.createElement(ServiceFAQ, {
      service,
      lang,
      publishedRelatedArticles: [],
      relatedTools: [],
      relatedServices: getRelatedServices(service, ENABLED_SERVICE_PAGES),
    })
  );
}

// 1. Four related services render 2x2 responsive grid (grid-cols-1 md:grid-cols-2)
const ieRelatedHtmlVi = renderFaqFor(ie, 'vi');
const ieRelatedHtmlEn = renderFaqFor(ie, 'en');
assert.ok(
  ieRelatedHtmlVi.includes('mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5'),
  '4 related services must use grid-cols-1 md:grid-cols-2 (2x2 on md+/desktop)'
);
assert.ok(
  !ieRelatedHtmlVi.includes('mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5'),
  '4 related services must not use 3-column grid'
);
assert.ok(
  ieRelatedHtmlEn.includes('Khám phá') === false &&
    ieRelatedHtmlEn.includes('Explore complementary engineering services for your project requirements.')
);
assert.ok(
  ieRelatedHtmlVi.includes('Khám phá các dịch vụ kỹ thuật có thể kết hợp với phạm vi công việc của dự án.')
);
assert.ok(
  !ieRelatedHtmlVi.includes('HAILAM E&amp;C') && !ieRelatedHtmlEn.includes('HAILAM E&amp;C'),
  '#related-services copy must not contain HAILAM E&C'
);

// 2. Three related services retain 3 columns on md+
const threeRelService = ALL_SERVICE_PAGES.find(
  (s) => getRelatedServices(s, ENABLED_SERVICE_PAGES).length === 3
);
assert.ok(threeRelService, 'Expected at least one service with 3 related services');
const threeRelHtml = renderFaqFor(threeRelService, 'en');
assert.ok(
  threeRelHtml.includes('mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5'),
  '3 related services must retain md:grid-cols-3'
);

// 3. Mobile uses 1 column across both 3-card and 4-card layouts (verified above via grid-cols-1)
// 4. Related-service links unchanged & exact order preserved
const expectedRelOrder = [
  'instrumentation-control',
  'industrial-automation',
  'engineering-outsourcing',
  'commissioning-troubleshooting',
];
const relSectionMatch = ieRelatedHtmlEn.match(/<section id="related-services"[\s\S]*?<\/section>/);
assert.ok(relSectionMatch, 'Expected #related-services section');
const relHrefs = Array.from(relSectionMatch[0].matchAll(/href="\/en\/services\/([^/]+)\/"/g)).map(
  (m) => m[1]
);
assert.deepEqual(relHrefs, expectedRelOrder, 'Related service hrefs and order must be unchanged');

// 5. Horizontal table guidance VI/EN rendered only below md and hidden in print
const delivHtmlVi = renderToStaticMarkup(
  React.createElement(ServiceDeliverables, { service: ie, lang: 'vi' })
);
const delivHtmlEn = renderToStaticMarkup(
  React.createElement(ServiceDeliverables, { service: ie, lang: 'en' })
);
assert.ok(delivHtmlVi.includes('Vuốt ngang để xem đầy đủ bảng dữ liệu'));
assert.ok(delivHtmlEn.includes('Swipe horizontally to view the full table'));
assert.ok(delivHtmlVi.includes('md:hidden print:hidden'));
assert.ok(delivHtmlEn.includes('md:hidden print:hidden'));
assert.ok(delivHtmlVi.includes('text-[#2F7D62]'));
assert.ok(delivHtmlVi.includes('aria-hidden="true"'));
assert.ok(!/animate-/i.test(delivHtmlVi.split('id="sample-document"')[1] ?? ''), 'No continuous animation');

// 6. Eight FAQ retained
assert.equal(ie.faq.items.length, 8);
assert.equal((ieRelatedHtmlVi.match(/svc-faq-item/g) ?? []).length, 8);

// 7. Five IE work packages & 8. Three REF cards
assert.deepEqual(
  ie.capabilities.items.slice(0, 5).map((c) => c.number),
  ['IE-01', 'IE-02', 'IE-03', 'IE-04', 'IE-05']
);
assert.deepEqual(
  ie.capabilities.items.slice(5).map((c) => c.number),
  ['REF-1', 'REF-2', 'REF-3']
);

// 9. No internal editorial wording
const ieText = JSON.stringify(ie);
for (const forbidden of [
  'không tuyên bố bao phủ mọi cấp điện áp',
  'rather than claiming all voltage classes',
  'không tuyên bố bản quyền phần mềm',
  'No unverified specialized software licenses are claimed',
  'Không công khai đơn giá cố định',
  'No public pricing or unconfirmed delivery timelines apply',
  'không tuyên bố sở hữu xưởng sản xuất tủ điện',
  'do not claim to own a panel fabrication workshop',
]) {
  assert.ok(!ieText.includes(forbidden), `Forbidden internal editorial text found: ${forbidden}`);
}

// 10. M-101 illustration integrity & polished metric values
const sampleText = JSON.stringify(ie.sample);
assert.ok(sampleText.includes('M-101') && sampleText.includes('15 kW') && sampleText.includes('400 V'));
assert.ok(sampleText.includes('RUN_FB') && sampleText.includes('TRIP_FB') && sampleText.includes('LOC_REM'));
assert.ok(sampleText.includes('Local/Remote'));
assert.deepEqual(ie.sample.relationChain, [
  'MCC Schematic',
  'Interface List',
  'PLC I/O List',
  'Wiring Diagram',
  'Review Register',
]);
assert.ok(sampleText.includes('"To confirm"'));
assert.ok(sampleText.includes('"Pending inputs"'));
assert.ok(!sampleText.includes('"TBD Check"') && !sampleText.includes('"Not Assumed"'));

// 11. RFQ routing unchanged
for (const lang of ['vi', 'en'] as const) {
  for (const intent of ['quote', 'sample', 'consultation'] as const) {
    const prefill = resolveRfqQueryPrefill(`?service=industrial-electrical&intent=${intent}`, lang);
    assert.ok(prefill);
    assert.equal(prefill.serviceOptionValue, ALLOWED_RFQ_SERVICE_MAP['industrial-electrical']);
  }
}

// 12. Total 34 commercial work packages
const totalWp = ALL_SERVICE_PAGES.reduce(
  (sum, svc) => sum + svc.capabilities.items.filter((c) => !/^REF(-\d+)?$/i.test(c.number)).length,
  0
);
assert.equal(totalWp, 34);

console.log(
  'SERVICE_COMMERCIAL_POLISH_TESTS_PASSED: 12/12 checks verified (2x2 & 3-col grids, mobile table hint, M-101 polish, editorial cleanup, 34 WP)'
);
