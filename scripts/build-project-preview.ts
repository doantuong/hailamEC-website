import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build as viteBuild } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { CapabilityDiagram } from '../src/components/projects/CapabilityDiagram';
import { createNodeMediaInspector } from '../src/projects/media-inspection.node';
import {
  buildProjectCaseStudyBySlug,
  buildProjectPortfolioCollection,
} from '../src/projects/public-view-models';
import { getPublishedProjects } from '../src/projects/registry';
import {
  buildProjectCaseStudyPageHtml,
  buildProjectHubPageHtml,
} from './generate-project-pages';
import {
  PROJECT_PREVIEW_FIXTURES,
  PROJECT_PREVIEW_RECORDS,
} from './fixtures/project-preview-fixtures';

const ROOT = path.resolve(import.meta.dirname, '..');
const PREVIEW_SRC_DIR = path.join(ROOT, '.project-preview-src');
const PREVIEW_MEDIA_PUBLIC_DIR = path.join(PREVIEW_SRC_DIR, 'public');
const PREVIEW_OUT_DIR = path.join(ROOT, 'dist-project-preview');
const PREVIEW_ZIP_PATH = '/tmp/hailam-phase12d5-project-preview.zip';

function emitPreviewSvgAssets(): void {
  for (const fixture of PROJECT_PREVIEW_FIXTURES) {
    const svgBody = renderToStaticMarkup(
      React.createElement(CapabilityDiagram, {
        type: fixture.diagramType,
        lang: 'vi',
        detail: 'full',
      })
    );
    const svgFile =
      svgBody.startsWith('<?xml')
        ? svgBody
        : `<?xml version="1.0" encoding="UTF-8"?>\n${svgBody}\n`;

    const outPath = path.join(PREVIEW_MEDIA_PUBLIC_DIR, fixture.mediaRelPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, svgFile, 'utf-8');
  }
}

function writePreviewEntry(): string {
  const entryPath = path.join(PREVIEW_SRC_DIR, 'preview-entry.ts');
  const siteHeaderController = path
    .join(ROOT, 'src/navigation/site-header-controller.ts')
    .replace(/\\/g, '/');
  const hubInteractions = path
    .join(ROOT, 'src/projects/project-hub-interactions.ts')
    .replace(/\\/g, '/');

  // Dedicated preview entry: ZERO analytics, consent banner, or floating contact imports.
  const entrySource = `import { initSiteHeader } from '${siteHeaderController}';
import { initProjectHubInteractions } from '${hubInteractions}';

function getLang(): 'vi' | 'en' {
  if (window.location.pathname.startsWith('/en')) return 'en';
  return 'vi';
}

function bootPreview(): void {
  const lang = getLang();
  initSiteHeader({
    lang,
    baseUrl: '/',
    allowProjectRoutes: true,
  });
  initProjectHubInteractions(document);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootPreview, { once: true });
} else {
  bootPreview();
}
`;
  fs.writeFileSync(entryPath, entrySource, 'utf-8');
  return entryPath;
}

function writePreviewHtml(relPath: string, html: string): string {
  const outPath = path.join(PREVIEW_SRC_DIR, relPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf-8');
  return outPath;
}

function createPortableZip(): boolean {
  const pyScript = `
import os, zipfile
src = ${JSON.stringify(PREVIEW_OUT_DIR)}
dst = ${JSON.stringify(PREVIEW_ZIP_PATH)}
if os.path.exists(dst):
    os.remove(dst)
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in sorted(dirs) if d not in ('node_modules', '.git')]
        for f in sorted(files):
            if f.startswith('.env'):
                continue
            full = os.path.join(root, f)
            arc = os.path.relpath(full, src)
            zf.write(full, arc)
print(dst)
`;
  try {
    execFileSync('python3', ['-c', pyScript], { stdio: 'pipe' });
    return fs.existsSync(PREVIEW_ZIP_PATH);
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  // Clean isolated temporary workspace (never touches public/ or dist/)
  fs.rmSync(PREVIEW_SRC_DIR, { recursive: true, force: true });
  fs.mkdirSync(PREVIEW_SRC_DIR, { recursive: true });

  // Generate valid illustrative SVG media strictly outside public/
  emitPreviewSvgAssets();

  // Validate synthetic fixtures using the REAL production eligibility pipeline
  const inspectPreviewMedia = createNodeMediaInspector(PREVIEW_MEDIA_PUBLIC_DIR);
  const eligible = getPublishedProjects(PROJECT_PREVIEW_RECORDS, {
    inspectMediaFile: inspectPreviewMedia,
  });

  if (eligible.length !== PROJECT_PREVIEW_FIXTURES.length) {
    throw new Error(
      `Expected all ${PROJECT_PREVIEW_FIXTURES.length} preview fixtures to pass validation, got ${eligible.length}.`
    );
  }

  writePreviewEntry();

  const scriptSrc = '/.project-preview-src/preview-entry.ts';
  const renderOptions = {
    isPreview: true,
    scriptSrc,
    hasPortfolioLink: true,
    ogImageOverride: '/hailam-ec-logo.png',
  };

  const viewModelOptions = { inspectMediaFile: inspectPreviewMedia };
  const input: Record<string, string> = {};

  for (const lang of ['vi', 'en'] as const) {
    const collection = buildProjectPortfolioCollection(
      lang,
      PROJECT_PREVIEW_RECORDS,
      viewModelOptions
    );
    input[`${lang}Projects`] = writePreviewHtml(
      `${lang}/projects/index.html`,
      buildProjectHubPageHtml(collection, renderOptions)
    );

    for (const record of eligible) {
      const detail = buildProjectCaseStudyBySlug(
        record.slug,
        lang,
        PROJECT_PREVIEW_RECORDS,
        viewModelOptions
      );
      if (!detail) {
        throw new Error(`Failed to build preview detail view model for ${record.slug} (${lang}).`);
      }
      input[`${lang}Project_${record.slug}`] = writePreviewHtml(
        `${lang}/projects/${record.slug}/index.html`,
        buildProjectCaseStudyPageHtml(detail, renderOptions)
      );
    }
  }

  // Build isolated dist-project-preview/ with configFile: false & publicDir: false
  // so ONLY the 18 synthetic project preview pages are emitted (zero sitemap/robots/analytics leak).
  await viteBuild({
    root: ROOT,
    base: '/',
    configFile: false,
    publicDir: false,
    plugins: [react(), tailwindcss()],
    build: {
      outDir: PREVIEW_OUT_DIR,
      emptyOutDir: true,
      rollupOptions: { input },
    },
  });

  // Flatten .project-preview-src/ prefix inside dist-project-preview/
  const nestedSrc = path.join(PREVIEW_OUT_DIR, '.project-preview-src');
  if (fs.existsSync(nestedSrc)) {
    fs.cpSync(nestedSrc, PREVIEW_OUT_DIR, { recursive: true });
    fs.rmSync(nestedSrc, { recursive: true, force: true });
  }

  // Copy isolated preview SVG media and header logo into dist-project-preview/
  fs.cpSync(
    path.join(PREVIEW_MEDIA_PUBLIC_DIR, 'projects'),
    path.join(PREVIEW_OUT_DIR, 'projects'),
    { recursive: true }
  );
  const logoSrc = path.join(ROOT, 'public/hailam-ec-logo.png');
  if (fs.existsSync(logoSrc)) {
    fs.copyFileSync(logoSrc, path.join(PREVIEW_OUT_DIR, 'hailam-ec-logo.png'));
  }

  // Remove temporary source dir
  fs.rmSync(PREVIEW_SRC_DIR, { recursive: true, force: true });

  const zipCreated = createPortableZip();
  const totalPages = 2 + eligible.length * 2;
  console.log(
    `Project preview build OK: ${eligible.length} synthetic records -> dist-project-preview/ (2 hub pages + ${
      eligible.length * 2
    } detail pages = ${totalPages} HTML pages).${
      zipCreated ? ` Portable ZIP: ${PREVIEW_ZIP_PATH}` : ''
    } Production dist/ and public/ untouched.`
  );
}

main().catch((err) => {
  fs.rmSync(PREVIEW_SRC_DIR, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
