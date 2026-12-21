import type {
  KnowledgeArticle,
  KnowledgeVideoMetadata,
  Lang,
  MultiPlatformVideoLinks,
  VideoPlatformKey,
  VideoProvider,
} from './types';

export interface ValidatedVideoSource {
  isValid: boolean;
  canEmbed: boolean;
  safeOriginalUrl: string | null;
  safeEmbedUrl: string | null;
  safeContentUrl: string | null;
  resolvedVideoId: string | null;
  rejectionReason?: string;
}

const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
]);

const TIKTOK_HOSTS = new Set([
  'tiktok.com',
  'www.tiktok.com',
  'm.tiktok.com',
]);

const FACEBOOK_HOSTS = new Set([
  'facebook.com',
  'www.facebook.com',
  'm.facebook.com',
  'fb.watch',
  'www.fb.watch',
]);

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const TIKTOK_ID_RE = /^\d{10,25}$/;
const FACEBOOK_VIDEO_ID_RE = /^\d{5,25}$/;

export function getProviderDisplayName(provider: VideoProvider): string {
  switch (provider) {
    case 'youtube':
      return 'YouTube';
    case 'youtube_shorts':
      return 'YouTube Shorts';
    case 'tiktok':
      return 'TikTok';
    case 'facebook_video':
      return 'Facebook Video';
    case 'facebook_reels':
      return 'Facebook Reels';
    case 'self_hosted_mp4':
      return 'MP4';
  }
}

export function getProviderWatchLabel(provider: VideoProvider, lang: Lang): string {
  const isVi = lang === 'vi';
  switch (provider) {
    case 'youtube':
    case 'youtube_shorts':
      return isVi ? 'Xem trên YouTube' : 'Watch on YouTube';
    case 'tiktok':
      return isVi ? 'Xem trên TikTok' : 'Watch on TikTok';
    case 'facebook_video':
    case 'facebook_reels':
      return isVi ? 'Xem trên Facebook' : 'Watch on Facebook';
    case 'self_hosted_mp4':
      return isVi ? 'Mở tệp video gốc' : 'Open original video';
  }
}

function tryParseHttpsUrl(raw: string): URL | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || /[<>"'\s]/.test(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isSafeLocalAssetPath(raw?: string): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  return (
    trimmed.startsWith('/') &&
    !trimmed.startsWith('//') &&
    !/[<>"'\s]/.test(trimmed)
  );
}

export function parseYouTubeVideoId(rawUrl: string): string | null {
  const u = tryParseHttpsUrl(rawUrl);
  if (!u || !YOUTUBE_HOSTS.has(u.hostname.toLowerCase())) return null;

  const host = u.hostname.toLowerCase();
  let candidate: string | null = null;
  if (host === 'youtu.be') {
    candidate = u.pathname.replace(/^\//, '').split('/')[0] ?? null;
  } else if (u.pathname.startsWith('/shorts/')) {
    candidate = u.pathname.slice('/shorts/'.length).split('/')[0] ?? null;
  } else if (u.pathname.startsWith('/embed/')) {
    candidate = u.pathname.slice('/embed/'.length).split('/')[0] ?? null;
  } else if (u.pathname === '/watch') {
    candidate = u.searchParams.get('v');
  }
  return candidate && YOUTUBE_ID_RE.test(candidate) ? candidate : null;
}

export function parseTikTokVideoId(rawUrl: string): string | null {
  const u = tryParseHttpsUrl(rawUrl);
  if (!u || !TIKTOK_HOSTS.has(u.hostname.toLowerCase())) return null;
  // Distinguish individual video URLs (/@user/video/{id}) from profile URLs (/@user)
  const match = u.pathname.match(/^\/@[^/]+\/video\/(\d{10,25})(?:\/|$)/);
  return match ? match[1] : null;
}

export interface CanonicalVideoResult {
  isValid: boolean;
  requiresCanonicalUrl: boolean;
  platform: VideoPlatformKey;
  provider: VideoProvider;
  canonicalUrl: string | null;
  videoId: string | null;
  isVerticalHint: boolean;
  reason?: string;
}

export interface PrimaryVideoSelection {
  primaryPlatform: VideoPlatformKey | null;
  primaryProvider: VideoProvider | null;
  primaryUrl: string | null;
  primaryVideoId: string | null;
  isVerticalHint: boolean;
  availableLinks: Array<{
    platform: VideoPlatformKey;
    provider: VideoProvider;
    url: string;
    videoId: string | null;
  }>;
}

export const VIDEO_PLATFORM_PRIORITY: readonly VideoPlatformKey[] = [
  'youtube',
  'tiktok',
  'facebook',
];

const SHORT_TIKTOK_HOSTS = new Set(['vm.tiktok.com', 'vt.tiktok.com']);
const SHORT_FACEBOOK_HOSTS = new Set(['fb.watch', 'www.fb.watch']);

export function getPlatformDisplayName(platform: VideoPlatformKey): string {
  switch (platform) {
    case 'youtube':
      return 'YouTube';
    case 'tiktok':
      return 'TikTok';
    case 'facebook':
      return 'Facebook';
  }
}

export function extractFacebookVideoId(rawUrl: string): string | null {
  const u = tryParseHttpsUrl(rawUrl);
  if (!u || !FACEBOOK_HOSTS.has(u.hostname.toLowerCase())) return null;
  const host = u.hostname.toLowerCase();
  if (SHORT_FACEBOOK_HOSTS.has(host)) return null;
  const reelMatch = u.pathname.match(/^\/reel\/(\d{5,25})(?:\/|$)/);
  if (reelMatch) return reelMatch[1];
  const videosMatch = u.pathname.match(/^\/[^/]+\/videos\/(?:[^/]+\/)?(\d{5,25})(?:\/|$)/);
  if (videosMatch) return videosMatch[1];
  if (u.pathname === '/watch' || u.pathname === '/watch/' || /^\/video\.php$/i.test(u.pathname)) {
    const v = u.searchParams.get('v');
    if (v && FACEBOOK_VIDEO_ID_RE.test(v)) return v;
  }
  return null;
}

export function isFacebookIndividualVideoUrl(rawUrl: string): boolean {
  const u = tryParseHttpsUrl(rawUrl);
  if (!u || !FACEBOOK_HOSTS.has(u.hostname.toLowerCase())) return false;
  const host = u.hostname.toLowerCase();
  // Shortened sharing links require a canonical URL instead of guessing an ID
  if (SHORT_FACEBOOK_HOSTS.has(host)) return false;
  if (/^\/share\/(?:v|r)\//.test(u.pathname)) return false;
  // Reject profile pages (e.g. /profile.php?id=...)
  if (u.pathname === '/profile.php') return false;
  if (/^\/reel\/\d{5,25}(?:\/|$)/.test(u.pathname)) return true;
  if (/^\/[^/]+\/videos\/(?:[^/]+\/)?\d{5,25}(?:\/|$)/.test(u.pathname)) return true;
  if (u.pathname === '/watch' || u.pathname === '/watch/') {
    const v = u.searchParams.get('v');
    return Boolean(v && FACEBOOK_VIDEO_ID_RE.test(v));
  }
  if (/^\/video\.php$/i.test(u.pathname)) {
    const v = u.searchParams.get('v');
    return Boolean(v && FACEBOOK_VIDEO_ID_RE.test(v));
  }
  return false;
}

/**
 * Validates and canonicalizes a single platform URL while safely stripping tracking
 * query parameters. Shortened share links are explicitly flagged instead of
 * fabricating an identifier.
 */
export function resolveCanonicalVideoUrl(
  platform: VideoPlatformKey,
  rawUrl: string
): CanonicalVideoResult {
  const baseFail = (
    provider: VideoProvider,
    reason: string,
    requiresCanonicalUrl = false
  ): CanonicalVideoResult => ({
    isValid: false,
    requiresCanonicalUrl,
    platform,
    provider,
    canonicalUrl: null,
    videoId: null,
    isVerticalHint: false,
    reason,
  });

  const trimmed = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  if (!trimmed) return baseFail(platform === 'facebook' ? 'facebook_video' : platform, 'Empty URL');
  if (/[<>"'\s]/.test(trimmed)) {
    return baseFail(
      platform === 'facebook' ? 'facebook_video' : platform,
      'Unsafe characters or HTML detected in URL'
    );
  }
  const u = tryParseHttpsUrl(trimmed);
  if (!u) {
    return baseFail(
      platform === 'facebook' ? 'facebook_video' : platform,
      'URL must use valid https:// scheme'
    );
  }
  const host = u.hostname.toLowerCase();

  if (platform === 'youtube') {
    if (!YOUTUBE_HOSTS.has(host)) {
      return baseFail('youtube', `Unsupported YouTube host: ${host}`);
    }
    const isShort = u.pathname.startsWith('/shorts/');
    const id = parseYouTubeVideoId(trimmed);
    if (!id) {
      return baseFail(
        isShort ? 'youtube_shorts' : 'youtube',
        'Invalid or non-individual YouTube video URL'
      );
    }
    return {
      isValid: true,
      requiresCanonicalUrl: false,
      platform: 'youtube',
      provider: isShort ? 'youtube_shorts' : 'youtube',
      canonicalUrl: isShort
        ? `https://www.youtube.com/shorts/${id}`
        : `https://www.youtube.com/watch?v=${id}`,
      videoId: id,
      isVerticalHint: isShort,
    };
  }

  if (platform === 'tiktok') {
    if (SHORT_TIKTOK_HOSTS.has(host) || (TIKTOK_HOSTS.has(host) && u.pathname.startsWith('/t/'))) {
      return baseFail(
        'tiktok',
        'Shortened TikTok sharing URL requires a canonical /@user/video/{id} URL',
        true
      );
    }
    if (!TIKTOK_HOSTS.has(host)) {
      return baseFail('tiktok', `Unsupported TikTok host: ${host}`);
    }
    const id = parseTikTokVideoId(trimmed);
    if (!id) {
      return baseFail('tiktok', 'Invalid TikTok video URL (profile URLs are not allowed)');
    }
    const userMatch = u.pathname.match(/^\/(@[^/]+)\/video\/\d+/);
    const handle = userMatch ? userMatch[1] : '@video';
    return {
      isValid: true,
      requiresCanonicalUrl: false,
      platform: 'tiktok',
      provider: 'tiktok',
      canonicalUrl: `https://www.tiktok.com/${handle}/video/${id}`,
      videoId: id,
      isVerticalHint: true,
    };
  }

  // facebook
  if (
    SHORT_FACEBOOK_HOSTS.has(host) ||
    (FACEBOOK_HOSTS.has(host) && /^\/share\/(?:v|r)\//.test(u.pathname))
  ) {
    return baseFail(
      'facebook_reels',
      'Shortened Facebook sharing URL requires a canonical /reel/{id} or /videos/{id} URL',
      true
    );
  }
  if (!FACEBOOK_HOSTS.has(host)) {
    return baseFail('facebook_video', `Unsupported Facebook host: ${host}`);
  }
  if (!isFacebookIndividualVideoUrl(trimmed)) {
    return baseFail(
      'facebook_video',
      'Invalid Facebook video/reel URL (profile URLs are not allowed)'
    );
  }
  const isReel = /^\/reel\//.test(u.pathname);
  const id = extractFacebookVideoId(trimmed);
  const canonicalUrl = isReel && id
    ? `https://www.facebook.com/reel/${id}/`
    : id
    ? `https://www.facebook.com/watch/?v=${id}`
    : `${u.origin}${u.pathname}`;
  return {
    isValid: true,
    requiresCanonicalUrl: false,
    platform: 'facebook',
    provider: isReel ? 'facebook_reels' : 'facebook_video',
    canonicalUrl,
    videoId: id,
    isVerticalHint: isReel,
  };
}

/**
 * Deterministic multi-platform priority selector:
 * Priority 1: YouTube / YouTube Shorts
 * Priority 2: TikTok
 * Priority 3: Facebook Reels / Facebook Video
 */
export function selectPrimaryVideoSource(
  platforms?: MultiPlatformVideoLinks
): PrimaryVideoSelection {
  const availableLinks: PrimaryVideoSelection['availableLinks'] = [];
  if (platforms) {
    for (const platform of VIDEO_PLATFORM_PRIORITY) {
      const raw = platforms[platform];
      if (!raw || !raw.trim()) continue;
      const res = resolveCanonicalVideoUrl(platform, raw);
      if (res.isValid && res.canonicalUrl) {
        availableLinks.push({
          platform,
          provider: res.provider,
          url: res.canonicalUrl,
          videoId: res.videoId,
        });
      }
    }
  }
  const primary = availableLinks[0] ?? null;
  const primaryRes =
    primary ? resolveCanonicalVideoUrl(primary.platform, primary.url) : null;
  return {
    primaryPlatform: primary?.platform ?? null,
    primaryProvider: primary?.provider ?? null,
    primaryUrl: primary?.url ?? null,
    primaryVideoId: primary?.videoId ?? null,
    isVerticalHint: primaryRes?.isVerticalHint ?? false,
    availableLinks,
  };
}

/**
 * Strictly validates a video metadata record against trusted provider origins
 * and official embed URL formats. Never returns arbitrary HTML or untrusted origins.
 */
export function validateVideoSource(video: KnowledgeVideoMetadata): ValidatedVideoSource {
  const invalid = (rejectionReason: string): ValidatedVideoSource => ({
    isValid: false,
    canEmbed: false,
    safeOriginalUrl: null,
    safeEmbedUrl: null,
    safeContentUrl: null,
    resolvedVideoId: null,
    rejectionReason,
  });

  if (video.provider === 'youtube' || video.provider === 'youtube_shorts') {
    const idFromUrl = parseYouTubeVideoId(video.originalUrl);
    const id =
      idFromUrl ??
      (video.videoId && YOUTUBE_ID_RE.test(video.videoId) ? video.videoId : null);
    if (!id) {
      return invalid('Invalid or non-individual YouTube video URL/ID');
    }
    const parsedOrig = tryParseHttpsUrl(video.originalUrl);
    const safeOrig =
      parsedOrig && YOUTUBE_HOSTS.has(parsedOrig.hostname.toLowerCase())
        ? parsedOrig.toString()
        : `https://www.youtube.com/watch?v=${id}`;
    return {
      isValid: true,
      canEmbed: true,
      safeOriginalUrl: safeOrig,
      // Official privacy-enhanced YouTube embed (no autoplay, no auto-audio)
      safeEmbedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
      safeContentUrl: null,
      resolvedVideoId: id,
    };
  }

  if (video.provider === 'tiktok') {
    const idFromUrl = parseTikTokVideoId(video.originalUrl);
    const id =
      idFromUrl ??
      (video.videoId && TIKTOK_ID_RE.test(video.videoId) ? video.videoId : null);
    if (!id) {
      return invalid('Invalid TikTok URL (profile URLs cannot be embedded)');
    }
    const parsedOrig = tryParseHttpsUrl(video.originalUrl);
    return {
      isValid: true,
      canEmbed: true,
      safeOriginalUrl: parsedOrig ? parsedOrig.toString() : null,
      safeEmbedUrl: `https://www.tiktok.com/embed/v2/${id}`,
      safeContentUrl: null,
      resolvedVideoId: id,
    };
  }

  if (video.provider === 'facebook_video' || video.provider === 'facebook_reels') {
    if (!isFacebookIndividualVideoUrl(video.originalUrl)) {
      return invalid('Invalid Facebook video/reel URL (profile URLs cannot be embedded)');
    }
    const safeOrig = new URL(video.originalUrl.trim()).toString();
    return {
      isValid: true,
      canEmbed: true,
      safeOriginalUrl: safeOrig,
      safeEmbedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(safeOrig)}&show_text=false`,
      safeContentUrl: null,
      resolvedVideoId: video.videoId ?? null,
    };
  }

  if (video.provider === 'self_hosted_mp4') {
    const raw = video.originalUrl.trim();
    const isLocalMp4 = isSafeLocalAssetPath(raw) && /\.mp4(\?.*)?$/i.test(raw);
    const parsedHttps = tryParseHttpsUrl(raw);
    const isRemoteMp4 = Boolean(parsedHttps && /\.mp4$/i.test(parsedHttps.pathname));
    if (!isLocalMp4 && !isRemoteMp4) {
      return invalid('Self-hosted MP4 must be a safe local /path.mp4 or HTTPS .mp4 URL');
    }
    const safeUrl = isLocalMp4 ? raw : parsedHttps!.toString();
    return {
      isValid: true,
      canEmbed: true,
      safeOriginalUrl: safeUrl,
      safeEmbedUrl: null,
      safeContentUrl: safeUrl,
      resolvedVideoId: video.videoId ?? null,
    };
  }

  return invalid('Unsupported video provider');
}

/**
 * Formats a verified ISO 8601 duration (e.g. "PT2M15S") for display ("2:15").
 * Returns undefined for invalid/unverified values.
 */
export function formatIsoDuration(iso?: string): string | undefined {
  if (!iso || typeof iso !== 'string') return undefined;
  const match = iso.trim().match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (!match) return undefined;
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  if (hours === 0 && minutes === 0 && seconds === 0) return undefined;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  return `${minutes}:${pad(seconds)}`;
}

/**
 * Classifies an article as video-only, article-only, or combined video + article.
 */
export function getArticleContentKind(
  article: KnowledgeArticle
): 'video' | 'article' | 'both' {
  const hasPublishedVideo = Boolean(
    article.video &&
      article.video.publicationStatus === 'published' &&
      validateVideoSource(article.video).isValid
  );
  const hasWrittenBody = Boolean(
    (article.content && (article.content.vi.length > 0 || article.content.en.length > 0)) ||
      article.publicationStatus === 'homepage_anchor'
  );
  if (hasPublishedVideo && hasWrittenBody) return 'both';
  if (hasPublishedVideo) return 'video';
  return 'article';
}

export function getVideoPlatformKeys(video?: KnowledgeVideoMetadata): VideoPlatformKey[] {
  if (!video) return [];
  const selection = selectPrimaryVideoSource(video.platforms);
  if (selection.availableLinks.length > 0) {
    return selection.availableLinks.map((l) => l.platform);
  }
  if (!validateVideoSource(video).isValid) return [];
  if (video.provider === 'youtube' || video.provider === 'youtube_shorts') return ['youtube'];
  if (video.provider === 'tiktok') return ['tiktok'];
  if (video.provider === 'facebook_video' || video.provider === 'facebook_reels') return ['facebook'];
  return [];
}

/**
 * Builds VideoObject JSON-LD strictly when all required verified metadata
 * is present and the video is published and valid. Returns null otherwise.
 */
export function buildVideoObjectJsonLd(
  article: KnowledgeArticle,
  lang: Lang,
  siteOrigin = 'https://hailamec.com'
): Record<string, unknown> | null {
  const video = article.video;
  if (!video || video.publicationStatus !== 'published') return null;

  const validated = validateVideoSource(video);
  if (!validated.isValid) return null;

  const name = video.videoTitle[lang]?.trim();
  const description = (video.videoDescription?.[lang] ?? article.seoDescription[lang])?.trim();
  const uploadDate = video.uploadDate?.trim();
  const thumb = video.thumbnailUrl?.trim();

  if (!name || !description || !uploadDate || !thumb) return null;
  if (!validated.safeEmbedUrl && !validated.safeContentUrl) return null;

  const absoluteThumb = isSafeLocalAssetPath(thumb)
    ? `${siteOrigin}${thumb}`
    : tryParseHttpsUrl(thumb)?.toString();
  if (!absoluteThumb) return null;

  const obj: Record<string, unknown> = {
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: [absoluteThumb],
    uploadDate,
    publisher: { '@id': `${siteOrigin}/#organization` },
  };
  if (video.duration && formatIsoDuration(video.duration)) {
    obj.duration = video.duration.trim();
  }
  if (validated.safeEmbedUrl) obj.embedUrl = validated.safeEmbedUrl;
  if (validated.safeContentUrl) {
    obj.contentUrl = isSafeLocalAssetPath(validated.safeContentUrl)
      ? `${siteOrigin}${validated.safeContentUrl}`
      : validated.safeContentUrl;
  }
  return obj;
}

/**
 * Detects duplicate topicId values across large catalogs (158 → 1,000+ topics).
 */
export function findDuplicateTopicIds(
  articles: readonly KnowledgeArticle[]
): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const article of articles) {
    const ids = [article.topicId, article.video?.topicId].filter(
      (x): x is string => Boolean(x && x.trim())
    );
    for (const id of new Set(ids)) {
      if (seen.has(id)) duplicates.add(id);
      seen.add(id);
    }
  }
  return Array.from(duplicates);
}

/**
 * Prepares XML entries for a future video sitemap once genuine verified videos exist.
 */
export function buildVideoSitemapEntries(
  articles: readonly KnowledgeArticle[],
  lang: Lang,
  siteOrigin = 'https://hailamec.com'
): string[] {
  const entries: string[] = [];
  for (const article of articles) {
    if (article.publicationStatus !== 'published') continue;
    const ld = buildVideoObjectJsonLd(article, lang, siteOrigin);
    if (!ld) continue;
    const loc = `${siteOrigin}/${lang}/knowledge/${article.slug}/`;
    const thumb = Array.isArray(ld.thumbnailUrl) ? String(ld.thumbnailUrl[0]) : '';
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    entries.push(
      `  <url>
    <loc>${esc(loc)}</loc>
    <video:video>
      <video:thumbnail_loc>${esc(thumb)}</video:thumbnail_loc>
      <video:title>${esc(String(ld.name))}</video:title>
      <video:description>${esc(String(ld.description))}</video:description>
      ${ld.embedUrl ? `<video:player_loc>${esc(String(ld.embedUrl))}</video:player_loc>` : ''}
      ${ld.contentUrl ? `<video:content_loc>${esc(String(ld.contentUrl))}</video:content_loc>` : ''}
      <video:publication_date>${esc(String(ld.uploadDate))}</video:publication_date>
    </video:video>
  </url>`
    );
  }
  return entries;
}
