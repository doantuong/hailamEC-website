# HẢI LAM E&C — PHASE 12L.2B RELEASE REPORT
**PREMIUM ENGINEERING HERO, TECHNICAL SVG, PROJECT OVERVIEW & ENGINEERING STATISTICS**
**Revision:** `REV.01` | **Date:** `2026-12-28` | **Scope:** `/vi/engineering-samples/` & `/en/engineering-samples/`

---

## 01. Executive Summary
Phase 12L.2B upgrades the bilingual static foundation pages `/vi/engineering-samples/` and `/en/engineering-samples/` with four production-grade sections powered strictly by the Phase 12L.1 unified dataset (`HL-DEMO-WTP-001`), keeping `scripts/generate-engineering-samples.ts`, client JS (`1,482` bytes raw), Homepage, Header, Footer, RFQ, Analytics, `public/sitemap.xml`, and all 12 Phase 12L.1 files untouched. All **50/50** automated test suites pass (including **35/35** new Hero & SVG checks and **6/6** routing checks). Visual browser QA could not execute locally because no Chromium/Chrome binary is available in this environment.

## 02. Scope & Guardrails Compliance
- **Completed:** Premium Engineering Hero, inline PT-101 logical SVG preview + mobile stacked flow, Illustrative Project Overview (`#sample-overview`), Engineering Statistics (`04`, `06`, `09`, `05`), and neutral Technical Scope Disclaimer.
- **Not started:** Phase 12L.2C (no Document Register, tables, interactive datasheet, CSV, or PDF export controls).
- **Zero forbidden changes:** No dependency additions, no GA4 activation, no commit/push/deploy/GitHub sync, no edits to the 12 Phase 12L.1 data/test files, Homepage, Header, Mobile Drawer, Footer, RFQ, Analytics, `vite.config.ts`, `package.json`, `package-lock.json`, `public/sitemap.xml`, or `public/robots.txt`.

## 03. Files Created
- `src/components/engineering-samples/SampleHero.tsx`
- `src/components/engineering-samples/SampleHeroDiagram.tsx`
- `src/components/engineering-samples/SampleProjectOverview.tsx`
- `src/components/engineering-samples/SampleStatistics.tsx`
- `src/engineering-samples/engineering-samples-hero.test.tsx`
- `docs/PHASE12L2B_RELEASE_REPORT.md`

## 04. Files Modified & Regenerated
- **Modified:**
  - `src/components/engineering-samples/EngineeringSamplesPage.tsx` (SSR wiring directly to Phase 12L.1 exports using `PT101_LOOP_REFERENCE.systemId` for `PLC-01`; keeps `scripts/generate-engineering-samples.ts` untouched)
  - `src/engineering-samples/engineering-samples.css` (complete scoped styles under `#engineering-samples.hl-samples` / `.hl-samples-*`, preserving `.hl-es-mono`)
  - `src/engineering-samples/engineering-samples-routing.test.ts` (removed obsolete Phase 12L.2A `!viMain.includes('<svg')` / `!enMain.includes('<svg')` negative assertions because Phase 12L.2B intentionally adds inline SVG; all other assertions preserved)
  - `docs/PHASE12L_PROGRESS.md` (marked `12L.2B` `DONE`, `12L.2C` `PENDING`)
- **Regenerated (idempotent via existing script):**
  - `vi/engineering-samples/index.html` (`96016a298d7201d21e130ef03a108796b47e3b715c2eb5c74b032d1ce283a86a`)
  - `en/engineering-samples/index.html` (`3ddbfd8176e7d66084ccceecc3eabfd980e76aeb29d40f49cb5ae2a44417c1e2`)

## 05. Premium Engineering Hero Design
- Deep forest slate `#0F2420` canvas with subtle right-side drafting grid overlay (`rgba(255,255,255,0.042)`, masked fade toward left).
- `max-width: 1200px` inner container; desktop `>=1200px` grid `minmax(0, 0.95fr) minmax(0, 1.05fr)` (`gap: 48px`, `padding: 80px 24px 84px`), `1024px–1199px` 2-column (`gap: 36px`), mobile `<768px` single-column order `Eyebrow → H1 → Intro → CTAs → Preview` (`14px` horizontal padding at `320px`, `16px` at `360px+`).
- Primary CTA (`#C81010` / hover `#A90D0D`, `min-height: 50px`, `border-radius: 6px`) links to `#sample-overview`.
- Secondary CTA (transparent bordered white) links to `/{lang}/?service=engineering-outsourcing&intent=quote#contact`.
- Exact single `<h1>` per page; crisp focus-visible outline on buttons and breadcrumb links.

## 06. PT-101 Technical SVG Preview & Mobile Flow
- Pure inline vector `<svg viewBox="0 0 640 206" role="img">` with language-scoped accessibility and marker IDs (`hl-pt101-svg-title-${lang}`, `hl-pt101-svg-desc-${lang}`, `hl-pt101-arrow-analog-${lang}`, `hl-pt101-arrow-data-${lang}`).
- Depicts 4 logical blocks: `01 FIELD INSTRUMENT` (ISA-style bubble `PT-101`, `0–10 bar`, `4–20 mA`), `02 FIELD JUNCTION BOX` (`JB-101`), `03 CONTROL SYSTEM` (`PLC-01 / AI-01 / PT101_PV`), `04 OPERATOR INTERFACE` (`HMI-PT101 / 5.00 bar`).
- Clearly distinguishes analog `4–20 mA` signal path (solid `#087F65` line with cable IDs from `PT101_LOOP_REFERENCE`: `CBL-PT101-01`, `CBL-JB101-01`) from `PLC → HMI` logical data path (dashed `#3D5A54` `stroke-dasharray="4 3"`).
- Scaling summary strip dynamically derived via `PT101_LOOP_REFERENCE.scalingPoints` / `computeLinearScalingPoints`: `12.00 mA → 50% → 5.00 bar` (`tabular-nums`).
- CAD title block displays `HL-DEMO-WTP-001`, `HL-DEMO-WTP-001-LD-001`, `R01`, `ILLUSTRATIVE SAMPLE`, and `NOT FOR CONSTRUCTION`.
- Drawing header displays local `/hailam-ec-logo.png` with intrinsic `width="924" height="596"` and aspect-ratio lock (`height: 24px/26px; width: auto`).
- Responsive `<520px` switch renders semantic HTML stacked logical flow (`role="list"` / 4 `role="listitem"` cards) so text never shrinks unreadably on `320px–430px` screens.

## 07. Illustrative Project Overview (`#sample-overview`)
- Crisp `#FFFFFF` background with `scroll-margin-top: 96px` for clean anchor scrolling below the sticky header.
- 2-column desktop layout (`>=960px`), short `#2F7D62` accent rule (`44px × 3px`), `project.projectName[lang]`, and bilingual overview description.
- Semantic `<dl>` metadata panel (`#F1F6F4`, `border: 1px solid #DCE6E2`) displaying Project Code (`HL-DEMO-WTP-001`), Discipline, Revision (`R01`), Status (`Illustrative Sample`), and Data Source (`Dữ liệu giả lập` / `Simulated Data`).

## 08. Engineering Statistics & Disclaimer
- Dynamically derived from `computeEngineeringReviewSummary(RECONCILED_SAMPLE_R01, RECONCILED_FINDINGS_R01)` and zero-padded to two digits (`padStart(2, '0')`), `tabular-nums`, `#124E40`, no `+` suffixes, no animated counters:
  - `04` Instrument Tags (`Thiết bị đo và điều khiển`)
  - `06` I/O Points (`Điểm tín hiệu I/O`)
  - `09` Sample Documents (`Hồ sơ kỹ thuật mẫu`)
  - `05` Illustrative Findings (`Sai lệch minh họa`)
- 4 equal columns on desktop (`>=1024px`), `2×2` grid on tablet/mobile.
- Neutral `<aside class="hl-samples-disclaimer">` (`#F4F7F6`, `1px solid #D3DFDA`, no thick left border, no red warning style) with inline info SVG icon pulling exact `project.disclaimer[lang]`.

## 09. CSS & Accessibility Hygiene Verification
- Zero `border-left:` thick accent rules in `engineering-samples.css`.
- Zero `overflow-x: hidden` masking.
- `@media (prefers-reduced-motion: reduce)` disables button transitions.
- Zero duplicate DOM IDs across full generated VI and EN documents.
- Zero base64 `data:image/` URIs and zero external stock photo URLs.
- Zero fake IFC / Approved for Construction / client award claims.
- Zero duplicate intro or disclaimer paragraphs inside `<main>`.

## 10. Generator Idempotence
- Executed `npx tsx scripts/generate-engineering-samples.ts` twice sequentially and compared `sha256sum`:
  - `vi/engineering-samples/index.html`: `96016a298d7201d21e130ef03a108796b47e3b715c2eb5c74b032d1ce283a86a` (identical)
  - `en/engineering-samples/index.html`: `3ddbfd8176e7d66084ccceecc3eabfd980e76aeb29d40f49cb5ae2a44417c1e2` (identical)
- Result: **`IDEMPOTENCE: PASS`**

## 11. Test Suite Results
- `src/engineering-samples/engineering-samples-routing.test.ts`: **`6/6` PASS**
- `src/engineering-samples/engineering-samples-hero.test.tsx`: **`35/35` PASS**
- Full workspace test suite (`*.test.ts`, `*.test.tsx`): **`50/50` PASS (`FAIL=0`)**

## 12. TypeScript Check (`npx tsc --noEmit`)
- Exit code: **`2`** (exact Phase 12K/12L inherited baseline — **5 inherited `TS2307` errors**, **`0` new errors**):
  1. `app/layout.tsx(1,31): TS2307 Cannot find module 'next'`
  2. `app/layout.tsx(2,23): TS2307 Cannot find module 'next/font/google'`
  3. `app/layout.tsx(4,20): TS2307 Cannot find module '@/components/Footer'`
  4. `app/projects/case-study/page.tsx(2,19): TS2307 Cannot find module 'next/image'`
  5. `components/Header.tsx(4,18): TS2307 Cannot find module 'next/link'`

## 13. Production Build & Output Counts
Command: `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build` (`✓ built in 7.95s`).
- `dist/` total HTML: **`88`**
  - Home (`index.html`, `vi/index.html`, `en/index.html`): **`3`**
  - Engineering Samples (`vi`, `en`): **`2`** (`noindex,follow`)
  - Services: **`12`**
  - Knowledge: **`58`**
  - Tools (`dist/tools.html` + 6 VI + 6 EN): **`13`**
  - Production Projects: **`0`**
- `dist-project-preview/` HTML: **`18`**
- `public/hero/*.webp`: **`12`**
- `public/sitemap.xml`: **`85`** URLs (`85` unique, `engineering-samples` excluded)
- GA4 IDs scanned across `dist/`: **`[]` (`0` active)**

## 14. Bundle Size Deltas (Pre-12L.2B vs Post-12L.2B)
| Artifact | Pre-12L.2B (raw / gzip) | Post-12L.2B (raw / gzip) | Delta (raw / gzip) |
| :--- | :---: | :---: | :---: |
| `dist/vi/engineering-samples/index.html` | `51,686` / `8,507` | `66,830` / `11,555` | `+15,144` / `+3,048` |
| `dist/en/engineering-samples/index.html` | `50,915` / `8,078` | `65,796` / `10,945` | `+14,881` / `+2,867` |
| `engineering-samples-entry.css` | `81,209` / `14,358` (`CWgH9RCr`) | `92,444` / `16,405` (`BigIj_wk`) | `+11,235` / `+2,047` |
| `engineering-samples-entry.js` | `1,482` / `725` (`DZkDt9Of`) | `1,482` / `684` (`DQLjbi7L`) | `0` / `-41` |
| `index.css` (Homepage) | `136,406` / `24,034` (`CnZkNedu`) | `136,406` / `24,135` (`CnZkNedu`) | `0` / hash unchanged |
| `index.js` (Homepage) | `13,120` / `4,984` (`CaNv6Znx`) | `13,120` / `4,978` (`CaNv6Znx`) | `0` / hash unchanged |

Note: Minor gzip-only difference on unchanged `index-CnZkNedu.css` and `index-CaNv6Znx.js` reflects gzip compression measurement level; file hashes and raw byte counts are completely unchanged.

## 15. Phase 12L.1 Data Integrity Check (`12/12` SHA-256 Unchanged)
- `src/engineering-samples/types.ts`: `3dc90b6439ac8b4e1dd55f95aa0b5809c603c205f438724a3be497aa7a0ef9a8` (`OK`)
- `src/engineering-samples/sample-project.ts`: `04dae2d61c9ebcce9036023cec515b5c04fbca6b59c541961211f04dde1943dc` (`OK`)
- `src/engineering-samples/sample-documents.ts`: `8141d1b307d768be81b5cd412982bdaa59f716300e35c9cd9ac0b09c233e710c` (`OK`)
- `src/engineering-samples/sample-instruments.ts`: `4848a420d88c1d3bd63f421cb0b523f8d44cdf69e3b3876a834a1f8f13a07a77` (`OK`)
- `src/engineering-samples/sample-io-list.ts`: `d29bd317195651bda6be424d6d11c6b435a131eec8e6977399dd7c2402052bbf` (`OK`)
- `src/engineering-samples/sample-datasheets.ts`: `5b52bd00bb3bd708bb35bcbc9171c6eedb55cbac180dbaf289e3fe8798deb073` (`OK`)
- `src/engineering-samples/sample-connections.ts`: `401e0c1582e50d62aff0c41f0c949f141623b65f5c960a94c537c43f1fdf7ab9` (`OK`)
- `src/engineering-samples/sample-review.ts`: `382642a284b03c69c355e422f24c86a33f6b84f061aecaa78d6684aea0a90a56` (`OK`)
- `src/engineering-samples/sample-validation.ts`: `ba5f4fd7c4068ba1a1c1a6f0f398dd3ee54145472e51fcb03da97f72601938b9` (`OK`)
- `src/engineering-samples/index.ts`: `efb9ac3cd8f972a43a52c85c9d2950bd716632517352eb29e07c9e4031f2a8c5` (`OK`)
- `src/engineering-samples/engineering-samples-data.test.ts`: `9082250faee0f79602fa78aa0bdaa9634ef895f969aada00fe90ec760222235b` (`OK`)
- `src/engineering-samples/engineering-samples-validation.test.ts`: `e67e4f6318ed20d987e14e4861cec4d26e6ec116fa22c6b119b7e832f9d2f4ad` (`OK`)

## 16. Protected Core File SHA-256 Verification
- `src/utils/contactForm.ts`: `0150e15fa284c1110cad4755e104ddab2846098224ef3e8b3faf042882088a2b` (`MATCH 12L.1`)
- `src/utils/rfq-template-sync.test.ts`: `f9caaa74f78d377ac896a32c55098859c4e386da7ea9f6d8ae25bf29a025cc76` (`MATCH 12L.1`)
- `src/components/Calculators.tsx`: `448204debdba453a8c55fe405f685b8fdceb28b839ce9dd22c71da8afbdce942` (`MATCH 12L.1`)
- `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2` (`MATCH 12L.1`)
- `src/utils/analytics-service-mapping.test.ts`: `3f9a3d45e9dc022b30c348f4fefccfc10ed9d81d868a4fb303868feff01368b2` (`MATCH 12L.1`)
- `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` (`MATCH 12L.1`)
- `public/robots.txt`: `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996`
- `package.json`: `4eb8a14ef019d19cebbc9c8dbfcca875861e54b6c15dd499e990073aa9c3ee2f` (Phase 12L.2A state, unchanged in 12L.2B)
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c` (`MATCH 12L.1`)
- `vite.config.ts`: `2aaad09b93431eda933de10e99b4e8fe38187de5bdd90b97763c084c8a999ece` (Phase 12L.2A state, unchanged in 12L.2B)
- `index.html`: `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40` (`MATCH 12L.1`)
- `vi/index.html`: `f39022d867ebc7d2bb228c96fd043f50a1eeb284820fdb692460e19704848b40` (`MATCH 12L.1`)
- `en/index.html`: `ea16fa66f0596493be44e0b4ece0306b506f83227b4b2c667bc7e5f57b3ac10e` (`MATCH 12L.1`)
- `scripts/generate-engineering-samples.ts`: `21635c2dcf8056f7979b3786099878f244a336ed5bff4285f15b82d4e7d73797`
- `src/engineering-samples-entry.tsx`: `3cc3233561d3265cd8e9368eb7954f7ed2ad7b787c813157268bd4e79885f6a7`

## 17. Browser QA Status
- **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**
- No `chromium`, `chromium-browser`, or `google-chrome` binary exists in this runtime environment.
- Recommended owner manual checks on real browser viewports (`320`, `360`, `390`, `430`, `768`, `1024`, `1199`, `1200`, `1366`, `1440`, `1920px`): verify zero horizontal overflow, clean SVG crispness vs `<520px` stacked logical flow, header-to-breadcrumb spacing, `#sample-overview` anchor clearance, logo aspect ratio, and dark-hero contrast.

## 18. Issues Encountered & Resolved
1. `EngineeringSamplesPage.tsx` initially referenced `PT101_LOOP_REFERENCE.controllerId`, which threw at SSR time because the Phase 12L.1 `LoopReference` type uses `systemId`. Updated to `PT101_LOOP_REFERENCE.systemId`.
2. `src/engineering-samples/engineering-samples-routing.test.ts` contained two Phase 12L.2A negative `<svg` assertions. Updated those lines only while keeping all routing, header, `noindex,follow`, duplicate-ID, sitemap, and export-control checks intact.

## 19. Limitations & Risks
- All data displayed (`HL-DEMO-WTP-001`, `PT-101`, `04`/`06`/`09`/`05`) is simulated illustrative sample content (`NOT FOR CONSTRUCTION`) pending owner technical review.
- `dist/assets/engineering-samples-entry-BigIj_wk.css` grew `+11,235` bytes raw (`+2,047` bytes gzip) solely on `/vi|en/engineering-samples/`, with zero impact on Homepage/Service/Knowledge/Tools assets.

## 20. Final Release Status
```text
STATIC PASS — READY FOR PREMIUM ENGINEERING
HERO AND TECHNICAL SVG VISUAL REVIEW.
```
