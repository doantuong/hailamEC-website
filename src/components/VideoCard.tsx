import React from 'react';
import { ArrowRight, Clock, Play } from 'lucide-react';
import { getPlatformDisplayName } from '../knowledge/video';
import type { KnowledgeArticleCardData, Lang } from '../knowledge/types';
import TechnicalCover from './TechnicalCover';

export interface VideoCardProps {
  article: KnowledgeArticleCardData;
  lang: Lang;
}

export default function VideoCard({ article, lang }: VideoCardProps) {
  const watchLabel = lang === 'vi' ? 'Xem video & hướng dẫn' : 'Watch & read guide';
  const readingLabel =
    lang === 'vi'
      ? `${article.readingTimeMinutes} phút đọc`
      : `${article.readingTimeMinutes} min read`;
  const platformSummary =
    article.videoPlatforms && article.videoPlatforms.length > 0
      ? article.videoPlatforms.map(getPlatformDisplayName).join(' / ')
      : null;

  return (
    <article className="knowledge-card group relative flex h-full flex-col overflow-hidden rounded-md border border-slate-200 bg-white transition-colors duration-200 hover:border-[#124E40] focus-within:border-[#124E40] focus-within:ring-2 focus-within:ring-[#124E40]/20">
      {/* Full-bleed landscape 16:10 technical cover for fast scanning across dense grids */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-[#0E1716]">
        <div className="transition-transform duration-200 group-hover:scale-[1.02]">
          <TechnicalCover
            article={article}
            lang={lang}
            aspectRatio="16:10"
          />
        </div>

        {/* Crisp centered play affordance without blocking blueprint details */}
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#55E6C1]/85 bg-[#0E1716]/80 text-[#55E6C1] shadow-sm transition-colors duration-200 group-hover:bg-[#124E40] group-hover:text-white">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </span>

        {/* Duration rendered ONLY when verified */}
        {article.videoDurationLabel && (
          <span className="knowledge-mono pointer-events-none absolute bottom-2 right-2 rounded-sm bg-[#0E1716]/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#55E6C1]">
            {article.videoDurationLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {/* Unboxed editorial metadata line */}
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] leading-tight">
          <span className="font-semibold uppercase tracking-wide text-[#087F65]">
            {article.categoryLabel}
          </span>
          {platformSummary && (
            <>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-medium text-slate-500">{platformSummary}</span>
            </>
          )}
        </div>

        <h2 className="text-[15px] font-bold leading-snug text-[#101B1A] transition-colors group-hover:text-[#124E40]">
          <a
            href={article.href}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {article.title}
          </a>
        </h2>

        <p className="mb-4 mt-2 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px]">
          <span className="knowledge-mono inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{readingLabel}</span>
          </span>

          <span className="inline-flex items-center gap-1 font-semibold text-[#124E40] transition-colors group-hover:text-[#087F65]">
            <span>{watchLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
