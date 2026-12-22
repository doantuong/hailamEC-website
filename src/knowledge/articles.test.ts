import assert from 'node:assert/strict';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import {
  BASE_KNOWLEDGE_ARTICLES,
  KNOWLEDGE_ARTICLES,
  filterArticles,
  getActiveCategories,
  getArticleHref,
  getPlannedCategories,
  getVisibleArticles,
  normalizeSearchText,
} from './articles';
import { KNOWLEDGE_CATEGORIES } from './categories';
import { PUBLISHED_VIDEO_CATALOG } from './generated-video-catalog';

// 1. Vietnamese accent-insensitive & Đ/đ normalization
{
  assert.equal(normalizeSearchText('Điện công nghiệp'), 'dien cong nghiep');
  assert.equal(normalizeSearchText('Đo lường & Điều khiển'), 'do luong & dieu khien');
  assert.equal(normalizeSearchText('Tự động hóa PLC/SCADA'), 'tu dong hoa plc/scada');
  assert.equal(normalizeSearchText('đóng cắt'), 'dong cat');
}

// 2. Category definitions and honest counts (baseline anchors + dynamic live catalog)
{
  assert.equal(KNOWLEDGE_CATEGORIES.length, 7);

  // Deterministic baseline homepage anchor checks
  assert.equal(BASE_KNOWLEDGE_ARTICLES.length, 3);
  const activeAnchors = getActiveCategories(KNOWLEDGE_CATEGORIES, BASE_KNOWLEDGE_ARTICLES);
  const plannedAnchors = getPlannedCategories(KNOWLEDGE_CATEGORIES, BASE_KNOWLEDGE_ARTICLES);
  assert.equal(activeAnchors.length, 2);
  assert.equal(plannedAnchors.length, 5);
  assert.equal(activeAnchors.find((c) => c.id === 'plc-scada')?.count, 2);
  assert.equal(activeAnchors.find((c) => c.id === 'industrial-electrical')?.count, 1);
  assert.equal(activeAnchors.reduce((sum, c) => sum + c.count, 0), BASE_KNOWLEDGE_ARTICLES.length);

  // Dynamic invariants across any publication state (0, 10, 34 published)
  const visible = getVisibleArticles();
  const expectedVisibleCount = BASE_KNOWLEDGE_ARTICLES.length + PUBLISHED_VIDEO_CATALOG.length;
  assert.equal(visible.length, expectedVisibleCount);
  assert.equal(
    visible.filter((a) => a.publicationStatus === 'homepage_anchor').length,
    BASE_KNOWLEDGE_ARTICLES.length
  );

  const activeLive = getActiveCategories(KNOWLEDGE_CATEGORIES, visible);
  const plannedLive = getPlannedCategories(KNOWLEDGE_CATEGORIES, visible);
  assert.equal(activeLive.length + plannedLive.length, KNOWLEDGE_CATEGORIES.length);
  assert.equal(activeLive.reduce((sum, c) => sum + c.count, 0), visible.length);
}

// 3. Search & filter behavior (accented, unaccented, Đ/đ, English, combined, empty)
{
  const anchors = BASE_KNOWLEDGE_ARTICLES;
  const visible = getVisibleArticles();

  // Exact counts on deterministic anchor fixture
  assert.equal(filterArticles(anchors, 'dien cong nghiep', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'tu dien dieu khien', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'dự phòng', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'du phong', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'Đóng cắt', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'dong cat', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'profinet', 'all', 'vi').length, 1);
  assert.equal(filterArticles(anchors, 'PLC', 'all', 'vi').length, 2);

  // English case-insensitive search on anchor fixture
  assert.equal(filterArticles(anchors, 'scan cycle', 'all', 'en').length, 1);
  assert.equal(filterArticles(anchors, 'IP65', 'all', 'en').length, 1);

  // Combined search + category filter on anchor fixture
  assert.equal(filterArticles(anchors, 'plc', 'plc-scada', 'vi').length, 2);
  assert.equal(filterArticles(anchors, 'plc', 'industrial-electrical', 'vi').length, 0);
  assert.equal(filterArticles(anchors, 'profinet', 'industrial-electrical', 'vi').length, 0);

  // Dynamic checks against live visible pool
  assert.ok(filterArticles(visible, 'PLC', 'all', 'vi').length >= 2);
  assert.ok(filterArticles(visible, 'plc', 'plc-scada', 'vi').length >= 2);
  assert.equal(filterArticles(visible, 'khong-ton-tai-xyz', 'all', 'vi').length, 0);
}

// 4. Unique language-neutral slugs, valid hrefs, and valid calculator references
{
  const slugs = new Set<string>();
  const toolSlugs = new Set<string>(CALCULATOR_SPECS.map((t) => t.slug));
  for (const article of KNOWLEDGE_ARTICLES) {
    assert.ok(/^[a-z0-9-]+$/.test(article.slug), `Invalid slug: ${article.slug}`);
    assert.equal(slugs.has(article.slug), false, `Duplicate slug: ${article.slug}`);
    slugs.add(article.slug);

    assert.ok(getArticleHref(article, 'vi').startsWith('/vi/'));
    assert.ok(getArticleHref(article, 'en').startsWith('/en/'));
    for (const tool of article.relatedTools) {
      assert.equal(toolSlugs.has(tool), true, `Unknown related tool: ${tool}`);
    }
    // No fabricated dates on homepage_anchor entries
    if (article.publicationStatus === 'homepage_anchor') {
      assert.equal(article.datePublished, undefined);
      assert.equal(article.dateModified, undefined);
    }
  }
}

console.log('KNOWLEDGE_HUB_TESTS_PASSED: 4/4 suites verified');
