import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CALCULATOR_SPECS } from '../src/engineering/formulas';
import {
  getActiveCategories,
  getArticleHref,
  getPlannedCategories,
  getPublishedStandaloneArticles,
  getVisibleArticles,
} from '../src/knowledge/articles';
import { KNOWLEDGE_CATEGORIES, getCategoryById } from '../src/knowledge/categories';
import {
  buildVideoObjectJsonLd,
  findDuplicateTopicIds,
  formatIsoDuration,
  getPlatformDisplayName,
  getProviderDisplayName,
  getProviderWatchLabel,
  selectPrimaryVideoSource,
  validateVideoSource,
} from '../src/knowledge/video';
import type {
  ArticleContentBlock,
  KnowledgeArticle,
  Lang,
} from '../src/knowledge/types';

const ROOT = path.resolve(import.meta.dirname, '..');

export const GENERATED_ARTICLE_MARKER = '<!-- hailam-generated:knowledge-article -->';
const SITEMAP_MANAGED_START = '<!-- hailam-knowledge-articles:start -->';
const SITEMAP_MANAGED_END = '<!-- hailam-knowledge-articles:end -->';

function isGeneratorOwnedArticleHtml(html: string): boolean {
  if (html.includes(GENERATED_ARTICLE_MARKER)) return true;
  // Safe legacy signature for pages emitted by generate-knowledge-pages.ts before the marker existed
  return (
    html.includes('<script type="module" src="/src/knowledge-entry.tsx"></script>') &&
    html.includes('class="knowledge-article-prose mx-auto rounded-md border border-slate-200 bg-white') &&
    html.includes('aria-label="Breadcrumb"')
  );
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHeader(lang: Lang, peerHref: string): string {
  const homeHref = `/${lang}/`;
  const toolsHref = `/${lang}/tools/`;
  const knowledgeHref = `/${lang}/knowledge/`;
  return `<header class="bg-[#101B1A] text-[#F5F8F7] border-b border-[#55E6C1]/20 print:hidden">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <a href="${homeHref}" class="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#55E6C1] transition-colors">
          <img src="/hailam-ec-logo.png" alt="HAILAM E&amp;C Logo" width="40" height="26" class="h-6 w-auto object-contain" />
          <span>HAILAM E&amp;C</span>
        </a>
        <nav class="hidden lg:flex items-center lg:gap-6 text-sm font-medium text-slate-300" aria-label="${lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}">
          <a href="${homeHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a>
          <a href="${knowledgeHref}" class="text-[#55E6C1] whitespace-nowrap shrink-0">${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</a>
          <a href="${toolsHref}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Công cụ kỹ thuật' : 'Calculators &amp; Tools'}</a>
          <a href="/${lang}/#services" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Dịch vụ' : 'Services'}</a>
          <a href="${peerHref}" hreflang="${lang === 'vi' ? 'en' : 'vi'}" class="hover:text-white transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'English' : 'Tiếng Việt'}</a>
        </nav>
        <div class="flex items-center gap-3 shrink-0">
          <a href="${peerHref}" hreflang="${lang === 'vi' ? 'en' : 'vi'}" class="lg:hidden text-xs font-semibold text-[#55E6C1] whitespace-nowrap shrink-0">${lang === 'vi' ? 'EN' : 'VI'}</a>
          <a href="/${lang}/#contact" class="px-3.5 py-2 min-h-[38px] inline-flex items-center text-xs font-semibold text-white bg-[#C81010] hover:bg-[#A30E0E] rounded transition-colors whitespace-nowrap shrink-0">${lang === 'vi' ? 'Yêu cầu báo giá' : 'Request Quote'}</a>
        </div>
      </div>
    </header>`;
}

function buildFooter(lang: Lang): string {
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

  return `<footer class="mt-12 border-t border-[#55E6C1]/20 bg-[#101B1A] text-slate-300">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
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
            <h2 class="text-xs font-bold uppercase tracking-wider text-white mb-3">${lang === 'vi' ? 'Liên kết nhanh' : 'Quick Links'}</h2>
            <ul class="space-y-2 text-xs">
              <li><a href="${homeHref}" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a></li>
              <li><a href="${knowledgeHref}" class="text-[#55E6C1]">${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</a></li>
              <li><a href="${toolsHref}" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Công cụ tính toán' : 'Engineering Calculators'}</a></li>
              <li><a href="/${lang}/#projects" class="hover:text-[#55E6C1]">${lang === 'vi' ? 'Dự án tiêu biểu' : 'Featured Projects'}</a></li>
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

function buildHubStaticFallback(
  lang: Lang,
  articlesOverride?: readonly KnowledgeArticle[]
): string {
  const articles = articlesOverride ? [...articlesOverride] : getVisibleArticles();
  const activeCats = getActiveCategories(KNOWLEDGE_CATEGORIES, articles);
  const plannedCats = getPlannedCategories(KNOWLEDGE_CATEGORIES, articles);

  const cardsHtml = articles
    .map((article) => {
      const cat = getCategoryById(article.category);
      const href = getArticleHref(article, lang);
      const action = isStandaloneForHtml(article)
        ? lang === 'vi'
          ? 'Đọc bài viết'
          : 'Read article'
        : lang === 'vi'
        ? 'Đọc trên trang chủ'
        : 'Read on homepage';
      return `          <article class="flex h-full flex-col rounded-md border border-slate-200 bg-white p-5">
            <div class="text-[11px] font-semibold uppercase tracking-wide text-[#087F65] mb-2">${escapeHtml(cat.label[lang])}</div>
            <h2 class="text-base font-bold leading-snug text-[#101B1A]"><a href="${escapeHtml(href)}">${escapeHtml(article.title[lang])}</a></h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">${escapeHtml(article.excerpt[lang])}</p>
            <div class="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500">
              <span>${article.estimatedReadingTime[lang]} ${lang === 'vi' ? 'phút đọc' : 'min read'}</span>
              <a href="${escapeHtml(href)}" class="font-semibold text-[#124E40]">${escapeHtml(action)} &rarr;</a>
            </div>
          </article>`;
    })
    .join('\n');

  const toolLinks = CALCULATOR_SPECS.map(
    (s) =>
      `          <a href="/${lang}/tools/${s.slug}/" class="rounded border border-slate-200 bg-[#F9FBFA] px-3 py-2 text-xs font-semibold text-[#172322]">${escapeHtml(s.shortLabel[lang])}</a>`
  ).join('\n');

  const plannedList = plannedCats
    .map(
      (c) =>
        `          <div class="rounded border border-slate-200 bg-[#F9FBFA] p-3 text-xs"><strong class="text-[#101B1A]">${escapeHtml(c.order)}. ${escapeHtml(c.label[lang])}</strong></div>`
    )
    .join('\n');

  const activeCatText = activeCats
    .map((c) => `${escapeHtml(c.label[lang])} (${c.count})`)
    .join(' · ');

  return `<div class="space-y-8">
        <section class="rounded-md border border-slate-200 bg-white px-5 py-6 sm:px-7">
          <nav aria-label="Breadcrumb" class="mb-3 text-xs text-slate-600">
            <a href="/${lang}/">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a> / <span>${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</span>
          </nav>
          <p class="text-[11px] font-semibold uppercase tracking-widest text-[#087F65]">HAILAM E&amp;C — ENGINEERING KNOWLEDGE</p>
          <h1 class="mt-1.5 text-2xl sm:text-3xl font-bold text-[#101B1A]">${lang === 'vi' ? 'Thư viện kiến thức kỹ thuật' : 'Engineering Knowledge Hub'}</h1>
          <p class="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl">${
            lang === 'vi'
              ? 'Kiến thức và hướng dẫn thực hành về điện công nghiệp, đo lường, PLC/SCADA, tự động hóa và quan trắc môi trường.'
              : 'Practical guides and technical insights on industrial electrical systems, instrumentation, PLC/SCADA, automation and environmental monitoring.'
          }</p>
          <p class="mt-3 text-xs text-slate-500">${activeCatText}</p>
        </section>
        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
${cardsHtml}
        </section>
        <section class="rounded-md border border-slate-200 bg-white p-5">
          <h2 class="text-sm font-bold text-[#101B1A] mb-3">${lang === 'vi' ? 'Lĩnh vực đang mở rộng nội dung' : 'Upcoming technical disciplines'}</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
${plannedList}
          </div>
        </section>
        <section class="rounded-md border border-[#CBD8D2] bg-white p-5">
          <h2 class="text-lg font-bold text-[#101B1A]">${lang === 'vi' ? 'Công cụ tính toán kỹ thuật' : 'Engineering Calculators'}</h2>
          <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
${toolLinks}
          </div>
          <p class="mt-3 text-xs"><a href="/${lang}/tools/" class="font-semibold text-[#124E40]">${lang === 'vi' ? 'Xem tất cả công cụ tính toán' : 'Open calculators'} &rarr;</a></p>
        </section>
        <section class="rounded-md bg-[#101B1A] px-5 py-7 text-white">
          <h2 class="text-xl font-bold">${lang === 'vi' ? 'Bạn cần hỗ trợ cho dự án kỹ thuật?' : 'Need engineering support for your project?'}</h2>
          <p class="mt-1.5 text-sm text-slate-300">${
            lang === 'vi'
              ? 'Trao đổi với kỹ sư Hải Lam E&amp;C về yêu cầu thiết kế, tích hợp hệ thống và giải pháp kỹ thuật phù hợp.'
              : 'Discuss your design, system integration and engineering requirements with HAILAM E&amp;C.'
          }</p>
          <a href="/${lang}/#contact" class="mt-4 inline-flex items-center rounded bg-[#C81010] px-5 py-2.5 text-sm font-semibold text-white">${lang === 'vi' ? 'Trao đổi với kỹ sư' : 'Discuss Your Project'}</a>
        </section>
      </div>`;
}

function renderContentBlock(block: ArticleContentBlock): string {
  switch (block.type) {
    case 'heading':
      if (block.level === 2) {
        return `<h2 id="${escapeHtml(block.id)}" class="mt-8 mb-3 text-xl font-bold text-[#101B1A] border-b border-slate-200 pb-1.5">${escapeHtml(block.text)}</h2>`;
      }
      return `<h3 id="${escapeHtml(block.id)}" class="mt-6 mb-2 text-base font-bold text-[#124E40]">${escapeHtml(block.text)}</h3>`;
    case 'paragraph':
      return `<p class="mb-4 text-sm sm:text-base leading-relaxed text-[#172322]">${escapeHtml(block.text)}</p>`;
    case 'list':
      return `<ul class="mb-4 list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#172322]">${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
    case 'ordered_list':
      return `<ol class="mb-4 list-decimal pl-6 space-y-1.5 text-sm sm:text-base text-[#172322]">${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol>`;
    case 'formula':
      return `<figure class="my-5 rounded-md border border-[#CBD8D2] border-l-4 border-l-[#124E40] bg-[#F5F8F7] px-4 py-3 overflow-x-auto"><code class="knowledge-mono text-sm font-semibold text-[#124E40]">${escapeHtml(block.expression)}</code>${block.caption ? `<figcaption class="mt-1.5 text-xs text-slate-600">${escapeHtml(block.caption)}</figcaption>` : ''}</figure>`;
    case 'table':
      return `<div class="my-5 overflow-x-auto rounded-md border border-slate-200"><table class="w-full border-collapse text-left text-xs sm:text-sm"><thead class="bg-[#F5F8F7] text-[#101B1A]"><tr>${block.headers.map((h) => `<th class="border-b border-slate-200 px-3 py-2 font-bold">${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody class="divide-y divide-slate-200 bg-white">${block.rows.map((row) => `<tr>${row.map((cell) => `<td class="px-3 py-2 align-top">${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'note':
      return `<aside class="my-5 rounded-md border border-[#CBD8D2] border-l-4 border-l-[#087F65] bg-[#F5F8F7] p-4 text-sm text-[#172322]">${block.title ? `<p class="font-bold text-[#124E40] mb-1">${escapeHtml(block.title)}</p>` : ''}<p>${escapeHtml(block.text)}</p></aside>`;
    case 'warning':
      return `<aside class="my-5 rounded-md border border-amber-300 border-l-4 border-l-amber-600 bg-amber-50 p-4 text-sm text-amber-950">${block.title ? `<p class="font-bold mb-1">${escapeHtml(block.title)}</p>` : ''}<p>${escapeHtml(block.text)}</p></aside>`;
    case 'diagram':
      return `<figure class="my-6 rounded-md border border-slate-200 bg-white p-3 overflow-x-auto"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}" width="${block.width}" height="${block.height}" loading="lazy" class="mx-auto max-w-full h-auto" />${block.caption ? `<figcaption class="mt-2 text-center text-xs text-slate-600">${escapeHtml(block.caption)}</figcaption>` : ''}</figure>`;
  }
}

function isStandaloneForHtml(article: KnowledgeArticle): boolean {
  if (article.publicationStatus === 'homepage_anchor') return false;
  const hasWritten = Boolean(
    article.content && (article.content.vi.length > 0 || article.content.en.length > 0)
  );
  const hasVideo = Boolean(article.video);
  return hasWritten || hasVideo;
}

export interface PageRenderOptions {
  isPreview?: boolean;
  allArticles?: readonly KnowledgeArticle[];
}

export function buildArticleDetailHtml(
  article: KnowledgeArticle,
  lang: Lang,
  opts: PageRenderOptions = {}
): string {
  const isPreview = Boolean(opts.isPreview);
  const pool = opts.allArticles ?? getVisibleArticles();
  const cat = getCategoryById(article.category);
  const blocks = article.content?.[lang] ?? [];
  const headings = blocks.filter(
    (b): b is Extract<ArticleContentBlock, { type: 'heading' }> =>
      b.type === 'heading' && b.level === 2
  );
  const viUrl = `https://hailamec.com/vi/knowledge/${article.slug}/`;
  const enUrl = `https://hailamec.com/en/knowledge/${article.slug}/`;
  const canonicalUrl = lang === 'vi' ? viUrl : enUrl;
  const peerHref = lang === 'vi' ? `/en/knowledge/${article.slug}/` : `/vi/knowledge/${article.slug}/`;
  const ogImage = lang === 'en' ? 'https://hailamec.com/og-image-en.jpg' : 'https://hailamec.com/og-image.jpg';
  const ogLocale = lang === 'en' ? 'en_US' : 'vi_VN';

  const articleLd: Record<string, unknown> = {
    '@type': 'TechArticle',
    '@id': `${canonicalUrl}#article`,
    headline: article.title[lang],
    description: article.seoDescription[lang],
    inLanguage: lang,
    mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
    publisher: { '@id': 'https://hailamec.com/#organization' },
    articleSection: cat.label[lang],
    keywords: article.keywords[lang].join(', '),
  };
  if (article.datePublished) articleLd.datePublished = article.datePublished;
  if (article.dateModified) articleLd.dateModified = article.dateModified;
  if (article.image) articleLd.image = `https://hailamec.com${article.image.src}`;

  const videoLd = buildVideoObjectJsonLd(article, lang);
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: article.seoTitle[lang],
      description: article.seoDescription[lang],
      inLanguage: lang,
      isPartOf: { '@id': 'https://hailamec.com/#website' },
      about: { '@id': 'https://hailamec.com/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'vi' ? 'Trang chủ' : 'Home', item: `https://hailamec.com/${lang}/` },
        { '@type': 'ListItem', position: 2, name: lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge', item: `https://hailamec.com/${lang}/knowledge/` },
        { '@type': 'ListItem', position: 3, name: article.title[lang], item: canonicalUrl },
      ],
    },
    articleLd,
  ];
  if (videoLd) graph.push(videoLd);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  let videoSectionHtml = '';
  if (article.video && (isPreview || article.video.publicationStatus === 'published')) {
    const validated = validateVideoSource(article.video);
    if (validated.isValid && validated.safeOriginalUrl) {
      const pName = getProviderDisplayName(article.video.provider);
      const watchLbl = getProviderWatchLabel(article.video.provider, lang);
      const dur = formatIsoDuration(article.video.duration);
      const transcript = article.video.transcript?.[lang]?.trim();
      const selection = selectPrimaryVideoSource(article.video.platforms);
      const otherLinks = selection.availableLinks.filter(
        (l) => l.platform !== selection.primaryPlatform
      );
      const otherLinksHtml =
        otherLinks.length > 0
          ? `<div class="border-t border-slate-200 px-4 py-3 text-xs">
              <p class="mb-2 text-[11px] font-semibold text-slate-500">${
                lang === 'vi' ? 'Xem trên nền tảng khác' : 'Watch on other platforms'
              }</p>
              <div class="flex flex-wrap gap-2">
                ${otherLinks
                  .map(
                    (l) =>
                      `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="rounded border border-slate-200 bg-[#F9FBFA] px-2.5 py-1.5 font-semibold text-[#172322] hover:border-[#124E40]">${escapeHtml(getPlatformDisplayName(l.platform))} &rarr;</a>`
                  )
                  .join('')}
              </div>
            </div>`
          : '';
      videoSectionHtml = `<div id="react-video-player-root" data-slug="${escapeHtml(article.slug)}" class="my-6">
          <figure class="rounded-md border border-slate-200 bg-white overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F5F8F7] px-4 py-2.5 text-xs">
              <span class="font-bold text-[#101B1A]">${lang === 'vi' ? 'Xem video kỹ thuật' : 'Watch Technical Video'}</span>
              <span class="text-slate-600">${escapeHtml(pName)}${dur ? ` · ${escapeHtml(dur)}` : ''}</span>
            </div>
            <div class="bg-[#101B1A] p-6 text-center text-white">
              <p class="text-sm font-bold">${escapeHtml(article.video.videoTitle[lang])}</p>
              <a href="${escapeHtml(validated.safeOriginalUrl)}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex items-center rounded bg-[#55E6C1] px-4 py-2 text-xs font-bold text-[#101B1A]">${escapeHtml(watchLbl)} &rarr;</a>
            </div>
            ${otherLinksHtml}
            ${transcript ? `<details class="border-t border-slate-200 bg-[#F9FBFA] px-4 py-3 text-xs"><summary class="cursor-pointer font-semibold text-[#124E40]">${lang === 'vi' ? 'Nội dung video' : 'Video Transcript'}</summary><p class="mt-2 whitespace-pre-line leading-relaxed text-slate-700">${escapeHtml(transcript)}</p></details>` : ''}
          </figure>
        </div>`;
    }
  }

  const tocHtml =
    headings.length >= 2
      ? `<nav aria-label="${lang === 'vi' ? 'Mục lục' : 'Table of contents'}" class="my-6 rounded-md border border-slate-200 bg-[#F9FBFA] p-4">
          <p class="text-xs font-bold uppercase tracking-wider text-[#124E40] mb-2">${lang === 'vi' ? 'Nội dung chính' : 'Table of contents'}</p>
          <ol class="list-decimal pl-5 space-y-1 text-sm text-[#172322]">
            ${headings.map((h) => `<li><a href="#${escapeHtml(h.id)}" class="hover:text-[#124E40] underline-offset-2 hover:underline">${escapeHtml(h.text)}</a></li>`).join('')}
          </ol>
        </nav>`
      : '';

  const relatedToolsHtml = article.relatedTools.length
    ? `<section class="mt-8 rounded-md border border-[#CBD8D2] bg-white p-5">
        <h2 class="text-base font-bold text-[#101B1A] mb-3">${lang === 'vi' ? 'Công cụ tính toán liên quan' : 'Related Engineering Calculators'}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${article.relatedTools
            .map((slug) => {
              const tool = CALCULATOR_SPECS.find((t) => t.slug === slug);
              if (!tool) return '';
              return `<a href="/${lang}/tools/${tool.slug}/" class="rounded border border-slate-200 bg-[#F9FBFA] px-3.5 py-2.5 text-sm font-semibold text-[#124E40] hover:border-[#124E40]">${escapeHtml(tool.title[lang])} &rarr;</a>`;
            })
            .join('')}
        </div>
      </section>`
    : '';

  const resolvedRelatedItems = article.relatedArticles
    .slice(0, 3)
    .map((relSlug) => {
      const rel = pool.find((a) => a.slug === relSlug && a.slug !== article.slug);
      if (!rel) return '';
      const relHref = isStandaloneForHtml(rel)
        ? `/${lang}/knowledge/${rel.slug}/`
        : getArticleHref(rel, lang);
      return `<li><a href="${escapeHtml(relHref)}" class="font-semibold text-[#124E40] hover:underline">${escapeHtml(rel.title[lang])}</a></li>`;
    })
    .filter(Boolean);

  const relatedArticlesHtml = resolvedRelatedItems.length
    ? `<section class="mt-6 rounded-md border border-slate-200 bg-white p-5">
        <h2 class="text-base font-bold text-[#101B1A] mb-3">${lang === 'vi' ? 'Bài viết liên quan' : 'Related Articles'}</h2>
        <ul class="space-y-2 text-sm">
          ${resolvedRelatedItems.join('')}
        </ul>
      </section>`
    : '';

  const previewBannerHtml = isPreview
    ? `<div role="note" class="bg-amber-100 border-b border-amber-300 text-amber-950 text-xs font-semibold px-4 py-2 text-center">${
        lang === 'vi'
          ? 'BẢN XEM TRƯỚC BIÊN TẬP NỘI BỘ — Trạng thái: ready_for_review (chưa xuất bản lên website chính thức)'
          : 'LOCAL EDITORIAL PREVIEW — Status: ready_for_review (not published to production)'
      }</div>`
    : '';

  const reviewNoticeHtml =
    isPreview && article.reviewNotice?.[lang]
      ? `<aside class="my-5 rounded-md border border-amber-300 border-l-4 border-l-amber-600 bg-amber-50 p-3.5 text-xs text-amber-950"><strong>${
          lang === 'vi' ? 'Ghi chú rà soát kỹ thuật: ' : 'Technical review note: '
        }</strong>${escapeHtml(article.reviewNotice[lang])}</aside>`
      : '';

  const ctaHeading = article.ctaText?.[lang]
    ? article.ctaText[lang]
    : lang === 'vi'
    ? 'Bạn cần hỗ trợ cho dự án kỹ thuật?'
    : 'Need engineering support for your project?';

  const robotsMeta = isPreview ? 'noindex, nofollow' : 'index, follow';

  const ownershipMarker = isPreview ? '' : `${GENERATED_ARTICLE_MARKER}\n`;

  return `<!DOCTYPE html>
${ownershipMarker}<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(article.seoTitle[lang])}</title>
  <meta name="description" content="${escapeHtml(article.seoDescription[lang])}" />
  <meta name="robots" content="${robotsMeta}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="vi" href="${viUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="x-default" href="${viUrl}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="HAILAM E&amp;C" />
  <meta property="og:locale" content="${ogLocale}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(article.seoTitle[lang])}" />
  <meta property="og:description" content="${escapeHtml(article.seoDescription[lang])}" />
  <meta property="og:image" content="${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(article.seoTitle[lang])}" />
  <meta name="twitter:description" content="${escapeHtml(article.seoDescription[lang])}" />
  <meta name="twitter:image" content="${ogImage}" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"></noscript>
</head>
<body class="bg-[#F5F8F7] text-[#172322]">
  <div class="min-h-screen flex flex-col">
    ${previewBannerHtml}
    ${buildHeader(lang, peerHref)}
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
      <article class="knowledge-article-prose mx-auto rounded-md border border-slate-200 bg-white px-5 py-7 sm:px-9 sm:py-9">
        <nav aria-label="Breadcrumb" class="mb-4 text-xs text-slate-600">
          <a href="/${lang}/" class="hover:text-[#124E40]">${lang === 'vi' ? 'Trang chủ' : 'Home'}</a> /
          <a href="/${lang}/knowledge/" class="hover:text-[#124E40]">${lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge'}</a> /
          <span class="font-semibold text-[#101B1A]" aria-current="page">${escapeHtml(article.title[lang])}</span>
        </nav>
        <p class="text-xs font-bold uppercase tracking-wider text-[#087F65]">${escapeHtml(cat.label[lang])}${article.topicId ? ` · <span class="knowledge-mono">${escapeHtml(article.topicId)}</span>` : ''}</p>
        <h1 class="mt-2 text-2xl sm:text-3xl font-bold leading-tight text-[#101B1A]">${escapeHtml(article.title[lang])}</h1>
        <p class="mt-3 text-base leading-relaxed text-slate-600 border-b border-slate-200 pb-5">${escapeHtml(article.excerpt[lang])}</p>
        ${videoSectionHtml}
        ${tocHtml}
        <div>
          ${blocks.map(renderContentBlock).join('\n          ')}
        </div>
        ${reviewNoticeHtml}
        ${relatedToolsHtml}
        ${relatedArticlesHtml}
        <section class="mt-8 rounded-md bg-[#101B1A] px-5 py-6 text-white">
          <h2 class="text-lg font-bold">${escapeHtml(ctaHeading)}</h2>
          <p class="mt-1.5 text-sm text-slate-300">${
            lang === 'vi'
              ? 'Trao đổi với kỹ sư Hải Lam E&amp;C về yêu cầu thiết kế, tích hợp hệ thống và giải pháp kỹ thuật phù hợp.'
              : 'Discuss your design, system integration and engineering requirements with HAILAM E&amp;C.'
          }</p>
          <a href="/${lang}/#contact" class="mt-4 inline-flex items-center rounded bg-[#C81010] px-5 py-2.5 text-sm font-semibold text-white">${lang === 'vi' ? 'Trao đổi với kỹ sư HAILAM E&amp;C' : 'Discuss with HAILAM E&amp;C'}</a>
        </section>
      </article>
    </main>
    ${buildFooter(lang)}
  </div>
  <script type="module" src="/src/knowledge-entry.tsx"></script>
</body>
</html>
`;
}

export function buildHubPageHtml(lang: Lang, opts: PageRenderOptions = {}): string {
  const isPreview = Boolean(opts.isPreview);
  const viUrl = 'https://hailamec.com/vi/knowledge/';
  const enUrl = 'https://hailamec.com/en/knowledge/';
  const canonicalUrl = lang === 'vi' ? viUrl : enUrl;
  const peerHref = lang === 'vi' ? '/en/knowledge/' : '/vi/knowledge/';
  const title =
    lang === 'vi'
      ? 'Kiến thức kỹ thuật điện, I&C và tự động hóa | HAILAM E&C'
      : 'Engineering Knowledge Hub | HAILAM E&C';
  const description =
    lang === 'vi'
      ? 'Thư viện kiến thức kỹ thuật của HAILAM E&C về điện công nghiệp, đo lường công nghiệp, PLC/SCADA, tự động hóa và quan trắc môi trường.'
      : 'HAILAM E&C Technical Knowledge Hub with practical engineering guides on industrial electrical systems, instrumentation, PLC/SCADA, automation and environmental monitoring.';
  const ogImage =
    lang === 'en'
      ? 'https://hailamec.com/og-image-en.jpg'
      : 'https://hailamec.com/og-image.jpg';
  const ogLocale = lang === 'en' ? 'en_US' : 'vi_VN';

  const visible = opts.allArticles ? [...opts.allArticles] : getVisibleArticles();
  const robotsMeta = isPreview ? 'noindex, nofollow' : 'index, follow';
  const previewBannerHtml = isPreview
    ? `<div role="note" class="bg-amber-100 border-b border-amber-300 text-amber-950 text-xs font-semibold px-4 py-2 text-center">${
        lang === 'vi'
          ? 'BẢN XEM TRƯỚC BIÊN TẬP NỘI BỘ — Bao gồm 34 chủ đề ready_for_review (chưa xuất bản)'
          : 'LOCAL EDITORIAL PREVIEW — Includes 34 ready_for_review topics (unpublished)'
      }</div>`
    : '';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: lang,
        isPartOf: { '@id': 'https://hailamec.com/#website' },
        about: { '@id': 'https://hailamec.com/#organization' },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: visible.map((a, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: a.title[lang],
            url: `https://hailamec.com${getArticleHref(a, lang)}`,
          })),
        },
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
            name: lang === 'vi' ? 'Kiến thức kỹ thuật' : 'Technical Knowledge',
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="${robotsMeta}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="vi" href="${viUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="x-default" href="${viUrl}" />

  <!-- Open Graph / Social Media -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="HAILAM E&amp;C" />
  <meta property="og:locale" content="${ogLocale}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:secure_url" content="${ogImage}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonicalUrl}" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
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
    ${previewBannerHtml}
    ${buildHeader(lang, peerHref)}
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div id="react-knowledge-root">
        ${buildHubStaticFallback(lang, opts.allArticles)}
      </div>
    </main>
    ${buildFooter(lang)}
  </div>
  <script type="module" src="/src/knowledge-entry.tsx"></script>
</body>
</html>
`;
}

function writeOut(relPath: string, content: string): void {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

export function cleanupObsoleteKnowledgeArticlePages(
  published: readonly KnowledgeArticle[],
  rootDir: string = ROOT
): { removedFiles: string[]; removedUrls: Set<string> } {
  const activeSlugs = new Set(published.map((a) => a.slug));
  const removedFiles: string[] = [];
  const removedUrls = new Set<string>();

  for (const lang of ['vi', 'en'] as const) {
    const knowledgeDir = path.join(rootDir, lang, 'knowledge');
    if (!fs.existsSync(knowledgeDir)) continue;
    for (const entry of fs.readdirSync(knowledgeDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (activeSlugs.has(entry.name)) continue;

      const articleDir = path.join(knowledgeDir, entry.name);
      const htmlPath = path.join(articleDir, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;

      const html = fs.readFileSync(htmlPath, 'utf-8');
      if (!isGeneratorOwnedArticleHtml(html)) continue;

      fs.unlinkSync(htmlPath);
      removedFiles.push(`${lang}/knowledge/${entry.name}/index.html`);
      removedUrls.add(`https://hailamec.com/${lang}/knowledge/${entry.name}/`);

      // Remove directory only if no manually authored/unrelated files remain inside
      if (fs.readdirSync(articleDir).length === 0) {
        fs.rmdirSync(articleDir);
      }
    }
  }

  return { removedFiles, removedUrls };
}

function stripManagedSitemapBlock(xml: string): string {
  const startIdx = xml.indexOf(SITEMAP_MANAGED_START);
  const endIdx = xml.indexOf(SITEMAP_MANAGED_END);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) return xml;
  const before = xml.slice(0, startIdx).replace(/[ \t]*$/, '').replace(/\r?\n$/, '');
  const after = xml.slice(endIdx + SITEMAP_MANAGED_END.length).replace(/^\r?\n/, '');
  return `${before}\n${after}`;
}

function removeSitemapUrlsByLoc(xml: string, locSet: ReadonlySet<string>): string {
  if (locSet.size === 0) return xml;
  return xml.replace(/[ \t]*<url>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<\/url>\r?\n?/g, (block, loc: string) =>
    locSet.has(loc.trim()) ? '' : block
  );
}

export function reconcileSitemapWithKnowledgeUrls(
  published: readonly KnowledgeArticle[],
  rootDir: string = ROOT,
  removedOwnedUrls: ReadonlySet<string> = new Set()
): void {
  const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
  let xml = fs.readFileSync(sitemapPath, 'utf-8');

  // 1. Clear previously managed dynamic article block & any legacy removed generator-owned URLs
  xml = stripManagedSitemapBlock(xml);
  xml = removeSitemapUrlsByLoc(xml, removedOwnedUrls);

  // 2. Ensure static hub URLs exist outside the managed article block
  const hubEntries = [
    {
      loc: 'https://hailamec.com/vi/knowledge/',
      vi: 'https://hailamec.com/vi/knowledge/',
      en: 'https://hailamec.com/en/knowledge/',
    },
    {
      loc: 'https://hailamec.com/en/knowledge/',
      vi: 'https://hailamec.com/vi/knowledge/',
      en: 'https://hailamec.com/en/knowledge/',
    },
  ];
  const missingHubs = hubEntries
    .filter((e) => !xml.includes(`<loc>${e.loc}</loc>`))
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <xhtml:link rel="alternate" hreflang="vi" href="${e.vi}" />
    <xhtml:link rel="alternate" hreflang="en" href="${e.en}" />
  </url>`
    );

  // 3. Build current managed article block (omitting any loc already authored outside the block)
  const articleEntries: Array<{ loc: string; vi: string; en: string }> = [];
  for (const article of published) {
    const vi = `https://hailamec.com/vi/knowledge/${article.slug}/`;
    const en = `https://hailamec.com/en/knowledge/${article.slug}/`;
    if (!xml.includes(`<loc>${vi}</loc>`)) articleEntries.push({ loc: vi, vi, en });
    if (!xml.includes(`<loc>${en}</loc>`)) articleEntries.push({ loc: en, vi, en });
  }

  const managedBlock =
    articleEntries.length > 0
      ? [
          `  ${SITEMAP_MANAGED_START}`,
          ...articleEntries.map(
            (e) => `  <url>
    <loc>${e.loc}</loc>
    <xhtml:link rel="alternate" hreflang="vi" href="${e.vi}" />
    <xhtml:link rel="alternate" hreflang="en" href="${e.en}" />
  </url>`
          ),
          `  ${SITEMAP_MANAGED_END}`,
        ].join('\n')
      : '';

  const insertParts = [...missingHubs, ...(managedBlock ? [managedBlock] : [])];
  const normalizedBase = xml.replace(/\s*<\/urlset>\s*$/, '\n</urlset>\n');
  const finalXml =
    insertParts.length > 0
      ? normalizedBase.replace('</urlset>', `${insertParts.join('\n')}\n</urlset>`)
      : normalizedBase;

  fs.writeFileSync(sitemapPath, finalXml, 'utf-8');
}

function runCli(): void {
  const duplicateTopicIds = findDuplicateTopicIds(getVisibleArticles());
  if (duplicateTopicIds.length > 0) {
    console.error(`Duplicate topicId(s) detected: ${duplicateTopicIds.join(', ')}`);
    process.exit(1);
  }

  const publishedStandalone = getPublishedStandaloneArticles();
  const { removedFiles, removedUrls } = cleanupObsoleteKnowledgeArticlePages(publishedStandalone);

  writeOut('vi/knowledge/index.html', buildHubPageHtml('vi'));
  writeOut('en/knowledge/index.html', buildHubPageHtml('en'));

  for (const article of publishedStandalone) {
    writeOut(`vi/knowledge/${article.slug}/index.html`, buildArticleDetailHtml(article, 'vi'));
    writeOut(`en/knowledge/${article.slug}/index.html`, buildArticleDetailHtml(article, 'en'));
  }

  reconcileSitemapWithKnowledgeUrls(publishedStandalone, ROOT, removedUrls);

  console.log(
    `Generated 2 Knowledge Hub pages + ${publishedStandalone.length * 2} standalone article detail pages + removed ${removedFiles.length} obsolete generated page(s) + reconciled public/sitemap.xml`
  );
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runCli();
}
