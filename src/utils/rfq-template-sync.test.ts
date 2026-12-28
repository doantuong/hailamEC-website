import assert from 'node:assert/strict';
import {
  ALLOWED_RFQ_SERVICE_MAP,
  RFQ_SERVICE_DISPLAY_LABELS,
  RFQ_SERVICE_PREFILL_TEMPLATES,
  SAFE_GMAIL_URL,
  SAFE_MAILTO_URL,
  initContactForm,
  type RfqIntent,
  type RfqLang,
  type RfqQueryService,
} from './contactForm';
import { initAnalytics, setAnalyticsConsent } from './analytics';

// ---------------------------------------------------------------------------
// Minimal in-memory DOM shim to execute the REAL initContactForm() controller
// and dispatch genuine input/change/paste/cut/submit/click events (offline).
// ---------------------------------------------------------------------------

interface ListenerEntry {
  type: string;
  handler: (event: MockEvent) => unknown;
  capture: boolean;
}

class MockEvent {
  type: string;
  bubbles: boolean;
  cancelable: boolean;
  defaultPrevented = false;
  target: MockElement | null = null;
  currentTarget: MockElement | null = null;
  constructor(type: string, init?: { bubbles?: boolean; cancelable?: boolean }) {
    this.type = type;
    this.bubbles = Boolean(init?.bubbles);
    this.cancelable = Boolean(init?.cancelable);
  }
  preventDefault(): void {
    if (this.cancelable) this.defaultPrevented = true;
  }
}

class MockClassList {
  private set = new Set<string>();
  add(...tokens: string[]): void {
    tokens.forEach((t) => this.set.add(t));
  }
  remove(...tokens: string[]): void {
    tokens.forEach((t) => this.set.delete(t));
  }
  contains(token: string): boolean {
    return this.set.has(token);
  }
}

class MockElement {
  id = '';
  name = '';
  hidden = false;
  textContent = '';
  style: Record<string, string> = {};
  classList = new MockClassList();
  parent: MockElement | null = null;
  attrs = new Map<string, string>();
  listeners: ListenerEntry[] = [];
  focused = false;
  selected = false;

  getAttribute(name: string): string | null {
    return this.attrs.has(name) ? this.attrs.get(name)! : null;
  }
  setAttribute(name: string, value: string): void {
    this.attrs.set(name, String(value));
  }
  removeAttribute(name: string): void {
    this.attrs.delete(name);
  }
  focus(): void {
    this.focused = true;
  }
  select(): void {
    this.selected = true;
  }
  addEventListener(
    type: string,
    handler: (event: MockEvent) => unknown,
    options?: { signal?: AbortSignal; capture?: boolean }
  ): void {
    const entry: ListenerEntry = {
      type,
      handler,
      capture: Boolean(options?.capture),
    };
    this.listeners.push(entry);
    if (options?.signal) {
      if (options.signal.aborted) {
        this.listeners = this.listeners.filter((l) => l !== entry);
      } else {
        options.signal.addEventListener('abort', () => {
          this.listeners = this.listeners.filter((l) => l !== entry);
        });
      }
    }
  }
  dispatchEvent(event: MockEvent): boolean {
    event.target = this;
    let node: MockElement | null = this;
    while (node) {
      event.currentTarget = node;
      for (const entry of [...node.listeners]) {
        if (entry.type === event.type) {
          entry.handler(event);
        }
      }
      if (!event.bubbles) break;
      node = node.parent;
    }
    return !event.defaultPrevented;
  }
}

class MockInputElement extends MockElement {
  type = 'text';
  value = '';
  validity = { typeMismatch: false };
}

class MockTextAreaElement extends MockElement {
  value = '';
}

class MockOptionElement {
  value: string;
  textContent: string;
  constructor(value: string, textContent: string) {
    this.value = value;
    this.textContent = textContent;
  }
}

class MockSelectElement extends MockElement {
  value = '';
  options: MockOptionElement[] = [];
  get selectedOptions(): MockOptionElement[] {
    const match = this.options.find((opt) => opt.value === this.value);
    return match ? [match] : [];
  }
}

class MockFieldSetElement extends MockElement {
  disabled = false;
}

class MockButtonElement extends MockElement {
  disabled = false;
}

class MockAnchorElement extends MockElement {
  href = '';
}

class MockFormElement extends MockElement {
  noValidate = false;
  controls = new Map<string, MockElement>();
  elements = {
    namedItem: (name: string): MockElement | null => this.controls.get(name) ?? null,
  };
  addControl(control: MockElement): void {
    control.parent = this;
    if (control.name) {
      this.controls.set(control.name, control);
    }
  }
}

class MockFormData {
  private entries = new Map<string, string>();
  constructor(form: MockFormElement) {
    for (const [name, ctrl] of form.controls.entries()) {
      if (
        ctrl instanceof MockInputElement ||
        ctrl instanceof MockTextAreaElement ||
        ctrl instanceof MockSelectElement
      ) {
        this.entries.set(name, ctrl.value);
      }
    }
  }
  get(key: string): string | null {
    return this.entries.has(key) ? this.entries.get(key)! : null;
  }
}

const ALL_SERVICES = Object.keys(ALLOWED_RFQ_SERVICE_MAP) as RfqQueryService[];
const ALL_INTENTS: readonly RfqIntent[] = ['quote', 'sample', 'consultation'];
const ALL_LANGS: readonly RfqLang[] = ['vi', 'en'];
const ALL_OPTION_VALUES = Object.keys(RFQ_SERVICE_DISPLAY_LABELS);
const PRIMARY_OPTION_VALUES = new Set(Object.values(ALLOWED_RFQ_SERVICE_MAP));
const SECONDARY_OPTION_VALUES = ALL_OPTION_VALUES.filter((v) => !PRIMARY_OPTION_VALUES.has(v));

interface Harness {
  form: MockFormElement;
  name: MockInputElement;
  company: MockInputElement;
  phone: MockInputElement;
  email: MockInputElement;
  location: MockInputElement;
  service: MockSelectElement;
  message: MockTextAreaElement;
  statusEl: MockElement;
  fallbackEl: MockElement;
  draftActionsEl: MockElement;
  gmailLink: MockAnchorElement;
  mailtoLink: MockAnchorElement;
  copyBtn: MockButtonElement;
  copyStatusEl: MockElement;
  manualCopyPanel: MockElement;
  manualCopyTextarea: MockTextAreaElement;
  errorEls: Record<string, MockElement>;
  emittedEvents: Array<{ name: string; params: Record<string, unknown> }>;
  clipboardCalls: string[];
  setClipboardHandler: (fn: (text: string) => Promise<void>) => void;
  selectService: (optionValue: string, options?: { fireInputFirst?: boolean }) => void;
  fillValidContacts: (lang: RfqLang) => void;
  editMessage: (value: string) => void;
  pasteMessage: (value: string) => void;
  cutMessage: (value: string) => void;
  submit: () => void;
  clickCopy: () => Promise<void>;
  restoreGlobals: () => void;
}

const origDescriptors = {
  window: Object.getOwnPropertyDescriptor(globalThis, 'window'),
  document: Object.getOwnPropertyDescriptor(globalThis, 'document'),
  navigator: Object.getOwnPropertyDescriptor(globalThis, 'navigator'),
  HTMLElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLElement'),
  HTMLFormElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLFormElement'),
  HTMLInputElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLInputElement'),
  HTMLTextAreaElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLTextAreaElement'),
  HTMLSelectElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLSelectElement'),
  HTMLFieldSetElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLFieldSetElement'),
  HTMLButtonElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLButtonElement'),
  HTMLAnchorElement: Object.getOwnPropertyDescriptor(globalThis, 'HTMLAnchorElement'),
  FormData: Object.getOwnPropertyDescriptor(globalThis, 'FormData'),
  Event: Object.getOwnPropertyDescriptor(globalThis, 'Event'),
};

function installDomClasses(): void {
  Object.defineProperties(globalThis, {
    HTMLElement: { value: MockElement, configurable: true },
    HTMLFormElement: { value: MockFormElement, configurable: true },
    HTMLInputElement: { value: MockInputElement, configurable: true },
    HTMLTextAreaElement: { value: MockTextAreaElement, configurable: true },
    HTMLSelectElement: { value: MockSelectElement, configurable: true },
    HTMLFieldSetElement: { value: MockFieldSetElement, configurable: true },
    HTMLButtonElement: { value: MockButtonElement, configurable: true },
    HTMLAnchorElement: { value: MockAnchorElement, configurable: true },
    FormData: { value: MockFormData, configurable: true },
    Event: { value: MockEvent, configurable: true },
  });
}

function createHarness(opts: {
  lang: RfqLang;
  search: string;
  initialService?: string;
  initialMessage?: string;
  trackAnalytics?: boolean;
}): Harness {
  installDomClasses();

  const elementsById = new Map<string, MockElement>();
  const reg = <T extends MockElement>(id: string, el: T): T => {
    el.id = id;
    elementsById.set(id, el);
    return el;
  };

  const form = reg('contactForm', new MockFormElement());
  form.setAttribute('data-lang', opts.lang);
  form.hidden = true;

  const mkInput = (id: string, name: string, type = 'text') => {
    const el = reg(id, new MockInputElement());
    el.name = name;
    el.type = type;
    form.addControl(el);
    return el;
  };

  const name = mkInput('rfq-name', 'name');
  const company = mkInput('rfq-company', 'company');
  const phone = mkInput('rfq-phone', 'phone', 'tel');
  const email = mkInput('rfq-email', 'email', 'email');
  const location = mkInput('rfq-location', 'location');

  const service = reg('rfq-service', new MockSelectElement());
  service.name = 'service';
  service.options = [
    new MockOptionElement('', opts.lang === 'vi' ? '-- Chọn dịch vụ --' : '-- Select service --'),
    ...ALL_OPTION_VALUES.map(
      (val) => new MockOptionElement(val, RFQ_SERVICE_DISPLAY_LABELS[val][opts.lang])
    ),
  ];
  service.value = opts.initialService ?? '';
  form.addControl(service);

  const message = reg('rfq-message', new MockTextAreaElement());
  message.name = 'message';
  message.value = opts.initialMessage ?? '';
  form.addControl(message);

  const staticFallbackEl = reg('rfqStaticFallback', new MockElement());
  const fieldsetEl = reg('rfqFieldset', new MockFieldSetElement());
  fieldsetEl.disabled = true;
  const submitBtnEl = reg('rfqSubmitBtn', new MockButtonElement());
  submitBtnEl.disabled = true;
  const statusEl = reg('rfqStatus', new MockElement());
  const fallbackEl = reg('emailFallback', new MockElement());
  const draftActionsEl = reg('rfqDraftActions', new MockElement());
  const gmailLink = reg('gmailLink', new MockAnchorElement());
  const mailtoLink = reg('mailtoFallbackLink', new MockAnchorElement());
  const copyBtn = reg('copyEnquiryBtn', new MockButtonElement());
  const copyStatusEl = reg('rfqCopyStatus', new MockElement());
  const longNoticeEl = reg('rfqLongNotice', new MockElement());
  const manualCopyPanel = reg('rfqManualCopyPanel', new MockElement());
  const manualCopyTextarea = reg('rfqManualCopyText', new MockTextAreaElement());

  const errorEls: Record<string, MockElement> = {};
  for (const field of ['name', 'company', 'phone', 'email', 'service', 'message']) {
    const err = reg(`rfq-${field}-error`, new MockElement());
    err.hidden = true;
    errorEls[field] = err;
  }

  void staticFallbackEl;
  void longNoticeEl;

  const emittedEvents: Array<{ name: string; params: Record<string, unknown> }> = [];
  const clipboardCalls: string[] = [];
  let clipboardHandler: (text: string) => Promise<void> = async () => {};

  const mockStorage = new Map<string, string>();
  const mockDoc = {
    documentElement: { lang: opts.lang },
    referrer: '',
    cookie: '',
    head: { appendChild: () => {} },
    getElementById: (id: string) => elementsById.get(id) ?? null,
    querySelector: (sel: string) =>
      sel === 'script[data-hailam-ga4="true"]' ? {} : null,
    createElement: () => ({ setAttribute: () => {} }),
    addEventListener: () => {},
  };

  const mockWin = {
    location: {
      origin: 'https://hailamec.com',
      pathname: opts.lang === 'en' ? '/en/' : '/vi/',
      search: opts.search,
      hash: '#contact',
      href: `https://hailamec.com/${opts.lang}/${opts.search}#contact`,
    },
    document: mockDoc,
    localStorage: {
      getItem: (k: string) => mockStorage.get(k) ?? null,
      setItem: (k: string, v: string) => {
        mockStorage.set(k, v);
      },
    },
    navigator: {
      doNotTrack: '0',
      clipboard: {
        writeText: (text: string) => {
          clipboardCalls.push(text);
          return clipboardHandler(text);
        },
      },
    },
    dataLayer: [] as unknown[],
    gtag: (...args: unknown[]) => {
      if (args[0] === 'event' && typeof args[1] === 'string') {
        emittedEvents.push({
          name: args[1],
          params: (args[2] ?? {}) as Record<string, unknown>,
        });
      }
    },
    setTimeout: () => 0,
  };

  Object.defineProperty(globalThis, 'window', { value: mockWin, configurable: true });
  Object.defineProperty(globalThis, 'document', { value: mockDoc, configurable: true });
  Object.defineProperty(globalThis, 'navigator', { value: mockWin.navigator, configurable: true });

  if (opts.trackAnalytics) {
    initAnalytics({ measurementId: 'G-TEST123456', requireExplicitConsent: true, deferScriptLoad: true });
    setAnalyticsConsent(true);
    emittedEvents.length = 0;
  } else {
    initAnalytics({ measurementId: 'DISABLED', requireExplicitConsent: true });
  }

  initContactForm(opts.lang);

  const restoreGlobals = () => {
    setAnalyticsConsent(false);
    initAnalytics({ measurementId: 'DISABLED', requireExplicitConsent: true });
    for (const [k, d] of Object.entries(origDescriptors)) {
      if (d) Object.defineProperty(globalThis, k, d);
    }
  };

  return {
    form,
    name,
    company,
    phone,
    email,
    location,
    service,
    message,
    statusEl,
    fallbackEl,
    draftActionsEl,
    gmailLink,
    mailtoLink,
    copyBtn,
    copyStatusEl,
    manualCopyPanel,
    manualCopyTextarea,
    errorEls,
    emittedEvents,
    clipboardCalls,
    setClipboardHandler: (fn) => {
      clipboardHandler = fn;
    },
    selectService: (optionValue, options) => {
      service.value = optionValue;
      if (options?.fireInputFirst) {
        service.dispatchEvent(new MockEvent('input', { bubbles: true }));
      }
      service.dispatchEvent(new MockEvent('change', { bubbles: true }));
    },
    fillValidContacts: (lang) => {
      name.value = lang === 'vi' ? 'Nguyễn Văn A' : 'Alex Engineer';
      name.dispatchEvent(new MockEvent('input', { bubbles: true }));
      company.value = 'Demo Industrial Co.';
      company.dispatchEvent(new MockEvent('input', { bubbles: true }));
      phone.value = '+84 364 518 980';
      phone.dispatchEvent(new MockEvent('input', { bubbles: true }));
      email.value = 'engineer@example.com';
      email.dispatchEvent(new MockEvent('input', { bubbles: true }));
      location.value = lang === 'vi' ? 'Bình Dương' : 'Ho Chi Minh City';
      location.dispatchEvent(new MockEvent('input', { bubbles: true }));
    },
    editMessage: (value) => {
      message.value = value;
      message.dispatchEvent(new MockEvent('input', { bubbles: true }));
    },
    pasteMessage: (value) => {
      message.dispatchEvent(new MockEvent('paste', { bubbles: true }));
      message.value = value;
      message.dispatchEvent(new MockEvent('input', { bubbles: true }));
    },
    cutMessage: (value) => {
      message.dispatchEvent(new MockEvent('cut', { bubbles: true }));
      message.value = value;
      message.dispatchEvent(new MockEvent('input', { bubbles: true }));
    },
    submit: () => {
      form.dispatchEvent(new MockEvent('submit', { bubbles: true, cancelable: true }));
    },
    clickCopy: async () => {
      copyBtn.dispatchEvent(new MockEvent('click', { bubbles: true, cancelable: true }));
      await new Promise((r) => setImmediate(r));
    },
    restoreGlobals,
  };
}

function runTest(name: string, fn: () => void | Promise<void>): Promise<void> {
  return Promise.resolve()
    .then(fn)
    .then(() => {
      console.log(`PASS: ${name}`);
    });
}

async function main(): Promise<void> {
  const results: Array<[string, () => void | Promise<void>]> = [
    ['01. Full 180-transition matrix (6 src × 5 dst × 3 intents × 2 langs)', () => {
      let count = 0;
      for (const lang of ALL_LANGS) {
        for (const intent of ALL_INTENTS) {
          for (const src of ALL_SERVICES) {
            for (const dst of ALL_SERVICES) {
              if (src === dst) continue;
              const h = createHarness({
                lang,
                search: `?service=${src}&intent=${intent}`,
              });
              try {
                const srcTemplate = RFQ_SERVICE_PREFILL_TEMPLATES[src][intent][lang];
                const dstTemplate = RFQ_SERVICE_PREFILL_TEMPLATES[dst][intent][lang];
                assert.equal(h.service.value, ALLOWED_RFQ_SERVICE_MAP[src]);
                assert.equal(h.message.value, srcTemplate);

                h.selectService(ALLOWED_RFQ_SERVICE_MAP[dst], { fireInputFirst: true });

                assert.equal(
                  h.message.value,
                  dstTemplate,
                  `Mismatch for ${lang}/${intent}: ${src} -> ${dst}`
                );
                assert.notEqual(h.message.value, srcTemplate);
                count += 1;
              } finally {
                h.restoreGlobals();
              }
            }
          }
        }
      }
      assert.equal(count, 180, `Expected 180 transitions, got ${count}`);
    }],

    ['02. Confirmed Chromium repro (VI & EN): EM quote -> IE quote -> edit line -> draft has zero CEMS', () => {
      for (const lang of ALL_LANGS) {
        const h = createHarness({
          lang,
          search: '?service=environmental-monitoring&intent=quote',
        });
        try {
          assert.ok(/CEMS|WQMS/i.test(h.message.value));
          h.selectService('Industrial Electrical Engineering', { fireInputFirst: true });
          assert.equal(
            h.message.value,
            RFQ_SERVICE_PREFILL_TEMPLATES['industrial-electrical'].quote[lang]
          );
          assert.ok(!/CEMS|WQMS/i.test(h.message.value));

          h.fillValidContacts(lang);
          const customLine = lang === 'vi' ? '\n- Bổ sung: 3 tủ MCC 380V' : '\n- Additional: 3 MCC panels 380V';
          h.editMessage(h.message.value + customLine);
          h.submit();

          const expectedLabel = RFQ_SERVICE_DISPLAY_LABELS['Industrial Electrical Engineering'][lang];
          assert.ok(h.manualCopyTextarea.value === '' || h.gmailLink.href.includes('view=cm'));
          const decodedGmail = decodeURIComponent(h.gmailLink.href);
          const decodedMailto = decodeURIComponent(h.mailtoLink.href);
          assert.ok(decodedGmail.includes(expectedLabel), `Gmail subject missing ${expectedLabel}`);
          assert.ok(decodedMailto.includes(expectedLabel), `Mailto subject missing ${expectedLabel}`);
          assert.ok(decodedGmail.includes('3 MCC') || decodedGmail.includes('3 tủ MCC'));
          assert.ok(!/CEMS|WQMS/i.test(decodedGmail), 'Stale CEMS/WQMS leaked into Gmail draft');
          assert.ok(!/CEMS|WQMS/i.test(decodedMailto), 'Stale CEMS/WQMS leaked into Mailto draft');
        } finally {
          h.restoreGlobals();
        }
      }
    }],

    ['03. Preserves edited message (including trailing space & revert back to original template)', () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=environmental-monitoring&intent=quote',
      });
      try {
        const orig = h.message.value;
        // Add a trailing space (must NOT be ignored via .trim())
        h.editMessage(orig + ' ');
        h.selectService('Industrial Electrical Engineering');
        assert.equal(h.message.value, orig + ' ');

        // Revert back to exact original text via input event — ownership remains user's!
        h.editMessage(orig);
        h.selectService('PLC / SCADA Programming');
        assert.equal(h.message.value, orig);
      } finally {
        h.restoreGlobals();
      }
    }],

    ['04. Preserves pasted message (even pasting exact template text)', () => {
      const h = createHarness({
        lang: 'en',
        search: '?service=engineering-outsourcing&intent=sample',
      });
      try {
        const pastedExactTemplate = RFQ_SERVICE_PREFILL_TEMPLATES['engineering-outsourcing'].sample.en;
        h.pasteMessage(pastedExactTemplate);
        h.selectService('Instrumentation & Control');
        assert.equal(h.message.value, pastedExactTemplate);
      } finally {
        h.restoreGlobals();
      }
    }],

    ['05. Preserves message after cut event', () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=industrial-automation&intent=consultation',
      });
      try {
        const shortened = h.message.value.slice(0, 40);
        h.cutMessage(shortened);
        h.selectService('Commissioning & Troubleshooting');
        assert.equal(h.message.value, shortened);
      } finally {
        h.restoreGlobals();
      }
    }],

    ['06. Preserves intentionally cleared message (value = "")', () => {
      const h = createHarness({
        lang: 'en',
        search: '?service=environmental-monitoring&intent=quote',
      });
      try {
        h.editMessage('');
        h.selectService('Industrial Electrical Engineering');
        assert.equal(h.message.value, '');
        h.selectService('PLC / SCADA Programming');
        assert.equal(h.message.value, '');
      } finally {
        h.restoreGlobals();
      }
    }],

    ['07. Never overwrites pre-existing or browser-restored message / service on init', () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=environmental-monitoring&intent=quote',
        initialService: 'Electrical Panel Design',
        initialMessage: 'Nội dung khôi phục từ trình duyệt',
      });
      try {
        assert.equal(h.service.value, 'Electrical Panel Design');
        assert.equal(h.message.value, 'Nội dung khôi phục từ trình duyệt');
        h.selectService('Industrial Electrical Engineering');
        assert.equal(h.message.value, 'Nội dung khôi phục từ trình duyệt');
      } finally {
        h.restoreGlobals();
      }
    }],

    ['08. Protects message silently mutated (autofill without input/change/paste event)', () => {
      const h = createHarness({
        lang: 'en',
        search: '?service=environmental-monitoring&intent=quote',
      });
      try {
        h.message.value = 'Silently autofilled requirement details';
        h.selectService('Industrial Electrical Engineering');
        assert.equal(h.message.value, 'Silently autofilled requirement details');
        h.selectService('Annual Maintenance Contract (AMC)');
        assert.equal(h.message.value, 'Silently autofilled requirement details');
      } finally {
        h.restoreGlobals();
      }
    }],

    ['09. Switching to all 5 secondary services clears managed template & returning restores intent', () => {
      assert.equal(SECONDARY_OPTION_VALUES.length, 5);
      for (const secondary of SECONDARY_OPTION_VALUES) {
        const h = createHarness({
          lang: 'vi',
          search: '?service=engineering-outsourcing&intent=sample',
        });
        try {
          h.selectService(secondary);
          assert.equal(h.message.value, '', `Expected clear when switching to ${secondary}`);
          h.selectService('Instrumentation & Control');
          assert.equal(
            h.message.value,
            RFQ_SERVICE_PREFILL_TEMPLATES['instrumentation-control'].sample.vi
          );
        } finally {
          h.restoreGlobals();
        }
      }
    }],

    ['10. Secondary service does NOT clear user-edited message', () => {
      const h = createHarness({
        lang: 'en',
        search: '?service=environmental-monitoring&intent=quote',
      });
      try {
        h.editMessage('Custom AMC maintenance details for 2 stations');
        h.selectService('Annual Maintenance Contract (AMC)');
        assert.equal(h.message.value, 'Custom AMC maintenance details for 2 stations');
      } finally {
        h.restoreGlobals();
      }
    }],

    ['11. Consecutive multi-service transitions keep original intent intact', () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=environmental-monitoring&intent=consultation',
      });
      try {
        const seq = [
          'Industrial Electrical Engineering',
          'PLC / SCADA Programming',
          'Annual Maintenance Contract (AMC)',
          'Instrumentation & Control',
          '',
          'Commissioning & Troubleshooting',
          'Global Remote Engineering / BIM',
        ];
        for (const val of seq) {
          h.selectService(val, { fireInputFirst: true });
          const matchKey = (Object.entries(ALLOWED_RFQ_SERVICE_MAP).find(
            ([, v]) => v === val
          )?.[0] ?? null) as RfqQueryService | null;
          const expected = matchKey
            ? RFQ_SERVICE_PREFILL_TEMPLATES[matchKey].consultation.vi
            : '';
          assert.equal(h.message.value, expected, `Sequence step "${val}" mismatch`);
        }
      } finally {
        h.restoreGlobals();
      }
    }],

    ['12. No duplicate analytics events & zero PII on service transitions', () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=environmental-monitoring&intent=quote',
        trackAnalytics: true,
      });
      try {
        h.selectService('Industrial Electrical Engineering', { fireInputFirst: true });
        h.selectService('Industrial Electrical Engineering', { fireInputFirst: true });
        h.fillValidContacts('vi');
        h.editMessage(h.message.value + ' 2 tủ điện');
        h.submit();

        const starts = h.emittedEvents.filter((e) => e.name === 'rfq_start');
        const interests = h.emittedEvents.filter((e) => e.name === 'service_interest');
        const drafts = h.emittedEvents.filter((e) => e.name === 'rfq_draft_generated');
        assert.equal(starts.length, 1, 'Expected single rfq_start');
        assert.equal(interests.length, 1, 'Expected single service_interest');
        assert.equal(interests[0].params.service_category, 'industrial_electrical');
        assert.equal(drafts.length, 1, 'Expected single rfq_draft_generated');
        assert.equal(drafts[0].params.service_category, 'industrial_electrical');

        for (const ev of h.emittedEvents) {
          assert.ok(!('email' in ev.params));
          assert.ok(!('phone' in ev.params));
          assert.ok(!('name' in ev.params));
          assert.ok(!('message' in ev.params));
        }
      } finally {
        h.restoreGlobals();
      }
    }],

    ['13. Stale draft invalidation when user clears message after draft & switches service', () => {
      const h = createHarness({
        lang: 'en',
        search: '?service=environmental-monitoring&intent=quote',
      });
      try {
        h.fillValidContacts('en');
        h.editMessage(h.message.value + ' 2 stack stations');
        h.submit();
        assert.equal(h.draftActionsEl.hidden, false);
        assert.equal(h.copyBtn.disabled, false);

        // User clears message -> invalidates active draft immediately
        h.editMessage('');
        assert.equal(h.draftActionsEl.hidden, true);
        assert.equal(h.copyBtn.disabled, true);
        assert.equal(h.gmailLink.href, SAFE_GMAIL_URL);
        assert.equal(h.mailtoLink.href, SAFE_MAILTO_URL);
        assert.equal(h.manualCopyTextarea.value, '');

        // Switching service afterward must NOT resurrect stale draft or overwrite cleared message
        h.selectService('Industrial Electrical Engineering');
        assert.equal(h.message.value, '');
        assert.equal(h.draftActionsEl.hidden, true);
        assert.equal(h.gmailLink.href, SAFE_GMAIL_URL);
      } finally {
        h.restoreGlobals();
      }
    }],

    ['14. Stale async clipboard completion discarded after service change', async () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=environmental-monitoring&intent=quote',
      });
      try {
        let resolveClip!: () => void;
        h.setClipboardHandler(
          () =>
            new Promise<void>((resolve) => {
              resolveClip = resolve;
            })
        );
        h.fillValidContacts('vi');
        h.editMessage(h.message.value + ' 1 trạm khí thải');
        h.submit();

        const pendingCopy = h.clickCopy();
        assert.equal(h.clipboardCalls.length, 1);

        // Mutate service while clipboard promise is still in flight
        h.selectService('Industrial Electrical Engineering', { fireInputFirst: true });

        resolveClip();
        await pendingCopy;

        // Stale completion must NOT show "copied" status for outdated draft
        assert.equal(h.copyStatusEl.hidden, true);
        assert.equal(h.copyStatusEl.textContent, '');
        // Updated active draft reflects new service while keeping user's edited message
        assert.ok(
          decodeURIComponent(h.gmailLink.href).includes(
            RFQ_SERVICE_DISPLAY_LABELS['Industrial Electrical Engineering'].vi
          )
        );
      } finally {
        h.restoreGlobals();
      }
    }],

    ['15. Calling initContactForm() again does not duplicate listeners', () => {
      const h = createHarness({
        lang: 'vi',
        search: '?service=environmental-monitoring&intent=quote',
        trackAnalytics: true,
      });
      try {
        const beforeCount = h.form.listeners.length;
        initContactForm('vi');
        assert.equal(h.form.listeners.length, beforeCount);
        h.selectService('Commissioning & Troubleshooting', { fireInputFirst: true });
        const interests = h.emittedEvents.filter((e) => e.name === 'service_interest');
        assert.equal(interests.length, 1);
        assert.equal(interests[0].params.service_category, 'commissioning_troubleshooting');
      } finally {
        h.restoreGlobals();
      }
    }],

    ['16. Normal form access (no query / no intent) never auto-fills templates', () => {
      for (const search of ['', '?service=environmental-monitoring']) {
        const h = createHarness({ lang: 'en', search });
        try {
          assert.equal(h.message.value, '');
          h.selectService('Industrial Electrical Engineering', { fireInputFirst: true });
          assert.equal(h.message.value, '');
          h.selectService('Instrumentation & Control', { fireInputFirst: true });
          assert.equal(h.message.value, '');
        } finally {
          h.restoreGlobals();
        }
      }
    }],

    ['17. Browser-restored service mismatch blocks wrong URL message template (18 cases)', () => {
      const restoredServices = [
        'Industrial Electrical Engineering',
        'Electrical Panel Design',
        'Environmental Monitoring (CEMS/WQMS)',
      ] as const;
      const urlServiceValue = ALLOWED_RFQ_SERVICE_MAP['environmental-monitoring'];
      let checked = 0;

      for (const lang of ALL_LANGS) {
        for (const intent of ALL_INTENTS) {
          const urlTemplate = RFQ_SERVICE_PREFILL_TEMPLATES['environmental-monitoring'][intent][lang];
          for (const initialService of restoredServices) {
            const h = createHarness({
              lang,
              search: `?service=environmental-monitoring&intent=${intent}`,
              initialService,
              initialMessage: '',
            });
            try {
              // Preserves restored service selection in all cases
              assert.equal(h.service.value, initialService);

              if (initialService === urlServiceValue) {
                // Matching restored service MUST still prefill the URL template
                assert.equal(h.message.value, urlTemplate);
              } else {
                // Mismatched restored service MUST NOT inject CEMS/WQMS template
                assert.equal(h.message.value, '');
                assert.ok(!h.message.value.includes('CEMS') && !h.message.value.includes('WQMS'));

                // Draft generated with user-entered message must not leak URL template into Gmail/Mailto
                h.fillValidContacts(lang);
                const userNote =
                  lang === 'vi'
                    ? 'Cần kiểm tra tủ phân phối LV khu vực nhà xưởng số 2.'
                    : 'Need LV distribution panel review for Plant Area 2.';
                h.editMessage(userNote);
                h.submit();

                assert.equal(h.draftActionsEl.hidden, false);
                assert.notEqual(h.gmailLink.href, SAFE_GMAIL_URL);
                assert.notEqual(h.mailtoLink.href, SAFE_MAILTO_URL);

                const gmailDecoded = decodeURIComponent(h.gmailLink.href);
                const mailtoDecoded = decodeURIComponent(h.mailtoLink.href);
                for (const draftText of [gmailDecoded, mailtoDecoded]) {
                  assert.ok(draftText.includes(RFQ_SERVICE_DISPLAY_LABELS[initialService][lang]));
                  assert.ok(draftText.includes(userNote));
                  assert.ok(!draftText.includes(urlTemplate));
                  assert.ok(!/CEMS|WQMS/i.test(draftText));
                }
              }
              checked += 1;
            } finally {
              h.restoreGlobals();
            }
          }
        }
      }
      assert.equal(checked, 18);
    }],
  ];

  let passed = 0;
  for (const [name, fn] of results) {
    try {
      await runTest(name, fn);
      passed += 1;
    } catch (err) {
      console.error(`FAIL: ${name}`);
      console.error(err);
      process.exitCode = 1;
    }
  }
  console.log(`RFQ template sync checks: ${passed}/${results.length} passed.`);
}

void main();
