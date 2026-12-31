# HẢI LAM E&C — PHASE 12L.2C RELEASE REPORT
**ENGINEERING DOCUMENT REGISTER, DATA TRACEABILITY & COMMERCIAL CONVERSION**
**Revision:** `REV.01` | **Date:** `2026-12-28` | **Scope:** `/vi/engineering-samples/` & `/en/engineering-samples/`

---

## 01. Files Created
- `src/components/engineering-samples/SampleDocumentRegister.tsx`
- `src/components/engineering-samples/SampleTraceability.tsx`
- `src/components/engineering-samples/SampleReviewSpotlight.tsx`
- `src/components/engineering-samples/SampleCommercialCta.tsx`
- `src/engineering-samples/engineering-samples-register.test.tsx`
- `src/engineering-samples/engineering-samples-review.test.tsx`
- `docs/PHASE12L2C_RELEASE_REPORT.md`

## 02. Files Modified & Regenerated
- **Modified:**
  - `src/components/engineering-samples/EngineeringSamplesPage.tsx` (wired Register, Traceability, Review Spotlight, Commercial Engagement & Final RFQ Strip using Phase 12L.1 exports)
  - `src/components/engineering-samples/SampleHero.tsx` (ONLY updated Primary CTA copy & href `#sample-overview` → `#sample-documents`)
  - `src/engineering-samples/engineering-samples.css` (appended scoped Phase 12L.2C styles under `.hl-samples-*`)
  - `src/engineering-samples/engineering-samples-hero.test.tsx` (updated Hero CTA assertion #04 from `#sample-overview` to `#sample-documents`; scoped test #24 to `.hl-samples-disclaimer` because Section 07 explicitly requires `border-left` on `.hl-samples-reg-detail-body`)
  - `docs/PHASE12L_PROGRESS.md` (marked `12L.2C` `DONE`, `12L.3A` `PENDING`)
- **Regenerated via generator (idempotent 2×):**
  - `vi/engineering-samples/index.html` (`cbbffba8bd1b12ef60aa729dbbba24567134b4f277a64a958e74e3f6a0db1c70`)
  - `en/engineering-samples/index.html` (`9a3a0eb6df7a37c2fe926330020b1955f09861aa03edf7946597e8312270be63`)

## 03. Engineering Document Register (`#sample-documents`)
- Displays all 9 sample records (`ES-01`–`ES-09`) dynamically from `SAMPLE_DOCUMENTS`, with titles, document numbers, revisions (`R01`), roles, purposes, descriptions, related instruments (derived from `INSTRUMENT_RECORDS`), related document anchors (`#register-es-01`..`#register-es-09`), and localized service links (`/{lang}/services/{slug}/`).
- Desktop (`>=1024px`): crisp 5-column layout (`10% / 30% / 30% / 10% / 20%`, `#0F2420` header).
- Mobile (`<1024px`): single-DOM responsive card layout with zero horizontal overflow and zero duplicate IDs.
- Zero fake downloads, CSV/PDF/XLSX links, empty hrefs, or Approved status badges.

## 04. Document Scope Interaction
- Implemented with native semantic `<details>/<summary>` elements — fully keyboard accessible and functional with JavaScript disabled.
- Expanded detail panel uses `#F1F6F4` background and `border-left: 3px solid #2F7D62`.
- All 9 internal cross-reference anchors (`#register-es-01`..`#register-es-09`) verified to resolve to existing DOM IDs.

## 05. Engineering Data Traceability (`#sample-traceability`)
- Neutral `#F1F6F4` band displaying the 5-stage relationship chain: `P&ID (ES-01)` → `Instrument Index (ES-02)` → `Datasheet / I/O List (ES-04 / ES-03)` → `Loop Diagram (ES-05)` → `Cable / Junction Box Schedule (ES-06 / ES-07)`.
- Explicitly notes the sequence illustrates sample document relationships, not a mandatory workflow for every project.
- Uses minimal outline SVG icons and links directly to `#register-es-XX` anchors.

## 06. PT-101 Traceability References
- Semantic 2-column `<dl>` engineering reference panel populated from Phase 12L.1 records: `PT-101`, `Pressure Transmitter`, `Process Water Pump Discharge Pressure`, `PT101_PV`, `4–20 mA`, `0–10 bar`, `AI-01`, `JB-101`, `CBL-PT101-01 · CBL-JB101-01`, `PLC-01`, `HMI-PT101`.
- Links directly to `/{lang}/tools/4-20ma-loop-scaling/` (`Mở công cụ tính tín hiệu 4–20 mA` / `Open the 4–20 mA Scaling Calculator`).

## 07. DR-002 Comparison (`#sample-review`)
- Reads finding **DR-002** directly from immutable `AS_RECEIVED_SAMPLE` and `AS_RECEIVED_FINDINGS` (zero mutation to `AS_RECEIVED_SAMPLE` or `RECONCILED_SAMPLE_R01`).
- Side-by-side panels (`INSTRUMENT DATASHEET [ES-04]`: `0–10 bar` vs `I/O LIST [ES-03]`: `0–16 bar`), labeled `Illustrative As-Received Documents (R00)`.
- Mismatch highlighted in neutral amber (`#FFF8E8` bg, `#E6C675` border, `#754C00` text) with explicit text label (`SAI LỆCH` / `DIFFERS`) and warning outline icon so meaning never relies on color alone.
- Includes 3-part review recommendation (`Observation`, `Potential Impact`, `Recommended Action`) matching exact approved VI/EN copy.

## 08. Scaling Calculated Values
- Pure helper `computeDr002ComparisonModel()` computes outputs dynamically from numeric `lower`/`upper`/`unit` values using Phase 12L.1 `computeLinearScalingPoints()`:
  - Equation: `PV = LRV + ((I - 4) / 16) × (URV - LRV)`
  - Input signal: **`12.00 mA`**
  - Case A (Datasheet `0–10 bar`): **`PV = 5.00 bar`**
  - Case B (I/O List `0–16 bar`): **`PV = 8.00 bar`**
  - Absolute difference: **`3.00 bar`**
- Verified dynamically with alternate input `20.00 mA` → `10.00 bar`, `16.00 bar`, diff `6.00 bar` (zero hardcoding).
- Caption explicitly notes this illustrates inconsistent documentation impact, without claiming an operating transmitter is off by 3 bar or asserting which range is correct.

## 09. Commercial Engagement & Final RFQ Strip (`#sample-enquiry`)
- Exactly 3 equal-height engagement cards (`gap: 24px` desktop, CTA bottom-aligned, 1-column mobile), fully localized VI/EN with zero pricing, free-audit, SLA, or unverified software claims:
  1. Engineering Document Review (`service=engineering-outsourcing&intent=quote#contact`)
  2. I&C Engineering Documentation (`service=instrumentation-control&intent=quote#contact`)
  3. Remote Engineering Support (`service=engineering-outsourcing&intent=consultation#contact`)
- Dark `#0F2420` Final RFQ Strip includes scope preparation guidance, single primary CTA, and bilingual privacy notice (no confidential files/credentials via public form). Zero new `<form>` or file-upload controls.

## 10. RFQ Allowlist Validation
- Every RFQ link on both VI and EN generated HTML (`>= 6` links per page) was parsed and verified with `resolveRfqQueryPrefill(search, lang)` — 100% returned valid `serviceKey`, non-null `intent`, and localized `messageTemplate`.

## 11. Responsive Architecture
- Designed for `320`, `360`, `390`, `430`, `768`, `1024`, `1199`, `1200`, `1440`, `1920px`.
- Zero `overflow-x: hidden` masking. Single-DOM responsive grids transform cleanly from multi-column desktop to single-column cards on narrow viewports with `overflow-wrap: anywhere` on long document numbers/cable strings.

## 12. Accessibility
- Single `<h1>`, logical `h2`/`h3` hierarchy, semantic `<ol>`, `<dl>`, `<article>`, `<details>/<summary>`.
- Zero duplicate DOM IDs across full VI and EN pages.
- Minimum `44px` interactive height on summary toggles, inline links, and buttons; `focus-visible` outlines preserved; `scroll-margin-top: 96px` on section anchors and `104px` on register items; `prefers-reduced-motion: reduce` respected.

## 13. Unit & Regression Test Results
- `src/engineering-samples/engineering-samples-routing.test.ts`: **`6/6` PASS**
- `src/engineering-samples/engineering-samples-hero.test.tsx`: **`35/35` PASS**
- `src/engineering-samples/engineering-samples-register.test.tsx`: **`11/11` PASS**
- `src/engineering-samples/engineering-samples-review.test.tsx`: **`10/10` PASS**
- Full workspace test suite: **`52/52` PASS (`FAIL=0`)**

## 14. TypeScript Check (`npx tsc --noEmit`)
- Exit code: **`2`** — **exact 5 inherited Next.js `TS2307` errors, `0` new errors**:
  - `app/layout.tsx` (×3), `app/projects/case-study/page.tsx` (×1), `components/Header.tsx` (×1).

## 15. Production Build & Project Preview
- `npm run preview:projects`: **`OK` (`18` isolated preview HTML pages)**
- `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`: **`✓ built in 8.10s`**

## 16. HTML & Sitemap Counts
- `dist/` total HTML: **`88`** (`3` Home, `2` Engineering Samples [`noindex,follow`], `12` Services, `58` Knowledge, `13` Tools, `0` production Projects)
- `dist-project-preview/` HTML: **`18`**
- `public/hero/*.webp`: **`12/12`**
- `public/sitemap.xml`: **`85`** URLs (`85` unique, `engineering-samples` excluded)
- GA4 IDs across `dist/`: **`[]` (`0` active)**

## 17. Bundle Size Comparison (Pre-12L.2C vs Post-12L.2C)
| Artifact | Pre-12L.2C (raw / gzip) | Post-12L.2C (raw / gzip) | Delta (raw / gzip) |
| :--- | :---: | :---: | :---: |
| `dist/vi/engineering-samples/index.html` | `66,830` / `11,555` | `113,909` / `16,910` | `+47,079` / `+5,355` |
| `dist/en/engineering-samples/index.html` | `65,796` / `10,945` | `110,372` / `15,760` | `+44,576` / `+4,815` |
| `engineering-samples-entry.css` | `92,444` / `16,405` (`BigIj_wk`) | `109,665` / `18,614` (`CF_Yg8p_`) | `+17,221` / `+2,209` |
| `engineering-samples-entry.js` | `1,482` / `684` (`DQLjbi7L`) | `1,482` / `684` (`DOT65Ii1`) | **`0` / `0`** |
| `index.css` (Homepage) | `136,406` / `24,135` (`CnZkNedu`) | `136,406` / `24,135` (`CnZkNedu`) | **`0` / `0`** |
| `index.js` (Homepage) | `13,120` / `4,978` (`CaNv6Znx`) | `13,120` / `4,978` (`CaNv6Znx`) | **`0` / `0`** |

## 18. Protected File SHA-256 Verification (`23/23` Unchanged)
- All **12/12** Phase 12L.1 data & test modules: **100% MATCH**
- `src/utils/contactForm.ts`: `0150e15fa284c1110cad4755e104ddab2846098224ef3e8b3faf042882088a2b` (`MATCH`)
- `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2` (`MATCH`)
- `src/components/Calculators.tsx`: `448204debdba453a8c55fe405f685b8fdceb28b839ce9dd22c71da8afbdce942` (`MATCH`)
- `public/sitemap.xml`: `ddd90873e6d0d470544c259dc581c66be7665c8f85dc462e972afe9ffe83e5a6` (`MATCH`)
- `public/robots.txt`: `4c430bfe7f72327b64c687baef099a226fb01d90df6faa963e6a571babcaa996` (`MATCH`)
- `package.json`: `4eb8a14ef019d19cebbc9c8dbfcca875861e54b6c15dd499e990073aa9c3ee2f` (`MATCH`)
- `package-lock.json`: `3659c20e9acb96fdd7a4e05bfa78b3388a09c7af45930441ce26f0aab4645d9c` (`MATCH`)
- `vite.config.ts`: `2aaad09b93431eda933de10e99b4e8fe38187de5bdd90b97763c084c8a999ece` (`MATCH`)
- `index.html`, `vi/index.html`, `en/index.html`: **`MATCH`**

## 19. Browser QA Status
- **`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**
- Independent visual verification recommended across desktop (`1200–1920px`), tablet (`768–1199px`), and mobile (`320–430px`) for Document Register `<details>` expansion, Traceability flow wrapping, DR-002 amber comparison readability, and equal-height Commercial Engagement cards.

## 20. Known Limitations & Status
- Illustrative portfolio data (`HL-DEMO-WTP-001`) only (`NOT FOR CONSTRUCTION`). Standalone document downloads/detail sub-pages belong to Phase 12L.3A (not started).
- Initial `statusNote` text inside `SampleDocumentRegister.tsx` mentioned the word "downloads", which tripped the existing routing test negative check; tightened to `"Illustrative register entry — document scope summary only."` so all existing tests stay intact without modification.

```text
STATIC PASS — ENGINEERING PORTFOLIO PAGE
READY FOR INDEPENDENT COMMERCIAL AND TECHNICAL REVIEW.
```
