import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { TOPIC_CONTENT_MAP, type TopicRichContent } from '../content/video-topics-content';
import { CALCULATOR_SPECS } from '../src/engineering/formulas';
import { KNOWLEDGE_CATEGORIES } from '../src/knowledge/categories';
import {
  isSafeLocalAssetPath,
  resolveCanonicalVideoUrl,
  selectPrimaryVideoSource,
} from '../src/knowledge/video';
import type { CalculatorSlug } from '../src/engineering/formulas';
import type {
  CatalogPublicationStatus,
  KnowledgeArticle,
  KnowledgeCategoryId,
  MultiPlatformVideoLinks,
  VideoAspectRatio,
  VideoPlatformKey,
} from '../src/knowledge/types';

const ROOT = path.resolve(import.meta.dirname, '..');
const DEFAULT_CSV_PATH = path.join(ROOT, 'content/video-catalog.csv');
const DEFAULT_OUTPUT_PATH = path.join(ROOT, 'src/knowledge/generated-video-catalog.ts');

export const REQUIRED_CSV_HEADERS = [
  'topic_id',
  'slug',
  'category',
  'title_vi',
  'title_en',
  'description_vi',
  'description_en',
  'tiktok_url',
  'facebook_url',
  'youtube_url',
  'thumbnail',
  'duration_seconds',
  'published_date',
  'video_language',
  'aspect_ratio',
  'related_tools',
  'related_services',
  'publication_status',
] as const;

export type CsvColumnName = (typeof REQUIRED_CSV_HEADERS)[number];

export interface ParsedCsvRow {
  /** 1-indexed spreadsheet row number (header is row 1, first data row is row 2). */
  rowNumber: number;
  fields: Record<string, string>;
}

export interface CatalogValidationIssue {
  rowNumber: number;
  field: string;
  severity: 'error' | 'warning';
  message: string;
}

export interface CatalogImportResult {
  totalRows: number;
  countsByStatus: Record<CatalogPublicationStatus, number>;
  publishedEntries: KnowledgeArticle[];
  issues: CatalogValidationIssue[];
  errors: CatalogValidationIssue[];
  warnings: CatalogValidationIssue[];
}

export interface CatalogBuildOptions {
  /** Authoritative bilingual rich-content map keyed by topic_id (e.g., TOPIC_CONTENT_MAP). */
  contentMap?: Record<string, TopicRichContent>;
  /** Fail validation when an emitted entry lacks bilingual rich written content. */
  requireRichContent?: boolean;
  /** 'published' strips internal reviewNotice & filters related links to published slugs; 'preview' preserves reviewNotice & review links. */
  mode?: 'published' | 'preview';
}

export interface MapCatalogRowParams {
  fields: Record<string, string>;
  platforms: MultiPlatformVideoLinks;
  selection: ReturnType<typeof selectPrimaryVideoSource>;
  relatedTools: CalculatorSlug[];
  csvRelatedServices: Array<{ vi: string; en: string }>;
  thumbnailUrl?: string;
  durationIso?: string;
  uploadDate?: string;
  videoLanguage?: 'vi' | 'en' | 'bilingual';
  aspectRatio?: VideoAspectRatio;
  rich?: TopicRichContent;
  mode: 'published' | 'preview';
}

/**
 * Single authoritative build-time mapper shared by both editorial preview and
 * production publishing so switching status to `published` never drops article
 * content, comparison tables, keywords, services, CTAs, or video associations.
 */
export function mapCatalogRowToArticle(params: MapCatalogRowParams): KnowledgeArticle {
  const {
    fields: f,
    platforms,
    selection,
    relatedTools,
    csvRelatedServices,
    thumbnailUrl,
    durationIso,
    uploadDate,
    videoLanguage,
    aspectRatio,
    rich,
    mode,
  } = params;
  const topicId = f.topic_id;
  const slug = f.slug;
  const category = f.category as KnowledgeCategoryId;
  const descriptionVi = f.description_vi;
  const descriptionEn = f.description_en;
  const resolvedAspect: VideoAspectRatio =
    aspectRatio ?? (selection.isVerticalHint ? '9:16' : '16:9');
  const readMins = f.duration_seconds
    ? Math.max(1, Math.round(Number(f.duration_seconds) / 60))
    : rich
    ? 2
    : 1;

  const article: KnowledgeArticle = {
    id: `vid-${topicId.toLowerCase().replace(/[^a-z0-9-]+/g, '-')}`,
    topicId,
    slug,
    category,
    title: { vi: f.title_vi, en: f.title_en },
    excerpt: { vi: descriptionVi, en: descriptionEn },
    keywords: rich?.keywords ?? {
      vi: [f.title_vi, topicId].filter(Boolean),
      en: [f.title_en, topicId].filter(Boolean),
    },
    estimatedReadingTime: { vi: readMins, en: readMins },
    ...(rich ? { content: rich.content } : {}),
    video: {
      topicId,
      videoTitle: { vi: f.title_vi, en: f.title_en },
      videoDescription: { vi: descriptionVi, en: descriptionEn },
      provider: selection.primaryProvider!,
      videoId: selection.primaryVideoId ?? undefined,
      originalUrl: selection.primaryUrl!,
      thumbnailUrl,
      duration: durationIso,
      uploadDate,
      aspectRatio: resolvedAspect,
      language: videoLanguage,
      publicationStatus: 'published',
      platforms,
      relatedVideoLinks: selection.availableLinks
        .filter((l) => l.platform !== selection.primaryPlatform)
        .map((l) => ({ provider: l.provider, url: l.url })),
    },
    relatedTools,
    relatedServices: rich?.relatedServices?.length ? rich.relatedServices : csvRelatedServices,
    relatedArticles: rich?.relatedArticles ? [...rich.relatedArticles] : [],
    ...(rich?.ctaText ? { ctaText: rich.ctaText } : {}),
    // Keep internal editorial review notices strictly out of production output
    ...(mode === 'preview' && rich?.reviewNotice ? { reviewNotice: rich.reviewNotice } : {}),
    seoTitle: {
      vi: `${f.title_vi} | HAILAM E&C`,
      en: `${f.title_en} | HAILAM E&C`,
    },
    seoDescription: { vi: descriptionVi, en: descriptionEn },
    publicationStatus: 'published',
    datePublished: uploadDate,
  };

  return article;
}

const VALID_STATUSES = new Set<CatalogPublicationStatus>([
  'draft',
  'ready_for_review',
  'published',
  'archived',
]);
const VALID_CATEGORIES = new Set<string>(KNOWLEDGE_CATEGORIES.map((c) => c.id));
const VALID_TOOLS = new Set<string>(CALCULATOR_SPECS.map((t) => t.slug));
const SLUG_RE = /^[a-z0-9-]+$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Lightweight RFC 4180 CSV parser supporting UTF-8 BOM, quoted fields,
 * commas inside fields, multiline descriptions, and escaped double quotes ("").
 */
export function parseCsvRecords(rawCsv: string): {
  headers: string[];
  rows: ParsedCsvRow[];
  parseErrors: CatalogValidationIssue[];
} {
  const parseErrors: CatalogValidationIssue[] = [];
  // Strip UTF-8 BOM if present
  const text = rawCsv.charCodeAt(0) === 0xfeff ? rawCsv.slice(1) : rawCsv;

  const matrix: Array<{ rowNumber: number; cells: string[] }> = [];
  let rowCells: string[] = [];
  let cell = '';
  let inQuotes = false;
  let lineNumber = 1;
  let rowStartLine = 1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        if (ch === '\n') lineNumber++;
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      if (cell.length > 0) {
        parseErrors.push({
          rowNumber: lineNumber,
          field: 'csv',
          severity: 'error',
          message: 'Unexpected quote character inside unquoted field',
        });
      }
      inQuotes = true;
    } else if (ch === ',') {
      rowCells.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      rowCells.push(cell);
      cell = '';
      if (rowCells.some((c) => c.trim() !== '')) {
        matrix.push({ rowNumber: rowStartLine, cells: rowCells });
      }
      rowCells = [];
      i++;
      lineNumber++;
      rowStartLine = lineNumber;
    } else if (ch === '\n' || ch === '\r') {
      rowCells.push(cell);
      cell = '';
      if (rowCells.some((c) => c.trim() !== '')) {
        matrix.push({ rowNumber: rowStartLine, cells: rowCells });
      }
      rowCells = [];
      lineNumber++;
      rowStartLine = lineNumber;
    } else {
      cell += ch;
    }
  }

  if (inQuotes) {
    parseErrors.push({
      rowNumber: rowStartLine,
      field: 'csv',
      severity: 'error',
      message: 'Unterminated quoted field in CSV',
    });
  }

  rowCells.push(cell);
  if (rowCells.some((c) => c.trim() !== '')) {
    matrix.push({ rowNumber: rowStartLine, cells: rowCells });
  }

  if (matrix.length === 0) {
    return { headers: [], rows: [], parseErrors };
  }

  const headers = matrix[0].cells.map((h) => h.trim());
  const missingHeaders = REQUIRED_CSV_HEADERS.filter((h) => !headers.includes(h));
  for (const h of missingHeaders) {
    parseErrors.push({
      rowNumber: matrix[0].rowNumber,
      field: h,
      severity: 'error',
      message: `Missing required CSV header column "${h}"`,
    });
  }

  const rows: ParsedCsvRow[] = [];
  for (let r = 1; r < matrix.length; r++) {
    const entry = matrix[r];
    if (entry.cells.length !== headers.length) {
      parseErrors.push({
        rowNumber: entry.rowNumber,
        field: 'csv',
        severity: 'error',
        message: `Column count mismatch: expected ${headers.length}, got ${entry.cells.length}`,
      });
      continue;
    }
    const fields: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      fields[headers[c]] = (entry.cells[c] ?? '').trim();
    }
    rows.push({ rowNumber: entry.rowNumber, fields });
  }

  return { headers, rows, parseErrors };
}

export function secondsToIsoDuration(rawSeconds?: string): string | undefined {
  if (!rawSeconds || !rawSeconds.trim()) return undefined;
  const trimmed = rawSeconds.trim();
  if (!/^\d+$/.test(trimmed)) return undefined;
  const total = Number(trimmed);
  if (!Number.isSafeInteger(total) || total <= 0) return undefined;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  let out = 'PT';
  if (hours > 0) out += `${hours}H`;
  if (minutes > 0) out += `${minutes}M`;
  if (seconds > 0 || (hours === 0 && minutes === 0)) out += `${seconds}S`;
  return out;
}

function isValidIsoCalendarDate(raw: string): boolean {
  if (!ISO_DATE_RE.test(raw)) return false;
  const [y, m, d] = raw.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function isSafeThumbnailValue(raw: string): boolean {
  if (isSafeLocalAssetPath(raw)) return true;
  if (/[<>"'\s]/.test(raw)) return false;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

function splitListField(raw: string): string[] {
  if (!raw.trim()) return [];
  return raw
    .split(/[;|,]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Validates the complete CSV video catalog and builds ONLY validated `published`
 * KnowledgeArticle entries for frontend consumption. Draft, ready_for_review, and
 * archived entries are strictly excluded from `publishedEntries`.
 */
export function validateAndBuildCatalog(
  rawCsv: string,
  options: CatalogBuildOptions = {}
): CatalogImportResult {
  const { contentMap, requireRichContent = false, mode = 'published' } = options;
  const { rows, parseErrors } = parseCsvRecords(rawCsv);
  const issues: CatalogValidationIssue[] = [...parseErrors];

  const countsByStatus: Record<CatalogPublicationStatus, number> = {
    draft: 0,
    ready_for_review: 0,
    published: 0,
    archived: 0,
  };

  const seenTopicIds = new Map<string, number>();
  const seenSlugs = new Map<string, number>();
  const seenPlatformIds = new Map<string, number>();
  const publishedEntries: KnowledgeArticle[] = [];

  for (const row of rows) {
    const f = row.fields;
    const rn = row.rowNumber;
    const rowErrorCountBefore = issues.filter((i) => i.severity === 'error').length;

    const addErr = (field: string, message: string) => {
      issues.push({ rowNumber: rn, field, severity: 'error', message });
    };
    const addWarn = (field: string, message: string) => {
      issues.push({ rowNumber: rn, field, severity: 'warning', message });
    };

    // 1. publication_status
    const rawStatus = f.publication_status as CatalogPublicationStatus;
    if (!rawStatus || !VALID_STATUSES.has(rawStatus)) {
      addErr(
        'publication_status',
        `Invalid status "${f.publication_status || ''}". Expected: draft | ready_for_review | published | archived`
      );
      continue;
    }
    countsByStatus[rawStatus] += 1;

    // 2. topic_id (unique across all statuses)
    const topicId = f.topic_id;
    if (!topicId) {
      addErr('topic_id', 'topic_id is required');
    } else if (seenTopicIds.has(topicId)) {
      addErr('topic_id', `Duplicate topic_id "${topicId}" (first seen on row ${seenTopicIds.get(topicId)})`);
    } else {
      seenTopicIds.set(topicId, rn);
    }

    // 3. slug (unique across all statuses)
    const slug = f.slug;
    if (!slug) {
      addErr('slug', 'slug is required');
    } else if (!SLUG_RE.test(slug)) {
      addErr('slug', `Invalid slug "${slug}". Use lowercase letters, digits, and hyphens only`);
    } else if (seenSlugs.has(slug)) {
      addErr('slug', `Duplicate slug "${slug}" (first seen on row ${seenSlugs.get(slug)})`);
    } else {
      seenSlugs.set(slug, rn);
    }

    // 4. category
    const category = f.category;
    if (!category || !VALID_CATEGORIES.has(category)) {
      addErr(
        'category',
        `Unknown category "${category || ''}". Allowed: ${Array.from(VALID_CATEGORIES).join(', ')}`
      );
    }

    // 5. Required bilingual copy for emitted entries
    const shouldEmit =
      mode === 'preview'
        ? rawStatus === 'published' || rawStatus === 'ready_for_review'
        : rawStatus === 'published';
    const isPublished = rawStatus === 'published';
    if (shouldEmit) {
      if (!f.title_vi) addErr('title_vi', 'title_vi is required for published entries');
      if (!f.title_en) addErr('title_en', 'title_en is required for published entries');
      if (!f.description_vi) addErr('description_vi', 'description_vi is required for published entries');
      if (!f.description_en) addErr('description_en', 'description_en is required for published entries');
    }

    // 6. Platform URLs validation & duplicate canonical ID checks
    const platformFieldMap: Array<{ key: VideoPlatformKey; field: CsvColumnName }> = [
      { key: 'youtube', field: 'youtube_url' },
      { key: 'tiktok', field: 'tiktok_url' },
      { key: 'facebook', field: 'facebook_url' },
    ];
    const platforms: MultiPlatformVideoLinks = {};

    for (const { key, field } of platformFieldMap) {
      const rawUrl = f[field];
      if (!rawUrl) continue;
      const res = resolveCanonicalVideoUrl(key, rawUrl);
      if (!res.isValid || !res.canonicalUrl) {
        const prefix = res.requiresCanonicalUrl ? 'Canonical URL required: ' : '';
        addErr(field, `${prefix}${res.reason ?? 'Invalid video URL'}`);
        continue;
      }
      const dedupeKey = `${key}:${res.videoId ?? res.canonicalUrl}`;
      if (seenPlatformIds.has(dedupeKey)) {
        addErr(
          field,
          `Duplicate ${key} video identifier "${res.videoId ?? res.canonicalUrl}" (first seen on row ${seenPlatformIds.get(dedupeKey)})`
        );
        continue;
      }
      seenPlatformIds.set(dedupeKey, rn);
      platforms[key] = res.canonicalUrl;
    }

    // 7. Deterministic primary video selection
    const selection = selectPrimaryVideoSource(platforms);
    if (isPublished && !selection.primaryPlatform) {
      addErr(
        'youtube_url/tiktok_url/facebook_url',
        'Published entries require at least one valid individual video URL'
      );
    }

    // 8. Optional metadata validation
    let durationIso: string | undefined;
    if (f.duration_seconds) {
      durationIso = secondsToIsoDuration(f.duration_seconds);
      if (!durationIso) {
        addErr('duration_seconds', `Invalid duration_seconds "${f.duration_seconds}". Expected positive integer`);
      }
    }

    let uploadDate: string | undefined;
    if (f.published_date) {
      if (!isValidIsoCalendarDate(f.published_date)) {
        addErr('published_date', `Invalid published_date "${f.published_date}". Expected YYYY-MM-DD`);
      } else {
        uploadDate = f.published_date;
      }
    }

    let videoLanguage: 'vi' | 'en' | 'bilingual' | undefined;
    if (f.video_language) {
      if (f.video_language === 'vi' || f.video_language === 'en' || f.video_language === 'bilingual') {
        videoLanguage = f.video_language;
      } else {
        addErr('video_language', `Invalid video_language "${f.video_language}". Expected: vi | en | bilingual`);
      }
    }

    let aspectRatio: VideoAspectRatio | undefined;
    if (f.aspect_ratio) {
      if (f.aspect_ratio === '16:9' || f.aspect_ratio === '9:16') {
        aspectRatio = f.aspect_ratio;
      } else {
        addErr('aspect_ratio', `Invalid aspect_ratio "${f.aspect_ratio}". Expected: 16:9 | 9:16`);
      }
    }

    let thumbnailUrl: string | undefined;
    if (f.thumbnail) {
      if (!isSafeThumbnailValue(f.thumbnail)) {
        addErr('thumbnail', `Invalid thumbnail "${f.thumbnail}". Use local /path or https:// URL`);
      } else {
        thumbnailUrl = f.thumbnail;
        if (!isSafeLocalAssetPath(f.thumbnail)) {
          addWarn('thumbnail', 'Remote thumbnail URL may create pre-interaction third-party requests; local asset is preferred');
        }
      }
    }

    const relatedTools: CalculatorSlug[] = [];
    for (const toolSlug of splitListField(f.related_tools)) {
      if (!VALID_TOOLS.has(toolSlug)) {
        addErr('related_tools', `Unknown calculator slug "${toolSlug}"`);
      } else {
        relatedTools.push(toolSlug as CalculatorSlug);
      }
    }

    const relatedServices = f.related_services
      ? f.related_services
          .split(/[;|]/)
          .map((s) => s.trim())
          .filter(Boolean)
          .map((label) => ({ vi: label, en: label }))
      : [];

    const rich = topicId && contentMap ? contentMap[topicId] : undefined;
    if (shouldEmit && requireRichContent) {
      if (!rich) {
        addErr(
          'topic_id',
          `Missing bilingual engineering content for "${topicId}" in content/video-topics-content.ts`
        );
      } else {
        if (!rich.content?.vi?.length) {
          addErr('content.vi', `Missing Vietnamese article content blocks for "${topicId}"`);
        }
        if (!rich.content?.en?.length) {
          addErr('content.en', `Missing English article content blocks for "${topicId}"`);
        }
      }
    }

    const rowHasError = issues.filter((i) => i.severity === 'error').length > rowErrorCountBefore;

    // Only validated entries enter the output module (in 'published' mode, ONLY status = published)
    if (shouldEmit && !rowHasError && selection.primaryProvider && selection.primaryUrl) {
      publishedEntries.push(
        mapCatalogRowToArticle({
          fields: f,
          platforms,
          selection,
          relatedTools,
          csvRelatedServices: relatedServices,
          thumbnailUrl,
          durationIso,
          uploadDate,
          videoLanguage,
          aspectRatio,
          rich,
          mode,
        })
      );
    }
  }

  // Filter relatedArticles to valid target slugs available in the emitted set
  // so partial publication never leaves links to unpublished articles.
  const allowedSlugs = new Set(publishedEntries.map((e) => e.slug));
  for (const entry of publishedEntries) {
    const seen = new Set<string>();
    entry.relatedArticles = entry.relatedArticles
      .filter((relSlug) => {
        if (relSlug === entry.slug || seen.has(relSlug)) return false;
        if (!allowedSlugs.has(relSlug)) return false;
        seen.add(relSlug);
        return true;
      })
      .slice(0, 3);
  }

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');
  return {
    totalRows: rows.length,
    countsByStatus,
    publishedEntries,
    issues,
    errors,
    warnings,
  };
}

function renderGeneratedModule(entries: KnowledgeArticle[]): string {
  return `// AUTO-GENERATED by scripts/import-video-catalog.ts — DO NOT EDIT MANUALLY.
// Contains ONLY validated entries with publication_status = "published".
// Draft, ready_for_review, and archived rows are strictly excluded from frontend bundles.
import type { KnowledgeArticle } from './types';

export const PUBLISHED_VIDEO_CATALOG: readonly KnowledgeArticle[] = ${JSON.stringify(entries, null, 2)};
`;
}

function runCli(): void {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const csvPath = DEFAULT_CSV_PATH;
  const outputPath = DEFAULT_OUTPUT_PATH;

  if (!fs.existsSync(csvPath)) {
    console.error(`Video catalog CSV not found: ${csvPath}`);
    process.exit(1);
  }

  const rawCsv = fs.readFileSync(csvPath, 'utf-8');
  const result = validateAndBuildCatalog(rawCsv, {
    contentMap: TOPIC_CONTENT_MAP,
    requireRichContent: true,
    mode: 'published',
  });

  for (const w of result.warnings) {
    console.warn(`[WARN] row ${w.rowNumber} (${w.field}): ${w.message}`);
  }
  for (const e of result.errors) {
    console.error(`[ERROR] row ${e.rowNumber} (${e.field}): ${e.message}`);
  }

  if (result.errors.length > 0) {
    console.error(
      `Video catalog validation FAILED with ${result.errors.length} error(s). Refusing to discard invalid entries.`
    );
    process.exit(1);
  }

  if (!checkOnly) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, renderGeneratedModule(result.publishedEntries), 'utf-8');
  }

  console.log(
    `Video catalog OK: ${result.totalRows} total rows | published=${result.countsByStatus.published} (emitted=${result.publishedEntries.length}) | draft=${result.countsByStatus.draft} | ready_for_review=${result.countsByStatus.ready_for_review} | archived=${result.countsByStatus.archived}`
  );
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runCli();
}
