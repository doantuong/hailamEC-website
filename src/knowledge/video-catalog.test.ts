import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  REQUIRED_CSV_HEADERS,
  parseCsvRecords,
  secondsToIsoDuration,
  validateAndBuildCatalog,
} from '../../scripts/import-video-catalog';
import { getContentTypeCounts } from './articles';
import { PUBLISHED_VIDEO_CATALOG } from './generated-video-catalog';
import {
  resolveCanonicalVideoUrl,
  selectPrimaryVideoSource,
} from './video';

const HEADER = REQUIRED_CSV_HEADERS.join(',');

function csvRow(fields: Partial<Record<(typeof REQUIRED_CSV_HEADERS)[number], string>>): string {
  const esc = (v = '') => {
    if (/[",\n\r]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
    return v;
  };
  return REQUIRED_CSV_HEADERS.map((h) => esc(fields[h] ?? '')).join(',');
}

// 1. Deterministic multi-platform priority (YouTube > TikTok > Facebook)
{
  const ttUrl = 'https://www.tiktok.com/@fixture/video/7123456789012345678?is_from_webapp=1&sender_device=pc';
  const fbUrl = 'https://www.facebook.com/reel/123456789012345?s=yWDuG2';
  const ytUrl = 'https://www.youtube.com/shorts/abcdefghijk?feature=share';

  const ttOnly = selectPrimaryVideoSource({ tiktok: ttUrl });
  assert.equal(ttOnly.primaryPlatform, 'tiktok');
  assert.equal(ttOnly.primaryProvider, 'tiktok');
  assert.equal(ttOnly.availableLinks.length, 1);

  const fbOnly = selectPrimaryVideoSource({ facebook: fbUrl });
  assert.equal(fbOnly.primaryPlatform, 'facebook');
  assert.equal(fbOnly.primaryProvider, 'facebook_reels');
  assert.equal(fbOnly.availableLinks.length, 1);

  const ytOnly = selectPrimaryVideoSource({ youtube: ytUrl });
  assert.equal(ytOnly.primaryPlatform, 'youtube');
  assert.equal(ytOnly.primaryProvider, 'youtube_shorts');
  assert.equal(ytOnly.availableLinks.length, 1);

  const ttFb = selectPrimaryVideoSource({ tiktok: ttUrl, facebook: fbUrl });
  assert.equal(ttFb.primaryPlatform, 'tiktok');
  assert.deepEqual(
    ttFb.availableLinks.map((l) => l.platform),
    ['tiktok', 'facebook']
  );

  // Adding YouTube later promotes YouTube to primary automatically
  const allThree = selectPrimaryVideoSource({ tiktok: ttUrl, facebook: fbUrl, youtube: ytUrl });
  assert.equal(allThree.primaryPlatform, 'youtube');
  assert.deepEqual(
    allThree.availableLinks.map((l) => l.platform),
    ['youtube', 'tiktok', 'facebook']
  );

  // Removing primary falls back cleanly to TikTok, then Facebook
  const ytRemoved = selectPrimaryVideoSource({ tiktok: ttUrl, facebook: fbUrl });
  assert.equal(ytRemoved.primaryPlatform, 'tiktok');
  const ytTtRemoved = selectPrimaryVideoSource({ facebook: fbUrl });
  assert.equal(ytTtRemoved.primaryPlatform, 'facebook');
}

// 2. Canonical URL cleaning & shortened sharing link rejection
{
  const ytTracking = resolveCanonicalVideoUrl(
    'youtube',
    'https://youtu.be/dQw4w9WgXcQ?si=abc123&t=12'
  );
  assert.equal(ytTracking.isValid, true);
  assert.equal(ytTracking.canonicalUrl, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(ytTracking.videoId, 'dQw4w9WgXcQ');

  const shortTt = resolveCanonicalVideoUrl('tiktok', 'https://vm.tiktok.com/ZM6abc123/');
  assert.equal(shortTt.isValid, false);
  assert.equal(shortTt.requiresCanonicalUrl, true);

  const shortFb = resolveCanonicalVideoUrl('facebook', 'https://fb.watch/abcd1234/');
  assert.equal(shortFb.isValid, false);
  assert.equal(shortFb.requiresCanonicalUrl, true);

  const shareFb = resolveCanonicalVideoUrl('facebook', 'https://www.facebook.com/share/r/123456/');
  assert.equal(shareFb.isValid, false);
  assert.equal(shareFb.requiresCanonicalUrl, true);

  const profileTt = resolveCanonicalVideoUrl('tiktok', 'https://www.tiktok.com/@hailam.ec');
  assert.equal(profileTt.isValid, false);

  const htmlInjection = resolveCanonicalVideoUrl('youtube', '<iframe src="https://evil.example"></iframe>');
  assert.equal(htmlInjection.isValid, false);

  const insecureHttp = resolveCanonicalVideoUrl('youtube', 'http://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(insecureHttp.isValid, false);
}

// 3. RFC 4180 CSV parser: UTF-8 BOM, quoted fields, commas, multiline, escaped quotes
{
  const raw =
    '\uFEFF' +
    HEADER +
    '\r\n' +
    csvRow({
      topic_id: 'FIX-001',
      slug: 'kiem-tra-dong-dien-4-20ma',
      category: 'instrumentation',
      title_vi: 'Kiểm tra "vòng dòng" 4–20 mA, độ chính xác cao',
      title_en: 'Checking 4–20 mA "loop", high accuracy',
      description_vi: 'Dòng 1: Đo tín hiệu.\nDòng 2: Kiểm tra NAMUR NE 43.',
      description_en: 'Line 1: Measure loop.\nLine 2: Check NAMUR NE 43.',
      tiktok_url: 'https://www.tiktok.com/@fixture/video/7123456789012345678?lang=vi',
      facebook_url: 'https://www.facebook.com/reel/123456789012345?mibextid=rS40aB',
      youtube_url: 'https://www.youtube.com/shorts/abcdefghijk?si=tracking123',
      duration_seconds: '135',
      published_date: '2026-05-10',
      video_language: 'vi',
      aspect_ratio: '9:16',
      related_tools: '4-20ma-loop-scaling;plc-analog-scaling',
      related_services: 'Đo lường công nghiệp;Tích hợp PLC/SCADA',
      publication_status: 'published',
    });

  const parsed = parseCsvRecords(raw);
  assert.equal(parsed.parseErrors.length, 0);
  assert.equal(parsed.rows.length, 1);
  assert.equal(parsed.rows[0].fields.title_vi, 'Kiểm tra "vòng dòng" 4–20 mA, độ chính xác cao');
  assert.ok(parsed.rows[0].fields.description_vi.includes('\n'));
  assert.equal(secondsToIsoDuration('135'), 'PT2M15S');

  const res = validateAndBuildCatalog(raw);
  assert.equal(res.errors.length, 0);
  assert.equal(res.publishedEntries.length, 1);
  const entry = res.publishedEntries[0];
  // 1 topic on 3 platforms counts as 1 unique video topic
  assert.equal(entry.video?.provider, 'youtube_shorts');
  assert.equal(entry.video?.relatedVideoLinks?.length, 2);
  assert.equal(entry.video?.duration, 'PT2M15S');
  assert.equal(getContentTypeCounts(res.publishedEntries).video, 1);
}

// 4. Draft, ready_for_review, archived exclusion + unique topic/URL progression
{
  const csv = [
    HEADER,
    csvRow({
      topic_id: 'FIX-PUB',
      slug: 'fixture-pub',
      category: 'plc-scada',
      title_vi: 'Chủ đề xuất bản',
      title_en: 'Published topic',
      description_vi: 'Mô tả VI',
      description_en: 'Desc EN',
      tiktok_url: 'https://www.tiktok.com/@fixture/video/7123456789012345001',
      facebook_url: 'https://www.facebook.com/reel/123456789000001',
      publication_status: 'published',
    }),
    csvRow({
      topic_id: 'FIX-DRAFT',
      slug: 'fixture-draft',
      category: 'plc-scada',
      title_vi: 'Nháp bí mật',
      title_en: 'Secret draft',
      description_vi: 'Không được xuất bản',
      description_en: 'Must never ship',
      tiktok_url: 'https://www.tiktok.com/@fixture/video/7123456789012345002',
      publication_status: 'draft',
    }),
    csvRow({
      topic_id: 'FIX-REVIEW',
      slug: 'fixture-review',
      category: 'plc-scada',
      title_vi: 'Chờ duyệt',
      title_en: 'Pending review',
      publication_status: 'ready_for_review',
    }),
    csvRow({
      topic_id: 'FIX-ARCH',
      slug: 'fixture-archived',
      category: 'plc-scada',
      title_vi: 'Đã lưu trữ',
      title_en: 'Archived topic',
      publication_status: 'archived',
    }),
  ].join('\n');

  const res = validateAndBuildCatalog(csv);
  assert.equal(res.errors.length, 0);
  assert.equal(res.countsByStatus.published, 1);
  assert.equal(res.countsByStatus.draft, 1);
  assert.equal(res.countsByStatus.ready_for_review, 1);
  assert.equal(res.countsByStatus.archived, 1);
  assert.equal(res.publishedEntries.length, 1);
  assert.equal(res.publishedEntries[0].topicId, 'FIX-PUB');
  assert.equal(res.publishedEntries[0].video?.provider, 'tiktok');
}

// 5. Validation errors: duplicate topic_id, duplicate slug, duplicate video ID, invalid published entry
{
  const dupCsv = [
    HEADER,
    csvRow({
      topic_id: 'DUP-1',
      slug: 'slug-a',
      category: 'plc-scada',
      title_vi: 'A',
      title_en: 'A',
      description_vi: 'D',
      description_en: 'D',
      youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      publication_status: 'published',
    }),
    csvRow({
      topic_id: 'DUP-1',
      slug: 'slug-a',
      category: 'unknown-cat',
      title_vi: 'B',
      title_en: 'B',
      description_vi: 'D',
      description_en: 'D',
      youtube_url: 'https://youtu.be/dQw4w9WgXcQ',
      publication_status: 'published',
    }),
    csvRow({
      topic_id: 'BAD-PUB',
      slug: 'bad-pub',
      category: 'plc-scada',
      title_vi: 'Thiếu URL hợp lệ',
      title_en: 'Missing valid URL',
      description_vi: 'D',
      description_en: 'D',
      tiktok_url: 'https://vm.tiktok.com/ZM6short/',
      publication_status: 'published',
    }),
  ].join('\n');

  const res = validateAndBuildCatalog(dupCsv);
  assert.ok(res.errors.length >= 5);
  assert.ok(res.errors.some((e) => e.rowNumber === 3 && e.field === 'topic_id'));
  assert.ok(res.errors.some((e) => e.rowNumber === 3 && e.field === 'slug'));
  assert.ok(res.errors.some((e) => e.rowNumber === 3 && e.field === 'category'));
  assert.ok(res.errors.some((e) => e.rowNumber === 3 && e.field === 'youtube_url'));
  assert.ok(res.errors.some((e) => e.rowNumber === 4 && e.field === 'tiktok_url'));
  // Never silently publish broken row 4
  assert.equal(
    res.publishedEntries.some((e) => e.topicId === 'BAD-PUB'),
    false
  );
}

// 6. Production catalog integrity: exact parity with CSV `published` rows & zero unpublished leakage
{
  const prodCsvPath = path.resolve(import.meta.dirname, '../../content/video-catalog.csv');
  assert.equal(fs.existsSync(prodCsvPath), true);
  const rawProdCsv = fs.readFileSync(prodCsvPath, 'utf-8');
  const parsedProdCsv = parseCsvRecords(rawProdCsv);
  assert.equal(parsedProdCsv.parseErrors.length, 0);

  const csvPublishedRows = parsedProdCsv.rows.filter(
    (r) => r.fields.publication_status === 'published'
  );
  const expectedPublishedTopicIds = csvPublishedRows.map((r) => r.fields.topic_id).sort();
  const expectedPublishedSlugs = csvPublishedRows.map((r) => r.fields.slug).sort();

  const prodRes = validateAndBuildCatalog(rawProdCsv);
  assert.equal(prodRes.errors.length, 0);
  assert.equal(prodRes.publishedEntries.length, csvPublishedRows.length);
  assert.equal(PUBLISHED_VIDEO_CATALOG.length, csvPublishedRows.length);

  assert.deepEqual(
    PUBLISHED_VIDEO_CATALOG.map((e) => e.topicId).sort(),
    expectedPublishedTopicIds
  );
  assert.deepEqual(
    PUBLISHED_VIDEO_CATALOG.map((e) => e.slug).sort(),
    expectedPublishedSlugs
  );
  assert.equal(
    PUBLISHED_VIDEO_CATALOG.every((e) => e.publicationStatus === 'published' && e.reviewNotice === undefined),
    true
  );
}

console.log('VIDEO_CATALOG_TESTS_PASSED: 6/6 suites verified');
