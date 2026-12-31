import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EngineeringSamplesPage } from '../src/components/engineering-samples/EngineeringSamplesPage';
import { SAMPLE_PROJECT } from '../src/engineering-samples/index';
import type { SampleLanguage, SampleProject } from '../src/engineering-samples/types';
import { ENABLED_SERVICE_PAGES } from '../src/services/registry';
import type { ServicePageData } from '../src/services/types';
import { renderSiteHeader, renderSiteHeaderNoJsStyle } from './lib/render-site-header';

const ROOT = path.resolve(import.meta.dirname, '..');
export const GENERATED_ENGINEERING_SAMPLES_MARKER = '<!-- hailam-generated:engineering-samples -->';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildFooter(
  lang: SampleLanguage,
  enabledServices: readonly ServicePageData[]
): string {
  const homeHref = `/${lang}/`;
  const knowledgeHref = `/${lang}/knowledge/`;
  const toolsHref = `/${lang}/tools/`;
  const tagline =
    lang === 'vi'
      ? 'Đo lường &amp; Điều khiển · Tự động hóa · Điện công nghiệp<br />Giải pháp kỹ thuật dự án và dịch vụ kỹ thuật thuê ngoài.'
      : 'Instrumentation &amp; Control · Automation · Industrial Electrical<br />Industrial Engineering &amp; Remote Engineering Services.';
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

  return `<footer class="border-t border-[#55E6C1]/20 bg-[#101B1A] text-slate-300">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <p class="text-base font-bold text-white">Hải Lam E&amp;C</p>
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

export function buildEngineeringSamplesPageHtml(
  lang: SampleLanguage,
  project: SampleProject = SAMPLE_PROJECT,
  enabledServices: readonly ServicePageData[] = ENABLED_SERVICE_PAGES
): string {
  const viUrl = 'https://hailamec.com/vi/engineering-samples/';
  const enUrl = 'https://hailamec.com/en/engineering-samples/';
  const canonicalUrl = lang === 'vi' ? viUrl : enUrl;
  const peerHref = lang === 'vi' ? '/en/engineering-samples/' : '/vi/engineering-samples/';

  const title =
    lang === 'vi'
      ? 'Hồ sơ kỹ thuật mẫu | Hải Lam E&C'
      : 'Engineering Sample Portfolio | Hải Lam E&C';

  const description =
    lang === 'vi'
      ? 'Khám phá cách Hải Lam E&C xây dựng, quản lý và đối chiếu dữ liệu kỹ thuật từ P&ID, Instrument Index đến I/O List, Loop Diagram và báo cáo rà soát hồ sơ.'
      : 'Explore how Hải Lam E&C develops and cross-checks engineering documentation, from P&IDs and instrument indexes to I/O lists, loop diagrams and engineering review reports.';

  const mainContentHtml = renderToStaticMarkup(
    React.createElement(EngineeringSamplesPage, { lang, project })
  );

  return `<!DOCTYPE html>
${GENERATED_ENGINEERING_SAMPLES_MARKER}
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="noindex,follow" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="vi" href="${viUrl}" />
  <link rel="alternate" hreflang="en" href="${enUrl}" />
  <link rel="alternate" hreflang="x-default" href="${viUrl}" />

  <!-- Google Fonts: Inter & JetBrains Mono (non-render-blocking) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" media="print" onload="this.media='all'">
  <noscript>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap">
  </noscript>
  <link rel="stylesheet" href="/src/engineering-samples/engineering-samples.css">
  <link rel="stylesheet" href="/src/navigation/site-header-base.css">
  <link rel="stylesheet" href="/src/navigation/navigation.css">
  <link rel="stylesheet" href="/src/navigation/mobile-drawer.css">
</head>
<body class="bg-white text-[#202B29]">
  <div class="min-h-screen flex flex-col">
    ${renderSiteHeader({
      lang,
      pageKind: 'engineering-samples',
      pathname: `/${lang}/engineering-samples/`,
      baseUrl: '/',
      alternateHref: peerHref,
      showPortfolioLink: false,
      includeTopBar: true,
      includeLegacyFallbackNav: true,
      includeMobileDrawerDialog: true,
    })}
    ${renderSiteHeaderNoJsStyle()}
    <main id="main-content" class="flex-1">
      ${mainContentHtml}
    </main>
    ${buildFooter(lang, enabledServices)}
  </div>
  <script type="module" src="/src/engineering-samples-entry.tsx"></script>
</body>
</html>
`;
}

function writeOut(rootDir: string, relPath: string, content: string): void {
  const fullPath = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

export function generateEngineeringSamplePages(
  rootDir: string = ROOT
): { generated: number; files: string[] } {
  const files = [
    'vi/engineering-samples/index.html',
    'en/engineering-samples/index.html',
  ];
  writeOut(rootDir, files[0], buildEngineeringSamplesPageHtml('vi'));
  writeOut(rootDir, files[1], buildEngineeringSamplesPageHtml('en'));
  return { generated: files.length, files };
}

function runCli(): void {
  const { generated, files } = generateEngineeringSamplePages(ROOT);
  console.log(
    `Generated ${generated} bilingual engineering sample foundation page(s): ${files.join(', ')} (sitemap untouched)`
  );
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  runCli();
}
