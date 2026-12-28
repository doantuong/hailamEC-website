export type AnalyticsLanguage = 'vi' | 'en';

export type AnalyticsEventName =
  | 'rfq_start'
  | 'rfq_validation_success'
  | 'rfq_draft_generated'
  | 'rfq_gmail_click'
  | 'rfq_mailto_click'
  | 'rfq_copy_click'
  | 'contact_phone_click'
  | 'contact_zalo_click'
  | 'contact_whatsapp_click'
  | 'contact_messenger_click'
  | 'contact_email_click'
  | 'service_interest'
  | 'company_profile_click'
  | 'calculator_used'
  | 'technical_article_search'
  | 'language_switch';

export type CanonicalAnalyticsServiceCategory =
  | 'instrumentation_control'
  | 'engineering_outsourcing'
  | 'industrial_automation'
  | 'industrial_electrical'
  | 'environmental_monitoring'
  | 'commissioning_troubleshooting'
  | 'plant_maintenance'
  | 'ei_project_support'
  | 'smart_dashboard'
  | 'other_technical_support'
  | 'general_engineering';

/**
 * Legacy category union preserved for calculator definitions (`src/engineering/formulas.ts`)
 * and Knowledge service mapping (`src/knowledge/service-mapping.ts`).
 */
export type ServiceCategory =
  | 'plc_scada_automation'
  | 'electrical_epc'
  | 'instrumentation_cems'
  | 'engineering_outsourcing_bim'
  | 'plant_maintenance'
  | 'automation_diagnostics'
  | 'smart_dashboard'
  | 'other_technical_support'
  | 'general_engineering';

/**
 * Output category emitted by analytics normalization.
 * Uses canonical categories for all known slugs and RFQ option values, and retains
 * `instrumentation_cems` solely when an ambiguous legacy identifier lacks a specific slug.
 */
export type AnalyticsServiceCategory = CanonicalAnalyticsServiceCategory | 'instrumentation_cems';

export type ContactChannel = 'phone' | 'zalo' | 'whatsapp' | 'messenger' | 'email';

export type CalculatorType =
  | 'voltage_drop'
  | 'plc_analog_scaling'
  | 'motor_rated_current'
  | 'plc_io_estimation'
  | 'loop_4_20ma_scaling';

export type ConsentChoice = 'granted' | 'denied' | null;

export interface AnalyticsEventParams {
  page_language?: AnalyticsLanguage;
  page_path?: string;
  page_location?: string;
  service_category?: ServiceCategory | string;
  contact_channel?: ContactChannel;
  calculator_type?: CalculatorType;
  search_result_count?: number;
}

export interface AnalyticsInitOptions {
  measurementId?: string;
  requireExplicitConsent?: boolean;
  deferScriptLoad?: boolean;
}

export interface AnalyticsStatus {
  enabled: boolean;
  initialized: boolean;
  consentGranted: boolean;
  consentChoice: ConsentChoice;
  browserOptOutActive: boolean;
  requireExplicitConsent: boolean;
  measurementIdConfigured: boolean;
  scriptInjected: boolean;
}

type GtagCommand =
  | ['js', Date]
  | ['consent', 'default' | 'update', Record<string, string | number>]
  | ['config', string, Record<string, unknown>]
  | ['event', AnalyticsEventName | 'page_view', Record<string, string | number | boolean>];

interface WindowWithAnalytics extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: GtagCommand) => void;
  doNotTrack?: string;
}

const CONSENT_STORAGE_KEY = 'hailam_analytics_consent';
const GA4_ID_PATTERN = /^G-[A-Z0-9]{6,20}$/;
const GA4_PLACEHOLDER_PATTERN = /^G-(?:X+|0+|YOUR[_A-Z0-9]*|EXAMPLE[A-Z0-9]*)$/i;
const APPROVED_UTM_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
]);
const SAFE_UTM_VALUE_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/;

const ALLOWED_PARAM_KEYS = new Set<keyof AnalyticsEventParams>([
  'page_language',
  'page_path',
  'page_location',
  'service_category',
  'contact_channel',
  'calculator_type',
  'search_result_count',
]);

const ALLOWED_CONTACT_CHANNELS = new Set<ContactChannel>([
  'phone',
  'zalo',
  'whatsapp',
  'messenger',
  'email',
]);

const ALLOWED_CALCULATOR_TYPES = new Set<CalculatorType>([
  'voltage_drop',
  'plc_analog_scaling',
  'motor_rated_current',
  'plc_io_estimation',
  'loop_4_20ma_scaling',
]);

export const CANONICAL_ANALYTICS_CATEGORIES: ReadonlySet<CanonicalAnalyticsServiceCategory> =
  new Set<CanonicalAnalyticsServiceCategory>([
    'instrumentation_control',
    'engineering_outsourcing',
    'industrial_automation',
    'industrial_electrical',
    'environmental_monitoring',
    'commissioning_troubleshooting',
    'plant_maintenance',
    'ei_project_support',
    'smart_dashboard',
    'other_technical_support',
    'general_engineering',
  ]);

export const ALLOWED_EMITTED_SERVICE_CATEGORIES: ReadonlySet<AnalyticsServiceCategory> =
  new Set<AnalyticsServiceCategory>([
    ...CANONICAL_ANALYTICS_CATEGORIES,
    'instrumentation_cems',
  ]);

/**
 * Authoritative mapping from the 6 public service slugs to canonical analytics categories.
 */
export const PUBLIC_SERVICE_SLUG_MAP: Readonly<Record<string, CanonicalAnalyticsServiceCategory>> = {
  'instrumentation-control': 'instrumentation_control',
  'engineering-outsourcing': 'engineering_outsourcing',
  'industrial-automation': 'industrial_automation',
  'industrial-electrical': 'industrial_electrical',
  'environmental-monitoring': 'environmental_monitoring',
  'commissioning-troubleshooting': 'commissioning_troubleshooting',
};

/**
 * Deterministic identifier lookup map across public slugs, 11 technical RFQ option values,
 * canonical categories, legacy data-label/anchor identifiers, and footer service hrefs.
 * Language-independent and allowlist-backed.
 */
const EXACT_SERVICE_IDENTIFIER_MAP: Readonly<Record<string, AnalyticsServiceCategory>> = {
  // 1. Public service slugs (canonical priority)
  ...PUBLIC_SERVICE_SLUG_MAP,
  // 2. Canonical analytics category passthrough
  instrumentation_control: 'instrumentation_control',
  engineering_outsourcing: 'engineering_outsourcing',
  industrial_automation: 'industrial_automation',
  industrial_electrical: 'industrial_electrical',
  environmental_monitoring: 'environmental_monitoring',
  commissioning_troubleshooting: 'commissioning_troubleshooting',
  plant_maintenance: 'plant_maintenance',
  ei_project_support: 'ei_project_support',
  smart_dashboard: 'smart_dashboard',
  other_technical_support: 'other_technical_support',
  general_engineering: 'general_engineering',
  // 3. All 11 RFQ <select id="rfq-service"> technical option values (identical in VI and EN)
  'Instrumentation & Control': 'instrumentation_control',
  'Global Remote Engineering / BIM': 'engineering_outsourcing',
  'PLC / SCADA Programming': 'industrial_automation',
  'Industrial Electrical Engineering': 'industrial_electrical',
  'Environmental Monitoring (CEMS/WQMS)': 'environmental_monitoring',
  'Commissioning & Troubleshooting': 'commissioning_troubleshooting',
  'Annual Maintenance Contract (AMC)': 'plant_maintenance',
  'Electrical Panel Design': 'industrial_electrical',
  'Emergency System Troubleshooting': 'commissioning_troubleshooting',
  'Turnkey EPC Project': 'ei_project_support',
  'Other Technical Support': 'other_technical_support',
  // 4. Legacy Service card data-label identifiers
  'PLC/SCADA & Automation': 'industrial_automation',
  'Turnkey EPC': 'ei_project_support',
  'I&C and CEMS': 'instrumentation_cems', // ambiguous legacy (I&C + CEMS combined)
  'Remote Engineering / BIM': 'engineering_outsourcing',
  'Industrial Maintenance': 'plant_maintenance',
  'Automation Diagnostics': 'commissioning_troubleshooting',
  // 5. Legacy category identifiers (compatibility)
  plc_scada_automation: 'industrial_automation',
  electrical_epc: 'industrial_electrical',
  instrumentation_cems: 'instrumentation_cems', // ambiguous legacy passthrough
  engineering_outsourcing_bim: 'engineering_outsourcing',
  automation_diagnostics: 'commissioning_troubleshooting',
  // 6. Legacy section anchor targets (with and without '#')
  '#service-epc': 'ei_project_support',
  'service-epc': 'ei_project_support',
  '#service-instrumentation': 'instrumentation_cems',
  'service-instrumentation': 'instrumentation_cems',
  '#smart-dashboard': 'smart_dashboard',
  'smart-dashboard': 'smart_dashboard',
  // 7. Bilingual footer service links
  '/vi/services/instrumentation-control/': 'instrumentation_control',
  '/en/services/instrumentation-control/': 'instrumentation_control',
  '/vi/services/engineering-outsourcing/': 'engineering_outsourcing',
  '/en/services/engineering-outsourcing/': 'engineering_outsourcing',
  '/vi/services/industrial-automation/': 'industrial_automation',
  '/en/services/industrial-automation/': 'industrial_automation',
  '/vi/services/industrial-electrical/': 'industrial_electrical',
  '/en/services/industrial-electrical/': 'industrial_electrical',
  '/vi/services/environmental-monitoring/': 'environmental_monitoring',
  '/en/services/environmental-monitoring/': 'environmental_monitoring',
  '/vi/services/commissioning-troubleshooting/': 'commissioning_troubleshooting',
  '/en/services/commissioning-troubleshooting/': 'commissioning_troubleshooting',
};

const BURST_DEDUP_MS = 800;

let activeMeasurementId = '';
let explicitConsentRequired = true;
let sessionConsentChoice: ConsentChoice = null;
let initialized = false;
let pageViewSent = false;
let scriptScheduled = false;
let scriptInjected = false;
let domListenersBound = false;

const recentEventTimestamps = new Map<string, number>();
const statusListeners = new Set<(status: AnalyticsStatus) => void>();

const DISABLED_SENTINEL_PATTERN = /^(disabled|off|none|false|null|unset)$/i;

export function isValidMeasurementId(rawId: unknown): rawId is string {
  if (typeof rawId !== 'string') return false;
  const trimmed = rawId.trim();
  if (!trimmed || DISABLED_SENTINEL_PATTERN.test(trimmed)) return false;
  if (!GA4_ID_PATTERN.test(trimmed)) return false;
  if (GA4_PLACEHOLDER_PATTERN.test(trimmed)) return false;
  return true;
}

export function getAnalyticsLanguage(): AnalyticsLanguage {
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/en')) {
    return 'en';
  }
  const docLang =
    typeof document !== 'undefined' ? (document.documentElement.lang || '').toLowerCase() : '';
  if (docLang.startsWith('en')) return 'en';
  return 'vi';
}

function getSafePagePath(): string {
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname || '/';
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function buildSanitizedPageLocation(): string {
  if (typeof window === 'undefined') return 'https://hailamec.com/';

  const base = `${window.location.origin}${getSafePagePath()}`;
  if (!window.location.search) return base;

  const cleanParams = new URLSearchParams();
  try {
    const rawParams = new URLSearchParams(window.location.search);
    for (const [rawKey, rawVal] of rawParams.entries()) {
      const key = rawKey.trim().toLowerCase();
      if (!APPROVED_UTM_PARAMS.has(key)) continue;

      const normalizedVal = rawVal.trim().toLowerCase();
      if (!normalizedVal || normalizedVal.includes('@') || /\d{7,}/.test(normalizedVal)) {
        continue;
      }
      if (SAFE_UTM_VALUE_PATTERN.test(normalizedVal)) {
        cleanParams.set(key, normalizedVal);
      }
    }
  } catch {
    return base;
  }

  const query = cleanParams.toString();
  return query ? `${base}?${query}` : base;
}

function getSanitizedReferrer(): string {
  if (typeof document === 'undefined' || !document.referrer) return '';
  try {
    const parsed = new URL(document.referrer);
    return `${parsed.origin}${parsed.pathname || '/'}`;
  } catch {
    return '';
  }
}

export function readStoredConsent(): ConsentChoice {
  if (sessionConsentChoice !== null) {
    return sessionConsentChoice;
  }
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'granted' || val === 'denied') {
      sessionConsentChoice = val;
      return val;
    }
  } catch {
    // Restricted storage access falls back to in-memory sessionConsentChoice
  }
  return null;
}

export function isBrowserOptOutActive(): boolean {
  if (typeof navigator !== 'undefined') {
    const navWithGpc = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (navWithGpc.globalPrivacyControl === true) return true;
    if (navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes') return true;
  }
  if (typeof window !== 'undefined') {
    const win = window as WindowWithAnalytics;
    if (win.doNotTrack === '1') return true;
  }
  return false;
}

export function hasAnalyticsConsent(): boolean {
  if (isBrowserOptOutActive()) {
    return false;
  }

  const choice = readStoredConsent();
  if (choice === 'denied') {
    return false;
  }

  if (explicitConsentRequired) {
    return choice === 'granted';
  }

  return true;
}

function setGaDisableFlag(measurementId: string, disabled: boolean): void {
  if (typeof window === 'undefined' || !measurementId) return;
  const winRecord = window as unknown as Record<string, unknown>;
  winRecord[`ga-disable-${measurementId}`] = disabled;
}

function clearAnalyticsCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  try {
    const rawCookies = document.cookie ? document.cookie.split(';') : [];
    const hostParts = (window.location.hostname || '').split('.').filter(Boolean);
    const domainCandidates: string[] = [''];
    for (let i = 0; i < hostParts.length - 1; i += 1) {
      domainCandidates.push(`.${hostParts.slice(i).join('.')}`);
    }

    for (const entry of rawCookies) {
      const name = entry.split('=')[0]?.trim();
      if (!name) continue;
      if (name === '_ga' || name === '_gid' || name.startsWith('_ga_') || name.startsWith('_gat')) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
        for (const domain of domainCandidates) {
          if (domain) {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; SameSite=Lax`;
          }
        }
      }
    }
  } catch {
    // Ignore restricted cookie environments
  }
}

function notifyStatusListeners(): void {
  const status = getAnalyticsStatus();
  for (const listener of statusListeners) {
    try {
      listener(status);
    } catch {
      // Ignore subscriber errors
    }
  }
}

export function subscribeAnalyticsStatus(listener: (status: AnalyticsStatus) => void): () => void {
  statusListeners.add(listener);
  return () => {
    statusListeners.delete(listener);
  };
}

function ensureGtagStub(): WindowWithAnalytics | null {
  if (typeof window === 'undefined') return null;
  const win = window as WindowWithAnalytics;
  if (!Array.isArray(win.dataLayer)) {
    win.dataLayer = [];
  }
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtagProxy(..._args: GtagCommand) {
      win.dataLayer!.push(arguments);
    };
  }
  return win;
}

function injectGtagScript(measurementId: string): void {
  if (scriptInjected || typeof document === 'undefined') return;
  if (!activeMeasurementId || !hasAnalyticsConsent()) return;

  const head = document.head || document.documentElement;
  if (!head) return;

  if (document.querySelector('script[data-hailam-ga4="true"]')) {
    scriptInjected = true;
    notifyStatusListeners();
    return;
  }

  scriptInjected = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.setAttribute('data-hailam-ga4', 'true');
  script.onerror = () => {
    // Graceful no-op when adblockers or offline rules block third-party analytics
  };
  head.appendChild(script);
  notifyStatusListeners();
}

function scheduleGtagLoad(measurementId: string, deferScriptLoad: boolean): void {
  if (scriptScheduled || scriptInjected) return;
  scriptScheduled = true;

  if (!deferScriptLoad) {
    injectGtagScript(measurementId);
    return;
  }

  const loadTask = () => {
    scriptScheduled = false;
    if (!activeMeasurementId || !hasAnalyticsConsent()) return;
    injectGtagScript(measurementId);
  };

  if (typeof window !== 'undefined') {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(loadTask, { timeout: 1500 });
    } else {
      window.setTimeout(loadTask, 250);
    }
  }
}

function sanitizeSafeStringParam(value: unknown, maxLength = 80): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.replace(/[\r\n\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!trimmed) return undefined;
  // Never emit anything resembling an email address or long digit phone string
  if (trimmed.includes('@') || /\d{7,}/.test(trimmed)) {
    return undefined;
  }
  return trimmed.slice(0, maxLength);
}

export function sanitizeAnalyticsParams(
  rawParams?: Record<string, unknown>
): Record<string, string | number | boolean> {
  const safeLocation = buildSanitizedPageLocation();
  const clean: Record<string, string | number | boolean> = {
    page_language: getAnalyticsLanguage(),
    page_path: getSafePagePath(),
    page_location: safeLocation,
  };

  if (!rawParams || typeof rawParams !== 'object') {
    return clean;
  }

  for (const [key, rawValue] of Object.entries(rawParams)) {
    if (!ALLOWED_PARAM_KEYS.has(key as keyof AnalyticsEventParams)) {
      continue;
    }

    if (key === 'page_language') {
      if (rawValue === 'vi' || rawValue === 'en') {
        clean.page_language = rawValue;
      }
    } else if (key === 'page_path') {
      if (typeof rawValue === 'string' && rawValue.startsWith('/')) {
        clean.page_path = rawValue.split('?')[0].split('#')[0].slice(0, 120) || '/';
      }
    } else if (key === 'page_location') {
      clean.page_location = safeLocation;
    } else if (key === 'service_category') {
      if (typeof rawValue === 'string') {
        const candidate = rawValue.trim();
        if (ALLOWED_EMITTED_SERVICE_CATEGORIES.has(candidate as AnalyticsServiceCategory)) {
          clean.service_category = candidate;
        }
      }
    } else if (key === 'contact_channel') {
      if (ALLOWED_CONTACT_CHANNELS.has(rawValue as ContactChannel)) {
        clean.contact_channel = rawValue as ContactChannel;
      }
    } else if (key === 'calculator_type') {
      if (ALLOWED_CALCULATOR_TYPES.has(rawValue as CalculatorType)) {
        clean.calculator_type = rawValue as CalculatorType;
      }
    } else if (key === 'search_result_count') {
      if (typeof rawValue === 'number' && Number.isFinite(rawValue) && rawValue >= 0) {
        clean.search_result_count = Math.floor(rawValue);
      }
    }
  }

  return clean;
}

function bootstrapGtag(deferScriptLoad: boolean): boolean {
  if (!isValidMeasurementId(activeMeasurementId) || !hasAnalyticsConsent()) {
    return false;
  }

  setGaDisableFlag(activeMeasurementId, false);

  const win = ensureGtagStub();
  if (!win || typeof win.gtag !== 'function') {
    return false;
  }

  const safeLocation = buildSanitizedPageLocation();
  const safePath = getSafePagePath();
  const safeReferrer = getSanitizedReferrer();

  if (!initialized) {
    initialized = true;
    win.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
      wait_for_update: 500,
    });
    win.gtag('js', new Date());
    win.gtag('config', activeMeasurementId, {
      send_page_view: false,
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_path: safePath,
      page_location: safeLocation,
      page_referrer: safeReferrer,
    });
  }

  if (!pageViewSent) {
    pageViewSent = true;
    win.gtag('event', 'page_view', {
      page_language: getAnalyticsLanguage(),
      page_path: safePath,
      page_location: safeLocation,
      page_referrer: safeReferrer,
    });
  }

  scheduleGtagLoad(activeMeasurementId, deferScriptLoad);
  notifyStatusListeners();
  return true;
}

export function setAnalyticsConsent(granted: boolean): void {
  sessionConsentChoice = granted ? 'granted' : 'denied';
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, sessionConsentChoice);
    } catch {
      // Restricted storage still honors in-memory sessionConsentChoice
    }
  }

  const win =
    typeof window !== 'undefined' ? (window as WindowWithAnalytics) : null;

  if (!granted) {
    if (activeMeasurementId) {
      setGaDisableFlag(activeMeasurementId, true);
    }
    if (initialized && win && typeof win.gtag === 'function') {
      win.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
    clearAnalyticsCookies();
    notifyStatusListeners();
    return;
  }

  if (isValidMeasurementId(activeMeasurementId) && hasAnalyticsConsent()) {
    const ready = bootstrapGtag(false);
    if (ready && win && typeof win.gtag === 'function') {
      win.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
    }
  }
  notifyStatusListeners();
}

export function normalizeAnalyticsServiceCategory(rawIdentifier: string): AnalyticsServiceCategory {
  if (typeof rawIdentifier !== 'string') return 'general_engineering';
  const key = rawIdentifier.trim();
  if (!key) return 'general_engineering';
  if (Object.hasOwn(EXACT_SERVICE_IDENTIFIER_MAP, key)) {
    return EXACT_SERVICE_IDENTIFIER_MAP[key];
  }
  return 'general_engineering';
}

export function normalizeServiceCategory(rawIdentifier: string): AnalyticsServiceCategory {
  return normalizeAnalyticsServiceCategory(rawIdentifier);
}

/**
 * Resolves the analytics service category for a `.service-card` element using strict priority:
 * 1. Valid `data-service-slug`
 * 2. Valid legacy `data-service-id`
 * 3. Valid legacy `.service-img[data-label]`
 * 4. Valid legacy `serviceCard.id`
 * 5. Safe fallback `'general_engineering'`
 */
export function resolveServiceCardCategory(serviceCard: {
  getAttribute: (name: string) => string | null;
  querySelector?: (selector: string) => { getAttribute: (name: string) => string | null } | null;
  id?: string;
}): AnalyticsServiceCategory {
  const candidates: Array<string | null | undefined> = [
    serviceCard.getAttribute('data-service-slug'),
    serviceCard.getAttribute('data-service-id'),
    serviceCard.querySelector?.('.service-img[data-label]')?.getAttribute('data-label'),
    serviceCard.id,
  ];
  for (const raw of candidates) {
    if (typeof raw !== 'string') continue;
    const key = raw.trim();
    if (key && Object.hasOwn(EXACT_SERVICE_IDENTIFIER_MAP, key)) {
      return EXACT_SERVICE_IDENTIFIER_MAP[key];
    }
  }
  return 'general_engineering';
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: AnalyticsEventParams,
  options?: { beacon?: boolean }
): boolean {
  if (!isValidMeasurementId(activeMeasurementId) || !hasAnalyticsConsent()) {
    return false;
  }

  if (!initialized) {
    if (!bootstrapGtag(true)) {
      return false;
    }
  }

  const sanitized = sanitizeAnalyticsParams(params as Record<string, unknown> | undefined);
  const dedupKey = `${eventName}:${JSON.stringify(sanitized)}`;
  const now = Date.now();
  const prevTs = recentEventTimestamps.get(dedupKey);
  if (prevTs !== undefined && now - prevTs < BURST_DEDUP_MS) {
    return false;
  }
  recentEventTimestamps.set(dedupKey, now);

  if (recentEventTimestamps.size > 100) {
    for (const [k, ts] of recentEventTimestamps.entries()) {
      if (now - ts > BURST_DEDUP_MS * 4) {
        recentEventTimestamps.delete(k);
      }
    }
  }

  const win = typeof window !== 'undefined' ? (window as WindowWithAnalytics) : null;
  if (!win || typeof win.gtag !== 'function') {
    return false;
  }

  const payload: Record<string, string | number | boolean> = { ...sanitized };
  if (options?.beacon) {
    payload.transport_type = 'beacon';
  }

  try {
    win.gtag('event', eventName, payload);
    return true;
  } catch {
    return false;
  }
}

function resolveContactChannel(anchor: HTMLAnchorElement): ContactChannel | null {
  if (anchor.id === 'mailtoFallbackLink' || anchor.id === 'gmailLink') {
    return null;
  }

  const rawHref = (anchor.getAttribute('href') || '').trim();
  const lowerHref = rawHref.toLowerCase();

  if (lowerHref.startsWith('tel:')) return 'phone';
  if (lowerHref.includes('zalo.me/')) return 'zalo';
  if (lowerHref.includes('wa.me/')) return 'whatsapp';
  if (lowerHref.includes('m.me/')) return 'messenger';
  if (lowerHref.startsWith('mailto:') || lowerHref.includes('/cdn-cgi/l/email-protection')) {
    return 'email';
  }

  return null;
}

function bindDomEventTracking(): void {
  if (domListenersBound || typeof document === 'undefined') return;
  domListenersBound = true;

  document.addEventListener('click', (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const anchor = target.closest('a');
    if (!(anchor instanceof HTMLAnchorElement)) return;

    // 1. Language switchers (#lang-vi, #lang-en)
    if (anchor.id === 'lang-vi' || anchor.id === 'lang-en') {
      if (!anchor.classList.contains('active')) {
        const targetLang: AnalyticsLanguage = anchor.id === 'lang-en' ? 'en' : 'vi';
        trackEvent(
          'language_switch',
          { page_language: targetLang, page_path: getSafePagePath() },
          { beacon: true }
        );
      }
      return;
    }

    // 2. Company Profile view / download button
    if (anchor.classList.contains('company-profile-link')) {
      trackEvent('company_profile_click');
      return;
    }

    // 3. Service card CTAs, Dashboard CTA, or Footer Service links
    const serviceCard = anchor.closest('.service-card');
    if (serviceCard && anchor.classList.contains('service-link')) {
      trackEvent('service_interest', {
        service_category: resolveServiceCardCategory(serviceCard),
      });
    } else if (anchor.classList.contains('dashboard-cta-btn')) {
      trackEvent('service_interest', {
        service_category: 'smart_dashboard',
      });
    } else {
      const hrefAttr = (anchor.getAttribute('href') || '').trim();
      if (anchor.closest('footer') && Object.hasOwn(EXACT_SERVICE_IDENTIFIER_MAP, hrefAttr)) {
        trackEvent('service_interest', {
          service_category: EXACT_SERVICE_IDENTIFIER_MAP[hrefAttr],
        });
      }
    }

    // 4. Customer contact channels (tel, zalo, whatsapp, messenger, email)
    const channel = resolveContactChannel(anchor);
    if (channel) {
      trackEvent(`contact_${channel}_click` as AnalyticsEventName, {
        contact_channel: channel,
      });
    }
  });
}

export function getAnalyticsStatus(): AnalyticsStatus {
  const configured = isValidMeasurementId(activeMeasurementId);
  const optOut = isBrowserOptOutActive();
  const consentChoice = readStoredConsent();
  const consentGranted = configured && hasAnalyticsConsent();

  return {
    enabled: configured && consentGranted,
    initialized,
    consentGranted,
    consentChoice,
    browserOptOutActive: optOut,
    requireExplicitConsent: explicitConsentRequired,
    measurementIdConfigured: configured,
    scriptInjected,
  };
}

export function initAnalytics(options: AnalyticsInitOptions = {}): AnalyticsStatus {
  const envId =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_GA4_MEASUREMENT_ID
      : '';
  const envConsent =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_ANALYTICS_REQUIRE_CONSENT
      : undefined;

  if (typeof options.requireExplicitConsent === 'boolean') {
    explicitConsentRequired = options.requireExplicitConsent;
  } else {
    // Explicit consent is REQUIRED by default unless explicitly configured to "false"
    explicitConsentRequired = String(envConsent ?? 'true').toLowerCase() !== 'false';
  }

  const candidateId = (options.measurementId ?? envId ?? '').trim();
  activeMeasurementId = isValidMeasurementId(candidateId) ? candidateId : '';

  if (activeMeasurementId && !hasAnalyticsConsent()) {
    setGaDisableFlag(activeMeasurementId, true);
  }

  bindDomEventTracking();

  if (activeMeasurementId && hasAnalyticsConsent()) {
    bootstrapGtag(options.deferScriptLoad !== false);
  }

  notifyStatusListeners();
  return getAnalyticsStatus();
}
