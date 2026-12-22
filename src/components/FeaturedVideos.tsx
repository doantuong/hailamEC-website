import React, { useMemo, useState } from 'react';
import { ArrowRight, Play, Video } from 'lucide-react';
import { FEATURED_VIDEO_TOPIC_IDS } from '../knowledge/featured-priority';
import {
  getServiceLinkInfo,
  resolveArticleServiceMapping,
} from '../knowledge/service-mapping';
import { getPlatformDisplayName } from '../knowledge/video';
import type { KnowledgeArticleCardData, Lang } from '../knowledge/types';
import TechnicalCover from './TechnicalCover';

export interface FeaturedVideosProps {
  videos: readonly KnowledgeArticleCardData[];
  lang: Lang;
}

export default function FeaturedVideos({ videos, lang }: FeaturedVideosProps) {
  const candidates = useMemo(() => {
    if (videos.length === 0) return [];
    const priorityMap = new Map<string, number>();
    FEATURED_VIDEO_TOPIC_IDS.forEach((id, idx) => priorityMap.set(id, idx));

    const sorted = [...videos].sort((a, b) => {
      const pa = a.topicId && priorityMap.has(a.topicId) ? priorityMap.get(a.topicId)! : 9999;
      const pb = b.topicId && priorityMap.has(b.topicId) ? priorityMap.get(b.topicId)! : 9999;
      if (pa !== pb) return pa - pb;
      const platDiff = (b.videoPlatforms?.length ?? 0) - (a.videoPlatforms?.length ?? 0);
      if (platDiff !== 0) return platDiff;
      return a.title.localeCompare(b.title);
    });

    return sorted.slice(0, 5);
  }, [videos]);

  const [activeIndex, setActiveIndex] = useState(0);

  if (candidates.length === 0) return null;

  const active = candidates[activeIndex] ?? candidates[0];
  const serviceMapping = resolveArticleServiceMapping({
    topicId: active.topicId,
    category: active.category,
  });
  const serviceLink = getServiceLinkInfo(serviceMapping.primaryService, lang);
  const platformSummary =
    active.videoPlatforms && active.videoPlatforms.length > 0
      ? active.videoPlatforms.map(getPlatformDisplayName).join(' / ')
      : null;

  const copy =
    lang === 'vi'
      ? {
          eyebrow: 'CHỌN LỌC KỸ THUẬT',
          heading: 'Video kỹ thuật nổi bật',
          watchCta: 'Xem video & hướng dẫn',
          listHeading: 'Chủ đề tiêu biểu',
          servicePrefix: 'Dịch vụ liên quan',
        }
      : {
          eyebrow: 'FEATURED SELECTION',
          heading: 'Featured Engineering Videos',
          watchCta: 'Watch video & guide',
          listHeading: 'Featured topics',
          servicePrefix: 'Related service',
        };

  return (
    <section
      aria-labelledby="featured-videos-heading"
      className="overflow-hidden rounded-md border border-[#1E3F38] bg-[#0F2420] text-[#F5F8F7]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3F38] px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2">
          <Video className="h-4 w-4 text-[#55E6C1]" aria-hidden="true" />
          <h2 id="featured-videos-heading" className="text-base font-bold tracking-tight text-white sm:text-lg">
            {copy.heading}
          </h2>
        </div>
        <span className="knowledge-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8AD9CA]">
          {copy.eyebrow}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Dominant spotlight panel */}
        <div className="p-5 sm:p-6 lg:col-span-8 lg:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-6">
            <a
              href={active.href}
              aria-label={active.title}
              className="group relative block w-full shrink-0 overflow-hidden rounded border border-[#2D5F53] bg-[#0D1A18] md:w-[300px] lg:w-[340px] xl:w-[380px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55E6C1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2420]"
            >
              <div className="transition-transform duration-200 group-hover:scale-[1.02]">
                <TechnicalCover
                  article={active}
                  lang={lang}
                  aspectRatio="16:10"
                />
              </div>
              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#55E6C1] bg-[#0D1A18]/80 text-[#55E6C1] transition-colors duration-200 group-hover:bg-[#124E40] group-hover:text-white">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </span>
              {active.videoDurationLabel && (
                <span className="knowledge-mono pointer-events-none absolute bottom-2 right-2 rounded-sm bg-[#0D1A18]/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#55E6C1]">
                  {active.videoDurationLabel}
                </span>
              )}
            </a>

            <div className="flex min-w-0 flex-1 flex-col space-y-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-tight">
                <span className="font-semibold uppercase tracking-wide text-[#55E6C1]">
                  {active.categoryLabel}
                </span>
                {platformSummary && (
                  <>
                    <span className="text-[#4B796F]" aria-hidden="true">·</span>
                    <span className="font-medium text-[#CBE4DD]">{platformSummary}</span>
                  </>
                )}
              </div>

              <h3 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                <a
                  href={active.href}
                  className="rounded hover:text-[#55E6C1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55E6C1]"
                >
                  {active.title}
                </a>
              </h3>

              <p className="line-clamp-3 text-sm leading-relaxed text-[#CFE0DC]">
                {active.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                <a
                  href={active.href}
                  className="knowledge-interactive inline-flex min-h-[42px] items-center gap-2 rounded bg-[#55E6C1] px-4 py-2 text-xs font-bold text-[#0E1716] transition-colors hover:bg-[#7DE2D1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2420] sm:text-sm"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{copy.watchCta}</span>
                </a>

                {serviceLink && (
                  <a
                    href={serviceLink.href}
                    className="knowledge-interactive inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBE4DD] underline-offset-4 transition-colors hover:text-[#55E6C1] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55E6C1]"
                  >
                    <span>{serviceLink.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean hairline-separated compact queue */}
        {candidates.length > 1 && (
          <div className="border-t border-[#1E3F38] bg-[#0C1D1A]/60 lg:col-span-4 lg:border-l lg:border-t-0">
            <div className="border-b border-[#1E3F38] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#8AD9CA]">
              {copy.listHeading}
            </div>
            <ul className="divide-y divide-[#1B3832]">
              {candidates.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveIndex(idx)}
                      className={`knowledge-interactive flex w-full cursor-pointer items-start gap-3 px-5 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#55E6C1] ${
                        isSelected
                          ? 'bg-[#15362F] text-white'
                          : 'text-[#D6E6E2] hover:bg-[#132C27]'
                      }`}
                    >
                      <span
                        className={`knowledge-mono mt-0.5 text-[11px] font-bold ${
                          isSelected ? 'text-[#55E6C1]' : 'text-[#6FA195]'
                        }`}
                        aria-hidden="true"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 block text-[13px] font-semibold leading-snug">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[11px] text-[#8AB3A9]">
                          {item.categoryLabel}
                          {item.videoPlatforms && item.videoPlatforms.length > 0
                            ? ` · ${item.videoPlatforms.map(getPlatformDisplayName).join(' / ')}`
                            : ''}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
