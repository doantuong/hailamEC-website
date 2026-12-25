import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProjectCaseStudy } from '../src/components/projects/ProjectCaseStudy';
import { ProjectHub } from '../src/components/projects/ProjectHub';
import type { KnowledgeArticle } from '../src/knowledge/types';
import { createNodeMediaInspector } from '../src/projects/media-inspection.node';
import { PROJECT_RECORDS } from '../src/projects/project-data';
import {
  TEAM_EXPERIENCE_DISCLOSURES,
  buildProjectCaseStudyBySlug,
  buildProjectPortfolioCollection,
  isValidProjectSlug,
  type PublicProjectCaseStudyDetail,
  type PublicProjectPortfolioCollection,
} from '../src/projects/public-view-models';
import { getPublishedProjects } from '../src/projects/registry';
import type {
  MediaFileInspection,
  ProjectLang,
  ProjectRecord,
} from '../src/projects/types';
import { ENABLED_SERVICE_PAGES } from '../src/services/registry';
import type { ServicePageData } from '../src/services/types';

const ROOT = path.resolve(import.meta.dirname, '..');

export const SITE_ORIGIN = 'https://hailamec.com';
export const GENERATED_PROJECT_MARKER = '<!-- hailam-generated:project-page -->';
export const SITEMAP_PROJECTS_START = '<!-- hailam-projects:start -->';
export const SITEMAP_PROJECTS_END = '<!-- hailam-projects:end -->';

const DEFAULT_SCRIPT_SRC = '/src/project-pages-entry.tsx';

export interface ProjectHtmlRenderOptions {
  isPreview?: boolean;
  scriptSrc?: string;
  enabledServices?: readonly ServicePageData[];
  /** Include Projects navigation link in header/footer when portfolio exists. */
  hasPortfolioLink?: boolean;
  /** Optional relative CSS/image asset overrides when needed by isolated preview builds. */
  ogImageOverride?: string;
}

export interface ProjectGenerationOptions {
  rootDir?: string;
  publicDir?: string;
  inspectMediaFile?: (localPath: string) => MediaFileInspection;
  publishedArticlesPool?: readonly KnowledgeArticle[];
  isPreview?: boolean;
  skipSitemap?: boolean;
  scriptSrc?: string;
  enabledServices?: readonly ServicePageData[];
}

export interface ProjectGenerationResult {
  publishedSlugs: string[];
  hubPagesGenerated: number;
  detailPagesGenerated: number;
  totalGenerated: number;
  removed: string[];
  sitemapUpdated: boolean;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Safely serializes JSON-LD inside a <script type="application/ld+json"> tag.
 * Escapes "<" to "\u003c" and line/paragraph separators so "</script>" can never
 * break out of the script element.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data, null, 2)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function assertSafeProjectSlug(slug: string): void {
  if (
    !isValidProjectSlug(slug) ||
    slug.includes('..') ||
    slug.includes('/') ||
    slug.includes('\\') ||
    slug.includes('\0')
  ) {
    throw new Error(`Unsafe or invalid project slug "${String(slug)}".`);
  }
}

function buildPreviewBanner(lang: ProjectLang): string {
  const badge = lang === 'vi' ? 'BẢN XEM TRƯỚC NỘI BỘ' : 'INTERNAL PREVIEW';
  const note =
    lang === 'vi'
      ? 'DỮ LIỆU MÔ PHỎNG — KHÔNG ĐƯỢC XUẤT BẢN'
      : 'SYNTHETIC DATA — NOT FOR PUBLICATION';

  return `<div role="region" aria-label="${escapeHtml(badge)}" data-hl-preview-banner="true" class="bg-amber-950 text-amber-100 border-b border-amber-500/50 print:hidden">
      <div class="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-semibold tracking-wide">
        <span class="uppercase tracking-wider text-amber-300">${escapeHtml(badge)}</span>
        <span aria-hidden="true" class="text-amber-500">&bull;</span>
        <span>${escapeHtml(note)}</span>
      </div>
    </div>`;
}

function buildHeader(
  lang: ProjectLang,
  peerHref: string,
  enabledServices: readonly ServicePageData[],
  hasPortfolioLink: boolean,
  isDetailPage: boolean
): string {
  const homeHref = `/${lang}/`;
  const servicesHref = `/${lang}/#services`;
  const projectsHref = `/${lang}/projects/`;
  const knowledgeHref = `/${lang}/knowledge/`;
  const toolsHref = `/${lang}/tools/`;
  const quoteHref = `/${lang}/?service=instrumentation-control&intent=consultation#contact`;
  const projectsLabel = lang === 'vi' ? 'Dự án' : 'Projects';

  const mobileServiceLinks = enabledServices
    .map(
      (svc) =>
        `<a href="/${lang}/${svc.routeBase}/" class="px-5 py-2 text-xs text-slate-300 hover:bg-[#124E40]/50">${escapeHtml(
          svc.breadcrumbLabel[lang]
        )}</a>`
    )
    .join('\n              ');

  const desktopProjectsLink = hasPortfolioLink
    ? `<a href="${projectsHref}" class="${
        isDetailPage ? 'text-[#55E6C1] hover:text-white' : 'text-[#55E6C1]'
      } transition-colors whitespace-nowrap shrink-0">${projectsLabel}</a>`
    : '';

  const mobileProjectsLink = hasPortfolioLink
    ? `<a href="${projectsHref}" class="px-4 py-2.5 text-[#55E6C1] font-semibold hover:bg-[#124E40]/50">${projectsLabel}</a>`
    : '';

  return `<header class="bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20 print:hidden">
      <div class="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
        <a href="${homeHref}" class="inline-flex items-center gap-2 text-sm sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#55E6C1] transition-colors">
          <img src="/hailam-ec-logo.png" alt="HAILAM E&amp;C Logo" width="40" height="26" class="h-5 sm:h-6 w-auto object-contain" />
          <span>HAILAM E&amp;C</span>
        </a>
        <nav class="hidden lg:flex items-center lg:gap-5 text-sm font-medium text-slate-300" aria-label="${
          lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'
        }">
          <a href="${homeHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'Trang chủ' : 'Home'
          }</a>
          <a href="${servicesHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'Dịch vụ' : 'Services'
          }</a>
          ${desktopProjectsLink}
          <a href="${knowledgeHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'
          }</a>
          <a href="${toolsHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'Công cụ kỹ thuật' : 'Calculators &amp; Tools'
          }</a>
          <a href="${peerHref}" hreflang="${
            lang === 'vi' ? 'en' : 'vi'
          }" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'English' : 'Tiếng Việt'
          }</a>
        </nav>
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a href="${peerHref}" hreflang="${
            lang === 'vi' ? 'en' : 'vi'
          }" class="hidden sm:inline-flex lg:hidden px-2 py-1 text-xs font-semibold text-[#55E6C1] whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'EN' : 'VI'
          }</a>
          <a href="${escapeHtml(
            quoteHref
          )}" class="px-2.5 sm:px-3.5 py-2 min-h-[36px] sm:min-h-[38px] inline-flex items-center text-[11px] sm:text-xs font-semibold text-white bg-[#C81010] hover:bg-[#A30E0E] rounded transition-colors whitespace-nowrap shrink-0">${
            lang === 'vi' ? 'Báo giá' : 'Request Quote'
          }</a>
          <details class="lg:hidden relative">
            <summary aria-label="${
              lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'
            }" class="list-none cursor-pointer inline-flex items-center justify-center w-9 h-9 rounded border border-white/20 text-white hover:border-[#55E6C1]">
              <svg viewBox="0 0 20 20" fill="none" class="w-5 h-5" aria-hidden="true">
                <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
            </summary>
            <nav aria-label="${
              lang === 'vi' ? 'Menu di động' : 'Mobile navigation'
            }" class="absolute right-0 mt-2 w-64 max-h-[80vh] overflow-y-auto rounded-md border border-[#55E6C1]/25 bg-[#101B1A] py-2 shadow-lg z-50 flex flex-col text-sm">
              <a href="${homeHref}" class="px-4 py-2.5 text-slate-200 hover:bg-[#124E40]/50">${
                lang === 'vi' ? 'Trang chủ' : 'Home'
              }</a>
              <a href="${servicesHref}" class="px-4 py-2.5 text-slate-200 hover:bg-[#124E40]/50">${
                lang === 'vi' ? 'Dịch vụ' : 'Services'
              }</a>
              ${mobileServiceLinks}
              ${mobileProjectsLink}
              <a href="${knowledgeHref}" class="px-4 py-2.5 border-t border-white/10 mt-1 text-slate-200 hover:bg-[#124E40]/50">${
                lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'
              }</a>
              <a href="${toolsHref}" class="px-4 py-2.5 text-slate-200 hover:bg-[#124E40]/50">${
                lang === 'vi' ? 'Công cụ kỹ thuật' : 'Calculators &amp; Tools'
              }</a>
              <a href="${peerHref}" hreflang="${
                lang === 'vi' ? 'en' : 'vi'
              }" class="px-4 py-2.5 border-t border-white/10 mt-1 text-[#55E6C1] hover:bg-[#124E40]/50">${
                lang === 'vi' ? 'English' : 'Tiếng Việt'
              }</a>
            </nav>
          </details>
        </div>
      </div>
    </header>`;
}

function buildFooter(
  lang: ProjectLang,
  enabledServices: readonly ServicePageData[],
  hasPortfolioLink: boolean
): string {
  const homeHref = `/${lang}/`;
  const projectsHref = `/${lang}/projects/`;
  const knowledgeHref = `/${lang}/knowledge/`;
  const toolsHref = `/${lang}/tools/`;
  const tagline =
    lang === 'vi'
      ? 'Design &amp; Build – Turnkey Engineering Solutions. Đồng hành cùng sự phát triển bền vững của nền công nghiệp Việt Nam.'
      : "Design &amp; Build – Turnkey Engineering Solutions. Accompanying the sustainable development of Vietnam's industry.";
  const hqAddress =
    lang === 'vi'
      ? 'The Verosa Park, TP. Hồ Chí Minh, Việt Nam.'
      : 'The Verosa Park, Ho Chi Minh City, Vietnam.';
  const branchAddress =
    lang === 'vi'
      ? 'TM1-14 Chế Lan Viên, KĐT Đông Bắc K1, Phường Đông Hải, Khánh Hòa, Việt Nam.'
      : 'TM1-14, Che Lan Vien Street, Dong Bac K1 Urban Area, Dong Hai Ward, Khanh Hoa, Vietnam.';
  const copyright =
    '&copy; 2023 Hải Lam Engineering &amp; Construction. All Rights Reserved.';

  const footerServiceLinks = enabledServices
    .map(
      (svc) =>
        `<li><a href="/${lang}/${svc.routeBase}/" class="hover:text-[#55E6C1]">${escapeHtml(
          svc.breadcrumbLabel[lang]
        )}</a></li>`
    )
    .join('\n              ');

  const footerProjectsItem = hasPortfolioLink
    ? `<li><a href="${projectsHref}" class="text-[#55E6C1] hover:underline">${
        lang === 'vi' ? 'Dự án &amp; Hồ sơ' : 'Project Portfolio'
      }</a></li>`
    : '';

  return `<footer class="border-t border-[#55E6C1]/20 bg-[#101B1A] text-slate-300">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <p class="text-base font-bold text-white">HAILAM E&amp;C</p>
            <p class="mt-2 text-xs leading-relaxed text-slate-300">${tagline}</p>
            <p class="mt-3 text-xs text-slate-400">
              ${lang === 'vi' ? 'Mã số thuế' : 'Tax Code'}: 0319184714
            </p>
            <div class="mt-3 flex flex-wrap gap-3 text-xs">
              <a href="https://www.tiktok.com/@hailam.ec" target="_blank" rel="noopener noreferrer" class="underline hover:text-[#55E6C1]">TikTok</a>
              <a href="https://www.facebook.com/profile.php?id=61580355839912" target="_blank" rel="noopener noreferrer" class="underline hover:text-[#55E6C1]">Facebook</a>
              <a href="https://drive.google.com/file/d/1tGxCq8nfLJ8vESwn0t_jXxg5N6yZVsfG/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="underline hover:text-[#55E6C1]">${
                lang === 'vi' ? 'Hồ sơ năng lực' : 'Company Profile'
              }</a>
            </div>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${
              lang === 'vi' ? 'Dịch vụ kỹ thuật' : 'Engineering Services'
            }</h2>
            <ul class="space-y-2 text-xs">
              ${footerServiceLinks}
            </ul>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${
              lang === 'vi' ? 'Liên kết nhanh' : 'Quick Links'
            }</h2>
            <ul class="space-y-2 text-xs">
              <li><a href="${homeHref}" class="hover:text-[#55E6C1]">${
                lang === 'vi' ? 'Trang chủ' : 'Home'
              }</a></li>
              ${footerProjectsItem}
              <li><a href="${knowledgeHref}" class="hover:text-[#55E6C1]">${
                lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'
              }</a></li>
              <li><a href="${toolsHref}" class="hover:text-[#55E6C1]">${
                lang === 'vi' ? 'Công cụ tính toán' : 'Engineering Calculators'
              }</a></li>
              <li><a href="/${lang}/#contact" class="hover:text-[#55E6C1]">${
                lang === 'vi' ? 'Liên hệ' : 'Contact'
              }</a></li>
            </ul>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${
              lang === 'vi' ? 'Thông tin liên hệ' : 'Contact Information'
            }</h2>
            <ul class="space-y-2 text-xs text-slate-300">
              <li><strong class="text-white">${
                lang === 'vi' ? 'Văn phòng chính:' : 'Head Office:'
              }</strong> ${hqAddress}</li>
              <li><strong class="text-white">${
                lang === 'vi' ? 'Chi nhánh:' : 'Branch Office:'
              }</strong> ${branchAddress}</li>
              <li><strong class="text-white">Hotline:</strong> <a href="tel:+84364518980" class="hover:text-[#55E6C1]">(+84) 364 518 980</a></li>
              <li><strong class="text-white">Email:</strong> <a href="mailto:info@hailamec.com" class="hover:text-[#55E6C1]">info@hailamec.com</a></li>
            </ul>
          </div>
        </div>
        <div class="mt-8 border-t border-slate-700/60 pt-5 text-xs text-slate-400">
          ${copyright}
        </div>
      </div>
    </footer>`;
}

function resolveOgImage(lang: ProjectLang, override?: string): string {
  if (override) return override;
  return lang === 'en' ? `${SITE_ORIGIN}/og-image-en.jpg` : `${SITE_ORIGIN}/og-image.jpg`;
}

function buildHeadHtml(params: {
  lang: ProjectLang;
  title: string;
  description: string;
  canonicalUrl: string;
  viUrl: string;
  enUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Record<string, unknown>;
  isPreview: boolean;
}): string {
  const {
    lang,
    title,
    description,
    canonicalUrl,
    viUrl,
    enUrl,
    ogType,
    ogImage,
    jsonLd,
    isPreview,
  } = params;
  const ogLocale = lang === 'en' ? 'en_US' : 'vi_VN';
  const robotsContent = isPreview ? 'noindex, nofollow' : 'index, follow';

  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="${robotsContent}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="alternate" hreflang="vi" href="${escapeHtml(viUrl)}" />
  <link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${escapeHtml(viUrl)}" />

  <!-- Open Graph / Social Media -->
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="HAILAM E&amp;C" />
  <meta property="og:locale" content="${ogLocale}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${escapeHtml(ogImage)}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImage)}" />

  <!-- Structured Data (Schema.org) -->
  <script type="application/ld+json">
${serializeJsonLd(jsonLd)}
  </script>

  <!-- Google Fonts: Inter & JetBrains Mono (non-render-blocking) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" media="print" onload="this.media='all'">
  <noscript>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap">
  </noscript>
</head>`;
}

export function buildProjectHubPageHtml(
  collection: PublicProjectPortfolioCollection,
  options: ProjectHtmlRenderOptions = {}
): string {
  const lang = collection.lang;
  const isPreview = options.isPreview === true;
  const scriptSrc = options.scriptSrc ?? DEFAULT_SCRIPT_SRC;
  const enabledServices = options.enabledServices ?? ENABLED_SERVICE_PAGES;
  const hasPortfolioLink = options.hasPortfolioLink ?? !collection.isEmpty;

  const viUrl = `${SITE_ORIGIN}${collection.seo.alternatePaths.vi}`;
  const enUrl = `${SITE_ORIGIN}${collection.seo.alternatePaths.en}`;
  const canonicalUrl = `${SITE_ORIGIN}${collection.seo.canonicalPath}`;
  const peerHref = collection.alternatePortfolioHref;
  const ogImage = resolveOgImage(lang, options.ogImageOverride);

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: collection.seo.title,
        description: collection.seo.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#organization` },
        mainEntity: { '@id': `${canonicalUrl}#itemlist` },
      },
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#itemlist`,
        name: collection.seo.title,
        numberOfItems: collection.items.length,
        itemListElement: collection.items.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.title,
          url: `${SITE_ORIGIN}${item.href}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'vi' ? 'Trang chủ' : 'Home',
            item: `${SITE_ORIGIN}/${lang}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: lang === 'vi' ? 'Dự án' : 'Projects',
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  const mainContentHtml = renderToStaticMarkup(
    React.createElement(ProjectHub, { collection })
  );

  const previewAttr = isPreview ? ' data-hl-preview="true"' : '';
  const previewBanner = isPreview ? buildPreviewBanner(lang) : '';

  return `<!DOCTYPE html>
${GENERATED_PROJECT_MARKER}
<html lang="${lang}">
${buildHeadHtml({
  lang,
  title: collection.seo.title,
  description: collection.seo.description,
  canonicalUrl,
  viUrl,
  enUrl,
  ogType: 'website',
  ogImage,
  jsonLd,
  isPreview,
})}
<body${previewAttr} class="bg-[#F5F8F7] text-[#172322]">
  <div class="min-h-screen flex flex-col">
    ${previewBanner}
    ${buildHeader(lang, peerHref, enabledServices, hasPortfolioLink, false)}
    <main class="flex-1">
      ${mainContentHtml}
    </main>
    ${buildFooter(lang, enabledServices, hasPortfolioLink)}
  </div>
  <script type="module" src="${escapeHtml(scriptSrc)}"></script>
</body>
</html>
`;
}

export function buildProjectCaseStudyPageHtml(
  detail: PublicProjectCaseStudyDetail,
  options: ProjectHtmlRenderOptions = {}
): string {
  const lang = detail.lang;
  const isPreview = options.isPreview === true;
  const scriptSrc = options.scriptSrc ?? DEFAULT_SCRIPT_SRC;
  const enabledServices = options.enabledServices ?? ENABLED_SERVICE_PAGES;
  const hasPortfolioLink = options.hasPortfolioLink ?? true;

  const viUrl = `${SITE_ORIGIN}${detail.seo.alternatePaths.vi}`;
  const enUrl = `${SITE_ORIGIN}${detail.seo.alternatePaths.en}`;
  const canonicalUrl = `${SITE_ORIGIN}${detail.seo.canonicalPath}`;
  const portfolioUrl = `${SITE_ORIGIN}/${lang}/projects/`;
  const peerHref = detail.alternateHref;
  const ogImage = resolveOgImage(lang, options.ogImageOverride);

  const isTeamExperience = detail.recordTypePresentation.isTeamExperience;
  const entitySchema: Record<string, unknown> = isTeamExperience
    ? {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#casestudy`,
        headline: detail.title,
        name: detail.title,
        description: detail.seo.description,
        inLanguage: lang,
        url: canonicalUrl,
        about: detail.primaryDisciplineLabel,
        disambiguatingDescription:
          detail.recordTypePresentation.disclosure ?? TEAM_EXPERIENCE_DISCLOSURES[lang],
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      }
    : {
        '@type': 'TechArticle',
        '@id': `${canonicalUrl}#casestudy`,
        headline: detail.title,
        name: detail.title,
        description: detail.seo.description,
        inLanguage: lang,
        url: canonicalUrl,
        about: detail.primaryDisciplineLabel,
        author: { '@id': `${SITE_ORIGIN}/#organization` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      };

  if (detail.coverImage?.src && !detail.coverImage.src.endsWith('.svg')) {
    entitySchema.image = `${SITE_ORIGIN}${detail.coverImage.src}`;
  }

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: detail.seo.title,
        description: detail.seo.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#organization` },
        mainEntity: { '@id': `${canonicalUrl}#casestudy` },
      },
      entitySchema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'vi' ? 'Trang chủ' : 'Home',
            item: `${SITE_ORIGIN}/${lang}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: lang === 'vi' ? 'Dự án' : 'Projects',
            item: portfolioUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: detail.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  const mainContentHtml = renderToStaticMarkup(
    React.createElement(ProjectCaseStudy, { detail, lang })
  );

  const previewAttr = isPreview ? ' data-hl-preview="true"' : '';
  const previewBanner = isPreview ? buildPreviewBanner(lang) : '';

  return `<!DOCTYPE html>
${GENERATED_PROJECT_MARKER}
<html lang="${lang}">
${buildHeadHtml({
  lang,
  title: detail.seo.title,
  description: detail.seo.description,
  canonicalUrl,
  viUrl,
  enUrl,
  ogType: 'article',
  ogImage,
  jsonLd,
  isPreview,
})}
<body${previewAttr} class="bg-[#F5F8F7] text-[#172322]">
  <div class="min-h-screen flex flex-col">
    ${previewBanner}
    ${buildHeader(lang, peerHref, enabledServices, hasPortfolioLink, true)}
    <main class="flex-1">
      ${mainContentHtml}
    </main>
    ${buildFooter(lang, enabledServices, hasPortfolioLink)}
  </div>
  <script type="module" src="${escapeHtml(scriptSrc)}"></script>
</body>
</html>
`;
}

export function validateProjectGenerationPlan(
  records: readonly ProjectRecord[],
  options: Pick<ProjectGenerationOptions, 'inspectMediaFile' | 'publishedArticlesPool'> = {}
): { published: ProjectRecord[]; slugs: string[] } {
  const published = getPublishedProjects(records, {
    inspectMediaFile: options.inspectMediaFile,
    ...(options.publishedArticlesPool
      ? {
          validPublishedArticleSlugs: new Set(
            options.publishedArticlesPool
              .filter((a) => a.publicationStatus === 'published')
              .map((a) => a.slug)
          ),
        }
      : {}),
  });

  const seenSlugs = new Set<string>();
  const slugs: string[] = [];
  for (const record of published) {
    assertSafeProjectSlug(record.slug);
    if (seenSlugs.has(record.slug)) {
      throw new Error(`Slug collision detected during project generation: "${record.slug}".`);
    }
    seenSlugs.add(record.slug);
    slugs.push(record.slug);
  }

  return { published, slugs };
}

function tryRemoveEmptyDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) return;
  try {
    if (fs.readdirSync(dirPath).length === 0) {
      fs.rmdirSync(dirPath);
    }
  } catch {
    // Preserve non-empty directories safely.
  }
}

/**
 * Safely deletes ONLY obsolete project HTML files containing the exact
 * `GENERATED_PROJECT_MARKER`. Never removes manually authored HTML files
 * and never recursively deletes directories.
 */
export function cleanupObsoleteProjectPages(
  activeSlugs: ReadonlySet<string>,
  rootDir: string = ROOT
): string[] {
  const removed: string[] = [];
  const hasAnyProjects = activeSlugs.size > 0;

  for (const lang of ['vi', 'en'] as const) {
    const projectsDir = path.join(rootDir, lang, 'projects');
    if (!fs.existsSync(projectsDir)) continue;

    // Hub index.html cleanup when zero published projects remain
    if (!hasAnyProjects) {
      const hubPath = path.join(projectsDir, 'index.html');
      if (fs.existsSync(hubPath)) {
        const content = fs.readFileSync(hubPath, 'utf-8');
        if (content.includes(GENERATED_PROJECT_MARKER)) {
          fs.rmSync(hubPath, { force: true });
          removed.push(`${lang}/projects/index.html`);
        }
      }
    }

    // Detail page cleanup for obsolete slugs
    for (const entry of fs.readdirSync(projectsDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (activeSlugs.has(entry.name)) continue;

      const htmlPath = path.join(projectsDir, entry.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;

      const content = fs.readFileSync(htmlPath, 'utf-8');
      if (!content.includes(GENERATED_PROJECT_MARKER)) continue;

      fs.rmSync(htmlPath, { force: true });
      removed.push(`${lang}/projects/${entry.name}/index.html`);
      tryRemoveEmptyDir(path.join(projectsDir, entry.name));
    }

    // Only remove parent /projects dir when completely empty
    if (!hasAnyProjects) {
      tryRemoveEmptyDir(projectsDir);
    }
  }

  return removed;
}

function hasManagedProjectsBlock(xml: string): boolean {
  const startIdx = xml.indexOf(SITEMAP_PROJECTS_START);
  const endIdx = xml.indexOf(SITEMAP_PROJECTS_END);
  return startIdx !== -1 && endIdx !== -1 && endIdx >= startIdx;
}

function stripManagedProjectsBlock(xml: string): string {
  const startIdx = xml.indexOf(SITEMAP_PROJECTS_START);
  const endIdx = xml.indexOf(SITEMAP_PROJECTS_END);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return xml;
  const before = xml.slice(0, startIdx).replace(/[ \t]*$/, '').replace(/\r?\n$/, '');
  const after = xml.slice(endIdx + SITEMAP_PROJECTS_END.length).replace(/^\r?\n/, '');
  return `${before}\n${after}`;
}

/**
 * Reconciles the managed `<!-- hailam-projects:start -->` ... `<!-- hailam-projects:end -->`
 * block inside `public/sitemap.xml`.
 *
 * CRITICAL ZERO-PROJECT GUARANTEE:
 * When `activeSlugs.length === 0` and no managed block exists yet, the file is NOT
 * rewritten so it remains byte-for-byte identical.
 */
export function reconcileSitemapWithProjectUrls(
  activeSlugs: readonly string[],
  rootDir: string = ROOT
): boolean {
  const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return false;

  const originalXml = fs.readFileSync(sitemapPath, 'utf-8');
  const hadBlock = hasManagedProjectsBlock(originalXml);

  if (activeSlugs.length === 0 && !hadBlock) {
    return false;
  }

  const baseXml = stripManagedProjectsBlock(originalXml);
  const normalizedBase = baseXml.replace(/\s*<\/urlset>\s*$/, '\n</urlset>\n');

  if (activeSlugs.length === 0) {
    if (normalizedBase === originalXml) return false;
    fs.writeFileSync(sitemapPath, normalizedBase, 'utf-8');
    return true;
  }

  const existingLocs = new Set<string>();
  const locRegex = /<loc>([^<]+)<\/loc>/g;
  let match: RegExpExecArray | null;
  while ((match = locRegex.exec(normalizedBase)) !== null) {
    existingLocs.add(match[1].trim());
  }

  const entries: Array<{ loc: string; vi: string; en: string }> = [];
  const pushPair = (viPath: string, enPath: string) => {
    const vi = `${SITE_ORIGIN}${viPath}`;
    const en = `${SITE_ORIGIN}${enPath}`;
    if (!existingLocs.has(vi)) {
      existingLocs.add(vi);
      entries.push({ loc: vi, vi, en });
    }
    if (!existingLocs.has(en)) {
      existingLocs.add(en);
      entries.push({ loc: en, vi, en });
    }
  };

  pushPair('/vi/projects/', '/en/projects/');
  for (const slug of activeSlugs) {
    assertSafeProjectSlug(slug);
    pushPair(`/vi/projects/${slug}/`, `/en/projects/${slug}/`);
  }

  const managedBlock =
    entries.length > 0
      ? [
          `  ${SITEMAP_PROJECTS_START}`,
          ...entries.map(
            (e) => `  <url>
    <loc>${e.loc}</loc>
    <xhtml:link rel="alternate" hreflang="vi" href="${e.vi}" />
    <xhtml:link rel="alternate" hreflang="en" href="${e.en}" />
  </url>`
          ),
          `  ${SITEMAP_PROJECTS_END}`,
        ].join('\n')
      : '';

  const finalXml = managedBlock
    ? normalizedBase.replace('</urlset>', `${managedBlock}\n</urlset>`)
    : normalizedBase;

  if (finalXml === originalXml) return false;
  fs.writeFileSync(sitemapPath, finalXml, 'utf-8');
  return true;
}

function writeOut(rootDir: string, relPath: string, content: string): void {
  const fullPath = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

export function generateProjectPages(
  records: readonly ProjectRecord[] = PROJECT_RECORDS,
  options: ProjectGenerationOptions = {}
): ProjectGenerationResult {
  const rootDir = options.rootDir ?? ROOT;
  const inspectMediaFile =
    options.inspectMediaFile ??
    createNodeMediaInspector(options.publicDir ?? path.join(rootDir, 'public'));

  const { slugs } = validateProjectGenerationPlan(records, {
    inspectMediaFile,
    publishedArticlesPool: options.publishedArticlesPool,
  });

  const activeSlugSet = new Set(slugs);
  const removed = cleanupObsoleteProjectPages(activeSlugSet, rootDir);

  let hubPagesGenerated = 0;
  let detailPagesGenerated = 0;

  if (slugs.length > 0) {
    const viewModelOptions = {
      inspectMediaFile,
      publishedArticlesPool: options.publishedArticlesPool,
    };
    const renderOptions: ProjectHtmlRenderOptions = {
      isPreview: options.isPreview === true,
      scriptSrc: options.scriptSrc,
      enabledServices: options.enabledServices,
      hasPortfolioLink: true,
    };

    for (const lang of ['vi', 'en'] as const) {
      const collection = buildProjectPortfolioCollection(lang, records, viewModelOptions);
      writeOut(
        rootDir,
        `${lang}/projects/index.html`,
        buildProjectHubPageHtml(collection, renderOptions)
      );
      hubPagesGenerated += 1;

      for (const slug of slugs) {
        const detail = buildProjectCaseStudyBySlug(slug, lang, records, viewModelOptions);
        if (!detail) {
          throw new Error(`Failed to project eligible case study "${slug}" (${lang}).`);
        }
        writeOut(
          rootDir,
          `${lang}/projects/${slug}/index.html`,
          buildProjectCaseStudyPageHtml(detail, renderOptions)
        );
        detailPagesGenerated += 1;
      }
    }
  }

  const sitemapUpdated = options.skipSitemap
    ? false
    : reconcileSitemapWithProjectUrls(slugs, rootDir);

  return {
    publishedSlugs: slugs,
    hubPagesGenerated,
    detailPagesGenerated,
    totalGenerated: hubPagesGenerated + detailPagesGenerated,
    removed,
    sitemapUpdated,
  };
}

function runCli(): void {
  const result = generateProjectPages(PROJECT_RECORDS, {
    rootDir: ROOT,
    publicDir: path.join(ROOT, 'public'),
  });
  const removedNote =
    result.removed.length > 0 ? ` (removed ${result.removed.length} obsolete file(s))` : '';
  const sitemapNote = result.sitemapUpdated
    ? ' + reconciled project URLs in public/sitemap.xml'
    : ' + public/sitemap.xml unchanged';
  console.log(
    `Generated ${result.totalGenerated} bilingual project page(s) (${result.hubPagesGenerated} hub + ${result.detailPagesGenerated} detail)${removedNote}${sitemapNote}`
  );
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runCli();
}
