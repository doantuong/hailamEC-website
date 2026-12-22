import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ServiceCapabilities } from '../src/components/services/ServiceCapabilities';
import { ServiceDeliverables } from '../src/components/services/ServiceDeliverables';
import {
  ServiceCustomerInputsSection,
  ServiceIndustriesSection,
  ServiceInsightSection,
  ServiceTechnicalScopeSection,
} from '../src/components/services/ServiceDetailsSections';
import { ServiceFAQ } from '../src/components/services/ServiceFAQ';
import { ServiceHero } from '../src/components/services/ServiceHero';
import { ServiceWorkflow } from '../src/components/services/ServiceWorkflow';
import { CALCULATOR_SPECS, type CalculatorMeta } from '../src/engineering/formulas';
import { getPublishedStandaloneArticles } from '../src/knowledge/articles';
import {
  TOPIC_SERVICE_MAP,
  resolveArticleServiceMapping,
} from '../src/knowledge/service-mapping';
import type { KnowledgeArticle } from '../src/knowledge/types';
import { ENABLED_SERVICE_PAGES, getRelatedServices } from '../src/services/registry';
import type { Lang, ServicePageData } from '../src/services/types';

const ROOT = path.resolve(import.meta.dirname, '..');
export const GENERATED_SERVICE_MARKER = '<!-- hailam-generated:service-page -->';
const SITEMAP_SERVICES_START = '<!-- hailam-services:start -->';
const SITEMAP_SERVICES_END = '<!-- hailam-services:end -->';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHeader(
  lang: Lang,
  peerHref: string,
  serviceSlug: string,
  enabledServices: readonly ServicePageData[]
): string {
  const homeHref = `/${lang}/`;
  const knowledgeHref = `/${lang}/knowledge/`;
  const toolsHref = `/${lang}/tools/`;
  const servicesHref = `/${lang}/#services`;
  const quoteHref = `/${lang}/?service=${serviceSlug}&intent=quote#contact`;

  const mobileServiceLinks = enabledServices
    .map((svc) => {
      const active = svc.slug === serviceSlug;
      return `<a href="/${lang}/${svc.routeBase}/" class="px-5 py-2 text-xs ${
        active ? 'text-[#55E6C1] font-semibold' : 'text-slate-300'
      } hover:bg-[#124E40]/50">${escapeHtml(svc.breadcrumbLabel[lang])}</a>`;
    })
    .join('\n              ');

  return `<header class="bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20 print:hidden">
      <div class="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
        <a href="${homeHref}" class="inline-flex items-center gap-2 text-sm sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#55E6C1] transition-colors">
          <img src="/hailam-ec-logo.png" alt="HAILAM E&amp;C Logo" width="40" height="26" class="h-5 sm:h-6 w-auto object-contain" />
          <span>HAILAM E&amp;C</span>
        </a>
        <nav class="hidden lg:flex items-center lg:gap-6 text-sm font-medium text-slate-300" aria-label="${lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}">
          <a href="${homeHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a>
          <a href="${servicesHref}" class="text-[#55E6C1] whitespace-nowrap shrink-0">${lang === 'vi' ? 'Dịch vụ' : 'Services'}</a>
          <a href="${knowledgeHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</a>
          <a href="${toolsHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Công cụ kỹ thuật' : 'Calculators &amp; Tools'}</a>
          <a href="${peerHref}" hreflang="${lang === 'vi' ? 'en' : 'vi'}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'English' : 'Tiếng Việt'}</a>
        </nav>
        <div class="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a href="${peerHref}" hreflang="${lang === 'vi' ? 'en' : 'vi'}" class="hidden sm:inline-flex lg:hidden px-2 py-1 text-xs font-semibold text-[#55E6C1] whitespace-nowrap shrink-0">${lang === 'vi' ? 'EN' : 'VI'}</a>
          <a href="${escapeHtml(quoteHref)}" class="px-2.5 sm:px-3.5 py-2 min-h-[36px] sm:min-h-[38px] inline-flex items-center text-[11px] sm:text-xs font-semibold text-white bg-[#C81010] hover:bg-[#A30E0E] rounded transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Báo giá' : 'Request Quote'}</a>
          <details class="lg:hidden relative">
            <summary aria-label="${lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'}" class="list-none cursor-pointer inline-flex items-center justify-center w-9 h-9 rounded border border-white/20 text-white hover:border-[#55E6C1]">
              <svg viewBox="0 0 20 20" fill="none" class="w-5 h-5" aria-hidden="true">
                <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
            </summary>
            <nav aria-label="${lang === 'vi' ? 'Menu di động' : 'Mobile navigation'}" class="absolute right-0 mt-2 w-64 max-h-[80vh] overflow-y-auto rounded-md border border-[#55E6C1]/25 bg-[#101B1A] py-2 shadow-lg z-50 flex flex-col text-sm">
              <a href="${homeHref}" class="px-4 py-2.5 text-slate-200 hover:bg-[#124E40]/50">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a>
              <a href="${servicesHref}" class="px-4 py-2.5 text-[#55E6C1] font-semibold hover:bg-[#124E40]/50">${lang === 'vi' ? 'Dịch vụ' : 'Services'}</a>
              ${mobileServiceLinks}
              <a href="${knowledgeHref}" class="px-4 py-2.5 border-t border-white/10 mt-1 text-slate-200 hover:bg-[#124E40]/50">${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</a>
              <a href="${toolsHref}" class="px-4 py-2.5 text-slate-200 hover:bg-[#124E40]/50">${lang === 'vi' ? 'Công cụ kỹ thuật' : 'Calculators &amp; Tools'}</a>
              <a href="${peerHref}" hreflang="${lang === 'vi' ? 'en' : 'vi'}" class="px-4 py-2.5 border-t border-white/10 mt-1 text-[#55E6C1] hover:bg-[#124E40]/50">${lang === 'vi' ? 'English' : 'Tiếng Việt'}</a>
            </nav>
          </details>
        </div>
      </div>
    </header>`;
}

function buildFooter(
  lang: Lang,
  currentSlug: string,
  enabledServices: readonly ServicePageData[]
): string {
  const homeHref = `/${lang}/`;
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
    lang === 'vi'
      ? '&copy; 2023 Hải Lam Engineering &amp; Construction. All Rights Reserved.'
      : '&copy; 2023 Hai Lam Engineering &amp; Construction. All Rights Reserved.';

  const footerServiceLinks = enabledServices
    .map(
      (svc) =>
        `<li><a href="/${lang}/${svc.routeBase}/" class="${
          svc.slug === currentSlug ? 'text-[#55E6C1]' : 'hover:text-[#55E6C1]'
        }">${escapeHtml(svc.breadcrumbLabel[lang])}</a></li>`
    )
    .join('\n              ');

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
              <a href="https://drive.google.com/file/d/1tGxCq8nfLJ8vESwn0t_jXxg5N6yZVsfG/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="underline hover:text-[#55E6C1]">${lang === 'vi' ? 'Hồ sơ năng lực' : 'Company Profile'}</a>
            </div>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${lang === 'vi' ? 'Dịch vụ kỹ thuật' : 'Engineering Services'}</h2>
            <ul class="space-y-2 text-xs">
              ${footerServiceLinks}
            </ul>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${lang === 'vi' ? 'Liên kết nhanh' : 'Quick Links'}</h2>
            <ul class="space-y-2 text-xs">
              <li><a href="${homeHref}" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a></li>
              <li><a href="${knowledgeHref}" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</a></li>
              <li><a href="${toolsHref}" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Công cụ tính toán' : 'Engineering Calculators'}</a></li>
              <li><a href="/${lang}/#contact" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Liên hệ' : 'Contact'}</a></li>
            </ul>
          </div>
          <div>
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${lang === 'vi' ? 'Thông tin liên hệ' : 'Contact Information'}</h2>
            <ul class="space-y-2 text-xs text-slate-300">
              <li><strong class="text-white">${lang === 'vi' ? 'Văn phòng chính:' : 'Head Office:'}</strong> ${hqAddress}</li>
              <li><strong class="text-white">${lang === 'vi' ? 'Chi nhánh:' : 'Branch Office:'}</strong> ${branchAddress}</li>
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

export function resolvePublishedRelatedKnowledge(
  service: ServicePageData,
  publishedPool: readonly KnowledgeArticle[],
  limit = 6
): KnowledgeArticle[] {
  const seenSlugs = new Set<string>();
  const primaryMatches: KnowledgeArticle[] = [];
  const secondaryMatches: KnowledgeArticle[] = [];
  const legacyMatches: KnowledgeArticle[] = [];
  const legacyFragments = service.relatedKnowledge.matchSlugs.map((frag) =>
    frag.toLowerCase()
  );

  for (const article of publishedPool) {
    if (article.publicationStatus !== 'published') continue;
    if (seenSlugs.has(article.slug)) continue;

    const hasExplicitTopicMapping = Boolean(
      article.topicId && Object.prototype.hasOwnProperty.call(TOPIC_SERVICE_MAP, article.topicId)
    );

    if (hasExplicitTopicMapping) {
      const mapping = resolveArticleServiceMapping(article);
      if (mapping.primaryService === service.slug) {
        seenSlugs.add(article.slug);
        primaryMatches.push(article);
      } else if (mapping.secondaryServices.includes(service.slug)) {
        seenSlugs.add(article.slug);
        secondaryMatches.push(article);
      }
      continue;
    }

    // Priority 3: legacy matchSlugs fallback strictly for unmapped non-catalog articles
    const slugLower = article.slug.toLowerCase();
    if (legacyFragments.some((frag) => slugLower.includes(frag))) {
      seenSlugs.add(article.slug);
      legacyMatches.push(article);
    }
  }

  return [...primaryMatches, ...secondaryMatches, ...legacyMatches].slice(0, limit);
}

function resolveRelatedTools(service: ServicePageData): CalculatorMeta[] {
  return service.relatedTools.toolSlugs
    .map((slug) => CALCULATOR_SPECS.find((t) => t.slug === slug))
    .filter((t): t is CalculatorMeta => Boolean(t));
}

export function buildServicePageHtml(
  service: ServicePageData,
  lang: Lang,
  enabledServices: readonly ServicePageData[] = ENABLED_SERVICE_PAGES,
  publishedPoolOverride?: readonly KnowledgeArticle[]
): string {
  const viUrl = `https://hailamec.com/vi/${service.routeBase}/`;
  const enUrl = `https://hailamec.com/en/${service.routeBase}/`;
  const canonicalUrl = lang === 'vi' ? viUrl : enUrl;
  const peerHref = lang === 'vi' ? `/en/${service.routeBase}/` : `/vi/${service.routeBase}/`;
  const ogImage =
    lang === 'en' ? 'https://hailamec.com/og-image-en.jpg' : 'https://hailamec.com/og-image.jpg';
  const ogLocale = lang === 'en' ? 'en_US' : 'vi_VN';

  const publishedPool = publishedPoolOverride ?? getPublishedStandaloneArticles();
  const publishedRelatedArticles = resolvePublishedRelatedKnowledge(service, publishedPool);
  const relatedTools = resolveRelatedTools(service);
  const relatedServices = getRelatedServices(service, enabledServices);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: service.seo.title[lang],
        description: service.seo.description[lang],
        inLanguage: lang,
        isPartOf: { '@id': 'https://hailamec.com/#website' },
        about: { '@id': 'https://hailamec.com/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'vi' ? 'Trang chủ' : 'Home',
            item: `https://hailamec.com/${lang}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: lang === 'vi' ? 'Dịch vụ' : 'Services',
            item: `https://hailamec.com/${lang}/#services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.breadcrumbLabel[lang],
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: service.hero.h1[lang],
        serviceType: service.seo.serviceType[lang],
        description: service.seo.description[lang],
        url: canonicalUrl,
        provider: { '@id': 'https://hailamec.com/#organization' },
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `https://hailamec.com/${lang}/#contact`,
        },
        inLanguage: lang,
      },
    ],
  };

  const mainContentHtml = renderToStaticMarkup(
    React.createElement(
      React.Fragment,
      null,
      React.createElement(ServiceHero, { service, lang }),
      React.createElement(ServiceCapabilities, { service, lang }),
      React.createElement(ServiceTechnicalScopeSection, { service, lang }),
      React.createElement(ServiceDeliverables, { service, lang }),
      React.createElement(ServiceCustomerInputsSection, { service, lang }),
      React.createElement(ServiceWorkflow, { service, lang }),
      React.createElement(ServiceInsightSection, { service, lang }),
      React.createElement(ServiceIndustriesSection, { service, lang }),
      React.createElement(ServiceFAQ, {
        service,
        lang,
        publishedRelatedArticles,
        relatedTools,
        relatedServices,
      })
    )
  );

  return `<!DOCTYPE html>
${GENERATED_SERVICE_MARKER}
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(service.seo.title[lang])}</title>
  <meta name="description" content="${escapeHtml(service.seo.description[lang])}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="vi" href="${viUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="x-default" href="${viUrl}" />

  <!-- Open Graph / Social Media -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="HAILAM E&amp;C" />
  <meta property="og:locale" content="${ogLocale}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(service.seo.title[lang])}" />
  <meta property="og:description" content="${escapeHtml(service.seo.description[lang])}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:secure_url" content="${ogImage}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonicalUrl}" />
  <meta name="twitter:title" content="${escapeHtml(service.seo.title[lang])}" />
  <meta name="twitter:description" content="${escapeHtml(service.seo.description[lang])}" />
  <meta name="twitter:image" content="${ogImage}" />

  <!-- Structured Data (Schema.org) -->
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>

  <!-- Google Fonts: Inter & JetBrains Mono (non-render-blocking) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" media="print" onload="this.media='all'">
  <noscript>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap">
  </noscript>
</head>
<body class="bg-[#F5F8F7] text-[#172322]">
  <div class="min-h-screen flex flex-col">
    ${buildHeader(lang, peerHref, service.slug, enabledServices)}
    <main class="flex-1">
      ${mainContentHtml}
    </main>
    ${buildFooter(lang, service.slug, enabledServices)}
  </div>
  <script type="module" src="/src/services-entry.tsx"></script>
</body>
</html>
`;
}

export function cleanupObsoleteServicePages(
  enabledServices: readonly ServicePageData[],
  rootDir: string = ROOT
): string[] {
  const validSlugs = new Set(enabledServices.map((s) => s.slug));
  const removed: string[] = [];

  for (const lang of ['vi', 'en'] as const) {
    const servicesDir = path.join(rootDir, lang, 'services');
    if (!fs.existsSync(servicesDir)) continue;

    for (const entry of fs.readdirSync(servicesDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (validSlugs.has(entry.name as ServicePageData['slug'])) continue;
      const htmlPath = path.join(servicesDir, entry.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      const content = fs.readFileSync(htmlPath, 'utf-8');
      if (!content.includes(GENERATED_SERVICE_MARKER)) continue;

      fs.rmSync(htmlPath, { force: true });
      removed.push(`${lang}/services/${entry.name}/index.html`);

      // Remove parent directory only if it is now empty
      const dirPath = path.join(servicesDir, entry.name);
      if (fs.readdirSync(dirPath).length === 0) {
        fs.rmdirSync(dirPath);
      }
    }
  }

  return removed;
}

function stripManagedServicesBlock(xml: string): string {
  const startIdx = xml.indexOf(SITEMAP_SERVICES_START);
  const endIdx = xml.indexOf(SITEMAP_SERVICES_END);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return xml;
  const before = xml.slice(0, startIdx).replace(/[ \t]*$/, '').replace(/\r?\n$/, '');
  const after = xml.slice(endIdx + SITEMAP_SERVICES_END.length).replace(/^\r?\n/, '');
  return `${before}\n${after}`;
}

export function reconcileSitemapWithServiceUrls(
  services: readonly ServicePageData[],
  rootDir: string = ROOT
): void {
  const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
  let xml = fs.readFileSync(sitemapPath, 'utf-8');
  xml = stripManagedServicesBlock(xml);

  const entries: Array<{ loc: string; vi: string; en: string }> = [];
  for (const svc of services) {
    const vi = `https://hailamec.com/vi/${svc.routeBase}/`;
    const en = `https://hailamec.com/en/${svc.routeBase}/`;
    if (!xml.includes(`<loc>${vi}</loc>`)) entries.push({ loc: vi, vi, en });
    if (!xml.includes(`<loc>${en}</loc>`)) entries.push({ loc: en, vi, en });
  }

  const managedBlock =
    entries.length > 0
      ? [
          `  ${SITEMAP_SERVICES_START}`,
          ...entries.map(
            (e) => `  <url>
    <loc>${e.loc}</loc>
    <xhtml:link rel="alternate" hreflang="vi" href="${e.vi}" />
    <xhtml:link rel="alternate" hreflang="en" href="${e.en}" />
  </url>`
          ),
          `  ${SITEMAP_SERVICES_END}`,
        ].join('\n')
      : '';

  const normalizedBase = xml.replace(/\s*<\/urlset>\s*$/, '\n</urlset>\n');
  const finalXml = managedBlock
    ? normalizedBase.replace('</urlset>', `${managedBlock}\n</urlset>`)
    : normalizedBase;

  fs.writeFileSync(sitemapPath, finalXml, 'utf-8');
}

function writeOut(rootDir: string, relPath: string, content: string): void {
  const fullPath = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

export function generateServicePages(
  enabledServices: readonly ServicePageData[] = ENABLED_SERVICE_PAGES,
  rootDir: string = ROOT
): { generated: number; removed: string[] } {
  const removed = cleanupObsoleteServicePages(enabledServices, rootDir);
  for (const service of enabledServices) {
    writeOut(
      rootDir,
      `vi/${service.routeBase}/index.html`,
      buildServicePageHtml(service, 'vi', enabledServices)
    );
    writeOut(
      rootDir,
      `en/${service.routeBase}/index.html`,
      buildServicePageHtml(service, 'en', enabledServices)
    );
  }
  reconcileSitemapWithServiceUrls(enabledServices, rootDir);
  return { generated: enabledServices.length * 2, removed };
}

function runCli(): void {
  const { generated, removed } = generateServicePages(ENABLED_SERVICE_PAGES, ROOT);
  const removedNote = removed.length > 0 ? ` (removed ${removed.length} obsolete file(s))` : '';
  console.log(
    `Generated ${generated} bilingual service page(s)${removedNote} + reconciled service URLs in public/sitemap.xml`
  );
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runCli();
}
