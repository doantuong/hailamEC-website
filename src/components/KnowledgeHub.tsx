import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronRight,
  Layers,
  MessageSquare,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Wrench,
  X,
} from 'lucide-react';
import { CALCULATOR_SPECS } from '../engineering/formulas';
import {
  filterArticles,
  getActiveCategories,
  getArticleCardData,
  getContentTypeCounts,
  getPlannedCategories,
  getVisibleArticles,
} from '../knowledge/articles';
import { KNOWLEDGE_CATEGORIES } from '../knowledge/categories';
import {
  articleMatchesCollection,
  getActiveCollections,
  hasCollectionDiversity,
  type KnowledgeCollectionId,
} from '../knowledge/collections';
import type { ContentTypeFilter, KnowledgeCategoryId, Lang } from '../knowledge/types';
import FeaturedVideos from './FeaturedVideos';
import KnowledgeCard from './KnowledgeCard';

export interface KnowledgeHubProps {
  lang: Lang;
  onUrlChange?: () => void;
}

const VALID_CONTENT_TYPES = new Set<string>(['all', 'video', 'article', 'both']);
const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_STEP = 12;

function readInitialQueryParams(
  validCategoryIds: Set<string>,
  validCollectionIds: Set<string>
): {
  query: string;
  category: KnowledgeCategoryId | 'all';
  contentType: ContentTypeFilter;
  collection: KnowledgeCollectionId | 'all';
} {
  if (typeof window === 'undefined') {
    return { query: '', category: 'all', contentType: 'all', collection: 'all' };
  }
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q') ?? '';
  const rawCat = params.get('category') ?? 'all';
  const category = validCategoryIds.has(rawCat)
    ? (rawCat as KnowledgeCategoryId)
    : 'all';
  const rawType = params.get('type') ?? 'all';
  const contentType = VALID_CONTENT_TYPES.has(rawType)
    ? (rawType as ContentTypeFilter)
    : 'all';
  const rawCol = params.get('collection') ?? 'all';
  const collection = validCollectionIds.has(rawCol)
    ? (rawCol as KnowledgeCollectionId)
    : 'all';
  return { query, category, contentType, collection };
}

export default function KnowledgeHub({ lang, onUrlChange }: KnowledgeHubProps) {
  const onUrlChangeRef = useRef(onUrlChange);
  onUrlChangeRef.current = onUrlChange;
  const visibleArticles = useMemo(() => getVisibleArticles(), []);
  const activeCategories = useMemo(
    () => getActiveCategories(KNOWLEDGE_CATEGORIES, visibleArticles),
    [visibleArticles]
  );
  const plannedCategories = useMemo(
    () => getPlannedCategories(KNOWLEDGE_CATEGORIES, visibleArticles),
    [visibleArticles]
  );
  const activeCollections = useMemo(
    () => getActiveCollections(visibleArticles),
    [visibleArticles]
  );
  const showCollections = useMemo(
    () => hasCollectionDiversity(visibleArticles, activeCategories.length),
    [visibleArticles, activeCategories.length]
  );

  const validCategoryIds = useMemo(
    () => new Set<string>(activeCategories.map((c) => c.id)),
    [activeCategories]
  );
  const validCollectionIds = useMemo(
    () => new Set<string>(activeCollections.map((c) => c.id)),
    [activeCollections]
  );

  const contentTypeCounts = useMemo(
    () => getContentTypeCounts(visibleArticles),
    [visibleArticles]
  );
  const hasPublishedVideos = contentTypeCounts.video > 0;

  const videoCardItems = useMemo(
    () =>
      visibleArticles
        .map((article) => getArticleCardData(article, lang))
        .filter((card) => card.hasVideo),
    [visibleArticles, lang]
  );

  const [query, setQuery] = useState<string>(
    () => readInitialQueryParams(validCategoryIds, validCollectionIds).query
  );
  const [selectedCategory, setSelectedCategory] = useState<
    KnowledgeCategoryId | 'all'
  >(() => readInitialQueryParams(validCategoryIds, validCollectionIds).category);
  const [selectedCollection, setSelectedCollection] = useState<
    KnowledgeCollectionId | 'all'
  >(() => readInitialQueryParams(validCategoryIds, validCollectionIds).collection);
  const [contentType, setContentType] = useState<ContentTypeFilter>(
    () => readInitialQueryParams(validCategoryIds, validCollectionIds).contentType
  );
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(
    () => readInitialQueryParams(validCategoryIds, validCollectionIds).collection !== 'all'
  );

  // Sync filter state to URL query parameters
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const trimmed = query.trim();
    if (trimmed) url.searchParams.set('q', trimmed);
    else url.searchParams.delete('q');

    if (selectedCategory !== 'all') url.searchParams.set('category', selectedCategory);
    else url.searchParams.delete('category');

    if (selectedCollection !== 'all') url.searchParams.set('collection', selectedCollection);
    else url.searchParams.delete('collection');

    if (contentType !== 'all') url.searchParams.set('type', contentType);
    else url.searchParams.delete('type');

    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState(null, '', next);
      onUrlChangeRef.current?.();
    }
  }, [query, selectedCategory, selectedCollection, contentType]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [query, selectedCategory, selectedCollection, contentType]);

  const filteredArticles = useMemo(() => {
    const base = filterArticles(visibleArticles, query, selectedCategory, lang, contentType);
    if (selectedCollection === 'all') return base;
    return base.filter((article) => articleMatchesCollection(article, selectedCollection));
  }, [visibleArticles, query, selectedCategory, selectedCollection, lang, contentType]);

  const displayedArticles = useMemo(
    () => filteredArticles.slice(0, visibleCount),
    [filteredArticles, visibleCount]
  );
  const remainingCount = Math.max(0, filteredArticles.length - displayedArticles.length);

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCollection !== 'all' ||
    contentType !== 'all';

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedCollection('all');
    setContentType('all');
  };

  const homeHref = `/${lang}/`;
  const toolsHref = `/${lang}/tools/`;
  const servicesHref = `/${lang}/services/instrumentation-control/`;
  const contactHref = `/${lang}/?service=instrumentation-control&intent=consultation#contact`;

  const copy =
    lang === 'vi'
      ? {
          breadcrumbHome: 'Trang chủ',
          breadcrumbKnowledge: hasPublishedVideos
            ? 'Thư viện video & kiến thức kỹ thuật'
            : 'Kiến thức kỹ thuật',
          eyebrow: 'HAILAM E&C | ENGINEERING KNOWLEDGE',
          h1: hasPublishedVideos
            ? 'Thư viện video & kiến thức kỹ thuật'
            : 'Thư viện kiến thức kỹ thuật',
          desc: hasPublishedVideos
            ? 'Khám phá video, hướng dẫn và các tình huống kỹ thuật thực tế về đo lường, điều khiển, PLC/SCADA, điện công nghiệp và quan trắc môi trường.'
            : 'Tổng hợp tài liệu và hướng dẫn thực hành về điện công nghiệp, đo lường điều khiển I&C và PLC/SCADA. Thư viện video kỹ thuật sẽ được bổ sung khi hoàn tất kiểm duyệt.',
          searchLabel: 'Tìm kiếm thiết bị, tín hiệu và tài liệu kỹ thuật',
          searchPlaceholder: 'Tìm kiếm thiết bị, tín hiệu, PLC, SCADA, P&ID...',
          clearSearch: 'Xóa từ khóa tìm kiếm',
          quickToolsLabel: 'Công cụ tính toán',
          quickServicesLabel: 'Dịch vụ kỹ thuật',
          filterGroupLabel: 'Lọc theo danh mục kỹ thuật',
          collectionGroupLabel: 'Lọc theo nhóm chủ đề',
          contentTypeGroupLabel: 'Lọc theo loại nội dung',
          typeLabels: {
            all: 'Tất cả',
            video: 'Video kỹ thuật',
            article: 'Bài viết',
            both: 'Video và bài viết',
          } as Record<ContentTypeFilter, string>,
          allLabel: 'Tất cả',
          resetBtn: 'Đặt lại bộ lọc',
          resultCount: (shown: number, total: number) =>
            hasPublishedVideos
              ? `Hiển thị ${shown} / ${total} mục kỹ thuật`
              : `Hiển thị ${shown} / ${total} tài liệu kỹ thuật`,
          loadMore: (remaining: number) => `Xem thêm (${remaining} mục còn lại)`,
          emptyTitle: 'Không tìm thấy nội dung phù hợp',
          emptyDesc:
            'Hãy thử từ khóa ngắn hơn (ví dụ: 4–20 mA, HART, PLC, P&ID, lưu lượng, đo mức) hoặc đặt lại bộ lọc để xem toàn bộ thư viện.',
          plannedHeading: 'Lĩnh vực đang mở rộng nội dung',
          plannedDesc:
            'Các danh mục dưới đây thuộc lộ trình xuất bản kỹ thuật và sẽ được bổ sung khi tài liệu hoàn tất rà soát chuyên môn.',
          advancedFiltersLabel: 'Bộ lọc nâng cao',
          hideAdvancedFiltersLabel: 'Thu gọn bộ lọc',
          toolsTitle: 'Công cụ tính toán kỹ thuật',
          toolsDesc:
            'Áp dụng nhanh kiến thức vào kiểm tra sơ bộ với 5 công cụ tính toán trực tiếp trên trình duyệt (xuất CSV & phiếu tính A4).',
          toolsCta: 'Mở bộ công cụ',
          ctaTitle: 'Bạn cần hỗ trợ cho dự án kỹ thuật?',
          ctaDesc:
            'Trao đổi với kỹ sư Hải Lam E&C về yêu cầu thiết kế, tích hợp hệ thống và giải pháp kỹ thuật phù hợp.',
          ctaButton: 'Trao đổi với kỹ sư',
        }
      : {
          breadcrumbHome: 'Home',
          breadcrumbKnowledge: hasPublishedVideos
            ? 'Video & Knowledge Library'
            : 'Technical Knowledge',
          eyebrow: 'HAILAM E&C | ENGINEERING KNOWLEDGE',
          h1: hasPublishedVideos
            ? 'Engineering Video & Knowledge Library'
            : 'Engineering Knowledge Hub',
          desc: hasPublishedVideos
            ? 'Explore engineering videos, practical guides and technical insights covering instrumentation, control, industrial automation, electrical engineering and environmental monitoring.'
            : 'Practical guides and technical insights covering industrial electrical systems, instrumentation and PLC/SCADA. Engineering videos will be published after technical review.',
          searchLabel: 'Search instruments, signals and engineering articles',
          searchPlaceholder: 'Search instruments, signals, PLC, SCADA, P&ID...',
          clearSearch: 'Clear search query',
          quickToolsLabel: 'Engineering Calculators',
          quickServicesLabel: 'Engineering Services',
          filterGroupLabel: 'Filter by engineering category',
          collectionGroupLabel: 'Filter by technical collection',
          contentTypeGroupLabel: 'Filter by content type',
          typeLabels: {
            all: 'All',
            video: 'Technical Videos',
            article: 'Articles',
            both: 'Videos & Articles',
          } as Record<ContentTypeFilter, string>,
          allLabel: 'All',
          resetBtn: 'Reset filters',
          resultCount: (shown: number, total: number) =>
            hasPublishedVideos
              ? `Showing ${shown} of ${total} library entries`
              : `Showing ${shown} of ${total} technical articles`,
          loadMore: (remaining: number) => `Load more (${remaining} remaining)`,
          emptyTitle: 'No matching technical entries',
          emptyDesc:
            'Try a shorter keyword (e.g., 4–20 mA, HART, PLC, P&ID, flow, level) or reset filters to browse all currently available entries.',
          plannedHeading: 'Upcoming technical disciplines',
          plannedDesc:
            'The categories below are part of the technical publishing roadmap and will be populated once engineering review is complete.',
          advancedFiltersLabel: 'More filters',
          hideAdvancedFiltersLabel: 'Hide filters',
          toolsTitle: 'Engineering Calculators',
          toolsDesc:
            'Verify preliminary sizing directly in your browser with five interactive calculation tools, CSV export, and printable A4 sheets.',
          toolsCta: 'Open calculators',
          ctaTitle: 'Need engineering support for your project?',
          ctaDesc:
            'Discuss your design, system integration and engineering requirements with HAILAM E&C.',
          ctaButton: 'Discuss Your Project',
        };

  return (
    <div className="space-y-7 sm:space-y-8">
      {/* Breadcrumb + Engineering Library Hero */}
      <section className="rounded-md border border-slate-200 bg-white px-5 py-6 sm:px-8 sm:py-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600"
        >
          <a
            href={homeHref}
            className="rounded hover:text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
          >
            {copy.breadcrumbHome}
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-semibold text-[#101B1A]" aria-current="page">
            {copy.breadcrumbKnowledge}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="knowledge-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087F65]">
              {copy.eyebrow}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#101B1A] sm:text-3xl lg:text-4xl">
              {copy.h1}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {copy.desc}
            </p>

            {/* Prominent Hero Search */}
            <div className="relative mt-5 max-w-2xl">
              <label htmlFor="knowledge-search-input" className="sr-only">
                {copy.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="knowledge-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                autoComplete="off"
                className="min-h-[46px] w-full rounded-md border border-slate-300 bg-[#F9FBFA] py-2.5 pl-10 pr-10 text-sm text-[#101B1A] placeholder:text-slate-400 focus:border-[#124E40] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#124E40]/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={copy.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Contextual Links to Engineering Calculators & Services */}
          <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:flex-col lg:items-end">
            <a
              href={toolsHref}
              className="knowledge-interactive inline-flex min-h-[42px] items-center justify-center gap-2 rounded border border-[#124E40] bg-[#124E40] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D3A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2 sm:text-sm"
            >
              <Calculator className="h-4 w-4 text-[#55E6C1]" aria-hidden="true" />
              <span>{copy.quickToolsLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={servicesHref}
              className="knowledge-interactive inline-flex min-h-[42px] items-center justify-center gap-2 rounded border border-slate-300 bg-[#F5F8F7] px-4 py-2 text-xs font-semibold text-[#101B1A] transition-colors hover:border-[#124E40] hover:text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2 sm:text-sm"
            >
              <Wrench className="h-4 w-4 text-[#087F65]" aria-hidden="true" />
              <span>{copy.quickServicesLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Featured Engineering Videos — hidden automatically when 0 videos published */}
      {hasPublishedVideos && !hasActiveFilters && (
        <FeaturedVideos videos={videoCardItems} lang={lang} />
      )}

      {/* Simplified Filter Controls */}
      <section
        aria-label={copy.filterGroupLabel}
        className="rounded-md border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Segmented Content-Type Control */}
          <div
            role="group"
            aria-label={copy.contentTypeGroupLabel}
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-[#F5F8F7] p-1"
          >
            {(['all', 'video', 'article', 'both'] as ContentTypeFilter[]).map((typeKey) => {
              const isSelected = contentType === typeKey;
              return (
                <button
                  key={typeKey}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setContentType(typeKey)}
                  className={`knowledge-interactive inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] ${
                    isSelected
                      ? 'bg-[#101B1A] text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white hover:text-[#101B1A]'
                  }`}
                >
                  <span>{copy.typeLabels[typeKey]}</span>
                  <span
                    className={`knowledge-mono text-[10px] ${
                      isSelected ? 'text-[#55E6C1]' : 'text-slate-400'
                    }`}
                  >
                    {contentTypeCounts[typeKey]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <p
              id="knowledge-result-count"
              role="status"
              aria-live="polite"
              className="knowledge-mono font-medium text-[#101B1A]"
            >
              {copy.resultCount(filteredArticles.length, visibleArticles.length)}
            </p>
            {showCollections && (
              <button
                type="button"
                aria-expanded={showAdvancedFilters}
                aria-controls="knowledge-advanced-filters"
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                className={`knowledge-interactive inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] ${
                  showAdvancedFilters || selectedCollection !== 'all'
                    ? 'border-[#087F65] bg-[#E8F5F0] text-[#0D3A30]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#124E40]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {showAdvancedFilters
                    ? copy.hideAdvancedFiltersLabel
                    : copy.advancedFiltersLabel}
                </span>
                {selectedCollection !== 'all' && (
                  <span className="knowledge-mono rounded-sm bg-[#0D3A30] px-1 text-[10px] text-[#55E6C1]">
                    1
                  </span>
                )}
              </button>
            )}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="knowledge-interactive inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#124E40] hover:text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.resetBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Primary Engineering Topic Row (active categories only) */}
        <div
          role="group"
          aria-label={copy.filterGroupLabel}
          className="mt-3.5 flex flex-wrap gap-2 border-t border-slate-100 pt-3.5"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`knowledge-interactive inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-1 ${
              selectedCategory === 'all'
                ? 'border-[#124E40] bg-[#124E40] text-white'
                : 'border-slate-200 bg-white text-[#172322] hover:border-[#124E40]'
            }`}
          >
            <span>{copy.allLabel}</span>
            <span
              className={`knowledge-mono text-[11px] ${
                selectedCategory === 'all' ? 'text-[#55E6C1]' : 'text-slate-400'
              }`}
            >
              {visibleArticles.length}
            </span>
          </button>

          {activeCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={`knowledge-interactive inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-1 ${
                  isSelected
                    ? 'border-[#124E40] bg-[#124E40] text-white'
                    : 'border-slate-200 bg-white text-[#172322] hover:border-[#124E40]'
                }`}
              >
                <span>{cat.label[lang]}</span>
                <span
                  className={`knowledge-mono text-[11px] ${
                    isSelected ? 'text-[#55E6C1]' : 'text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible Secondary / Topic Collection Filters */}
        {showCollections && showAdvancedFilters && (
          <div
            id="knowledge-advanced-filters"
            role="group"
            aria-label={copy.collectionGroupLabel}
            className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-slate-200 pt-3"
          >
            <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>{lang === 'vi' ? 'Chủ đề:' : 'Topics:'}</span>
            </span>
            <button
              type="button"
              aria-pressed={selectedCollection === 'all'}
              onClick={() => setSelectedCollection('all')}
              className={`knowledge-interactive inline-flex min-h-[30px] cursor-pointer items-center rounded border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] ${
                selectedCollection === 'all'
                  ? 'border-[#087F65] bg-[#E8F5F0] text-[#0D3A30]'
                  : 'border-slate-200 bg-[#F9FBFA] text-slate-600 hover:border-[#087F65]'
              }`}
            >
              {copy.allLabel}
            </button>
            {activeCollections.map((col) => {
              const isSelected = selectedCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCollection(col.id)}
                  className={`knowledge-interactive inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] ${
                    isSelected
                      ? 'border-[#087F65] bg-[#E8F5F0] text-[#0D3A30]'
                      : 'border-slate-200 bg-[#F9FBFA] text-slate-600 hover:border-[#087F65]'
                  }`}
                >
                  <span>{col.label[lang]}</span>
                  <span className="knowledge-mono text-[10px] text-slate-400">
                    {col.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Responsive Content Grid or Empty State */}
      <section aria-label={copy.breadcrumbKnowledge}>
        {displayedArticles.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayedArticles.map((article) => (
                <KnowledgeCard
                  key={article.id}
                  article={getArticleCardData(article, lang)}
                  lang={lang}
                />
              ))}
            </div>

            {remainingCount > 0 && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                  className="knowledge-interactive inline-flex min-h-[44px] items-center gap-2 rounded border border-[#124E40] bg-white px-6 py-2.5 text-sm font-semibold text-[#124E40] transition-colors hover:bg-[#124E40] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2"
                >
                  <span>{copy.loadMore(remainingCount)}</span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-md border border-dashed border-[#CBD8D2] bg-white px-6 py-10 text-center">
            <BookOpen
              className="mx-auto mb-3 h-7 w-7 text-slate-400"
              aria-hidden="true"
            />
            <h2 className="text-base font-bold text-[#101B1A]">
              {copy.emptyTitle}
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
              {copy.emptyDesc}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="knowledge-interactive mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#124E40] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.resetBtn}</span>
            </button>
          </div>
        )}
      </section>

      {/* Honest Roadmap Strip for Empty Categories */}
      {plannedCategories.length > 0 && (
        <section className="rounded-md border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold text-[#101B1A]">
            {copy.plannedHeading}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {copy.plannedDesc}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {plannedCategories.map((cat) => (
              <div
                key={cat.id}
                className="rounded border border-slate-200 bg-[#F9FBFA] p-3"
              >
                <div className="knowledge-mono text-[10px] font-semibold text-[#087F65]">
                  {cat.order}
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#101B1A]">
                  {cat.label[lang]}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-500">
                  {cat.accentLabel[lang]}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Engineering Calculators Integration */}
      <section className="rounded-md border border-[#CBD8D2] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#087F65]">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>HAILAM E&amp;C · /tools/</span>
            </div>
            <h2 className="text-lg font-bold text-[#101B1A]">
              {copy.toolsTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{copy.toolsDesc}</p>
          </div>
          <a
            href={toolsHref}
            className="knowledge-interactive inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded bg-[#124E40] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2"
          >
            <span>{copy.toolsCta}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-5">
          {CALCULATOR_SPECS.map((tool) => (
            <a
              key={tool.slug}
              href={`/${lang}/tools/${tool.slug}/`}
              className="knowledge-interactive flex items-center justify-between gap-2 rounded border border-slate-200 bg-[#F9FBFA] px-3 py-2.5 text-xs font-semibold text-[#172322] transition-colors hover:border-[#124E40] hover:text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
            >
              <span className="line-clamp-2">{tool.shortLabel[lang]}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      {/* Technical Consultation CTA */}
      <section className="rounded-md bg-[#101B1A] px-5 py-7 text-[#F5F8F7] sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#55E6C1]">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>HAILAM E&amp;C</span>
            </div>
            <h2 className="text-xl font-bold text-white">{copy.ctaTitle}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {copy.ctaDesc}
            </p>
          </div>
          <a
            href={contactHref}
            className="knowledge-interactive inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded bg-[#C81010] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A30E0E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55E6C1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101B1A]"
          >
            <span>{copy.ctaButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
