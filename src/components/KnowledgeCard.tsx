import React from 'react';
import { ArrowRight, Clock, Play } from 'lucide-react';
import type { KnowledgeArticleCardData, KnowledgeCategoryId, Lang } from '../knowledge/types';

function CategorySchematic({ category }: { category: KnowledgeCategoryId }) {
  return (
    <div
      className="relative h-28 w-full overflow-hidden border-b border-slate-200 bg-[#F2F6F4]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 112"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`kh-grid-${category}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="#D6E2DC"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="320" height="112" fill={`url(#kh-grid-${category})`} />

        {category === 'industrial-electrical' && (
          <g stroke="#124E40" strokeWidth="1.5">
            <line x1="28" y1="22" x2="292" y2="22" stroke="#101B1A" strokeWidth="2.5" />
            <line x1="28" y1="30" x2="292" y2="30" stroke="#124E40" strokeWidth="1.5" />
            <rect x="64" y="46" width="52" height="44" rx="2" fill="#FFFFFF" />
            <line x1="90" y1="22" x2="90" y2="46" />
            <path d="M84 62 L96 62 M84 74 L96 74" />
            <rect x="136" y="46" width="52" height="44" rx="2" fill="#FFFFFF" />
            <line x1="162" y1="30" x2="162" y2="46" />
            <circle cx="162" cy="68" r="10" fill="#E8F3EE" />
            <rect x="208" y="46" width="52" height="44" rx="2" fill="#FFFFFF" />
            <line x1="234" y1="22" x2="234" y2="46" />
            <path d="M224 68 L232 60 L240 76 L246 68" stroke="#087F65" />
            <circle cx="90" cy="22" r="2.8" fill="#55E6C1" stroke="#101B1A" />
            <circle cx="162" cy="30" r="2.8" fill="#55E6C1" stroke="#101B1A" />
            <circle cx="234" cy="22" r="2.8" fill="#55E6C1" stroke="#101B1A" />
          </g>
        )}

        {category === 'plc-scada' && (
          <g stroke="#124E40" strokeWidth="1.4">
            <rect x="28" y="28" width="264" height="58" rx="3" fill="#FFFFFF" stroke="#101B1A" />
            <rect x="40" y="38" width="38" height="38" rx="1.5" fill="#101B1A" stroke="#101B1A" />
            <rect x="86" y="38" width="44" height="38" rx="1.5" fill="#124E40" />
            <rect x="138" y="38" width="32" height="38" rx="1.5" fill="#E8F3EE" />
            <rect x="176" y="38" width="32" height="38" rx="1.5" fill="#E8F3EE" />
            <rect x="214" y="38" width="32" height="38" rx="1.5" fill="#E8F3EE" />
            <rect x="252" y="38" width="28" height="38" rx="1.5" fill="#F5F8F7" />
            <circle cx="59" cy="48" r="2.5" fill="#55E6C1" stroke="none" />
            <circle cx="98" cy="48" r="2" fill="#55E6C1" stroke="none" />
            <circle cx="108" cy="48" r="2" fill="#55E6C1" stroke="none" />
            <circle cx="118" cy="48" r="2" fill="#FFFFFF" stroke="none" />
            <line x1="146" y1="48" x2="162" y2="48" />
            <line x1="146" y1="57" x2="162" y2="57" />
            <line x1="146" y1="66" x2="162" y2="66" />
            <line x1="184" y1="48" x2="200" y2="48" />
            <line x1="184" y1="57" x2="200" y2="57" />
            <line x1="184" y1="66" x2="200" y2="66" />
            <line x1="222" y1="48" x2="238" y2="48" />
            <line x1="222" y1="57" x2="238" y2="57" />
            <line x1="222" y1="66" x2="238" y2="66" />
            <path d="M98 16 H226" stroke="#087F65" strokeDasharray="3 3" />
          </g>
        )}

        {category === 'instrumentation' && (
          <g stroke="#124E40" strokeWidth="1.5">
            <circle cx="64" cy="56" r="22" fill="#FFFFFF" stroke="#101B1A" />
            <line x1="46" y1="56" x2="82" y2="56" />
            <line x1="86" y1="48" x2="232" y2="48" />
            <line x1="86" y1="64" x2="232" y2="64" />
            <rect x="232" y="34" width="56" height="44" rx="2" fill="#FFFFFF" stroke="#101B1A" />
            <path d="M126 48 L138 36 L154 60 L170 40 L186 48" stroke="#087F65" />
            <circle cx="260" cy="56" r="7" fill="#55E6C1" stroke="#124E40" />
          </g>
        )}

        {category === 'industrial-automation' && (
          <g stroke="#124E40" strokeWidth="1.5">
            <rect x="34" y="36" width="58" height="40" rx="2" fill="#FFFFFF" />
            <rect x="131" y="36" width="58" height="40" rx="2" fill="#124E40" />
            <rect x="228" y="36" width="58" height="40" rx="2" fill="#FFFFFF" />
            <line x1="92" y1="56" x2="131" y2="56" stroke="#101B1A" />
            <line x1="189" y1="56" x2="228" y2="56" stroke="#101B1A" />
            <path d="M257 76 V92 H63 V76" stroke="#087F65" strokeDasharray="3 3" />
          </g>
        )}

        {category === 'environmental-monitoring' && (
          <g stroke="#124E40" strokeWidth="1.5">
            <rect x="44" y="24" width="24" height="68" fill="#FFFFFF" stroke="#101B1A" />
            <path d="M68 48 H118" />
            <rect x="118" y="34" width="76" height="44" rx="2" fill="#FFFFFF" />
            <path d="M130 62 L144 50 L156 58 L170 42 L182 54" stroke="#087F65" />
            <path d="M194 56 H244" strokeDasharray="3 3" />
            <circle cx="262" cy="56" r="16" fill="#E8F3EE" />
          </g>
        )}

        {category === 'energy-efficiency' && (
          <g stroke="#124E40" strokeWidth="1.5">
            <line x1="40" y1="88" x2="280" y2="88" stroke="#101B1A" />
            <rect x="64" y="54" width="28" height="34" fill="#CBD8D2" />
            <rect x="110" y="36" width="28" height="52" fill="#124E40" />
            <rect x="156" y="46" width="28" height="42" fill="#087F65" />
            <rect x="202" y="28" width="28" height="60" fill="#55E6C1" stroke="#124E40" />
            <rect x="248" y="60" width="20" height="28" fill="#FFFFFF" />
          </g>
        )}

        {category === 'engineering-practice' && (
          <g stroke="#124E40" strokeWidth="1.4">
            <rect x="52" y="22" width="216" height="68" rx="2" fill="#FFFFFF" stroke="#101B1A" />
            <line x1="52" y1="70" x2="268" y2="70" />
            <line x1="184" y1="70" x2="184" y2="90" />
            <line x1="72" y1="38" x2="206" y2="38" />
            <line x1="72" y1="50" x2="164" y2="50" />
            <rect x="220" y="34" width="32" height="24" fill="#E8F3EE" />
          </g>
        )}
      </svg>
    </div>
  );
}

export interface KnowledgeCardProps {
  article: KnowledgeArticleCardData;
  lang: Lang;
}

export default function KnowledgeCard({ article, lang }: KnowledgeCardProps) {
  const readingLabel =
    lang === 'vi'
      ? `${article.readingTimeMinutes} phút đọc`
      : `${article.readingTimeMinutes} min read`;

  const actionLabel = article.isExternalAnchor
    ? lang === 'vi'
      ? 'Đọc trên trang chủ'
      : 'Read on homepage'
    : lang === 'vi'
    ? 'Đọc bài viết'
    : 'Read article';

  const sourceBadge = article.isExternalAnchor
    ? lang === 'vi'
      ? 'Tổng quan'
      : 'Overview'
    : null;

  return (
    <article className="knowledge-card group flex h-full flex-col overflow-hidden rounded-md border border-slate-200 bg-white transition-colors hover:border-[#124E40]">
      <div className="relative">
        {article.image ? (
          <div className="h-36 w-full overflow-hidden border-b border-slate-200 bg-[#F2F6F4]">
            <img
              src={article.image.src}
              alt={article.image.alt}
              width={article.image.width}
              height={article.image.height}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <CategorySchematic category={article.category} />
        )}
        {article.hasVideo && (
          <div className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded bg-[#101B1A]/90 px-2 py-1 text-[10px] font-semibold text-white">
            <Play className="h-2.5 w-2.5 fill-[#55E6C1] text-[#55E6C1]" aria-hidden="true" />
            <span>{article.videoProviderLabel || 'Video'}</span>
            {article.videoDurationLabel && (
              <span className="knowledge-mono text-[#55E6C1]">
                {article.videoDurationLabel}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide">
          <span className="text-[#087F65]">{article.categoryLabel}</span>
          {sourceBadge && (
            <span className="rounded border border-[#CBD8D2] bg-[#F5F8F7] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
              {sourceBadge}
            </span>
          )}
        </div>

        <h2 className="text-base font-bold leading-snug text-[#101B1A] transition-colors group-hover:text-[#124E40]">
          <a
            href={article.href}
            className="focus:outline-none focus-visible:underline"
          >
            {article.title}
          </a>
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{readingLabel}</span>
          </span>

          <a
            href={article.href}
            className="knowledge-interactive inline-flex items-center gap-1 font-semibold text-[#124E40] transition-colors hover:text-[#087F65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] focus-visible:ring-offset-2 rounded"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
