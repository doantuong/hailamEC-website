import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getPublishedStandaloneArticles } from '../knowledge/articles';
import type { KnowledgeArticle } from '../knowledge/types';
import { ALL_SERVICE_PAGES } from '../services/registry';
import { ALLOWED_RFQ_SERVICE_MAP, resolveRfqQueryPrefill } from '../utils/contactForm';
import {
  createNodeMediaInspector,
  inspectProjectMediaFromDisk,
} from './media-inspection.node';
import { PROJECT_RECORDS } from './project-data';
import {
  COMPANY_ROLE_LABELS,
  DISCIPLINE_LABELS,
  EXECUTION_STATUS_LABELS,
  INDUSTRY_LABELS,
  RECORD_TYPE_LABELS,
  TEAM_EXPERIENCE_DISCLOSURES,
  buildProjectCaseStudyBySlug,
  buildProjectDetailHref,
  buildProjectPortfolioCollection,
  buildProjectPortfolioHref,
  buildProjectRecordTypePresentation,
  buildProjectRfqHref,
  buildProjectServiceHref,
  isApprovedRfqIntent,
  isApprovedServiceSlug,
  isValidProjectLang,
  isValidProjectSlug,
  toPublicProjectCardViewModel,
  toPublicProjectCaseStudyDetail,
  toRelatedProjectSummary,
} from './public-view-models';
import { getRelatedProjects } from './registry';
import type { MediaFileInspection, ProjectRecord, ProjectRecordType } from './types';

let passedCount = 0;
function runCase(name: string, fn: () => void): void {
  fn();
  passedCount += 1;
  void name;
}

const PUBLISHED_ARTICLES = getPublishedStandaloneArticles();
assert.ok(PUBLISHED_ARTICLES.length > 0, 'Expected at least one published standalone article');
const SAMPLE_ARTICLE = PUBLISHED_ARTICLES[0];

const okSvgInspector = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 1024,
});

function makeSyntheticProject(overrides: Partial<ProjectRecord> = {}): ProjectRecord {
  return {
    id: 'TEST-PVM-001',
    slug: 'synthetic-scada-substation-alpha',
    title: {
      vi: 'Hệ thống PLC/SCADA trạm bơm kiểm thử Alpha',
      en: 'Synthetic Alpha Pump Station PLC/SCADA System',
    },
    summary: {
      vi: 'Hồ sơ kiểm thử tổng hợp về tích hợp đo lường và SCADA.',
      en: 'Synthetic automated test case study for I&C and SCADA integration.',
    },
    recordType: 'company_project',
    industry: 'water_wastewater',
    primaryDiscipline: 'industrial-automation',
    secondaryDisciplines: ['instrumentation-control'],
    companyRoles: ['engineering_design', 'system_integration', 'testing_commissioning'],
    executionStatus: 'completed',
    publicationStatus: 'published',
    verificationStatus: 'evidence_reviewed',
    confidentialityLevel: 'public',
    ownerApproval: {
      approved: true,
      approvedDate: '2026-02-01',
      scopeNote: 'INTERNAL-APPROVAL-NOTE-DO-NOT-EXPOSE',
    },
    approvedLocation: {
      vi: 'Khu công nghiệp kiểm thử A',
      en: 'Synthetic Industrial Zone A',
    },
    approvedPeriod: {
      year: 2025,
      endYear: 2026,
    },
    clientDisclosure: {
      allowClientName: true,
      approvedClientName: 'Synthetic Approved Utility Co.',
      anonymizedDescriptor: {
        vi: 'Nhà máy xử lý nước công nghiệp',
        en: 'Industrial water treatment plant',
      },
    },
    background: {
      vi: 'Bối cảnh nâng cấp điều khiển trạm bơm.',
      en: 'Background context for pump station control modernization.',
    },
    challenge: {
      vi: 'Yêu cầu đồng bộ tín hiệu 4-20mA và truyền thông dự phòng.',
      en: 'Requirement to synchronize 4-20mA signals with redundant telemetry.',
    },
    scopeOfWork: {
      vi: 'Thiết kế tủ PLC, lập trình SCADA và kiểm tra vòng đo.',
      en: 'PLC panel engineering, SCADA programming, and loop testing.',
    },
    technicalSolution: {
      vi: 'Kiến trúc PLC dự phòng kết hợp Modbus TCP/IP.',
      en: 'Redundant PLC architecture with Modbus TCP/IP communications.',
    },
    equipmentAndTechnologies: ['PLC S7-1500', 'Modbus TCP/IP', '4-20mA HART'],
    deliverables: [
      {
        name: { vi: 'Sơ đồ vòng điều khiển', en: 'Loop Diagram Package' },
        format: 'PDF / DWG',
        quantityNote: '24 loops',
      },
    ],
    testingAndCommissioning: {
      vi: 'Kiểm tra FAT tại xưởng và SAT tại trạm.',
      en: 'Workshop FAT and site SAT verification.',
    },
    verifiedResults: [
      {
        statement: {
          vi: 'Hoàn tất kiểm tra 100% điểm I/O theo biên bản FAT/SAT.',
          en: 'Verified 100% of I/O points under approved FAT/SAT protocol.',
        },
        basisNote: {
          vi: 'Biên bản nghiệm thu kỹ thuật giả lập.',
          en: 'Synthetic acceptance test checklist.',
        },
      },
    ],
    primaryService: 'industrial-automation',
    relatedServices: ['instrumentation-control', 'commissioning-troubleshooting'],
    relatedArticleSlugs: [SAMPLE_ARTICLE.slug],
    relatedCalculators: ['plc-analog-scaling', '4-20ma-loop-scaling'],
    rfqIntent: 'quote',
    media: [
      {
        id: 'cover-diagram',
        src: '/projects/synthetic-alpha/cover.svg',
        alt: {
          vi: 'Sơ đồ kiến trúc SCADA kiểm thử',
          en: 'Synthetic SCADA architecture diagram',
        },
        caption: {
          vi: 'Sơ đồ minh họa hệ thống',
          en: 'Illustrative system diagram',
        },
        mediaType: 'technical_illustration',
        isCover: true,
        approvalStatus: 'approved',
        isIllustrative: true,
        width: 1200,
        height: 750,
        rightsNote: 'INTERNAL-RIGHTS-MEMO-DO-NOT-EXPOSE',
      },
    ],
    featured: true,
    sortOrder: 10,
    seoTitle: {
      vi: 'Case Study Alpha SCADA | HAILAM E&C',
      en: 'Alpha SCADA Case Study | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Mô tả SEO tiếng Việt cho case study kiểm thử.',
      en: 'English SEO description for synthetic case study.',
    },
    ...overrides,
  };
}

// 1. Empty dataset behavior
runCase('1. Empty production dataset yields empty collection and null detail', () => {
  assert.equal(PROJECT_RECORDS.length, 0);

  for (const lang of ['vi', 'en'] as const) {
    const collection = buildProjectPortfolioCollection(lang);
    assert.equal(collection.lang, lang);
    assert.equal(collection.totalCount, 0);
    assert.equal(collection.isEmpty, true);
    assert.deepEqual(collection.items, []);
    assert.deepEqual(collection.featuredItems, []);
    assert.deepEqual(collection.availableDisciplines, []);
    assert.deepEqual(collection.availableIndustries, []);
    assert.deepEqual(collection.availableRecordTypes, []);
    assert.equal(collection.hasTeamExperienceItems, false);
    assert.equal(collection.hasEquipmentSupplyItems, false);
    assert.equal(collection.seo.indexable, false);
    assert.equal(collection.portfolioHref, `/${lang}/projects/`);
  }

  assert.equal(buildProjectCaseStudyBySlug('synthetic-scada-substation-alpha', 'vi'), null);
  assert.equal(buildProjectCaseStudyBySlug('synthetic-scada-substation-alpha', 'en'), null);
});

const APPROVED_PAIR = [
  makeSyntheticProject(),
  makeSyntheticProject({
    id: 'TEST-PVM-002',
    slug: 'synthetic-instrument-package-beta',
    title: {
      vi: 'Hồ sơ kỹ thuật I&C Beta',
      en: 'Synthetic Beta I&C Deliverable Package',
    },
    recordType: 'engineering_deliverable',
    primaryDiscipline: 'engineering-outsourcing',
    secondaryDisciplines: [],
    companyRoles: ['engineering_subcontractor'],
    executionStatus: 'delivered',
    primaryService: 'engineering-outsourcing',
    relatedServices: ['instrumentation-control'],
    rfqIntent: 'sample',
    media: [],
    featured: false,
    sortOrder: 20,
  }),
];

// 2. Valid approved bilingual project
runCase('2. Valid approved bilingual project', () => {
  const opts = { inspectMediaFile: okSvgInspector };
  const colVi = buildProjectPortfolioCollection('vi', APPROVED_PAIR, opts);
  assert.equal(colVi.totalCount, 2);
  assert.equal(colVi.isEmpty, false);
  assert.equal(colVi.seo.indexable, true);
  assert.deepEqual(
    colVi.featuredItems.map((item) => item.id),
    ['TEST-PVM-001']
  );
  assert.equal(colVi.items[1].isSubcontractedWork, true);

  const detailVi = buildProjectCaseStudyBySlug(APPROVED_PAIR[0].slug, 'vi', APPROVED_PAIR, opts);
  assert.ok(detailVi);
  assert.equal(detailVi.client.isClientNameDisclosed, true);
  assert.equal(detailVi.client.displayLabel, 'Synthetic Approved Utility Co.');
  assert.equal(detailVi.relatedProjects.length, 1);
  assert.equal(detailVi.relatedProjects[0].id, 'TEST-PVM-002');
  assert.equal(detailVi.relatedCalculators.length, 2);
  assert.equal(detailVi.relatedArticles[0].href, `/vi/knowledge/${SAMPLE_ARTICLE.slug}/`);
});

// 3. Vietnamese and English model parity
runCase('3. Vietnamese and English model parity', () => {
  const opts = { inspectMediaFile: okSvgInspector };
  const colVi = buildProjectPortfolioCollection('vi', APPROVED_PAIR, opts);
  const colEn = buildProjectPortfolioCollection('en', APPROVED_PAIR, opts);

  assert.equal(colVi.totalCount, colEn.totalCount);
  assert.deepEqual(
    colVi.items.map((item) => item.id),
    colEn.items.map((item) => item.id)
  );
  assert.equal(colVi.items[0].href, '/vi/projects/synthetic-scada-substation-alpha/');
  assert.equal(colEn.items[0].href, '/en/projects/synthetic-scada-substation-alpha/');
  assert.equal(colVi.items[1].isSubcontractedWork, colEn.items[1].isSubcontractedWork);

  const detailVi = buildProjectCaseStudyBySlug(APPROVED_PAIR[0].slug, 'vi', APPROVED_PAIR, opts);
  const detailEn = buildProjectCaseStudyBySlug(APPROVED_PAIR[0].slug, 'en', APPROVED_PAIR, opts);
  assert.ok(detailVi);
  assert.ok(detailEn);

  assert.equal(detailVi.href, '/vi/projects/synthetic-scada-substation-alpha/');
  assert.equal(detailVi.alternateHref, '/en/projects/synthetic-scada-substation-alpha/');
  assert.equal(detailEn.href, '/en/projects/synthetic-scada-substation-alpha/');
  assert.equal(detailEn.alternateHref, '/vi/projects/synthetic-scada-substation-alpha/');
  assert.equal(detailVi.title, APPROVED_PAIR[0].title.vi);
  assert.equal(detailEn.title, APPROVED_PAIR[0].title.en);
  assert.equal(detailVi.location, APPROVED_PAIR[0].approvedLocation?.vi);
  assert.equal(detailEn.location, APPROVED_PAIR[0].approvedLocation?.en);
  assert.equal(detailVi.periodLabel, '2025–2026');
  assert.equal(detailEn.periodLabel, '2025–2026');
  assert.equal(detailEn.relatedProjects[0].id, detailVi.relatedProjects[0].id);
  assert.equal(detailEn.relatedCalculators.length, detailVi.relatedCalculators.length);
  assert.equal(detailEn.relatedArticles[0].href, `/en/knowledge/${SAMPLE_ARTICLE.slug}/`);
});

function assertRejectedCandidate(candidate: ProjectRecord, label: string): void {
  const opts = { inspectMediaFile: okSvgInspector };
  const validPeer = makeSyntheticProject({ id: 'OK-PEER', slug: 'ok-peer' });
  const pool = [candidate, validPeer];

  const collection = buildProjectPortfolioCollection('vi', pool, opts);
  assert.deepEqual(
    collection.items.map((item) => item.id),
    ['OK-PEER'],
    `Expected collection to exclude ${label}`
  );
  assert.equal(
    buildProjectCaseStudyBySlug(candidate.slug, 'vi', pool, opts),
    null,
    `Expected lookup to return null for ${label}`
  );
  assert.throws(
    () => toPublicProjectCardViewModel(candidate, 'vi', opts),
    `Expected card view model to reject ${label}`
  );
  assert.throws(
    () => toPublicProjectCaseStudyDetail(candidate, 'vi', opts),
    `Expected detail view model to reject ${label}`
  );
  assert.throws(
    () => toRelatedProjectSummary(candidate, 'vi', opts),
    `Expected related summary to reject ${label}`
  );
}

// 4. Draft rejection
runCase('4. Rejects draft records', () => {
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-DRAFT', slug: 'rej-draft', publicationStatus: 'draft' }),
    'draft'
  );
});

// 5. Ready-for-review rejection
runCase('5. Rejects ready_for_review records', () => {
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-REV', slug: 'rej-rev', publicationStatus: 'ready_for_review' }),
    'ready_for_review'
  );
});

// 6. Archived rejection
runCase('6. Rejects archived records', () => {
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-ARCH', slug: 'rej-arch', publicationStatus: 'archived' }),
    'archived'
  );
});

// 7. Unverified rejection
runCase('7. Rejects unverified records', () => {
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-UNV', slug: 'rej-unv', verificationStatus: 'unverified' }),
    'unverified'
  );
});

// 8. Missing owner approval rejection
runCase('8. Rejects records without owner approval', () => {
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-NOAPP', slug: 'rej-noapp', ownerApproval: { approved: false } }),
    'ownerApproval=false'
  );
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-MISAPP', slug: 'rej-misapp', ownerApproval: undefined as never }),
    'missing ownerApproval'
  );
});

// 9. Internal-only rejection
runCase('9. Rejects internal_only records', () => {
  assertRejectedCandidate(
    makeSyntheticProject({ id: 'REJ-INT', slug: 'rej-int', confidentialityLevel: 'internal_only' }),
    'internal_only'
  );
});

// 10. Duplicate ID and slug rejection using full collection context
runCase('10. Rejects every conflicting duplicate ID or slug record across collection', () => {
  const opts = { inspectMediaFile: okSvgInspector };
  const dupIdA = makeSyntheticProject({ id: 'DUP-01', slug: 'unique-slug-a' });
  const dupIdB = makeSyntheticProject({ id: 'DUP-01', slug: 'unique-slug-b', publicationStatus: 'draft' });
  const dupSlugA = makeSyntheticProject({ id: 'UNQ-01', slug: 'shared-slug' });
  const dupSlugB = makeSyntheticProject({ id: 'UNQ-02', slug: 'shared-slug' });
  const clean = makeSyntheticProject({ id: 'CLEAN-01', slug: 'clean-unique-project' });

  const pool = [dupIdA, dupIdB, dupSlugA, dupSlugB, clean];
  const col = buildProjectPortfolioCollection('en', pool, opts);

  assert.deepEqual(
    col.items.map((item) => item.id),
    ['CLEAN-01']
  );
  assert.equal(buildProjectCaseStudyBySlug('unique-slug-a', 'en', pool, opts), null);
  assert.equal(buildProjectCaseStudyBySlug('shared-slug', 'en', pool, opts), null);
  assert.equal(buildProjectCaseStudyBySlug('clean-unique-project', 'en', pool, opts)?.id, 'CLEAN-01');

  assert.throws(() =>
    toPublicProjectCaseStudyDetail(dupIdA, 'en', { ...opts, allRecords: pool })
  );
  assert.throws(() =>
    toPublicProjectCaseStudyDetail(dupSlugA, 'en', { ...opts, allRecords: pool })
  );
});

// 11. Anonymized client disclosure
runCase('11. Enforces anonymized and non-disclosed client handling', () => {
  const opts = { inspectMediaFile: okSvgInspector };

  const anonymizedWithDesc = makeSyntheticProject({
    id: 'ANON-01',
    slug: 'anon-with-descriptor',
    confidentialityLevel: 'anonymized',
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: {
        vi: 'Nhà máy chế biến thực phẩm tại miền Nam',
        en: 'Food processing plant in Southern Vietnam',
      },
    },
  });

  const detailVi = toPublicProjectCaseStudyDetail(anonymizedWithDesc, 'vi', opts);
  const detailEn = toPublicProjectCaseStudyDetail(anonymizedWithDesc, 'en', opts);
  assert.equal(detailVi.client.isClientNameDisclosed, false);
  assert.equal(detailVi.client.displayLabel, 'Nhà máy chế biến thực phẩm tại miền Nam');
  assert.equal(detailEn.client.isClientNameDisclosed, false);
  assert.equal(detailEn.client.displayLabel, 'Food processing plant in Southern Vietnam');

  const cardVi = toPublicProjectCardViewModel(anonymizedWithDesc, 'vi', opts);
  assert.equal(cardVi.isClientNameDisclosed, false);
  assert.equal(cardVi.clientDisplayLabel, 'Nhà máy chế biến thực phẩm tại miền Nam');

  const publicHiddenName = makeSyntheticProject({
    id: 'PUB-NO-NAME',
    slug: 'public-no-client-name',
    confidentialityLevel: 'public',
    clientDisclosure: { allowClientName: false },
  });
  const detailHidden = toPublicProjectCaseStudyDetail(publicHiddenName, 'en', opts);
  assert.equal(detailHidden.client.isClientNameDisclosed, false);
  assert.equal(detailHidden.client.displayLabel, undefined);

  // Leaked approvedClientName when allowClientName=false or anonymized is strictly rejected
  assert.throws(() =>
    toPublicProjectCaseStudyDetail(
      makeSyntheticProject({
        confidentialityLevel: 'anonymized',
        clientDisclosure: { allowClientName: false, approvedClientName: 'Leaked Corp' },
      }),
      'vi',
      opts
    )
  );
});

// 12. Team experience disclosure & 5 record type distinctions
runCase('12. Preserves all five record type distinctions and explicit team_experience disclosure', () => {
  const opts = { inspectMediaFile: okSvgInspector };

  const allTypes: ProjectRecordType[] = [
    'company_project',
    'engineering_deliverable',
    'equipment_supply',
    'commissioning_troubleshooting',
    'team_experience',
  ];
  for (const type of allTypes) {
    assert.ok(RECORD_TYPE_LABELS[type].vi.length > 0);
    assert.ok(RECORD_TYPE_LABELS[type].en.length > 0);
  }
  assert.ok(COMPANY_ROLE_LABELS.engineering_subcontractor.vi.length > 0);
  assert.ok(DISCIPLINE_LABELS['equipment-supply'].en.length > 0);
  assert.ok(INDUSTRY_LABELS.manufacturing.vi.length > 0);
  assert.ok(EXECUTION_STATUS_LABELS.completed.en.length > 0);

  const teamExp = makeSyntheticProject({
    id: 'TEAM-01',
    slug: 'team-experience-reference',
    recordType: 'team_experience',
    companyRoles: ['previous_team_experience'],
    executionStatus: 'engineering_reference',
    confidentialityLevel: 'anonymized',
    clientDisclosure: { allowClientName: false },
  });

  const presVi = buildProjectRecordTypePresentation(teamExp, 'vi');
  const presEn = buildProjectRecordTypePresentation(teamExp, 'en');
  assert.equal(presVi.isTeamExperience, true);
  assert.equal(presVi.isCompanyContracted, false);
  assert.equal(presVi.disclosure, TEAM_EXPERIENCE_DISCLOSURES.vi);
  assert.equal(presEn.disclosure, TEAM_EXPERIENCE_DISCLOSURES.en);
  assert.match(TEAM_EXPERIENCE_DISCLOSURES.vi, /không phải hợp đồng do HAILAM E&C/i);
  assert.match(TEAM_EXPERIENCE_DISCLOSURES.en, /not a contract delivered or signed by HAILAM E&C/i);

  const cardVi = toPublicProjectCardViewModel(teamExp, 'vi', opts);
  const detailEn = toPublicProjectCaseStudyDetail(teamExp, 'en', opts);
  assert.equal(cardVi.isTeamExperience, true);
  assert.equal(cardVi.isCompanyContracted, false);
  assert.equal(cardVi.teamExperienceDisclosure, TEAM_EXPERIENCE_DISCLOSURES.vi);
  assert.equal(detailEn.recordTypePresentation.isTeamExperience, true);
  assert.equal(detailEn.recordTypePresentation.isCompanyContracted, false);
  assert.equal(detailEn.recordTypePresentation.disclosure, TEAM_EXPERIENCE_DISCLOSURES.en);

  // Company project must NOT carry team experience disclosure
  const companyCard = toPublicProjectCardViewModel(makeSyntheticProject(), 'en', opts);
  assert.equal(companyCard.isCompanyContracted, true);
  assert.equal(companyCard.isTeamExperience, false);
  assert.equal(companyCard.teamExperienceDisclosure, undefined);
});

// 13. Equipment supply classification (no 7th service landing page)
runCase('13. Classifies equipment_supply properly without creating a 7th service route', () => {
  const opts = { inspectMediaFile: okSvgInspector };
  assert.equal(isApprovedServiceSlug('equipment-supply'), false);
  assert.equal(buildProjectServiceHref('equipment-supply', 'vi'), null);
  assert.equal(buildProjectServiceHref('equipment-supply', 'en'), null);
  assert.equal(buildProjectRfqHref('equipment-supply', 'quote', 'vi'), null);

  const eqSupply = makeSyntheticProject({
    id: 'EQ-01',
    slug: 'equipment-supply-transmitter-package',
    recordType: 'equipment_supply',
    primaryDiscipline: 'equipment-supply',
    secondaryDisciplines: [],
    companyRoles: ['equipment_supply'],
    executionStatus: 'delivered',
    primaryService: 'instrumentation-control',
    relatedServices: [],
    rfqIntent: 'quote',
  });

  const detailVi = toPublicProjectCaseStudyDetail(eqSupply, 'vi', opts);
  const cardEn = toPublicProjectCardViewModel(eqSupply, 'en', opts);

  assert.equal(detailVi.primaryDiscipline, 'equipment-supply');
  assert.equal(detailVi.recordTypePresentation.isEquipmentSupply, true);
  assert.equal(detailVi.recordTypePresentation.isCompanyContracted, false);
  assert.equal(detailVi.primaryService?.href, '/vi/services/instrumentation-control/');
  assert.equal(detailVi.rfqLink?.href, '/vi/?service=instrumentation-control&intent=quote#contact');
  assert.equal(cardEn.isEquipmentSupply, true);

  // Even without primaryService, equipment-supply never generates /services/equipment-supply/
  const eqNoService = makeSyntheticProject({
    id: 'EQ-02',
    slug: 'equipment-supply-standalone',
    recordType: 'equipment_supply',
    primaryDiscipline: 'equipment-supply',
    secondaryDisciplines: [],
    companyRoles: ['equipment_supply'],
    executionStatus: 'delivered',
    primaryService: undefined,
    relatedServices: [],
    rfqIntent: undefined,
    media: [],
  });
  const detailNoSvc = toPublicProjectCaseStudyDetail(eqNoService, 'en');
  assert.equal(detailNoSvc.primaryService, undefined);
  assert.deepEqual(detailNoSvc.relatedServices, []);
  assert.equal(detailNoSvc.rfqLink, undefined);
});

// 14. Missing optional information
runCase('14. Omits unavailable optional fields cleanly without fabricating data', () => {
  const minimal = makeSyntheticProject({
    id: 'MIN-01',
    slug: 'minimal-approved-record',
    secondaryDisciplines: undefined,
    approvedLocation: undefined,
    approvedPeriod: undefined,
    clientDisclosure: { allowClientName: false },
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
    featured: undefined,
    sortOrder: undefined,
  });

  const card = toPublicProjectCardViewModel(minimal, 'vi');
  assert.equal(card.location, undefined);
  assert.equal(card.periodLabel, undefined);
  assert.equal(card.coverImage, undefined);
  assert.equal(card.clientDisplayLabel, undefined);
  assert.equal(card.technologies, undefined);
  assert.equal(card.primaryServiceLink, undefined);
  assert.equal(card.rfqLink, undefined);
  assert.equal(card.featured, false);

  const detail = toPublicProjectCaseStudyDetail(minimal, 'en');
  assert.equal(detail.location, undefined);
  assert.equal(detail.periodLabel, undefined);
  assert.equal(detail.periodYear, undefined);
  assert.equal(detail.background, undefined);
  assert.equal(detail.challenge, undefined);
  assert.equal(detail.technicalSolution, undefined);
  assert.equal(detail.technologies, undefined);
  assert.equal(detail.deliverables, undefined);
  assert.equal(detail.testingAndCommissioning, undefined);
  assert.equal(detail.verifiedResults, undefined);
  assert.deepEqual(detail.media, []);
  assert.equal(detail.coverImage, undefined);
  assert.equal(detail.primaryService, undefined);
  assert.deepEqual(detail.relatedServices, []);
  assert.deepEqual(detail.relatedArticles, []);
  assert.deepEqual(detail.relatedCalculators, []);
  assert.equal(detail.rfqLink, undefined);
  assert.deepEqual(detail.relatedProjects, []);
});

// 15. Invalid or unapproved media rejection + real Node media inspector boundary
runCase('15. Rejects unapproved, missing, or corrupted media and verifies disk boundary', () => {
  // Missing inspector when media is referenced
  const withMedia = makeSyntheticProject();
  assert.throws(() => toPublicProjectCardViewModel(withMedia, 'vi'), /MEDIA_INSPECTOR_REQUIRED/);
  assert.throws(() => toPublicProjectCaseStudyDetail(withMedia, 'vi'), /MEDIA_INSPECTOR_REQUIRED/);
  assert.equal(buildProjectPortfolioCollection('vi', [withMedia]).totalCount, 0);

  // Real corrupted file on disk (public/projects/plc-scada.jpg) is blocked
  const withCorruptDisk = makeSyntheticProject({
    media: [
      {
        ...withMedia.media[0],
        src: '/projects/plc-scada.jpg',
        mediaType: 'project_photo',
        isIllustrative: false,
      },
    ],
  });
  assert.throws(
    () =>
      toPublicProjectCaseStudyDetail(withCorruptDisk, 'vi', {
        inspectMediaFile: inspectProjectMediaFromDisk,
      }),
    /MEDIA_FILE_CORRUPTED/
  );

  // Pending / rejected media rejected
  for (const status of ['pending', 'rejected'] as const) {
    assert.throws(
      () =>
        toPublicProjectCaseStudyDetail(
          makeSyntheticProject({
            media: [{ ...withMedia.media[0], approvalStatus: status }],
          }),
          'vi',
          { inspectMediaFile: okSvgInspector }
        ),
      /MEDIA_NOT_APPROVED/
    );
  }

  // Real valid SVG via temp directory + createNodeMediaInspector passes
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hailam-p12d1-'));
  try {
    const projectImgDir = path.join(tempRoot, 'projects', 'synthetic-alpha');
    fs.mkdirSync(projectImgDir, { recursive: true });
    fs.writeFileSync(
      path.join(projectImgDir, 'cover.svg'),
      '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><rect width="12" height="12"/></svg>',
      'utf8'
    );
    const tempInspector = createNodeMediaInspector(tempRoot);
    const detail = toPublicProjectCaseStudyDetail(withMedia, 'vi', {
      inspectMediaFile: tempInspector,
    });
    assert.equal(detail.media.length, 1);
    assert.equal(detail.media[0].src, '/projects/synthetic-alpha/cover.svg');
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

// 16. Related published article filtering
runCase('16. Excludes ready_for_review, draft, archived, and homepage_anchor articles from relatedArticles', () => {
  const readyForReviewArticle: KnowledgeArticle = {
    ...SAMPLE_ARTICLE,
    id: 'synthetic-review-art',
    slug: 'synthetic-ready-for-review-video',
    publicationStatus: 'ready_for_review',
  };
  const draftArticle: KnowledgeArticle = {
    ...SAMPLE_ARTICLE,
    id: 'synthetic-draft-art',
    slug: 'synthetic-draft-article',
    publicationStatus: 'draft',
  };
  const anchorArticle: KnowledgeArticle = {
    ...SAMPLE_ARTICLE,
    id: 'synthetic-anchor-art',
    slug: 'synthetic-homepage-anchor',
    publicationStatus: 'homepage_anchor',
  };
  const mixedPool: KnowledgeArticle[] = [
    SAMPLE_ARTICLE,
    readyForReviewArticle,
    draftArticle,
    anchorArticle,
  ];

  // Record referencing an unpublished article is blocked by validation/eligibility
  assert.throws(
    () =>
      toPublicProjectCaseStudyDetail(
        makeSyntheticProject({
          relatedArticleSlugs: [readyForReviewArticle.slug],
        }),
        'vi',
        {
          inspectMediaFile: okSvgInspector,
          publishedArticlesPool: mixedPool,
        }
      ),
    /INVALID_ARTICLE_REFERENCE/
  );

  // Even if validPublishedArticleSlugs override were tainted, public mapper filters strictly by isStandalonePublishedArticle
  const taintedDetail = toPublicProjectCaseStudyDetail(
    makeSyntheticProject({
      relatedArticleSlugs: [
        SAMPLE_ARTICLE.slug,
        readyForReviewArticle.slug,
        draftArticle.slug,
        anchorArticle.slug,
      ],
    }),
    'en',
    {
      inspectMediaFile: okSvgInspector,
      publishedArticlesPool: mixedPool,
      validPublishedArticleSlugs: new Set(mixedPool.map((a) => a.slug)),
    }
  );
  assert.deepEqual(
    taintedDetail.relatedArticles.map((a) => a.slug),
    [SAMPLE_ARTICLE.slug]
  );
});

// 17. Service and RFQ URL correctness across all canonical services and intents
runCase('17. Produces valid service and RFQ URLs matching existing contactForm prefill allowlist', () => {
  for (const svc of ALL_SERVICE_PAGES) {
    assert.equal(isApprovedServiceSlug(svc.slug), true);
    assert.ok(Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, svc.slug));
    for (const lang of ['vi', 'en'] as const) {
      assert.equal(buildProjectServiceHref(svc.slug, lang), `/${lang}/services/${svc.slug}/`);
      for (const intent of ['quote', 'sample', 'consultation'] as const) {
        const rfqHref = buildProjectRfqHref(svc.slug, intent, lang);
        assert.equal(rfqHref, `/${lang}/?service=${svc.slug}&intent=${intent}#contact`);
        const query = rfqHref!.slice(rfqHref!.indexOf('?'), rfqHref!.indexOf('#'));
        const prefill = resolveRfqQueryPrefill(query, lang);
        assert.ok(prefill, `Expected resolveRfqQueryPrefill to accept ${query}`);
        assert.equal(prefill.serviceKey, svc.slug);
        assert.equal(prefill.intent, intent);
      }
    }
  }
});

// 18. Confidential metadata exclusion
runCase('18. Excludes all governance, internal note, media rights, and unallowlisted fields', () => {
  const dirtyRecord = {
    ...makeSyntheticProject({
      confidentialityLevel: 'anonymized',
      clientDisclosure: {
        allowClientName: false,
        anonymizedDescriptor: { vi: 'Nhà máy công nghiệp', en: 'Industrial plant' },
      },
    }),
    confidentialNotes: 'SECRET-CONTRACT-NUMBER-999',
    internalEvidence: 'SECRET-INVOICE-PATH',
    internalScopeNotes: 'SECRET-MARGIN-INFO',
    internalDocuments: ['secret-nda.pdf'],
  } as unknown as ProjectRecord;

  const opts = { inspectMediaFile: okSvgInspector };
  const card = toPublicProjectCardViewModel(dirtyRecord, 'vi', opts);
  const detail = toPublicProjectCaseStudyDetail(dirtyRecord, 'vi', opts);
  const related = toRelatedProjectSummary(dirtyRecord, 'vi', opts);
  const collection = buildProjectPortfolioCollection('vi', [dirtyRecord], opts);

  const forbiddenKeys = [
    'ownerApproval',
    'approvedDate',
    'scopeNote',
    'verificationStatus',
    'publicationStatus',
    'rightsNote',
    'approvalStatus',
    'clientDisclosure',
    'approvedClientName',
    'sortOrder',
    'confidentialNotes',
    'internalEvidence',
    'internalScopeNotes',
    'internalDocuments',
  ];

  const serializedOutputs = JSON.stringify({ card, detail, related, collection });
  for (const key of forbiddenKeys) {
    assert.equal(
      serializedOutputs.includes(`"${key}"`),
      false,
      `Forbidden key "${key}" leaked into public view model output`
    );
  }
  assert.equal(serializedOutputs.includes('INTERNAL-APPROVAL-NOTE-DO-NOT-EXPOSE'), false);
  assert.equal(serializedOutputs.includes('INTERNAL-RIGHTS-MEMO-DO-NOT-EXPOSE'), false);
  assert.equal(serializedOutputs.includes('SECRET-CONTRACT-NUMBER-999'), false);
  assert.equal(serializedOutputs.includes('SECRET-INVOICE-PATH'), false);
  assert.equal(serializedOutputs.includes('SECRET-MARGIN-INFO'), false);
  assert.equal(serializedOutputs.includes('secret-nda.pdf'), false);
});

// 19. Invalid language and slug handling
runCase('19. Rejects invalid languages, malformed slugs, and unsupported service/RFQ params', () => {
  assert.equal(isValidProjectLang('vi'), true);
  assert.equal(isValidProjectLang('en'), true);
  assert.equal(isValidProjectLang('fr'), false);
  assert.equal(isValidProjectLang(''), false);

  assert.equal(isValidProjectSlug('valid-project-01'), true);
  assert.equal(isValidProjectSlug('../etc/passwd'), false);
  assert.equal(isValidProjectSlug('Bad_Slug'), false);
  assert.equal(isValidProjectSlug('has/slash'), false);
  assert.equal(isValidProjectSlug(''), false);

  assert.equal(isApprovedRfqIntent('quote'), true);
  assert.equal(isApprovedRfqIntent('free_gift'), false);

  assert.throws(() => buildProjectPortfolioHref('fr' as never));
  assert.throws(() => buildProjectDetailHref('../escape', 'vi'));
  assert.throws(() => buildProjectDetailHref('valid-slug', 'de' as never));
  assert.throws(() => buildProjectPortfolioCollection('jp' as never));
  assert.throws(() => toPublicProjectCardViewModel(makeSyntheticProject({ media: [] }), 'es' as never));

  assert.equal(buildProjectServiceHref('nonexistent-service', 'vi'), null);
  assert.equal(buildProjectRfqHref('instrumentation-control', 'invalid' as never, 'vi'), null);
  assert.equal(buildProjectCaseStudyBySlug('../bad-slug', 'vi', [makeSyntheticProject({ media: [] })]), null);
});

// 20. No legacy project imports & browser-safe isolation
runCase('20. Contains zero legacy project imports and zero Node-only imports in public-view-models.ts', () => {
  const sourcePath = path.resolve(import.meta.dirname, 'public-view-models.ts');
  const source = fs.readFileSync(sourcePath, 'utf-8');

  assert.equal(source.includes('data/projects'), false);
  assert.equal(source.includes('case-study'), false);
  assert.equal(source.includes('unsplash.com'), false);
  assert.equal(source.includes('media-inspection.node'), false);
  assert.equal(/['"]node:/.test(source), false);

  const legacyIds = [
    'plc-scada-system',
    'wqms-cems-monitoring',
    'electrical-cabinet-design',
    'bms-remote-engineering',
  ];
  for (const legacyId of legacyIds) {
    assert.equal(source.includes(legacyId), false);
    assert.equal(buildProjectCaseStudyBySlug(legacyId, 'vi'), null);
  }

  // Also ensure getRelatedProjects behaves identically with empty PROJECT_RECORDS
  assert.equal(getRelatedProjects(makeSyntheticProject({ media: [] }), PROJECT_RECORDS).length, 0);
});

console.log(`PHASE12D1_PUBLIC_VIEW_MODELS_TESTS_PASSED: ${passedCount}/${passedCount} test suites verified`);
