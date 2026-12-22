import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertCircle, ExternalLink, FileText, Play, RotateCcw } from 'lucide-react';
import type {
  KnowledgeCategoryId,
  KnowledgeVideoMetadata,
  Lang,
  VideoPlatformKey,
  VideoProvider,
} from '../knowledge/types';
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
import TechnicalCover from './TechnicalCover';

export interface EngineeringVideoPlayerProps {
  video: KnowledgeVideoMetadata;
  lang: Lang;
  className?: string;
  coverArticle?: {
    slug: string;
    title: string;
    category: KnowledgeCategoryId;
    categoryLabel: string;
  };
}

type EmbedLoadStatus = 'idle' | 'loading' | 'loaded' | 'slow' | 'error';

const IFRAME_SLOW_TIMEOUT_MS = 9000;

interface PlayablePlatformSource {
  platform: VideoPlatformKey;
  provider: VideoProvider;
  url: string;
  videoId: string | null;
  label: string;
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

function mapProviderToPlatform(provider: VideoProvider): VideoPlatformKey | null {
  if (provider === 'youtube' || provider === 'youtube_shorts') return 'youtube';
  if (provider === 'tiktok') return 'tiktok';
  if (provider === 'facebook_video' || provider === 'facebook_reels') return 'facebook';
  return null;
}

export default function EngineeringVideoPlayer({
  video,
  lang,
  className = '',
  coverArticle,
}: EngineeringVideoPlayerProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridPatternId = `vid-grid-${uid}`;

  // Deterministic priority: YouTube > TikTok > Facebook
  const selection = useMemo(
    () => selectPrimaryVideoSource(video.platforms),
    [video.platforms]
  );

  // Deduplicated playable platform sources in canonical priority order
  const playablePlatforms = useMemo<PlayablePlatformSource[]>(() => {
    const map = new Map<VideoPlatformKey, PlayablePlatformSource>();
    for (const item of selection.availableLinks) {
      map.set(item.platform, {
        platform: item.platform,
        provider: item.provider,
        url: item.url,
        videoId: item.videoId,
        label: getPlatformDisplayName(item.platform),
      });
    }
    if (map.size === 0) {
      const baseKey = mapProviderToPlatform(video.provider);
      if (baseKey) {
        const baseValidated = validateVideoSource(video);
        if (baseValidated.isValid && baseValidated.safeOriginalUrl) {
          map.set(baseKey, {
            platform: baseKey,
            provider: video.provider,
            url: baseValidated.safeOriginalUrl,
            videoId: baseValidated.resolvedVideoId,
            label: getPlatformDisplayName(baseKey),
          });
        }
      }
    }
    if (video.relatedVideoLinks?.length) {
      for (const link of video.relatedVideoLinks) {
        const key = mapProviderToPlatform(link.provider);
        if (!key || map.has(key)) continue;
        const resolved = resolveCanonicalVideoUrl(key, link.url);
        if (resolved.isValid && resolved.canonicalUrl) {
          map.set(key, {
            platform: key,
            provider: resolved.provider,
            url: resolved.canonicalUrl,
            videoId: resolved.videoId,
            label: getPlatformDisplayName(key),
          });
        }
      }
    }
    const ordered: PlayablePlatformSource[] = [];
    for (const key of ['youtube', 'tiktok', 'facebook'] as VideoPlatformKey[]) {
      const item = map.get(key);
      if (item) ordered.push(item);
    }
    return ordered;
  }, [selection.availableLinks, video]);

  const defaultPlatform =
    selection.primaryPlatform ?? playablePlatforms[0]?.platform ?? null;

  const [selectedPlatform, setSelectedPlatform] = useState<VideoPlatformKey | null>(
    defaultPlatform
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [embedStatus, setEmbedStatus] = useState<EmbedLoadStatus>('idle');
  const [reloadNonce, setReloadNonce] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  // Sync default platform if video prop changes across routes
  useEffect(() => {
    setSelectedPlatform(defaultPlatform);
    setIsLoaded(false);
    setEmbedStatus('idle');
    setReloadNonce(0);
  }, [video.topicId, defaultPlatform]);

  const activeSource = useMemo(
    () =>
      playablePlatforms.find((p) => p.platform === selectedPlatform) ??
      playablePlatforms[0] ??
      null,
    [playablePlatforms, selectedPlatform]
  );

  const effectiveVideo = useMemo<KnowledgeVideoMetadata>(() => {
    if (activeSource) {
      return {
        ...video,
        provider: activeSource.provider,
        videoId: activeSource.videoId ?? undefined,
        originalUrl: activeSource.url,
      };
    }
    if (selection.primaryProvider && selection.primaryUrl) {
      return {
        ...video,
        provider: selection.primaryProvider,
        videoId: selection.primaryVideoId ?? undefined,
        originalUrl: selection.primaryUrl,
      };
    }
    return video;
  }, [video, activeSource, selection]);

  const validated = useMemo(() => validateVideoSource(effectiveVideo), [effectiveVideo]);
  const providerName = getProviderDisplayName(effectiveVideo.provider);
  const watchLabel = getProviderWatchLabel(effectiveVideo.provider, lang);
  const durationLabel = formatIsoDuration(effectiveVideo.duration);
  const isVertical = effectiveVideo.aspectRatio === '9:16';

  // Detect stalled third-party embeds (corporate firewalls, blockers, or X-Frame denials)
  useEffect(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (!isLoaded || !validated.canEmbed || validated.safeContentUrl || embedStatus !== 'loading') {
      return;
    }
    timeoutRef.current = window.setTimeout(() => {
      setEmbedStatus((prev) => (prev === 'loading' ? 'slow' : prev));
    }, IFRAME_SLOW_TIMEOUT_MS);

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isLoaded, validated.canEmbed, validated.safeContentUrl, embedStatus, reloadNonce]);

  const handlePlay = () => {
    setIsLoaded(true);
    setEmbedStatus(validated.safeContentUrl ? 'loaded' : 'loading');
  };

  const handleSwitchPlatform = (platform: VideoPlatformKey) => {
    if (platform === activeSource?.platform) return;
    setSelectedPlatform(platform);
    if (isLoaded) {
      setEmbedStatus('loading');
      setReloadNonce((n) => n + 1);
    } else {
      setEmbedStatus('idle');
    }
  };

  const handleRetryEmbed = () => {
    setEmbedStatus('loading');
    setReloadNonce((n) => n + 1);
  };

  // Prefer locally hosted authorized thumbnails before click to avoid pre-consent
  // third-party requests or tracking pings.
  const preClickLocalThumb = isSafeLocalAssetPath(effectiveVideo.thumbnailUrl)
    ? effectiveVideo.thumbnailUrl
    : null;

  const title = effectiveVideo.videoTitle[lang];
  const transcript = effectiveVideo.transcript?.[lang]?.trim();

  const frameWrapperClass = isVertical
    ? 'mx-auto w-full max-w-[356px] aspect-[9/16]'
    : 'w-full aspect-video';

  const alternatePlayable = playablePlatforms.filter(
    (item) => !activeSource || item.platform !== activeSource.platform
  );

  const otherPlatformLinks = playablePlatforms.filter(
    (item) => !activeSource || item.platform !== activeSource.platform
  );
  const linksToDisplay = otherPlatformLinks.length > 0 ? otherPlatformLinks : playablePlatforms;
  const linksHeading =
    otherPlatformLinks.length > 0
      ? lang === 'vi'
        ? 'Xem trên nền tảng khác'
        : 'Watch on other platforms'
      : lang === 'vi'
      ? 'Xem trên nền tảng gốc'
      : 'Watch on original platform';

  const hasSwitcher = playablePlatforms.length >= 2;
  const showSlowHint =
    isLoaded && !validated.safeContentUrl && (embedStatus === 'slow' || embedStatus === 'error');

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

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-600">
          {hasSwitcher ? (
            <div
              role="group"
              aria-label={lang === 'vi' ? 'Chọn nền tảng phát video' : 'Select video platform'}
              className="inline-flex items-center rounded border border-[#CBD8D2] bg-white p-0.5"
            >
              {playablePlatforms.map((item) => {
                const isActive = item.platform === activeSource?.platform;
                return (
                  <button
                    key={item.platform}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSwitchPlatform(item.platform)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-sm px-2 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40] ${
                      isActive
                        ? 'bg-[#124E40] text-white'
                        : 'text-slate-600 hover:bg-[#F5F8F7] hover:text-[#101B1A]'
                    }`}
                  >
                    <PlatformIcon platform={item.platform} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="font-semibold text-[#124E40]">
              {providerName}
            </span>
          )}
          {durationLabel && (
            <span className="knowledge-mono text-slate-600">{durationLabel}</span>
          )}
        </div>
      </div>

      <div className={`bg-[#101B1A] ${isVertical ? 'px-4 py-5' : ''}`}>
        <div className={`relative overflow-hidden bg-[#101B1A] ${frameWrapperClass}`}>
          {!validated.isValid || !validated.canEmbed || (validated.safeContentUrl && embedStatus === 'error') ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-white">
              <AlertCircle className="h-7 w-7 text-[#55E6C1]" aria-hidden="true" />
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
              {alternatePlayable.length > 0 && (
                <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                  {alternatePlayable.map((alt) => (
                    <button
                      key={alt.platform}
                      type="button"
                      onClick={() => handleSwitchPlatform(alt.platform)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-500 bg-slate-800 px-3 py-1.5 text-[11px] font-semibold text-white hover:border-[#55E6C1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55E6C1]"
                    >
                      <span>
                        {lang === 'vi' ? `Thử phát trên ${alt.label}` : `Try ${alt.label}`}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : !isLoaded ? (
            <button
              type="button"
              onClick={handlePlay}
              aria-label={`${lang === 'vi' ? 'Phát video kỹ thuật:' : 'Play technical video:'} ${title} (${providerName})`}
              className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 p-5 text-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#55E6C1]"
            >
              {preClickLocalThumb ? (
                <img
                  src={preClickLocalThumb}
                  alt={title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full bg-[#101B1A] object-contain opacity-65 transition-opacity group-hover:opacity-80"
                />
              ) : coverArticle ? (
                <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-85 transition-opacity group-hover:opacity-95">
                  <TechnicalCover
                    article={coverArticle}
                    lang={lang}
                    aspectRatio={isVertical ? '9:16' : '16:9'}
                    className="h-full w-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1615]/85 via-[#0D1615]/35 to-[#0D1615]/30" />
                </div>
              ) : (
                <svg
                  viewBox="0 0 320 180"
                  className="absolute inset-0 h-full w-full opacity-20"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id={gridPatternId}
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#55E6C1"
                        strokeWidth="0.6"
                      />
                    </pattern>
                  </defs>
                  <rect width="320" height="180" fill={`url(#${gridPatternId})`} />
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
              key={`video-${reloadNonce}`}
              controls
              preload="metadata"
              playsInline
              onLoadedData={() => setEmbedStatus('loaded')}
              onError={() => setEmbedStatus('error')}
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
              key={`${activeSource?.platform ?? effectiveVideo.provider}-${reloadNonce}`}
              src={validated.safeEmbedUrl!}
              title={title}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              onLoad={() => setEmbedStatus('loaded')}
              onError={() => setEmbedStatus('error')}
            />
          )}
        </div>
      </div>

      {/* Non-blocking timeout / failure fallback bar */}
      {showSlowHint && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 border-t border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <p className="leading-snug">
              {embedStatus === 'error'
                ? lang === 'vi'
                  ? `Không thể tải trình phát ${providerName} trên mạng hoặc trình duyệt này.`
                  : `Unable to load the ${providerName} player on this network or browser.`
                : lang === 'vi'
                ? `Trình phát ${providerName} phản hồi chậm hoặc bị chặn nhúng.`
                : `The ${providerName} player is taking longer than expected or may be blocked.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRetryEmbed}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-amber-400 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-950 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{lang === 'vi' ? 'Thử lại' : 'Retry'}</span>
            </button>
            {alternatePlayable.map((alt) => (
              <button
                key={alt.platform}
                type="button"
                onClick={() => handleSwitchPlatform(alt.platform)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#124E40] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#124E40] hover:bg-[#E8F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
              >
                <span>{lang === 'vi' ? `Chuyển ${alt.label}` : `Switch to ${alt.label}`}</span>
              </button>
            ))}
            {validated.safeOriginalUrl && (
              <a
                href={validated.safeOriginalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-[#124E40] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0D3A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
              >
                <span>{watchLabel}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}

      <figcaption className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-[#172322]">{title}</span>
          {validated.safeOriginalUrl && (
            <a
              href={validated.safeOriginalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded font-semibold text-[#124E40] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]"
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
                  href={item.url}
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
          <summary className="flex cursor-pointer items-center gap-1.5 rounded font-semibold text-[#124E40] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124E40]">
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
