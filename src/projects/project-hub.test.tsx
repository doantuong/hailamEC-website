import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ALL_SERVICE_PAGES } from '../services/registry';
import { resolveRfqQueryPrefill } from '../utils/contactForm';
import { PROJECT_RECORDS } from './project-data';
import {
  TEAM_EXPERIENCE_DISCLOSURES,
  buildProjectPortfolioCollection,
} from './public-view-models';
import type { MediaFileInspection, ProjectRecord } from './types';

// Skip CSS import side-effect if any module references CSS during tsx execution.
const req = createRequire(import.meta.url);
req.extensions['.css'] = () => {};

const { ProjectHub } = req('../components/projects/ProjectHub') as {
  ProjectHub: React.ComponentType<{
    collection: ReturnType<typeof buildProjectPortfolioCollection>;
    initialFilterState?: Record<string, unknown>;
  }>;
};
const { FeaturedProjects } = req('../components/projects/FeaturedProjects') as {
  FeaturedProjects: React.ComponentType<{
    items: ReturnType<typeof buildProjectPortfolioCollection>['items'];
    lang: 'vi' | 'en';
  }>;
};
const { ProjectCard } = req('../components/projects/ProjectCard') as {
  ProjectCard: React.ComponentType<{
    card: ReturnType<typeof buildProjectPortfolioCollection>['items'][number];
    lang?: 'vi' | 'en';
    variant?: 'default' | 'featured' | 'compact';
  }>;
};

let passed = 0;
function testCase(name: string, fn: () => void): void {
  fn();
  passed += 1;
  void name;
}

const okSvgInspector = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 2048,
});

const VALID_SERVICE_SLUGS = new Set(ALL_SERVICE_PAGES.map((s) => s.slug));

function createSyntheticRecord(index: number, overrides: Partial<ProjectRecord> = {}): ProjectRecord {
  const num = String(index).padStart(3, '0');
  return {
    id: `SYNTH-HUB-${num}`,
    slug: `synthetic-hub-reference-${num}`,
    title: {
      vi: `Dự án tổng hợp kỹ thuật số ${num}`,
      en: `Synthetic Engineering Reference ${num}`,
    },
    summary: {
      vi: `Mô tả phạm vi thiết kế, tích hợp đo lường và kiểm tra chạy thử số ${num}.`,
      en: `Summary scope covering I&C design, automation integration, and commissioning #${num}.`,
    },
    recordType: 'company_project',
    industry: 'manufacturing',
    primaryDiscipline: 'instrumentation-control',
    companyRoles: ['engineering_design', 'testing_commissioning'],
    executionStatus: 'completed',
    publicationStatus: 'published',
    verificationStatus: 'evidence_reviewed',
    confidentialityLevel: 'anonymized',
    ownerApproval: {
      approved: true,
      approvedDate: '2026-04-01',
      scopeNote: `INTERNAL-SECRET-SCOPE-${num}`,
    },
    approvedLocation: {
      vi: `Khu công nghiệp mẫu ${num}`,
      en: `Synthetic Industrial Zone ${num}`,
    },
    approvedPeriod: { year: 2025 },
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: {
        vi: `Nhà máy sản xuất công nghiệp ${num}`,
        en: `Industrial Manufacturing Plant ${num}`,
      },
    },
    scopeOfWork: {
      vi: 'Thiết kế vòng đo I&C và chạy thử tại trạm.',
      en: 'I&C loop design and site commissioning.',
    },
    equipmentAndTechnologies: ['HART 4-20mA', 'PLC S7-1500', 'Modbus TCP/IP'],
    primaryService: 'instrumentation-control',
    rfqIntent: 'consultation',
    media: [],
    featured: false,
    sortOrder: index * 10,
    seoTitle: {
      vi: `Hồ sơ ${num} | HAILAM E&C`,
      en: `Reference ${num} | HAILAM E&C`,
    },
    seoDescription: {
      vi: `Mô tả SEO tổng hợp ${num}.`,
      en: `Synthetic SEO description ${num}.`,
    },
    ...overrides,
  };
}

function buildSixRecordDiverseFixture(): ProjectRecord[] {
  return [
    createSyntheticRecord(1, {
      id: 'SYNTH-001',
      slug: 'synthetic-ic-loop-subcontract-001',
      title: {
        vi: 'Gói hồ sơ I&C và vòng điều khiển nhà máy hóa chất Alpha',
        en: 'Synthetic Alpha Chemical Plant I&C Deliverables Package',
      },
      recordType: 'engineering_deliverable',
      industry: 'oil_gas_petrochemical',
      primaryDiscipline: 'instrumentation-control',
      companyRoles: ['engineering_subcontractor'],
      executionStatus: 'delivered',
      featured: true,
      media: [
        {
          id: 'cov-1',
          src: '/projects/synthetic-001/cover.svg',
          alt: {
            vi: 'Sơ đồ minh họa vòng điều khiển I&C Alpha',
            en: 'Illustrative Alpha I&C loop diagram',
          },
          mediaType: 'technical_illustration',
          isCover: true,
          approvalStatus: 'approved',
          isIllustrative: true,
          width: 1200,
          height: 750,
          rightsNote: 'INTERNAL-RIGHTS-MEMO-001',
        },
      ],
    }),
    createSyntheticRecord(2, {
      id: 'SYNTH-002',
      slug: 'synthetic-scada-pump-station-002',
      title: {
        vi: 'Tích hợp hệ thống PLC/SCADA trạm bơm nước thải Beta',
        en: 'Synthetic Beta Wastewater Pump Station PLC/SCADA Integration',
      },
      recordType: 'company_project',
      industry: 'water_wastewater',
      primaryDiscipline: 'industrial-automation',
      companyRoles: ['engineering_design', 'system_integration'],
      executionStatus: 'completed',
      clientDisclosure: {
        allowClientName: true,
        approvedClientName: 'Synthetic Public Water Utility Beta',
      },
      confidentialityLevel: 'public',
      featured: true,
    }),
    createSyntheticRecord(3, {
      id: 'SYNTH-003',
      slug: 'synthetic-cems-supply-gamma-003',
      title: {
        vi: 'Cung cấp thiết bị quan trắc khí thải CEMS và đồng hồ lưu lượng Gamma',
        en: 'Synthetic Gamma CEMS Analyzer & Flowmeter Supply',
      },
      recordType: 'equipment_supply',
      industry: 'environmental_monitoring',
      primaryDiscipline: 'equipment-supply',
      companyRoles: ['equipment_supply'],
      executionStatus: 'delivered',
      primaryService: 'environmental-monitoring',
      rfqIntent: 'quote',
      featured: true,
    }),
    createSyntheticRecord(4, {
      id: 'SYNTH-004',
      slug: 'synthetic-commissioning-delta-004',
      title: {
        vi: 'Kiểm tra chạy thử SAT và xử lý sự cố truyền thông Modbus Delta',
        en: 'Synthetic Delta SAT Commissioning & Modbus Troubleshooting',
      },
      recordType: 'commissioning_troubleshooting',
      industry: 'food_beverage',
      primaryDiscipline: 'commissioning-troubleshooting',
      companyRoles: ['testing_commissioning', 'troubleshooting'],
      executionStatus: 'completed',
      primaryService: 'commissioning-troubleshooting',
      featured: false,
    }),
    createSyntheticRecord(5, {
      id: 'SYNTH-005',
      slug: 'synthetic-outsourcing-cad-epsilon-005',
      title: {
        vi: 'Thuê ngoài triển khai bản vẽ bố trí tủ MCC và Instrument Index Epsilon',
        en: 'Synthetic Epsilon MCC Layout & Instrument Index Outsourcing',
      },
      recordType: 'engineering_deliverable',
      industry: 'manufacturing',
      primaryDiscipline: 'engineering-outsourcing',
      companyRoles: ['engineering_subcontractor'],
      executionStatus: 'delivered',
      primaryService: 'engineering-outsourcing',
      featured: false,
    }),
    createSyntheticRecord(6, {
      id: 'SYNTH-006',
      slug: 'synthetic-team-experience-zeta-006',
      title: {
        vi: 'Kinh nghiệm cá nhân trước đây về bảo vệ rơ-le trạm biến áp Zeta',
        en: 'Prior Individual Engineering Experience in Zeta Substation Relay Protection',
      },
      recordType: 'team_experience',
      industry: 'power_energy',
      primaryDiscipline: 'industrial-electrical',
      companyRoles: ['previous_team_experience'],
      executionStatus: 'engineering_reference',
      approvedLocation: undefined,
      approvedPeriod: undefined,
      clientDisclosure: { allowClientName: false },
      primaryService: 'industrial-electrical',
      featured: false,
    }),
  ];
}

// 15. Zero-project production state returns null cleanly
testCase('15. Empty PROJECT_RECORDS produces empty collection and null ProjectHub output', () => {
  assert.equal(PROJECT_RECORDS.length, 0);
  for (const lang of ['vi', 'en'] as const) {
    const col = buildProjectPortfolioCollection(lang);
    assert.equal(col.isEmpty, true);
    assert.equal(renderToStaticMarkup(<ProjectHub collection={col} />), '');
    assert.equal(renderToStaticMarkup(<FeaturedProjects items={[]} lang={lang} />), '');
  }
});

// 16. 1 non-featured synthetic record renders clean single-card hub without filter noise
testCase('16. 1-record non-featured hub hides noisy filter toolbar and renders single grid card', () => {
  const singleCol = buildProjectPortfolioCollection(
    'en',
    [createSyntheticRecord(1, { featured: false })],
    { inspectMediaFile: okSvgInspector }
  );
  const html = renderToStaticMarkup(<ProjectHub collection={singleCol} />);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((html.match(/<article\b/g) ?? []).length, 1);
  assert.ok(html.includes('hl-project-grid--single'));
  assert.ok(!html.includes('data-hl-project-filters'));
  assert.ok(!html.includes('data-hl-featured-section'));
});

// 17. 1 featured synthetic record renders horizontal Featured showcase without duplicate grid
testCase('17. 1-record featured hub renders horizontal showcase with zero duplicate card', () => {
  const singleFeatured = buildProjectPortfolioCollection(
    'vi',
    [createSyntheticRecord(1, { featured: true })],
    { inspectMediaFile: okSvgInspector }
  );
  const html = renderToStaticMarkup(<ProjectHub collection={singleFeatured} />);
  assert.equal((html.match(/<article\b/g) ?? []).length, 1);
  assert.ok(html.includes('hl-project-featured-grid--single'));
  assert.ok(!html.includes('data-hl-project-grid'));
});

// 18. 2 featured synthetic records render pair showcase and hidden unified grid container for search
testCase('18. 2-record featured hub renders clean 2-column showcase with hidden relocation grid', () => {
  const pairFeatured = buildProjectPortfolioCollection(
    'en',
    [createSyntheticRecord(1, { featured: true }), createSyntheticRecord(2, { featured: true })],
    { inspectMediaFile: okSvgInspector }
  );
  const html = renderToStaticMarkup(<ProjectHub collection={pairFeatured} />);
  assert.equal((html.match(/<article\b/g) ?? []).length, 2);
  assert.ok(html.includes('hl-project-featured-grid--pair'));
  assert.ok(html.includes('data-hl-project-grid'));
  assert.ok(html.includes('hidden="" data-hl-project-grid'));
});

// 19. 6-record diverse hub in VI and EN renders all required sections and exact 6 articles
testCase('19. 6-record diverse hub renders exact 6 distinct cards across Featured + Catalog in VI and EN', () => {
  const diverse = buildSixRecordDiverseFixture();
  for (const lang of ['vi', 'en'] as const) {
    const col = buildProjectPortfolioCollection(lang, diverse, {
      inspectMediaFile: okSvgInspector,
    });
    const html = renderToStaticMarkup(<ProjectHub collection={col} />);

    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${lang}: exactly one <h1>`);
    assert.equal((html.match(/<article\b/g) ?? []).length, 6, `${lang}: 6 unique cards without duplicates`);
    assert.ok(html.includes('hl-project-featured-grid--triple'), `${lang}: 3-item bento featured layout`);
    assert.ok(html.includes('data-hl-project-filters'), `${lang}: filter toolbar present`);
    assert.ok(html.includes('aria-label="Breadcrumb"'), `${lang}: breadcrumb nav`);
    assert.ok(html.includes('aria-current="page"'), `${lang}: current breadcrumb marker`);
  }
});

// 20. 12-record scaling hub caps Featured at 3, tags all 12 items for runtime search, and renders 9 in grid
testCase('20. 12-record collection caps Featured at 3 and tags all 12 items for runtime search', () => {
  const twelve = Array.from({ length: 12 }, (_, idx) =>
    createSyntheticRecord(idx + 1, {
      featured: idx < 5,
      primaryDiscipline: idx % 2 === 0 ? 'instrumentation-control' : 'industrial-automation',
      recordType: idx % 3 === 0 ? 'equipment_supply' : 'company_project',
    })
  );
  const col = buildProjectPortfolioCollection('en', twelve, { inspectMediaFile: okSvgInspector });
  const html = renderToStaticMarkup(<ProjectHub collection={col} />);

  assert.equal((html.match(/<article\b/g) ?? []).length, 12);
  assert.equal((html.match(/data-hl-project-item/g) ?? []).length, 12);
  assert.equal((html.match(/data-featured="1"/g) ?? []).length, 5);
  const gridSplit = html.split('data-hl-project-grid');
  assert.equal(gridSplit.length, 2);
  const gridSection = gridSplit[1].split('</section>')[0];
  assert.equal((gridSection.match(/data-hl-project-item/g) ?? []).length, 9);
  assert.ok(html.includes('Showing 12 of 12 records'));
});

// 21. Exact VI/EN hero, CTA, and RFQ query prefill verification
testCase('21. Hero and bottom commercial RFQ links integrate with resolveRfqQueryPrefill', () => {
  const colVi = buildProjectPortfolioCollection('vi', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });
  const colEn = buildProjectPortfolioCollection('en', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });

  const viHtml = renderToStaticMarkup(<ProjectHub collection={colVi} />);
  const enHtml = renderToStaticMarkup(<ProjectHub collection={colEn} />);

  assert.ok(viHtml.includes('Dự án &amp; Hồ sơ năng lực thực tế'));
  assert.ok(viHtml.includes('href="/vi/#contact"'));
  assert.ok(viHtml.includes('href="/vi/#services"'));
  assert.ok(viHtml.includes('Trao đổi với kỹ sư'));
  assert.ok(viHtml.includes('Yêu cầu hồ sơ mẫu'));
  assert.ok(viHtml.includes('href="/vi/?service=instrumentation-control&amp;intent=consultation#contact"'));
  assert.ok(viHtml.includes('href="/vi/?service=engineering-outsourcing&amp;intent=sample#contact"'));

  assert.ok(enHtml.includes('Engineering Projects &amp; Technical References'));
  assert.ok(enHtml.includes('href="/en/#contact"'));
  assert.ok(enHtml.includes('href="/en/#services"'));
  assert.ok(enHtml.includes('Talk to an Engineer'));
  assert.ok(enHtml.includes('Request Sample Documents'));

  for (const lang of ['vi', 'en'] as const) {
    const prefillConsult = resolveRfqQueryPrefill(
      '?service=instrumentation-control&intent=consultation',
      lang
    );
    const prefillSample = resolveRfqQueryPrefill(
      '?service=engineering-outsourcing&intent=sample',
      lang
    );
    assert.ok(prefillConsult && prefillConsult.serviceKey === 'instrumentation-control');
    assert.ok(prefillSample && prefillSample.serviceKey === 'engineering-outsourcing');
  }
});

// 22. Canonical 6 service links ONLY (never equipment-supply)
testCase('22. Service capability cross-links render only 6 approved service pages and never equipment-supply', () => {
  const col = buildProjectPortfolioCollection('en', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });
  const html = renderToStaticMarkup(<ProjectHub collection={col} />);
  const serviceLinks = [...html.matchAll(/href="(\/en\/services\/[^"]+\/)"/g)].map((m) => m[1]);
  assert.equal(serviceLinks.length, 6);
  for (const href of serviceLinks) {
    const slug = href.replace('/en/services/', '').replace('/', '');
    assert.ok(VALID_SERVICE_SLUGS.has(slug as never), `Unexpected service slug: ${slug}`);
  }
  assert.ok(!html.includes('/services/equipment-supply/'));
});

// 23. Single primary link per ProjectCard and no target="_blank"
testCase('23. Each ProjectCard has strictly 1 primary link and no nested interactive elements', () => {
  const col = buildProjectPortfolioCollection('vi', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });
  for (const item of col.items) {
    const cardHtml = renderToStaticMarkup(<ProjectCard card={item} />);
    assert.equal((cardHtml.match(/<a\b/g) ?? []).length, 1, `${item.id}: expected exactly 1 link`);
    assert.equal((cardHtml.match(/<button\b/g) ?? []).length, 0, `${item.id}: unexpected button inside card`);
    assert.ok(cardHtml.includes(`href="${item.href}"`), `${item.id}: missing case study href`);
    assert.ok(!/target="_blank"/i.test(cardHtml), `${item.id}: internal links must not use target="_blank"`);
  }
});

// 24. Visible team_experience disclosure and transparency banner
testCase('24. team_experience record displays always-visible high-contrast disclosure and hub notice', () => {
  const diverse = buildSixRecordDiverseFixture();
  for (const lang of ['vi', 'en'] as const) {
    const col = buildProjectPortfolioCollection(lang, diverse, {
      inspectMediaFile: okSvgInspector,
    });
    const html = renderToStaticMarkup(<ProjectHub collection={col} />);
    assert.ok(html.includes(TEAM_EXPERIENCE_DISCLOSURES[lang].replace(/&/g, '&amp;')));
    assert.ok(html.includes('hl-project-disclosure'));
    assert.ok(html.includes('hl-project-notice-banner'));
  }

  // Without team_experience records, collection transparency notice does NOT render
  const noTeamCol = buildProjectPortfolioCollection(
    'en',
    diverse.filter((r) => r.recordType !== 'team_experience'),
    { inspectMediaFile: okSvgInspector }
  );
  const noTeamHtml = renderToStaticMarkup(<ProjectHub collection={noTeamCol} />);
  assert.ok(!noTeamHtml.includes('hl-project-notice-banner'));
});

// 25. engineering_subcontractor role preserved without inflation
testCase('25. Subcontracted role renders honestly without claiming turn-key EPC ownership', () => {
  const diverse = buildSixRecordDiverseFixture();
  const colVi = buildProjectPortfolioCollection('vi', diverse, { inspectMediaFile: okSvgInspector });
  const colEn = buildProjectPortfolioCollection('en', diverse, { inspectMediaFile: okSvgInspector });

  const subVi = colVi.items.find((i) => i.id === 'SYNTH-001')!;
  const subEn = colEn.items.find((i) => i.id === 'SYNTH-001')!;

  const htmlVi = renderToStaticMarkup(<ProjectCard card={subVi} />);
  const htmlEn = renderToStaticMarkup(<ProjectCard card={subEn} />);

  assert.ok(htmlVi.includes('Nhà thầu phụ kỹ thuật'));
  assert.ok(htmlEn.includes('Engineering Subcontractor'));
  assert.ok(!/Turn-key EPC Contractor/i.test(htmlEn));
});

// 26. Missing optional fields omitted cleanly with zero N/A placeholders or secret leakage
testCase('26. Optional metadata omitted cleanly when absent and confidential fields never exposed', () => {
  const col = buildProjectPortfolioCollection('en', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });
  const missingOptionalCard = col.items.find((i) => i.id === 'SYNTH-006')!;
  const html = renderToStaticMarkup(<ProjectCard card={missingOptionalCard} />);

  assert.ok(!html.includes('N/A'));
  assert.ok(!html.includes('TBD'));
  assert.ok(!html.includes('Location:'));
  assert.ok(!html.includes('Period:'));
  assert.ok(!html.includes('Client:'));

  const fullHubHtml = renderToStaticMarkup(<ProjectHub collection={col} />);
  assert.ok(!fullHubHtml.includes('INTERNAL-SECRET-SCOPE'));
  assert.ok(!fullHubHtml.includes('INTERNAL-RIGHTS-MEMO'));
});

// 27. Approved coverImage vs bounded CapabilityDiagram fallback without unverified URLs
testCase('27. Cover images use lazy <img> and missing media uses CapabilityDiagram SVG fallback with honest caption', () => {
  const colVi = buildProjectPortfolioCollection('vi', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });

  // SYNTH-001 has approved illustrative SVG media
  const withMediaHtml = renderToStaticMarkup(<ProjectCard card={colVi.items[0]} />);
  assert.ok(withMediaHtml.includes('<img '));
  assert.ok(withMediaHtml.includes('src="/projects/synthetic-001/cover.svg"'));
  assert.ok(withMediaHtml.includes('loading="lazy"'));
  assert.ok(withMediaHtml.includes('Sơ đồ minh họa kỹ thuật'));

  // SYNTH-002 has empty media[] -> CapabilityDiagram inline SVG fallback
  const noMediaHtml = renderToStaticMarkup(<ProjectCard card={colVi.items[1]} />);
  assert.ok(!noMediaHtml.includes('<img '));
  assert.ok(noMediaHtml.includes('<svg '));
  assert.ok(noMediaHtml.includes('viewBox="0 0 480 300"'));
  assert.ok(noMediaHtml.includes('Sơ đồ minh họa kỹ thuật'));

  const fullHtml = renderToStaticMarkup(<ProjectHub collection={colVi} />);
  const htmlWithoutSvgNs = fullHtml.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '');
  assert.ok(!/unsplash|https?:\/\//i.test(htmlWithoutSvgNs));
  assert.ok(fullHtml.includes('data-hl-media-fallback'));
  assert.ok(fullHtml.includes('data-hl-diagram-template="instrument-loop"'));
});

// 28. Active filter & filtered empty state rendering in SSR/static markup (plus initial hidden markup)
testCase('28. Empty-results and reset controls exist in initial static HTML and render exact VI/EN copy', () => {
  const colEn = buildProjectPortfolioCollection('en', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });
  const colVi = buildProjectPortfolioCollection('vi', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });

  // Initial inactive HTML must still include hidden empty-results and reset controls for progressive JS
  const initialEn = renderToStaticMarkup(<ProjectHub collection={colEn} />);
  assert.ok(initialEn.includes('data-hl-project-empty'));
  assert.ok(initialEn.includes('data-hl-project-reset'));
  assert.ok(initialEn.includes('No matching references found.'));
  assert.ok(initialEn.includes('Try another keyword or adjust your filters.'));
  assert.ok(initialEn.includes('Clear filters'));

  const emptyEn = renderToStaticMarkup(
    <ProjectHub collection={colEn} initialFilterState={{ query: 'no-match-zzz-999' }} />
  );
  assert.ok(emptyEn.includes('No matching references found.'));
  assert.ok(emptyEn.includes('Try another keyword or adjust your filters.'));
  assert.ok(emptyEn.includes('Clear filters'));
  assert.ok(!emptyEn.includes('data-hl-featured-section'));

  const emptyVi = renderToStaticMarkup(
    <ProjectHub collection={colVi} initialFilterState={{ query: 'khong-ton-tai-999' }} />
  );
  assert.ok(emptyVi.includes('Không tìm thấy hồ sơ phù hợp.'));
  assert.ok(emptyVi.includes('Thử thay đổi từ khóa hoặc bộ lọc.'));
  assert.ok(emptyVi.includes('Xóa bộ lọc'));
});

// 29. Accessibility attributes & unique DOM IDs
testCase('29. Rendered hub contains valid ARIA attributes, input labels, live region, and unique DOM IDs', () => {
  const col = buildProjectPortfolioCollection('en', buildSixRecordDiverseFixture(), {
    inspectMediaFile: okSvgInspector,
  });
  const html = renderToStaticMarkup(<ProjectHub collection={col} />);
  assert.ok(html.includes('for="hl-project-search-en"'));
  assert.ok(html.includes('id="hl-project-search-en"'));
  assert.ok(html.includes('aria-pressed="true"'));
  assert.ok(html.includes('aria-live="polite"'));
  assert.ok(html.includes('role="status"'));

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'All rendered DOM/SVG IDs must be unique');
});

// 30. XSS safety in synthetic public strings
testCase('30. Potentially hazardous markup strings in titles or clients are safely HTML-escaped', () => {
  const xssRecord = createSyntheticRecord(99, {
    title: {
      vi: '<script>alert("xss")</script> Dự án kiểm thử',
      en: '<script>alert("xss")</script> Synthetic Test',
    },
    clientDisclosure: {
      allowClientName: true,
      approvedClientName: '<img src=x onerror=alert(1)>',
    },
    confidentialityLevel: 'public',
  });
  const col = buildProjectPortfolioCollection('en', [xssRecord], {
    inspectMediaFile: okSvgInspector,
  });
  const html = renderToStaticMarkup(<ProjectHub collection={col} />);
  assert.ok(!html.includes('<script>alert("xss")</script>'));
  assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
  assert.ok(html.includes('&lt;script&gt;'));
});

// 31. Scoped CSS guarantees in src/project-pages.css
testCase('31. src/project-pages.css is strictly scoped with .hl-project- prefixes and accessibility rules', () => {
  const cssPath = path.join(process.cwd(), 'src', 'project-pages.css');
  const css = fs.readFileSync(cssPath, 'utf8');
  const cssRulesOnly = css.replace(/\/\*[\s\S]*?\*\//g, '');

  assert.ok(!/@import\b/.test(cssRulesOnly), 'CSS must not contain Tailwind @import');
  assert.ok(!/rounded-full/.test(cssRulesOnly), 'CSS must not include rounded-full pills');
  assert.ok(!/^\s*(header|section|article|button|img|h1|h2|h3|\.card|\.container)\s*[{,]/m.test(cssRulesOnly), 'CSS must not define bare global selectors');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'CSS must honor prefers-reduced-motion');
  assert.ok(css.includes('aspect-ratio: 16 / 10'), 'CSS must enforce 16:10 aspect ratio media frame');
  assert.ok(css.includes('.hl-project-hub header.hl-project-hero'), 'CSS must neutralize global homepage header rules');
  assert.ok(css.includes('.hl-project-hub [hidden]'), 'CSS must enforce native hidden state inside .hl-project-hub');
});

// 32. Browser safety audit across all Phase 12D.2 modules
testCase('32. Phase 12D.2 source files import zero forbidden backend, legacy, or node modules', () => {
  const phase12d2Files = [
    path.join(process.cwd(), 'src', 'projects', 'project-filters.ts'),
    path.join(process.cwd(), 'src', 'projects', 'project-hub-interactions.ts'),
    path.join(process.cwd(), 'src', 'components', 'projects', 'ProjectCard.tsx'),
    path.join(process.cwd(), 'src', 'components', 'projects', 'FeaturedProjects.tsx'),
    path.join(process.cwd(), 'src', 'components', 'projects', 'ProjectFilters.tsx'),
    path.join(process.cwd(), 'src', 'components', 'projects', 'ProjectHub.tsx'),
  ];

  for (const filePath of phase12d2Files) {
    const src = fs.readFileSync(filePath, 'utf8');
    const name = path.basename(filePath);
    assert.ok(!/from\s+['"][^'"]*data\/projects['"]/.test(src), `${name}: must not import legacy data/projects`);
    assert.ok(!/from\s+['"][^'"]*project-data['"]/.test(src), `${name}: must not import PROJECT_RECORDS`);
    assert.ok(!/from\s+['"][^'"]*validation['"]/.test(src), `${name}: must not import validation.ts`);
    assert.ok(!/from\s+['"][^'"]*media-inspection\.node['"]/.test(src), `${name}: must not import Node media inspector`);
    assert.ok(!/from\s+['"][^'"]*knowledge\/articles['"]/.test(src), `${name}: must not import knowledge articles`);
    assert.ok(!/from\s+['"]node:/.test(src), `${name}: must not import node:* built-ins`);
    // Ensure public-view-models is imported as types only (no runtime value import bundling project-data/articles)
    assert.ok(
      !/import\s+(?!type\b)[^;]*public-view-models['"]/.test(src),
      `${name}: only import type from public-view-models`
    );
    assert.ok(!/unsplash|15\+|Coming soon|Sắp ra mắt/i.test(src), `${name}: must not contain placeholder or fabricated metrics`);
  }
});

console.log(`PHASE12D2_PROJECT_HUB_TESTS_PASSED: ${passed}/18 suites verified`);
