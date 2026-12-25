import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getPublishedStandaloneArticles } from '../knowledge/articles';
import { ALL_SERVICE_PAGES } from '../services/registry';
import { resolveRfqQueryPrefill } from '../utils/contactForm';
import { PROJECT_RECORDS } from './project-data';
import {
  TEAM_EXPERIENCE_DISCLOSURES,
  toPublicProjectCaseStudyDetail,
  type PublicProjectCaseStudyDetail,
} from './public-view-models';
import type { MediaFileInspection, ProjectRecord, ProjectRecordType } from './types';

// Ignore CSS side-effects during direct tsx execution.
const req = createRequire(import.meta.url);
req.extensions['.css'] = () => {};

const { ProjectCaseStudy } = req('../components/projects/ProjectCaseStudy') as {
  ProjectCaseStudy: React.ComponentType<{
    detail: PublicProjectCaseStudyDetail;
    lang?: 'vi' | 'en';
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

const PUBLISHED_ARTICLE = getPublishedStandaloneArticles()[0];
assert.ok(PUBLISHED_ARTICLE, 'Expected at least one published standalone knowledge article');

const VALID_SERVICE_SLUGS = new Set(ALL_SERVICE_PAGES.map((s) => s.slug));

function createSyntheticCaseStudyRecord(
  idSuffix: string,
  overrides: Partial<ProjectRecord> = {}
): ProjectRecord {
  const slugPart = idSuffix.toLowerCase().replace(/_/g, '-');
  return {
    id: `SYNTH-CS-${idSuffix}`,
    slug: `synthetic-case-study-${slugPart}`,
    title: {
      vi: `Hồ sơ dự án kỹ thuật tổng hợp ${idSuffix}`,
      en: `Synthetic Engineering Case Study ${idSuffix}`,
    },
    summary: {
      vi: `Tóm tắt phạm vi thiết kế và triển khai đo lường điều khiển ${idSuffix}.`,
      en: `Summary of instrumentation and control engineering scope ${idSuffix}.`,
    },
    recordType: 'company_project',
    industry: 'manufacturing',
    primaryDiscipline: 'instrumentation-control',
    secondaryDisciplines: ['industrial-automation'],
    companyRoles: ['engineering_design', 'testing_commissioning'],
    executionStatus: 'completed',
    publicationStatus: 'published',
    verificationStatus: 'evidence_reviewed',
    confidentialityLevel: 'anonymized',
    ownerApproval: {
      approved: true,
      approvedDate: '2026-04-12',
      scopeNote: `SECRET-OWNER-SCOPE-NOTE-${idSuffix}`,
    },
    approvedLocation: {
      vi: `Khu công nghiệp mẫu ${idSuffix}`,
      en: `Synthetic Industrial Zone ${idSuffix}`,
    },
    approvedPeriod: { year: 2024, endYear: 2025 },
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: {
        vi: `Nhà máy công nghiệp tổng hợp ${idSuffix}`,
        en: `Synthetic Industrial Facility ${idSuffix}`,
      },
    },
    background: {
      vi: 'Hệ thống đo lường hiện hữu cần chuẩn hóa hồ sơ vòng tín hiệu.\n\nYêu cầu đồng bộ dữ liệu giữa hiện trường và phòng điều khiển.',
      en: 'Existing field instrumentation required standardized loop documentation.\n\nOperations needed synchronized signals between field devices and control room.',
    },
    challenge: {
      vi: 'Phải giữ nguyên lịch vận hành nhà máy trong quá trình khảo sát và đối chiếu tín hiệu.',
      en: 'Plant operation had to continue uninterrupted during signal survey and verification.',
    },
    scopeOfWork: {
      vi: 'Lập danh mục thiết bị đo, kiểm tra vòng tín hiệu 4-20mA và hỗ trợ chạy thử.',
      en: 'Prepare instrument index, verify 4-20mA loops, and support site commissioning.',
    },
    technicalSolution: {
      vi: 'Triển khai cấu trúc hồ sơ chuẩn hóa theo thẻ thiết bị kết hợp tích hợp Modbus TCP/IP.',
      en: 'Deployed tag-based standardized documentation integrated over Modbus TCP/IP.',
    },
    equipmentAndTechnologies: ['HART 4-20mA', 'PLC S7-1500', 'Modbus TCP/IP'],
    deliverables: [
      {
        name: {
          vi: 'Danh mục thiết bị đo (Instrument Index)',
          en: 'Instrument Index',
        },
        format: 'XLSX / PDF',
        quantityNote: '1 package',
      },
      {
        name: {
          vi: 'Sơ đồ vòng điều khiển (Loop Diagram)',
          en: 'Instrument Loop Diagram',
        },
        format: 'DWG / PDF',
        quantityNote: '48 loops',
      },
    ],
    testingAndCommissioning: {
      vi: 'Thực hiện kiểm tra thông mạch, mô phỏng tín hiệu 4-20mA và chạy thử SAT theo quy trình đã duyệt.',
      en: 'Completed continuity checks, 4-20mA simulation, and approved SAT verification procedures.',
    },
    verifiedResults: [
      {
        statement: {
          vi: 'Hoàn tất bàn giao đủ hồ sơ I&C theo phạm vi được phê duyệt.',
          en: 'Completed handover of approved I&C documentation deliverables.',
        },
        basisNote: {
          vi: 'Biên bản xác nhận hoàn thành phạm vi kỹ thuật.',
          en: 'Signed scope completion record.',
        },
      },
    ],
    primaryService: 'instrumentation-control',
    relatedServices: ['engineering-outsourcing', 'commissioning-troubleshooting'],
    relatedArticleSlugs: [PUBLISHED_ARTICLE.slug],
    relatedCalculators: ['4-20ma-loop-scaling', 'plc-analog-scaling'],
    rfqIntent: 'consultation',
    media: [
      {
        id: 'cover-svg',
        src: `/projects/synth-${slugPart}/cover.svg`,
        alt: {
          vi: 'Sơ đồ minh họa vòng điều khiển',
          en: 'Illustrative control loop diagram',
        },
        caption: {
          vi: 'Sơ đồ kiến trúc minh họa',
          en: 'Illustrative architecture diagram',
        },
        mediaType: 'technical_illustration',
        isCover: true,
        approvalStatus: 'approved',
        isIllustrative: true,
        width: 1200,
        height: 750,
        rightsNote: `SECRET-RIGHTS-NOTE-${idSuffix}`,
      },
      {
        id: 'gallery-svg',
        src: `/projects/synth-${slugPart}/detail.svg`,
        alt: {
          vi: 'Bản vẽ minh họa chi tiết tủ điều khiển',
          en: 'Illustrative control panel detail drawing',
        },
        mediaType: 'engineering_deliverable',
        isCover: false,
        approvalStatus: 'approved',
        isIllustrative: true,
        width: 1200,
        height: 750,
        rightsNote: `SECRET-GALLERY-RIGHTS-${idSuffix}`,
      },
    ],
    featured: true,
    sortOrder: 10,
    seoTitle: {
      vi: `Dự án ${idSuffix} | HAILAM E&C`,
      en: `Project ${idSuffix} | HAILAM E&C`,
    },
    seoDescription: {
      vi: `Mô tả SEO tổng hợp ${idSuffix}.`,
      en: `Synthetic SEO description ${idSuffix}.`,
    },
    ...overrides,
  };
}

function createRelatedPool(): ProjectRecord[] {
  return [
    createSyntheticCaseStudyRecord('MAIN-01', {
      relatedProjectIds: ['SYNTH-CS-REL-02', 'SYNTH-CS-REL-TEAM'],
    }),
    createSyntheticCaseStudyRecord('REL-02', {
      primaryDiscipline: 'instrumentation-control',
      recordType: 'engineering_deliverable',
      companyRoles: ['engineering_subcontractor'],
      media: [],
      featured: false,
    }),
    createSyntheticCaseStudyRecord('REL-TEAM', {
      primaryDiscipline: 'instrumentation-control',
      recordType: 'team_experience',
      companyRoles: ['previous_team_experience'],
      executionStatus: 'engineering_reference',
      approvedLocation: undefined,
      approvedPeriod: undefined,
      clientDisclosure: { allowClientName: false },
      media: [],
      featured: false,
    }),
  ];
}

function assertNoEmptyHeadings(html: string, label: string): void {
  const matches = [...html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)];
  assert.ok(matches.length > 0, `${label}: expected headings`);
  for (const m of matches) {
    const text = m[2].replace(/<[^>]+>/g, '').trim();
    assert.ok(text.length > 0, `${label}: found empty <${m[1]}>`);
  }
}

function assertZeroPrivateMetadata(html: string, idSuffix: string, label: string): void {
  assert.ok(!html.includes(`SYNTH-CS-${idSuffix}`), `${label}: internal record id leaked`);
  assert.ok(!html.includes(`SECRET-OWNER-SCOPE-NOTE-${idSuffix}`), `${label}: owner scopeNote leaked`);
  assert.ok(!html.includes('2026-04-12'), `${label}: owner approvedDate leaked`);
  assert.ok(!html.includes(`SECRET-RIGHTS-NOTE-${idSuffix}`), `${label}: media rightsNote leaked`);
  assert.ok(!html.includes(`SECRET-GALLERY-RIGHTS-${idSuffix}`), `${label}: gallery rightsNote leaked`);
  assert.ok(!html.includes('evidence_reviewed'), `${label}: verificationStatus leaked`);
  assert.ok(!html.includes('anonymized'), `${label}: confidentialityLevel leaked`);
  assert.ok(!html.includes('N/A'), `${label}: unexpected N/A placeholder`);
  assert.ok(!html.includes('TBD'), `${label}: unexpected TBD placeholder`);
}

// 1. All five record types render cleanly in VI and EN
testCase('1. All five record types render with accurate labels and exactly one H1', () => {
  const specs: Array<{ type: ProjectRecordType; role: ProjectRecord['companyRoles'] }> = [
    { type: 'company_project', role: ['engineering_design'] },
    { type: 'engineering_deliverable', role: ['engineering_subcontractor'] },
    { type: 'equipment_supply', role: ['equipment_supply'] },
    { type: 'commissioning_troubleshooting', role: ['testing_commissioning'] },
    { type: 'team_experience', role: ['previous_team_experience'] },
  ];

  for (const spec of specs) {
    const rec = createSyntheticCaseStudyRecord(spec.type.toUpperCase(), {
      recordType: spec.type,
      companyRoles: spec.role,
      primaryDiscipline:
        spec.type === 'equipment_supply' ? 'equipment-supply' : 'instrumentation-control',
      executionStatus:
        spec.type === 'team_experience' ? 'engineering_reference' : 'completed',
    });

    for (const lang of ['vi', 'en'] as const) {
      const detail = toPublicProjectCaseStudyDetail(rec, lang, {
        inspectMediaFile: okSvgInspector,
      });
      const html = renderToStaticMarkup(<ProjectCaseStudy detail={detail} />);
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${spec.type}/${lang}: exact one H1`);
      assert.ok(html.includes(`data-hl-record-type="${spec.type}"`));
      assert.ok(html.includes(detail.recordTypePresentation.label.replace(/&/g, '&amp;')));
      assertNoEmptyHeadings(html, `${spec.type}/${lang}`);
      assertZeroPrivateMetadata(html, spec.type.toUpperCase(), `${spec.type}/${lang}`);
    }
  }
});

// 2. Complete VI & EN sections A-K copy verification
testCase('2. Full bilingual case study renders all sections A-K with exact required copy', () => {
  const pool = createRelatedPool();
  const main = pool[0];

  const viDetail = toPublicProjectCaseStudyDetail(main, 'vi', {
    inspectMediaFile: okSvgInspector,
    allRecords: pool,
  });
  const viHtml = renderToStaticMarkup(<ProjectCaseStudy detail={viDetail} />);

  for (const expected of [
    'Trang chủ',
    'Dự án',
    'Tổng quan dự án',
    'Bối cảnh dự án',
    'Yêu cầu và thách thức kỹ thuật',
    'Phạm vi công việc',
    'Giải pháp kỹ thuật',
    'Hồ sơ và hạng mục bàn giao',
    'Kiểm tra và chạy thử',
    'Kết quả thực hiện',
    'Bạn đang triển khai một dự án tương tự?',
    'Trao đổi với Hải Lam E&amp;C về yêu cầu kỹ thuật, phạm vi công việc và hồ sơ cần bàn giao.',
    'Trao đổi với kỹ sư',
  ]) {
    assert.ok(viHtml.includes(expected), `VI missing: ${expected}`);
  }
  assert.ok(viHtml.includes('<table class="hl-project-cs-table">'));
  assert.ok(viHtml.includes('scope="col"'));
  assert.ok(viHtml.includes('aria-label="Breadcrumb"'));
  assert.ok(viHtml.includes('aria-current="page"'));
  assert.ok(viHtml.includes('href="/vi/"'));
  assert.ok(viHtml.includes('href="/vi/projects/"'));

  const enDetail = toPublicProjectCaseStudyDetail(main, 'en', {
    inspectMediaFile: okSvgInspector,
    allRecords: pool,
  });
  const enHtml = renderToStaticMarkup(<ProjectCaseStudy detail={enDetail} />);

  for (const expected of [
    'Home',
    'Projects',
    'Project Overview',
    'Project Background',
    'Engineering Requirements &amp; Challenges',
    'Scope of Work',
    'Technical Solution',
    'Engineering Deliverables',
    'Testing &amp; Commissioning',
    'Verified Project Outcomes',
    'Planning a Similar Engineering Project?',
    'Discuss your technical requirements, scope of work and expected deliverables with HAILAM E&amp;C.',
    'Talk to an Engineer',
  ]) {
    assert.ok(enHtml.includes(expected), `EN missing: ${expected}`);
  }
  assert.ok(enHtml.includes('href="/en/"'));
  assert.ok(enHtml.includes('href="/en/projects/"'));
});

// 3. Optional sections omitted cleanly with zero empty headings
testCase('3. Missing optional fields and sections are completely omitted', () => {
  const minimal = createSyntheticCaseStudyRecord('MIN', {
    approvedLocation: undefined,
    approvedPeriod: undefined,
    clientDisclosure: { allowClientName: false },
    secondaryDisciplines: undefined,
    background: undefined,
    challenge: undefined,
    technicalSolution: undefined,
    equipmentAndTechnologies: undefined,
    deliverables: undefined,
    testingAndCommissioning: undefined,
    verifiedResults: undefined,
    primaryService: undefined,
    relatedServices: undefined,
    relatedArticleSlugs: undefined,
    relatedCalculators: undefined,
    rfqIntent: undefined,
    relatedProjectIds: undefined,
    media: [],
  });

  const detail = toPublicProjectCaseStudyDetail(minimal, 'en', {
    inspectMediaFile: okSvgInspector,
  });
  const html = renderToStaticMarkup(<ProjectCaseStudy detail={detail} />);

  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(html.includes('Project Overview'));
  assert.ok(html.includes('Scope of Work'));

  for (const forbidden of [
    'id="hl-project-cs-bg-heading"',
    'Project Background',
    'Engineering Requirements &amp; Challenges',
    'id="hl-project-cs-tech-heading"',
    'Systems &amp; Technologies',
    'id="hl-project-cs-deliv-heading"',
    'id="hl-project-cs-testing-heading"',
    'id="hl-project-cs-results-heading"',
    'id="hl-project-cs-gallery-heading"',
    'id="hl-project-cs-related-heading"',
    '>Client</dt>',
    '>Location</dt>',
    '>Period</dt>',
  ]) {
    assert.ok(!html.includes(forbidden), `Minimal case study should omit: ${forbidden}`);
  }

  assert.ok(html.includes('href="/en/#contact"'), 'Fallback RFQ link must target /en/#contact');
  assertNoEmptyHeadings(html, 'minimal');
});

// 4. Approved public client disclosure vs anonymous client handling
testCase('4. Public client name displays only when approved and anonymous descriptor works safely', () => {
  const pubRec = createSyntheticCaseStudyRecord('PUBCLIENT', {
    confidentialityLevel: 'public',
    clientDisclosure: {
      allowClientName: true,
      approvedClientName: 'Synthetic Public Water Utility Co.',
    },
  });
  const pubDetail = toPublicProjectCaseStudyDetail(pubRec, 'en', {
    inspectMediaFile: okSvgInspector,
  });
  const pubHtml = renderToStaticMarkup(<ProjectCaseStudy detail={pubDetail} />);
  assert.ok(pubHtml.includes('Synthetic Public Water Utility Co.'));
  assert.ok(!pubHtml.includes('internal_only'));

  const anonRec = createSyntheticCaseStudyRecord('ANONCLIENT', {
    confidentialityLevel: 'anonymized',
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: {
        vi: 'Nhà máy chế biến thực phẩm tại miền Nam',
        en: 'Food processing plant in Southern Vietnam',
      },
    },
  });
  const anonVi = renderToStaticMarkup(
    <ProjectCaseStudy
      detail={toPublicProjectCaseStudyDetail(anonRec, 'vi', { inspectMediaFile: okSvgInspector })}
    />
  );
  assert.ok(anonVi.includes('Nhà máy chế biến thực phẩm tại miền Nam'));

  const noClientRec = createSyntheticCaseStudyRecord('NOCLIENT', {
    confidentialityLevel: 'anonymized',
    clientDisclosure: { allowClientName: false },
  });
  const noClientHtml = renderToStaticMarkup(
    <ProjectCaseStudy
      detail={toPublicProjectCaseStudyDetail(noClientRec, 'vi', { inspectMediaFile: okSvgInspector })}
    />
  );
  assert.ok(!noClientHtml.includes('>Khách hàng<'));
});

// 5. Mandatory prominent team_experience disclosure
testCase('5. team_experience displays prominent disclosure on detail and related cards', () => {
  const pool = createRelatedPool();
  const teamRec = pool[2];
  for (const lang of ['vi', 'en'] as const) {
    const teamDetail = toPublicProjectCaseStudyDetail(teamRec, lang, {
      inspectMediaFile: okSvgInspector,
      allRecords: pool,
    });
    const html = renderToStaticMarkup(<ProjectCaseStudy detail={teamDetail} />);
    assert.ok(html.includes('data-hl-team-disclosure'));
    assert.ok(html.includes(TEAM_EXPERIENCE_DISCLOSURES[lang].replace(/&/g, '&amp;')));
  }

  // Main project linking to related team_experience shows disclosure on related card
  const mainWithRelated = toPublicProjectCaseStudyDetail(pool[0], 'en', {
    inspectMediaFile: okSvgInspector,
    allRecords: pool,
  });
  const mainHtml = renderToStaticMarkup(<ProjectCaseStudy detail={mainWithRelated} />);
  assert.ok(mainHtml.includes('hl-project-cs-rel-disclosure'));
  assert.ok(!mainHtml.includes('data-hl-team-disclosure'), 'Company project must not show hero team disclosure');
});

// 6. Subcontractor role preserved without implying EPC responsibility
testCase('6. Subcontractor role displays explicit non-EPC engineering scope note', () => {
  const sub = createSyntheticCaseStudyRecord('SUB', {
    recordType: 'engineering_deliverable',
    companyRoles: ['engineering_subcontractor'],
  });
  const viHtml = renderToStaticMarkup(
    <ProjectCaseStudy
      detail={toPublicProjectCaseStudyDetail(sub, 'vi', { inspectMediaFile: okSvgInspector })}
    />
  );
  assert.ok(viHtml.includes('Nhà thầu phụ kỹ thuật'));
  assert.ok(viHtml.includes('không bao hàm trách nhiệm tổng thầu EPC'));

  const enHtml = renderToStaticMarkup(
    <ProjectCaseStudy
      detail={toPublicProjectCaseStudyDetail(sub, 'en', { inspectMediaFile: okSvgInspector })}
    />
  );
  assert.ok(enHtml.includes('Engineering Subcontractor'));
  assert.ok(enHtml.includes('without implying overall EPC contractor responsibility'));
});

// 7. RFQ link integration & fallback
testCase('7. Commercial CTA uses approved rfqLink compatible with resolveRfqQueryPrefill', () => {
  const rec = createSyntheticCaseStudyRecord('RFQ', {
    primaryService: 'engineering-outsourcing',
    rfqIntent: 'sample',
  });
  for (const lang of ['vi', 'en'] as const) {
    const detail = toPublicProjectCaseStudyDetail(rec, lang, {
      inspectMediaFile: okSvgInspector,
    });
    assert.ok(detail.rfqLink);
    const html = renderToStaticMarkup(<ProjectCaseStudy detail={detail} />);
    const expectedEscaped = detail.rfqLink.href.replace(/&/g, '&amp;');
    assert.ok(html.includes(`href="${expectedEscaped}"`), `${lang}: RFQ href missing`);

    const queryIdx = detail.rfqLink.href.indexOf('?');
    const hashIdx = detail.rfqLink.href.indexOf('#');
    const queryStr = detail.rfqLink.href.slice(queryIdx, hashIdx);
    const prefill = resolveRfqQueryPrefill(queryStr, lang);
    assert.ok(prefill && prefill.serviceKey === 'engineering-outsourcing');
  }
});

// 8. Related content links validation (services, articles, calculators, projects)
testCase('8. Related content links render allowlisted unique URLs with zero target=_blank', () => {
  const pool = createRelatedPool();
  const detail = toPublicProjectCaseStudyDetail(pool[0], 'en', {
    inspectMediaFile: okSvgInspector,
    allRecords: pool,
  });
  const html = renderToStaticMarkup(<ProjectCaseStudy detail={detail} />);

  const serviceMatches = [...html.matchAll(/href="(\/en\/services\/[^"]+\/)"/g)].map((m) => m[1]);
  assert.equal(serviceMatches.length, 3, 'primary + 2 related services without duplicates');
  assert.equal(new Set(serviceMatches).size, 3);
  for (const href of serviceMatches) {
    const slug = href.replace('/en/services/', '').replace('/', '');
    assert.ok(VALID_SERVICE_SLUGS.has(slug as never));
  }

  assert.ok(html.includes(`href="/en/knowledge/${PUBLISHED_ARTICLE.slug}/"`));
  assert.ok(html.includes('href="/en/tools/4-20ma-loop-scaling/"'));
  assert.ok(html.includes('href="/en/tools/plc-analog-scaling/"'));
  assert.ok(html.includes('href="/en/projects/synthetic-case-study-rel-02/"'));
  assert.ok(html.includes('href="/en/projects/synthetic-case-study-rel-team/"'));
  assert.ok(!/target="_blank"/i.test(html), 'Internal links must not use target="_blank"');
});

// 9. Missing media vs approved cover + additional gallery
testCase('9. Missing media falls back to CapabilityDiagram SVG with honest caption', () => {
  const noMedia = createSyntheticCaseStudyRecord('NOMEDIA', { media: [] });
  const viDetail = toPublicProjectCaseStudyDetail(noMedia, 'vi', {
    inspectMediaFile: okSvgInspector,
  });
  const viHtml = renderToStaticMarkup(<ProjectCaseStudy detail={viDetail} />);
  assert.ok(!viHtml.includes('<img '));
  assert.ok(viHtml.includes('<svg '));
  assert.ok(viHtml.includes('viewBox="0 0 480 300"'));
  assert.ok(viHtml.includes('Sơ đồ minh họa kỹ thuật'));

  const withMedia = createSyntheticCaseStudyRecord('WITHMEDIA');
  const enDetail = toPublicProjectCaseStudyDetail(withMedia, 'en', {
    inspectMediaFile: okSvgInspector,
  });
  const enHtml = renderToStaticMarkup(<ProjectCaseStudy detail={enDetail} />);
  assert.ok(enHtml.includes('src="/projects/synth-withmedia/cover.svg"'));
  assert.ok(enHtml.includes('src="/projects/synth-withmedia/detail.svg"'));
  assert.ok(enHtml.includes('Illustrative engineering visual'));
  assert.ok(enHtml.includes('loading="lazy"'));
});

// 10. Safe text escaping (XSS strings)
testCase('10. Potentially dangerous markup strings are safely HTML-escaped', () => {
  const xss = createSyntheticCaseStudyRecord('XSS', {
    title: {
      vi: '<script>alert("xss")</script> Dự án',
      en: '<script>alert("xss")</script> Project',
    },
    confidentialityLevel: 'public',
    clientDisclosure: {
      allowClientName: true,
      approvedClientName: '<img src=x onerror=alert(1)>',
    },
    background: {
      vi: '<b>Không được thực thi HTML</b>',
      en: '<b>Raw HTML must be escaped</b>',
    },
    deliverables: [
      {
        name: { vi: '<em>Bản vẽ</em>', en: '<em>Drawing</em>' },
        format: '<svg onload=alert(1)>',
      },
    ],
  });
  const detail = toPublicProjectCaseStudyDetail(xss, 'en', {
    inspectMediaFile: okSvgInspector,
  });
  const html = renderToStaticMarkup(<ProjectCaseStudy detail={detail} />);
  assert.ok(!html.includes('<script>alert("xss")</script>'));
  assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
  assert.ok(!html.includes('<b>Raw HTML must be escaped</b>'));
  assert.ok(!html.includes('<svg onload=alert(1)>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
});

// 11. Unique DOM IDs & no external URLs
testCase('11. Rendered case study has unique DOM IDs and zero external URLs', () => {
  const pool = createRelatedPool();
  const detail = toPublicProjectCaseStudyDetail(pool[0], 'vi', {
    inspectMediaFile: okSvgInspector,
    allRecords: pool,
  });
  const html = renderToStaticMarkup(<ProjectCaseStudy detail={detail} />);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'DOM/SVG IDs must be unique');

  const withoutSvgNs = html.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '');
  assert.ok(!/unsplash|https?:\/\//i.test(withoutSvgNs), 'No external URLs allowed');
});

// 12. Scoped CSS & browser-safety audit + empty PROJECT_RECORDS
testCase('12. ProjectCaseStudy source is browser-safe, CSS is scoped, and PROJECT_RECORDS stays empty', () => {
  assert.equal(PROJECT_RECORDS.length, 0);

  const compSrc = fs.readFileSync(
    path.join(process.cwd(), 'src', 'components', 'projects', 'ProjectCaseStudy.tsx'),
    'utf8'
  );
  assert.ok(!/from\s+['"][^'"]*data\/projects['"]/.test(compSrc));
  assert.ok(!/from\s+['"][^'"]*project-data['"]/.test(compSrc));
  assert.ok(!/from\s+['"][^'"]*validation['"]/.test(compSrc));
  assert.ok(!/from\s+['"][^'"]*media-inspection\.node['"]/.test(compSrc));
  assert.ok(!/from\s+['"][^'"]*knowledge\/articles['"]/.test(compSrc));
  assert.ok(!/from\s+['"]node:/.test(compSrc));
  assert.ok(!/import\s+(?!type\b)[^;]*public-view-models['"]/.test(compSrc));
  assert.ok(!/dangerouslySetInnerHTML/.test(compSrc));
  assert.ok(!/target="_blank"/i.test(compSrc));

  const css = fs.readFileSync(path.join(process.cwd(), 'src', 'project-pages.css'), 'utf8');
  const cssRules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/@import\b/.test(cssRules));
  assert.ok(!/^\s*(header|section|article|button|img|table|h1|h2|h3|h4)\s*[{,]/m.test(cssRules));
  assert.ok(css.includes('.hl-project-cs header.hl-project-cs-hero'));
  assert.ok(css.includes('max-width: 1200px;'));
  assert.ok(css.includes('max-width: 800px;'));
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
});

console.log(`PHASE12D3_CASE_STUDY_TESTS_PASSED: ${passed}/12 suites verified`);
