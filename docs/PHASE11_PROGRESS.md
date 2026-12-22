# HAILAM E&C — PHASE 11 PROGRESS

**Last Updated:** 2026-12-22  
**Current Phase:** `11G.1` (`A → B → C`) — Completed locally (Ready for manual browser QA; no GitHub sync or deploy).  
**Publication Gate (`11G.1`):** **28 `published` / 6 `ready_for_review`** (`HLVID-002`, `003`, `004`, `010`, `024`, `030` remain held for separate technical review).

---

## 1. Status Summary Across Phase 11 Roadmap

| Stage | Title | Status | Notes |
|---|---|---|---|
| **11A** | Video inventory & publication readiness | `DONE` | Original evidence in `docs/PHASE11_VIDEO_AUDIT.md` preserved untouched |
| **11B** | Homepage `<title>` & bilingual video library UI | `PASS` | Preserved intact (`index.html`, `vi/index.html`, `en/index.html`, `VideoCard`, `FeaturedVideos`, `TechnicalCover`, `collections.ts`) |
| **11C** | YouTube, TikTok & Facebook video integration | `PASS` | In-player platform switcher, iframe timeout/failure fallback + retry/switch/external links, `useId()` SVG pattern ID |
| **11D** | Bilingual technical article enhancement | `PASS` | Metadata strip, transparent educational-guide note (not verbatim transcript), refined formula/table blocks, back-to-hub link, `reviewNotice` stripped in prod & preserved in preview; `content/video-topics-*.ts` untouched |
| **11E** | Service & engineering calculator integration | `PASS` | `src/knowledge/service-mapping.ts` + bidirectional service page `resolvePublishedRelatedKnowledge()` (`primary > secondary > legacy`) verified across VI & EN |
| **11F** | Video SEO & structured data | `PASS` | `buildVideoSitemapXml()` + `reconcileVideoSitemap()` wired; emits `public/video-sitemap.xml` only when verified `thumbnail` + `published_date` exist; `VideoObject` remains `null` without fabricated metadata |
| **11-FINAL.1** | Corrective publication readiness (Tasks A–D + Sim A–F) | `PASS` (Browser QA `NOT TESTED`) | Preview dedupe (`37` unique across `0/10/34`), `5` suites fixed + `publication-lifecycle.test.ts` (`11/11` PASS across `0/10/34`), canonical service link priority, Vietnamese ops/checklist/QA docs, `/tmp` lifecycle sim `0→10→34→10→0→34`, read-only bundle review |
| **11G** | Owner-approved content publication | `BLOCKED` | Kept all 34 real topics as `ready_for_review` (`0` `published`) per directive; awaiting owner sign-off on Wave 1 & 6 `reviewNotice` items |

**Deployment Actions:** None (no dependencies installed, no commit, no push, no GitHub sync, no deploy).

---

## 2. Files Created & Modified (Phases 11C–11-FINAL.1)

### Created (11C–11F & 11-FINAL.1)
- `src/knowledge/service-mapping.ts` — lightweight canonical Phase 10 service link mirror + complete 34-row `TOPIC_SERVICE_MAP`
- `src/knowledge/phase11c-f.test.ts` — verification suite for 11C player safeguards, 11D article guide/isolation, 11E 34-topic service/RFQ parity, and 11F `video-sitemap.xml` gating & cleanup
- `src/knowledge/publication-lifecycle.test.ts` — Phase 11-FINAL.1 regression suite (preview deduplication across 0/10/34, full withdrawal/republish lifecycle, duplicate guards, bidirectional service links VI/EN)
- `docs/VIDEO_CONTENT_MANAGEMENT.md` — 15-section Vietnamese video & content operations guide
- `docs/PHASE11_PUBLICATION_CHECKLIST.md` — Vietnamese Wave 1 (10 topics) & 6 `reviewNotice` approval checklist (unchecked `[ ]`)
- `docs/PHASE11_QA.md` — Vietnamese QA report & `NOT TESTED` browser scope disclosure

### Modified (11C–11F & 11-FINAL.1)
- `src/components/EngineeringVideoPlayer.tsx`, `src/knowledge.css`, `src/components/KnowledgeHub.tsx`, `src/components/Calculators.tsx`
- `src/knowledge/articles.ts` — exported `BASE_KNOWLEDGE_ARTICLES`, added `buildEditorialPreviewCatalog()` deduplicating by `topicId`/`slug` and excluding `draft`/`archived`
- `scripts/build-editorial-preview.ts` — replaced `[...getVisibleArticles(), ...previewEntries]` with `buildEditorialPreviewCatalog()`, updated banner/log counts (`published` vs `ready_for_review`)
- `scripts/generate-knowledge-pages.ts` — added `previewCounts` support in `PageRenderOptions` for truthful preview banners
- `scripts/generate-service-pages.ts` — exported `resolvePublishedRelatedKnowledge()` using canonical `TOPIC_SERVICE_MAP` priority (`primaryService > secondaryServices > legacy matchSlugs`)
- `src/knowledge/articles.test.ts`, `src/knowledge/content-preservation.test.ts`, `src/knowledge/phase11b.test.ts`, `src/knowledge/video.test.ts`, `src/knowledge/video-catalog.test.ts` — decoupled from hardcoded `0`-published state
- `docs/PHASE11_MASTER.md`, `docs/PHASE11_PROGRESS.md`

### Preserved Untouched (Protected Baseline)
- `docs/PHASE11_VIDEO_AUDIT.md`, `content/video-catalog.csv` (`34` `ready_for_review`, `0` `published`), `content/video-topics-*.ts`, `src/services/registry.ts`, `src/utils/contactForm.ts`, `src/engineering/formulas.ts`, `src/utils/exportCalcSheet.ts`, `src/utils/analytics.ts`, `package.json`, `package-lock.json`, `vite.config.ts`, `public/robots.txt`, `.github/workflows/deploy.yml`

---

## 3. Final Verification Results (Phase 11-FINAL.1)

| Check | Status | Evidence |
|---|---|---|
| TypeScript (`src/` & `scripts/`) | `PASS` | `0` errors in `src/` and `scripts/` |
| Unit tests (`npx tsx --test`) | `PASS` | `11/11` test files passed in `0`, `10`, and `34` states |
| Isolated `/tmp` Sim A–F (`0→10→34→10→0→34`) | `PASS` | `A(0): 30/29`, `B(10): 50/49`, `C(34): 98/97`, `D(10): 50/49 (rm 48)`, `E(0): 30/29 (rm 20)`, `F(34): 98/97`; preview `37/37` unique across all 6 states; `0` HTML leaks |
| Read-only bundle perf (`0 / 10 / 34`) | `MEASURED` | `tools-entry` `72.78 kB` (`16.78 kB` gzip) fixed; `knowledge-entry` `78.38 kB` (`18.69 kB` gzip) fixed; `articles` chunk `49.70` → `99.44` → `219.54 kB` raw (`16.51` → `28.83` → `57.17 kB` gzip) preloading `content` blocks onto `/tools/*` |
| Protected files SHA-256 (14/14) | `PASS` | Exact match against pre-work baseline |
| Live browser visual & playback QA | `NOT TESTED` | No Playwright/Chromium available in container |

---

## 4. Phase 11G.0.1 — Knowledge Hub UI/UX & Conversion Upgrade (`READY FOR OWNER VISUAL REVIEW`)

- **Updated:** 2026-12-22
- **Scope Completed:**
  - `src/knowledge/cover.ts`, `src/components/TechnicalCover.tsx`: Expanded to `17` distinct engineering schematic families with `5` subtle industrial tonal palettes (`graphite`, `forest`, `slate`, `teal`, `blueprint`), full-width landscape `16:10`/`16:9` vector compositions, zero internal pill boxes, unique pattern IDs, verified-thumbnail priority #1.
  - `src/components/VideoCard.tsx`, `src/components/KnowledgeCard.tsx`: Full-bleed `16:10` covers, unboxed metadata line (`Category · Platform`), `line-clamp-2` excerpt alignment, single stretched-link focus pattern.
  - `src/components/FeaturedVideos.tsx`: Deep Forest Green spotlight panel, prominent `16:10` cover, primary Watch CTA, secondary canonical service link via `resolveArticleServiceMapping()`, numbered compact queue.
  - `src/components/KnowledgeHub.tsx`: Segmented content-type filter, primary topic row, collapsible secondary topic filters (`Bộ lọc nâng cao` / `More filters`), exact search placeholders, `min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` grid.
  - `src/components/EngineeringVideoPlayer.tsx`, `src/knowledge-entry.tsx`: Topic-specific `TechnicalCover` pre-click poster, unboxed single-platform header text, preserved YouTube > TikTok > Facebook priority, click-to-load, `9:16` frame (`max-w-[356px]`), 9s fallback, retry, and external links.
  - `scripts/generate-knowledge-pages.ts`, `src/knowledge.css`: Two-column desktop (`lg:grid-cols-12`, `max-w-[1220px]`) and ordered single-column mobile layout using one single `#react-video-player-root` node, `16–17px` body prose (`line-height: 1.7`), hairline notes/formulas/warnings, contextual commercial enquiry card with 6 exact service headings and intent labels (`quote`/`sample`/`consultation`).
- **Verification:** `0` TS errors in `src/` & `scripts/`, `11/11` test suites passed, production `dist/` (`30` HTML, `29` sitemap URLs, `0` leaks, `0` published), `dist-preview/` (`37` unique hub entries, `68` detail pages, `noindex, nofollow`), `13/13` protected SHA-256 checksums intact, preview server live on port `3000`.
- **Browser Visual & Live Embed Playback QA:** `NOT TESTED` (no Chromium/Playwright in container).

---

## 5. Phase 11G.1 — Approved 28-Video Activation, Production Config Cleanup & Release QA (`COMPLETE LOCALLY`)

- **Updated:** 2026-12-22
- **11G.1-A (`content/video-catalog.csv`):** Verified `34` total records (`28` `published`, `6` `ready_for_review`, `0` `draft`, `0` `archived`), `0` diffs in non-status columns. Published sources: `TikTok=28`, `Facebook Reel=6`, `YouTube=0`.
  - **Held (`ready_for_review`):** `HLVID-002`, `HLVID-003`, `HLVID-004`, `HLVID-010`, `HLVID-024`, `HLVID-030`.
- **11G.1-B (Production cleanup):**
  - `src/knowledge/featured-priority.ts`: Set `FEATURED_VIDEO_TOPIC_IDS` to the 10 approved published IDs (`HLVID-014` first; runtime top-5: `['HLVID-014', 'HLVID-009', 'HLVID-012', 'HLVID-005', 'HLVID-006']`).
  - `package.json`: Restored `"dev": "vite"`.
  - Deleted `scripts/serve-editorial-preview.ts` (`0` remaining references outside `docs/`).
  - Preserved `scripts/build-editorial-preview.ts`, `npm run preview:editorial`, and `vite.config.ts`.
- **11G.1-C (Verification — see `docs/PHASE11G1_RELEASE_REPORT.md`):**
  - Production `dist/`: **`86` HTML files**, **`56` bilingual articles (`28` VI + `28` EN)**, **`12` service pages**, **`85` unique sitemap URLs**, Hub counts (`All: 31`, `Technical Videos: 28`, `Articles: 31`, `Videos & Articles: 28`), `0` `dist-preview`/`docs`/`video-sitemap.xml`/`CNAME` inside `dist/`.
  - Automated tests: **`11/11` PASS**; TypeScript `src/` & `scripts/`: **`0` errors** (`5` pre-existing legacy Next.js errors in `app/`/`components/Header.tsx`).
  - Isolated `/tmp` lifecycle sim (`0 → 28 → 0 → 28`): `PASS` (`withdraw` removes all `56` generated pages cleanly; `republish` restores all `56`).
  - Restricted isolation: **`0`** restricted IDs/slugs/video IDs/`reviewNotice`/preview banners in `dist/**/*.html` and `dist/sitemap.xml`; **`0`** slugs/video IDs/`reviewNotice`/preview banners in `dist/assets/*.js` (`6` bare lookup keys remain in static `TOPIC_SERVICE_MAP` inside `service-mapping-BVoO3fdu.js`).
  - All `56/56` article pages pass canonical, hreflang/x-default, no-noindex, OG/Twitter, valid JSON-LD, `1` `#react-video-player-root`, H1, service/RFQ/calculator links (`26` `<table>` elements total).
  - Company stats & titles: `["12+", "15+", "10", "IEC / TCVN"]` across `index.html`, `vi/index.html`, `en/index.html`; `12/12` protected SHA-256 hashes match.
  - `npm run preview:editorial`: **`37` unique entries (`3` anchors + `28` published + `6` `ready_for_review`), `68` detail pages**; `dist/` untouched.
  - Normal Vite dev server restarted on port `3000` (`/` → HTTP `200`, `/vi/knowledge/` → HTTP `200`, `/en/knowledge/` → HTTP `200`).
  - **Live Browser QA:** **`NOT TESTED`** (no Chromium/Playwright in container).
  - **GitHub Sync / Deploy:** **`NO` / `NO`**.

