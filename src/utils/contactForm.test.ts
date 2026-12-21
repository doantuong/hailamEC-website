import assert from 'node:assert/strict';
import {
  ALLOWED_RFQ_SERVICE_MAP,
  RFQ_SERVICE_PREFILL_TEMPLATES,
  buildRfqEmailDraft,
  isUntouchedRfqTemplate,
  resolveRfqQueryPrefill,
  validateRfqInput,
  type RfqQueryService,
} from './contactForm';

const SERVICES = Object.keys(ALLOWED_RFQ_SERVICE_MAP) as RfqQueryService[];
const INTENTS = ['quote', 'sample', 'consultation'] as const;
const LANGS = ['vi', 'en'] as const;

assert.equal(SERVICES.length, 6, 'Expected exactly 6 RFQ service keys');

// 1. All 36 valid combinations (6 services × 3 intents × 2 languages)
let comboCount = 0;
for (const serviceKey of SERVICES) {
  const expectedOption = ALLOWED_RFQ_SERVICE_MAP[serviceKey];
  for (const lang of LANGS) {
    for (const intent of INTENTS) {
      comboCount += 1;
      const parsed = resolveRfqQueryPrefill(`?service=${serviceKey}&intent=${intent}`, lang);
      assert.ok(parsed, `Expected valid prefill for ${serviceKey}/${lang}/${intent}`);
      assert.equal(parsed.serviceKey, serviceKey);
      assert.equal(parsed.serviceOptionValue, expectedOption);
      assert.equal(parsed.intent, intent);
      assert.equal(
        parsed.messageTemplate,
        RFQ_SERVICE_PREFILL_TEMPLATES[serviceKey][intent][lang]
      );
      assert.equal(isUntouchedRfqTemplate(parsed.messageTemplate), true);
    }
  }
}
assert.equal(comboCount, 36, 'Must verify all 36 RFQ combinations');

// 2. Allowlist and invalid/duplicated parameter handling
assert.equal(resolveRfqQueryPrefill('', 'vi'), null);
assert.equal(resolveRfqQueryPrefill('?', 'en'), null);
assert.equal(resolveRfqQueryPrefill('?service=unknown&intent=quote', 'en'), null);
assert.equal(resolveRfqQueryPrefill('?intent=quote', 'vi'), null);
assert.equal(
  resolveRfqQueryPrefill('?service=engineering-outsourcing&service=other&intent=quote', 'en'),
  null
);
assert.equal(
  resolveRfqQueryPrefill('?service=industrial-electrical&service=industrial-automation', 'vi'),
  null
);

const validServiceUnknownIntent = resolveRfqQueryPrefill(
  '?service=environmental-monitoring&intent=bogus',
  'en'
);
assert.ok(validServiceUnknownIntent);
assert.equal(
  validServiceUnknownIntent.serviceOptionValue,
  'Environmental Monitoring (CEMS/WQMS)'
);
assert.equal(validServiceUnknownIntent.intent, null);
assert.equal(validServiceUnknownIntent.messageTemplate, null);

const validServiceDupIntent = resolveRfqQueryPrefill(
  '?service=commissioning-troubleshooting&intent=quote&intent=sample',
  'vi'
);
assert.ok(validServiceDupIntent);
assert.equal(
  validServiceDupIntent.serviceOptionValue,
  'Commissioning & Troubleshooting'
);
assert.equal(validServiceDupIntent.intent, null);
assert.equal(validServiceDupIntent.messageTemplate, null);

// 3. Untouched template rejected by validation; edited template accepted across all 36 combos
for (const serviceKey of SERVICES) {
  const optionValue = ALLOWED_RFQ_SERVICE_MAP[serviceKey];
  for (const lang of LANGS) {
    for (const intent of INTENTS) {
      const template = RFQ_SERVICE_PREFILL_TEMPLATES[serviceKey][intent][lang];
      const invalidRes = validateRfqInput(
        {
          name: 'Test Engineer',
          company: 'Acme Engineering',
          phone: '+84 364 518 980',
          email: 'test@example.com',
          location: 'HCMC',
          serviceValue: optionValue,
          serviceLabel: optionValue,
          message: template,
        },
        lang
      );
      assert.equal(
        invalidRes.valid,
        false,
        `Untouched ${serviceKey}/${lang}/${intent} template must fail validation`
      );
      assert.ok(invalidRes.errors.message);

      const edited = `${template} 50 instrument tags`;
      assert.equal(isUntouchedRfqTemplate(edited), false);
      const validRes = validateRfqInput({ ...invalidRes.sanitized, message: edited }, lang);
      assert.equal(
        validRes.valid,
        true,
        `Edited ${serviceKey}/${lang}/${intent} template must pass validation`
      );

      const draft = buildRfqEmailDraft(validRes.sanitized, lang);
      assert.ok(draft.copyText.includes('50 instrument tags'));
      assert.ok(draft.fullGmailUrl.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to='));
      assert.ok(draft.fullMailtoUrl.startsWith('mailto:info@hailamec.com?subject='));
      assert.equal(draft.recipient, 'info@hailamec.com');
    }
  }
}

console.log('RFQ_PREFILL_TESTS_PASSED: 36/36 combinations verified');
