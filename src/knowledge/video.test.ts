import assert from 'node:assert/strict';
import {
  BASE_KNOWLEDGE_ARTICLES,
  filterArticles,
  getContentTypeCounts,
  getVisibleArticles,
} from './articles';
import { PUBLISHED_VIDEO_CATALOG } from './generated-video-catalog';
import type { KnowledgeArticle } from './types';
import {
  buildVideoObjectJsonLd,
  findDuplicateTopicIds,
  formatIsoDuration,
  getArticleContentKind,
  validateVideoSource,
} from './video';

// 1. Valid provider URL parsing & official privacy-friendly embed URLs (non-production fixtures)
{
  const yt = validateVideoSource({
    topicId: 'FIXTURE-YT-001',
    videoTitle: { vi: 'Fixture YT', en: 'Fixture YT' },
    provider: 'youtube',
    originalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    aspectRatio: '16:9',
    publicationStatus: 'draft',
  });
  assert.equal(yt.isValid, true);
  assert.equal(yt.canEmbed, true);
  assert.equal(yt.safeEmbedUrl, 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1');

  const ytShort = validateVideoSource({
    topicId: 'FIXTURE-YTS-001',
    videoTitle: { vi: 'Fixture Shorts', en: 'Fixture Shorts' },
    provider: 'youtube_shorts',
    originalUrl: 'https://www.youtube.com/shorts/abcdefghijk',
    aspectRatio: '9:16',
    publicationStatus: 'draft',
  });
  assert.equal(ytShort.isValid, true);
  assert.equal(ytShort.resolvedVideoId, 'abcdefghijk');

  const tt = validateVideoSource({
    topicId: 'FIXTURE-TT-001',
    videoTitle: { vi: 'Fixture TikTok', en: 'Fixture TikTok' },
    provider: 'tiktok',
    originalUrl: 'https://www.tiktok.com/@hailam.ec/video/7123456789012345678',
    aspectRatio: '9:16',
    publicationStatus: 'draft',
  });
  assert.equal(tt.isValid, true);
  assert.equal(tt.safeEmbedUrl, 'https://www.tiktok.com/embed/v2/7123456789012345678');

  const fbReel = validateVideoSource({
    topicId: 'FIXTURE-FBR-001',
    videoTitle: { vi: 'Fixture FB Reel', en: 'Fixture FB Reel' },
    provider: 'facebook_reels',
    originalUrl: 'https://www.facebook.com/reel/123456789012345',
    aspectRatio: '9:16',
    publicationStatus: 'draft',
  });
  assert.equal(fbReel.isValid, true);
  assert.ok(fbReel.safeEmbedUrl?.startsWith('https://www.facebook.com/plugins/video.php?'));

  const mp4 = validateVideoSource({
    topicId: 'FIXTURE-MP4-001',
    videoTitle: { vi: 'Fixture MP4', en: 'Fixture MP4' },
    provider: 'self_hosted_mp4',
    originalUrl: '/videos/demo-fixture.mp4',
    aspectRatio: '16:9',
    publicationStatus: 'draft',
  });
  assert.equal(mp4.isValid, true);
  assert.equal(mp4.safeContentUrl, '/videos/demo-fixture.mp4');
  assert.equal(mp4.safeEmbedUrl, null);
}

// 2. Reject profile URLs, unsafe protocols, untrusted origins, and raw HTML
{
  const badUrls: Array<[Parameters<typeof validateVideoSource>[0]['provider'], string]> = [
    ['tiktok', 'https://www.tiktok.com/@hailam.ec'],
    ['facebook_video', 'https://www.facebook.com/profile.php?id=61580355839912'],
    ['youtube', 'javascript:alert(1)'],
    ['youtube', 'http://www.youtube.com/watch?v=dQw4w9WgXcQ'],
    ['youtube', 'https://evil.example/watch?v=dQw4w9WgXcQ'],
    ['youtube', '<iframe src="https://evil.example"></iframe>'],
    ['self_hosted_mp4', '//evil.example/video.mp4'],
    ['self_hosted_mp4', 'https://example.com/not-a-video.html'],
  ];
  for (const [provider, originalUrl] of badUrls) {
    const res = validateVideoSource({
      topicId: 'FIXTURE-BAD',
      videoTitle: { vi: 'Bad', en: 'Bad' },
      provider,
      originalUrl,
      aspectRatio: '16:9',
      publicationStatus: 'draft',
    });
    assert.equal(res.isValid, false, `Should reject ${provider}: ${originalUrl}`);
    assert.equal(res.canEmbed, false);
  }
}

// 3. Duration formatting & VideoObject JSON-LD strict gating
{
  assert.equal(formatIsoDuration('PT2M15S'), '2:15');
  assert.equal(formatIsoDuration('PT1H02M03S'), '1:02:03');
  assert.equal(formatIsoDuration('PT45S'), '0:45');
  assert.equal(formatIsoDuration('invalid'), undefined);

  const baseFixture: KnowledgeArticle = {
    id: 'fix-art',
    topicId: 'FIX-001',
    slug: 'fixture-article',
    category: 'instrumentation',
    title: { vi: 'Tiêu đề thử', en: 'Fixture Title' },
    excerpt: { vi: 'Mô tả thử', en: 'Fixture excerpt' },
    keywords: { vi: ['4-20mA', 'đo lường'], en: ['4-20mA', 'instrumentation'] },
    estimatedReadingTime: { vi: 3, en: 3 },
    content: { vi: [{ type: 'paragraph', text: 'Nội dung thử' }], en: [{ type: 'paragraph', text: 'Body' }] },
    relatedTools: [],
    relatedServices: [],
    relatedArticles: [],
    seoTitle: { vi: 'SEO', en: 'SEO' },
    seoDescription: { vi: 'SEO desc', en: 'SEO desc' },
    publicationStatus: 'published',
    video: {
      topicId: 'FIX-001',
      videoTitle: { vi: 'Video kiểm thử', en: 'Fixture Video' },
      provider: 'youtube',
      originalUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      aspectRatio: '16:9',
      publicationStatus: 'published',
      // Intentionally missing thumbnailUrl & uploadDate -> must NOT emit VideoObject
    },
  };
  assert.equal(buildVideoObjectJsonLd(baseFixture, 'vi'), null);

  const completeFixture: KnowledgeArticle = {
    ...baseFixture,
    video: {
      ...baseFixture.video!,
      thumbnailUrl: '/hailam-ec-logo.png',
      uploadDate: '2026-01-15',
      duration: 'PT1M30S',
    },
  };
  const ld = buildVideoObjectJsonLd(completeFixture, 'vi');
  assert.ok(ld !== null);
  assert.equal(ld!['@type'], 'VideoObject');
  assert.equal(ld!.duration, 'PT1M30S');
  assert.equal(getArticleContentKind(completeFixture), 'both');
}

// 4. Content-type filtering & duplicate topicId detection on fixtures + production catalog
{
  // Deterministic empty-video baseline on anchors
  const baselineCounts = getContentTypeCounts(BASE_KNOWLEDGE_ARTICLES);
  assert.deepEqual(baselineCounts, { all: 3, video: 0, article: 3, both: 0 });

  // Dynamic invariants on live production catalog (0, 10, or 34 published)
  const prod = getVisibleArticles();
  assert.deepEqual(findDuplicateTopicIds(prod), []);
  const prodCounts = getContentTypeCounts(prod);
  assert.equal(prodCounts.all, BASE_KNOWLEDGE_ARTICLES.length + PUBLISHED_VIDEO_CATALOG.length);
  assert.equal(prodCounts.video, PUBLISHED_VIDEO_CATALOG.length);
  assert.equal(prodCounts.article, BASE_KNOWLEDGE_ARTICLES.length + PUBLISHED_VIDEO_CATALOG.length);
  assert.equal(prodCounts.both, PUBLISHED_VIDEO_CATALOG.length);

  const fixtureVideoOnly: KnowledgeArticle = {
    id: 'fix-vid-only',
    topicId: 'FIX-VID-1',
    slug: 'fix-vid-only',
    category: 'instrumentation',
    title: { vi: 'Kiểm tra vòng dòng 4–20 mA', en: '4–20 mA Loop Check' },
    excerpt: { vi: 'Hướng dẫn ngắn', en: 'Short clip' },
    keywords: { vi: ['vòng dòng', 'đo lường'], en: ['loop check'] },
    estimatedReadingTime: { vi: 1, en: 1 },
    relatedTools: ['4-20ma-loop-scaling'],
    relatedServices: [],
    relatedArticles: [],
    seoTitle: { vi: 't', en: 't' },
    seoDescription: { vi: 'd', en: 'd' },
    publicationStatus: 'published',
    video: {
      topicId: 'FIX-VID-1',
      videoTitle: { vi: 'Loop Check', en: 'Loop Check' },
      provider: 'youtube_shorts',
      originalUrl: 'https://www.youtube.com/shorts/abcdefghijk',
      aspectRatio: '9:16',
      publicationStatus: 'published',
    },
  };

  assert.equal(getArticleContentKind(fixtureVideoOnly), 'video');
  assert.equal(
    filterArticles([...BASE_KNOWLEDGE_ARTICLES, fixtureVideoOnly], 'vong dong', 'instrumentation', 'vi', 'video').length,
    1
  );
  assert.equal(
    filterArticles([...BASE_KNOWLEDGE_ARTICLES, fixtureVideoOnly], 'vong dong', 'instrumentation', 'vi', 'article').length,
    0
  );
  assert.deepEqual(findDuplicateTopicIds([fixtureVideoOnly, { ...fixtureVideoOnly, id: 'dup' }]), ['FIX-VID-1']);
}

console.log('VIDEO_ARCHITECTURE_TESTS_PASSED: 4/4 suites verified');
