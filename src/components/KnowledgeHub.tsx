import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  MessageSquare,
  RotateCcw,
  Search,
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
import type { ContentTypeFilter, KnowledgeCategoryId, Lang } from '../knowledge/types';
import KnowledgeCard from './KnowledgeCard';

export interface KnowledgeHubProps {
  lang: Lang;
}

const VALID_CONTENT_TYPES = new Set<string>(['all', 'video', 'article', 'both']);

function readInitialQueryParams(
  validCategoryIds: Set<string>
): { query: string; category: KnowledgeCategoryId | 'all'; contentType: ContentTypeFilter } {
  if (typeof window === 'undefined') {
    return { query: '', category: 'all', contentType: 'all' };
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
  return { query, category, contentType };
}

export default function KnowledgeHub({ lang }: KnowledgeHubProps) {
  const visibleArticles = useMemo(() => getVisibleArticles(), []);
  const activeCategories = useMemo(
    () => getActiveCategories(KNOWLEDGE_CATEGORIES, visibleArticles),
    [visibleArticles]
  );
  const plannedCategories = useMemo(
    () => getPlannedCategories(KNOWLEDGE_CATEGORIES, visibleArticles),
    [visibleArticles]
  );
  const validCategoryIds = useMemo(
    () => new Set<string>(activeCategories.map((c) => c.id)),
    [activeCategories]
  );

  const contentTypeCounts = useMemo(
    () => getContentTypeCounts(visibleArticles),
    [visibleArticles]
  );

  const [query, setQuery] = useState<string>(
    () => readInitialQueryParams(validCategoryIds).query
  );
  const [selectedCategory, setSelectedCategory] = useState<
    KnowledgeCategoryId | 'all'
  >(() => readInitialQueryParams(validCategoryIds).category);
  const [contentType, setContentType] = useState<ContentTypeFilter>(
    () => readInitialQueryParams(validCategoryIds).contentType
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const trimmed = query.trim();
    if (trimmed) url.searchParams.set('q', trimmed);
    else url.searchParams.delete('q');

    if (selectedCategory !== 'all') {
      url.searchParams.set('category', selectedCategory);
    } else {
      url.searchParams.delete('category');
    }

    if (contentType !== 'all') {
      url.searchParams.set('type', contentType);
    } else {
      url.searchParams.delete('type');
    }

    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState(null, '', next);
    }
  }, [query, selectedCategory, contentType]);

  const filteredArticles = useMemo(
    () => filterArticles(visibleArticles, query, selectedCategory, lang, contentType),
    [visibleArticles, query, selectedCategory, lang, contentType]
  );

  const hasActiveFilters =
    query.trim() !== '' || selectedCategory !== 'all' || contentType !== 'all';

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('all');
    setContentType('all');
  };

  const homeHref = `/${lang}/`;
  const toolsHref = `/${lang}/tools/`;
  const contactHref = `/${lang}/#contact`;

  const copy =
    lang === 'vi'
      ? {
          breadcrumbHome: 'Trang chủ',
          breadcrumbKnowledge: 'Kiến thức kỹ thuật',
          eyebrow: 'HAILAM E&C — ENGINEERING KNOWLEDGE',
          h1: 'Thư viện kiến thức kỹ thuật',
          desc: 'Kiến thức và hướng dẫn thực hành về điện công nghiệp, đo lường, PLC/SCADA, tự động hóa và quan trắc môi trường.',
          searchLabel: 'Tìm kiếm bài viết kỹ thuật',
          searchPlaceholder: 'Tìm kiếm kiến thức kỹ thuật...',
          clearSearch: 'Xóa từ khóa tìm kiếm',
          filterGroupLabel: 'Lọc theo danh mục kỹ thuật',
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
            `Hiển thị ${shown} / ${total} tài liệu kỹ thuật`,
          emptyTitle: 'Không tìm thấy tài liệu phù hợp',
          emptyDesc:
            'Hãy thử từ khóa ngắn hơn (có dấu hoặc không dấu) hoặc đặt lại bộ lọc danh mục để xem toàn bộ thư viện hiện có.',
          plannedHeading: 'Lĩnh vực đang mở rộng nội dung',
          plannedDesc:
            'Các danh mục dưới đây thuộc lộ trình xuất bản kỹ thuật và sẽ được bổ sung khi tài liệu hoàn tất rà soát chuyên môn.',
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
          breadcrumbKnowledge: 'Technical Knowledge',
          eyebrow: 'HAILAM E&C — ENGINEERING KNOWLEDGE',
          h1: 'Engineering Knowledge Hub',
          desc: 'Practical guides and technical insights on industrial electrical systems, instrumentation, PLC/SCADA, automation and environmental monitoring.',
          searchLabel: 'Search engineering articles',
          searchPlaceholder: 'Search engineering articles...',
          clearSearch: 'Clear search query',
          filterGroupLabel: 'Filter by engineering category',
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
            `Showing ${shown} of ${total} technical articles`,
          emptyTitle: 'No matching technical articles',
          emptyDesc:
            'Try a shorter keyword or reset the category filter to browse all currently available entries.',
          plannedHeading: 'Upcoming technical disciplines',
          plannedDesc:
            'The categories below are part of the technical publishing roadmap and will be populated once engineering review is complete.',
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
    <div className="space-y-8">
      {/* Breadcrumb + Compact Engineering Hero */}
      <section className="rounded-md border border-slate-200 bg-white px-5 py-6 sm:px-7 sm:py-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600"
        >
          <a
            href={homeHref}
            className="hover:text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] rounded"
          >
            {copy.breadcrumbHome}
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-semibold text-[#101B1A]" aria-current="page">
            {copy.breadcrumbKnowledge}
          </span>
        </nav>

        <div className="max-w-3xl">
          <p className="knowledge-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#087F65]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#101B1A] sm:text-3xl">
            {copy.h1}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {copy.desc}
          </p>
        </div>
      </section>

      {/* Search & Category Filter Controls */}
      <section
        aria-label={copy.filterGroupLabel}
        className="rounded-md border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <label htmlFor="knowledge-search-input" className="sr-only">
              {copy.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="knowledge-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              autoComplete="off"
              className="min-h-[42px] w-full rounded-md border border-slate-300 bg-[#F9FBFA] py-2 pl-9 pr-9 text-sm text-[#101B1A] placeholder:text-slate-400 focus:border-[#124E40] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#124E40]/20"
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

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <p
              id="knowledge-result-count"
              role="status"
              aria-live="polite"
              className="knowledge-mono font-medium text-[#101B1A]"
            >
              {copy.resultCount(filteredArticles.length, visibleArticles.length)}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="knowledge-interactive inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#124E40] hover:text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.resetBtn}</span>
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label={copy.filterGroupLabel}
          className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3.5"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`knowledge-interactive inline-flex min-h-[34px] items-center gap-1.5 rounded border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-1 ${
              selectedCategory === 'all'
                ? 'border-[#124E40] bg-[#124E40] text-white'
                : 'border-slate-200 bg-[#F5F8F7] text-[#172322] hover:border-[#124E40]'
            }`}
          >
            <span>{copy.allLabel}</span>
            <span
              className={`knowledge-mono text-[11px] ${
                selectedCategory === 'all' ? 'text-[#55E6C1]' : 'text-slate-500'
              }`}
            >
              ({visibleArticles.length})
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
                className={`knowledge-interactive inline-flex min-h-[34px] items-center gap-1.5 rounded border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-1 ${
                  isSelected
                    ? 'border-[#124E40] bg-[#124E40] text-white'
                    : 'border-slate-200 bg-[#F5F8F7] text-[#172322] hover:border-[#124E40]'
                }`}
              >
                <span>{cat.label[lang]}</span>
                <span
                  className={`knowledge-mono text-[11px] ${
                    isSelected ? 'text-[#55E6C1]' : 'text-slate-500'
                  }`}
                >
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label={copy.contentTypeGroupLabel}
          className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3"
        >
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {lang === 'vi' ? 'Loại:' : 'Type:'}
          </span>
          {(['all', 'video', 'article', 'both'] as ContentTypeFilter[]).map((typeKey) => {
            const isSelected = contentType === typeKey;
            return (
              <button
                key={typeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setContentType(typeKey)}
                className={`knowledge-interactive inline-flex min-h-[30px] items-center gap-1 rounded border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-1 ${
                  isSelected
                    ? 'border-[#101B1A] bg-[#101B1A] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#124E40]'
                }`}
              >
                <span>{copy.typeLabels[typeKey]}</span>
                <span
                  className={`knowledge-mono text-[10px] ${
                    isSelected ? 'text-[#55E6C1]' : 'text-slate-400'
                  }`}
                >
                  ({contentTypeCounts[typeKey]})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Article Grid or Empty State */}
      <section aria-label={copy.breadcrumbKnowledge}>
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <KnowledgeCard
                key={article.id}
                article={getArticleCardData(article, lang)}
                lang={lang}
              />
            ))}
          </div>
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
              className="knowledge-interactive mt-4 inline-flex min-h-[38px] items-center gap-1.5 rounded bg-[#124E40] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.resetBtn}</span>
            </button>
          </div>
        )}
      </section>

      {/* Honest Roadmap Strip for Empty Categories (no fabricated counts) */}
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
