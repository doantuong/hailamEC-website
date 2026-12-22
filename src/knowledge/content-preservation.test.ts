import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TOPIC_CONTENT_MAP } from '../../content/video-topics-content';
import { buildArticleDetailHtml } from '../../scripts/generate-knowledge-pages';
import { validateAndBuildCatalog } from '../../scripts/import-video-catalog';
import {
  filterArticles,
  getContentTypeCounts,
  getVisibleArticles,
} from './articles';
import type { KnowledgeArticle } from './types';

const ROOT = path.resolve(import.meta.dirname, '../..');
const REAL_CSV_PATH = path.join(ROOT, 'content/video-catalog.csv');
const rawCsv = fs.readFileSync(REAL_CSV_PATH, 'utf8');

function replaceStatusForAll(csv: string, nextStatus: string): string {
  return csv.replace(
    /,(?:draft|ready_for_review|published|archived)(?=\r?\n|$)/g,
    `,${nextStatus}`
  );
}

function replaceStatusForTopics(
  csv: string,
  allowedIds: ReadonlySet<string>,
  nextStatus: string,
  otherStatus = 'ready_for_review'
): string {
  return csv
    .split(/\r?\n/)
    .map((line, idx) => {
      if (idx === 0 || !line.trim()) return line;
      const firstComma = line.indexOf(',');
      const topicId = firstComma > 0 ? line.slice(0, firstComma).trim() : '';
      const target = allowedIds.has(topicId) ? nextStatus : otherStatus;
      return line.replace(
        /,(?:draft|ready_for_review|published|archived)$/,
        `,${target}`
      );
    })
    .join('\n');
}

// 1. Editorial preview vs full published parity for ALL 34 topics x BOTH languages
const previewResult = validateAndBuildCatalog(rawCsv, {
  contentMap: TOPIC_CONTENT_MAP,
  requireRichContent: true,
  mode: 'preview',
});
assert.equal(previewResult.errors.length, 0, `Preview errors: ${JSON.stringify(previewResult.errors)}`);
assert.equal(previewResult.totalRows, 34);
assert.equal(
  previewResult.countsByStatus.published + previewResult.countsByStatus.ready_for_review,
  34
);
assert.equal(previewResult.countsByStatus.draft, 0);
assert.equal(previewResult.countsByStatus.archived, 0);
assert.equal(previewResult.publishedEntries.length, 34);

const publishedCsv = replaceStatusForAll(rawCsv, 'published');
const publishedResult = validateAndBuildCatalog(publishedCsv, {
  contentMap: TOPIC_CONTENT_MAP,
  requireRichContent: true,
  mode: 'published',
});
assert.equal(publishedResult.errors.length, 0, `Published errors: ${JSON.stringify(publishedResult.errors)}`);
assert.equal(publishedResult.totalRows, 34);
assert.equal(publishedResult.countsByStatus.published, 34);
assert.equal(publishedResult.publishedEntries.length, 34);

const publishedSlugs = new Set(publishedResult.publishedEntries.map((a) => a.slug));
const previewById = new Map<string, KnowledgeArticle>(
  previewResult.publishedEntries.map((a) => [a.topicId ?? a.id, a])
);

let previewTablePages = 0;
let publishedTablePages = 0;
let previewRelatedPages = 0;
let publishedRelatedPages = 0;
let reviewNoteInPreviewCount = 0;

const allBase = getVisibleArticles().filter((a) => a.publicationStatus === 'homepage_anchor');
assert.equal(allBase.length, 3, 'Expected 3 homepage anchor articles');
const fullPool: KnowledgeArticle[] = [...allBase, ...publishedResult.publishedEntries];

for (const pub of publishedResult.publishedEntries) {
  const key = pub.topicId ?? pub.id;
  const prev = previewById.get(key);
  assert.ok(prev, `Missing preview match for ${key}`);

  // Written content, metadata, CTA, keywords, services, tools, and video must be identical
  assert.deepEqual(pub.content, prev.content, `content mismatch for ${key}`);
  assert.deepEqual(pub.video, prev.video, `video mismatch for ${key}`);
  assert.deepEqual(pub.ctaText, prev.ctaText, `ctaText mismatch for ${key}`);
  assert.deepEqual(pub.keywords, prev.keywords, `keywords mismatch for ${key}`);
  assert.deepEqual(pub.relatedServices, prev.relatedServices, `relatedServices mismatch for ${key}`);
  assert.deepEqual(pub.relatedTools, prev.relatedTools, `relatedTools mismatch for ${key}`);

  // Internal reviewNotice must be stripped in published mode
  assert.equal(pub.reviewNotice, undefined, `reviewNotice leaked into published entry ${key}`);
  if (prev.reviewNotice) {
    reviewNoteInPreviewCount += 1;
  }

  // relatedArticles strictly valid: subset of emitted slugs, no self-links, unique, <= 3
  assert.ok(pub.relatedArticles.length <= 3, `Too many relatedArticles on ${key}`);
  assert.equal(
    new Set(pub.relatedArticles).size,
    pub.relatedArticles.length,
    `Duplicate relatedArticles on ${key}`
  );
  for (const rel of pub.relatedArticles) {
    assert.notEqual(rel, pub.slug, `Self-link in relatedArticles on ${key}`);
    assert.ok(publishedSlugs.has(rel), `Unpublished relatedArticle "${rel}" on ${key}`);
  }

  // Verify rendered HTML parity & stripping of review banners across both languages
  for (const lang of ['vi', 'en'] as const) {
    const prevBlocks = prev.content?.[lang] ?? [];
    const pubBlocks = pub.content?.[lang] ?? [];
    assert.ok(pubBlocks.length > 0, `Empty ${lang} blocks for ${key}`);
    assert.deepEqual(
      pubBlocks.map((b) => b.type),
      prevBlocks.map((b) => b.type),
      `Block type sequence mismatch (${lang}) for ${key}`
    );

    const prevHtml = buildArticleDetailHtml(prev, lang, {
      isPreview: true,
      allArticles: [...allBase, ...previewResult.publishedEntries],
    });
    const pubHtml = buildArticleDetailHtml(pub, lang, {
      isPreview: false,
      allArticles: fullPool,
    });

    if (prevHtml.includes('<table')) previewTablePages += 1;
    if (pubHtml.includes('<table')) publishedTablePages += 1;
    if (prevHtml.includes('Bài viết liên quan') || prevHtml.includes('Related Articles')) {
      previewRelatedPages += 1;
    }
    if (pubHtml.includes('Bài viết liên quan') || pubHtml.includes('Related Articles')) {
      publishedRelatedPages += 1;
    }

    // No preview banner or internal review notice in production HTML
    assert.equal(
      pubHtml.includes('BẢN XEM TRƯỚC BIÊN TẬP NỘI BỘ'),
      false,
      `VI preview banner leaked in ${key} (${lang})`
    );
    assert.equal(
      pubHtml.includes('LOCAL EDITORIAL PREVIEW'),
      false,
      `EN preview banner leaked in ${key} (${lang})`
    );
    assert.equal(
      pubHtml.includes('Ghi chú rà soát kỹ thuật:'),
      false,
      `VI review notice leaked in ${key} (${lang})`
    );
    assert.equal(
      pubHtml.includes('Technical review note:'),
      false,
      `EN review notice leaked in ${key} (${lang})`
    );

    // Topic-specific CTA heading preserved
    if (prev.ctaText?.[lang]) {
      assert.ok(
        pubHtml.includes(prev.ctaText[lang].replace(/&/g, '&amp;')),
        `Missing topic CTA on ${key} (${lang})`
      );
    }

    // Legitimate technical note blocks preserved
    const noteBlocks = pubBlocks.filter((b) => b.type === 'note');
    for (const nb of noteBlocks) {
      assert.ok(
        pubHtml.includes(nb.text.slice(0, 24).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')),
        `Missing legitimate technical note block on ${key} (${lang})`
      );
    }
  }
}

assert.ok(reviewNoteInPreviewCount > 0, 'Expected at least one preview reviewNotice to verify stripping');
assert.equal(previewTablePages, 32, `Expected 32 preview table pages, got ${previewTablePages}`);
assert.equal(publishedTablePages, 32, `Expected 32 published table pages, got ${publishedTablePages}`);
assert.equal(previewRelatedPages, 68, `Expected 68 preview related pages, got ${previewRelatedPages}`);
assert.equal(publishedRelatedPages, 68, `Expected 68 published related pages, got ${publishedRelatedPages}`);

// 2. Inclusive content-type filter counts (3 homepage anchors + 34 video+article topics)
const counts = getContentTypeCounts(fullPool);
assert.deepEqual(counts, { all: 37, video: 34, article: 37, both: 34 });

for (const lang of ['vi', 'en'] as const) {
  assert.equal(filterArticles(fullPool, '', 'all', lang, 'all').length, 37);
  assert.equal(filterArticles(fullPool, '', 'all', lang, 'video').length, 34);
  assert.equal(filterArticles(fullPool, '', 'all', lang, 'article').length, 37);
  assert.equal(filterArticles(fullPool, '', 'all', lang, 'both').length, 34);

  // Combined with category filter (instrumentation has 19 video+article topics)
  assert.equal(filterArticles(fullPool, '', 'instrumentation', lang, 'video').length, 19);
  assert.equal(filterArticles(fullPool, '', 'instrumentation', lang, 'article').length, 19);
  assert.equal(filterArticles(fullPool, '', 'instrumentation', lang, 'both').length, 19);

  // Combined with search query
  const hartMatches = filterArticles(fullPool, 'HART', 'all', lang, 'video');
  assert.ok(hartMatches.some((a) => a.topicId === 'HLVID-002'), `HART search failed (${lang})`);
}

// 3. Partial publication (only HLVID-002, HLVID-003, HLVID-009 published)
const partialIds = new Set(['HLVID-002', 'HLVID-003', 'HLVID-009']);
const partialCsv = replaceStatusForTopics(rawCsv, partialIds, 'published');
const partialResult = validateAndBuildCatalog(partialCsv, {
  contentMap: TOPIC_CONTENT_MAP,
  requireRichContent: true,
  mode: 'published',
});
assert.equal(partialResult.errors.length, 0, `Partial errors: ${JSON.stringify(partialResult.errors)}`);
assert.equal(partialResult.countsByStatus.published, 3);
assert.equal(partialResult.countsByStatus.ready_for_review, 31);
assert.equal(partialResult.publishedEntries.length, 3);

const partialSlugs = new Set(partialResult.publishedEntries.map((a) => a.slug));
const unpublishedSlugs = publishedResult.publishedEntries
  .filter((a) => !partialIds.has(a.topicId ?? ''))
  .map((a) => a.slug);

for (const entry of partialResult.publishedEntries) {
  for (const rel of entry.relatedArticles) {
    assert.ok(
      partialSlugs.has(rel),
      `Partial leak: ${entry.topicId} links to unpublished slug "${rel}"`
    );
  }
  for (const lang of ['vi', 'en'] as const) {
    const html = buildArticleDetailHtml(entry, lang, {
      isPreview: false,
      allArticles: [...allBase, ...partialResult.publishedEntries],
    });
    for (const unpubSlug of unpublishedSlugs) {
      assert.equal(
        html.includes(unpubSlug),
        false,
        `Partial leak: ${entry.topicId} (${lang}) HTML contains unpublished slug "${unpubSlug}"`
      );
    }
  }
}

// Partial inclusive counts: 3 anchors + 3 video+article = all 6, video 3, article 6, both 3
assert.deepEqual(getContentTypeCounts([...allBase, ...partialResult.publishedEntries]), {
  all: 6,
  video: 3,
  article: 6,
  both: 3,
});

// 4. Missing rich content must fail validation when requireRichContent is true
const missingContentResult = validateAndBuildCatalog(partialCsv, {
  contentMap: {},
  requireRichContent: true,
  mode: 'published',
});
assert.ok(
  missingContentResult.errors.length >= 3,
  `Expected >=3 errors for missing rich content, got ${missingContentResult.errors.length}`
);
assert.equal(
  missingContentResult.publishedEntries.length,
  0,
  'Must not emit articles missing required rich content'
);

console.log(
  'content-preservation.test.ts PASS ' +
    `(34/34 parity, ${publishedTablePages} tables, ${publishedRelatedPages} related, ` +
    `${reviewNoteInPreviewCount} reviewNotices stripped, partial=3 clean, missing-content fails)`
);
