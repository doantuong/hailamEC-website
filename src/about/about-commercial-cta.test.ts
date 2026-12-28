import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {
  ALLOWED_RFQ_SERVICE_MAP,
  RFQ_PREFILL_TEMPLATES,
  resolveRfqQueryPrefill,
} from '../utils/contactForm';
import { resolveLanguageSwitchHref } from '../navigation/navigation-links';
import { ABOUT_PROTECTED_SELECTORS } from '../navigation/floating-contact-visibility';

const ROOT = process.cwd();

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

// 1. Pillar 02 RFQ query prefill integration (VI & EN)
assert.equal(
  ALLOWED_RFQ_SERVICE_MAP['engineering-outsourcing'],
  'Global Remote Engineering / BIM',
  'engineering-outsourcing service key must map to Global Remote Engineering / BIM',
);

const viPrefill = resolveRfqQueryPrefill('?service=engineering-outsourcing&intent=quote', 'vi');
assert.ok(viPrefill, 'VI outsourcing quote query must resolve to a prefill payload');
assert.equal(viPrefill.serviceKey, 'engineering-outsourcing');
assert.equal(viPrefill.serviceOptionValue, 'Global Remote Engineering / BIM');
assert.equal(viPrefill.intent, 'quote');
assert.equal(viPrefill.messageTemplate, RFQ_PREFILL_TEMPLATES.quote.vi);

const enPrefill = resolveRfqQueryPrefill('?service=engineering-outsourcing&intent=quote', 'en');
assert.ok(enPrefill, 'EN outsourcing quote query must resolve to a prefill payload');
assert.equal(enPrefill.serviceKey, 'engineering-outsourcing');
assert.equal(enPrefill.serviceOptionValue, 'Global Remote Engineering / BIM');
assert.equal(enPrefill.intent, 'quote');
assert.equal(enPrefill.messageTemplate, RFQ_PREFILL_TEMPLATES.quote.en);

// Pillar 01 has no fixed service/intent query
assert.equal(resolveRfqQueryPrefill('', 'vi'), null, 'empty query must not prefill Pillar 01');
assert.equal(resolveRfqQueryPrefill('?', 'en'), null, 'bare ? must not prefill');

// Defensive parsing: duplicate, empty, or unknown parameters must be ignored safely
assert.equal(
  resolveRfqQueryPrefill('?service=engineering-outsourcing&service=industrial-electrical&intent=quote', 'vi'),
  null,
  'duplicate service parameter must be rejected safely',
);
assert.equal(
  resolveRfqQueryPrefill('?service=unknown-service&intent=quote', 'vi'),
  null,
  'unknown service parameter must be rejected safely',
);
const invalidIntent = resolveRfqQueryPrefill('?service=engineering-outsourcing&intent=invalid', 'en');
assert.ok(invalidIntent, 'valid service with invalid intent must still resolve service');
assert.equal(invalidIntent.intent, null, 'invalid intent must be omitted safely');
assert.equal(invalidIntent.messageTemplate, null, 'invalid intent must not set message template');

// 2. Contact form select option parity on all 3 homepages
for (const file of ['index.html', 'vi/index.html', 'en/index.html']) {
  const html = readFile(file);
  assert.ok(
    html.includes('<option value="Global Remote Engineering / BIM">'),
    `${file}: missing <option value="Global Remote Engineering / BIM"> required for Pillar 02 RFQ prefill`,
  );
  // Confirm no analytics onclick or fake inline handlers on About CTAs
  const aboutMatch = html.match(/<section\b[^>]*id="about"[^>]*>[\s\S]*?<\/section>/);
  assert.ok(aboutMatch, `${file}: missing #about section`);
  assert.doesNotMatch(
    aboutMatch[0],
    /\bonclick=|\btarget="_blank"/i,
    `${file}: #about commercial CTAs must be clean same-tab anchors without inline onclick handlers`,
  );
}

// 3. Bidirectional language switcher preservation for both CTA routes (no duplicate params)
assert.equal(
  resolveLanguageSwitchHref({
    targetLang: 'en',
    pathname: '/vi/',
    search: '',
    hash: '#contact',
  }),
  '/en/#contact',
  'VI -> EN language switch must preserve Pillar 01 #contact anchor',
);
assert.equal(
  resolveLanguageSwitchHref({
    targetLang: 'vi',
    pathname: '/en/',
    search: '',
    hash: '#contact',
  }),
  '/vi/#contact',
  'EN -> VI language switch must preserve Pillar 01 #contact anchor',
);
assert.equal(
  resolveLanguageSwitchHref({
    targetLang: 'en',
    pathname: '/vi/',
    search: '?service=engineering-outsourcing&intent=quote',
    hash: '#contact',
  }),
  '/en/?service=engineering-outsourcing&intent=quote#contact',
  'VI -> EN language switch must preserve Pillar 02 RFQ query & #contact without duplication',
);
assert.equal(
  resolveLanguageSwitchHref({
    targetLang: 'vi',
    pathname: '/en/',
    search: '?service=engineering-outsourcing&intent=quote',
    hash: '#contact',
  }),
  '/vi/?service=engineering-outsourcing&intent=quote#contact',
  'EN -> VI language switch must preserve Pillar 02 RFQ query & #contact without duplication',
);
assert.equal(
  resolveLanguageSwitchHref({
    targetLang: 'en',
    pathname: '/',
    search: '?service=engineering-outsourcing&intent=quote',
    hash: '#contact',
  }),
  '/en/?service=engineering-outsourcing&intent=quote#contact',
  'Root -> EN language switch must preserve Pillar 02 RFQ query & #contact',
);

// Ensure duplicate service params never leak through language switching
assert.equal(
  resolveLanguageSwitchHref({
    targetLang: 'en',
    pathname: '/vi/',
    search: '?service=engineering-outsourcing&service=industrial-automation&intent=quote',
    hash: '#contact',
  }),
  '/en/#contact',
  'language switch must drop duplicate invalid service params while keeping safe #contact anchor',
);

// 4. Floating Contact collision selector registration
assert.ok(
  ABOUT_PROTECTED_SELECTORS.includes('.hl-about-pillar-cta'),
  'ABOUT_PROTECTED_SELECTORS must protect .hl-about-pillar-cta',
);
assert.ok(
  ABOUT_PROTECTED_SELECTORS.includes('.hl-about-pillar-title'),
  'ABOUT_PROTECTED_SELECTORS must protect .hl-about-pillar-title',
);
assert.ok(
  ABOUT_PROTECTED_SELECTORS.includes('.hl-about-pillar-description'),
  'ABOUT_PROTECTED_SELECTORS must protect .hl-about-pillar-description',
);

// 5. Phase 12J.3 CTA CSS verification (brand colors, 48px touch target, arrow pointer-events, wrapping, reduced motion)
const css = readFile('index.css');
const aboutMarker = css.indexOf('PHASE 12J.2 — PREMIUM CORPORATE ABOUT SECTION');
assert.ok(aboutMarker !== -1, 'index.css missing Phase 12J.2/J.3 section marker');
const aboutCss = css.slice(aboutMarker);

const projectBlock = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta--project\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(projectBlock, /background-color:\s*#0F2420/i, 'Project CTA background must be #0F2420');
assert.match(projectBlock, /color:\s*#FFFFFF/i, 'Project CTA text color must be #FFFFFF');

const projectHover = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta--project:hover\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(projectHover, /background-color:\s*#16483B/i, 'Project CTA hover background must be #16483B');

const outsourcingBlock = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta--outsourcing\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(outsourcingBlock, /background-color:\s*#C81010/i, 'Outsourcing CTA background must be #C81010');
assert.match(outsourcingBlock, /color:\s*#FFFFFF/i, 'Outsourcing CTA text color must be #FFFFFF');

const outsourcingHover = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta--outsourcing:hover\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(outsourcingHover, /background-color:\s*#A90D0D/i, 'Outsourcing CTA hover background must be #A90D0D');

const baseCtaBlock = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(baseCtaBlock, /min-height:\s*48px/i, 'Commercial CTAs must meet 48px minimum touch target');
assert.match(baseCtaBlock, /border-radius:\s*6px/i, 'Commercial CTAs must use 6px border radius');
assert.doesNotMatch(baseCtaBlock, /pointer-events\s*:\s*none/i, 'pointer-events: none must NOT be set on CTA anchor');
assert.doesNotMatch(baseCtaBlock, /white-space\s*:\s*nowrap/i, 'CTA label must wrap naturally (no white-space: nowrap)');
assert.doesNotMatch(baseCtaBlock, /text-overflow\s*:\s*ellipsis/i, 'CTA label must not truncate with ellipsis');

const iconBlock = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta-icon\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(iconBlock, /pointer-events:\s*none/i, 'CTA arrow SVG must have pointer-events: none');

const iconChildBlock = aboutCss.match(/#about\.hl-about\s+\.hl-about-pillar-cta-icon\s*\*\s*\{([^}]*)\}/)?.[1] ?? '';
assert.match(iconChildBlock, /pointer-events:\s*none/i, 'CTA arrow SVG descendants must have pointer-events: none');

assert.match(
  aboutCss,
  /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*\.hl-about-pillar-cta[\s\S]*transition:\s*none[\s\S]*transform:\s*none/i,
  'prefers-reduced-motion must disable CTA transition and arrow translate',
);

// 6. Verify Hero R2 SVG pointer-events fix remains intact
const heroCss = readFile('src/hero/hero-slider.css');
assert.match(
  heroCss,
  /\[data-hl-hero-toggle\]\s+svg,\s*\[data-hl-hero-toggle\]\s+svg\s+\*\s*\{\s*pointer-events:\s*none;\s*\}/,
  'Hero Phase 12J.2-R2 SVG pointer-events rule must remain intact',
);

// 7. Confirm applyRfqQueryPrefill never overwrites visitor-entered values (static guard check on contactForm.ts)
const contactFormSrc = readFile('src/utils/contactForm.ts');
assert.match(
  contactFormSrc,
  /serviceControl\.value\.trim\(\)\s*===\s*''/,
  'applyRfqQueryPrefill must only prefill empty service field',
);
assert.match(
  contactFormSrc,
  /messageControl\.value\.trim\(\)\s*===\s*''/,
  'applyRfqQueryPrefill must only prefill empty message field',
);

console.log(
  'about-commercial-cta.test.ts: PASS (RFQ prefill, option parity, language switch, Floating Contact selector, CTA CSS, Hero R2 intact)',
);
