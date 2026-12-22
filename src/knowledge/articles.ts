import { getCategoryById } from './categories';
import { PUBLISHED_VIDEO_CATALOG } from './generated-video-catalog';
import {
  formatIsoDuration,
  getArticleContentKind,
  getProviderDisplayName,
  getVideoPlatformKeys,
} from './video';
import type {
  ContentTypeFilter,
  KnowledgeArticle,
  KnowledgeArticleCardData,
  KnowledgeCategory,
  KnowledgeCategoryId,
  Lang,
} from './types';

/**
 * Normalizes Vietnamese and Latin text for case-insensitive, accent-insensitive
 * client-side search, including explicit Đ/đ -> d mapping.
 */
export function normalizeSearchText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .replace(/[\u2013\u2014]/g, '-')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Prepares text for technical token matching while keeping meaningful
 * engineering distinctions intact (e.g. `P&ID` stays distinct from `PID`).
 */
function normalizeTechnicalSearchText(raw: string): string {
  return normalizeSearchText(raw)
    .replace(/4\s*-\s*20\s*ma\b/g, '4-20ma')
    .replace(/0\s*-\s*10\s*v\b/g, '0-10v')
    .replace(/\bp\s*&\s*id\b/g, 'p&id')
    .replace(/\bp-id\b/g, 'p&id')
    .replace(/\bi\s*\/\s*o\b/g, 'i/o');
}

function matchesTechnicalQuery(haystackRaw: string, queryRaw: string): boolean {
  const normQuery = normalizeTechnicalSearchText(queryRaw);
  if (!normQuery) return true;
  const normHay = normalizeTechnicalSearchText(haystackRaw);

  // Preserve strict distinction: standalone "pid" must not match "p&id".
  if (normQuery === 'pid') {
    const tokens = normHay.split(/[^a-z0-9&/]+/).filter(Boolean);
    return tokens.includes('pid');
  }

  return normHay.includes(normQuery);
}

/**
 * Authoritative technical knowledge catalog.
 *
 * Phase 09B.1 policy:
 * - Only genuine content verified in the existing HAILAM E&C website is listed.
 * - Existing homepage <details> entries are concise overview snippets, so they
 *   use publicationStatus: "homepage_anchor" and link to their live homepage
 *   anchors instead of creating thin standalone SEO pages.
 * - Add full standalone bilingual articles with publicationStatus: "published"
 *   and structured `content` blocks when ready in Phase 09B.2+.
 * - Never fabricate publication dates, authors, standards, or project stats.
 */
export const BASE_KNOWLEDGE_ARTICLES: readonly KnowledgeArticle[] = [
  {
    id: 'art-plc-overview',
    slug: 'plc-la-gi-ung-dung-trong-nha-may-cong-nghiep',
    category: 'plc-scada',
    title: {
      vi: 'PLC là gì? Ứng dụng PLC trong nhà máy công nghiệp',
      en: 'What is a PLC? Applications of PLC in industrial plants',
    },
    excerpt: {
      vi: 'PLC (Programmable Logic Controller) là bộ não của dây chuyền sản xuất hiện đại. Bài viết giải thích nguyên lý hoạt động và vai trò không thể thay thế của nó.',
      en: 'PLC (Programmable Logic Controller) is the brain of modern production lines. This article explains its operating principles and irreplaceable role.',
    },
    keywords: {
      vi: ['PLC', 'tự động hóa', 'vòng quét', 'scan cycle', 'CPU', 'module I/O', 'nhà máy công nghiệp', 'xử lý nước thải'],
      en: ['PLC', 'automation', 'scan cycle', 'CPU', 'I/O modules', 'industrial plant', 'wastewater treatment'],
    },
    estimatedReadingTime: { vi: 2, en: 2 },
    homepageAnchor: '#technical-plc',
    relatedTools: ['plc-io-estimator', 'plc-analog-scaling'],
    relatedServices: [
      { vi: 'Lập trình PLC / SCADA', en: 'PLC / SCADA Programming' },
    ],
    relatedArticles: ['chon-plc-phu-hop-cho-du-an', 'cau-tao-va-tieu-chuan-thiet-ke-tu-dien-dieu-khien'],
    seoTitle: {
      vi: 'PLC là gì? Ứng dụng PLC trong nhà máy công nghiệp | HAILAM E&C',
      en: 'What is a PLC? Applications in Industrial Plants | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Tổng quan cấu tạo PLC (nguồn, CPU, module I/O), nguyên lý vòng quét và ứng dụng thực tế trong dây chuyền sản xuất công nghiệp.',
      en: 'Overview of PLC structure (power supply, CPU, I/O modules), scan cycle principle, and industrial plant applications.',
    },
    publicationStatus: 'homepage_anchor',
  },
  {
    id: 'art-plc-selection',
    slug: 'chon-plc-phu-hop-cho-du-an',
    category: 'plc-scada',
    title: {
      vi: 'Cách chọn PLC phù hợp cho dự án của bạn',
      en: 'How to choose the right PLC for your project',
    },
    excerpt: {
      vi: 'Lựa chọn sai PLC có thể dẫn đến lãng phí chi phí hoặc hệ thống không đáp ứng đủ công suất. Hướng dẫn chọn PLC dựa trên I/O, tốc độ xử lý và giao thức truyền thông.',
      en: 'Choosing the wrong PLC can lead to wasted costs or a system that does not meet capacity. A guide to choosing a PLC based on I/O, processing speed, and communication protocols.',
    },
    keywords: {
      vi: ['chọn PLC', 'lựa chọn thiết bị', 'I/O', 'dự phòng 20%', 'Profinet', 'Modbus TCP/IP', 'EtherCAT', 'HMI', 'SCADA', 'biến tần'],
      en: ['PLC selection', 'equipment selection', 'I/O', '20% spare', 'Profinet', 'Modbus TCP/IP', 'EtherCAT', 'HMI', 'SCADA', 'VFD'],
    },
    estimatedReadingTime: { vi: 2, en: 2 },
    homepageAnchor: '#technical-plc-selection',
    relatedTools: ['plc-io-estimator', 'plc-analog-scaling', '4-20ma-loop-scaling'],
    relatedServices: [
      { vi: 'Lập trình PLC / SCADA', en: 'PLC / SCADA Programming' },
      { vi: 'Thiết kế tủ điện điều khiển', en: 'Electrical Panel Design' },
    ],
    relatedArticles: ['plc-la-gi-ung-dung-trong-nha-may-cong-nghiep', 'cau-tao-va-tieu-chuan-thiet-ke-tu-dien-dieu-khien'],
    seoTitle: {
      vi: 'Cách chọn PLC phù hợp cho dự án | HAILAM E&C',
      en: 'How to Choose the Right PLC for Your Project | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Hướng dẫn sơ bộ lựa chọn PLC theo số lượng điểm Digital/Analog I/O dự phòng và chuẩn truyền thông Profinet, Modbus TCP/IP, EtherCAT.',
      en: 'Preliminary guide to selecting a PLC by Digital/Analog I/O count with spare capacity and Profinet, Modbus TCP/IP, or EtherCAT protocols.',
    },
    publicationStatus: 'homepage_anchor',
  },
  {
    id: 'art-control-panel',
    slug: 'cau-tao-va-tieu-chuan-thiet-ke-tu-dien-dieu-khien',
    category: 'industrial-electrical',
    title: {
      vi: 'Cấu tạo và tiêu chuẩn thiết kế tủ điện điều khiển',
      en: 'Structure and design standards of electrical control panels',
    },
    excerpt: {
      vi: 'Tủ điện điều khiển là nơi chứa đựng các thiết bị đóng cắt và điều khiển. Thiết kế tủ điện cần tuân thủ về tản nhiệt, bố trí layout và tiêu chuẩn IP.',
      en: 'The electrical control panel houses switching and control devices. Panel design must comply with heat dissipation, layout arrangements, and IP standards.',
    },
    keywords: {
      vi: ['tủ điện điều khiển', 'điện công nghiệp', 'IP54', 'IP65', 'Inox 304', 'MCB', 'MCCB', 'contactor', 'relay nhiệt', 'nguồn 24VDC', 'tản nhiệt', 'wiring'],
      en: ['electrical control panel', 'industrial electrical', 'IP54', 'IP65', 'Inox 304', 'MCB', 'MCCB', 'contactor', 'thermal relay', '24VDC power supply', 'layout'],
    },
    estimatedReadingTime: { vi: 2, en: 2 },
    homepageAnchor: '#technical-electrical',
    relatedTools: ['voltage-drop', 'motor-rated-current', 'plc-io-estimator'],
    relatedServices: [
      { vi: 'Thiết kế tủ điện điều khiển', en: 'Electrical Panel Design' },
      { vi: 'Tổng thầu EPC cơ điện', en: 'Turnkey EPC Project' },
    ],
    relatedArticles: ['plc-la-gi-ung-dung-trong-nha-may-cong-nghiep', 'chon-plc-phu-hop-cho-du-an'],
    seoTitle: {
      vi: 'Cấu tạo và tiêu chuẩn thiết kế tủ điện điều khiển | HAILAM E&C',
      en: 'Structure & Design Standards of Control Panels | HAILAM E&C',
    },
    seoDescription: {
      vi: 'Tổng quan vỏ tủ điện (tôn sơn tĩnh điện, Inox 304, IP54/IP65) và bố trí thiết bị bên trong (MCB, MCCB, contactor, relay nhiệt, PLC, 24VDC).',
      en: 'Overview of control panel enclosures (powder-coated steel, Inox 304, IP54/IP65) and internal devices (MCB, MCCB, contactors, PLC, 24VDC).',
    },
    publicationStatus: 'homepage_anchor',
  },
] as const;

/**
 * Merges base verified knowledge articles with validated `published` video catalog
 * entries. If a video topic matches an existing article slug or topicId, video metadata
 * is attached to that single topic instead of creating duplicate SEO pages.
 */
function mergeKnowledgeCatalog(
  baseArticles: readonly KnowledgeArticle[],
  videoEntries: readonly KnowledgeArticle[]
): KnowledgeArticle[] {
  const merged: KnowledgeArticle[] = baseArticles.map((a) => ({ ...a }));
  const indexBySlug = new Map<string, number>();
  const indexByTopicId = new Map<string, number>();

  merged.forEach((a, i) => {
    indexBySlug.set(a.slug, i);
    if (a.topicId) indexByTopicId.set(a.topicId, i);
  });

  for (const entry of videoEntries) {
    if (entry.publicationStatus !== 'published') continue;
    const matchIdx =
      (entry.topicId ? indexByTopicId.get(entry.topicId) : undefined) ??
      indexBySlug.get(entry.slug);
    if (matchIdx !== undefined) {
      merged[matchIdx] = {
        ...merged[matchIdx],
        topicId: merged[matchIdx].topicId ?? entry.topicId,
        video: entry.video,
      };
    } else {
      indexBySlug.set(entry.slug, merged.length);
      if (entry.topicId) indexByTopicId.set(entry.topicId, merged.length);
      merged.push(entry);
    }
  }

  return merged;
}

export const KNOWLEDGE_ARTICLES: readonly KnowledgeArticle[] = mergeKnowledgeCatalog(
  BASE_KNOWLEDGE_ARTICLES,
  PUBLISHED_VIDEO_CATALOG
);

/**
 * Builds a single deterministic editorial preview catalog preserving the
 * homepage_anchor entries and each eligible (`published` or `ready_for_review`)
 * preview topic at most once, strictly excluding `draft` and `archived`.
 * Throws explicitly if duplicate conflicting identities exist in preview entries.
 */
export function buildEditorialPreviewCatalog(
  previewVideoEntries: readonly KnowledgeArticle[],
  baseAnchors: readonly KnowledgeArticle[] = BASE_KNOWLEDGE_ARTICLES
): KnowledgeArticle[] {
  const anchors = baseAnchors
    .filter((a) => a.publicationStatus === 'homepage_anchor')
    .map((a) => ({ ...a }));

  const anchorIndexBySlug = new Map<string, number>();
  const anchorIndexByTopicId = new Map<string, number>();
  anchors.forEach((a, i) => {
    anchorIndexBySlug.set(a.slug, i);
    if (a.topicId) anchorIndexByTopicId.set(a.topicId, i);
  });

  const seenPreviewTopicIds = new Set<string>();
  const seenPreviewSlugs = new Set<string>();
  const merged: KnowledgeArticle[] = [...anchors];

  for (const entry of previewVideoEntries) {
    if (
      entry.publicationStatus !== 'published' &&
      entry.publicationStatus !== 'ready_for_review'
    ) {
      continue;
    }
    if (
      entry.video?.publicationStatus === 'draft' ||
      entry.video?.publicationStatus === 'archived'
    ) {
      continue;
    }

    if (entry.topicId) {
      if (seenPreviewTopicIds.has(entry.topicId)) {
        throw new Error(`Duplicate editorial preview topicId "${entry.topicId}"`);
      }
      seenPreviewTopicIds.add(entry.topicId);
    }

    if (seenPreviewSlugs.has(entry.slug)) {
      throw new Error(`Duplicate editorial preview slug "${entry.slug}"`);
    }
    seenPreviewSlugs.add(entry.slug);

    const anchorMatchIdx =
      (entry.topicId ? anchorIndexByTopicId.get(entry.topicId) : undefined) ??
      anchorIndexBySlug.get(entry.slug);

    if (anchorMatchIdx !== undefined) {
      merged[anchorMatchIdx] = {
        ...merged[anchorMatchIdx],
        topicId: merged[anchorMatchIdx].topicId ?? entry.topicId,
        video: entry.video,
        ...(entry.reviewNotice ? { reviewNotice: entry.reviewNotice } : {}),
      };
    } else {
      merged.push(entry);
    }
  }

  return merged;
}

export function isStandalonePublishedArticle(article: KnowledgeArticle): boolean {
  if (article.publicationStatus !== 'published') return false;
  const hasWritten = Boolean(
    article.content && (article.content.vi.length > 0 || article.content.en.length > 0)
  );
  const hasVideo = Boolean(article.video && article.video.publicationStatus === 'published');
  return hasWritten || hasVideo;
}

export function getVisibleArticles(): KnowledgeArticle[] {
  return KNOWLEDGE_ARTICLES.filter(
    (a) => a.publicationStatus === 'published' || a.publicationStatus === 'homepage_anchor'
  );
}

export function getPublishedStandaloneArticles(): KnowledgeArticle[] {
  return KNOWLEDGE_ARTICLES.filter(isStandalonePublishedArticle);
}

export function getArticleHref(article: KnowledgeArticle, lang: Lang): string {
  if (isStandalonePublishedArticle(article)) {
    return `/${lang}/knowledge/${article.slug}/`;
  }
  return `/${lang}/${article.homepageAnchor ?? '#technical'}`;
}

export function getArticleCardData(
  article: KnowledgeArticle,
  lang: Lang
): KnowledgeArticleCardData {
  const cat = getCategoryById(article.category);
  const isStandalone = isStandalonePublishedArticle(article);
  const kind = getArticleContentKind(article);
  const hasVideo = kind === 'video' || kind === 'both';
  const hasArticleContent = kind === 'article' || kind === 'both';
  return {
    id: article.id,
    slug: article.slug,
    category: article.category,
    categoryLabel: cat.label[lang],
    title: article.title[lang],
    excerpt: article.excerpt[lang],
    readingTimeMinutes: article.estimatedReadingTime[lang],
    href: getArticleHref(article, lang),
    isExternalAnchor: !isStandalone,
    publicationStatus: article.publicationStatus,
    hasVideo,
    hasArticleContent,
    videoAspectRatio: hasVideo ? article.video?.aspectRatio : undefined,
    videoDurationLabel: hasVideo ? formatIsoDuration(article.video?.duration) : undefined,
    videoProviderLabel: hasVideo && article.video ? getProviderDisplayName(article.video.provider) : undefined,
    videoPlatforms: hasVideo ? getVideoPlatformKeys(article.video) : undefined,
    verifiedThumbnailUrl: hasVideo ? article.video?.thumbnailUrl : undefined,
    topicId: article.topicId,
    image: article.image
      ? {
          src: article.image.src,
          alt: article.image.alt[lang],
          width: article.image.width,
          height: article.image.height,
        }
      : undefined,
  };
}

export function getContentTypeCounts(
  articles: readonly KnowledgeArticle[]
): Record<ContentTypeFilter, number> {
  const counts: Record<ContentTypeFilter, number> = {
    all: articles.length,
    video: 0,
    article: 0,
    both: 0,
  };
  for (const article of articles) {
    const kind = getArticleContentKind(article);
    if (kind === 'video' || kind === 'both') counts.video += 1;
    if (kind === 'article' || kind === 'both') counts.article += 1;
    if (kind === 'both') counts.both += 1;
  }
  return counts;
}

export function getActiveCategories(
  categories: readonly KnowledgeCategory[],
  articles: readonly KnowledgeArticle[]
): Array<KnowledgeCategory & { count: number }> {
  const counts = new Map<KnowledgeCategoryId, number>();
  for (const article of articles) {
    counts.set(article.category, (counts.get(article.category) ?? 0) + 1);
  }
  return categories
    .filter((cat) => (counts.get(cat.id) ?? 0) > 0)
    .map((cat) => ({ ...cat, count: counts.get(cat.id) ?? 0 }));
}

export function getPlannedCategories(
  categories: readonly KnowledgeCategory[],
  articles: readonly KnowledgeArticle[]
): KnowledgeCategory[] {
  const populated = new Set(articles.map((a) => a.category));
  return categories.filter((cat) => !populated.has(cat.id));
}

export function filterArticles(
  articles: readonly KnowledgeArticle[],
  query: string,
  categoryId: KnowledgeCategoryId | 'all',
  lang: Lang,
  contentType: ContentTypeFilter = 'all'
): KnowledgeArticle[] {
  const normalizedQuery = normalizeSearchText(query);
  return articles.filter((article) => {
    if (categoryId !== 'all' && article.category !== categoryId) return false;
    if (contentType !== 'all') {
      const kind = getArticleContentKind(article);
      if (contentType === 'video' && kind !== 'video' && kind !== 'both') return false;
      if (contentType === 'article' && kind !== 'article' && kind !== 'both') return false;
      if (contentType === 'both' && kind !== 'both') return false;
    }
    if (!normalizedQuery) return true;
    const cat = getCategoryById(article.category);
    const haystack = [
      article.title[lang],
      article.title.vi,
      article.title.en,
      article.excerpt[lang],
      article.video?.videoTitle[lang] ?? '',
      article.slug.replace(/-/g, ' '),
      cat.label[lang],
      cat.label.vi,
      cat.label.en,
      ...article.keywords[lang],
      ...article.keywords.vi,
      ...article.keywords.en,
    ].join(' ');
    return matchesTechnicalQuery(haystack, query);
  });
}
