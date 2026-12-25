import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  GENERATED_PROJECT_MARKER,
  SITEMAP_PROJECTS_END,
  SITEMAP_PROJECTS_START,
  SITE_ORIGIN,
  generateProjectPages,
  serializeJsonLd,
} from '../../scripts/generate-project-pages';
import { PROJECT_PREVIEW_RECORDS } from '../../scripts/fixtures/project-preview-fixtures';
import { createNodeMediaInspector } from './media-inspection.node';
import { PROJECT_RECORDS } from './project-data';
import { getPublishedProjects } from './registry';
import type { MediaFileInspection, ProjectRecord, ProjectRecordType } from './types';

const ROOT = path.resolve(import.meta.dirname, '../..');
const BASE_HTML_COUNT = 86;
const BASE_SITEMAP_COUNT = 85;

const OK_SVG_INSPECTOR = (): MediaFileInspection => ({
  exists: true,
  format: 'svg',
  corrupted: false,
  byteLength: 512,
});

function makeValidRecord(index: number, overrides: Partial<ProjectRecord> = {}): ProjectRecord {
  const num = String(index).padStart(2, '0');
  const recordType: ProjectRecordType =
    index === 10
      ? 'team_experience'
      : index === 9
        ? 'equipment_supply'
        : index === 8
          ? 'commissioning_troubleshooting'
          : index % 2 === 0
            ? 'engineering_deliverable'
            : 'company_project';

  const isTeam = recordType === 'team_experience';
  return {
    id: `LIFE-${num}`,
    slug: `lifecycle-project-${num}`,
    title: {
      vi: `Dự án kiểm thử vòng đời ${num}`,
      en: `Lifecycle Verification Project ${num}`,
    },
    summary: {
      vi: `Tóm tắt kiểm thử vòng đời cho hồ sơ số ${num}.`,
      en: `Lifecycle verification summary for record ${num}.`,
    },
    recordType,
    industry: 'manufacturing',
    primaryDiscipline: isTeam
      ? 'industrial-electrical'
      : recordType === 'equipment_supply'
        ? 'equipment-supply'
        : 'instrumentation-control',
    companyRoles: isTeam ? ['previous_team_experience'] : ['engineering_design'],
    executionStatus: isTeam ? 'engineering_reference' : 'completed',
    publicationStatus: 'published',
    verificationStatus: 'owner_confirmed',
    confidentialityLevel: 'anonymized',
    ownerApproval: {
      approved: true,
      approvedDate: '2026-01-20',
      scopeNote: 'TEST_ONLY',
    },
    clientDisclosure: {
      allowClientName: false,
      anonymizedDescriptor: {
        vi: 'Khách hàng công nghiệp mô phỏng',
        en: 'Anonymized industrial client',
      },
    },
    scopeOfWork: {
      vi: `Phạm vi công việc kiểm thử ${num}.`,
      en: `Verification scope of work ${num}.`,
    },
    primaryService: isTeam ? 'industrial-electrical' : 'instrumentation-control',
    rfqIntent: 'consultation',
    media: [],
    featured: index <= 2,
    sortOrder: index * 10,
    seoTitle: {
      vi: `Dự án ${num} | HAILAM E&C`,
      en: `Project ${num} | HAILAM E&C`,
    },
    seoDescription: {
      vi: `Mô tả SEO cho dự án kiểm thử ${num}.`,
      en: `SEO description for lifecycle test project ${num}.`,
    },
    ...overrides,
  };
}

function countGeneratedHtmlFiles(rootDir: string): number {
  let count = 0;
  for (const lang of ['vi', 'en'] as const) {
    const dir = path.join(rootDir, lang, 'projects');
    if (!fs.existsSync(dir)) continue;
    const walk = (d: string) => {
      for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
        const full = path.join(d, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.html')) count += 1;
      }
    };
    walk(dir);
  }
  return count;
}

function extractSitemapLocs(sitemapPath: string): string[] {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const locs: string[] = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(xml)) !== null) {
    locs.push(match[1].trim());
  }
  return locs;
}

function parseJsonLdBlocks(html: string): Array<Record<string, unknown>> {
  const blocks: Array<Record<string, unknown>> = [];
  const regex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    blocks.push(JSON.parse(match[1].trim()) as Record<string, unknown>);
  }
  return blocks;
}

function extractHeadTag(html: string, regex: RegExp): string | null {
  const match = regex.exec(html);
  return match ? match[1] : null;
}

function runSuite(): void {
  let passed = 0;
  const test = (name: string, fn: () => void) => {
    fn();
    passed += 1;
    console.log(`PASS ${name}`);
  };

  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hailam-p12d7-'));
  const tempPublic = path.join(tempRoot, 'public');
  const tempSitemap = path.join(tempPublic, 'sitemap.xml');
  fs.mkdirSync(tempPublic, { recursive: true });

  const realSitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf-8');
  fs.writeFileSync(tempSitemap, realSitemap, 'utf-8');

  try {
    const baseLocs = extractSitemapLocs(tempSitemap);
    assert.equal(baseLocs.length, BASE_SITEMAP_COUNT, 'Expected baseline sitemap to contain 85 URLs');

    test('Production PROJECT_RECORDS remains empty', () => {
      assert.equal(PROJECT_RECORDS.length, 0);
    });

    test('Zero-project run keeps sitemap byte-for-byte identical and emits 0 pages', () => {
      const res = generateProjectPages([], {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });
      assert.equal(res.totalGenerated, 0);
      assert.equal(res.sitemapUpdated, false);
      assert.equal(fs.readFileSync(tempSitemap, 'utf-8'), realSitemap);
      assert.equal(countGeneratedHtmlFiles(tempRoot), 0);
    });

    test('Lifecycle sequence 0 -> 1 -> 5 -> 10 -> 3 -> 0 -> 1 matches exact counts', () => {
      const pool = Array.from({ length: 10 }, (_, idx) => makeValidRecord(idx + 1));
      const steps: Array<{ n: number; expectedHtml: number; expectedSitemap: number }> = [
        { n: 0, expectedHtml: 86, expectedSitemap: 85 },
        { n: 1, expectedHtml: 90, expectedSitemap: 89 },
        { n: 5, expectedHtml: 98, expectedSitemap: 97 },
        { n: 10, expectedHtml: 108, expectedSitemap: 107 },
        { n: 3, expectedHtml: 94, expectedSitemap: 93 },
        { n: 0, expectedHtml: 86, expectedSitemap: 85 },
        { n: 1, expectedHtml: 90, expectedSitemap: 89 },
      ];

      for (const step of steps) {
        const subset = pool.slice(0, step.n);
        const res = generateProjectPages(subset, {
          rootDir: tempRoot,
          publicDir: tempPublic,
          inspectMediaFile: OK_SVG_INSPECTOR,
        });
        const emitted = countGeneratedHtmlFiles(tempRoot);
        const locs = extractSitemapLocs(tempSitemap);
        const uniqueLocs = new Set(locs);

        assert.equal(res.publishedSlugs.length, step.n, `published count at n=${step.n}`);
        assert.equal(BASE_HTML_COUNT + emitted, step.expectedHtml, `HTML count at n=${step.n}`);
        assert.equal(locs.length, step.expectedSitemap, `sitemap count at n=${step.n}`);
        assert.equal(uniqueLocs.size, locs.length, `no duplicate sitemap URLs at n=${step.n}`);

        // Existing knowledge/service managed blocks remain intact
        const xml = fs.readFileSync(tempSitemap, 'utf-8');
        assert.ok(xml.includes('<!-- hailam-knowledge-articles:start -->'));
        assert.ok(xml.includes('<!-- hailam-services:start -->'));
        if (step.n === 0) {
          assert.ok(!xml.includes(SITEMAP_PROJECTS_START), 'zero projects strips managed block');
          assert.ok(!xml.includes(SITEMAP_PROJECTS_END));
        } else {
          assert.ok(xml.includes(SITEMAP_PROJECTS_START));
          assert.ok(xml.includes(SITEMAP_PROJECTS_END));
        }
      }
    });

    test('Idempotent repeated runs produce no sitemap diff and identical HTML', () => {
      const records = [makeValidRecord(1), makeValidRecord(2)];
      generateProjectPages(records, {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });
      const sitemapAfterFirst = fs.readFileSync(tempSitemap, 'utf-8');
      const hubAfterFirst = fs.readFileSync(path.join(tempRoot, 'vi/projects/index.html'), 'utf-8');

      const second = generateProjectPages(records, {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });
      assert.equal(second.sitemapUpdated, false);
      assert.equal(fs.readFileSync(tempSitemap, 'utf-8'), sitemapAfterFirst);
      assert.equal(
        fs.readFileSync(path.join(tempRoot, 'vi/projects/index.html'), 'utf-8'),
        hubAfterFirst
      );
    });

    test('Safe cleanup preserves manually authored HTML without ownership marker', () => {
      const manualPath = path.join(tempRoot, 'vi/projects/manual-note/index.html');
      fs.mkdirSync(path.dirname(manualPath), { recursive: true });
      const manualHtml = '<!DOCTYPE html><html lang="vi"><body><h1>Manual</h1></body></html>';
      fs.writeFileSync(manualPath, manualHtml, 'utf-8');

      const res = generateProjectPages([], {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });

      assert.ok(fs.existsSync(manualPath), 'manual HTML must survive cleanup');
      assert.equal(fs.readFileSync(manualPath, 'utf-8'), manualHtml);
      assert.ok(!res.removed.some((p) => p.includes('manual-note')));
      fs.rmSync(path.dirname(manualPath), { recursive: true, force: true });
      fs.rmSync(path.join(tempRoot, 'vi/projects'), { recursive: true, force: true });
    });

    test('Unpublished, draft, internal_only, unverified, and duplicate records are excluded', () => {
      const records: ProjectRecord[] = [
        makeValidRecord(1),
        makeValidRecord(2, { publicationStatus: 'draft' }),
        makeValidRecord(3, { publicationStatus: 'ready_for_review' }),
        makeValidRecord(4, { publicationStatus: 'archived' }),
        makeValidRecord(5, { verificationStatus: 'unverified' }),
        makeValidRecord(6, { confidentialityLevel: 'internal_only' }),
        makeValidRecord(7, { ownerApproval: { approved: false } }),
        // Duplicate slug collision: both must be excluded
        makeValidRecord(8, { id: 'DUP-A', slug: 'dup-collision' }),
        makeValidRecord(9, { id: 'DUP-B', slug: 'dup-collision' }),
      ];

      const res = generateProjectPages(records, {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });
      assert.deepEqual(res.publishedSlugs, ['lifecycle-project-01']);
      assert.ok(!fs.existsSync(path.join(tempRoot, 'vi/projects/lifecycle-project-02/index.html')));
      assert.ok(!fs.existsSync(path.join(tempRoot, 'vi/projects/dup-collision/index.html')));
      const sitemapXml = fs.readFileSync(tempSitemap, 'utf-8');
      assert.ok(!sitemapXml.includes('dup-collision'));
      assert.ok(!sitemapXml.includes('lifecycle-project-02'));
    });

    test('SEO metadata, canonicals, reciprocal hreflang, and JSON-LD are valid and honest', () => {
      const records = [makeValidRecord(1), makeValidRecord(10)];
      generateProjectPages(records, {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });

      // Hub VI & EN
      const viHub = fs.readFileSync(path.join(tempRoot, 'vi/projects/index.html'), 'utf-8');
      const enHub = fs.readFileSync(path.join(tempRoot, 'en/projects/index.html'), 'utf-8');
      assert.ok(viHub.includes(GENERATED_PROJECT_MARKER));
      assert.equal(extractHeadTag(viHub, /<html lang="([^"]+)">/), 'vi');
      assert.equal(extractHeadTag(enHub, /<html lang="([^"]+)">/), 'en');
      assert.equal((viHub.match(/<h1\b/g) ?? []).length, 1, 'Hub VI single h1');
      assert.equal(
        extractHeadTag(viHub, /<link rel="canonical" href="([^"]+)"/),
        `${SITE_ORIGIN}/vi/projects/`
      );
      assert.equal(
        extractHeadTag(enHub, /<link rel="alternate" hreflang="x-default" href="([^"]+)"/),
        `${SITE_ORIGIN}/vi/projects/`
      );
      const hubLd = parseJsonLdBlocks(viHub)[0] as { '@graph': Array<{ '@type': string }> };
      const hubTypes = hubLd['@graph'].map((n) => n['@type']);
      assert.ok(hubTypes.includes('CollectionPage'));
      assert.ok(hubTypes.includes('ItemList'));
      assert.ok(hubTypes.includes('BreadcrumbList'));

      // Company project uses TechArticle
      const viCompany = fs.readFileSync(
        path.join(tempRoot, 'vi/projects/lifecycle-project-01/index.html'),
        'utf-8'
      );
      const companyLd = parseJsonLdBlocks(viCompany)[0] as {
        '@graph': Array<{ '@type': string; datePublished?: string; aggregateRating?: unknown }>;
      };
      const companyNode = companyLd['@graph'].find((n) => n['@type'] === 'TechArticle');
      assert.ok(companyNode, 'Expected TechArticle on company project');
      assert.equal(companyNode.datePublished, undefined, 'No fabricated dates');
      assert.equal(companyNode.aggregateRating, undefined, 'No fabricated ratings');

      // Team experience uses CreativeWork with disambiguatingDescription and no company author
      const viTeam = fs.readFileSync(
        path.join(tempRoot, 'vi/projects/lifecycle-project-10/index.html'),
        'utf-8'
      );
      const teamLd = parseJsonLdBlocks(viTeam)[0] as {
        '@graph': Array<{
          '@type': string;
          author?: unknown;
          disambiguatingDescription?: string;
        }>;
      };
      const teamNode = teamLd['@graph'].find((n) => n['@type'] === 'CreativeWork');
      assert.ok(teamNode, 'Expected CreativeWork on team_experience');
      assert.equal(teamNode.author, undefined, 'team_experience must not claim company author');
      assert.ok(teamNode.disambiguatingDescription?.length);
    });

    test('JSON-LD serializer escapes closing script tags safely', () => {
      const serialized = serializeJsonLd({ evil: '</script><script>alert(1)</script>' });
      assert.ok(!serialized.includes('</script>'));
      assert.ok(serialized.includes('\\u003c/script>'));
    });

    test('Unsafe project slugs fail closed', () => {
      const unsafe = makeValidRecord(1, { slug: '../escape' });
      const res = generateProjectPages([unsafe], {
        rootDir: tempRoot,
        publicDir: tempPublic,
        inspectMediaFile: OK_SVG_INSPECTOR,
      });
      assert.equal(res.publishedSlugs.length, 0);
      assert.equal(res.totalGenerated, 0);
    });

    test('No production file inside src/ imports synthetic preview fixtures', () => {
      const srcDir = path.join(ROOT, 'src');
      const violations: string[] = [];
      const walk = (d: string) => {
        for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
          const full = path.join(d, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (/\.(ts|tsx|js|jsx)$/.test(entry.name) && !entry.name.includes('.test.')) {
            const content = fs.readFileSync(full, 'utf-8');
            if (
              content.includes('project-preview-fixtures') ||
              content.includes('build-project-preview')
            ) {
              violations.push(path.relative(ROOT, full));
            }
          }
        }
      };
      walk(srcDir);
      assert.deepEqual(violations, []);
    });

    test('All 8 synthetic preview fixtures cover all 5 ProjectRecordTypes and pass real validation', () => {
      assert.equal(PROJECT_PREVIEW_RECORDS.length, 8);
      const types = new Set(PROJECT_PREVIEW_RECORDS.map((r) => r.recordType));
      assert.deepEqual(
        Array.from(types).sort(),
        [
          'commissioning_troubleshooting',
          'company_project',
          'engineering_deliverable',
          'equipment_supply',
          'team_experience',
        ]
      );
      const eligible = getPublishedProjects(PROJECT_PREVIEW_RECORDS, {
        inspectMediaFile: OK_SVG_INSPECTOR,
      });
      assert.equal(eligible.length, 8);

      // Verify createNodeMediaInspector rejects missing files (not weakened)
      const realInspector = createNodeMediaInspector(path.join(ROOT, 'public'));
      const missingCheck = realInspector('/projects/preview-001/diagram.svg');
      assert.equal(missingCheck.exists, false);
    });

    console.log(`\nALL ${passed} LIFECYCLE & REGRESSION TESTS PASSED`);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

runSuite();
