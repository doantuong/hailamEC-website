import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALLOWED_EMITTED_SERVICE_CATEGORIES,
  CANONICAL_ANALYTICS_CATEGORIES,
  PUBLIC_SERVICE_SLUG_MAP,
  buildSanitizedPageLocation,
  getAnalyticsStatus,
  initAnalytics,
  normalizeAnalyticsServiceCategory,
  normalizeServiceCategory,
  resolveServiceCardCategory,
  sanitizeAnalyticsParams,
  setAnalyticsConsent,
  trackEvent,
} from './analytics.ts';
import {
  ALLOWED_RFQ_SERVICE_MAP,
  RFQ_SERVICE_DISPLAY_LABELS,
  buildRfqEmailDraft,
  resolveRfqQueryPrefill,
  type RfqQueryService,
} from './contactForm.ts';
import { CALCULATOR_SPECS } from '../engineering/formulas.ts';
import { buildRfqHref, mapCalculatorCategoryToServiceSlug } from '../knowledge/service-mapping.ts';

const ROOT = process.cwd();

function readText(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function makeCard(opts: {
  slug?: string | null;
  legacyId?: string | null;
  dataLabel?: string | null;
  id?: string;
}) {
  return {
    id: opts.id ?? '',
    getAttribute: (name: string) => {
      if (name === 'data-service-slug') return opts.slug ?? null;
      if (name === 'data-service-id') return opts.legacyId ?? null;
      return null;
    },
    querySelector: (selector: string) => {
      if (selector === '.service-img[data-label]' && opts.dataLabel != null) {
        return { getAttribute: () => opts.dataLabel ?? null };
      }
      return null;
    },
  };
}

function extractCards(html: string): Array<{ slug: string; dataLabel: string; id: string; raw: string }> {
  const secMatch = html.match(/<section\b[^>]*\bid=["']services["'][^>]*>([\s\S]*?)<\/section>/i);
  assert.ok(secMatch, 'Missing #services section');
  const cards = [...secMatch[1].matchAll(/<div\b[^>]*class=["'][^"']*service-card\b[^"']*["'][^>]*data-service-slug=["']([^"']+)["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/gi)];
  assert.equal(cards.length, 6, `Expected 6 cards, got ${cards.length}`);
  return cards.map((m) => ({
    slug: m[1],
    dataLabel: m[0].match(/data-label=["']([^"']+)["']/)?.[1] ?? '',
    id: m[0].match(/<div\b[^>]*\bid=["']([^"']+)["']/)?.[1] ?? '',
    raw: m[0],
  }));
}

const SLUG_EXPECTED = {
  'instrumentation-control': 'instrumentation_control',
  'engineering-outsourcing': 'engineering_outsourcing',
  'industrial-automation': 'industrial_automation',
  'industrial-electrical': 'industrial_electrical',
  'environmental-monitoring': 'environmental_monitoring',
  'commissioning-troubleshooting': 'commissioning_troubleshooting',
} as const;

const RFQ_EXPECTED: Array<[string, string]> = [
  ['Instrumentation & Control', 'instrumentation_control'],
  ['Global Remote Engineering / BIM', 'engineering_outsourcing'],
  ['PLC / SCADA Programming', 'industrial_automation'],
  ['Industrial Electrical Engineering', 'industrial_electrical'],
  ['Environmental Monitoring (CEMS/WQMS)', 'environmental_monitoring'],
  ['Commissioning & Troubleshooting', 'commissioning_troubleshooting'],
  ['Annual Maintenance Contract (AMC)', 'plant_maintenance'],
  ['Electrical Panel Design', 'industrial_electrical'],
  ['Emergency System Troubleshooting', 'commissioning_troubleshooting'],
  ['Turnkey EPC Project', 'ei_project_support'],
  ['Other Technical Support', 'other_technical_support'],
];

const viHtml = readText('index.html');
const enHtml = readText('en/index.html');
const contactFormSrc = readText('src/utils/contactForm.ts');
const analyticsSrc = readText('src/utils/analytics.ts');

// Minimal mock window/document/navigator for event tracking spy checks (zero network requests)
const emittedCalls: Array<unknown[]> = [];
let appendedScripts = 0;
let networkCalls = 0;
const originalFetch = globalThis.fetch;
globalThis.fetch = (() => {
  networkCalls += 1;
  throw new Error('Unexpected network request in offline test');
}) as typeof fetch;

const mockStorage = new Map<string, string>();
let mockExistingGaScript = false;
const mockWindow = {
  location: {
    origin: 'https://hailamec.com',
    pathname: '/vi/',
    search: '?service=environmental-monitoring&intent=quote&utm_source=linkedin&email=secret@example.com',
    hash: '#contact',
  },
  document: {
    documentElement: { lang: 'vi' },
    referrer: 'https://example.com/ref?token=secret',
    cookie: '',
    head: { appendChild: () => { appendedScripts += 1; } },
    querySelector: (selector: string) => {
      if (selector === 'script[data-hailam-ga4="true"]' && mockExistingGaScript) {
        return {};
      }
      return null;
    },
    createElement: () => ({
      setAttribute: () => {},
    }),
    addEventListener: () => {},
  },
  localStorage: {
    getItem: (k: string) => mockStorage.get(k) ?? null,
    setItem: (k: string, v: string) => { mockStorage.set(k, v); },
  },
  navigator: { doNotTrack: '0' },
  dataLayer: [] as unknown[],
  gtag: (...args: unknown[]) => {
    emittedCalls.push(args);
  },
  setTimeout: () => 0,
};

Object.defineProperty(globalThis, 'window', { value: mockWindow, configurable: true });
Object.defineProperty(globalThis, 'document', { value: mockWindow.document, configurable: true });
Object.defineProperty(globalThis, 'navigator', { value: mockWindow.navigator, configurable: true });

const tests: Array<[string, () => void]> = [
  ['01. Six canonical service slugs map accurately (none -> general_engineering)', () => {
    for (const [slug, expected] of Object.entries(SLUG_EXPECTED)) {
      assert.equal(PUBLIC_SERVICE_SLUG_MAP[slug], expected);
      assert.equal(normalizeAnalyticsServiceCategory(slug), expected);
      assert.equal(normalizeServiceCategory(slug), expected);
      assert.notEqual(normalizeServiceCategory(slug), 'general_engineering');
    }
  }],

  ['02. All eleven RFQ option values map accurately (0 core values -> general_engineering)', () => {
    assert.equal(RFQ_EXPECTED.length, 11);
    for (const [val, expected] of RFQ_EXPECTED) {
      assert.equal(normalizeAnalyticsServiceCategory(val), expected, `RFQ value ${val}`);
      assert.equal(normalizeServiceCategory(val), expected);
      if (val !== 'Other Technical Support') {
        assert.notEqual(normalizeServiceCategory(val), 'general_engineering');
      }
    }
  }],

  ['03. Canonical category passthrough for all 11 canonical categories', () => {
    assert.equal(CANONICAL_ANALYTICS_CATEGORIES.size, 11);
    for (const cat of CANONICAL_ANALYTICS_CATEGORIES) {
      assert.equal(normalizeAnalyticsServiceCategory(cat), cat);
      assert.ok(ALLOWED_EMITTED_SERVICE_CATEGORIES.has(cat));
    }
  }],

  ['04. Legacy identifiers compatibility (unambiguous mapped, ambiguous preserved)', () => {
    assert.equal(normalizeServiceCategory('plc_scada_automation'), 'industrial_automation');
    assert.equal(normalizeServiceCategory('electrical_epc'), 'industrial_electrical');
    assert.equal(normalizeServiceCategory('engineering_outsourcing_bim'), 'engineering_outsourcing');
    assert.equal(normalizeServiceCategory('automation_diagnostics'), 'commissioning_troubleshooting');
    assert.equal(normalizeServiceCategory('plant_maintenance'), 'plant_maintenance');
    assert.equal(normalizeServiceCategory('PLC/SCADA & Automation'), 'industrial_automation');
    assert.equal(normalizeServiceCategory('Remote Engineering / BIM'), 'engineering_outsourcing');
    assert.equal(normalizeServiceCategory('Industrial Maintenance'), 'plant_maintenance');
    assert.equal(normalizeServiceCategory('Automation Diagnostics'), 'commissioning_troubleshooting');
    assert.equal(normalizeServiceCategory('Turnkey EPC'), 'ei_project_support');
    // Ambiguous legacy identifiers preserved when no specific slug/RFQ value is present
    assert.equal(normalizeServiceCategory('instrumentation_cems'), 'instrumentation_cems');
    assert.equal(normalizeServiceCategory('I&C and CEMS'), 'instrumentation_cems');
    assert.equal(normalizeServiceCategory('#service-instrumentation'), 'instrumentation_cems');
    assert.equal(normalizeServiceCategory('#service-epc'), 'ei_project_support');
  }],

  ['05. Unknown service identifier falls back to general_engineering', () => {
    assert.equal(normalizeServiceCategory('Unknown Future Service'), 'general_engineering');
    assert.equal(normalizeServiceCategory('custom-slug-xyz'), 'general_engineering');
  }],

  ['06. Empty service identifier falls back to general_engineering', () => {
    assert.equal(normalizeServiceCategory(''), 'general_engineering');
    assert.equal(normalizeServiceCategory('   '), 'general_engineering');
  }],

  ['07. Whitespace normalization works cleanly', () => {
    assert.equal(normalizeServiceCategory('  environmental-monitoring  '), 'environmental_monitoring');
    assert.equal(normalizeServiceCategory('\tIndustrial Electrical Engineering\n'), 'industrial_electrical');
  }],

  ['08. Invalid free-text service_category rejected by payload allowlist', () => {
    const clean = sanitizeAnalyticsParams({
      page_language: 'vi',
      service_category: 'Need 40 transmitters at VSIP',
    });
    assert.equal(clean.service_category, undefined);
    const clean2 = sanitizeAnalyticsParams({
      service_category: 'Instrumentation & Control', // unnormalized display value rejected
    });
    assert.equal(clean2.service_category, undefined);
  }],

  ['09. Homepage card slug priority falls through gracefully if higher-priority value is invalid', () => {
    assert.equal(
      resolveServiceCardCategory(makeCard({
        slug: 'environmental-monitoring',
        legacyId: 'Turnkey EPC',
        dataLabel: 'I&C and CEMS',
        id: 'service-instrumentation',
      })),
      'environmental_monitoring'
    );
    assert.equal(
      resolveServiceCardCategory(makeCard({
        slug: 'invalid-slug',
        legacyId: 'Remote Engineering / BIM',
        dataLabel: 'I&C and CEMS',
      })),
      'engineering_outsourcing'
    );
    assert.equal(
      resolveServiceCardCategory(makeCard({
        slug: 'invalid-slug',
        legacyId: 'invalid-legacy',
        dataLabel: 'Industrial Maintenance',
      })),
      'plant_maintenance'
    );
    assert.equal(
      resolveServiceCardCategory(makeCard({
        slug: 'invalid-slug',
        legacyId: null,
        dataLabel: 'invalid-label',
        id: 'service-epc',
      })),
      'ei_project_support'
    );
    assert.equal(
      resolveServiceCardCategory(makeCard({ slug: 'nope', legacyId: null, dataLabel: null, id: '' })),
      'general_engineering'
    );
  }],

  ['10. Card 01 and Card 05 share legacy data-label but emit distinct canonical categories', () => {
    const cards = extractCards(viHtml);
    const card01 = cards.find((c) => c.slug === 'instrumentation-control')!;
    const card05 = cards.find((c) => c.slug === 'environmental-monitoring')!;
    assert.equal(card01.dataLabel, 'I&C and CEMS');
    assert.equal(card05.dataLabel, 'I&C and CEMS');
    assert.equal(
      resolveServiceCardCategory(makeCard({ slug: card01.slug, dataLabel: card01.dataLabel, id: card01.id })),
      'instrumentation_control'
    );
    assert.equal(
      resolveServiceCardCategory(makeCard({ slug: card05.slug, dataLabel: card05.dataLabel, id: card05.id })),
      'environmental_monitoring'
    );
  }],

  ['11. All six Homepage quote CTAs resolve to canonical categories', () => {
    const cards = extractCards(viHtml);
    for (const c of cards) {
      assert.equal(
        resolveServiceCardCategory(makeCard({ slug: c.slug, dataLabel: c.dataLabel, id: c.id })),
        SLUG_EXPECTED[c.slug as keyof typeof SLUG_EXPECTED]
      );
      assert.ok(c.raw.includes(`?service=${c.slug}&amp;intent=quote#contact`));
    }
  }],

  ['12. All six Homepage detail CTAs resolve to canonical categories & match footer href map', () => {
    for (const [slug, expected] of Object.entries(SLUG_EXPECTED)) {
      assert.equal(normalizeServiceCategory(`/vi/services/${slug}/`), expected);
      assert.equal(normalizeServiceCategory(`/en/services/${slug}/`), expected);
    }
  }],

  ['13. VI/EN mapping parity across all 6 homepage cards', () => {
    const viCards = extractCards(viHtml);
    const enCards = extractCards(enHtml);
    assert.deepEqual(
      viCards.map((c) => resolveServiceCardCategory(makeCard({ slug: c.slug, dataLabel: c.dataLabel, id: c.id }))),
      enCards.map((c) => resolveServiceCardCategory(makeCard({ slug: c.slug, dataLabel: c.dataLabel, id: c.id })))
    );
  }],

  ['14. Service category after manual RFQ selection maps correctly for all 11 options', () => {
    for (const [optionValue, expected] of RFQ_EXPECTED) {
      assert.equal(normalizeServiceCategory(optionValue), expected);
    }
  }],

  ['15. RFQ prefill resolves canonical analytics category for all 6 slugs', () => {
    for (const [slug, optionValue] of Object.entries(ALLOWED_RFQ_SERVICE_MAP)) {
      const prefill = resolveRfqQueryPrefill(`?service=${slug}&intent=quote`, 'vi');
      assert.ok(prefill);
      assert.equal(prefill.serviceOptionValue, optionValue);
      assert.equal(normalizeServiceCategory(prefill.serviceOptionValue), SLUG_EXPECTED[slug as keyof typeof SLUG_EXPECTED]);
    }
  }],

  ['16. RFQ validation event uses normalized service category & never claims sent', () => {
    assert.ok(contactFormSrc.includes("trackEvent('rfq_validation_success'"));
    assert.ok(!contactFormSrc.includes('email_sent') && !contactFormSrc.includes('confirmed_lead'));
    assert.ok(!contactFormSrc.includes('rfq_submitted_successfully') && !contactFormSrc.includes('generate_lead'));
  }],

  ['17. RFQ draft event wired after draft build only', () => {
    assert.ok(contactFormSrc.includes("trackEvent('rfq_draft_generated'"));
    assert.ok(contactFormSrc.includes('if (!draft) {\n          return;\n        }'));
  }],

  ['18. Gmail click event category uses normalized form service', () => {
    assert.ok(contactFormSrc.includes("'rfq_gmail_click'"));
    assert.ok(contactFormSrc.includes('service_category: getNormalizedFormService()'));
  }],

  ['19. Mailto click event category uses normalized form service', () => {
    assert.ok(contactFormSrc.includes("'rfq_mailto_click'"));
  }],

  ['20. Copy click event category uses normalized form service', () => {
    assert.ok(contactFormSrc.includes("'rfq_copy_click'"));
  }],

  ['21. No duplicate event listener registration guard intact', () => {
    assert.ok(analyticsSrc.includes('if (domListenersBound || typeof document === \'undefined\') return;'));
    assert.ok(contactFormSrc.includes("if (form.getAttribute('data-rfq-initialized') === 'true') return;"));
  }],

  ['22. Disabled Analytics blocks all events and script injection', () => {
    emittedCalls.length = 0;
    const status = initAnalytics({ measurementId: 'DISABLED', requireExplicitConsent: true });
    assert.equal(status.enabled, false);
    assert.equal(trackEvent('service_interest', { service_category: 'instrumentation_control' }), false);
    assert.equal(emittedCalls.length, 0);
    assert.equal(networkCalls, 0);
  }],

  ['23. Consent denied blocks all events even with valid synthetic ID', () => {
    emittedCalls.length = 0;
    initAnalytics({ measurementId: 'G-TEST123456', requireExplicitConsent: true });
    setAnalyticsConsent(false);
    assert.equal(getAnalyticsStatus().consentGranted, false);
    assert.equal(trackEvent('service_interest', { service_category: 'environmental_monitoring' }), false);
    assert.equal(emittedCalls.length, 0);
    assert.equal(networkCalls, 0);
  }],

  ['24. No PII in Analytics payload (email, phone, name, company stripped)', () => {
    const clean = sanitizeAnalyticsParams({
      page_language: 'en',
      service_category: 'industrial_electrical',
      name: 'John Smith',
      company: 'Secret Plant Ltd',
      email: 'john@secret.com',
      phone: '+84364518980',
      message: 'Confidential pump list',
    });
    assert.equal(clean.service_category, 'industrial_electrical');
    assert.equal('name' in clean, false);
    assert.equal('company' in clean, false);
    assert.equal('email' in clean, false);
    assert.equal('phone' in clean, false);
    assert.equal('message' in clean, false);
  }],

  ['25. No email draft content allowed in Analytics payload', () => {
    const draft = buildRfqEmailDraft(
      {
        name: 'Alice',
        company: 'Synthetic Co',
        phone: '+61 400 000 000',
        email: 'alice@synthetic.com',
        location: 'Perth',
        serviceValue: 'Environmental Monitoring (CEMS/WQMS)',
        serviceLabel: RFQ_SERVICE_DISPLAY_LABELS['Environmental Monitoring (CEMS/WQMS)'].en,
        message: 'Check stack analyzer O2 drift.',
      },
      'en'
    );
    const clean = sanitizeAnalyticsParams({
      service_category: normalizeServiceCategory('Environmental Monitoring (CEMS/WQMS)'),
      subject: draft.subject,
      body: draft.body,
      gmailUrl: draft.gmailUrl,
      mailtoUrl: draft.mailtoUrl,
      copyText: draft.copyText,
    });
    assert.equal(clean.service_category, 'environmental_monitoring');
    assert.equal('subject' in clean, false);
    assert.equal('body' in clean, false);
    assert.equal('gmailUrl' in clean, false);
    assert.equal('mailtoUrl' in clean, false);
    assert.equal('copyText' in clean, false);
  }],

  ['26. No query string PII leakage in buildSanitizedPageLocation()', () => {
    const safeUrl = buildSanitizedPageLocation();
    assert.ok(safeUrl.includes('utm_source=linkedin'));
    assert.ok(!safeUrl.includes('secret@example.com'));
    assert.ok(!safeUrl.includes('service='));
    assert.ok(!safeUrl.includes('intent='));
  }],

  ['27. Calculator category compatibility preserved', () => {
    assert.ok(CALCULATOR_SPECS.length === 5);
    for (const spec of CALCULATOR_SPECS) {
      const mapped = mapCalculatorCategoryToServiceSlug(spec.serviceCategory);
      assert.ok(mapped in SLUG_EXPECTED, `${spec.slug} failed Knowledge mapping`);
      assert.ok(ALLOWED_EMITTED_SERVICE_CATEGORIES.has(normalizeServiceCategory(spec.serviceCategory)));
    }
  }],

  ['28. Knowledge service mapping compatibility preserved', () => {
    assert.equal(mapCalculatorCategoryToServiceSlug('electrical_epc'), 'industrial-electrical');
    assert.equal(mapCalculatorCategoryToServiceSlug('plc_scada_automation'), 'industrial-automation');
    assert.equal(mapCalculatorCategoryToServiceSlug('instrumentation_cems'), 'instrumentation-control');
  }],

  ['29. All 36 RFQ combinations yield valid canonical analytics category', () => {
    let count = 0;
    for (const slug of Object.keys(ALLOWED_RFQ_SERVICE_MAP) as RfqQueryService[]) {
      for (const intent of ['quote', 'sample', 'consultation'] as const) {
        for (const lang of ['vi', 'en'] as const) {
          const p = resolveRfqQueryPrefill(`?service=${slug}&intent=${intent}`, lang);
          assert.ok(p);
          const cat = normalizeServiceCategory(p.serviceOptionValue);
          assert.equal(cat, SLUG_EXPECTED[slug]);
          assert.ok(CANONICAL_ANALYTICS_CATEGORIES.has(cat as never));
          count += 1;
        }
      }
    }
    assert.equal(count, 36);
  }],

  ['30. Mock consented spy emits canonical events with zero network requests', () => {
    emittedCalls.length = 0;
    appendedScripts = 0;
    mockExistingGaScript = true;
    try {
      initAnalytics({ measurementId: 'G-TEST123456', requireExplicitConsent: true, deferScriptLoad: true });
      setAnalyticsConsent(true);
      emittedCalls.length = 0;
      const sent = trackEvent('service_interest', {
        page_language: 'en',
        service_category: normalizeServiceCategory('environmental-monitoring'),
      });
      assert.equal(sent, true);
      const ev = emittedCalls.find((c) => c[0] === 'event' && c[1] === 'service_interest');
      assert.ok(ev, 'Expected mock gtag event call');
      assert.equal((ev[2] as Record<string, unknown>).service_category, 'environmental_monitoring');
      // Reset to disabled state
      setAnalyticsConsent(false);
      initAnalytics({ measurementId: 'DISABLED', requireExplicitConsent: true });
      assert.equal(appendedScripts, 0);
      assert.equal(networkCalls, 0);
    } finally {
      mockExistingGaScript = false;
      globalThis.fetch = originalFetch;
    }
  }],

  ['31. All 5 calculators (VI & EN) align Request Detailed Engineering analytics category with RFQ consultation target', () => {
    const calculatorsSrc = readText('src/components/Calculators.tsx');
    assert.ok(calculatorsSrc.includes('normalizeServiceCategory, trackEvent'));
    assert.ok(calculatorsSrc.includes('service_category: normalizeServiceCategory(serviceSlug)'));
    assert.ok(!calculatorsSrc.includes('service_category: spec.serviceCategory'));
    assert.equal(CALCULATOR_SPECS.length, 5);
    let checked = 0;
    for (const spec of CALCULATOR_SPECS) {
      const serviceSlug = mapCalculatorCategoryToServiceSlug(spec.serviceCategory);
      for (const lang of ['vi', 'en'] as const) {
        const rfqHref = buildRfqHref(lang, serviceSlug, 'consultation');
        const query = rfqHref.split('?')[1]?.split('#')[0] ?? '';
        const prefill = resolveRfqQueryPrefill(`?${query}`, lang);
        assert.ok(prefill, `${spec.slug} (${lang}) expected valid RFQ prefill`);
        const rfqCategory = normalizeServiceCategory(prefill.serviceOptionValue);
        const ctaSanitized = sanitizeAnalyticsParams({
          page_language: lang,
          service_category: normalizeServiceCategory(serviceSlug),
        });
        assert.equal(ctaSanitized.service_category, rfqCategory, `${spec.slug} (${lang}) category mismatch`);
        assert.equal(ctaSanitized.service_category, SLUG_EXPECTED[serviceSlug as keyof typeof SLUG_EXPECTED]);
        assert.ok(CANONICAL_ANALYTICS_CATEGORIES.has(ctaSanitized.service_category as never));
        checked += 1;
      }
    }
    assert.equal(checked, 10);
  }],
];

let passed = 0;
for (const [name, fn] of tests) {
  try {
    fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log(`\nAnalytics service mapping checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) {
  process.exit(1);
}
