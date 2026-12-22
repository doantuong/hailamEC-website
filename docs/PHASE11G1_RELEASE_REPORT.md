# HAILAM E&C — PHASE 11G.1 RELEASE READINESS REPORT

**Date:** 2026-12-22  
**Phase:** `11G.1` (`11G.1-A`, `11G.1-B`, `11G.1-C`) — Completed locally  
**GitHub Sync:** **NO** (not committed, not pushed, not synced)  
**Production Deployment:** **NO** (not deployed)  
**Live Browser QA:** **NOT TESTED** (no Chromium/Playwright binary available in container)

---

## 1. Release Scope & Catalog Activation (`11G.1-A`)

- **File modified:** `content/video-catalog.csv` (`publication_status` column only; `0` diffs across all other columns, UTF-8 and row order preserved).
- **Total topics:** `34`
- **Published (`published`):** `28`  
  `HLVID-001`, `HLVID-005`, `HLVID-006`, `HLVID-007`, `HLVID-008`, `HLVID-009`, `HLVID-011`, `HLVID-012`, `HLVID-013`, `HLVID-014`, `HLVID-015`, `HLVID-016`, `HLVID-017`, `HLVID-018`, `HLVID-019`, `HLVID-020`, `HLVID-021`, `HLVID-022`, `HLVID-023`, `HLVID-025`, `HLVID-026`, `HLVID-027`, `HLVID-028`, `HLVID-029`, `HLVID-031`, `HLVID-032`, `HLVID-033`, `HLVID-034`.
- **Unpublished (`ready_for_review`, technical review required):** `6`  
  `HLVID-002`, `HLVID-003`, `HLVID-004`, `HLVID-010`, `HLVID-024`, `HLVID-030`.
- **Draft / Archived:** `0` / `0`.
- **Published video platforms:** `TikTok = 28`, `Facebook Reel = 6`, `YouTube = 0`.
- **Missing optional SEO video metadata:** `thumbnail`, `duration_seconds`, `published_date`, `youtube_url` remain unpopulated (not fabricated). Therefore `public/video-sitemap.xml` and `VideoObject` JSON-LD are intentionally NOT emitted.

---

## 2. Production Configuration & Cleanup (`11G.1-B`)

- `src/knowledge/featured-priority.ts`: Populated `FEATURED_VIDEO_TOPIC_IDS` with exactly 10 approved published IDs (`HLVID-014` first):
  `HLVID-014`, `HLVID-009`, `HLVID-012`, `HLVID-005`, `HLVID-006`, `HLVID-008`, `HLVID-011`, `HLVID-032`, `HLVID-033`, `HLVID-034`.
  Runtime top-5 spotlight order (VI & EN): `['HLVID-014', 'HLVID-009', 'HLVID-012', 'HLVID-005', 'HLVID-006']`.
- `package.json`: Restored `"dev": "vite"` (removed temporary `tsx scripts/serve-editorial-preview.ts`).
- `scripts/serve-editorial-preview.ts`: Deleted. Confirmed `0` remaining references outside `docs/`.
- Preserved `scripts/build-editorial-preview.ts`, `npm run preview:editorial`, and `vite.config.ts`.

---

## 3. Build, Tests & Lifecycle Verification (`11G.1-C`)

### Production Build (`dist/`)
Command: `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`
- Exit code: `0` (`4.95s`)
- Total HTML files: **`86`**
- Bilingual generated article pages: **`56`** (`28` VI + `28` EN)
- Service pages: **`12`** (`6` VI + `6` EN)
- Unique `sitemap.xml` URLs: **`85`**
- Hub runtime counts (VI & EN): `All = 31`, `Technical Videos = 28`, `Articles = 31`, `Videos & Articles = 28`
- `dist-preview/` inside `dist/`: **`false`**
- `docs/` inside `dist/`: **`false`**
- `video-sitemap.xml` emitted: **`false`** (intentional gating)
- `CNAME` present: **`false`**

### Automated Test Suites & TypeScript
- `npx tsx --test`: **`11/11` test files PASSED** (`formulas`, `articles`, `content-preservation`, `phase11b`, `phase11c-f`, `publication-lifecycle`, `video-catalog`, `video`, `registry`, `contactForm`, `exportCalcSheet`).
- `npx tsc --noEmit`: **`0` errors in `src/` and `scripts/`** (`5` pre-existing legacy Next.js errors in `app/` and `components/Header.tsx`).

### Isolated `/tmp` Lifecycle Simulation (`0 → 28 → 0 → 28`)
Executed in `/tmp/hl-sim-11g1` (cleaned up afterward):
- State `0` (`34` `ready_for_review`): `30` HTML, `29` sitemap URLs, `0` generated articles.
- State `28` (`28` `published`): `86` HTML, `85` sitemap URLs, `56` generated articles.
- Withdraw `28 → 0`: **`56` generated articles removed**, `30` manually maintained HTML pages preserved, `29` sitemap URLs, `0` residual dirs in `vi/knowledge/` and `en/knowledge/`.
- Republish `0 → 28`: **`56` generated articles restored**, `86` HTML, `85` sitemap URLs.

### Editorial Preview Verification (`npm run preview:editorial`)
- Output: **`dist-preview/`** (`37` unique hub entries: `3` anchors + `28` published + `6` `ready_for_review`; `excluded draft=0, archived=0`; `2` hub pages + `68` detail pages).
- Amber editorial preview banner verified present in `dist-preview/` restricted detail pages.
- Production `dist/` remained completely untouched (`86` HTML files) and `content/video-catalog.csv` remained unchanged.

---

## 4. Restricted Content Isolation & SEO Audit

### 6 Restricted Topics (`HLVID-002`, `HLVID-003`, `HLVID-004`, `HLVID-010`, `HLVID-024`, `HLVID-030`)
- In `dist/**/*.html`: **`0`** IDs, **`0`** slugs, **`0`** video IDs, **`0`** `reviewNotice` strings, **`0`** preview banners.
- In `dist/sitemap.xml`: **`0`** restricted slugs.
- In `dist/assets/*.js`: **`0`** slugs, **`0`** video IDs, **`0`** `reviewNotice` strings, **`0`** preview banners. **Note:** the `6` bare lookup key strings (`HLVID-002`, `HLVID-003`, `HLVID-004`, `HLVID-010`, `HLVID-024`, `HLVID-030`) appear inside the static `TOPIC_SERVICE_MAP` table in `assets/service-mapping-BVoO3fdu.js` (zero article content, zero titles, zero slugs, zero URLs).

### All 56 Generated Article Pages
- Canonical URL (clean, no query params): **`56/56`**
- `hreflang="vi"`, `hreflang="en"`, `hreflang="x-default"`: **`56/56`**
- No `noindex`: **`56/56`**
- Open Graph & Twitter card meta: **`56/56`**
- Valid JSON-LD (`application/ld+json`): **`56/56`**
- Exactly `1` `#react-video-player-root` mount per page: **`56/56`**
- `<h1>` present: **`56/56`**
- Contextual service, RFQ, and calculator links: **`56/56`**
- Technical data tables (`<table>`): **`26`** total across the 56 pages
- Platform fallback links: TikTok on **`56/56`** pages (`28` topics), Facebook Reel on **`12/56`** pages (`6` topics), YouTube on **`0/56`** pages.

### Company Statistics & Protected Files
- `index.html`, `vi/index.html`, `en/index.html` stats: **`["12+", "15+", "10", "IEC / TCVN"]`** (labels preserved: `Kỹ sư chuyên môn` / `Specialized Engineers`).
- Homepage `<title>` VI & EN preserved unchanged.
- Protected SHA-256 baseline: **`12/12` exact match**.

---

## 5. Manual Browser QA Required (NOT TESTED in Container)

Because Chromium/Playwright is unavailable in this environment, the following checks must be performed manually before syncing GitHub or deploying:
1. Responsive visual check across `360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` on `/`, `/vi/knowledge/`, `/en/knowledge/`, and sample article pages.
2. Live click-to-load playback and fallback behavior for TikTok (`28` topics) and Facebook Reel (`6` topics) embeds.
3. Confirm language switcher parity (VI ↔ EN) and Featured Videos carousel interaction (`HLVID-014` first).
4. Verify contextual RFQ deep-link pre-fill from article CTAs in live browser.

---

## 6. Rollback Procedure

To immediately withdraw any or all published video topics without modifying code:
1. In `content/video-catalog.csv`, change `publication_status` from `published` back to `ready_for_review` for the target `topic_id` rows (keep all other columns intact).
2. Remove those IDs from `FEATURED_VIDEO_TOPIC_IDS` in `src/knowledge/featured-priority.ts` if present.
3. Run `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`.
4. Confirm `generate-knowledge-pages.ts` automatically removes the withdrawn HTML directories and updates `dist/sitemap.xml` (verified `28 → 0` removes all `56` article pages cleanly and preserves all `30` manual pages).
