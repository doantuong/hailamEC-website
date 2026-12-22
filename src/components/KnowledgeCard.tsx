import React, { useId } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import type { KnowledgeArticleCardData, KnowledgeCategoryId, Lang } from '../knowledge/types';
import VideoCard from './VideoCard';

function CategorySchematic({ category }: { category: KnowledgeCategoryId }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `kh-grid-${category}-${uid}`;

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-[#EFF4F2]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={gridId}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#D5E2DC"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="320" height="200" fill={`url(#${gridId})`} />

        <path
          d="M12 20 V12 H20 M308 20 V12 H300 M12 180 V188 H20 M308 180 V188 H300"
          stroke="#9DB8AC"
          strokeWidth="1.2"
        />

        {category === 'industrial-electrical' && (
          <g stroke="#124E40" strokeWidth="1.7" transform="translate(0, 32)">
            <line x1="28" y1="22" x2="292" y2="22" stroke="#101B1A" strokeWidth="2.8" />
            <line x1="28" y1="32" x2="292" y2="32" stroke="#124E40" strokeWidth="1.8" />
            <rect x="52" y="54" width="60" height="54" rx="2" fill="#FFFFFF" />
            <line x1="82" y1="22" x2="82" y2="54" />
            <path d="M72 74 H92 M72 88 H92" />
            <rect x="130" y="54" width="60" height="54" rx="2" fill="#FFFFFF" />
            <line x1="160" y1="32" x2="160" y2="54" />
            <circle cx="160" cy="81" r="12" fill="#E3F2EC" />
            <rect x="208" y="54" width="60" height="54" rx="2" fill="#FFFFFF" />
            <line x1="238" y1="22" x2="238" y2="54" />
            <path d="M226 81 L234 71 L242 91 L250 81" stroke="#087F65" />
            <circle cx="82" cy="22" r="3" fill="#55E6C1" stroke="#101B1A" />
            <circle cx="160" cy="32" r="3" fill="#55E6C1" stroke="#101B1A" />
            <circle cx="238" cy="22" r="3" fill="#55E6C1" stroke="#101B1A" />
          </g>
        )}

        {category === 'plc-scada' && (
          <g stroke="#124E40" strokeWidth="1.5" transform="translate(0, 38)">
            <rect x="26" y="28" width="268" height="72" rx="3" fill="#FFFFFF" stroke="#101B1A" />
            <rect x="38" y="40" width="40" height="48" rx="1.5" fill="#101B1A" stroke="#101B1A" />
            <rect x="86" y="40" width="46" height="48" rx="1.5" fill="#124E40" />
            <rect x="140" y="40" width="32" height="48" rx="1.5" fill="#E6F2ED" />
            <rect x="178" y="40" width="32" height="48" rx="1.5" fill="#E6F2ED" />
            <rect x="216" y="40" width="32" height="48" rx="1.5" fill="#E6F2ED" />
            <rect x="254" y="40" width="28" height="48" rx="1.5" fill="#F5F8F7" />
            <circle cx="58" cy="52" r="2.8" fill="#55E6C1" stroke="none" />
            <circle cx="98" cy="52" r="2.2" fill="#55E6C1" stroke="none" />
            <circle cx="109" cy="52" r="2.2" fill="#55E6C1" stroke="none" />
            <circle cx="120" cy="52" r="2.2" fill="#FFFFFF" stroke="none" />
            {[140, 178, 216].map((x) => (
              <g key={x}>
                <line x1={x + 8} y1="54" x2={x + 24} y2="54" />
                <line x1={x + 8} y1="64" x2={x + 24} y2="64" />
                <line x1={x + 8} y1="74" x2={x + 24} y2="74" />
              </g>
            ))}
            <path d="M98 14 H228" stroke="#087F65" strokeDasharray="4 3" />
          </g>
        )}

        {category === 'instrumentation' && (
          <g stroke="#124E40" strokeWidth="1.7" transform="translate(0, 42)">
            <circle cx="66" cy="56" r="26" fill="#FFFFFF" stroke="#101B1A" />
            <line x1="44" y1="56" x2="88" y2="56" />
            <line x1="92" y1="46" x2="226" y2="46" />
            <line x1="92" y1="66" x2="226" y2="66" />
            <rect x="226" y="30" width="62" height="52" rx="2" fill="#FFFFFF" stroke="#101B1A" />
            <path d="M126 46 L142 30 L158 62 L174 36 L190 46" stroke="#087F65" />
            <circle cx="257" cy="56" r="8" fill="#55E6C1" stroke="#124E40" />
          </g>
        )}

        {category === 'industrial-automation' && (
          <g stroke="#124E40" strokeWidth="1.7" transform="translate(0, 42)">
            <rect x="30" y="34" width="62" height="44" rx="2" fill="#FFFFFF" />
            <rect x="129" y="34" width="62" height="44" rx="2" fill="#124E40" />
            <rect x="228" y="34" width="62" height="44" rx="2" fill="#FFFFFF" />
            <line x1="92" y1="56" x2="129" y2="56" stroke="#101B1A" />
            <line x1="191" y1="56" x2="228" y2="56" stroke="#101B1A" />
            <path d="M259 78 V98 H61 V78" stroke="#087F65" strokeDasharray="4 3" />
          </g>
        )}

        {category === 'environmental-monitoring' && (
          <g stroke="#124E40" strokeWidth="1.7" transform="translate(0, 40)">
            <rect x="44" y="18" width="28" height="82" fill="#FFFFFF" stroke="#101B1A" />
            <path d="M72 48 H118" />
            <rect x="118" y="32" width="80" height="50" rx="2" fill="#FFFFFF" />
            <path d="M130 66 L146 50 L158 60 L172 42 L186 56" stroke="#087F65" />
            <path d="M198 57 H244" strokeDasharray="4 3" />
            <circle cx="262" cy="57" r="18" fill="#E3F2EC" />
          </g>
        )}

        {category === 'energy-efficiency' && (
          <g stroke="#124E40" strokeWidth="1.7" transform="translate(0, 44)">
            <line x1="36" y1="92" x2="284" y2="92" stroke="#101B1A" />
            <rect x="62" y="54" width="30" height="38" fill="#CBD8D2" />
            <rect x="110" y="34" width="30" height="58" fill="#124E40" />
            <rect x="158" y="44" width="30" height="48" fill="#087F65" />
            <rect x="206" y="24" width="30" height="68" fill="#55E6C1" stroke="#124E40" />
            <rect x="252" y="60" width="20" height="32" fill="#FFFFFF" />
          </g>
        )}

        {category === 'engineering-practice' && (
          <g stroke="#124E40" strokeWidth="1.5" transform="translate(0, 38)">
            <rect x="46" y="20" width="228" height="82" rx="2" fill="#FFFFFF" stroke="#101B1A" />
            <line x1="46" y1="76" x2="274" y2="76" />
            <line x1="186" y1="76" x2="186" y2="102" />
            <line x1="68" y1="38" x2="206" y2="38" />
            <line x1="68" y1="52" x2="164" y2="52" />
            <rect x="220" y="34" width="34" height="28" fill="#E3F2EC" />
          </g>
        )}

        <line x1="18" y1="174" x2="302" y2="174" stroke="#C5D5CD" strokeWidth="0.9" />
        <text
          x="18"
          y="188"
          fill="#124E40"
          fontSize="7.4"
          fontFamily="monospace"
          fontWeight="600"
          letterSpacing="0.8"
        >
          HAILAM E&amp;C · TECHNICAL GUIDE
        </text>
      </svg>
    </div>
  );
}

export interface KnowledgeCardProps {
  article: KnowledgeArticleCardData;
  lang: Lang;
}

export default function KnowledgeCard({ article, lang }: KnowledgeCardProps) {
  if (article.hasVideo) {
    return <VideoCard article={article} lang={lang} />;
  }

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

  const sourceLabel = article.isExternalAnchor
    ? lang === 'vi'
      ? 'Tổng quan'
      : 'Overview'
    : null;

  return (
    <article className="knowledge-card group relative flex h-full flex-col overflow-hidden rounded-md border border-slate-200 bg-white transition-colors duration-200 hover:border-[#124E40] focus-within:border-[#124E40] focus-within:ring-2 focus-within:ring-[#124E40]/20">
      <div className="relative overflow-hidden">
        {article.image ? (
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-[#EFF4F2]">
            <img
              src={article.image.src}
              alt={article.image.alt}
              width={article.image.width}
              height={article.image.height}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <CategorySchematic category={article.category} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] leading-tight">
          <span className="font-semibold uppercase tracking-wide text-[#087F65]">
            {article.categoryLabel}
          </span>
          {sourceLabel && (
            <>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-medium text-slate-500">{sourceLabel}</span>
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
            <span>{actionLabel}</span>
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
