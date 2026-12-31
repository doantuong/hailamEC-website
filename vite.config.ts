import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

const GENERATED_ARTICLE_MARKER = '<!-- hailam-generated:knowledge-article -->';

function loadPublishedKnowledgeSlugs(): Set<string> | null {
  const catalogPath = path.resolve(__dirname, 'src/knowledge/generated-video-catalog.ts');
  if (!fs.existsSync(catalogPath)) return null;
  const source = fs.readFileSync(catalogPath, 'utf-8');
  const marker = 'export const PUBLISHED_VIDEO_CATALOG: readonly KnowledgeArticle[] = ';
  const idx = source.indexOf(marker);
  if (idx === -1) return null;
  const jsonText = source.slice(idx + marker.length).trim().replace(/;\s*$/, '');
  try {
    const entries = JSON.parse(jsonText) as Array<{ slug?: string; publicationStatus?: string }>;
    return new Set(
      entries
        .filter((e) => e && typeof e.slug === 'string' && (!e.publicationStatus || e.publicationStatus === 'published'))
        .map((e) => e.slug as string)
    );
  } catch {
    return null;
  }
}

function isGeneratorOwnedArticleHtml(html: string): boolean {
  if (html.includes(GENERATED_ARTICLE_MARKER)) return true;
  return (
    html.includes('<script type="module" src="/src/knowledge-entry.tsx"></script>') &&
    html.includes('class="knowledge-article-prose mx-auto rounded-md border border-slate-200 bg-white') &&
    html.includes('aria-label="Breadcrumb"')
  );
}

function discoverKnowledgeDetailInputs(): Record<string, string> {
  const inputs: Record<string, string> = {};
  const publishedSlugs = loadPublishedKnowledgeSlugs();
  for (const lang of ['vi', 'en'] as const) {
    const dir = path.resolve(__dirname, lang, 'knowledge');
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const htmlPath = path.join(dir, entry.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, 'utf-8');
      if (publishedSlugs && isGeneratorOwnedArticleHtml(html) && !publishedSlugs.has(entry.name)) {
        continue;
      }
      inputs[`${lang}Knowledge_${entry.name}`] = htmlPath;
    }
  }
  return inputs;
}

const GENERATED_PROJECT_MARKER = '<!-- hailam-generated:project-page -->';

function loadPublishedProjectSlugs(): Set<string> {
  const dataPath = path.resolve(__dirname, 'src/projects/project-data.ts');
  if (!fs.existsSync(dataPath)) return new Set();
  const source = fs.readFileSync(dataPath, 'utf-8');
  if (/export\s+const\s+PROJECT_RECORDS[^=]*=\s*\[\s*\]\s*;/.test(source)) {
    return new Set();
  }
  const slugs = new Set<string>();
  const slugRegex = /\bslug\s*:\s*['"]([a-z0-9]+(?:-[a-z0-9]+)*)['"]/g;
  let match: RegExpExecArray | null;
  while ((match = slugRegex.exec(source)) !== null) {
    slugs.add(match[1]);
  }
  return slugs;
}

function discoverProjectInputs(): Record<string, string> {
  const inputs: Record<string, string> = {};
  const knownSlugs = loadPublishedProjectSlugs();
  if (knownSlugs.size === 0) return inputs;

  for (const lang of ['vi', 'en'] as const) {
    const dir = path.resolve(__dirname, lang, 'projects');
    if (!fs.existsSync(dir)) continue;

    const hubPath = path.join(dir, 'index.html');
    if (fs.existsSync(hubPath)) {
      const html = fs.readFileSync(hubPath, 'utf-8');
      if (html.includes(GENERATED_PROJECT_MARKER)) {
        inputs[`${lang}Projects`] = hubPath;
      }
    }

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (!knownSlugs.has(entry.name)) continue;
      const htmlPath = path.join(dir, entry.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, 'utf-8');
      if (html.includes(GENERATED_PROJECT_MARKER)) {
        inputs[`${lang}Project_${entry.name}`] = htmlPath;
      }
    }
  }
  return inputs;
}

function discoverServiceInputs(): Record<string, string> {
  const inputs: Record<string, string> = {};
  for (const lang of ['vi', 'en'] as const) {
    const dir = path.resolve(__dirname, lang, 'services');
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const htmlPath = path.join(dir, entry.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      inputs[`${lang}Service_${entry.name}`] = htmlPath;
    }
  }
  return inputs;
}

const GENERATED_ENGINEERING_SAMPLES_MARKER = '<!-- hailam-generated:engineering-samples -->';

function discoverEngineeringSampleInputs(): Record<string, string> {
  const inputs: Record<string, string> = {};
  for (const lang of ['vi', 'en'] as const) {
    const htmlPath = path.resolve(__dirname, lang, 'engineering-samples', 'index.html');
    if (!fs.existsSync(htmlPath)) continue;
    const html = fs.readFileSync(htmlPath, 'utf-8');
    if (html.includes(GENERATED_ENGINEERING_SAMPLES_MARKER)) {
      inputs[`${lang}EngineeringSamples`] = htmlPath;
    }
  }
  return inputs;
}

function getAllowedHosts(env: Record<string, string>): string[] | undefined {
    const hosts = new Set<string>();
    const appUrl = env.APP_URL || process.env.APP_URL;

    if (appUrl) {
      try {
        const hostname = new URL(appUrl).hostname.trim();
        if (hostname && !hostname.includes('*') && !hostname.startsWith('.')) {
          hosts.add(hostname);
        }
      } catch {
        // Ignore malformed APP_URL and fall back to Vite default host validation
      }
    }

    const extraHosts = env.VITE_ALLOWED_HOSTS || process.env.VITE_ALLOWED_HOSTS;
    if (extraHosts) {
      for (const rawHost of extraHosts.split(',')) {
        const hostname = rawHost.trim();
        if (hostname && !hostname.includes('*') && !hostname.startsWith('.')) {
          hosts.add(hostname);
        }
      }
    }

    return hosts.size > 0 ? Array.from(hosts) : undefined;
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const allowedHosts = getAllowedHosts(env);

    return {
      base: '/',
      server: {
        port: 3000,
        host: '0.0.0.0',
        ...(allowedHosts ? { allowedHosts } : {}),
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      preview: {
        port: 3000,
        host: '0.0.0.0',
        allowedHosts: Array.from(new Set([
          ...(allowedHosts ?? []),
          'ais-pre-bvkzplnqwxdxab3szspcnf-708755115976.asia-southeast1.run.app',
          'hailamec.com',
          'www.hailamec.com',
        ])),
      },
      plugins: [
        react(),
        tailwindcss()
      ],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.html'),
            vi: path.resolve(__dirname, 'vi/index.html'),
            en: path.resolve(__dirname, 'en/index.html'),
            tools: path.resolve(__dirname, 'tools.html'),
            viTools: path.resolve(__dirname, 'vi/tools/index.html'),
            enTools: path.resolve(__dirname, 'en/tools/index.html'),
            viVoltageDrop: path.resolve(__dirname, 'vi/tools/voltage-drop/index.html'),
            enVoltageDrop: path.resolve(__dirname, 'en/tools/voltage-drop/index.html'),
            viPlcScaling: path.resolve(__dirname, 'vi/tools/plc-analog-scaling/index.html'),
            enPlcScaling: path.resolve(__dirname, 'en/tools/plc-analog-scaling/index.html'),
            viMotorCurrent: path.resolve(__dirname, 'vi/tools/motor-rated-current/index.html'),
            enMotorCurrent: path.resolve(__dirname, 'en/tools/motor-rated-current/index.html'),
            viPlcIo: path.resolve(__dirname, 'vi/tools/plc-io-estimator/index.html'),
            enPlcIo: path.resolve(__dirname, 'en/tools/plc-io-estimator/index.html'),
            viLoop420: path.resolve(__dirname, 'vi/tools/4-20ma-loop-scaling/index.html'),
            enLoop420: path.resolve(__dirname, 'en/tools/4-20ma-loop-scaling/index.html'),
            viKnowledge: path.resolve(__dirname, 'vi/knowledge/index.html'),
            enKnowledge: path.resolve(__dirname, 'en/knowledge/index.html'),
            ...discoverServiceInputs(),
            ...discoverKnowledgeDetailInputs(),
            ...discoverProjectInputs(),
            ...discoverEngineeringSampleInputs(),
          }
        }
      }
    };
});
