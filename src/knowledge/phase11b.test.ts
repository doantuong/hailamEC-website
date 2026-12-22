import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TOPIC_CONTENT_MAP } from '../../content/video-topics-content';
import { validateAndBuildCatalog } from '../../scripts/import-video-catalog';
import {
  BASE_KNOWLEDGE_ARTICLES,
  buildEditorialPreviewCatalog,
  filterArticles,
  getVisibleArticles,
} from './articles';
import { getActiveCollections, getArticleCollections, hasCollectionDiversity } from './collections';
import { getVerifiedCardThumbnail, resolveTechnicalCover } from './cover';
import { FEATURED_VIDEO_TOPIC_IDS } from './featured-priority';
import { PUBLISHED_VIDEO_CATALOG } from './generated-video-catalog';

// 1. Production featured priority list must never reference unpublished IDs
{
  const publishedIds = new Set(
    PUBLISHED_VIDEO_CATALOG.map((a) => a.topicId).filter((id): id is string => Boolean(id))
  );
  for (const id of FEATURED_VIDEO_TOPIC_IDS) {
    assert.equal(
      publishedIds.has(id),
      true,
      `FEATURED_VIDEO_TOPIC_IDS contains unpublished topicId "${id}"`
    );
  }
}

// 2. Load 34 preview topics via deduplicated preview builder (never duplicate across 0/10/34 published states)
const rawCsv = fs.readFileSync('content/video-catalog.csv', 'utf-8');
const built = validateAndBuildCatalog(rawCsv, {
  contentMap: TOPIC_CONTENT_MAP,
  requireRichContent: true,
  mode: 'preview',
});
assert.equal(built.errors.length, 0);
assert.equal(built.publishedEntries.length, 34);

const pool = buildEditorialPreviewCatalog(built.publishedEntries, BASE_KNOWLEDGE_ARTICLES);
assert.equal(pool.length, 37);
assert.equal(new Set(pool.map((a) => a.slug)).size, 37, 'Preview pool must have 37 unique slugs');

// Regression: preview builder never duplicates even when published entries coexist with preview entries
const simulatedAnchorsPlusPublished = [
  ...BASE_KNOWLEDGE_ARTICLES,
  ...built.publishedEntries.slice(0, 10),
];
const dedupedWithPublishedBase = buildEditorialPreviewCatalog(
  built.publishedEntries,
  simulatedAnchorsPlusPublished
);
assert.equal(dedupedWithPublishedBase.length, 37);
assert.equal(new Set(dedupedWithPublishedBase.map((a) => a.slug)).size, 37);

// 3. Cover family diversity across all 34 topics
const families = new Set<string>();
for (const entry of built.publishedEntries) {
  const cov = resolveTechnicalCover({
    slug: entry.slug,
    title: entry.title.vi,
    category: entry.category,
  });
  families.add(cov.family);
}
assert.ok(families.size >= 10, `Expected >=10 distinct cover families, got ${families.size}`);

// 4. Verified thumbnail helper rejects missing/external URLs
assert.equal(getVerifiedCardThumbnail({ image: undefined, verifiedThumbnailUrl: undefined }), null);
assert.equal(
  getVerifiedCardThumbnail({ image: undefined, verifiedThumbnailUrl: 'https://evil.example/thumb.jpg' }),
  null
);
assert.deepEqual(
  getVerifiedCardThumbnail({ image: undefined, verifiedThumbnailUrl: '/thumbs/pt.webp' }),
  { src: '/thumbs/pt.webp', alt: '' }
);

// 5. Search behavior: 4-20mA variants, unaccented Vietnamese, P&ID vs PID distinction
const mA_hyphen = filterArticles(pool, '4-20mA', 'all', 'vi');
const mA_endash = filterArticles(pool, '4–20 mA', 'all', 'vi');
assert.ok(mA_hyphen.length >= 2, 'Expected 4-20mA matches');
assert.equal(mA_hyphen.length, mA_endash.length, '4-20mA and 4–20 mA should return identical results');

assert.ok(filterArticles(pool, 'luu luong', 'all', 'vi').length >= 3);
assert.ok(filterArticles(pool, 'do muc', 'all', 'vi').length >= 4);
assert.ok(filterArticles(pool, 'tin hieu', 'all', 'vi').length >= 3);
assert.ok(filterArticles(pool, 'HART', 'all', 'en').length >= 1);
assert.ok(filterArticles(pool, 'Vortex', 'all', 'en').length >= 1);
assert.ok(filterArticles(pool, 'Control Valve', 'all', 'en').length >= 3);
assert.ok(filterArticles(pool, 'Loop Diagram', 'all', 'en').length >= 1);
assert.ok(filterArticles(pool, 'Instrument Index', 'all', 'en').length >= 1);

const pidAmpResults = filterArticles(pool, 'P&ID', 'all', 'vi');
assert.equal(pidAmpResults.length, 4, 'Expected exactly 4 P&ID topics');
const pidPlainResults = filterArticles(pool, 'PID', 'all', 'vi');
assert.deepEqual(
  pidPlainResults.map((a) => a.topicId),
  ['HLVID-021'],
  'Standalone PID should match only the PID control-loop topic (HLVID-021), never P&ID topics'
);
const pidOverlap = pidAmpResults.filter((a) => pidPlainResults.some((b) => b.id === a.id));
assert.equal(pidOverlap.length, 0, 'P&ID and PID result sets must be disjoint');

// 6. Presentation-layer collections return only non-empty groups and preserve original category IDs
const anchorCollections = getActiveCollections(BASE_KNOWLEDGE_ARTICLES);
assert.ok(anchorCollections.every((c) => c.count > 0));
assert.equal(hasCollectionDiversity(BASE_KNOWLEDGE_ARTICLES, 2), false);

const prodCollections = getActiveCollections(getVisibleArticles());
assert.ok(prodCollections.every((c) => c.count > 0));

const previewCollections = getActiveCollections(pool);
assert.ok(previewCollections.length >= 7);
assert.ok(previewCollections.every((c) => c.count > 0));
assert.equal(hasCollectionDiversity(pool, 4), true);

for (const art of built.publishedEntries) {
  assert.ok(getArticleCollections(art).length >= 1, `Expected >=1 collection for ${art.slug}`);
}

console.log(
  `PHASE11B_TESTS_PASSED: coverFamilies=${families.size}, previewPool=${pool.length}, collections=${previewCollections.length}, p&id=${pidAmpResults.length}, pid=${pidPlainResults.length}`
);
