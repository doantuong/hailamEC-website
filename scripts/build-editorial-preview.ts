import fs from 'node:fs';
import path from 'node:path';
import { build as viteBuild } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { validateAndBuildCatalog, type CatalogImportResult } from './import-video-catalog';
import { buildArticleDetailHtml, buildHubPageHtml } from './generate-knowledge-pages';
import { TOPIC_CONTENT_MAP } from '../content/video-topics-content';
import {
  BASE_KNOWLEDGE_ARTICLES,
  buildEditorialPreviewCatalog,
} from '../src/knowledge/articles';
import type { KnowledgeArticle } from '../src/knowledge/types';

const ROOT = path.resolve(import.meta.dirname, '..');
const CSV_PATH = path.join(ROOT, 'content/video-catalog.csv');
const PREVIEW_SRC_DIR = path.join(ROOT, '.preview-src');
const PREVIEW_OUT_DIR = path.join(ROOT, 'dist-preview');

function buildPreviewData(): {
  entries: KnowledgeArticle[];
  countsByStatus: CatalogImportResult['countsByStatus'];
} {
  const rawCsv = fs.readFileSync(CSV_PATH, 'utf-8');
  const validation = validateAndBuildCatalog(rawCsv, {
    contentMap: TOPIC_CONTENT_MAP,
    requireRichContent: true,
    mode: 'preview',
  });
  if (validation.errors.length > 0) {
    for (const e of validation.errors) {
      console.error(`[ERROR] row ${e.rowNumber} (${e.field}): ${e.message}`);
    }
    process.exit(1);
  }
  return {
    entries: validation.publishedEntries,
    countsByStatus: validation.countsByStatus,
  };
}

async function main(): Promise<void> {
  const { entries: previewVideoEntries, countsByStatus } = buildPreviewData();
  const allPreviewArticles = buildEditorialPreviewCatalog(
    previewVideoEntries,
    BASE_KNOWLEDGE_ARTICLES
  );
  const anchorCount = BASE_KNOWLEDGE_ARTICLES.filter(
    (a) => a.publicationStatus === 'homepage_anchor'
  ).length;
  const previewCounts = {
    published: countsByStatus.published,
    readyForReview: countsByStatus.ready_for_review,
  };

  // Ensure clean isolated temporary directories outside public/ and dist/
  fs.rmSync(PREVIEW_SRC_DIR, { recursive: true, force: true });
  fs.mkdirSync(PREVIEW_SRC_DIR, { recursive: true });

  const previewModulePath = path.join(PREVIEW_SRC_DIR, 'preview-catalog.ts');
  fs.writeFileSync(
    previewModulePath,
    `// TEMPORARY ISOLATED EDITORIAL PREVIEW MODULE — NEVER USED IN PRODUCTION BUILD.\nimport type { KnowledgeArticle } from '${path.join(ROOT, 'src/knowledge/types').replace(/\\/g, '/')}';\nexport const PUBLISHED_VIDEO_CATALOG: readonly KnowledgeArticle[] = ${JSON.stringify(previewVideoEntries, null, 2)};\n`,
    'utf-8'
  );

  // Wave 1 editorial preview candidates — kept strictly outside production bundles
  const PREVIEW_WAVE1_FEATURED_IDS = [
    'HLVID-005',
    'HLVID-006',
    'HLVID-008',
    'HLVID-009',
    'HLVID-011',
    'HLVID-012',
    'HLVID-014',
    'HLVID-032',
    'HLVID-033',
    'HLVID-034',
  ];
  const previewFeaturedPath = path.join(PREVIEW_SRC_DIR, 'preview-featured.ts');
  fs.writeFileSync(
    previewFeaturedPath,
    `// TEMPORARY ISOLATED EDITORIAL PREVIEW MODULE — NEVER USED IN PRODUCTION BUILD.\nexport const FEATURED_VIDEO_TOPIC_IDS: readonly string[] = ${JSON.stringify(PREVIEW_WAVE1_FEATURED_IDS)};\n`,
    'utf-8'
  );

  // Generate isolated preview HTML entry files referencing /src/knowledge-entry.tsx
  const input: Record<string, string> = {};
  const writePreviewHtml = (rel: string, html: string) => {
    const outPath = path.join(PREVIEW_SRC_DIR, rel);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    // Adjust module src path so Vite resolves it from root
    fs.writeFileSync(outPath, html, 'utf-8');
    return outPath;
  };

  input.viKnowledge = writePreviewHtml(
    'vi/knowledge/index.html',
    buildHubPageHtml('vi', { isPreview: true, allArticles: allPreviewArticles, previewCounts })
  );
  input.enKnowledge = writePreviewHtml(
    'en/knowledge/index.html',
    buildHubPageHtml('en', { isPreview: true, allArticles: allPreviewArticles, previewCounts })
  );

  for (const entry of previewVideoEntries) {
    input[`vi_${entry.slug}`] = writePreviewHtml(
      `vi/knowledge/${entry.slug}/index.html`,
      buildArticleDetailHtml(entry, 'vi', { isPreview: true, allArticles: allPreviewArticles })
    );
    input[`en_${entry.slug}`] = writePreviewHtml(
      `en/knowledge/${entry.slug}/index.html`,
      buildArticleDetailHtml(entry, 'en', { isPreview: true, allArticles: allPreviewArticles })
    );
  }

  // Build isolated dist-preview/ without touching dist/, public/, or src/knowledge/generated-video-catalog.ts
  await viteBuild({
    root: ROOT,
    base: '/',
    plugins: [
      {
        name: 'hailam-editorial-preview-catalog',
        enforce: 'pre',
        resolveId(source, importer) {
          const normImporter = importer ? importer.replace(/\\/g, '/') : '';
          if (
            (source === './generated-video-catalog' || source === './generated-video-catalog.ts') &&
            normImporter.includes('/src/knowledge/articles.ts')
          ) {
            return previewModulePath;
          }
          if (
            (source === '../knowledge/featured-priority' || source === '../knowledge/featured-priority.ts') &&
            normImporter.includes('/src/components/FeaturedVideos.tsx')
          ) {
            return previewFeaturedPath;
          }
          return null;
        },
      },
      react(),
      tailwindcss(),
    ],
    build: {
      outDir: PREVIEW_OUT_DIR,
      emptyOutDir: true,
      rollupOptions: { input },
    },
  });

  // Flatten .preview-src/ prefix inside dist-preview/ so routes match /vi/knowledge/... cleanly
  const nestedSrc = path.join(PREVIEW_OUT_DIR, '.preview-src');
  if (fs.existsSync(nestedSrc)) {
    fs.cpSync(nestedSrc, PREVIEW_OUT_DIR, { recursive: true });
    fs.rmSync(nestedSrc, { recursive: true, force: true });
  }

  // Clean temporary source dir
  fs.rmSync(PREVIEW_SRC_DIR, { recursive: true, force: true });

  console.log(
    `Editorial preview build OK: ${allPreviewArticles.length} unique hub entries (${anchorCount} anchors + ${countsByStatus.published} published + ${countsByStatus.ready_for_review} ready_for_review; excluded draft=${countsByStatus.draft}, archived=${countsByStatus.archived}) -> dist-preview/ (2 hub pages + ${previewVideoEntries.length * 2} detail pages). Production dist/ untouched.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
