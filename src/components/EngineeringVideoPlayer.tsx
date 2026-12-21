import React, { useMemo, useState } from 'react';
import { ExternalLink, FileText, Play } from 'lucide-react';
import type { KnowledgeVideoMetadata, Lang, VideoPlatformKey } from '../knowledge/types';
import {
  formatIsoDuration,
  getPlatformDisplayName,
  getProviderDisplayName,
  getProviderWatchLabel,
  isSafeLocalAssetPath,
  resolveCanonicalVideoUrl,
  selectPrimaryVideoSource,
  validateVideoSource,
} from '../knowledge/video';

export interface EngineeringVideoPlayerProps {
  video: KnowledgeVideoMetadata;
  lang: Lang;
  className?: string;
}

function PlatformIcon({ platform }: { platform: VideoPlatformKey }) {
  if (platform === 'youtube') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    );
  }
  if (platform === 'tiktok') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.8a4.84 4.84 0 0 1-1-.11Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function getPlatformAccentClass(platform: VideoPlatformKey): string {
  switch (platform) {
    case 'youtube':
      return 'text-[#C81010]';
    case 'tiktok':
      return 'text-[#101B1A]';
    case 'facebook':
      return 'text-[#1877F2]';
  }
}

export default function EngineeringVideoPlayer({
  video,
  lang,
  className = '',
}: EngineeringVideoPlayerProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Deterministic priority: YouTube > TikTok > Facebook
  const selection = useMemo(
    () => selectPrimaryVideoSource(video.platforms),
    [video.platforms]
  );

  const effectiveVideo = useMemo<KnowledgeVideoMetadata>(() => {
    if (selection.primaryProvider && selection.primaryUrl) {
      return {
        ...video,
        provider: selection.primaryProvider,
        videoId: selection.primaryVideoId ?? undefined,
        originalUrl: selection.primaryUrl,
      };
    }
    return video;
  }, [video, selection]);

  const validated = useMemo(() => validateVideoSource(effectiveVideo), [effectiveVideo]);
  const providerName = getProviderDisplayName(effectiveVideo.provider);
  const watchLabel = getProviderWatchLabel(effectiveVideo.provider, lang);
  const durationLabel = formatIsoDuration(effectiveVideo.duration);
  const isVertical = effectiveVideo.aspectRatio === '9:16';

  // Prefer locally hosted authorized thumbnails before click to avoid pre-consent
  // third-party requests or tracking pings.
  const preClickLocalThumb = isSafeLocalAssetPath(effectiveVideo.thumbnailUrl)
    ? effectiveVideo.thumbnailUrl
    : null;

  const title = effectiveVideo.videoTitle[lang];
  const transcript = effectiveVideo.transcript?.[lang]?.trim();

  const frameWrapperClass = isVertical
    ? 'mx-auto w-full max-w-[340px] aspect-[9/16]'
    : 'w-full aspect-video';

  // Deduplicated validated platform links in deterministic YouTube -> TikTok -> Facebook order
  const platformLinks = useMemo(() => {
    const map = new Map<VideoPlatformKey, string>();
    for (const item of selection.availableLinks) {
      map.set(item.platform, item.url);
    }
    if (map.size === 0 && validated.safeOriginalUrl) {
      if (effectiveVideo.provider === 'youtube' || effectiveVideo.provider === 'youtube_shorts') {
        map.set('youtube', validated.safeOriginalUrl);
      } else if (effectiveVideo.provider === 'tiktok') {
        map.set('tiktok', validated.safeOriginalUrl);
      } else if (
        effectiveVideo.provider === 'facebook_video' ||
        effectiveVideo.provider === 'facebook_reels'
      ) {
        map.set('facebook', validated.safeOriginalUrl);
      }
    }
    if (video.relatedVideoLinks?.length) {
      for (const link of video.relatedVideoLinks) {
        const key: VideoPlatformKey | null =
          link.provider === 'youtube' || link.provider === 'youtube_shorts'
            ? 'youtube'
            : link.provider === 'tiktok'
            ? 'tiktok'
            : link.provider === 'facebook_video' || link.provider === 'facebook_reels'
            ? 'facebook'
            : null;
        if (!key || map.has(key)) continue;
        const resolved = resolveCanonicalVideoUrl(key, link.url);
        if (resolved.isValid && resolved.canonicalUrl) {
          map.set(key, resolved.canonicalUrl);
        }
      }
    }
    const ordered: Array<{ platform: VideoPlatformKey; href: string; label: string }> = [];
    for (const key of ['youtube', 'tiktok', 'facebook'] as VideoPlatformKey[]) {
      const href = map.get(key);
      if (!href) continue;
      ordered.push({ platform: key, href, label: getPlatformDisplayName(key) });
    }
    return ordered;
  }, [selection, validated.safeOriginalUrl, effectiveVideo.provider, video.relatedVideoLinks]);

  const otherPlatformLinks = useMemo(
    () =>
      platformLinks.filter(
        (link) => !selection.primaryPlatform || link.platform !== selection.primaryPlatform
      ),
    [platformLinks, selection.primaryPlatform]
  );

  const linksToDisplay = otherPlatformLinks.length > 0 ? otherPlatformLinks : platformLinks;
  const linksHeading =
    otherPlatformLinks.length > 0
      ? lang === 'vi'
        ? 'Xem trên nền tảng khác'
        : 'Watch on other platforms'
      : lang === 'vi'
      ? 'Xem trên nền tảng gốc'
      : 'Watch on original platform';

  return (
    <figure className={`rounded-md border border-slate-200 bg-white overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F5F8F7] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#101B1A]">
          <span
            className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#124E40] text-white"
            aria-hidden="true"
          >
            <Play className="h-3 w-3 fill-current" />
          </span>
          <span>{lang === 'vi' ? 'Xem video kỹ thuật' : 'Watch Technical Video'}</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-600">
          <span className="rounded border border-[#CBD8D2] bg-white px-2 py-0.5 text-[#124E40]">
            {providerName}
          </span>
          {durationLabel && (
            <span className="knowledge-mono text-slate-600">{durationLabel}</span>
          )}
        </div>
      </div>

      <div className={`bg-[#101B1A] ${isVertical ? 'px-4 py-5' : ''}`}>
        <div className={`relative overflow-hidden bg-[#101B1A] ${frameWrapperClass}`}>
          {!validated.isValid || !validated.canEmbed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-white">
              <p className="text-sm font-semibold">{title}</p>
              <p className="max-w-xs text-xs text-slate-300">
                {lang === 'vi'
                  ? 'Trình phát nhúng hiện không khả dụng. Vui lòng xem trực tiếp trên các nền tảng bên dưới.'
                  : 'Embedded playback is currently unavailable. Please watch directly on the platforms below.'}
              </p>
              {validated.safeOriginalUrl && (
                <a
                  href={validated.safeOriginalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded bg-[#55E6C1] px-4 py-2 text-xs font-bold text-[#101B1A] hover:bg-[#3FD6B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{watchLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          ) : !isLoaded ? (
            <button
              type="button"
              onClick={() => setIsLoaded(true)}
              aria-label={`${lang === 'vi' ? 'Phát video kỹ thuật:' : 'Play technical video:'} ${title} (${providerName})`}
              className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 p-5 text-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#55E6C1]"
            >
              {preClickLocalThumb ? (
                <img
                  src={preClickLocalThumb}
                  alt={title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain bg-[#101B1A] opacity-55 transition-opacity group-hover:opacity-70"
                />
              ) : (
                <svg
                  viewBox="0 0 320 180"
                  className="absolute inset-0 h-full w-full opacity-20"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="vid-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#55E6C1" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="320" height="180" fill="url(#vid-grid)" />
                </svg>
              )}

              <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#55E6C1] bg-[#124E40]/95 text-white transition-transform group-hover:scale-105">
                <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
              </span>
              <span className="relative z-10 max-w-sm text-sm font-bold leading-snug text-white drop-shadow">
                {title}
              </span>
              <span className="relative z-10 rounded bg-[#101B1A]/85 px-2.5 py-1 text-[11px] font-medium text-slate-200">
                {lang === 'vi'
                  ? `Nhấn để tải trình phát từ ${providerName}`
                  : `Click to load ${providerName} player`}
              </span>
            </button>
          ) : validated.safeContentUrl ? (
            <video
              controls
              preload="metadata"
              playsInline
              className="h-full w-full bg-black object-contain"
              aria-label={title}
            >
              <source src={validated.safeContentUrl} type="video/mp4" />
              {effectiveVideo.captions?.map((cap) => (
                <track
                  key={cap.src}
                  kind="captions"
                  src={cap.src}
                  srcLang={cap.lang}
                  label={cap.label}
                />
              ))}
            </video>
          ) : (
            <iframe
              src={validated.safeEmbedUrl!}
              title={title}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>

      <figcaption className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-[#172322]">{title}</span>
          {validated.safeOriginalUrl && (
            <a
              href={validated.safeOriginalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#124E40] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] rounded"
            >
              <span>{watchLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {linksToDisplay.length > 0 && (
          <div className="mt-3 border-t border-slate-100 pt-2.5">
            <p className="mb-2 text-[11px] font-semibold text-slate-500">
              {linksHeading}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {linksToDisplay.map((item) => (
                <a
                  key={item.platform}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${
                    lang === 'vi' ? 'Xem trên' : 'Watch on'
                  } ${item.label}: ${title}`}
                  className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-[#F9FBFA] px-2.5 py-1.5 text-xs font-semibold text-[#172322] transition-colors hover:border-[#124E40] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
                >
                  <span className={getPlatformAccentClass(item.platform)}>
                    <PlatformIcon platform={item.platform} />
                  </span>
                  <span>{item.label}</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </figcaption>

      {transcript && (
        <details className="border-t border-slate-200 bg-[#F9FBFA] px-4 py-3 text-xs text-[#172322]">
          <summary className="flex cursor-pointer items-center gap-1.5 font-semibold text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] rounded">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Nội dung video' : 'Video Transcript'}</span>
          </summary>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-slate-700">
            {transcript}
          </p>
        </details>
      )}
    </figure>
  );
}
