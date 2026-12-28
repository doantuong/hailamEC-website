import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CALCULATOR_SPECS, CalculatorMeta, Lang } from '../src/engineering/formulas';
import {
  renderSiteHeader,
  renderSiteHeaderNoJsStyle,
} from './lib/render-site-header';

const ROOT = path.resolve(import.meta.dirname, '..');

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStaticPageShell(opts: {
  lang: Lang;
  urlPath: string;
  heading: string;
  intro: string;
  discipline: string;
  spec?: CalculatorMeta;
}): string {
  const { lang, urlPath, heading, intro, discipline, spec } = opts;
  const peerHref = spec
    ? `/${lang === 'vi' ? 'en' : 'vi'}/tools/${spec.slug}/`
    : `/${lang === 'vi' ? 'en' : 'vi'}/tools/`;
  const badgeText =
    lang === 'vi'
      ? 'Công cụ tính toán và tra cứu kỹ thuật trên trình duyệt'
      : 'Browser-Side Engineering Calculators & Reference Tools';

  const dataToolAttr = spec ? ` data-tool="${escapeHtml(spec.slug)}"` : '';
  const dataDedicatedAttr = spec ? ' data-dedicated="true"' : '';

  const fallbackLinks = CALCULATOR_SPECS.map(
    (s) =>
      `        <a href="/${lang}/tools/${s.slug}/" class="p-3.5 bg-white border border-slate-200 rounded-md text-sm font-semibold text-[#101B1A]">${escapeHtml(s.title[lang])}</a>`
  ).join('\n');

  const headerHtml = renderSiteHeader({
    lang,
    pageKind: spec ? 'calculator' : 'tools-hub',
    pathname: urlPath,
    baseUrl: '/',
    currentToolSlug: spec?.slug,
    alternateHref: peerHref,
    showPortfolioLink: false,
    includeTopBar: true,
    includeLegacyFallbackNav: true,
    includeMobileDrawerDialog: true,
  });

  return `<div class="min-h-screen bg-[#F5F8F7] text-[#172322]">
    ${headerHtml}
    ${renderSiteHeaderNoJsStyle()}
    <main class="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div class="mb-6">
        <div class="flex items-center gap-2 text-xs text-slate-600 mb-2">
          <span>${escapeHtml(discipline)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(badgeText)}</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-bold text-[#101B1A] tracking-tight">${escapeHtml(heading)}</h1>
        <p class="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl">${escapeHtml(intro)}${spec ? ` ${escapeHtml(spec.workedExample[lang])}` : ''}</p>
      </div>
      <div id="react-calculators-root"${dataToolAttr}${dataDedicatedAttr} data-static-chrome="true">
        <noscript>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
${fallbackLinks}
          </div>
        </noscript>
      </div>
    </main>
  </div>`;
}

function buildPageHtml(opts: {
  lang: Lang;
  urlPath: string;
  canonicalUrl: string;
  alternateVi?: string;
  alternateEn?: string;
  title: string;
  description: string;
  appName: string;
  featureList: string[];
  fallbackHeading: string;
  fallbackIntro: string;
  discipline: string;
  spec?: CalculatorMeta;
}): string {
  const ogImage = opts.lang === 'en' ? 'https://hailamec.com/og-image-en.jpg' : 'https://hailamec.com/og-image.jpg';
  const ogLocale = opts.lang === 'en' ? 'en_US' : 'vi_VN';

  const hreflangs = [
    opts.alternateVi ? `  <link rel="alternate" hreflang="vi" href="${opts.alternateVi}" />` : '',
    opts.alternateEn ? `  <link rel="alternate" hreflang="en" href="${opts.alternateEn}" />` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${opts.canonicalUrl}#webpage`,
        url: opts.canonicalUrl,
        name: opts.title,
        description: opts.description,
        inLanguage: opts.lang,
        isPartOf: { '@id': 'https://hailamec.com/#website' },
        about: { '@id': 'https://hailamec.com/#organization' },
        mainEntity: { '@id': `${opts.canonicalUrl}#webapp` },
        primaryImageOfPage: { '@type': 'ImageObject', url: ogImage },
      },
      {
        '@type': 'WebApplication',
        '@id': `${opts.canonicalUrl}#webapp`,
        name: opts.appName,
        url: opts.canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web Browser',
        browserRequirements: 'Requires JavaScript',
        inLanguage: opts.lang,
        description: opts.description,
        featureList: opts.featureList,
        creator: { '@id': 'https://hailamec.com/#organization' },
        publisher: { '@id': 'https://hailamec.com/#organization' },
      },
    ],
  };

  const bodyShell = buildStaticPageShell({
    lang: opts.lang,
    urlPath: opts.urlPath,
    heading: opts.fallbackHeading,
    intro: opts.fallbackIntro,
    discipline: opts.discipline,
    spec: opts.spec,
  });

  return `<!DOCTYPE html>
<html lang="${opts.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(opts.title)}</title>
  <meta name="description" content="${escapeHtml(opts.description)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${opts.canonicalUrl}" />
${hreflangs ? hreflangs + '\n' : ''}
  <!-- Open Graph / Social Media -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Hải Lam E&amp;C" />
  <meta property="og:locale" content="${ogLocale}" />
  <meta property="og:url" content="${opts.canonicalUrl}" />
  <meta property="og:title" content="${escapeHtml(opts.title)}" />
  <meta property="og:description" content="${escapeHtml(opts.description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:secure_url" content="${ogImage}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${opts.canonicalUrl}" />
  <meta name="twitter:title" content="${escapeHtml(opts.title)}" />
  <meta name="twitter:description" content="${escapeHtml(opts.description)}" />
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
  <link rel="stylesheet" href="/src/tools.css">
  <link rel="stylesheet" href="/src/navigation/site-header-base.css">
  <link rel="stylesheet" href="/src/navigation/navigation.css">
  <link rel="stylesheet" href="/src/navigation/mobile-drawer.css">
</head>
<body class="bg-[#F5F8F7] text-[#172322]">
  ${bodyShell}
  <script type="module" src="/src/tools-entry.tsx"></script>
</body>
</html>
`;
}

function writeOut(relPath: string, content: string): void {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

export interface GenerateToolsPagesOptions {
  /** Defaults to false so HTML regeneration never overwrites the full multi-section public/sitemap.xml. */
  writeSitemap?: boolean;
}

function buildLegacyToolsSitemapXml(): string {
  const sitemapLines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    '  <url>',
    '    <loc>https://hailamec.com/vi/</loc>',
    '    <xhtml:link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/" />',
    '    <xhtml:link rel="alternate" hreflang="en" href="https://hailamec.com/en/" />',
    '    <xhtml:link rel="alternate" hreflang="x-default" href="https://hailamec.com/" />',
    '  </url>',
    '  <url>',
    '    <loc>https://hailamec.com/en/</loc>',
    '    <xhtml:link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/" />',
    '    <xhtml:link rel="alternate" hreflang="en" href="https://hailamec.com/en/" />',
    '    <xhtml:link rel="alternate" hreflang="x-default" href="https://hailamec.com/" />',
    '  </url>',
    '  <url>',
    '    <loc>https://hailamec.com/tools.html</loc>',
    '  </url>',
    '  <url>',
    '    <loc>https://hailamec.com/vi/tools/</loc>',
    '    <xhtml:link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/tools/" />',
    '    <xhtml:link rel="alternate" hreflang="en" href="https://hailamec.com/en/tools/" />',
    '  </url>',
    '  <url>',
    '    <loc>https://hailamec.com/en/tools/</loc>',
    '    <xhtml:link rel="alternate" hreflang="vi" href="https://hailamec.com/vi/tools/" />',
    '    <xhtml:link rel="alternate" hreflang="en" href="https://hailamec.com/en/tools/" />',
    '  </url>',
  ];

  for (const spec of CALCULATOR_SPECS) {
    const viUrl = `https://hailamec.com/vi/tools/${spec.slug}/`;
    const enUrl = `https://hailamec.com/en/tools/${spec.slug}/`;
    for (const locUrl of [viUrl, enUrl]) {
      sitemapLines.push(
        '  <url>',
        `    <loc>${locUrl}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="vi" href="${viUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
        '  </url>'
      );
    }
  }

  sitemapLines.push('</urlset>', '');
  return sitemapLines.join('\n');
}

export function generateToolsPages(options: GenerateToolsPagesOptions = {}): number {
  const featureListVi = CALCULATOR_SPECS.map((s) => s.title.vi);
  const featureListEn = CALCULATOR_SPECS.map((s) => s.title.en);

  // 1. Preserve /tools.html
  writeOut(
    'tools.html',
    buildPageHtml({
      lang: 'vi',
      urlPath: '/tools.html',
      canonicalUrl: 'https://hailamec.com/tools.html',
      alternateVi: 'https://hailamec.com/vi/tools/',
      alternateEn: 'https://hailamec.com/en/tools/',
      title: 'Bộ công cụ tính toán điện, PLC, I/O và 4–20 mA | Hải Lam E&C',
      description:
        'Trang công cụ tính toán kỹ thuật tổng hợp trên trình duyệt: sụt áp 3 pha, dòng động cơ định mức, PLC analog scaling, I/O và vòng dòng 4–20 mA.',
      appName: 'Công cụ tính toán và tra cứu kỹ thuật | Hải Lam E&C',
      featureList: featureListVi,
      fallbackHeading: 'Công cụ tính toán và tra cứu kỹ thuật',
      fallbackIntro:
        'Bộ công cụ tính toán kỹ thuật điện, đo lường và tự động hóa chạy trực tiếp trên trình duyệt, không lưu dữ liệu người dùng trên máy chủ.',
      discipline: 'Hải Lam E&C Engineering Hub',
    })
  );

  // 2. Bilingual hubs /vi/tools/ & /en/tools/
  writeOut(
    'vi/tools/index.html',
    buildPageHtml({
      lang: 'vi',
      urlPath: '/vi/tools/',
      canonicalUrl: 'https://hailamec.com/vi/tools/',
      alternateVi: 'https://hailamec.com/vi/tools/',
      alternateEn: 'https://hailamec.com/en/tools/',
      title: 'Công cụ tính toán và tra cứu kỹ thuật | Hải Lam E&C',
      description:
        'Bộ công cụ tính toán và tra cứu kỹ thuật sơ bộ độ sụt áp, dòng động cơ định mức, PLC Analog Scaling, PLC I/O và vòng dòng 4–20 mA.',
      appName: 'Công cụ tính toán và tra cứu kỹ thuật | Hải Lam E&C',
      featureList: featureListVi,
      fallbackHeading: 'Công cụ tính toán và tra cứu kỹ thuật',
      fallbackIntro:
        'Bộ công cụ tính toán và tra cứu kỹ thuật điện, đo lường và tự động hóa chạy trực tiếp trên trình duyệt, không lưu dữ liệu người dùng trên máy chủ.',
      discipline: 'Hải Lam E&C Engineering Hub',
    })
  );

  writeOut(
    'en/tools/index.html',
    buildPageHtml({
      lang: 'en',
      urlPath: '/en/tools/',
      canonicalUrl: 'https://hailamec.com/en/tools/',
      alternateVi: 'https://hailamec.com/vi/tools/',
      alternateEn: 'https://hailamec.com/en/tools/',
      title: 'Engineering Calculators & Reference Tools | Hải Lam E&C',
      description:
        'Browser-based preliminary calculation tools for 3-phase voltage drop, motor rated current, PLC analog scaling, PLC I/O estimation, and 4–20 mA loops.',
      appName: 'Engineering Calculators & Reference Tools | Hải Lam E&C',
      featureList: featureListEn,
      fallbackHeading: 'Engineering Calculators & Reference Tools',
      fallbackIntro:
        'Client-side electrical, instrumentation, and automation calculation aids running directly in your browser without server data storage.',
      discipline: 'Hải Lam E&C Engineering Hub',
    })
  );

  // 3. Dedicated bilingual pages for all 5 calculators
  for (const spec of CALCULATOR_SPECS as readonly CalculatorMeta[]) {
    const viUrl = `https://hailamec.com/vi/tools/${spec.slug}/`;
    const enUrl = `https://hailamec.com/en/tools/${spec.slug}/`;

    writeOut(
      `vi/tools/${spec.slug}/index.html`,
      buildPageHtml({
        lang: 'vi',
        urlPath: `/vi/tools/${spec.slug}/`,
        canonicalUrl: viUrl,
        alternateVi: viUrl,
        alternateEn: enUrl,
        title: spec.seoTitle.vi,
        description: spec.seoDescription.vi,
        appName: spec.title.vi,
        featureList: [spec.title.vi],
        fallbackHeading: spec.title.vi,
        fallbackIntro: spec.purpose.vi,
        discipline: spec.discipline.vi,
        spec,
      })
    );

    writeOut(
      `en/tools/${spec.slug}/index.html`,
      buildPageHtml({
        lang: 'en',
        urlPath: `/en/tools/${spec.slug}/`,
        canonicalUrl: enUrl,
        alternateVi: viUrl,
        alternateEn: enUrl,
        title: spec.seoTitle.en,
        description: spec.seoDescription.en,
        appName: spec.title.en,
        featureList: [spec.title.en],
        fallbackHeading: spec.title.en,
        fallbackIntro: spec.purpose.en,
        discipline: spec.discipline.en,
        spec,
      })
    );
  }

  const count = 2 + CALCULATOR_SPECS.length * 2 + 1;

  if (options.writeSitemap) {
    writeOut('public/sitemap.xml', buildLegacyToolsSitemapXml());
    console.log(`Generated ${count} static tool HTML entry files + public/sitemap.xml`);
  } else {
    console.log(`Generated ${count} static tool HTML entry files (html-only; public/sitemap.xml untouched)`);
  }

  return count;
}

const isDirectExecution =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  const writeSitemap = process.argv.includes('--write-sitemap');
  generateToolsPages({ writeSitemap });
}
