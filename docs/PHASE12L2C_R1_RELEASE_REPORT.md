# HẢI LAM E&C — PHASE 12L.2C-R1 RELEASE REPORT
**ENGINEERING SAMPLES LANGUAGE SWITCH ANCHOR PRESERVATION FIX**
**Revision:** `REV.01` | **Date:** `2026-12-29`

---

## 01. Root Cause
In `src/navigation/navigation-links.ts`:
- `NAVIGATION_SHARED_PUBLIC_ANCHORS` only listed homepage/shared public section anchors (`hero`, `about`, `services`, ..., `contact`). It did **not** include the 5 Engineering Samples section anchors (`sample-overview`, `sample-documents`, `sample-traceability`, `sample-review`, `sample-enquiry`).
- `normalizeSafeAnchor(rawHash)` filtered all incoming hashes strictly against `NAVIGATION_SHARED_PUBLIC_ANCHORS`.
- `resolveLanguageSwitchHref()` passed the result into route `8b` (`/(vi|en)/engineering-samples/`), causing `#sample-documents` (and all 4 sibling anchors) to be stripped to `""` on both VI → EN and EN → VI switches.
- Secondary hardening finding caught during testing: `normalizeSafeAnchor()` called `rawHash.trim()` *before* `CONTROL_CHAR_PATTERN.test(...)`, which silently stripped trailing `\n`/`\r\n` instead of rejecting them.
- `src/navigation/language-switcher.ts` (`initLanguageSwitcher()`) already read `window.location.hash`, passed it to `resolveLanguageSwitchHref()`, and listened to `hashchange`, `popstate`, and `pageshow` — no modification was required.

## 02. Files Modified
- `src/navigation/navigation-links.ts` (before: `40a597c79cd65418ba8510b94502f2f9abc477028072dc290a5e152bb9324194` → after: `f84881176fcbc748882db9580306982417ea38b2f1bec11f1707cc798c8f6cca`)
- `src/engineering-samples/engineering-samples-routing.test.ts` (before: `c69d35086a774f13e9a4dcb4af5c3aafbd83f775c40ad35b8cce778932a52721` → after: `a77c2cbcfa4a5615b7319f495331f88d28364edc38a2829b0c085e17281c5cee`)
- `docs/PHASE12L_PROGRESS.md`
- `docs/PHASE12L2C_R1_RELEASE_REPORT.md` (created)

`src/navigation/language-switcher.ts` and `src/navigation/site-header-model.ts` were **NOT** modified.

## 03. Exact Code Diff (`src/navigation/navigation-links.ts`)
```diff
+export const NAVIGATION_ENGINEERING_SAMPLES_ANCHORS: ReadonlySet<string> = new Set<string>([
+  'sample-overview',
+  'sample-documents',
+  'sample-traceability',
+  'sample-review',
+  'sample-enquiry',
+]);

-export function normalizeSafeAnchor(rawHash?: string | null): string {
+export function normalizeSafeAnchor(
+  rawHash?: string | null,
+  allowedAnchors: ReadonlySet<string> = NAVIGATION_SHARED_PUBLIC_ANCHORS
+): string {
   if (!rawHash || rawHash === '#') return '';
+  if (CONTROL_CHAR_PATTERN.test(rawHash)) return '';
   const cleaned = rawHash.trim();
-  if (CONTROL_CHAR_PATTERN.test(cleaned)) return '';
   const id = cleaned.startsWith('#') ? cleaned.slice(1) : cleaned;
   if (!id || id.includes('#')) return '';
-  return NAVIGATION_SHARED_PUBLIC_ANCHORS.has(id) ? `#${id}` : '';
+  return allowedAnchors.has(id) ? `#${id}` : '';
 }

-  // 8b. Engineering Samples foundation routes (/(vi|en)/engineering-samples/)
+  // 8b. Engineering Samples routes (/(vi|en)/engineering-samples/)
   if (/^\/(?:vi|en)\/engineering-samples\/?(?:index\.html)?$/.test(relPath)) {
-    return `${baseUrl}${targetLang}/engineering-samples/${safeHash}`;
+    const sampleHash = normalizeSafeAnchor(
+      input.hash,
+      NAVIGATION_ENGINEERING_SAMPLES_ANCHORS
+    );
+    return `${baseUrl}${targetLang}/engineering-samples/${sampleHash}`;
   }
```

## 04. Anchor Whitelist
Scoped strictly to route `/(vi|en)/engineering-samples/?(index.html)?`:
1. `#sample-overview`
2. `#sample-documents`
3. `#sample-traceability`
4. `#sample-review`
5. `#sample-enquiry`

Zero changes to `NAVIGATION_SHARED_PUBLIC_ANCHORS`, History API, polling, or `localStorage`/`sessionStorage`.

## 05. Language Switching Matrix (`10/10` PASS)
| Anchor | VI → EN | EN → VI | `index.html` Variant | Status |
| :--- | :--- | :--- | :---: | :---: |
| `#sample-overview` | `/en/engineering-samples/#sample-overview` | `/vi/engineering-samples/#sample-overview` | PASS | PASS |
| `#sample-documents` | `/en/engineering-samples/#sample-documents` | `/vi/engineering-samples/#sample-documents` | PASS | PASS |
| `#sample-traceability` | `/en/engineering-samples/#sample-traceability` | `/vi/engineering-samples/#sample-traceability` | PASS | PASS |
| `#sample-review` | `/en/engineering-samples/#sample-review` | `/vi/engineering-samples/#sample-review` | PASS | PASS |
| `#sample-enquiry` | `/en/engineering-samples/#sample-enquiry` | `/vi/engineering-samples/#sample-enquiry` | PASS | PASS |

## 06. Invalid, Cross-Page & Malicious Anchor Tests (PASS)
- Empty / missing / nonexistent (`""`, `"#"`, `"#nonexistent"`, `"#sample-other"`, `"#sample-documents-extra"`, `"#register-es-01"`): stripped to `""`.
- Cross-page anchors on Engineering Samples (`#hero`, `#about`, `#services`, `#projects`, `#contact`, `#technical`, `#profile`): stripped to `""`.
- Reverse check (Engineering Samples anchors on `/vi/`, `/vi/services/instrumentation-control/`, `/vi/knowledge/`, `/vi/tools/4-20ma-loop-scaling/`): stripped to `""`.
- Malicious / control char / path fragments (`#sample-documents\u0000`, `#sample-documents\n`, `#sample-documents\r\n`, `#sample-documents\u007F`, `#sample-documents#contact`, `#../en/services/`, `#//evil.example/x`, `#javascript:alert(1)`, `#<script>alert(1)</script>`, `#sample-documents?foo=bar`, `#sample-documents/extra`): stripped to `""`.

## 07. Regression Tests (`src/engineering-samples/engineering-samples-routing.test.ts` — `13/13` PASS)
- Covers A (10/10 matrix + `index.html`), B (no anchor), C (nonexistent), D (cross-page both directions), E (control chars / paths / unsafe fragments), F (custom `baseUrl: '/hailam/'`), G (homepage RFQ query preservation), H (service switching), I (Knowledge Hub filters), J (calculator dedicated routing), K (existing URL security tests), plus `initLanguageSwitcher()` lifecycle test for deep-link initial sync, `hashchange`, and `popstate` (Back/Forward).
- Note: Updated the legacy Phase 12L.2A placeholder assertion in test `01` that tested `#contact` on `/vi/engineering-samples/` (which does not exist on Engineering Samples) to expect `/en/engineering-samples/` per Section 04 & 06D.

## 08. Full Test Suite
- **`TOTAL=52 PASS=52 FAIL=0`** (includes all 52 suites across the workspace with zero skipped tests).

## 09. TypeScript Results (`npx tsc --noEmit`)
- Exit code: **`2`** — **exact 5 inherited Next.js `TS2307` errors, `0` new errors**:
  - `app/layout.tsx` (×3), `app/projects/case-study/page.tsx` (×1), `components/Header.tsx` (×1).

## 10. Production Build & Output Counts
- `npm run preview:projects`: **`OK` (`18` isolated HTML pages)**
- `NODE_ENV=production VITE_GA4_MEASUREMENT_ID=DISABLED VITE_ANALYTICS_REQUIRE_CONSENT=true npm run build`: **`✓ built in 8.05s`**
  - `dist/` total HTML: **`88`** (`home: 3`, `engSamples: 2`, `services: 12`, `knowledge: 58`, `tools: 13`, `projects: 0`)
  - `dist-project-preview/` HTML: **`18`**
  - `public/hero/*.webp`: **`12/12`**
  - `public/sitemap.xml`: **`85`** URLs (`85` unique, `engineering-samples` excluded)
  - `dist/index.html === dist/vi/index.html`: **`true`**
  - `vi/engineering-samples` & `en/engineering-samples` contain `noindex,follow`: **`true`**
  - GA4 IDs in `dist/`: **`[]` (`0` active)**
  - `dist/assets/language-switcher-ML-9Xqj5.js`: `268.19 kB` (`gzip: 82.64 kB`, `+0.13 kB` raw / `+0.05 kB` gzip vs `268.06 kB` pre-fix)
  - `dist/assets/engineering-samples-entry-Da677caE.js`: `1.48 kB` (`gzip: 0.69 kB`, unchanged)

## 11. Protected SHA-256 Verification (`27/27` Unchanged)
- `src/navigation/language-switcher.ts`: `987020441f38615262cdd07ae06612759b3168d3daf7adfbf9be000bf51518db` (`MATCH`)
- `src/navigation/site-header-model.ts`: `ac4d4199e2e35cb5af8ee41fc239fae29f1b7cf689b62cbc64ece51b3e75e08b` (`MATCH`)
- All `12/12` Phase 12L.1 data & test modules: **`MATCH`**
- `src/components/engineering-samples/SampleHeroDiagram.tsx`: `35e8e5d247bc3cf389d0d1961a2e61f4b1d485b70596dee5298a7c9795ddaf37` (`MATCH`)
- `src/utils/contactForm.ts`: `0150e15fa284c1110cad4755e104ddab2846098224ef3e8b3faf042882088a2b` (`MATCH`)
- `src/utils/analytics.ts`: `b3b21108e39fe57e8eb39425a2e85aa72ed8de2f3fb55167b8e8a58a62ea4ce2` (`MATCH`)
- `src/components/Calculators.tsx`: `448204debdba453a8c55fe405f685b8fdceb28b839ce9dd22c71da8afbdce942` (`MATCH`)
- `src/engineering/formulas.ts`: `f6bb4d896e3c8092e2c11b42b9edf395698000e451bea6bcba4c7beeb9bda822` (`MATCH`)
- `public/sitemap.xml`, `public/robots.txt`, `package.json`, `package-lock.json`, `vite.config.ts`, `index.html`, `vi/index.html`, `en/index.html`: **`MATCH`**

## 12. Browser QA
**`BROWSER QA: NOT TESTED — NO_BROWSER_BINARY`**
No Chromium/Chrome binary is present in this environment. Independent Chromium verification is required on both `390px` and `1440px` viewports to confirm real-browser switching for `/vi/engineering-samples/#sample-documents` ↔ `/en/engineering-samples/#sample-documents` and all sibling anchors.

## 13. Known Limitations
- With JavaScript disabled, static `<a href="/en/engineering-samples/">` / `<a href="/vi/engineering-samples/">` links switch pages cleanly without fragment awareness (expected static HTML behavior; `<noscript>` fallback remains intact).
- Register item anchors (`#register-es-01`..`#register-es-09`) are intentionally excluded from the 5-anchor language switcher allowlist per Phase 12L.2C-R1 specification.

```text
PHASE 12L.2C-R1 COMPLETE
READY FOR INDEPENDENT VERIFICATION.
```
