# HẢI LAM E&C — PHASE 12L.3A.1 RELEASE REPORT
**ENGINEERING DOCUMENT FRAME, P&ID EXTRACT (ES-01) & INSTRUMENT INDEX (ES-02)**
**Revision:** `REV.01` | **Date:** `2026-12-29` | **Scope:** `/vi/engineering-samples/` & `/en/engineering-samples/`

---

## 01. Files Created
- `src/components/engineering-samples/EngineeringDocumentFrame.tsx`
- `src/components/engineering-samples/SamplePidExtract.tsx`
- `src/components/engineering-samples/SampleInstrumentIndex.tsx`
- `src/engineering-samples/engineering-samples-documents-a1.test.tsx`
- `docs/PHASE12L3A1_RELEASE_REPORT.md`

## 02. Files Modified & Regenerated
- **Modified:**
  - `src/components/engineering-samples/SampleDocumentRegister.tsx` (integrated `SamplePidExtract` for `ES-01` and `SampleInstrumentIndex` for `ES-02` inside existing native `<details>/<summary>`, with optional props defaulted to Phase 12L.1 exports; `ES-03..ES-09` unchanged)
  - `src/engineering-samples/engineering-samples.css` (appended scoped `.hl-doc-*`, `.hl-pid-svg`, and `.hl-samples-reg-preview-hint` rules; zero `overflow-x: hidden`)
  - `docs/PHASE12L_PROGRESS.md` (`12L.3A` → `IN PROGRESS`, `12L.3A.1` → `DONE`, `12L.3A.2` → `PENDING`)
- **Regenerated via `npx tsx scripts/generate-engineering-samples.ts` (idempotent 2×):**
  - `vi/engineering-samples/index.html` (`eadb600cb2d604cff7c8fe9a12d966faea55a382e1404427d056cbd7b353d7fb`)
  - `en/engineering-samples/index.html` (`5d720f10b7955480bdf7d718ea991846c9aa602fa478af34339955fdde2a0329`)

## 03. Shared Engineering Document Frame (`EngineeringDocumentFrame.tsx`)
- Reusable title-block component designed for `ES-01..ES-09` without hardcoding individual documents or duplicating datasets.
- Displays:
  - Header lockup: `HẢI LAM E&C` / `ENGINEERING DOCUMENT SAMPLE`
  - Prominent neutral disclaimer: `HỒ SƠ MINH HỌA · KHÔNG SỬ DỤNG ĐỂ THI CÔNG` (VI) / `ILLUSTRATIVE SAMPLE · NOT FOR CONSTRUCTION` (EN)
  - Document title bar (`ES-01` / `ES-02` + localized title)
  - Structured metadata `<dl>` (`Project: HL-DEMO-WTP-001`, `Document No.`, `Revision`, `Discipline`, `Status`)
  - Optional `Engineering Notes`, `Related Documents` (internal `#register-es-XX` anchors), commercial note, and `#C81010` CTA link
- Visual system: `#2F7D62`, `#0F2420`, `#FFFFFF`, `#F1F6F4`, `#FAFCFB`, `#BFCFC9`, `#DCE6E2`, `#202B29`, `#C81010`; `1px` border, `8px` radius, responsive padding (`14px` / `16px` / `20px` / `24px`), monospace identifiers, `tabular-nums`, zero heavy shadows, zero neon/glassmorphism, zero fake `Approved By` / `Checked By` / signatures / stamps / client logos.

## 04. ES-01 — P&ID Extract (`HL-DEMO-WTP-001-PID-001`)
- Title: `Minh họa trích xuất tag từ P&ID` (VI) / `Illustrative P&ID Tag Extraction` (EN).
- Inline vector SVG (`viewBox="0 0 840 342"`, `role="img"`, language-scoped `<title>`, `<desc>`, and pattern IDs, two-row zero-overlap legend):
  - `<desc>` dynamically lists actual extracted instrument tags and process equipment records.
  - Displays only verified dataset entities (`TK-101`, `P-101`, `PT-101`, `FT-102`, `LT-103`, `XV-104`) and dashed `associatedEquipmentIds` reference links (explicitly labeled as dataset links, not pipeline routing).
  - Omits pipeline routing, line size, line number, flow direction, valve fail position, interlock logic, safety functions, operating pressure, and equipment capacity; makes zero full ISA-5.1 compliance claims.
- Semantic table below SVG (`<caption>`, `<thead>`, `<tbody>`, `<th scope="col">`) with 5 columns: `Tag Number`, `Instrument Type`, `Service Description`, `Related Equipment`, `Related Document`.
- Includes approved VI/EN commercial note and CTA (`Yêu cầu rà soát P&ID` / `Request a P&ID Review`).

## 05. ES-02 — Instrument Index (`HL-DEMO-WTP-001-INS-001`)
- Dynamic summary strip (`computeInstrumentIndexSummary()`) derived from unique tags — never double-counts multi-signal instruments:
  - `Total Instruments` / `Tổng số thiết bị`: **`04`**
  - `Instruments with I/O References` / `Thiết bị có tham chiếu I/O`: **`04`**
  - `Available Datasheets` / `Phiếu thông số hiện có`: **`01`**
- Semantic 11-column engineering table (dynamically hides completely empty columns; verified in test #15):
  1. `Item No.` (right-aligned `tabular-nums`)
  2. `Tag Number` (monospace)
  3. `Instrument Type`
  4. `Service Description`
  5. `Equipment Reference` (monospace)
  6. `Measuring Range` (right-aligned `tabular-nums`, `N/A` for discrete `XV-104`)
  7. `Engineering Unit` (monospace, `N/A` for discrete `XV-104`)
  8. `Signal Type` (exact per record: `4–20 mA` or `24 VDC DI/DO`)
  9. `I/O Reference` (lists all matching `signalId (ioType / channelReference)` entries)
  10. `Datasheet Reference` (links to `#register-es-04` for `PT-101`, `—` for others)
  11. `Remarks`
- Wrapped in local horizontal scroll container (`overflow-x: auto`) with mobile swipe hint (`Vuốt ngang để xem đầy đủ bảng dữ liệu.` / `Swipe horizontally to view the full table.`).
- Includes approved VI/EN commercial note and CTA (`Yêu cầu báo giá Instrument Index` / `Request an Instrument Index Quote`).

## 06. Actual Instrument Count
- **`4`** unique primary instrument records (`PT-101`, `FT-102`, `LT-103`, `XV-104`).
- Supporting process equipment (`TK-101`, `P-101`) rendered separately from instrument tags.

## 07. Actual Signal References (`6` Total)
- `PT-101`: `PT101_PV` (`AI / AI-01`) — `0–10 bar` (`4–20 mA`)
- `FT-102`: `FT102_PV` (`AI / AI-02`) — `0–100 m³/h` (`4–20 mA`)
- `LT-103`: `LT103_PV` (`AI / AI-03`) — `0–5 m` (`4–20 mA`)
- `XV-104`: `XV104_OPEN_CMD` (`DO / DO-01`), `XV104_OPEN_FB` (`DI / DI-01`), `XV104_CLOSED_FB` (`DI / DI-02`) — `24 VDC DI/DO`, range `N/A`

## 08. Datasheet References
- **`1`** available sample datasheet: `PT-101` → `HL-DEMO-WTP-001-DS-001` (`ES-04`, internal link `#register-es-04`).
- `FT-102`, `LT-103`, `XV-104`: `—` (unassigned; zero fabricated datasheet links).

## 09. Engineering Limitations
- `HL-DEMO-WTP-001` is illustrative simulated data (`NOT FOR CONSTRUCTION`).
- Manufacturer, Model, Process Connection, Accuracy, Hazardous Area Classification, line sizes, line numbers, flow direction, fail position, and SIL/safety claims are intentionally omitted.
- `ES-03` through `ES-09` remain summary-only entries pending Phase 12L.3A.2 / 12L.3B / 12L.3C.

## 10. RFQ Links (`4/4` Validated)
- ES-01 VI/EN: `/{lang}/?service=engineering-outsourcing&intent=quote#contact` (`resolveRfqQueryPrefill()` → valid `engineering-outsourcing` / `quote`)
- ES-02 VI/EN: `/{lang}/?service=engineering-outsourcing&intent=quote#contact` (`resolveRfqQueryPrefill()` → valid `engineering-outsourcing` / `quote`)

## 11. Unit & Regression Tests
- `src/engineering-samples/engineering-samples-documents-a1.test.tsx`: **`27/27` PASS**
- `src/engineering-samples/engineering-samples-register.test.tsx`: **`11/11` PASS**
- `src/engineering-samples/engineering-samples-hero.test.tsx`: **`35/35` PASS**
- `src/engineering-samples/engineering-samples-routing.test.ts`: **`13/13` PASS**
- `src/engineering-samples/engineering-samples-review.test.tsx`: **`10/10` PASS**
- `src/engineering-samples/engineering-samples-data.test.ts`: **`12/12` PASS**
- `src/engineering-samples/engineering-samples-validation.test.ts`: **`18/18` PASS**
- `src/utils/rfq-commercial.test.ts`: **`28/28` PASS**
- `src/services/service-commercial-polish.test.ts`: **`12/12` PASS (`34 WP`)**
- Full workspace suite: **`TOTAL=53 PASS=53 FAIL=0`** (initial test run flagged 1 hardcoded `<desc>` assertion in `a1.test`, fixed cleanly in `SamplePidExtract.tsx` to build `<desc>` dynamically + tightened 2 test regexes; re-run passed `27/27`).

## 12. TypeScript Check (`npx tsc --noEmit`)
- Exit code: **`2`** — **exact 5 inherited Next.js `TS2307` errors, `0` new errors**:
  - `app/layout.tsx` (×3), `app/projects/case-study/page.tsx` (×1), `components/Header.tsx` (×1).
- Initial `tsc` caught 2 `TS2769` errors in `engineering-samples-documents-a1.test.tsx` (`React.createElement` `children` prop typing); resolved by passing `children` inside the props object.

## 13. Production Build & Output Counts
- `npm run preview:projects`: **`OK` (`18` isolated preview HTML pages)**
- `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`: **`✓ built in 8.11s`**
- `dist/` total HTML: **`88`** (`home: 3`, `engSamples: 2`, `services: 12`, `knowledge: 58`, `tools: 13` incl. `dist/tools.html`, `projects: 0`)
- `dist-project-preview/` HTML: **`18`**
- `public/sitemap.xml`: **`85`** URLs (`85` unique, `engineering-samples` excluded)
- `public/hero/*.webp`: **`12/12`**
- Sample documents: **`9`** (`ES-01..ES-09`); detailed previews: **`2`** (`ES-01`, `ES-02`)
- Commercial work packages: **`34`**
- `dist/index.html === dist/vi/index.html`: **`true`**
- `noindex,follow` preserved on both VI/EN Engineering Samples pages: **`true`**
- GA4 IDs in `dist/`: **`[]` (`0` active)**
- Unpublished leaks (`ready_for_review` / `"equipment-supply"`): **`[]` (`0`)**

## 14. Bundle Size Comparison (Pre-12L.3A.1 vs Post-12L.3A.1)
| Artifact | Pre-12L.3A.1 (raw / gzip) | Post-12L.3A.1 (raw / gzip) | Delta (raw / gzip) |
| :--- | :---: | :---: | :---: |
| `vi/engineering-samples/index.html` (src) | `113,719` / `16,868` | `135,503` / `20,324` | `+21,784` / `+3,456` |
| `en/engineering-samples/index.html` (src) | `110,182` / `15,711` | `130,618` / `18,951` | `+20,436` / `+3,240` |
| `dist/vi/engineering-samples/index.html` | `113,909` / `16,910` | `135,693` / `20,365` | `+21,784` / `+3,455` |
| `dist/en/engineering-samples/index.html` | `110,372` / `15,760` | `130,808` / `19,000` | `+20,436` / `+3,240` |
| `engineering-samples-entry.css` | `109,665` / `18,614` (`CF_Yg8p_`) | `117,715` / `19,729` (`C8UQehN6`) | `+8,050` / `+1,115` |
| `engineering-samples-entry.js` | `1,482` / `684` | `1,482` / `690` (`CUa7iSyR`) | **`0` / `+6` (0 dataset in JS)** |
| `index-CnZkNedu.css` (Homepage) | `136,406` / `24,135` | `136,406` / `24,135` | **`0` / `0`** |
| `index.js` (Homepage) | `13,120` / `4,978` | `13,120` / `4,983` (`qjufsJAi`) | **`0` / `+5`** |
| `language-switcher-ML-9Xqj5.js` | `268,187` / `82,635` | `268,187` / `82,635` | **`0` / `0` (hash unchanged)** |

## 15. Protected File SHA-256 Verification (`129/129` Unchanged)
All **129** snapshotted protected files matched pre-edit SHA-256 (`changed: []`), including:
- All Phase 12L.1 data & test modules (`12/12`)
- `src/navigation/*` (including Phase 12L.2C-R1 `navigation-links.ts`: `f84881176fcbc748882db9580306982417ea38b2f1bec11f1707cc798c8f6cca` and `language-switcher.ts`)
- `src/hero/*`, `public/hero/*`, `src/services/*`, `src/knowledge/*`, `src/projects/*`
- `src/components/engineering-samples/SampleHero.tsx`, `SampleHeroDiagram.tsx`, `SampleReviewSpotlight.tsx`
- `src/engineering/formulas.ts`, `src/components/Calculators.tsx`, `src/utils/contactForm.ts`, `src/utils/analytics.ts`, `src/utils/exportCalcSheet.ts`
- `index.html`, `vi/index.html`, `en/index.html`, `index.tsx`, `index.css`
- `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `public/sitemap.xml`, `public/robots.txt`, `.github/workflows/deploy.yml`

## 16. Browser QA
```text
BROWSER QA:
NOT TESTED — NO_BROWSER_BINARY.
```
No Chromium/Chrome binary is installed in this container. Independent visual inspection is recommended at `320`, `360`, `390`, `430`, `768`, `1024`, `1199`, `1200`, `1440`, and `1920px` for `<details>` expansion of `ES-01`/`ES-02`, SVG legend spacing, local horizontal table scrolling, and CTA wrapping.

## 17. Known Limitations
- `ES-03` through `ES-09` do not yet have detailed document previews (queued for Phase 12L.3A.2, 12L.3B, 12L.3C).
- No downloadable PDF/CSV/XLSX/DWG files exist yet.
- Data remains simulated (`HL-DEMO-WTP-001`) and unreviewed by an independent engineer.

## 18. Rollback Instructions
To revert Phase 12L.3A.1 cleanly without affecting Phase 12L.2C-R1:
1. Delete the 5 created files: `EngineeringDocumentFrame.tsx`, `SamplePidExtract.tsx`, `SampleInstrumentIndex.tsx`, `engineering-samples-documents-a1.test.tsx`, `docs/PHASE12L3A1_RELEASE_REPORT.md`.
2. Restore `SampleDocumentRegister.tsx`, `engineering-samples.css`, and `docs/PHASE12L_PROGRESS.md` to their Phase 12L.2C-R1 state.
3. Re-run `npx tsx scripts/generate-engineering-samples.ts` and `npm run build`.

```text
PHASE 12L.3A.1 COMPLETE
READY FOR INDEPENDENT DOCUMENT REVIEW.
```
