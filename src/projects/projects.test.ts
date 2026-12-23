import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getPublishedStandaloneArticles } from '../knowledge/articles';
import {
  createNodeMediaInspector,
  inspectProjectMediaFromDisk,
} from './media-inspection.node';
import { PROJECT_RECORDS } from './project-data';
import {
  evaluatePublicationEligibility,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectsByDiscipline,
  getProjectsByIndustry,
  getProjectsByRecordType,
  getProjectsByService,
  getPublishedProjects,
  getRelatedProjects,
  isCompanyProjectRecord,
  toProjectCardSummary,
  validateProjectCollection,
  validateProjectRecord,
} from './registry';
import type { MediaFileInspection, ProjectRecord } from './types';

// Clearly synthetic, non-production test fixtures only (never exported or shipped).
const PUBLISHED_ARTICLE_SLUGS = new Set(getPublishedStandaloneArticles().map((a) => a.slug));
const SAMPLE_PUBLISHED_ARTICLE = [...PUBLISHED_ARTICLE_SLUGS][0];
assert.ok(SAMPLE_PUBLISHED_ARTICLE, 'Expected at least one published standalone article');

let passedCount = 0;
function runCase(name: string, fn: () => void): void {
  fn();
  passedCount += 1;
  void name;
}

function makeValidFixture(overrides: Partial<ProjectRecord> = {}): ProjectRecord {
  return {
    id: 'TEST-PRJ-001',
    slug: 'synthetic-test-record-alpha',
    title: {
      vi: 'Bản ghi kiểm thử tổng hợp Alpha',
      en: 'Synthetic Test Record Alpha',
    },
    summary: {
      vi: 'Mô tả ngắn gọn dùng riêng cho kiểm thử tự động.',
      en: 'Concise synthetic description strictly for automated tests.',
    },
    recordType: 'company_project',
    industry: 'manufacturing',
    primaryDiscipline: 'instrumentation-control',
    secondaryDisciplines: ['industrial-automation'],
    companyRoles: ['system_integration', 'testing_commissioning'],
    executionStatus: 'completed',
    publicationStatus: 'published',
    verificationStatus: 'evidence_reviewed',
    confidentialityLevel: 'public',
    ownerApproval: {
      approved: true,
      approvedDate: '2026-01-01',
      scopeNote: 'Synthetic test approval',
    },
    approvedLocation: { vi: 'Khu vực kiểm thử', en: 'Test Region' },
    approvedPeriod: { year: 2025 },
    clientDisclosure: {
      allowClientName: false,
    },
    scopeOfWork: {
      vi: 'Phạm vi kiểm thử tổng hợp.',
      en: 'Synthetic test scope of work.',
    },
    primaryService: 'instrumentation-control',
    relatedServices: ['industrial-automation'],
    relatedArticleSlugs: [SAMPLE_PUBLISHED_ARTICLE],
    relatedCalculators: ['4-20ma-loop-scaling'],
    rfqIntent: 'consultation',
    media: [
      {
        id: 'media-cover',
        src: '/projects/synthetic-alpha/cover.svg',
        alt: {
          vi: 'Sơ đồ minh họa kỹ thuật kiểm thử',
          en: 'Synthetic technical diagram illustration',
        },
        mediaType: 'technical_illustration',
        isCover: true,
        approvalStatus: 'approved',
        isIllustrative: true,
        width: 1200,
        height: 750,
      },
    ],
    featured: true,
    sortOrder: 10,
    seoTitle: {
      vi: 'Kiểm thử Alpha | HAILAM E&C',
      en: 'Test Alpha | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Mô tả SEO kiểm thử tiếng Việt.',
      en: 'Synthetic English SEO description.',
    },
    ...overrides,
  };
}

const okSvgInspector = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 1024,
});

function hasErrorCode(result: { errors: Array<{ code: string }> }, code: string): boolean {
  return result.errors.some((e) => e.code === code);
}

function hasReasonCode(result: { reasons: Array<{ code: string }> }, code: string): boolean {
  return result.reasons.some((e) => e.code === code);
}

// =========================================================================
// A. BASELINE PHASE 12B SCENARIOS (PRESERVED)
// =========================================================================

runCase('empty production registry', () => {
  assert.equal(PROJECT_RECORDS.length, 0, 'Production registry must initialize empty');
  assert.equal(getPublishedProjects().length, 0);
  assert.equal(getFeaturedProjects().length, 0);
  assert.equal(getProjectBySlug('any-slug'), undefined);
  assert.equal(validateProjectCollection(PROJECT_RECORDS).valid, true);
  assert.deepEqual(getProjectsByService('engineering-outsourcing'), []);
  assert.deepEqual(getProjectsByDiscipline('industrial-automation'), []);
  assert.deepEqual(getProjectsByIndustry('manufacturing'), []);
  assert.deepEqual(getProjectsByRecordType('company_project'), []);
});

const valid = makeValidFixture();

runCase('valid approved public record', () => {
  assert.equal(validateProjectRecord(valid, { inspectMediaFile: okSvgInspector }).valid, true);
  assert.equal(evaluatePublicationEligibility(valid, { inspectMediaFile: okSvgInspector }).eligible, true);
  assert.equal(isCompanyProjectRecord(valid), true);
});

runCase('invalid slug and missing bilingual content', () => {
  assert.ok(hasErrorCode(validateProjectRecord(makeValidFixture({ slug: 'Bad Slug_01!' })), 'INVALID_SLUG'));
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ title: { vi: '   ', en: 'Valid English Title' } })),
      'MISSING_VI_CONTENT'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ summary: { vi: 'Tóm tắt hợp lệ', en: '' } })),
      'MISSING_EN_CONTENT'
    )
  );
});

runCase('unverified, internal_only, and missing approval blocked', () => {
  const unverified = makeValidFixture({ verificationStatus: 'unverified' });
  assert.ok(hasErrorCode(validateProjectRecord(unverified), 'PUBLISH_UNVERIFIED_BLOCKED'));
  assert.equal(evaluatePublicationEligibility(unverified, { inspectMediaFile: okSvgInspector }).eligible, false);

  const internalOnly = makeValidFixture({ confidentialityLevel: 'internal_only' });
  assert.ok(hasErrorCode(validateProjectRecord(internalOnly), 'PUBLISH_INTERNAL_ONLY_BLOCKED'));
  assert.equal(evaluatePublicationEligibility(internalOnly, { inspectMediaFile: okSvgInspector }).eligible, false);

  const noApproval = makeValidFixture({ ownerApproval: { approved: false } });
  assert.ok(hasErrorCode(validateProjectRecord(noApproval), 'PUBLISH_APPROVAL_REQUIRED'));
  assert.equal(evaluatePublicationEligibility(noApproval, { inspectMediaFile: okSvgInspector }).eligible, false);
});

runCase('team_experience and equipment_supply separation', () => {
  const teamExp = makeValidFixture({
    id: 'TEST-PRJ-TEAM',
    slug: 'synthetic-team-exp',
    recordType: 'team_experience',
    companyRoles: ['previous_team_experience'],
    executionStatus: 'engineering_reference',
  });
  assert.equal(validateProjectRecord(teamExp, { inspectMediaFile: okSvgInspector }).valid, true);
  assert.equal(isCompanyProjectRecord(teamExp), false);
  const teamCard = toProjectCardSummary(teamExp, 'vi', { inspectMediaFile: okSvgInspector });
  assert.equal(teamCard.isTeamExperience, true);

  const teamMixed = makeValidFixture({
    recordType: 'team_experience',
    companyRoles: ['previous_team_experience', 'system_integration'],
  });
  assert.ok(hasErrorCode(validateProjectRecord(teamMixed), 'TEAM_EXPERIENCE_MIXED_ROLE'));

  const eqSupply = makeValidFixture({
    id: 'TEST-PRJ-EQ',
    slug: 'synthetic-eq-supply',
    recordType: 'equipment_supply',
    primaryDiscipline: 'equipment-supply',
    companyRoles: ['equipment_supply'],
    executionStatus: 'delivered',
  });
  assert.equal(isCompanyProjectRecord(eqSupply), false);
  assert.equal(validateProjectRecord(eqSupply, { inspectMediaFile: okSvgInspector }).valid, true);
});

runCase('cross-link validations (service, article, calculator, rfq, related)', () => {
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ primaryService: 'nonexistent-service' as never })),
      'INVALID_SERVICE_REFERENCE'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ relatedArticleSlugs: ['nguyen-ly-truyen-thong-hart'] })),
      'INVALID_ARTICLE_REFERENCE'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ relatedCalculators: ['fake-calc' as never] })),
      'INVALID_CALCULATOR_REFERENCE'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ rfqIntent: 'free_gift' as never })),
      'INVALID_RFQ_INTENT'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ relatedProjectIds: ['TEST-PRJ-002', 'TEST-PRJ-002'] })),
      'DUPLICATE_RELATED_PROJECT'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(makeValidFixture({ relatedProjectIds: ['TEST-PRJ-001'] })),
      'SELF_REFERENCING_PROJECT'
    )
  );
});

runCase('deterministic ordering and filters on valid pool', () => {
  const recA = makeValidFixture({ id: 'TEST-A', slug: 'test-a', sortOrder: 20, featured: true, industry: 'water_wastewater' });
  const recB = makeValidFixture({ id: 'TEST-B', slug: 'test-b', sortOrder: 5, featured: true, industry: 'manufacturing', recordType: 'equipment_supply', primaryDiscipline: 'equipment-supply', companyRoles: ['equipment_supply'] });
  const recDraft = makeValidFixture({ id: 'TEST-DRAFT', slug: 'test-draft', publicationStatus: 'draft', featured: true, sortOrder: 1 });
  const recReview = makeValidFixture({ id: 'TEST-REV', slug: 'test-rev', publicationStatus: 'ready_for_review', featured: true, sortOrder: 1 });
  const pool = [recA, recDraft, recReview, recB];
  const ctx = { inspectMediaFile: okSvgInspector };

  assert.deepEqual(getPublishedProjects(pool, ctx).map((r) => r.id), ['TEST-B', 'TEST-A']);
  assert.equal(getProjectBySlug('test-draft', pool, ctx), undefined);
  assert.equal(getProjectBySlug('test-rev', pool, ctx), undefined);
  assert.deepEqual(getFeaturedProjects(pool, 4, ctx).map((r) => r.id), ['TEST-B', 'TEST-A']);
  assert.deepEqual(getProjectsByDiscipline('equipment-supply', pool, ctx).map((r) => r.id), ['TEST-B']);
  assert.deepEqual(getProjectsByService('instrumentation-control', pool, ctx).map((r) => r.id), ['TEST-B', 'TEST-A']);
  assert.deepEqual(getProjectsByIndustry('water_wastewater', pool, ctx).map((r) => r.id), ['TEST-A']);
  assert.deepEqual(getProjectsByRecordType('equipment_supply', pool, ctx).map((r) => r.id), ['TEST-B']);
  assert.deepEqual(getRelatedProjects(recA, pool, 3, ctx).map((r) => r.id), ['TEST-B']);
});

// =========================================================================
// B. DEFECT 01 REGRESSION TESTS — PUBLIC CARD APPROVAL BYPASS
// =========================================================================

runCase('Defect 01: toProjectCardSummary rejects every ineligible state', () => {
  const ctx = { inspectMediaFile: okSvgInspector };
  const rejectedCases: Array<[string, ProjectRecord]> = [
    ['draft', makeValidFixture({ publicationStatus: 'draft' })],
    ['ready_for_review', makeValidFixture({ publicationStatus: 'ready_for_review' })],
    ['archived', makeValidFixture({ publicationStatus: 'archived' })],
    ['unverified', makeValidFixture({ verificationStatus: 'unverified' })],
    ['internal_only', makeValidFixture({ confidentialityLevel: 'internal_only' })],
    ['missing ownerApproval', makeValidFixture({ ownerApproval: undefined as never })],
    ['rejected ownerApproval', makeValidFixture({ ownerApproval: { approved: false, scopeNote: 'Rejected' } })],
    ['invalid published slug', makeValidFixture({ slug: 'Invalid Slug!' })],
    [
      'invalid client disclosure',
      makeValidFixture({
        confidentialityLevel: 'public',
        clientDisclosure: { allowClientName: false, approvedClientName: 'TEST-NAME' },
      }),
    ],
    ['missing vi title', makeValidFixture({ title: { vi: '', en: 'Valid EN' } })],
    ['missing en summary', makeValidFixture({ summary: { vi: 'Hợp lệ', en: '   ' } })],
    ['malformed null record', null as never],
  ];

  for (const [label, candidate] of rejectedCases) {
    assert.throws(
      () => toProjectCardSummary(candidate, 'vi', ctx),
      `Expected toProjectCardSummary to reject: ${label}`
    );
  }
});

runCase('Defect 01: toProjectCardSummary rejects media record without inspector and strips internal metadata', () => {
  assert.throws(
    () => toProjectCardSummary(valid, 'vi'),
    /MEDIA_INSPECTOR_REQUIRED/,
    'Card summary must reject referenced media when inspector is omitted'
  );

  const card = toProjectCardSummary(valid, 'vi', { inspectMediaFile: okSvgInspector }) as unknown as Record<string, unknown>;
  assert.equal('ownerApproval' in card, false);
  assert.equal('scopeNote' in card, false);
  assert.equal('rightsNote' in card, false);
  assert.equal('approvedClientName' in card, false);
  assert.equal(card.isTeamExperience, false);

  // Valid record with no media works under fallback policy without an inspector
  const noMedia = makeValidFixture({ media: [] });
  const noMediaCard = toProjectCardSummary(noMedia, 'en');
  assert.equal(noMediaCard.coverImage, undefined);
  assert.equal(noMediaCard.title, 'Synthetic Test Record Alpha');
});

runCase('Defect 01: toProjectCardSummary rejects invalid language', () => {
  assert.throws(() => toProjectCardSummary(makeValidFixture({ media: [] }), 'fr' as never));
});

// =========================================================================
// C. DEFECT 02 REGRESSION TESTS — STRICT CLIENT DISCLOSURE MATRIX
// =========================================================================

runCase('Defect 02: public client disclosure combinations', () => {
  const ctx = { inspectMediaFile: okSvgInspector };

  // public + allowClientName=false + omitted -> PASS
  assert.equal(
    evaluatePublicationEligibility(
      makeValidFixture({ clientDisclosure: { allowClientName: false } }),
      ctx
    ).eligible,
    true
  );

  // public + allowClientName=false + empty string -> PASS
  assert.equal(
    evaluatePublicationEligibility(
      makeValidFixture({ clientDisclosure: { allowClientName: false, approvedClientName: '' } }),
      ctx
    ).eligible,
    true
  );

  // public + allowClientName=false + whitespace -> PASS
  assert.equal(
    evaluatePublicationEligibility(
      makeValidFixture({ clientDisclosure: { allowClientName: false, approvedClientName: '   ' } }),
      ctx
    ).eligible,
    true
  );

  // public + allowClientName=false + non-empty name -> FAIL (reproduced defect)
  const leakedPublic = makeValidFixture({
    confidentialityLevel: 'public',
    clientDisclosure: { allowClientName: false, approvedClientName: 'TEST-NAME' },
  });
  const leakedRes = validateProjectRecord(leakedPublic, ctx);
  assert.equal(leakedRes.valid, false);
  assert.ok(hasErrorCode(leakedRes, 'CLIENT_NAME_NOT_ALLOWED'));
  assert.equal(evaluatePublicationEligibility(leakedPublic, ctx).eligible, false);

  // public + allowClientName=true + valid name -> PASS
  assert.equal(
    evaluatePublicationEligibility(
      makeValidFixture({ clientDisclosure: { allowClientName: true, approvedClientName: 'Approved Industrial Co.' } }),
      ctx
    ).eligible,
    true
  );

  // public + allowClientName=true + missing/empty name -> FAIL
  for (const emptyName of [undefined, '', '   ']) {
    const res = validateProjectRecord(
      makeValidFixture({ clientDisclosure: { allowClientName: true, approvedClientName: emptyName } }),
      ctx
    );
    assert.ok(hasErrorCode(res, 'MISSING_APPROVED_CLIENT_NAME'));
  }

  // public + non-boolean allowClientName -> FAIL
  const badBool = validateProjectRecord(
    makeValidFixture({ clientDisclosure: { allowClientName: 'yes' as never } }),
    ctx
  );
  assert.ok(hasErrorCode(badBool, 'CLIENT_DISCLOSURE_INVALID'));

  // public + non-string approvedClientName -> FAIL
  const badNameType = validateProjectRecord(
    makeValidFixture({ clientDisclosure: { allowClientName: false, approvedClientName: 123 as never } }),
    ctx
  );
  assert.ok(hasErrorCode(badNameType, 'CLIENT_DISCLOSURE_INVALID'));
});

runCase('Defect 02: anonymized and malformed client disclosure combinations', () => {
  const ctx = { inspectMediaFile: okSvgInspector };

  // anonymized + allowClientName=false + descriptor -> PASS
  const anonValid = makeValidFixture({
    id: 'TEST-PRJ-ANON',
    slug: 'synthetic-anon-project',
    confidentialityLevel: 'anonymized',
    verificationStatus: 'owner_confirmed',
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: { vi: 'Nhà máy sản xuất', en: 'Manufacturing plant' },
    },
  });
  assert.equal(validateProjectRecord(anonValid, ctx).valid, true);
  assert.equal(evaluatePublicationEligibility(anonValid, ctx).eligible, true);

  // anonymized + allowClientName=true -> FAIL
  assert.ok(
    hasErrorCode(
      validateProjectRecord(
        makeValidFixture({
          confidentialityLevel: 'anonymized',
          clientDisclosure: { allowClientName: true, approvedClientName: 'Hidden Corp' },
        }),
        ctx
      ),
      'ANONYMIZED_CLIENT_DISCLOSURE'
    )
  );
  assert.ok(
    hasErrorCode(
      validateProjectRecord(
        makeValidFixture({
          confidentialityLevel: 'anonymized',
          clientDisclosure: { allowClientName: true },
        }),
        ctx
      ),
      'ANONYMIZED_CLIENT_DISCLOSURE'
    )
  );

  // anonymized + allowClientName=false + leaked name -> FAIL
  assert.ok(
    hasErrorCode(
      validateProjectRecord(
        makeValidFixture({
          confidentialityLevel: 'anonymized',
          clientDisclosure: { allowClientName: false, approvedClientName: 'Secret Plant' },
        }),
        ctx
      ),
      'ANONYMIZED_CLIENT_DISCLOSURE'
    )
  );

  // anonymized + invalid descriptor -> FAIL
  assert.ok(
    hasErrorCode(
      validateProjectRecord(
        makeValidFixture({
          confidentialityLevel: 'anonymized',
          clientDisclosure: {
            allowClientName: false,
            anonymizedDescriptor: { vi: '', en: 'Plant' },
          },
        }),
        ctx
      ),
      'CLIENT_DISCLOSURE_INVALID'
    )
  );

  // Malformed clientDisclosure structures return validation error instead of throwing
  for (const malformed of [null, undefined, 'invalid', 42, []]) {
    const res = validateProjectRecord(
      makeValidFixture({ clientDisclosure: malformed as never }),
      ctx
    );
    assert.equal(res.valid, false);
    assert.ok(hasErrorCode(res, 'CLIENT_DISCLOSURE_INVALID'));
  }

  // internal_only always blocked from public rendering
  const internal = makeValidFixture({
    confidentialityLevel: 'internal_only',
    clientDisclosure: { allowClientName: false },
  });
  assert.equal(evaluatePublicationEligibility(internal, ctx).eligible, false);
  assert.ok(hasReasonCode(evaluatePublicationEligibility(internal, ctx), 'INTERNAL_ONLY_RECORD'));
});

// =========================================================================
// D. DEFECT 03 REGRESSION TESTS — MEDIA INSPECTION & BUILD-TIME INTEGRITY
// =========================================================================

// Minimal valid synthetic binary payloads created solely inside os.tmpdir()
const TINY_VALID_SVG = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>',
  'utf8'
);
const TINY_VALID_PNG = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.from([0x00, 0x00, 0x00, 0x0d]),
  Buffer.from('IHDR', 'ascii'),
  Buffer.alloc(13, 0),
  Buffer.from([0x00, 0x00, 0x00, 0x00]),
  Buffer.from([0x00, 0x00, 0x00, 0x00]),
  Buffer.from('IEND', 'ascii'),
  Buffer.from([0xae, 0x42, 0x60, 0x82]),
]);
const TINY_VALID_JPEG = Buffer.from([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0xff, 0xd9,
]);
const TINY_VALID_WEBP = Buffer.concat([
  Buffer.from('RIFF', 'ascii'),
  Buffer.from([0x14, 0x00, 0x00, 0x00]),
  Buffer.from('WEBP', 'ascii'),
  Buffer.from('VP8 ', 'ascii'),
  Buffer.from([0x08, 0x00, 0x00, 0x00]),
  Buffer.alloc(8, 0),
]);
const UNKNOWN_SIGNATURE = Buffer.from([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08]);

runCase('Defect 03: missing inspector blocks publication eligibility but allows pure schema check', () => {
  const withMissing = makeValidFixture({
    media: [{ ...valid.media[0], src: '/projects/missing.webp', mediaType: 'project_photo', isIllustrative: false }],
  });
  const withCorrupt = makeValidFixture({
    id: 'TEST-PRJ-CORRUPT',
    slug: 'synthetic-corrupt-ref',
    media: [{ ...valid.media[0], src: '/projects/plc-scada.jpg', mediaType: 'project_photo', isIllustrative: false }],
  });

  // Pure schema validation succeeds structurally (no fs)
  assert.equal(validateProjectRecord(withMissing).valid, true);
  assert.equal(validateProjectRecord(withCorrupt).valid, true);

  // Publication eligibility & registry MUST reject without inspector
  const eligMissing = evaluatePublicationEligibility(withMissing);
  assert.equal(eligMissing.eligible, false);
  assert.ok(hasReasonCode(eligMissing, 'MEDIA_INSPECTOR_REQUIRED'));

  const eligCorrupt = evaluatePublicationEligibility(withCorrupt);
  assert.equal(eligCorrupt.eligible, false);
  assert.ok(hasReasonCode(eligCorrupt, 'MEDIA_INSPECTOR_REQUIRED'));

  assert.deepEqual(getPublishedProjects([withMissing, withCorrupt]), []);
});

runCase('Defect 03: real disk check on existing corrupted public/projects/plc-scada.jpg', () => {
  const corruptRef = makeValidFixture({
    media: [{ ...valid.media[0], src: '/projects/plc-scada.jpg', mediaType: 'project_photo', isIllustrative: false }],
  });
  const elig = evaluatePublicationEligibility(corruptRef, {
    inspectMediaFile: inspectProjectMediaFromDisk,
  });
  assert.equal(elig.eligible, false);
  assert.ok(hasReasonCode(elig, 'MEDIA_FILE_CORRUPTED'));
  assert.deepEqual(
    getPublishedProjects([corruptRef], { inspectMediaFile: inspectProjectMediaFromDisk }),
    []
  );
});

runCase('Defect 03: isolated temp fixtures cover valid, missing, unknown, mismatch, rejected, duplicate cover, unsafe paths, and no-media fallback', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hailam-p12b1-'));
  try {
    const projectsDir = path.join(tempRoot, 'projects');
    fs.mkdirSync(projectsDir, { recursive: true });
    fs.writeFileSync(path.join(projectsDir, 'valid.svg'), TINY_VALID_SVG);
    fs.writeFileSync(path.join(projectsDir, 'valid.png'), TINY_VALID_PNG);
    fs.writeFileSync(path.join(projectsDir, 'valid.jpg'), TINY_VALID_JPEG);
    fs.writeFileSync(path.join(projectsDir, 'valid.webp'), TINY_VALID_WEBP);
    fs.writeFileSync(path.join(projectsDir, 'unknown.png'), UNKNOWN_SIGNATURE);
    fs.writeFileSync(path.join(projectsDir, 'mismatch.jpg'), TINY_VALID_PNG);
    fs.writeFileSync(path.join(projectsDir, 'empty.svg'), Buffer.alloc(0));

    const tempInspector = createNodeMediaInspector(tempRoot);
    const ctx = { inspectMediaFile: tempInspector };

    // Valid approved SVG/PNG/JPEG/WebP
    for (const [file, mediaType, isIllust] of [
      ['/projects/valid.svg', 'technical_illustration', true],
      ['/projects/valid.png', 'engineering_deliverable', false],
      ['/projects/valid.jpg', 'project_photo', false],
      ['/projects/valid.webp', 'equipment_photo', false],
    ] as const) {
      const rec = makeValidFixture({
        media: [{ ...valid.media[0], src: file, mediaType, isIllustrative: isIllust }],
      });
      assert.equal(evaluatePublicationEligibility(rec, ctx).eligible, true, `Expected valid media ${file}`);
    }

    // Missing file
    assert.ok(
      hasReasonCode(
        evaluatePublicationEligibility(
          makeValidFixture({ media: [{ ...valid.media[0], src: '/projects/does-not-exist.webp', mediaType: 'project_photo', isIllustrative: false }] }),
          ctx
        ),
        'MEDIA_FILE_MISSING'
      )
    );

    // Unknown signature & empty file
    assert.ok(
      hasReasonCode(
        evaluatePublicationEligibility(
          makeValidFixture({ media: [{ ...valid.media[0], src: '/projects/unknown.png', mediaType: 'project_photo', isIllustrative: false }] }),
          ctx
        ),
        'MEDIA_FILE_CORRUPTED'
      )
    );
    assert.ok(
      hasReasonCode(
        evaluatePublicationEligibility(
          makeValidFixture({ media: [{ ...valid.media[0], src: '/projects/empty.svg' }] }),
          ctx
        ),
        'MEDIA_FILE_CORRUPTED'
      )
    );

    // Extension mismatch (.jpg containing PNG bytes)
    assert.ok(
      hasReasonCode(
        evaluatePublicationEligibility(
          makeValidFixture({ media: [{ ...valid.media[0], src: '/projects/mismatch.jpg', mediaType: 'project_photo', isIllustrative: false }] }),
          ctx
        ),
        'MEDIA_FORMAT_MISMATCH'
      )
    );

    // Rejected & pending media
    for (const status of ['rejected', 'pending'] as const) {
      assert.ok(
        hasReasonCode(
          evaluatePublicationEligibility(
            makeValidFixture({ media: [{ ...valid.media[0], src: '/projects/valid.svg', approvalStatus: status }] }),
            ctx
          ),
          'MEDIA_NOT_APPROVED'
        )
      );
    }

    // Duplicate covers
    assert.ok(
      hasReasonCode(
        evaluatePublicationEligibility(
          makeValidFixture({
            media: [
              { ...valid.media[0], id: 'm1', src: '/projects/valid.svg', isCover: true },
              { ...valid.media[0], id: 'm2', src: '/projects/valid.png', mediaType: 'project_photo', isIllustrative: false, isCover: true },
            ],
          }),
          ctx
        ),
        'MEDIA_DUPLICATE_COVER'
      )
    );

    // Unsafe / malformed paths
    for (const badSrc of [
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789',
      '/projects/../secret.webp',
      '/projects/sub\\evil.png',
      '/projects/doc.pdf',
      '/other/valid.png',
      '/projects/valid.png?cache=1',
      '/projects/valid.png\0.svg',
      '',
    ]) {
      assert.ok(
        hasReasonCode(
          evaluatePublicationEligibility(
            makeValidFixture({ media: [{ ...valid.media[0], src: badSrc }] }),
            ctx
          ),
          'MEDIA_INVALID_PATH'
        ),
        `Expected MEDIA_INVALID_PATH for ${JSON.stringify(badSrc)}`
      );
    }

    // Approved record with NO media passes without requiring an inspector (SVG fallback policy)
    const noMedia = makeValidFixture({ media: [] });
    assert.equal(evaluatePublicationEligibility(noMedia).eligible, true);
    assert.deepEqual(getPublishedProjects([noMedia]).map((r) => r.id), ['TEST-PRJ-001']);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

// =========================================================================
// E. DEFECT 04 REGRESSION TESTS — DUPLICATE REGISTRY RECORDS
// =========================================================================

runCase('Defect 04: two identical IDs exclude BOTH records regardless of order', () => {
  const ctx = { inspectMediaFile: okSvgInspector };
  const a = makeValidFixture({ id: 'DUP-ID', slug: 'slug-a', sortOrder: 1, featured: true, industry: 'manufacturing' });
  const b = makeValidFixture({ id: 'DUP-ID', slug: 'slug-b', sortOrder: 2, featured: true, industry: 'manufacturing' });
  const unrelated = makeValidFixture({ id: 'VALID-UNREL', slug: 'valid-unrelated', sortOrder: 10, featured: true, industry: 'water_wastewater', recordType: 'equipment_supply', primaryDiscipline: 'equipment-supply', companyRoles: ['equipment_supply'] });

  const forward = [a, b, unrelated];
  const reversed = [unrelated, b, a];

  assert.equal(validateProjectCollection(forward, ctx).valid, false);
  assert.equal(evaluatePublicationEligibility(a, { ...ctx, allRecords: forward }).eligible, false);
  assert.equal(evaluatePublicationEligibility(b, { ...ctx, allRecords: forward }).eligible, false);
  assert.equal(evaluatePublicationEligibility(unrelated, { ...ctx, allRecords: forward }).eligible, true);

  for (const pool of [forward, reversed]) {
    assert.deepEqual(getPublishedProjects(pool, ctx).map((r) => r.id), ['VALID-UNREL']);
    assert.equal(getProjectBySlug('slug-a', pool, ctx), undefined);
    assert.equal(getProjectBySlug('slug-b', pool, ctx), undefined);
    assert.equal(getProjectBySlug('valid-unrelated', pool, ctx)?.id, 'VALID-UNREL');
    assert.deepEqual(getFeaturedProjects(pool, 10, ctx).map((r) => r.id), ['VALID-UNREL']);
    assert.deepEqual(getProjectsByService('instrumentation-control', pool, ctx).map((r) => r.id), ['VALID-UNREL']);
    assert.deepEqual(getProjectsByIndustry('manufacturing', pool, ctx), []);
    assert.deepEqual(getProjectsByIndustry('water_wastewater', pool, ctx).map((r) => r.id), ['VALID-UNREL']);
    assert.deepEqual(getProjectsByDiscipline('instrumentation-control', pool, ctx), []);
    assert.deepEqual(getProjectsByDiscipline('equipment-supply', pool, ctx).map((r) => r.id), ['VALID-UNREL']);
    assert.deepEqual(getProjectsByRecordType('company_project', pool, ctx), []);
    assert.deepEqual(getProjectsByRecordType('equipment_supply', pool, ctx).map((r) => r.id), ['VALID-UNREL']);
  }
});

runCase('Defect 04: two identical slugs and three conflicting records all excluded', () => {
  const ctx = { inspectMediaFile: okSvgInspector };
  const s1 = makeValidFixture({ id: 'SLUG-1', slug: 'same-slug' });
  const s2 = makeValidFixture({ id: 'SLUG-2', slug: 'same-slug' });
  const s3 = makeValidFixture({ id: 'SLUG-3', slug: 'same-slug' });
  const unrelated = makeValidFixture({ id: 'OK-1', slug: 'unique-slug' });

  const pair = [s1, s2, unrelated];
  assert.deepEqual(getPublishedProjects(pair, ctx).map((r) => r.id), ['OK-1']);
  assert.equal(getProjectBySlug('same-slug', pair, ctx), undefined);

  const triple = [s1, s2, s3, unrelated];
  assert.deepEqual(getPublishedProjects(triple, ctx).map((r) => r.id), ['OK-1']);
  assert.deepEqual(getPublishedProjects([...triple].reverse(), ctx).map((r) => r.id), ['OK-1']);
  assert.equal(getProjectBySlug('same-slug', triple, ctx), undefined);
});

runCase('Defect 04: duplicate between published and draft excludes the published record', () => {
  const ctx = { inspectMediaFile: okSvgInspector };
  const pub = makeValidFixture({ id: 'MIX-ID', slug: 'mix-pub-slug', publicationStatus: 'published' });
  const draft = makeValidFixture({ id: 'MIX-ID', slug: 'mix-draft-slug', publicationStatus: 'draft' });
  const slugPub = makeValidFixture({ id: 'SLUG-PUB', slug: 'shared-mix-slug', publicationStatus: 'published' });
  const slugDraft = makeValidFixture({ id: 'SLUG-DRAFT', slug: 'shared-mix-slug', publicationStatus: 'draft' });
  const clean = makeValidFixture({ id: 'CLEAN-ID', slug: 'clean-slug', publicationStatus: 'published' });

  const pool = [pub, draft, slugPub, slugDraft, clean];
  assert.deepEqual(getPublishedProjects(pool, ctx).map((r) => r.id), ['CLEAN-ID']);
  assert.equal(getProjectBySlug('mix-pub-slug', pool, ctx), undefined);
  assert.equal(getProjectBySlug('shared-mix-slug', pool, ctx), undefined);
  assert.equal(getProjectBySlug('clean-slug', pool, ctx)?.id, 'CLEAN-ID');
});

runCase('Defect 04: conflicting related project references are never returned', () => {
  const ctx = { inspectMediaFile: okSvgInspector };
  const dup1 = makeValidFixture({ id: 'REL-DUP', slug: 'rel-dup-1', industry: 'manufacturing' });
  const dup2 = makeValidFixture({ id: 'REL-DUP', slug: 'rel-dup-2', industry: 'manufacturing' });
  const okTarget = makeValidFixture({ id: 'REL-OK', slug: 'rel-ok', industry: 'manufacturing' });
  const source = makeValidFixture({
    id: 'SOURCE-1',
    slug: 'source-1',
    industry: 'manufacturing',
    relatedProjectIds: ['REL-DUP', 'REL-OK'],
  });
  const pool = [dup1, dup2, okTarget, source];

  assert.deepEqual(getRelatedProjects(source, pool, 5, ctx).map((r) => r.id), ['REL-OK']);
  // Conflicting source record returns empty related list
  assert.deepEqual(getRelatedProjects(dup1, pool, 5, ctx), []);
});

console.log(`PHASE12B1_PROJECTS_TESTS_PASSED: ${passedCount}/${passedCount} test suites verified`);
