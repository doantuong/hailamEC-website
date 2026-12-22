import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TOPIC_CONTENT_MAP } from '../../content/video-topics-content';
import {
  buildArticleDetailHtml,
  buildHubPageHtml,
  cleanupObsoleteKnowledgeArticlePages,
  reconcileSitemapWithKnowledgeUrls,
} from '../../scripts/generate-knowledge-pages';
import {
  buildServicePageHtml,
  resolvePublishedRelatedKnowledge,
} from '../../scripts/generate-service-pages';
import { validateAndBuildCatalog } from '../../scripts/import-video-catalog';
import { ENABLED_SERVICE_PAGES } from '../services/registry';
import {
  BASE_KNOWLEDGE_ARTICLES,
  buildEditorialPreviewCatalog,
} from './articles';
import type { KnowledgeArticle } from './types';

const ROOT = path.resolve(import.meta.dirname, '../..');
const REAL_CSV_PATH = path.join(ROOT, 'content/video-catalog.csv');
const rawCsv = fs.readFileSync(REAL_CSV_PATH, 'utf-8');

const WAVE1_IDS = new Set([
  'HLVID-005',
  'HLVID-006',
  'HLVID-008',
  'HLVID-009',
  'HLVID-011',
  'HLVID-012',
  'HLVID-014',
  'HLVID-032',
  'HLVID-033',
  'HLVID-034',
]);

function setStatuses(
  csv: string,
  targetIds: ReadonlySet<string> | 'all' | 'none',
  activeStatus = 'published',
  restStatus = 'ready_for_review'
): string {
  return csv
    .split(/\r?\n/)
    .map((line, idx) => {
      if (idx === 0 || !line.trim()) return line;
      const firstComma = line.indexOf(',');
      const topicId = firstComma > 0 ? line.slice(0, firstComma).trim() : '';
      let next = restStatus;
      if (targetIds === 'all') next = activeStatus;
      else if (targetIds !== 'none' && targetIds.has(topicId)) next = activeStatus;
      return line.replace(/,(?:draft|ready_for_review|published|archived)$/, `,${next}`);
    })
    .join('\n');
}

// 1. Editorial preview across 0, 10, 34 published states & draft/archived exclusion
{
  for (const state of ['none', WAVE1_IDS, 'all'] as const) {
    const scenarioCsv = setStatuses(rawCsv, state);
    const prev = validateAndBuildCatalog(scenarioCsv, {
      contentMap: TOPIC_CONTENT_MAP,
      requireRichContent: true,
      mode: 'preview',
    });
    assert.equal(prev.errors.length, 0);
    const prod = validateAndBuildCatalog(scenarioCsv, {
      contentMap: TOPIC_CONTENT_MAP,
      requireRichContent: true,
      mode: 'published',
    });
    assert.equal(prod.errors.length, 0);

    // Even if published items sit alongside preview entries, deduplicated pool stays 37
    const previewPool = buildEditorialPreviewCatalog(
      prev.publishedEntries,
      [...BASE_KNOWLEDGE_ARTICLES, ...prod.publishedEntries]
    );
    assert.equal(previewPool.length, 37, 'Preview hub must stay strictly 37 entries across 0/10/34 states');
    assert.equal(new Set(previewPool.map((a) => a.slug)).size, 37);

    const hubVi = buildHubPageHtml('vi', {
      isPreview: true,
      allArticles: previewPool,
      previewCounts: {
        published: prev.countsByStatus.published,
        readyForReview: prev.countsByStatus.ready_for_review,
      },
    });
    assert.ok(hubVi.includes('noindex, nofollow'));
    assert.equal((hubVi.match(/<article class=/g) ?? []).length, 37);
  }

  // Draft & archived entries must be excluded even in preview mode
  let excludedCsv = setStatuses(rawCsv, new Set(['HLVID-001']), 'draft', 'ready_for_review');
  excludedCsv = setStatuses(excludedCsv, new Set(['HLVID-002']), 'archived', 'ready_for_review').replace(
    /^HLVID-001,.*$/m,
    (m) => m.replace(/,(?:draft|ready_for_review|published|archived)$/, ',draft')
  );
  // Apply both draft (HLVID-001) and archived (HLVID-002) cleanly in one pass
  const mixedCsv = rawCsv
    .split(/\r?\n/)
    .map((line, idx) => {
      if (idx === 0 || !line.trim()) return line;
      const id = line.slice(0, line.indexOf(','));
      const status =
        id === 'HLVID-001' ? 'draft' : id === 'HLVID-002' ? 'archived' : 'ready_for_review';
      return line.replace(/,(?:draft|ready_for_review|published|archived)$/, `,${status}`);
    })
    .join('\n');
  const mixedPrev = validateAndBuildCatalog(mixedCsv, {
    contentMap: TOPIC_CONTENT_MAP,
    requireRichContent: true,
    mode: 'preview',
  });
  assert.equal(mixedPrev.errors.length, 0);
  const mixedPool = buildEditorialPreviewCatalog(mixedPrev.publishedEntries, BASE_KNOWLEDGE_ARTICLES);
  assert.equal(mixedPool.length, 35, 'Draft + archived (2 topics) must be excluded from preview');
  assert.equal(mixedPool.some((a) => a.topicId === 'HLVID-001' || a.topicId === 'HLVID-002'), false);
}

// 2. Duplicate topic_id / slug safeguard inside preview builder
{
  const prev = validateAndBuildCatalog(rawCsv, {
    contentMap: TOPIC_CONTENT_MAP,
    requireRichContent: true,
    mode: 'preview',
  });
  const first = prev.publishedEntries[0];
  assert.throws(
    () => buildEditorialPreviewCatalog([first, { ...first, slug: 'other-slug' }]),
    /Duplicate editorial preview topicId/
  );
  assert.throws(
    () => buildEditorialPreviewCatalog([first, { ...first, topicId: 'HLVID-999' }]),
    /Duplicate editorial preview slug/
  );
}

// 3. Publication lifecycle A(0) -> B(10) -> C(34) -> D(withdraw 24->10) -> E(withdraw->0) -> F(republish 34)
{
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hailam-lifecycle-'));
  try {
    const baseSitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');
    fs.mkdirSync(path.join(tmpDir, 'public'), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, 'public/sitemap.xml'), baseSitemap, 'utf-8');

    const writeDetailSet = (articles: readonly KnowledgeArticle[]) => {
      const { removedFiles, removedUrls } = cleanupObsoleteKnowledgeArticlePages(articles, tmpDir);
      const pool = [...BASE_KNOWLEDGE_ARTICLES, ...articles];
      for (const art of articles) {
        for (const lang of ['vi', 'en'] as const) {
          const outPath = path.join(tmpDir, lang, 'knowledge', art.slug, 'index.html');
          fs.mkdirSync(path.dirname(outPath), { recursive: true });
          fs.writeFileSync(
            outPath,
            buildArticleDetailHtml(art, lang, { isPreview: false, allArticles: pool }),
            'utf-8'
          );
        }
      }
      reconcileSitemapWithKnowledgeUrls(articles, tmpDir, removedUrls);
      return removedFiles;
    };

    const runState = (target: ReadonlySet<string> | 'all' | 'none') => {
      const res = validateAndBuildCatalog(setStatuses(rawCsv, target), {
        contentMap: TOPIC_CONTENT_MAP,
        requireRichContent: true,
        mode: 'published',
      });
      assert.equal(res.errors.length, 0);
      const removed = writeDetailSet(res.publishedEntries);
      return { res, removed };
    };

    const s0 = runState('none');
    assert.equal(s0.res.publishedEntries.length, 0);

    const s10 = runState(WAVE1_IDS);
    assert.equal(s10.res.publishedEntries.length, 10);
    assert.equal(fs.existsSync(path.join(tmpDir, 'vi/knowledge/can-gi-ngoai-p-id-de-lap-transmitter/index.html')), true);
    assert.equal(fs.existsSync(path.join(tmpDir, 'vi/knowledge/nguyen-ly-truyen-thong-hart/index.html')), false);

    const s34 = runState('all');
    assert.equal(s34.res.publishedEntries.length, 34);
    assert.equal(fs.existsSync(path.join(tmpDir, 'vi/knowledge/nguyen-ly-truyen-thong-hart/index.html')), true);

    const sWithdraw24 = runState(WAVE1_IDS);
    assert.equal(sWithdraw24.res.publishedEntries.length, 10);
    assert.equal(sWithdraw24.removed.length, 48);
    assert.equal(fs.existsSync(path.join(tmpDir, 'vi/knowledge/nguyen-ly-truyen-thong-hart/index.html')), false);

    const sWithdrawAll = runState('none');
    assert.equal(sWithdrawAll.res.publishedEntries.length, 0);
    assert.equal(sWithdrawAll.removed.length, 20);
    const sitemapAfterZero = fs.readFileSync(path.join(tmpDir, 'public/sitemap.xml'), 'utf-8');
    assert.equal((sitemapAfterZero.match(/<loc>/g) ?? []).length, 29);

    const sRepublish = runState('all');
    assert.equal(sRepublish.res.publishedEntries.length, 34);
    assert.equal(
      sRepublish.res.publishedEntries.every((a) => (a.content?.vi.length ?? 0) > 0 && (a.content?.en.length ?? 0) > 0 && a.reviewNotice === undefined),
      true
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

// 4. Bidirectional canonical service recommendations (Task C: Priority 1 > Priority 2 > Priority 3)
{
  const wave1Res = validateAndBuildCatalog(setStatuses(rawCsv, WAVE1_IDS), {
    contentMap: TOPIC_CONTENT_MAP,
    requireRichContent: true,
    mode: 'published',
  });
  assert.equal(wave1Res.errors.length, 0);
  const wave1Pool = wave1Res.publishedEntries;

  const svcOutsourcing = ENABLED_SERVICE_PAGES.find((s) => s.slug === 'engineering-outsourcing')!;
  const svcIandC = ENABLED_SERVICE_PAGES.find((s) => s.slug === 'instrumentation-control')!;
  const svcAutomation = ENABLED_SERVICE_PAGES.find((s) => s.slug === 'industrial-automation')!;
  const svcElectrical = ENABLED_SERVICE_PAGES.find((s) => s.slug === 'industrial-electrical')!;

  const recOutsourcing = resolvePublishedRelatedKnowledge(svcOutsourcing, wave1Pool);
  const recIandC = resolvePublishedRelatedKnowledge(svcIandC, wave1Pool);
  const recAutomation = resolvePublishedRelatedKnowledge(svcAutomation, wave1Pool);
  const recElectrical = resolvePublishedRelatedKnowledge(svcElectrical, wave1Pool);

  assert.ok(recOutsourcing.length <= 6 && recOutsourcing.some((a) => a.topicId === 'HLVID-006'));
  assert.ok(recIandC.length <= 6 && recIandC.some((a) => a.topicId === 'HLVID-032'));
  assert.ok(recAutomation.length <= 6 && recAutomation.some((a) => a.topicId === 'HLVID-033'));

  // Priority 1 (primaryService) must appear before Priority 2 (secondaryServices)
  assert.equal(recIandC[0]?.topicId, 'HLVID-032', 'Primary I&C topic HLVID-032 must rank before secondary topics');
  assert.equal(recAutomation[0]?.topicId, 'HLVID-033', 'Primary Automation topic HLVID-033 must rank before secondary topics');
  // HLVID-032 has secondaryServices: ['industrial-electrical', 'engineering-outsourcing']
  assert.ok(recElectrical.some((a) => a.topicId === 'HLVID-032'));

  // No duplicates across returned list
  for (const recs of [recOutsourcing, recIandC, recAutomation, recElectrical]) {
    assert.equal(new Set(recs.map((a) => a.slug)).size, recs.length);
  }

  // Legacy matchSlugs fallback applies strictly to unmapped non-catalog standalone articles
  const legacyStandalone: KnowledgeArticle = {
    id: 'non-catalog-legacy',
    slug: 'custom-instrument-index-checklist',
    category: 'engineering-practice',
    title: { vi: 'Bài viết ngoài catalog', en: 'Unmapped standalone article' },
    excerpt: { vi: 'Mô tả', en: 'Description' },
    keywords: { vi: ['P&ID'], en: ['P&ID'] },
    estimatedReadingTime: { vi: 3, en: 3 },
    content: { vi: [{ type: 'paragraph', text: 'Nội dung' }], en: [{ type: 'paragraph', text: 'Body' }] },
    relatedTools: [],
    relatedServices: [],
    relatedArticles: [],
    seoTitle: { vi: 't', en: 't' },
    seoDescription: { vi: 'd', en: 'd' },
    publicationStatus: 'published',
  };
  const withLegacy = resolvePublishedRelatedKnowledge(svcOutsourcing, [
    ...wave1Pool.filter((a) => a.topicId === 'HLVID-006' || a.topicId === 'HLVID-032'),
    legacyStandalone,
  ]);
  assert.deepEqual(
    withLegacy.map((a) => a.slug),
    [
      'can-gi-ngoai-p-id-de-lap-transmitter', // Priority 1 (HLVID-006 primary)
      'tin-hieu-420-ma-truyen-duoc-bao-xa', // Priority 2 (HLVID-032 secondary)
      'custom-instrument-index-checklist', // Priority 3 (unmapped legacy fallback)
    ]
  );

  // Bilingual service page HTML verification (VI & EN) with zero HLVID/reviewNotice leaks
  for (const [svc, expectedSlug] of [
    [svcOutsourcing, '/knowledge/can-gi-ngoai-p-id-de-lap-transmitter/'],
    [svcIandC, '/knowledge/tin-hieu-420-ma-truyen-duoc-bao-xa/'],
    [svcAutomation, '/knowledge/so-sanh-tin-hieu-010-v-va-420-ma/'],
  ] as const) {
    for (const lang of ['vi', 'en'] as const) {
      const html = buildServicePageHtml(svc, lang, ENABLED_SERVICE_PAGES, wave1Pool);
      assert.ok(html.includes(`/${lang}${expectedSlug}`), `Missing ${lang} canonical link ${expectedSlug} on ${svc.slug}`);
      assert.equal(html.includes('HLVID-'), false, `Internal HLVID leaked on ${svc.slug} (${lang})`);
      assert.equal(html.includes('reviewNotice'), false);
    }
  }
}

console.log(
  'PUBLICATION_LIFECYCLE_TESTS_PASSED: preview-dedupe(0/10/34), lifecycle(0->10->34->10->0->34), dup-guards, bidirectional-services(VI/EN)'
);
