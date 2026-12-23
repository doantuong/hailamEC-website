import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CapabilityDiagram } from '../components/projects/CapabilityDiagram';
import { ENGINEERING_CAPABILITIES, type CapabilityDiagramType } from './capabilities';
import type { DiagramDetailMode } from '../components/projects/diagrams/DiagramPrimitives';

const EXPECTED_TYPES: readonly CapabilityDiagramType[] = [
  'instrument-index',
  'instrument-loop',
  'automation-architecture',
  'control-panel',
  'environmental-monitoring',
  'commissioning-checklist',
];

const DETAIL_MODES: readonly DiagramDetailMode[] = ['full', 'compact'];
const LANGS: readonly ('vi' | 'en')[] = ['vi', 'en'];
const DISPLAY_WIDTHS = [280, 320, 360, 400, 480] as const;

function collectIds(markup: string): string[] {
  return [...markup.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
}

function collectUrlRefs(markup: string): string[] {
  return [...markup.matchAll(/url\(#([^)]+)\)/g)].map((m) => m[1]);
}

function collectAriaLabelledByRefs(markup: string): string[] {
  const out: string[] = [];
  for (const m of markup.matchAll(/aria-labelledby="([^"]+)"/g)) {
    out.push(...m[1].trim().split(/\s+/).filter(Boolean));
  }
  return out;
}

function extractFontSizes(markup: string): number[] {
  return [...markup.matchAll(/<text\b[^>]*\bfont-size="([0-9.]+)"[^>]*>/g)].map((m) => Number(m[1]));
}

function summarizeFonts(markup: string) {
  const sizes = extractFontSizes(markup);
  const minSvg = sizes.length ? Math.min(...sizes) : 0;
  const maxSvg = sizes.length ? Math.max(...sizes) : 0;
  const effectiveByWidth: Record<number, { minCss: number; maxCss: number; under8: number; under10: number }> = {};
  for (const w of DISPLAY_WIDTHS) {
    const scale = w / 480;
    effectiveByWidth[w] = {
      minCss: Number((minSvg * scale).toFixed(2)),
      maxCss: Number((maxSvg * scale).toFixed(2)),
      under8: sizes.filter((s) => s * scale < 8).length,
      under10: sizes.filter((s) => s * scale < 10).length,
    };
  }
  return {
    count: sizes.length,
    minSvg: Number(minSvg.toFixed(2)),
    maxSvg: Number(maxSvg.toFixed(2)),
    effectiveByWidth,
  };
}

// 1. Verify six expected diagram types match Phase 12C.1 dataset
const actualTypes = ENGINEERING_CAPABILITIES.map((c) => c.diagramType);
assert.deepEqual(actualTypes, EXPECTED_TYPES, 'Diagram types must match Phase 12C.1 dataset');

// 2. Test ALL 24 combinations (6 diagrams x 2 detail modes x 2 languages)
const sizesBytes: Record<string, { fullVi: number; fullEn: number; compactVi: number; compactEn: number }> = {};
const fontMetrics: Record<string, { full: ReturnType<typeof summarizeFonts>; compact: ReturnType<typeof summarizeFonts> }> = {};

for (const type of EXPECTED_TYPES) {
  const defaultMarkupVi = renderToStaticMarkup(<CapabilityDiagram type={type} lang="vi" />);
  const fullMarkupVi = renderToStaticMarkup(<CapabilityDiagram type={type} lang="vi" detail="full" />);
  const fullMarkupEn = renderToStaticMarkup(<CapabilityDiagram type={type} lang="en" detail="full" />);
  const compactMarkupVi = renderToStaticMarkup(<CapabilityDiagram type={type} lang="vi" detail="compact" />);
  const compactMarkupEn = renderToStaticMarkup(<CapabilityDiagram type={type} lang="en" detail="compact" />);
  const decoMarkup = renderToStaticMarkup(<CapabilityDiagram type={type} lang="vi" decorative detail="compact" />);

  // Default detail MUST equal explicit detail="full" (ignoring React useId suffix differences)
  const normalizeUseId = (s: string) => s.replace(/hlcap-[tdg]-[^" ]+/g, 'hlcap-ID');
  assert.equal(
    normalizeUseId(defaultMarkupVi),
    normalizeUseId(fullMarkupVi),
    `${type}: default detail must match detail="full"`
  );

  sizesBytes[type] = {
    fullVi: Buffer.byteLength(fullMarkupVi, 'utf8'),
    fullEn: Buffer.byteLength(fullMarkupEn, 'utf8'),
    compactVi: Buffer.byteLength(compactMarkupVi, 'utf8'),
    compactEn: Buffer.byteLength(compactMarkupEn, 'utf8'),
  };

  fontMetrics[type] = {
    full: summarizeFonts(fullMarkupVi),
    compact: summarizeFonts(compactMarkupVi),
  };

  const combos: Array<[DiagramDetailMode, 'vi' | 'en', string]> = [
    ['full', 'vi', fullMarkupVi],
    ['full', 'en', fullMarkupEn],
    ['compact', 'vi', compactMarkupVi],
    ['compact', 'en', compactMarkupEn],
  ];

  for (const [detail, lang, markup] of combos) {
    const label = `${type} [${detail}/${lang}]`;
    assert.ok(markup.startsWith('<svg '), `${label}: must render root <svg>`);
    assert.ok(markup.endsWith('</svg>'), `${label}: must close </svg>`);
    assert.ok(markup.includes('viewBox="0 0 480 300"'), `${label}: invalid viewBox`);
    assert.ok(markup.includes('preserveAspectRatio="xMidYMid meet"'), `${label}: invalid preserveAspectRatio`);

    const primitiveCount = (markup.match(/<(rect|path|line|circle|polygon|polyline|text)\b/g) ?? []).length;
    assert.ok(primitiveCount >= 12, `${label}: expected engineering primitives, got ${primitiveCount}`);

    // Informative accessibility mode
    assert.ok(markup.includes('role="img"'), `${label}: requires role="img"`);
    assert.ok(!markup.includes('aria-hidden="true"'), `${label}: must not set aria-hidden`);
    assert.ok(markup.includes('<title id="'), `${label}: requires localized <title>`);
    assert.ok(markup.includes('<desc id="'), `${label}: requires localized <desc>`);

    // Unique IDs & valid internal references
    const ids = collectIds(markup);
    assert.equal(new Set(ids).size, ids.length, `${label}: duplicate IDs inside single SVG`);
    const idSet = new Set(ids);
    for (const ref of collectUrlRefs(markup)) {
      assert.ok(idSet.has(ref), `${label}: missing url(#${ref}) target`);
    }
    for (const ref of collectAriaLabelledByRefs(markup)) {
      assert.ok(idSet.has(ref), `${label}: missing aria-labelledby target "${ref}"`);
    }

    // No external images, scripts, event handlers, or data URLs
    assert.ok(!/<image\b/i.test(markup), `${label}: <image> forbidden`);
    assert.ok(!/<script\b/i.test(markup), `${label}: <script> forbidden`);
    assert.ok(!/\bon[a-z]+=/i.test(markup), `${label}: inline event handler forbidden`);
    assert.ok(
      !/https?:\/\/(?!www\.w3\.org\/2000\/svg)|\bdata:(?:image|text|application|font|audio|video|;base64)|unsplash/i.test(
        markup
      ),
      `${label}: external URL/data URI forbidden`
    );

    // No NaN or Infinity coordinates
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(markup), `${label}: NaN/Infinity detected`);

    // No fabricated claims, signatures, or fake PASS results
    assert.ok(!/\bPASS\b|\b99\.9%|\b192\.168\.|\b10\.0\./i.test(markup), `${label}: fabricated claim/IP detected`);
    assert.ok(!/\bLK\b/.test(markup), `${label}: legacy brand "LK" leaked`);

    // Compact mode MUST achieve 10-12 CSS px at 320px width (15-18 SVG units)
    if (detail === 'compact') {
      const stats = summarizeFonts(markup);
      assert.ok(stats.count >= 4, `${label}: expected essential compact labels, got ${stats.count}`);
      assert.ok(
        stats.minSvg >= 15,
        `${label}: compact min font-size must be >= 15 SVG units (10 CSS px @ 320px), got ${stats.minSvg}`
      );
      assert.ok(
        stats.maxSvg <= 18.5,
        `${label}: compact max font-size must stay <= 18 SVG units (12 CSS px @ 320px), got ${stats.maxSvg}`
      );
      assert.equal(stats.effectiveByWidth[320].under10, 0, `${label}: zero compact labels should be < 10px at 320px`);
    }
  }

  // Distinct VI/EN titles & descriptions
  for (const [mode, viM, enM] of [
    ['full', fullMarkupVi, fullMarkupEn],
    ['compact', compactMarkupVi, compactMarkupEn],
  ] as const) {
    const viTitle = viM.match(/<title[^>]*>([^<]+)<\/title>/)?.[1] ?? '';
    const enTitle = enM.match(/<title[^>]*>([^<]+)<\/title>/)?.[1] ?? '';
    const viDesc = viM.match(/<desc[^>]*>([^<]+)<\/desc>/)?.[1] ?? '';
    const enDesc = enM.match(/<desc[^>]*>([^<]+)<\/desc>/)?.[1] ?? '';
    assert.ok(viTitle && enTitle && viTitle !== enTitle, `${type} [${mode}]: VI and EN titles must differ`);
    assert.ok(viDesc && enDesc && viDesc !== enDesc, `${type} [${mode}]: VI and EN descriptions must differ`);
  }

  // Decorative mode checks
  assert.ok(decoMarkup.includes('aria-hidden="true"'), `${type}: decorative mode requires aria-hidden="true"`);
  assert.ok(decoMarkup.includes('focusable="false"'), `${type}: decorative mode requires focusable="false"`);
  assert.ok(!decoMarkup.includes('role="img"'), `${type}: decorative mode must not set role="img"`);
  assert.ok(!decoMarkup.includes('<title'), `${type}: decorative mode must not include <title>`);
  assert.ok(!decoMarkup.includes('<desc'), `${type}: decorative mode must not include <desc>`);
}

// 3. Technical Accuracy Regression Checks (Phase 12C.2-R1)

// 3a. Automation Architecture: independent PT -> AI-01, FT -> AI-02, AO-01 -> Valve, RUN FB -> DI-01, DO-01 -> RUN CMD
const autoFull = renderToStaticMarkup(<CapabilityDiagram type="automation-architecture" lang="en" detail="full" />);
for (const ch of ['AI-01', 'AI-02', 'AO-01', 'DI-01', 'DO-01', 'RUN FB', 'RUN CMD']) {
  assert.ok(autoFull.includes(`>${ch}</text>`), `automation-architecture [full]: missing channel label ${ch}`);
}
// Separate PT -> AI-01 and FT -> AI-02 paths (not merged at a shared trunk)
assert.ok(autoFull.includes('d="M104 221 V205 H184 V196"'), 'automation-architecture [full]: missing PT -> AI-01 path');
assert.ok(autoFull.includes('d="M224 221 V196"'), 'automation-architecture [full]: missing independent FT -> AI-02 path');
assert.ok(autoFull.includes('d="M279 192 V220"'), 'automation-architecture [full]: missing AO-01 -> Valve path');
assert.ok(autoFull.includes('d="M366 225 V208 H344 V196"'), 'automation-architecture [full]: missing Drive FB -> DI-01 path');
assert.ok(autoFull.includes('d="M411 192 V208 H390 V222"'), 'automation-architecture [full]: missing DO-01 -> Drive CMD path');
// Distinct Ethernet solid vs Field I/O dashed
assert.ok(autoFull.includes('stroke-width="2.6"'), 'automation-architecture [full]: Ethernet line must have thicker solid stroke');
assert.ok(autoFull.includes('stroke-dasharray="4 3"'), 'automation-architecture [full]: Field I/O lines must be dashed');

const autoCompact = renderToStaticMarkup(<CapabilityDiagram type="automation-architecture" lang="en" detail="compact" />);
assert.ok(autoCompact.includes('d="M86 220 V206 H168 V197"'), 'automation-architecture [compact]: missing PT -> AI path');
assert.ok(autoCompact.includes('d="M228 220 V197"'), 'automation-architecture [compact]: missing independent FT -> AI path');
assert.ok(autoCompact.includes('d="M290 192 V222"'), 'automation-architecture [compact]: missing AO -> CV path');
assert.ok(autoCompact.includes('d="M372 224 V208 H350 V197"'), 'automation-architecture [compact]: missing M -> DI path');
assert.ok(autoCompact.includes('d="M408 192 V208 H396 V221"'), 'automation-architecture [compact]: missing DO -> M path');

// 3b. Instrument Loop: strictly orthogonal horizontal 4-20 mA path (no diagonal segment inside JB-01)
const loopFull = renderToStaticMarkup(<CapabilityDiagram type="instrument-loop" lang="en" detail="full" />);
const loopCompact = renderToStaticMarkup(<CapabilityDiagram type="instrument-loop" lang="en" detail="compact" />);
assert.ok(loopFull.includes('CONCEPTUAL LOOP — NOT FOR WIRING'), 'instrument-loop [full]: must preserve disclaimer');
for (const [mode, markup] of [
  ['full', loopFull],
  ['compact', loopCompact],
] as const) {
  const pathDs = [...markup.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map((m) => m[1]);
  const signalPaths = pathDs.filter((d) => /^M[\d.]+\s+(?:120|128)\s+H[\d.]+$/.test(d));
  const minSegments = mode === 'full' ? 3 : 1;
  assert.ok(
    signalPaths.length >= minSegments,
    `instrument-loop [${mode}]: expected >= ${minSegments} continuous horizontal signal segments, got ${signalPaths.length}`
  );
  for (const d of pathDs) {
    if (d.includes('120') || d.includes('128')) {
      assert.ok(!/\bL\b/i.test(d), `instrument-loop [${mode}]: unexpected diagonal segment "${d}"`);
    }
  }
}

// 3c. CEMS / WQMS: 3 distinct path styles (solid gas sample, dash-dot probe signal, dashed digital data)
const envFull = renderToStaticMarkup(<CapabilityDiagram type="environmental-monitoring" lang="en" detail="full" />);
const envCompact = renderToStaticMarkup(<CapabilityDiagram type="environmental-monitoring" lang="en" detail="compact" />);
for (const label of ['GAS SAMPLE', 'PROBE SIGNAL', 'DIGITAL DATA', 'INDEPENDENT · NO THRESHOLDS']) {
  assert.ok(envFull.includes(label), `environmental-monitoring [full]: missing legend/disclaimer "${label}"`);
}
for (const [mode, markup] of [
  ['full', envFull],
  ['compact', envCompact],
] as const) {
  assert.ok(
    markup.includes('stroke="#2F6878"') && markup.includes('stroke-dasharray="8 3 2 3"'),
    `environmental-monitoring [${mode}]: missing distinct dash-dot probe signal`
  );
  assert.ok(
    markup.includes('stroke="#2F7D62"') && markup.includes('stroke-dasharray="4 3"'),
    `environmental-monitoring [${mode}]: missing distinct dashed digital data`
  );
  assert.ok(
    /<path\b[^>]*stroke="#202B29"(?![^>]*stroke-dasharray)/.test(markup),
    `environmental-monitoring [${mode}]: missing solid gas sample path`
  );
}

// 3d. Commissioning Checklist: blank checkboxes, zero checkmarks or PASS/signatures
for (const mode of DETAIL_MODES) {
  const markup = renderToStaticMarkup(<CapabilityDiagram type="commissioning-checklist" lang="en" detail={mode} />);
  const blankBoxes = (
    markup.match(/width="(?:14|18)" height="(?:14|18)" rx="(?:1\.5|2)" fill="#FFFFFF" stroke="#49635C"/g) ?? []
  ).length;
  assert.equal(blankBoxes, 5, `commissioning-checklist [${mode}]: expected exactly 5 blank checkboxes`);
  assert.ok(!/✓|✔|\bCHECKED\b|\bSIGNED\b|\bAPPROVED\b/i.test(markup), `commissioning-checklist [${mode}]: must remain blank`);
}

// 4. Render 6 full + 6 compact together (12 instances) to verify ZERO ID collisions
const combinedMixed = renderToStaticMarkup(
  <div>
    {EXPECTED_TYPES.map((type) => (
      <CapabilityDiagram key={`full-${type}`} type={type} lang="vi" detail="full" />
    ))}
    {EXPECTED_TYPES.map((type) => (
      <CapabilityDiagram key={`compact-${type}`} type={type} lang="en" detail="compact" />
    ))}
  </div>
);
const mixedIds = collectIds(combinedMixed);
assert.equal(new Set(mixedIds).size, mixedIds.length, '6 full + 6 compact rendered together must have zero duplicate IDs');
const mixedIdSet = new Set(mixedIds);
for (const ref of [...collectUrlRefs(combinedMixed), ...collectAriaLabelledByRefs(combinedMixed)]) {
  assert.ok(mixedIdSet.has(ref), `Combined mixed-tree missing reference target "${ref}"`);
}

// 5. Render all 24 combinations together in ONE tree
const combinedAll24 = renderToStaticMarkup(
  <div>
    {EXPECTED_TYPES.flatMap((type) =>
      DETAIL_MODES.flatMap((detail) =>
        LANGS.map((lang) => (
          <CapabilityDiagram key={`${type}-${detail}-${lang}`} type={type} lang={lang} detail={detail} />
        ))
      )
    )}
  </div>
);
const all24Ids = collectIds(combinedAll24);
assert.equal(new Set(all24Ids).size, all24Ids.length, 'All 24 diagram instances must have unique IDs');
const all24IdSet = new Set(all24Ids);
for (const ref of [...collectUrlRefs(combinedAll24), ...collectAriaLabelledByRefs(combinedAll24)]) {
  assert.ok(all24IdSet.has(ref), `Combined 24-tree missing reference target "${ref}"`);
}

// 6. Verify isolation: no legacy project data, validation, knowledge catalog, or Node.js imports
const diagramDir = path.join(process.cwd(), 'src', 'components', 'projects');
const filesToScan = [
  path.join(diagramDir, 'CapabilityDiagram.tsx'),
  ...fs
    .readdirSync(path.join(diagramDir, 'diagrams'))
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => path.join(diagramDir, 'diagrams', f)),
];
for (const filePath of filesToScan) {
  const src = fs.readFileSync(filePath, 'utf8');
  assert.ok(!/from\s+['"][^'"]*data\/projects['"]/.test(src), `${filePath}: must not import legacy data/projects`);
  assert.ok(!/from\s+['"][^'"]*project-data['"]/.test(src), `${filePath}: must not import project-data`);
  assert.ok(!/from\s+['"][^'"]*validation['"]/.test(src), `${filePath}: must not import validation`);
  assert.ok(!/from\s+['"][^'"]*knowledge\//.test(src), `${filePath}: must not import knowledge catalog`);
  assert.ok(!/from\s+['"]node:/.test(src), `${filePath}: must not import Node.js built-ins`);
}

console.log('PHASE12C2R1_SIZES_BYTES:', JSON.stringify(sizesBytes));
console.log('PHASE12C2R1_FONT_METRICS:', JSON.stringify(fontMetrics));
console.log('PHASE12C2R1_UNIQUE_IDS:', JSON.stringify({ mixed12: mixedIds.length, all24: all24Ids.length }));
console.log('PHASE12C2R1_CAPABILITY_DIAGRAMS_TESTS_PASSED: 24/24 combinations verified');
