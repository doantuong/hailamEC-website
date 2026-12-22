import type { CalculatorSlug } from '../engineering/formulas';

export type Lang = 'vi' | 'en';

export type KnowledgeCategoryId =
  | 'industrial-electrical'
  | 'instrumentation'
  | 'plc-scada'
  | 'industrial-automation'
  | 'environmental-monitoring'
  | 'energy-efficiency'
  | 'engineering-practice';

export type PublicationStatus =
  | 'published'
  | 'homepage_anchor'
  | 'draft'
  | 'ready_for_review'
  | 'archived';

export type CatalogPublicationStatus =
  | 'draft'
  | 'ready_for_review'
  | 'published'
  | 'archived';

export type VideoPlatformKey = 'youtube' | 'tiktok' | 'facebook';

export interface MultiPlatformVideoLinks {
  youtube?: string;
  tiktok?: string;
  facebook?: string;
}

export type VideoProvider =
  | 'youtube'
  | 'youtube_shorts'
  | 'tiktok'
  | 'facebook_video'
  | 'facebook_reels'
  | 'self_hosted_mp4';

export type VideoAspectRatio = '16:9' | '9:16';

export type ContentTypeFilter = 'all' | 'video' | 'article' | 'both';

export interface VideoSocialLink {
  provider: VideoProvider;
  url: string;
  label?: string;
}

export interface VideoCaptionTrack {
  lang: Lang;
  src: string;
  label: string;
}

export interface KnowledgeVideoMetadata {
  topicId: string;
  videoTitle: BilingualText;
  videoDescription?: BilingualText;
  provider: VideoProvider;
  videoId?: string;
  originalUrl: string;
  embedUrl?: string;
  /** Prefer local authorized assets (/path/to/thumb.jpg) to avoid pre-consent remote requests. */
  thumbnailUrl?: string;
  /** Verified ISO 8601 duration (e.g. "PT2M15S") — leave undefined if unverified. */
  duration?: string;
  /** Verified ISO 8601 upload date (e.g. "2026-01-15") — leave undefined if unverified. */
  uploadDate?: string;
  aspectRatio: VideoAspectRatio;
  language?: Lang | 'bilingual';
  transcript?: { vi?: string; en?: string };
  captions?: VideoCaptionTrack[];
  publicationStatus: PublicationStatus;
  relatedVideoLinks?: VideoSocialLink[];
  /** Multi-platform canonical video links from centralized catalog (one topic, multiple platforms). */
  platforms?: MultiPlatformVideoLinks;
}

export interface BilingualText {
  vi: string;
  en: string;
}

export interface KnowledgeCategory {
  id: KnowledgeCategoryId;
  order: string;
  label: BilingualText;
  description: BilingualText;
  accentLabel: BilingualText;
}

export type ArticleContentBlock =
  | { type: 'heading'; level: 2 | 3; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'ordered_list'; items: string[] }
  | { type: 'formula'; expression: string; caption?: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'note'; title?: string; text: string }
  | { type: 'warning'; title?: string; text: string }
  | {
      type: 'diagram';
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    };

export interface KnowledgeArticleImage {
  src: string;
  alt: BilingualText;
  width: number;
  height: number;
}

export interface KnowledgeArticle {
  id: string;
  /** Optional editorial catalog identifier (e.g. "HL-VID-001") to prevent duplicates at 1,000+ scale. */
  topicId?: string;
  slug: string;
  category: KnowledgeCategoryId;
  title: BilingualText;
  excerpt: BilingualText;
  keywords: { vi: string[]; en: string[] };
  estimatedReadingTime: { vi: number; en: number };
  /**
   * Optional structured article body blocks for standalone published detail pages.
   * Empty/omitted for homepage_anchor records referencing existing homepage snippets.
   */
  content?: { vi: ArticleContentBlock[]; en: ArticleContentBlock[] };
  /**
   * Optional verified video attachment. Articles remain fully functional without video.
   */
  video?: KnowledgeVideoMetadata;
  /**
   * Working homepage anchor fragment (e.g. "#technical-plc") when publicationStatus
   * is "homepage_anchor" so no thin or duplicate SEO page is emitted.
   */
  homepageAnchor?: string;
  relatedTools: CalculatorSlug[];
  relatedServices: BilingualText[];
  relatedArticles: string[];
  /** Optional topic-specific consultation CTA prompt linking to the existing localized contact section. */
  ctaText?: BilingualText;
  /** Optional editorial note flagging standards-sensitive or unverified video-specific points for engineer review. */
  reviewNotice?: BilingualText;
  seoTitle: BilingualText;
  seoDescription: BilingualText;
  image?: KnowledgeArticleImage;
  publicationStatus: PublicationStatus;
  /** Populate only when verified. Never fabricate publication or revision dates. */
  datePublished?: string;
  /** Populate only when verified. Never fabricate publication or revision dates. */
  dateModified?: string;
}

export interface KnowledgeArticleCardData {
  id: string;
  slug: string;
  category: KnowledgeCategoryId;
  categoryLabel: string;
  title: string;
  excerpt: string;
  readingTimeMinutes: number;
  href: string;
  isExternalAnchor: boolean;
  publicationStatus: PublicationStatus;
  hasVideo: boolean;
  hasArticleContent: boolean;
  videoAspectRatio?: VideoAspectRatio;
  videoDurationLabel?: string;
  videoProviderLabel?: string;
  videoPlatforms?: VideoPlatformKey[];
  /** Verified local thumbnail URL when available. Never populated with decorative covers. */
  verifiedThumbnailUrl?: string;
  /** Internal identifier used only for featured sorting — never rendered in public UI. */
  topicId?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}
