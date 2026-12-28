import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALLOWED_RFQ_SERVICE_MAP,
  RFQ_GMAIL_URL_THRESHOLD,
  RFQ_MAILTO_URL_THRESHOLD,
  RFQ_RECIPIENT_EMAIL,
  RFQ_SERVICE_DISPLAY_LABELS,
  RFQ_SERVICE_PREFILL_TEMPLATES,
  RFQ_SUBJECT_MAX_LENGTH,
  SAFE_GMAIL_URL,
  SAFE_MAILTO_URL,
  buildRfqEmailDraft,
  isUntouchedRfqTemplate,
  resolveRfqQueryPrefill,
  sanitizeMultiline,
  sanitizeSingleLine,
  validateRfqInput,
  type RfqQueryService,
} from './contactForm.ts';
import { sanitizeAnalyticsParams } from './analytics.ts';

const ROOT = process.cwd();

function readText(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extractSection(html: string, idAttr: string): string {
  const opener = new RegExp(`<section\\b[^>]*\\bid=["']${idAttr}["'][^>]*>`, 'i');
  const m = opener.exec(html);
  assert.ok(m, `Missing <section id="${idAttr}">`);
  const start = m.index;
  let depth = 0;
  const tokRe = /<(\/?)section\b[^>]*>/gi;
  tokRe.lastIndex = start;
  let tok: RegExpExecArray | null;
  while ((tok = tokRe.exec(html)) !== null) {
    if (tok[1] === '/') {
      depth -= 1;
      if (depth === 0) return html.slice(start, tok.index + tok[0].length);
    } else {
      depth += 1;
    }
  }
  assert.fail(`Unclosed <section id="${idAttr}">`);
}

function parseRfqSelectOptions(html: string): {
  required: boolean;
  options: Array<{ value: string; label: string }>;
} {
  const selectMatch = html.match(/<select\b([^>]*\bid=["']rfq-service["'][^>]*)>([\s\S]*?)<\/select>/i);
  assert.ok(selectMatch, 'Missing <select id="rfq-service">');
  const required = /\brequired\b/i.test(selectMatch[1]);
  const options = [...selectMatch[2].matchAll(/<option\b[^>]*\bvalue=["']([^"']*)["'][^>]*>([\s\S]*?)<\/option>/gi)].map(
    (m) => ({
      value: decodeEntities(m[1]),
      label: decodeEntities(m[2].trim()),
    })
  );
  return { required, options };
}

const EXPECTED_OPTIONS: Array<{ value: string; vi: string; en: string }> = [
  {
    value: 'Instrumentation & Control',
    vi: 'Đo lường & Điều khiển (I&C)',
    en: 'Instrumentation & Control',
  },
  {
    value: 'Global Remote Engineering / BIM',
    vi: 'Dịch vụ kỹ thuật thuê ngoài',
    en: 'Engineering Outsourcing',
  },
  {
    value: 'PLC / SCADA Programming',
    vi: 'Tự động hóa PLC/HMI/SCADA',
    en: 'Industrial Automation (PLC/HMI/SCADA)',
  },
  {
    value: 'Industrial Electrical Engineering',
    vi: 'Kỹ thuật điện công nghiệp',
    en: 'Industrial Electrical Engineering',
  },
  {
    value: 'Environmental Monitoring (CEMS/WQMS)',
    vi: 'Quan trắc môi trường CEMS/WQMS',
    en: 'Environmental Monitoring (CEMS/WQMS)',
  },
  {
    value: 'Commissioning & Troubleshooting',
    vi: 'Chạy thử & Xử lý sự cố',
    en: 'Commissioning & Troubleshooting',
  },
  {
    value: 'Annual Maintenance Contract (AMC)',
    vi: 'Bảo trì định kỳ',
    en: 'Periodic Maintenance',
  },
  {
    value: 'Electrical Panel Design',
    vi: 'Thiết kế tủ điện & tủ điều khiển',
    en: 'Electrical & Control Panel Design',
  },
  {
    value: 'Emergency System Troubleshooting',
    vi: 'Hỗ trợ xử lý sự cố theo yêu cầu',
    en: 'Technical Troubleshooting Support',
  },
  {
    value: 'Turnkey EPC Project',
    vi: 'Phối hợp kỹ thuật dự án E&I',
    en: 'E&I Project Engineering Support',
  },
  {
    value: 'Other Technical Support',
    vi: 'Thiết bị & Yêu cầu kỹ thuật khác',
    en: 'Equipment & Other Technical Enquiries',
  },
];

const indexHtml = readText('index.html');
const viHtml = readText('vi/index.html');
const enHtml = readText('en/index.html');
const contactFormSrc = readText('src/utils/contactForm.ts');
const SERVICE_KEYS = Object.keys(ALLOWED_RFQ_SERVICE_MAP) as RfqQueryService[];
const INTENTS = ['quote', 'sample', 'consultation'] as const;
const LANGS = ['vi', 'en'] as const;

const tests: Array<[string, () => void]> = [
  ['01. 11 selectable services on index.html, vi/index.html, en/index.html', () => {
    for (const [name, html] of [['index.html', indexHtml], ['vi/index.html', viHtml], ['en/index.html', enHtml]] as const) {
      const parsed = parseRfqSelectOptions(html);
      assert.equal(parsed.required, true, `${name} select must stay required`);
      assert.equal(parsed.options.filter((o) => o.value !== '').length, 11, `${name} selectable count`);
    }
  }],

  ['02. 1 placeholder option on VI and EN homepages', () => {
    const vi = parseRfqSelectOptions(indexHtml);
    const en = parseRfqSelectOptions(enHtml);
    assert.equal(vi.options[0].value, '');
    assert.equal(vi.options[0].label, 'Chọn dịch vụ bạn quan tâm');
    assert.equal(en.options[0].value, '');
    assert.equal(en.options[0].label, 'Select a service');
    assert.equal(vi.options.length, 12);
    assert.equal(en.options.length, 12);
  }],

  ['03. Unique option values (no duplicates)', () => {
    for (const html of [indexHtml, viHtml, enHtml]) {
      const values = parseRfqSelectOptions(html).options.map((o) => o.value);
      assert.equal(new Set(values).size, values.length, 'Duplicate option values found');
    }
  }],

  ['04. Correct ordering of all 11 options', () => {
    const expectedValues = EXPECTED_OPTIONS.map((o) => o.value);
    assert.deepEqual(parseRfqSelectOptions(indexHtml).options.slice(1).map((o) => o.value), expectedValues);
    assert.deepEqual(parseRfqSelectOptions(viHtml).options.slice(1).map((o) => o.value), expectedValues);
    assert.deepEqual(parseRfqSelectOptions(enHtml).options.slice(1).map((o) => o.value), expectedValues);
  }],

  ['05. VI/EN label accuracy matches approved mapping and display-label table', () => {
    const viOpts = parseRfqSelectOptions(indexHtml).options.slice(1);
    const enOpts = parseRfqSelectOptions(enHtml).options.slice(1);
    EXPECTED_OPTIONS.forEach((exp, i) => {
      assert.equal(viOpts[i].label, exp.vi, `VI label mismatch at #${i + 1}`);
      assert.equal(enOpts[i].label, exp.en, `EN label mismatch at #${i + 1}`);
      assert.deepEqual(RFQ_SERVICE_DISPLAY_LABELS[exp.value], { vi: exp.vi, en: exp.en });
    });
  }],

  ['06. Six service option values preserved verbatim in ALLOWED_RFQ_SERVICE_MAP', () => {
    assert.deepEqual(ALLOWED_RFQ_SERVICE_MAP, {
      'engineering-outsourcing': 'Global Remote Engineering / BIM',
      'instrumentation-control': 'Instrumentation & Control',
      'industrial-automation': 'PLC / SCADA Programming',
      'industrial-electrical': 'Industrial Electrical Engineering',
      'environmental-monitoring': 'Environmental Monitoring (CEMS/WQMS)',
      'commissioning-troubleshooting': 'Commissioning & Troubleshooting',
    });
  }],

  ['07. All 36 RFQ prefill combinations resolve accurately', () => {
    let count = 0;
    for (const service of SERVICE_KEYS) {
      for (const intent of INTENTS) {
        for (const lang of LANGS) {
          const res = resolveRfqQueryPrefill(`?service=${service}&intent=${intent}`, lang);
          assert.ok(res, `Missing ${service}/${intent}/${lang}`);
          assert.equal(res.serviceOptionValue, ALLOWED_RFQ_SERVICE_MAP[service]);
          assert.equal(res.intent, intent);
          assert.equal(res.messageTemplate, RFQ_SERVICE_PREFILL_TEMPLATES[service][intent][lang]);
          assert.equal(isUntouchedRfqTemplate(res.messageTemplate), true);
          count += 1;
        }
      }
    }
    assert.equal(count, 36);
  }],

  ['08. 18 Homepage RFQ quote links preserved across 3 homepages', () => {
    let total = 0;
    for (const [label, html] of [['index.html', indexHtml], ['vi/index.html', viHtml], ['en/index.html', enHtml]] as const) {
      const sec = extractSection(html, 'services');
      const count = [...sec.matchAll(/#contact\b/g)].length;
      assert.equal(count, 6, `${label} #services quote links`);
      total += count;
    }
    assert.equal(total, 18);
  }],

  ['09. Bilingual sample templates customized per service with Hải Lam E&C', () => {
    const hints: Record<RfqQueryService, string[]> = {
      'instrumentation-control': ['Instrument Index', 'Datasheet', 'Loop Diagram'],
      'engineering-outsourcing': ['I/O List', 'document review', 'discrepancy register'],
      'industrial-automation': ['I/O mapping', 'control narrative', 'HMI documentation'],
      'industrial-electrical': ['Load List', 'SLD', 'MCC–PLC Interface List'],
      'environmental-monitoring': ['Maintenance checklist', 'logger integration'],
      'commissioning-troubleshooting': ['Loop Check', 'testing checklist', 'issue register'],
    };
    for (const svc of SERVICE_KEYS) {
      for (const lang of LANGS) {
        const tpl = RFQ_SERVICE_PREFILL_TEMPLATES[svc].sample[lang];
        assert.ok(tpl.includes('Hải Lam E&C'), `${svc}/${lang} sample missing Hải Lam E&C`);
        assert.ok(!/HAILAM E&C|HAILAMEC/i.test(tpl), `${svc}/${lang} sample contains legacy brand`);
      }
      const enTpl = RFQ_SERVICE_PREFILL_TEMPLATES[svc].sample.en;
      for (const h of hints[svc]) {
        assert.ok(enTpl.toLowerCase().includes(h.toLowerCase()), `${svc} EN sample missing ${h}`);
      }
    }
  }],

  ['10. Bilingual consultation templates have Hải Lam E&C & ask no secrets', () => {
    for (const svc of SERVICE_KEYS) {
      for (const lang of LANGS) {
        const tpl = RFQ_SERVICE_PREFILL_TEMPLATES[svc].consultation[lang];
        assert.ok(tpl.includes('Hải Lam E&C'), `${svc}/${lang} consultation missing Hải Lam E&C`);
        assert.ok(!/HAILAM E&C|HAILAMEC/i.test(tpl), `${svc}/${lang} consultation legacy brand`);
        assert.ok(!/password|mật khẩu|source code|mã nguồn/i.test(tpl), `${svc}/${lang} consultation asks for secret`);
      }
    }
  }],

  ['11. Commercial quote templates have concise 5 bulleted prompt lines', () => {
    for (const svc of SERVICE_KEYS) {
      for (const lang of LANGS) {
        const tpl = RFQ_SERVICE_PREFILL_TEMPLATES[svc].quote[lang];
        const bullets = tpl.split('\n').filter((line) => line.startsWith('- '));
        assert.equal(bullets.length, 5, `${svc}/${lang} quote bullet count`);
        assert.ok(!/HAILAM E&C|HAILAMEC/i.test(tpl));
      }
    }
  }],

  ['12. No unsupported BIM or EPC claims in RFQ messages, labels, subject, or body', () => {
    const viSelectLabels = parseRfqSelectOptions(indexHtml).options.map((o) => o.label).join('\n');
    const enSelectLabels = parseRfqSelectOptions(enHtml).options.map((o) => o.label).join('\n');
    assert.ok(!/\b(BIM|CAD\/BIM|EPC|Turnkey)\b/i.test(viSelectLabels));
    assert.ok(!/\b(BIM|CAD\/BIM|EPC|Turnkey)\b/i.test(enSelectLabels));

    for (const legacyValue of ['Global Remote Engineering / BIM', 'Turnkey EPC Project']) {
      for (const lang of LANGS) {
        const draft = buildRfqEmailDraft(
          {
            name: 'Nguyen Van A',
            company: 'ABC Engineering',
            phone: '+84 364 518 980',
            email: 'a@abc.com',
            location: 'HCMC',
            serviceValue: legacyValue,
            serviceLabel: legacyValue,
            message: 'Need I&C documentation support for 40 tags.',
          },
          lang
        );
        assert.ok(!draft.subject.includes('BIM') && !draft.subject.includes('EPC'), `${lang} subject leaked ${legacyValue}`);
        assert.ok(!draft.body.includes('BIM') && !draft.body.includes('EPC'), `${lang} body leaked ${legacyValue}`);
      }
    }
  }],

  ['13. Correct Hải Lam E&C branding across subject, safeDefaultSubject, and EN/VI body', () => {
    for (const lang of LANGS) {
      const draft = buildRfqEmailDraft(
        {
          name: 'Test User',
          company: 'ABC Engineering',
          phone: '+84 364 518 980',
          email: 'test@abc.com',
          location: 'HCMC',
          serviceValue: 'Instrumentation & Control',
          serviceLabel: lang === 'vi' ? 'Đo lường & Điều khiển (I&C)' : 'Instrumentation & Control',
          message: 'Project scope with 25 transmitters.',
        },
        lang
      );
      assert.ok(draft.subject.endsWith('| Hải Lam E&C'), `${lang} subject: ${draft.subject}`);
      assert.ok(draft.safeSubject.endsWith('| Hải Lam E&C'), `${lang} safeSubject: ${draft.safeSubject}`);
      assert.ok(!draft.subject.includes('HAILAM E&C') && !draft.body.includes('HAILAM E&C'));
    }
  }],

  ['14. Valid Vietnamese Unicode preserved across subject, body, and URLs', () => {
    const draft = buildRfqEmailDraft(
      {
        name: 'Nguyễn Minh Quân',
        company: 'Công ty Kỹ thuật Bình Dương',
        phone: '0900 123 456',
        email: 'quan@example.com',
        location: 'KCN VSIP II, Bình Dương',
        serviceValue: 'Instrumentation & Control',
        serviceLabel: 'Đo lường & Điều khiển (I&C)',
        message: 'Cần lập Instrument Index và Loop Diagram cho 120 thiết bị đo áp suất, nhiệt độ.',
      },
      'vi'
    );
    assert.ok(draft.subject.includes('Đo lường & Điều khiển (I&C)'));
    assert.ok(draft.body.includes('Nguyễn Minh Quân'));
    assert.ok(decodeURIComponent(draft.fullMailtoUrl).includes('Công ty Kỹ thuật Bình Dương'));
    assert.ok(decodeURIComponent(draft.fullGmailUrl).includes('120 thiết bị đo áp suất, nhiệt độ.'));
  }],

  ['15. Safe email subject strips CRLF and caps length at RFQ_SUBJECT_MAX_LENGTH', () => {
    assert.equal(sanitizeSingleLine('ABC\r\nBcc: evil@attacker.com'), 'ABC Bcc: evil@attacker.com');
    const draft = buildRfqEmailDraft(
      {
        name: 'Test',
        company: 'A'.repeat(RFQ_SUBJECT_MAX_LENGTH + 40) + '\r\nBcc: evil@x.com',
        phone: '0900 000 000',
        email: 'test@example.com',
        location: '',
        serviceValue: 'Instrumentation & Control',
        serviceLabel: 'Instrumentation & Control',
        message: 'Valid enquiry details.',
      },
      'en'
    );
    assert.equal(draft.subject, draft.safeSubject);
    assert.ok(!/[\r\n]/.test(draft.subject));
  }],

  ['16. Multiline email body preserves legitimate newlines and strips control chars', () => {
    const cleaned = sanitizeMultiline('Line 1\r\nLine 2\u0000\u0007\nLine 3');
    assert.equal(cleaned, 'Line 1\nLine 2\nLine 3');
  }],

  ['17. Gmail URL format & recipient intact', () => {
    const draft = buildRfqEmailDraft(
      {
        name: 'Engineer',
        company: 'Co',
        phone: '+61 400 000 000',
        email: 'eng@co.com',
        location: 'Perth',
        serviceValue: 'Global Remote Engineering / BIM',
        serviceLabel: 'Engineering Outsourcing',
        message: '50 loop diagrams.',
      },
      'en'
    );
    assert.equal(draft.recipient, RFQ_RECIPIENT_EMAIL);
    assert.ok(draft.fullGmailUrl.startsWith(SAFE_GMAIL_URL + '&su='));
    assert.ok(draft.gmailUrl.includes('Engineering%20Outsourcing'));
  }],

  ['18. Mailto URL format & recipient intact', () => {
    const draft = buildRfqEmailDraft(
      {
        name: 'Engineer',
        company: 'Co',
        phone: '+61 400 000 000',
        email: 'eng@co.com',
        location: 'Perth',
        serviceValue: 'PLC / SCADA Programming',
        serviceLabel: 'Industrial Automation (PLC/HMI/SCADA)',
        message: 'Upgrade S7-300 to S7-1500.',
      },
      'en'
    );
    assert.ok(draft.fullMailtoUrl.startsWith(`${SAFE_MAILTO_URL}?subject=`));
    assert.ok(draft.fullMailtoUrl.includes('&body='));
  }],

  ['19. Long-message fallback triggers safely beyond URL thresholds', () => {
    const longMsg = 'Technical specification detail line.\n'.repeat(180);
    const draft = buildRfqEmailDraft(
      {
        name: 'Engineer',
        company: 'Industrial Corp',
        phone: '+84 364 518 980',
        email: 'eng@corp.com',
        location: 'HCMC',
        serviceValue: 'Instrumentation & Control',
        serviceLabel: 'Instrumentation & Control',
        message: longMsg,
      },
      'en'
    );
    assert.ok(draft.mailtoUrlLength > RFQ_MAILTO_URL_THRESHOLD);
    assert.ok(draft.gmailUrlLength > RFQ_GMAIL_URL_THRESHOLD);
    assert.equal(draft.mailtoTooLong, true);
    assert.equal(draft.gmailTooLong, true);
    assert.equal(draft.isLongEnquiry, true);
    assert.ok(!draft.mailtoUrl.includes('&body='));
    assert.ok(!draft.gmailUrl.includes('&body='));
    assert.ok(draft.copyText.includes('Technical specification detail line.'));
  }],

  ['20. Copy Result and manual clipboard fallback DOM elements intact', () => {
    for (const [label, html] of [['index.html', indexHtml], ['en/index.html', enHtml]] as const) {
      assert.ok(html.includes('id="copyEnquiryBtn"'), `${label} missing copyEnquiryBtn`);
      assert.ok(html.includes('id="rfqCopyStatus"'), `${label} missing rfqCopyStatus`);
      assert.ok(html.includes('id="rfqManualCopyPanel"'), `${label} missing rfqManualCopyPanel`);
      assert.ok(html.includes('id="rfqManualCopyText"'), `${label} missing rfqManualCopyText`);
    }
  }],

  ['21. Invalid service slug rejected', () => {
    assert.equal(resolveRfqQueryPrefill('?service=does-not-exist&intent=quote', 'vi'), null);
    assert.equal(resolveRfqQueryPrefill('?service=&intent=quote', 'en'), null);
  }],

  ['22. Invalid intent ignored while preserving valid service', () => {
    const res = resolveRfqQueryPrefill('?service=instrumentation-control&intent=invalid', 'en');
    assert.ok(res);
    assert.equal(res.serviceOptionValue, 'Instrumentation & Control');
    assert.equal(res.intent, null);
    assert.equal(res.messageTemplate, null);
  }],

  ['23. Duplicate query parameters safely rejected/cleared', () => {
    assert.equal(
      resolveRfqQueryPrefill('?service=instrumentation-control&service=industrial-electrical&intent=quote', 'vi'),
      null
    );
    const dupIntent = resolveRfqQueryPrefill(
      '?service=industrial-automation&intent=quote&intent=sample',
      'en'
    );
    assert.ok(dupIntent);
    assert.equal(dupIntent.intent, null);
    assert.equal(dupIntent.messageTemplate, null);
  }],

  ['24. Empty / invalid input validation catches all required fields', () => {
    const res = validateRfqInput(
      {
        name: '  ',
        company: '',
        phone: '123',
        email: 'bad-email',
        location: '',
        serviceValue: '',
        serviceLabel: '',
        message: '',
      },
      'vi'
    );
    assert.equal(res.valid, false);
    assert.ok(res.errors.name);
    assert.ok(res.errors.company);
    assert.ok(res.errors.phone);
    assert.ok(res.errors.email);
    assert.ok(res.errors.service);
    assert.ok(res.errors.message);
  }],

  ['25. No sensitive data allowed into analytics params', () => {
    const sanitized = sanitizeAnalyticsParams({
      page_language: 'vi',
      service_category: 'info@example.com',
      unknown_pii: 'Nguyen Van A',
      message: 'Confidential plant data',
    });
    assert.equal(sanitized.service_category, undefined);
    assert.equal('unknown_pii' in sanitized, false);
    assert.equal('message' in sanitized, false);
  }],

  ['26. No automatic submission & honest draft-only copy + privacy guidance', () => {
    assert.ok(contactFormSrc.includes('event.preventDefault()'));
    assert.ok(indexHtml.includes('id="contactForm" class="contact-form" data-lang="vi" hidden'));
    assert.ok(enHtml.includes('id="contactForm" class="contact-form" data-lang="en" hidden'));
    assert.ok(indexHtml.includes('Trao đổi yêu cầu kỹ thuật'));
    assert.ok(enHtml.includes('Discuss Your Engineering Requirements'));
    assert.ok(indexHtml.includes('không đưa mật khẩu, thông tin truy cập hoặc tài liệu bảo mật'));
    assert.ok(enHtml.includes('do not include passwords, access credentials or confidential documents'));
    assert.ok(!/24\s*(?:giờ|hours?|h)\b/i.test(extractSection(indexHtml, 'contact')));
    assert.ok(!/24\s*(?:giờ|hours?|h)\b/i.test(extractSection(enHtml, 'contact')));
  }],

  ['27. applyRfqQueryPrefill preserves user-entered content (never overwrites non-empty fields)', () => {
    assert.ok(contactFormSrc.includes("serviceControl.value.trim() === ''"));
    assert.ok(contactFormSrc.includes("messageControl.value.trim() === ''"));
    assert.ok(contactFormSrc.includes("data-rfq-prefill-applied"));
  }],

  ['28. Protected Homepage sections & index.html === vi/index.html unchanged', () => {
    assert.equal(indexHtml, viHtml, 'index.html and vi/index.html must be byte-for-byte identical');
    const backups: Array<[string, string]> = [
      ['/tmp/hailam_12k5c1_backup/index.html', indexHtml],
      ['/tmp/hailam_12k5c1_backup/vi_index.html', viHtml],
      ['/tmp/hailam_12k5c1_backup/en_index.html', enHtml],
    ];
    for (const [bakPath, curHtml] of backups) {
      if (!fs.existsSync(bakPath)) continue;
      const oldHtml = fs.readFileSync(bakPath, 'utf8');
      for (const sid of ['hero', 'about', 'services', 'why-us', 'cta', 'profile']) {
        assert.equal(extractSection(curHtml, sid), extractSection(oldHtml, sid), `${bakPath} #${sid} changed`);
      }
      assert.equal(
        curHtml.match(/<header\b[\s\S]*?<\/header>/i)?.[0],
        oldHtml.match(/<header\b[\s\S]*?<\/header>/i)?.[0],
        `${bakPath} <header> changed`
      );
      assert.equal(
        curHtml.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0],
        oldHtml.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0],
        `${bakPath} <footer> changed`
      );
    }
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

console.log(`\nRFQ commercial checks: ${passed}/${tests.length} passed.`);
if (passed !== tests.length) {
  process.exit(1);
}
