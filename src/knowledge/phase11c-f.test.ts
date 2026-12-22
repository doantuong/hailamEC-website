import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TOPIC_CONTENT_MAP } from '../../content/video-topics-content';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import { ENABLED_SERVICE_PAGES } from '../services/registry';
import { ALLOWED_RFQ_SERVICE_MAP, resolveRfqQueryPrefill } from '../utils/contactForm';
import {
  GENERATED_VIDEO_SITEMAP_MARKER,
  buildArticleDetailHtml,
  buildVideoSitemapXml,
  reconcileVideoSitemap,
} from '../../scripts/generate-knowledge-pages';
import { validateAndBuildCatalog } from '../../scripts/import-video-catalog';
import { getVisibleArticles } from './articles';
import {
  CANONICAL_SERVICE_LINKS,
  TOPIC_SERVICE_MAP,
  buildRfqHref,
  getRelatedArticlesForCalculator,
  mapCalculatorCategoryToServiceSlug,
  resolveArticleServiceMapping,
} from './service-mapping';
import type { KnowledgeArticle } from './types';

const enabledServiceSlugs = new Set(ENABLED_SERVICE_PAGES.map((s) => s.slug));

// 1. Phase 11C player safeguards (unique SVG ID, switcher, fallback UI)
{
  const playerSrc = fs.readFileSync('src/components/EngineeringVideoPlayer.tsx', 'utf-8');
  assert.equal(playerSrc.includes('id="vid-grid"'), false, 'Hardcoded vid-grid pattern ID must be removed');
  assert.equal(playerSrc.includes('useId()'), true, 'Player must use useId() for SVG pattern ID');
  assert.equal(playerSrc.includes('handleSwitchPlatform'), true, 'Player must support in-player platform switching');
  assert.equal(playerSrc.includes('IFRAME_SLOW_TIMEOUT_MS'), true, 'Player must include iframe slow/timeout fallback');
  assert.equal(playerSrc.includes('handleRetryEmbed'), true, 'Player must include retry control on embed issues');
}

// 2. Load 34 preview topics (read-only) to verify 11D & 11E across all real topics
const rawCsv = fs.readFileSync('content/video-catalog.csv', 'utf-8');
const previewBuild = validateAndBuildCatalog(rawCsv, {
  contentMap: TOPIC_CONTENT_MAP,
  requireRichContent: true,
  mode: 'preview',
});
assert.equal(previewBuild.errors.length, 0);
assert.equal(previewBuild.publishedEntries.length, 34);

// 3. Phase 11E service mapping & allowlisted RFQ deep-link verification
{
  assert.equal(Object.keys(CANONICAL_SERVICE_LINKS).length, ENABLED_SERVICE_PAGES.length);
  for (const svc of ENABLED_SERVICE_PAGES) {
    const mirror = CANONICAL_SERVICE_LINKS[svc.slug];
    assert.ok(mirror, `Missing CANONICAL_SERVICE_LINKS entry for ${svc.slug}`);
    assert.equal(mirror.routeBase, svc.routeBase);
    assert.deepEqual(mirror.label, svc.shortLabel ?? svc.breadcrumbLabel);
    assert.ok(Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, svc.slug));
  }

  assert.equal(Object.keys(TOPIC_SERVICE_MAP).length, 34, 'All 34 HLVID topics must have canonical service mappings');
  for (const entry of previewBuild.publishedEntries) {
    assert.ok(entry.topicId && TOPIC_SERVICE_MAP[entry.topicId], `Missing mapping for ${entry.topicId}`);
    const mapping = resolveArticleServiceMapping(entry);
    assert.ok(enabledServiceSlugs.has(mapping.primaryService), `Invalid primary service ${mapping.primaryService}`);
    assert.ok(
      Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, mapping.primaryService),
      `Primary service not allowlisted in RFQ map: ${mapping.primaryService}`
    );
    for (const sec of mapping.secondaryServices) {
      assert.ok(enabledServiceSlugs.has(sec), `Invalid secondary service ${sec}`);
    }
    for (const lang of ['vi', 'en'] as const) {
      const href = buildRfqHref(lang, mapping.primaryService, mapping.rfqIntent);
      const qIdx = href.indexOf('?');
      const hIdx = href.indexOf('#');
      const search = href.slice(qIdx, hIdx);
      const parsed = resolveRfqQueryPrefill(search, lang);
      assert.ok(parsed, `RFQ query failed to parse for ${href}`);
      assert.equal(parsed!.serviceKey, mapping.primaryService);
      assert.equal(parsed!.intent, mapping.rfqIntent);
      assert.ok(parsed!.messageTemplate && parsed!.messageTemplate.length > 10);
    }
  }

  for (const spec of CALCULATOR_SPECS) {
    const slug = mapCalculatorCategoryToServiceSlug(spec.serviceCategory);
    assert.ok(enabledServiceSlugs.has(slug), `Calculator ${spec.slug} mapped to unknown service ${slug}`);
  }

  const prodVisible = getVisibleArticles();
  assert.ok(getRelatedArticlesForCalculator('plc-io-estimator', prodVisible).length >= 1);
  assert.ok(getRelatedArticlesForCalculator('voltage-drop', prodVisible).length >= 1);
}

// 4. Phase 11D & 11E rendered article HTML verification (published vs preview)
{
  const hlvid002Preview = previewBuild.publishedEntries.find((e) => e.topicId === 'HLVID-002')!;
  assert.ok(hlvid002Preview.reviewNotice?.vi, 'Expected HLVID-002 to carry reviewNotice in preview mode');

  const previewHtmlVi = buildArticleDetailHtml(hlvid002Preview, 'vi', {
    isPreview: true,
    allArticles: previewBuild.publishedEntries,
  });
  assert.ok(previewHtmlVi.includes('Ghi chú rà soát kỹ thuật:'), 'Preview mode must show reviewNotice');
  assert.ok(previewHtmlVi.includes('không phải bản chép lời (transcript) nguyên văn'), 'Must include honest educational-guide disclaimer');
  assert.ok(previewHtmlVi.includes('/vi/services/instrumentation-control/'), 'Must link canonical service page');
  assert.ok(previewHtmlVi.includes('/vi/?service=instrumentation-control&amp;intent=consultation#contact'), 'Must use allowlisted RFQ CTA');

  const publishedClone: KnowledgeArticle = {
    ...hlvid002Preview,
    reviewNotice: undefined,
  };
  const prodHtmlVi = buildArticleDetailHtml(publishedClone, 'vi', {
    isPreview: false,
    allArticles: [publishedClone],
  });
  assert.equal(prodHtmlVi.includes('Ghi chú rà soát kỹ thuật:'), false, 'Published HTML must never leak reviewNotice');
  assert.equal(prodHtmlVi.includes('HLVID-002'), false, 'Published HTML must never render internal HLVID ID');
  assert.equal(prodHtmlVi.includes('BẢN XEM TRƯỚC'), false, 'Published HTML must never leak preview banner');
  assert.equal(prodHtmlVi.includes('VideoObject'), false, 'Incomplete metadata must not emit VideoObject');
  assert.ok(prodHtmlVi.includes('index, follow'), 'Published HTML must allow indexing');
  assert.ok(prodHtmlVi.includes('Quay lại thư viện kiến thức kỹ thuật'), 'Must link back to hub');
}

// 5. Phase 11F video sitemap gating & safe cleanup (isolated temp directory)
{
  const incomplete = buildVideoSitemapXml(previewBuild.publishedEntries);
  assert.equal(incomplete.xml, null, 'Entries missing thumbnail/uploadDate must produce null video sitemap');
  assert.equal(incomplete.entryCount, 0);

  const syntheticComplete: KnowledgeArticle = {
    ...previewBuild.publishedEntries[0],
    video: {
      ...previewBuild.publishedEntries[0].video!,
      thumbnailUrl: '/hailam-ec-logo.png',
      uploadDate: '2026-06-01',
      duration: 'PT1M15S',
    },
  };
  const complete = buildVideoSitemapXml([syntheticComplete]);
  assert.ok(complete.xml && complete.xml.includes('<video:video>'));
  assert.equal(complete.entryCount, 2, 'Should emit VI + EN video entries');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hailam-vsitemap-test-'));
  try {
    // Emit when complete video exists
    const res1 = reconcileVideoSitemap([syntheticComplete], tmpDir);
    assert.deepEqual(res1, { emitted: true, entryCount: 2, removed: false });
    const emittedPath = path.join(tmpDir, 'public/video-sitemap.xml');
    assert.equal(fs.existsSync(emittedPath), true);
    assert.ok(fs.readFileSync(emittedPath, 'utf-8').includes(GENERATED_VIDEO_SITEMAP_MARKER));

    // Safely remove stale generated file when 0 eligible videos remain
    const res2 = reconcileVideoSitemap([], tmpDir);
    assert.deepEqual(res2, { emitted: false, entryCount: 0, removed: true });
    assert.equal(fs.existsSync(emittedPath), false);

    // Never delete a manually authored file without ownership marker
    fs.mkdirSync(path.dirname(emittedPath), { recursive: true });
    fs.writeFileSync(emittedPath, '<?xml version="1.0"?><urlset><!-- manual --></urlset>', 'utf-8');
    const res3 = reconcileVideoSitemap([], tmpDir);
    assert.deepEqual(res3, { emitted: false, entryCount: 0, removed: false });
    assert.equal(fs.existsSync(emittedPath), true);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

console.log('PHASE11C_TO_F_TESTS_PASSED: player, article-enhancements, service-mapping(34), rfq-deeplinks, video-sitemap');
