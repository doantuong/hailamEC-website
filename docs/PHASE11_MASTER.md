# HAILAM E&C — PHASE 11 MASTER SPECIFICATION (VIDEO FIRST)

**Project:** HAILAM E&C (`https://hailamec.com/`)  
**Architecture:** React 19, TypeScript, Vite 6, Tailwind CSS 4, static SSR via `renderToStaticMarkup`, GitHub Pages via GitHub Actions (`dist/`)  
**Direction Approved:** VIDEO FIRST — activate and commercially leverage the existing 34-topic bilingual technical video library without rebuilding the existing Knowledge Hub.  
**Current Stage:** Phase 11-FINAL.1 completed (publication-readiness fixes across editorial preview, regression tests, bidirectional service links, and Vietnamese operational documentation; `0` real videos published).

---

## 1. Phase 11 Roadmap

| Stage | Title | Scope Summary | Gate / Status |
|---|---|---|---|
| **11A** | Video inventory and publication readiness | Complete audit of 34 CSV rows, bilingual articles, URLs, embeds, service/calculator/RFQ mapping, editorial scoring, isolated publication simulations, documentation | **DONE** (`docs/PHASE11_VIDEO_AUDIT.md` preserved) |
| **11B** | Premium bilingual video library interface | Upgrade Knowledge Hub cards/layout for video-first browsing (`9:16` vertical framing, featured shelf, platform badges, customer-facing tags/filters, safe unique SVG IDs) + homepage I&C-first `<title>` | **DONE** |
| **11C** | YouTube, TikTok and Facebook video integration | In-player platform switcher (`youtube > tiktok > facebook`), 9s iframe load-timeout/failure fallback UI, retry/external watch links, `useId()` SVG pattern ID | **DONE** |
| **11D** | Bilingual technical article enhancement | Refined article layouts, metadata strip, transparent educational-guide note (not verbatim transcript), formula/table CSS, back-to-hub link, `reviewNotice` stripped in prod & preserved in preview | **DONE** |
| **11E** | Service and engineering calculator integration | `src/knowledge/service-mapping.ts` mapping all 34 `HLVID-*` to 6 Phase 10 canonical slugs & allowlisted RFQ intents, calculator ↔ article ↔ service links, canonical service recommendations (`primary > secondary > legacy`) | **DONE** |
| **11F** | Video SEO and structured data | `VideoObject` JSON-LD strictly gated on verified `thumbnail` + `published_date`; `buildVideoSitemapXml()` + `reconcileVideoSitemap()` emitting/removing `public/video-sitemap.xml` safely | **DONE** |
| **11-FINAL** | Integration testing & publication-readiness remediation (11-FINAL.1) | Fixed editorial preview deduplication (`37` unique across `0/10/34`), decoupled 5 unit suites from `0`-published state, added lifecycle & bidirectional service suite, completed Vietnamese ops/checklist/QA docs, verified `0→10→34→10→0→34` sim & read-only perf | **DONE** (Manual browser/playback QA pending user) |
| **11G** | Owner-approved content publication | Flip only owner-approved `HLVID-*` rows from `ready_for_review` → `published` in `content/video-catalog.csv` in controlled waves (Wave 1: 10 topics), rebuild and verify | **PENDING OWNER SIGN-OFF** (`0` published) |

---

## 2. Strategic Channels & Multi-Platform Architecture

### Known Company Channels
- **TikTok:** `https://www.tiktok.com/@hailam.ec` (34/34 catalog videos currently hosted here)
- **Facebook:** `https://www.facebook.com/profile.php?id=61580355839912` (9/34 videos currently cross-posted as Facebook Reels: `HLVID-003`–`HLVID-011`)
- **YouTube:** Progressive upload planned by owner (0/34 YouTube URLs in catalog at Phase 11A baseline)

### Platform Priority & Canonical Rule
- **Existing priority order (`VIDEO_PLATFORM_PRIORITY`):** `youtube` → `tiktok` → `facebook` → fallback (external links / static educational guide).
- **Single canonical page per language per topic:** `https://hailamec.com/{vi|en}/knowledge/{slug}/`. Adding YouTube or Facebook mirrors to an existing topic enriches that single canonical page and never spawns duplicate URLs.
- **No autoplay / privacy-conscious click-to-load:** `EngineeringVideoPlayer.tsx` loads third-party iframes only after explicit user interaction (`youtube-nocookie.com`, TikTok `embed/v2/{id}`, Facebook `plugins/video.php`).

---

## 3. Existing Pipeline & Architectural Contracts

- **Source of truth:**
  1. `content/video-catalog.csv` (metadata, platform URLs, `publication_status`)
  2. `content/video-topics-part1.ts` & `content/video-topics-part2.ts` via `content/video-topics-content.ts` (`TOPIC_CONTENT_MAP`)
- **Compiler:** `scripts/import-video-catalog.ts` (`validateAndBuildCatalog`, `mapCatalogRowToArticle`) emits ONLY `published` rows into `src/knowledge/generated-video-catalog.ts` (currently `[]`).
- **Static generator:** `scripts/generate-knowledge-pages.ts` renders:
  - `/vi/knowledge/index.html` and `/en/knowledge/index.html`
  - `/vi/knowledge/{slug}/index.html` and `/en/knowledge/{slug}/index.html` for published standalone articles only
  - Safe cleanup (`cleanupObsoleteKnowledgeArticlePages`) using `GENERATED_ARTICLE_MARKER`
  - Managed sitemap reconciliation (`reconcileSitemapWithKnowledgeUrls`) preserving unrelated routes
- **Editorial preview:** `scripts/build-editorial-preview.ts` builds preview output with `reviewNotice` visible and `noindex, nofollow` (never deployed to production `dist/`).
- **Editorial safety rule:** `reviewNotice` entries are shown in `preview` mode and stripped automatically in `published` mode. Removing a `reviewNotice` or certifying engineering correctness requires explicit owner technical review.
- **Terminology accuracy:** Generated bilingual article content in `content/video-topics-part*.ts` is structured **educational guide content** — NOT verbatim video transcripts (`transcript` field is currently unpopulated across all 34 records).

---

## 4. Phase 10 Canonical Integration Targets (Reference)

- **6 canonical service slugs (`src/services/registry.ts`):**
  - `engineering-outsourcing`
  - `instrumentation-control`
  - `industrial-automation`
  - `industrial-electrical`
  - `environmental-monitoring`
  - `commissioning-troubleshooting`
- **3 allowlisted RFQ intents (`src/utils/contactForm.ts`):** `quote`, `sample`, `consultation`
- **5 existing engineering calculators:**
  - `4-20ma-loop-scaling`
  - `plc-analog-scaling`
  - `plc-io-estimator`
  - `voltage-drop`
  - `motor-rated-current`
- **Phase 10 baseline preserved:** 30 HTML pages, 29 sitemap URLs, 12 bilingual service pages, 36 RFQ combinations, GA4 `DISABLED`.

---

## 5. Protected Files & Non-Negotiable Constraints

Never modify in audit/planning phases, and keep strictly controlled in implementation phases:
- `content/video-catalog.csv`, `content/video-topics-part1.ts`, `content/video-topics-part2.ts`, `content/video-topics-content.ts`
- `src/knowledge/types.ts`, `src/knowledge/articles.ts`, `src/knowledge/video.ts`
- `src/services/registry.ts`, `src/utils/contactForm.ts`
- `package.json`, `package-lock.json`, `vite.config.ts`
- `public/sitemap.xml`, `public/robots.txt`, `.github/workflows/deploy.yml`
- Keep all internal planning docs under `docs/` strictly outside `public/` and `dist/`.
- Remain 100% compatible with static GitHub Pages hosting (no server runtime, no secrets, no dynamic backend).
- Do not fabricate thumbnails, durations, upload dates, transcripts, YouTube IDs, traffic/search volume data, or unverified playback claims.
- Do not enable analytics (GA4) or commit/push/deploy without explicit owner instruction.
