import assert from 'node:assert/strict';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import {
  KNOWLEDGE_ARTICLES,
  filterArticles,
  getActiveCategories,
  getArticleHref,
  getPlannedCategories,
  getVisibleArticles,
  normalizeSearchText,
} from './articles';
import { KNOWLEDGE_CATEGORIES } from './categories';

// 1. Vietnamese accent-insensitive & Đ/đ normalization
{
  assert.equal(normalizeSearchText('Điện công nghiệp'), 'dien cong nghiep');
  assert.equal(normalizeSearchText('Đo lường & Điều khiển'), 'do luong & dieu khien');
  assert.equal(normalizeSearchText('Tự động hóa PLC/SCADA'), 'tu dong hoa plc/scada');
  assert.equal(normalizeSearchText('đóng cắt'), 'dong cat');
}

// 2. Category definitions and honest counts
{
  assert.equal(KNOWLEDGE_CATEGORIES.length, 7);
  const visible = getVisibleArticles();
  assert.equal(visible.length, 3);
  const active = getActiveCategories(KNOWLEDGE_CATEGORIES, visible);
  const planned = getPlannedCategories(KNOWLEDGE_CATEGORIES, visible);
  assert.equal(active.length, 2);
  assert.equal(planned.length, 5);
  assert.equal(active.find((c) => c.id === 'plc-scada')?.count, 2);
  assert.equal(active.find((c) => c.id === 'industrial-electrical')?.count, 1);
  assert.equal(active.reduce((sum, c) => sum + c.count, 0), visible.length);
}

// 3. Search & filter behavior (accented, unaccented, Đ/đ, English, combined, empty)
{
  const visible = getVisibleArticles();

  // Unaccented Vietnamese with Đ -> d
  assert.equal(filterArticles(visible, 'dien cong nghiep', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'tu dien dieu khien', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'dự phòng', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'du phong', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'Đóng cắt', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'dong cat', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'profinet', 'all', 'vi').length, 1);
  assert.equal(filterArticles(visible, 'PLC', 'all', 'vi').length, 2);

  // English case-insensitive search
  assert.equal(filterArticles(visible, 'scan cycle', 'all', 'en').length, 1);
  assert.equal(filterArticles(visible, 'IP65', 'all', 'en').length, 1);

  // Combined search + category filter
  assert.equal(filterArticles(visible, 'plc', 'plc-scada', 'vi').length, 2);
  assert.equal(filterArticles(visible, 'plc', 'industrial-electrical', 'vi').length, 0);
  assert.equal(filterArticles(visible, 'profinet', 'industrial-electrical', 'vi').length, 0);

  // Empty-result state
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
