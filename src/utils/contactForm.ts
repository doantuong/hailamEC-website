import { normalizeServiceCategory, trackEvent } from './analytics';

export type RfqLang = 'vi' | 'en';

export type RfqFieldName =
  | 'name'
  | 'company'
  | 'phone'
  | 'email'
  | 'location'
  | 'service'
  | 'message';

export interface RfqFormInput {
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  serviceValue: string;
  serviceLabel: string;
  message: string;
}

export interface RfqValidationResult {
  valid: boolean;
  errors: Partial<Record<RfqFieldName, string>>;
  sanitized: RfqFormInput;
}

export interface RfqEmailDraft {
  lang: RfqLang;
  recipient: string;
  subject: string;
  safeSubject: string;
  body: string;
  copyText: string;
  mailtoUrl: string;
  gmailUrl: string;
  fullMailtoUrl: string;
  fullGmailUrl: string;
  mailtoUrlLength: number;
  gmailUrlLength: number;
  mailtoTooLong: boolean;
  gmailTooLong: boolean;
  isLongEnquiry: boolean;
}

export const RFQ_RECIPIENT_EMAIL = 'info@hailamec.com';
export const SAFE_MAILTO_URL = `mailto:${RFQ_RECIPIENT_EMAIL}`;
export const SAFE_GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RFQ_RECIPIENT_EMAIL)}`;

/**
 * Conservative URL-length compatibility thresholds (encoded characters) chosen as
 * an implementation safeguard to reduce silent truncation risk across email handlers,
 * while accommodating standard Vietnamese UTF-8 percent-encoded RFQs (e.g., ~1863 chars).
 * Measured separately for mailto and Gmail; not universal protocol limits.
 */
export const RFQ_MAILTO_URL_THRESHOLD = 2000;
export const RFQ_GMAIL_URL_THRESHOLD = 3500;

/**
 * Maximum single-line email subject length before falling back to a concise default
 * subject while preserving all customer-provided fields in the plain-text body.
 */
export const RFQ_SUBJECT_MAX_LENGTH = 180;

export type RfqQueryService =
  | 'engineering-outsourcing'
  | 'instrumentation-control'
  | 'industrial-automation'
  | 'industrial-electrical'
  | 'environmental-monitoring'
  | 'commissioning-troubleshooting';
export type RfqIntent = 'quote' | 'sample' | 'consultation';

export interface RfqQueryPrefill {
  serviceKey: RfqQueryService;
  serviceOptionValue: string;
  intent: RfqIntent | null;
  messageTemplate: string | null;
}

export const ALLOWED_RFQ_SERVICE_MAP: Readonly<Record<RfqQueryService, string>> = {
  'engineering-outsourcing': 'Global Remote Engineering / BIM',
  'instrumentation-control': 'Instrumentation & Control',
  'industrial-automation': 'PLC / SCADA Programming',
  'industrial-electrical': 'Industrial Electrical Engineering',
  'environmental-monitoring': 'Environmental Monitoring (CEMS/WQMS)',
  'commissioning-troubleshooting': 'Commissioning & Troubleshooting',
};

const RFQ_SERVICE_OPTION_TO_KEY: Readonly<Record<string, RfqQueryService>> = Object.entries(
  ALLOWED_RFQ_SERVICE_MAP
).reduce<Record<string, RfqQueryService>>((acc, [key, value]) => {
  acc[value] = key as RfqQueryService;
  return acc;
}, {});

function resolveRfqServiceKeyFromOptionValue(optionValue: string): RfqQueryService | null {
  if (!optionValue) return null;
  return Object.prototype.hasOwnProperty.call(RFQ_SERVICE_OPTION_TO_KEY, optionValue)
    ? RFQ_SERVICE_OPTION_TO_KEY[optionValue]
    : null;
}

interface RfqPrefillApplicationResult {
  changed: boolean;
  prefill: RfqQueryPrefill | null;
  appliedService: boolean;
  appliedMessage: boolean;
}

interface RfqTemplateSyncState {
  activeIntent: RfqIntent | null;
  lastAutoAppliedTemplate: string | null;
  userEditedMessage: boolean;
}

export const RFQ_SERVICE_DISPLAY_LABELS: Readonly<
  Record<string, Readonly<Record<RfqLang, string>>>
> = {
  'Instrumentation & Control': {
    vi: 'Đo lường & Điều khiển (I&C)',
    en: 'Instrumentation & Control',
  },
  'Global Remote Engineering / BIM': {
    vi: 'Dịch vụ kỹ thuật thuê ngoài',
    en: 'Engineering Outsourcing',
  },
  'PLC / SCADA Programming': {
    vi: 'Tự động hóa PLC/HMI/SCADA',
    en: 'Industrial Automation (PLC/HMI/SCADA)',
  },
  'Industrial Electrical Engineering': {
    vi: 'Kỹ thuật điện công nghiệp',
    en: 'Industrial Electrical Engineering',
  },
  'Environmental Monitoring (CEMS/WQMS)': {
    vi: 'Quan trắc môi trường CEMS/WQMS',
    en: 'Environmental Monitoring (CEMS/WQMS)',
  },
  'Commissioning & Troubleshooting': {
    vi: 'Chạy thử & Xử lý sự cố',
    en: 'Commissioning & Troubleshooting',
  },
  'Annual Maintenance Contract (AMC)': {
    vi: 'Bảo trì định kỳ',
    en: 'Periodic Maintenance',
  },
  'Electrical Panel Design': {
    vi: 'Thiết kế tủ điện & tủ điều khiển',
    en: 'Electrical & Control Panel Design',
  },
  'Emergency System Troubleshooting': {
    vi: 'Hỗ trợ xử lý sự cố theo yêu cầu',
    en: 'Technical Troubleshooting Support',
  },
  'Turnkey EPC Project': {
    vi: 'Phối hợp kỹ thuật dự án E&I',
    en: 'E&I Project Engineering Support',
  },
  'Other Technical Support': {
    vi: 'Thiết bị & Yêu cầu kỹ thuật khác',
    en: 'Equipment & Other Technical Enquiries',
  },
};

const ALLOWED_RFQ_INTENTS = new Set<RfqIntent>(['quote', 'sample', 'consultation']);

/**
 * Commercial bilingual RFQ templates for Engineering Outsourcing (Phase 12K.5C.1).
 */
export const RFQ_PREFILL_TEMPLATES: Readonly<
  Record<RfqIntent, Readonly<Record<RfqLang, string>>>
> = {
  quote: {
    vi: [
      'Tôi muốn nhận báo giá gói hồ sơ kỹ thuật thuê ngoài.',
      '',
      '- Loại hồ sơ cần thực hiện:',
      '- Số lượng bản vẽ / tag / I/O:',
      '- Dữ liệu đầu vào hiện có:',
      '- Định dạng bàn giao:',
      '- Thời hạn và số vòng rà soát:',
    ].join('\n'),
    en: [
      'I would like to request a quotation for an engineering outsourcing work package.',
      '',
      '- Required engineering deliverables:',
      '- Estimated drawing / tag / I/O count:',
      '- Available input documents:',
      '- Required delivery format:',
      '- Target schedule and review cycles:',
    ].join('\n'),
  },
  sample: {
    vi: [
      'Tôi muốn tham khảo hồ sơ kỹ thuật thuê ngoài mẫu của Hải Lam E&C.',
      '',
      '- Loại tài liệu quan tâm (Gói hồ sơ kỹ thuật, I/O List, rà soát tài liệu, bảng đối chiếu sai khác):',
      '- Lĩnh vực hoặc ứng dụng:',
      '- Định dạng mong muốn:',
    ].join('\n'),
    en: [
      'I would like to review sample engineering outsourcing documents from Hải Lam E&C.',
      '',
      '- Document type (Engineering document package, I/O List, document review, discrepancy register):',
      '- Industry or application:',
      '- Preferred file format:',
    ].join('\n'),
  },
  consultation: {
    vi: [
      'Tôi muốn trao đổi với Hải Lam E&C về nhu cầu thuê ngoài hồ sơ kỹ thuật.',
      '',
      '- Hệ thống hoặc ứng dụng:',
      '- Vấn đề hiện tại:',
      '- Kết quả mong muốn:',
    ].join('\n'),
    en: [
      'I would like to discuss an engineering outsourcing requirement with Hải Lam E&C.',
      '',
      '- System or application:',
      '- Current issue:',
      '- Desired outcome:',
    ].join('\n'),
  },
};

export const RFQ_SERVICE_PREFILL_TEMPLATES: Readonly<
  Record<RfqQueryService, Readonly<Record<RfqIntent, Readonly<Record<RfqLang, string>>>>>
> = {
  'engineering-outsourcing': RFQ_PREFILL_TEMPLATES,
  'instrumentation-control': {
    quote: {
      vi: [
        'Tôi muốn nhận báo giá dịch vụ kỹ thuật I&C.',
        '',
        '- Hạng mục cần hỗ trợ:',
        '- Loại thiết bị hoặc hệ thống:',
        '- Số lượng tag / I/O dự kiến:',
        '- Hồ sơ hiện có:',
        '- Thời gian mong muốn:',
      ].join('\n'),
      en: [
        'I would like to request a quotation for instrumentation and control engineering.',
        '',
        '- Required scope:',
        '- Equipment or system type:',
        '- Estimated tag / I/O count:',
        '- Available engineering documents:',
        '- Preferred delivery schedule:',
      ].join('\n'),
    },
    sample: {
      vi: [
        'Tôi muốn tham khảo hồ sơ kỹ thuật mẫu của Hải Lam E&C.',
        '',
        '- Loại tài liệu quan tâm (Instrument Index, Datasheet, Loop Diagram):',
        '- Lĩnh vực hoặc ứng dụng:',
        '- Định dạng mong muốn:',
      ].join('\n'),
      en: [
        'I would like to review sample engineering documents from Hải Lam E&C.',
        '',
        '- Document type (Instrument Index, Datasheet, Loop Diagram):',
        '- Industry or application:',
        '- Preferred file format:',
      ].join('\n'),
    },
    consultation: {
      vi: [
        'Tôi muốn trao đổi với Hải Lam E&C về một yêu cầu kỹ thuật I&C.',
        '',
        '- Hệ thống hoặc ứng dụng:',
        '- Vấn đề hiện tại:',
        '- Kết quả mong muốn:',
      ].join('\n'),
      en: [
        'I would like to discuss an instrumentation and control requirement with Hải Lam E&C.',
        '',
        '- System or application:',
        '- Current issue:',
        '- Desired outcome:',
      ].join('\n'),
    },
  },
  'industrial-automation': {
    quote: {
      vi: [
        'Tôi muốn nhận báo giá hỗ trợ kỹ thuật PLC/HMI/SCADA.',
        '',
        '- Hệ thống hoặc thiết bị hiện tại:',
        '- Hãng và model nếu có:',
        '- Phạm vi lập trình hoặc nâng cấp:',
        '- Số lượng I/O hoặc màn hình dự kiến:',
        '- Thời gian mong muốn:',
      ].join('\n'),
      en: [
        'I would like to request a quotation for PLC, HMI or SCADA engineering support.',
        '',
        '- Existing system or equipment:',
        '- Manufacturer and model, if known:',
        '- Programming or upgrade scope:',
        '- Estimated I/O or screen count:',
        '- Preferred schedule:',
      ].join('\n'),
    },
    sample: {
      vi: [
        'Tôi muốn tham khảo tài liệu tự động hóa mẫu của Hải Lam E&C.',
        '',
        '- Loại tài liệu quan tâm (I/O mapping, control narrative, HMI documentation):',
        '- Lĩnh vực hoặc ứng dụng:',
        '- Định dạng mong muốn:',
      ].join('\n'),
      en: [
        'I would like to review sample automation documents from Hải Lam E&C.',
        '',
        '- Document type (I/O mapping, control narrative, HMI documentation):',
        '- Industry or application:',
        '- Preferred file format:',
      ].join('\n'),
    },
    consultation: {
      vi: [
        'Tôi muốn trao đổi với Hải Lam E&C về yêu cầu PLC/HMI/SCADA hoặc nâng cấp hệ thống.',
        '',
        '- Hệ thống hoặc ứng dụng:',
        '- Vấn đề hiện tại:',
        '- Kết quả mong muốn:',
      ].join('\n'),
      en: [
        'I would like to discuss a PLC, HMI or SCADA requirement with Hải Lam E&C.',
        '',
        '- System or application:',
        '- Current issue:',
        '- Desired outcome:',
      ].join('\n'),
    },
  },
  'industrial-electrical': {
    quote: {
      vi: [
        'Tôi muốn nhận báo giá dịch vụ kỹ thuật điện công nghiệp.',
        '',
        '- Loại hồ sơ hoặc tủ điện:',
        '- Danh mục phụ tải / công suất:',
        '- Số lượng tủ hoặc động cơ:',
        '- Yêu cầu kết nối PLC/SCADA:',
        '- Thời gian mong muốn:',
      ].join('\n'),
      en: [
        'I would like to request a quotation for industrial electrical engineering.',
        '',
        '- Required documents or panel type:',
        '- Electrical loads and ratings:',
        '- Number of panels or motors:',
        '- PLC/SCADA interface requirements:',
        '- Preferred delivery schedule:',
      ].join('\n'),
    },
    sample: {
      vi: [
        'Tôi muốn tham khảo hồ sơ điện công nghiệp mẫu của Hải Lam E&C.',
        '',
        '- Loại tài liệu quan tâm (Load List, SLD, MCC–PLC Interface List):',
        '- Lĩnh vực hoặc ứng dụng:',
        '- Định dạng mong muốn:',
      ].join('\n'),
      en: [
        'I would like to review sample electrical engineering documents from Hải Lam E&C.',
        '',
        '- Document type (Load List, SLD, MCC–PLC Interface List):',
        '- Industry or application:',
        '- Preferred file format:',
      ].join('\n'),
    },
    consultation: {
      vi: [
        'Tôi muốn trao đổi với Hải Lam E&C về yêu cầu kỹ thuật điện công nghiệp hoặc tủ điện.',
        '',
        '- Hệ thống hoặc ứng dụng:',
        '- Vấn đề hiện tại:',
        '- Kết quả mong muốn:',
      ].join('\n'),
      en: [
        'I would like to discuss an industrial electrical requirement with Hải Lam E&C.',
        '',
        '- System or application:',
        '- Current issue:',
        '- Desired outcome:',
      ].join('\n'),
    },
  },
  'environmental-monitoring': {
    quote: {
      vi: [
        'Tôi muốn nhận báo giá dịch vụ quan trắc môi trường CEMS/WQMS.',
        '',
        '- Loại trạm và địa điểm:',
        '- Số lượng trạm / chỉ tiêu:',
        '- Thiết bị và Data Logger hiện có:',
        '- Nhu cầu bảo trì, nâng cấp hoặc xử lý sự cố:',
        '- Tần suất hoặc thời gian mong muốn:',
      ].join('\n'),
      en: [
        'I would like to request a quotation for CEMS/WQMS engineering or maintenance services.',
        '',
        '- Station type and location:',
        '- Number of stations and parameters:',
        '- Existing analyzers and data logger:',
        '- Maintenance, upgrade or troubleshooting needs:',
        '- Preferred frequency or schedule:',
      ].join('\n'),
    },
    sample: {
      vi: [
        'Tôi muốn tham khảo tài liệu mẫu CEMS/WQMS của Hải Lam E&C.',
        '',
        '- Loại tài liệu quan tâm (Checklist bảo trì, tài liệu tích hợp Data Logger):',
        '- Lĩnh vực hoặc ứng dụng:',
        '- Định dạng mong muốn:',
      ].join('\n'),
      en: [
        'I would like to review sample CEMS/WQMS documents from Hải Lam E&C.',
        '',
        '- Document type (Maintenance checklist, logger integration documents):',
        '- Industry or application:',
        '- Preferred file format:',
      ].join('\n'),
    },
    consultation: {
      vi: [
        'Tôi muốn trao đổi với Hải Lam E&C về trạm quan trắc môi trường CEMS/WQMS.',
        '',
        '- Hệ thống hoặc ứng dụng:',
        '- Vấn đề hiện tại:',
        '- Kết quả mong muốn:',
      ].join('\n'),
      en: [
        'I would like to discuss a CEMS/WQMS monitoring requirement with Hải Lam E&C.',
        '',
        '- System or application:',
        '- Current issue:',
        '- Desired outcome:',
      ].join('\n'),
    },
  },
  'commissioning-troubleshooting': {
    quote: {
      vi: [
        'Tôi muốn nhận báo giá hỗ trợ chạy thử hoặc xử lý sự cố.',
        '',
        '- Hệ thống hoặc thiết bị:',
        '- Hiện tượng hoặc yêu cầu kiểm tra:',
        '- Mã lỗi nếu có:',
        '- Địa điểm hoặc hình thức hỗ trợ:',
        '- Thời gian mong muốn:',
      ].join('\n'),
      en: [
        'I would like to request a quotation for commissioning or troubleshooting support.',
        '',
        '- System or equipment:',
        '- Reported issue or required checks:',
        '- Error code, if available:',
        '- Site location or preferred support arrangement:',
        '- Preferred schedule:',
      ].join('\n'),
    },
    sample: {
      vi: [
        'Tôi muốn tham khảo biểu mẫu chạy thử & kiểm tra mẫu của Hải Lam E&C.',
        '',
        '- Loại tài liệu quan tâm (Loop Check, checklist kiểm tra, danh mục theo dõi vấn đề):',
        '- Lĩnh vực hoặc ứng dụng:',
        '- Định dạng mong muốn:',
      ].join('\n'),
      en: [
        'I would like to review sample commissioning documents from Hải Lam E&C.',
        '',
        '- Document type (Loop Check, testing checklist, issue register):',
        '- Industry or application:',
        '- Preferred file format:',
      ].join('\n'),
    },
    consultation: {
      vi: [
        'Tôi muốn trao đổi với Hải Lam E&C về nhu cầu chạy thử hoặc xử lý sự cố.',
        '',
        '- Hệ thống hoặc ứng dụng:',
        '- Vấn đề hiện tại:',
        '- Kết quả mong muốn:',
      ].join('\n'),
      en: [
        'I would like to discuss a commissioning or troubleshooting issue with Hải Lam E&C.',
        '',
        '- System or application:',
        '- Current issue:',
        '- Desired outcome:',
      ].join('\n'),
    },
  },
};

const ALL_NORMALIZED_TEMPLATES = new Set<string>(
  Object.values(RFQ_SERVICE_PREFILL_TEMPLATES).flatMap((byIntent) =>
    Object.values(byIntent).flatMap((byLang) => [
      byLang.vi.replace(/\r\n?/g, '\n').trim(),
      byLang.en.replace(/\r\n?/g, '\n').trim(),
    ])
  )
);

export function isUntouchedRfqTemplate(message: string): boolean {
  const normalized = sanitizeMultiline(message);
  if (!normalized) return false;
  return ALL_NORMALIZED_TEMPLATES.has(normalized);
}

/**
 * Strictly parses URL query parameters using URLSearchParams and explicit allowlists.
 * Ignores unrecognized, empty, or duplicated parameters safely.
 */
export function resolveRfqQueryPrefill(
  search: string,
  lang: RfqLang
): RfqQueryPrefill | null {
  if (!search || search === '?') return null;
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(search);
  } catch {
    return null;
  }

  const serviceValues = params.getAll('service').map((v) => v.trim());
  if (serviceValues.length !== 1) return null;
  const rawService = serviceValues[0];
  if (!Object.prototype.hasOwnProperty.call(ALLOWED_RFQ_SERVICE_MAP, rawService)) {
    return null;
  }

  const serviceKey = rawService as RfqQueryService;
  const serviceOptionValue = ALLOWED_RFQ_SERVICE_MAP[serviceKey];

  const intentValues = params.getAll('intent').map((v) => v.trim());
  let intent: RfqIntent | null = null;
  let messageTemplate: string | null = null;
  if (intentValues.length === 1 && ALLOWED_RFQ_INTENTS.has(intentValues[0] as RfqIntent)) {
    intent = intentValues[0] as RfqIntent;
    messageTemplate = RFQ_SERVICE_PREFILL_TEMPLATES[serviceKey][intent][lang];
  }

  return {
    serviceKey,
    serviceOptionValue,
    intent,
    messageTemplate,
  };
}

function applyRfqQueryPrefillInternal(
  form: HTMLFormElement,
  lang: RfqLang,
  search: string
): RfqPrefillApplicationResult {
  if (form.getAttribute('data-rfq-prefill-applied') === 'true') {
    return { changed: false, prefill: null, appliedService: false, appliedMessage: false };
  }
  const prefill = resolveRfqQueryPrefill(search, lang);
  form.setAttribute('data-rfq-prefill-applied', 'true');
  if (!prefill) {
    return { changed: false, prefill: null, appliedService: false, appliedMessage: false };
  }

  let appliedService = false;
  const serviceControl = form.elements.namedItem('service');
  if (serviceControl instanceof HTMLSelectElement && serviceControl.value.trim() === '') {
    const hasOption = Array.from(serviceControl.options).some(
      (opt) => opt.value === prefill.serviceOptionValue
    );
    if (hasOption) {
      serviceControl.value = prefill.serviceOptionValue;
      appliedService = true;
    }
  }

  let appliedMessage = false;
  const messageControl = form.elements.namedItem('message');
  if (
    serviceControl instanceof HTMLSelectElement &&
    serviceControl.value === prefill.serviceOptionValue &&
    prefill.messageTemplate &&
    messageControl instanceof HTMLTextAreaElement &&
    messageControl.value.trim() === ''
  ) {
    messageControl.value = prefill.messageTemplate;
    appliedMessage = true;
  }

  return {
    changed: appliedService || appliedMessage,
    prefill,
    appliedService,
    appliedMessage,
  };
}

/**
 * Idempotently prefills empty RFQ service and message fields from allowlisted query params.
 * Never overwrites visitor-entered or browser-restored values and emits no analytics events.
 */
export function applyRfqQueryPrefill(
  form: HTMLFormElement,
  lang: RfqLang,
  search: string = typeof window !== 'undefined' ? window.location.search : ''
): boolean {
  return applyRfqQueryPrefillInternal(form, lang, search).changed;
}

const STRINGS = {
  vi: {
    defaultLocation: 'Chưa cung cấp',
    safeDefaultSubject: '[RFQ] Yêu cầu kỹ thuật & Báo giá | Hải Lam E&C',
    copyRecipientLabel: 'Người nhận',
    copySubjectLabel: 'Tiêu đề',
    draftReady:
      'Nội dung email đã được chuẩn bị. Yêu cầu chưa được gửi. Vui lòng nhấn Gửi trong ứng dụng email của bạn để hoàn tất.',
    longNotice:
      'Nội dung yêu cầu khá dài. Vui lòng sao chép toàn bộ nội dung và dán vào email trước khi gửi để tránh mất thông tin.',
    copiedSuccess: 'Đã sao chép nội dung yêu cầu.',
    copyFailedManual:
      'Không thể tự động sao chép vào bộ nhớ tạm. Vui lòng chọn toàn bộ nội dung trong ô bên dưới và sao chép thủ công (Ctrl+C / Cmd+C).',
    validation: {
      nameRequired: 'Vui lòng nhập họ và tên.',
      companyRequired: 'Vui lòng nhập tên công ty hoặc đơn vị.',
      phoneRequired: 'Vui lòng nhập số điện thoại liên hệ.',
      phoneInvalid:
        'Số điện thoại không hợp lệ. Vui lòng nhập số điện thoại trong nước hoặc quốc tế (ví dụ: +84 364 518 980 hoặc 0900 000 000).',
      emailRequired: 'Vui lòng nhập địa chỉ email liên hệ.',
      emailInvalid: 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@congty.com).',
      serviceRequired: 'Vui lòng chọn dịch vụ cần tư vấn.',
      messageRequired: 'Vui lòng nhập nội dung yêu cầu kỹ thuật.',
      messageIncompleteTemplate:
        'Vui lòng bổ sung thông tin cụ thể cho yêu cầu kỹ thuật trước khi tạo email.',
    },
  },
  en: {
    defaultLocation: 'Not specified',
    safeDefaultSubject: '[RFQ] Engineering Enquiry & Quotation | Hải Lam E&C',
    copyRecipientLabel: 'To',
    copySubjectLabel: 'Subject',
    draftReady:
      'Your email draft is ready. Your enquiry has not been sent yet. Please click Send in your email application to complete the request.',
    longNotice:
      'Your enquiry is too long for reliable automatic email preparation. Please copy the complete enquiry and paste it into your email before sending.',
    copiedSuccess: 'Enquiry copied to clipboard.',
    copyFailedManual:
      'Automatic clipboard access is unavailable. Please select the full enquiry text below and copy it manually (Ctrl+C / Cmd+C).',
    validation: {
      nameRequired: 'Please enter your full name.',
      companyRequired: 'Please enter your company or organization name.',
      phoneRequired: 'Please enter a contact phone number.',
      phoneInvalid:
        'Please enter a valid domestic or international phone number (e.g., +84 364 518 980 or +61 400 000 000).',
      emailRequired: 'Please enter a contact email address.',
      emailInvalid: 'Please enter a valid email address (e.g., name@company.com).',
      serviceRequired: 'Please select a required service.',
      messageRequired: 'Please enter your technical requirements.',
      messageIncompleteTemplate:
        'Please add specific project details to your enquiry before preparing the email.',
    },
  },
} as const;

/**
 * Strips line breaks and control characters from single-line fields and email headers
 * to prevent header injection while keeping Unicode and technical characters intact.
 */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F-\u009F]+/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

/**
 * Normalizes line breaks and strips non-printable control characters from multiline
 * technical descriptions while preserving legitimate newlines and engineering symbols.
 */
export function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '')
    .trim();
}

/**
 * Validates domestic and international telephone numbers as strings without converting
 * to numeric types, preserving leading zeroes, plus signs, spaces, parentheses, hyphens,
 * and optional extensions.
 */
export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = sanitizeSingleLine(phone);
  if (!cleaned) return false;

  const digitsOnly = cleaned.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 20) {
    return false;
  }

  const plusCount = (cleaned.match(/\+/g) || []).length;
  if (plusCount > 1) {
    return false;
  }

  return /^[(\s]*\+?[(\d][\d\s().\-/]*(?:\s*(?:ext\.?|x|#)\s*\d{1,6})?$/i.test(cleaned);
}

/**
 * Lightweight email validation compatible with native HTML email semantics.
 * Does not reject free email providers or valid international domains.
 */
export function isValidEmailAddress(email: string): boolean {
  const cleaned = sanitizeSingleLine(email);
  if (!cleaned || cleaned.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned);
}

export function validateRfqInput(
  raw: RfqFormInput,
  lang: RfqLang
): RfqValidationResult {
  const t = STRINGS[lang].validation;

  const sanitized: RfqFormInput = {
    name: sanitizeSingleLine(raw.name || ''),
    company: sanitizeSingleLine(raw.company || ''),
    phone: sanitizeSingleLine(raw.phone || ''),
    email: sanitizeSingleLine(raw.email || ''),
    location: sanitizeSingleLine(raw.location || ''),
    serviceValue: sanitizeSingleLine(raw.serviceValue || ''),
    serviceLabel: sanitizeSingleLine(raw.serviceLabel || raw.serviceValue || ''),
    message: sanitizeMultiline(raw.message || ''),
  };

  const errors: Partial<Record<RfqFieldName, string>> = {};

  if (!sanitized.name) {
    errors.name = t.nameRequired;
  }

  if (!sanitized.company) {
    errors.company = t.companyRequired;
  }

  if (!sanitized.phone) {
    errors.phone = t.phoneRequired;
  } else if (!isValidPhoneNumber(sanitized.phone)) {
    errors.phone = t.phoneInvalid;
  }

  if (!sanitized.email) {
    errors.email = t.emailRequired;
  } else if (!isValidEmailAddress(sanitized.email)) {
    errors.email = t.emailInvalid;
  }

  if (!sanitized.serviceValue) {
    errors.service = t.serviceRequired;
  }

  if (!sanitized.message) {
    errors.message = t.messageRequired;
  } else if (isUntouchedRfqTemplate(sanitized.message)) {
    errors.message = t.messageIncompleteTemplate;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

/**
 * Generates the structured plain-text RFQ email subject, body, clipboard text,
 * and properly encoded mailto / Gmail compose URLs from validated input.
 */
export function buildRfqEmailDraft(
  input: RfqFormInput,
  lang: RfqLang,
  mailtoThreshold: number = RFQ_MAILTO_URL_THRESHOLD,
  gmailThreshold: number = RFQ_GMAIL_URL_THRESHOLD
): RfqEmailDraft {
  const t = STRINGS[lang];
  const name = sanitizeSingleLine(input.name);
  const company = sanitizeSingleLine(input.company);
  const phone = sanitizeSingleLine(input.phone);
  const email = sanitizeSingleLine(input.email);
  const location = sanitizeSingleLine(input.location) || t.defaultLocation;
  const rawLabel = sanitizeSingleLine(input.serviceLabel);
  const rawValue = sanitizeSingleLine(input.serviceValue);
  const serviceDisplay =
    (!rawLabel || rawLabel === rawValue) && Object.hasOwn(RFQ_SERVICE_DISPLAY_LABELS, rawValue)
      ? RFQ_SERVICE_DISPLAY_LABELS[rawValue][lang]
      : rawLabel || rawValue;
  const message = sanitizeMultiline(input.message);

  const rawSubject = sanitizeSingleLine(`[RFQ] ${serviceDisplay} | ${company} | Hải Lam E&C`);
  const safeSubject =
    rawSubject.length > RFQ_SUBJECT_MAX_LENGTH ? t.safeDefaultSubject : rawSubject;
  const subject = safeSubject;

  const body =
    lang === 'en'
      ? [
          'Dear Hải Lam Engineering & Construction Team,',
          '',
          'We would like to request technical consultation and a quotation based on the following information.',
          '',
          '1. CONTACT INFORMATION',
          '',
          `Full Name: ${name}`,
          `Company / Organization: ${company}`,
          `Phone Number: ${phone}`,
          `Email: ${email}`,
          '',
          '2. PROJECT INFORMATION',
          '',
          `Project / Plant Location: ${location}`,
          `Required Service: ${serviceDisplay}`,
          '',
          '3. TECHNICAL REQUIREMENTS',
          '',
          message,
          '',
          'Please review our requirements and provide your proposed technical solution and quotation where applicable.',
          '',
          'Best regards,',
          name,
          company,
          phone,
          email,
        ].join('\n')
      : [
          'Kính gửi Hải Lam Engineering & Construction,',
          '',
          'Chúng tôi có nhu cầu tư vấn kỹ thuật và báo giá với thông tin như sau:',
          '',
          '1. THÔNG TIN LIÊN HỆ',
          '',
          `Họ và tên: ${name}`,
          `Công ty / Đơn vị: ${company}`,
          `Số điện thoại: ${phone}`,
          `Email: ${email}`,
          '',
          '2. THÔNG TIN DỰ ÁN',
          '',
          `Địa điểm dự án / Nhà máy: ${location}`,
          `Dịch vụ yêu cầu: ${serviceDisplay}`,
          '',
          '3. NỘI DUNG YÊU CẦU KỸ THUẬT',
          '',
          message,
          '',
          'Kính mong Hải Lam E&C xem xét và phản hồi phương án kỹ thuật cùng báo giá phù hợp.',
          '',
          'Trân trọng,',
          name,
          company,
          phone,
          email,
        ].join('\n');

  const copyText = [
    `${t.copyRecipientLabel}: ${RFQ_RECIPIENT_EMAIL}`,
    `${t.copySubjectLabel}: ${subject}`,
    '',
    body,
  ].join('\n');

  const encodedRecipient = encodeURIComponent(RFQ_RECIPIENT_EMAIL);
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  const fullMailtoUrl = `${SAFE_MAILTO_URL}?subject=${encodedSubject}&body=${encodedBody}`;
  const fullGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedRecipient}&su=${encodedSubject}&body=${encodedBody}`;

  const mailtoUrlLength = fullMailtoUrl.length;
  const gmailUrlLength = fullGmailUrl.length;
  const mailtoTooLong = mailtoUrlLength > mailtoThreshold;
  const gmailTooLong = gmailUrlLength > gmailThreshold;

  const shortMailtoSubject =
    `${SAFE_MAILTO_URL}?subject=${encodedSubject}`.length <= mailtoThreshold
      ? encodedSubject
      : encodeURIComponent(t.safeDefaultSubject);
  const shortGmailSubject =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedRecipient}&su=${encodedSubject}`
      .length <= gmailThreshold
      ? encodedSubject
      : encodeURIComponent(t.safeDefaultSubject);

  const mailtoUrl = mailtoTooLong
    ? `${SAFE_MAILTO_URL}?subject=${shortMailtoSubject}`
    : fullMailtoUrl;
  const gmailUrl = gmailTooLong
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedRecipient}&su=${shortGmailSubject}`
    : fullGmailUrl;

  return {
    lang,
    recipient: RFQ_RECIPIENT_EMAIL,
    subject,
    safeSubject: t.safeDefaultSubject,
    body,
    copyText,
    mailtoUrl,
    gmailUrl,
    fullMailtoUrl,
    fullGmailUrl,
    mailtoUrlLength,
    gmailUrlLength,
    mailtoTooLong,
    gmailTooLong,
    isLongEnquiry: mailtoTooLong || gmailTooLong,
  };
}

/**
 * Reads form values safely via FormData and form.elements.namedItem() to avoid
 * collisions with built-in HTMLFormElement properties (such as `form.name`).
 */
export function readRfqFormInput(form: HTMLFormElement): RfqFormInput {
  const readNamedControlValue = (key: string): string => {
    const control = form.elements.namedItem(key);
    if (
      control instanceof HTMLInputElement ||
      control instanceof HTMLTextAreaElement ||
      control instanceof HTMLSelectElement
    ) {
      return control.value;
    }
    return '';
  };

  let data: FormData | null = null;
  try {
    data = new FormData(form);
  } catch {
    data = null;
  }

  const readField = (key: string): string => {
    if (data) {
      const val = data.get(key);
      if (typeof val === 'string') return val;
    }
    return readNamedControlValue(key);
  };

  const serviceValue = readField('service');
  let serviceLabel = serviceValue;
  const serviceControl = form.elements.namedItem('service');
  if (serviceControl instanceof HTMLSelectElement) {
    const selectedOption = serviceControl.selectedOptions[0];
    if (selectedOption && selectedOption.value !== '') {
      serviceLabel = (selectedOption.textContent || serviceValue).trim();
    } else {
      serviceLabel = '';
    }
  }

  return {
    name: readField('name'),
    company: readField('company'),
    phone: readField('phone'),
    email: readField('email'),
    location: readField('location'),
    serviceValue,
    serviceLabel,
    message: readField('message'),
  };
}

function detectRfqLang(form: HTMLFormElement, explicitLang?: RfqLang): RfqLang {
  if (explicitLang === 'en' || explicitLang === 'vi') {
    return explicitLang;
  }
  const attrLang = form.getAttribute('data-lang');
  if (attrLang === 'en' || attrLang === 'vi') {
    return attrLang;
  }
  const docLang = (document.documentElement.lang || '').toLowerCase();
  if (docLang.startsWith('en')) return 'en';
  if (window.location.pathname.startsWith('/en')) return 'en';
  return 'vi';
}

const VALIDATED_FIELDS: RfqFieldName[] = [
  'name',
  'company',
  'phone',
  'email',
  'service',
  'message',
];

/**
 * Attaches fail-safe, idempotent RFQ validation, structured draft generation,
 * centralized draft invalidation, async clipboard race protection, and fallback
 * handling to `#contactForm`.
 *
 * The interactive form starts hidden and disabled in static HTML while `#rfqStaticFallback`
 * remains visible. The interactive form is enabled and revealed only after all required
 * elements are verified and all event handlers are attached successfully.
 * Safely returns when `#contactForm` does not exist (such as on `tools.html`).
 */
export function initContactForm(explicitLang?: RfqLang): void {
  const form = document.getElementById('contactForm');
  if (!(form instanceof HTMLFormElement)) return;
  if (form.getAttribute('data-rfq-initialized') === 'true') return;

  const staticFallbackEl = document.getElementById('rfqStaticFallback');
  const fieldsetEl = document.getElementById('rfqFieldset');
  const submitBtnEl = document.getElementById('rfqSubmitBtn');
  const statusEl = document.getElementById('rfqStatus');
  const fallbackEl = document.getElementById('emailFallback');
  const draftActionsEl = document.getElementById('rfqDraftActions');
  const gmailLink = document.getElementById('gmailLink');
  const mailtoFallbackLink = document.getElementById('mailtoFallbackLink');
  const copyBtn = document.getElementById('copyEnquiryBtn');
  const copyStatusEl = document.getElementById('rfqCopyStatus');
  const longNoticeEl = document.getElementById('rfqLongNotice');
  const manualCopyPanel = document.getElementById('rfqManualCopyPanel');
  const manualCopyTextarea = document.getElementById('rfqManualCopyText');

  const hasRequiredControls = VALIDATED_FIELDS.every((fieldName) => {
    const item = form.elements.namedItem(fieldName);
    return (
      item instanceof HTMLInputElement ||
      item instanceof HTMLSelectElement ||
      item instanceof HTMLTextAreaElement
    );
  });

  if (
    !hasRequiredControls ||
    !(fieldsetEl instanceof HTMLFieldSetElement) ||
    !(submitBtnEl instanceof HTMLButtonElement) ||
    !statusEl ||
    !fallbackEl ||
    !draftActionsEl ||
    !(gmailLink instanceof HTMLAnchorElement) ||
    !(mailtoFallbackLink instanceof HTMLAnchorElement) ||
    !(copyBtn instanceof HTMLButtonElement) ||
    !copyStatusEl ||
    !longNoticeEl ||
    !manualCopyPanel ||
    !(manualCopyTextarea instanceof HTMLTextAreaElement)
  ) {
    // Keep interactive form disabled/hidden and preserve visible static fallback
    return;
  }

  const listenerController = new AbortController();
  const { signal } = listenerController;

  try {
    const lang = detectRfqLang(form, explicitLang);
    const t = STRINGS[lang];

    let currentDraft: RfqEmailDraft | null = null;
    let hasActiveDraft = false;
    let draftRevision = 0;
    let clipboardOpId = 0;
    let rfqStarted = false;
    let lastTrackedServiceCategory = '';
    const templateState: RfqTemplateSyncState = {
      activeIntent: null,
      lastAutoAppliedTemplate: null,
      userEditedMessage: false,
    };

    const emitRfqStart = (): void => {
      if (rfqStarted) return;
      rfqStarted = true;
      trackEvent('rfq_start', { page_language: lang });
    };

    const getNormalizedFormService = (): string => {
      return normalizeServiceCategory(readRfqFormInput(form).serviceValue);
    };

    const getFieldControl = (
      fieldName: RfqFieldName
    ): HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null => {
      const item = form.elements.namedItem(fieldName);
      if (
        item instanceof HTMLInputElement ||
        item instanceof HTMLSelectElement ||
        item instanceof HTMLTextAreaElement
      ) {
        return item;
      }
      return null;
    };

    const getFieldErrorEl = (fieldName: RfqFieldName): HTMLElement | null => {
      return document.getElementById(`rfq-${fieldName}-error`);
    };

    const setFieldError = (fieldName: RfqFieldName, errorMessage?: string): void => {
      const control = getFieldControl(fieldName);
      const errorEl = getFieldErrorEl(fieldName);

      if (errorMessage) {
        if (control) {
          control.setAttribute('aria-invalid', 'true');
          if (errorEl?.id) {
            control.setAttribute('aria-describedby', errorEl.id);
          }
        }
        if (errorEl) {
          errorEl.textContent = errorMessage;
          errorEl.hidden = false;
        }
      } else {
        if (control) {
          control.removeAttribute('aria-invalid');
          control.removeAttribute('aria-describedby');
        }
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.hidden = true;
        }
      }
    };

    const clearAllFieldErrors = (): void => {
      for (const fieldName of VALIDATED_FIELDS) {
        setFieldError(fieldName, undefined);
      }
    };

    const clearCopyStatus = (): void => {
      copyStatusEl.textContent = '';
      copyStatusEl.hidden = true;
      copyStatusEl.classList.remove('is-success', 'is-warning');
    };

    const showManualCopyArea = (text: string, focusAndSelect: boolean): void => {
      manualCopyTextarea.value = text;
      manualCopyPanel.hidden = false;
      if (focusAndSelect) {
        manualCopyTextarea.focus();
        manualCopyTextarea.select();
      }
    };

    const hideManualCopyArea = (): void => {
      manualCopyPanel.hidden = true;
      manualCopyTextarea.value = '';
    };

    /**
     * Centralized draft invalidation: removes all previous customer data from
     * fallback URLs, manual copy textarea, status regions, and disables/hides
     * draft-specific controls while keeping user form inputs and direct contact
     * channels intact. Also bumps `draftRevision` to cancel any in-flight
     * asynchronous clipboard completion.
     */
    const invalidateRfqDraft = (): void => {
      draftRevision += 1;
      currentDraft = null;
      hasActiveDraft = false;

      hideManualCopyArea();
      clearCopyStatus();

      statusEl.textContent = '';
      statusEl.hidden = true;

      longNoticeEl.textContent = '';
      longNoticeEl.hidden = true;

      gmailLink.href = SAFE_GMAIL_URL;
      gmailLink.setAttribute('aria-disabled', 'true');

      mailtoFallbackLink.href = SAFE_MAILTO_URL;
      mailtoFallbackLink.setAttribute('aria-disabled', 'true');

      copyBtn.disabled = true;
      draftActionsEl.hidden = true;
    };

    /**
     * Single unified validation path used consistently across submit, live edits,
     * Gmail action, mailto action, and Copy Enquiry action.
     */
    const validateLiveForm = (): RfqValidationResult => {
      const raw = readRfqFormInput(form);
      const result = validateRfqInput(raw, lang);

      const emailControl = getFieldControl('email');
      if (
        !result.errors.email &&
        emailControl instanceof HTMLInputElement &&
        emailControl.value.trim() !== '' &&
        emailControl.validity.typeMismatch
      ) {
        result.errors.email = t.validation.emailInvalid;
        result.valid = false;
      }

      return result;
    };

    const applyDraftToFallbackUi = (draft: RfqEmailDraft): void => {
      draftRevision += 1;
      currentDraft = draft;
      hasActiveDraft = true;

      gmailLink.href = draft.gmailUrl;
      gmailLink.removeAttribute('aria-disabled');

      mailtoFallbackLink.href = draft.mailtoUrl;
      mailtoFallbackLink.removeAttribute('aria-disabled');

      copyBtn.disabled = false;
      draftActionsEl.hidden = false;

      if (draft.isLongEnquiry) {
        longNoticeEl.textContent = t.longNotice;
        longNoticeEl.hidden = false;
        showManualCopyArea(draft.copyText, false);
      } else {
        longNoticeEl.textContent = '';
        longNoticeEl.hidden = true;
        if (!manualCopyPanel.hidden) {
          manualCopyTextarea.value = draft.copyText;
        } else {
          hideManualCopyArea();
        }
      }
    };

    const validateAndBuildDraft = (focusFirstInvalid: boolean): RfqEmailDraft | null => {
      const result = validateLiveForm();

      let firstInvalidControl: HTMLElement | null = null;
      for (const fieldName of VALIDATED_FIELDS) {
        const errMsg = result.errors[fieldName];
        setFieldError(fieldName, errMsg);
        if (errMsg && !firstInvalidControl) {
          firstInvalidControl = getFieldControl(fieldName);
        }
      }

      if (!result.valid) {
        invalidateRfqDraft();
        if (focusFirstInvalid && firstInvalidControl) {
          firstInvalidControl.focus();
        }
        return null;
      }

      return buildRfqEmailDraft(result.sanitized, lang);
    };

    const revealFallbackArea = (draft: RfqEmailDraft): void => {
      applyDraftToFallbackUi(draft);
      clearCopyStatus();

      statusEl.textContent = t.draftReady;
      statusEl.hidden = false;

      fallbackEl.hidden = false;
      fallbackEl.style.display = 'block';
    };

    // 1. Form interaction start & submission handler (prevents native GET/POST submission)
    form.addEventListener(
      'focusin',
      () => {
        emitRfqStart();
      },
      { signal }
    );

    form.addEventListener(
      'submit',
      (event: SubmitEvent) => {
        event.preventDefault();
        emitRfqStart();

        const draft = validateAndBuildDraft(true);
        if (!draft) {
          return;
        }

        const serviceCategory = getNormalizedFormService();
        trackEvent('rfq_validation_success', {
          page_language: lang,
          service_category: serviceCategory,
        });
        trackEvent('rfq_draft_generated', {
          page_language: lang,
          service_category: serviceCategory,
        });

        clearAllFieldErrors();
        revealFallbackArea(draft);

        if (!draft.mailtoTooLong) {
          window.location.href = draft.mailtoUrl;
        }
      },
      { signal }
    );

    const messageControlEl = form.elements.namedItem('message');
    const markMessageUserOwned = (): void => {
      templateState.userEditedMessage = true;
      templateState.lastAutoAppliedTemplate = null;
    };

    /**
     * Synchronizes controller-owned message template when `#rfq-service` changes.
     * Strictly refuses to overwrite or clear if the visitor has edited, pasted,
     * cleared, or browser-restored message content. Never dispatches synthetic events.
     */
    const syncManagedTemplateForService = (selectedOptionValue: string): boolean => {
      if (!(messageControlEl instanceof HTMLTextAreaElement)) return false;
      if (templateState.userEditedMessage || templateState.activeIntent === null) {
        return false;
      }

      const expectedManagedValue =
        templateState.lastAutoAppliedTemplate !== null ? templateState.lastAutoAppliedTemplate : '';
      if (messageControlEl.value !== expectedManagedValue) {
        markMessageUserOwned();
        return false;
      }

      const targetServiceKey = resolveRfqServiceKeyFromOptionValue(selectedOptionValue);
      const nextTemplate = targetServiceKey
        ? RFQ_SERVICE_PREFILL_TEMPLATES[targetServiceKey][templateState.activeIntent][lang]
        : '';

      if (messageControlEl.value === nextTemplate) {
        return false;
      }

      messageControlEl.value = nextTemplate;
      templateState.lastAutoAppliedTemplate = nextTemplate || null;
      return true;
    };

    if (messageControlEl instanceof HTMLTextAreaElement) {
      messageControlEl.addEventListener('paste', markMessageUserOwned, { signal });
      messageControlEl.addEventListener('cut', markMessageUserOwned, { signal });
    }

    // 2. Live validation, invalidation, and fresh draft synchronization on edits
    const handleFieldEdit = (event: Event) => {
      emitRfqStart();

      const target = event.target;
      let messageSynced = false;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        const fieldName = target.name as RfqFieldName;
        if (fieldName === 'message') {
          const expectedManagedValue = templateState.lastAutoAppliedTemplate ?? '';
          if (
            event.type === 'input' ||
            (event.type === 'change' && target.value !== expectedManagedValue)
          ) {
            markMessageUserOwned();
          }
        } else if (fieldName === 'service' && (event.type === 'change' || event.type === 'input')) {
          messageSynced = syncManagedTemplateForService(target.value);
        }
      }

      const validation = validateLiveForm();

      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      ) {
        const fieldName = target.name as RfqFieldName;
        if (fieldName === 'service' && event.type === 'change' && target.value.trim() !== '') {
          const category = normalizeServiceCategory(target.value);
          if (category !== lastTrackedServiceCategory) {
            lastTrackedServiceCategory = category;
            trackEvent('service_interest', {
              page_language: lang,
              service_category: category,
            });
          }
        }
        if (VALIDATED_FIELDS.includes(fieldName)) {
          if (!validation.errors[fieldName]) {
            setFieldError(fieldName, undefined);
          } else if (hasActiveDraft || target.getAttribute('aria-invalid') === 'true') {
            setFieldError(fieldName, validation.errors[fieldName]);
          }
        }
        if (messageSynced && messageControlEl instanceof HTMLTextAreaElement) {
          if (!validation.errors.message) {
            setFieldError('message', undefined);
          } else if (hasActiveDraft || messageControlEl.getAttribute('aria-invalid') === 'true') {
            setFieldError('message', validation.errors.message);
          }
        }
      }

      // Bump revision immediately to guard against any in-flight async clipboard op
      draftRevision += 1;
      clearCopyStatus();

      if (!validation.valid) {
        if (hasActiveDraft || currentDraft !== null || !draftActionsEl.hidden) {
          invalidateRfqDraft();
        }
        return;
      }

      if (hasActiveDraft) {
        const updatedDraft = buildRfqEmailDraft(validation.sanitized, lang);
        applyDraftToFallbackUi(updatedDraft);
      }
    };

    form.addEventListener('input', handleFieldEdit, { signal });
    form.addEventListener('change', handleFieldEdit, { signal });

    // 3. Fallback Gmail & Email App handlers (always validate and use fresh data)
    gmailLink.addEventListener(
      'click',
      (event: MouseEvent) => {
        const freshDraft = validateAndBuildDraft(true);
        if (!freshDraft) {
          event.preventDefault();
          return;
        }
        applyDraftToFallbackUi(freshDraft);
        gmailLink.href = freshDraft.gmailUrl;
        trackEvent(
          'rfq_gmail_click',
          {
            page_language: lang,
            service_category: getNormalizedFormService(),
          },
          { beacon: true }
        );
      },
      { signal }
    );

    mailtoFallbackLink.addEventListener(
      'click',
      (event: MouseEvent) => {
        const freshDraft = validateAndBuildDraft(true);
        if (!freshDraft) {
          event.preventDefault();
          return;
        }
        applyDraftToFallbackUi(freshDraft);
        mailtoFallbackLink.href = freshDraft.mailtoUrl;
        trackEvent(
          'rfq_mailto_click',
          {
            page_language: lang,
            service_category: getNormalizedFormService(),
          },
          { beacon: true }
        );
      },
      { signal }
    );

    // 4. Explicit user-triggered Copy Enquiry with async race protection
    copyBtn.addEventListener(
      'click',
      async () => {
        const freshDraft = validateAndBuildDraft(true);
        if (!freshDraft) {
          return;
        }

        applyDraftToFallbackUi(freshDraft);
        trackEvent('rfq_copy_click', {
          page_language: lang,
          service_category: getNormalizedFormService(),
        });
        const draftToCopy = currentDraft || freshDraft;
        const opRevision = draftRevision;
        const currentOpId = ++clipboardOpId;

        let copied = false;
        if (
          typeof navigator !== 'undefined' &&
          navigator.clipboard &&
          typeof navigator.clipboard.writeText === 'function'
        ) {
          try {
            await navigator.clipboard.writeText(draftToCopy.copyText);
            copied = true;
          } catch {
            copied = false;
          }
        }

        // Discard stale clipboard completion if form was edited, invalidated, or superseded
        if (
          opRevision !== draftRevision ||
          currentOpId !== clipboardOpId ||
          !hasActiveDraft ||
          !currentDraft
        ) {
          return;
        }

        if (copied) {
          copyStatusEl.textContent = t.copiedSuccess;
          copyStatusEl.classList.remove('is-warning');
          copyStatusEl.classList.add('is-success');
          copyStatusEl.hidden = false;
        } else {
          showManualCopyArea(draftToCopy.copyText, true);
          copyStatusEl.textContent = t.copyFailedManual;
          copyStatusEl.classList.remove('is-success');
          copyStatusEl.classList.add('is-warning');
          copyStatusEl.hidden = false;
        }
      },
      { signal }
    );

    // 5. Apply allowlisted query-parameter prefill only to empty fields (no analytics events)
    const prefillResult = applyRfqQueryPrefillInternal(
      form,
      lang,
      typeof window !== 'undefined' ? window.location.search : ''
    );
    if (
      prefillResult.appliedMessage &&
      prefillResult.prefill?.intent &&
      prefillResult.prefill.messageTemplate
    ) {
      templateState.activeIntent = prefillResult.prefill.intent;
      templateState.lastAutoAppliedTemplate = prefillResult.prefill.messageTemplate;
      templateState.userEditedMessage = false;
    } else if (messageControlEl instanceof HTMLTextAreaElement && messageControlEl.value !== '') {
      markMessageUserOwned();
    }

    // 6. Initialize clean baseline fallback state, enable form, hide static fallback
    invalidateRfqDraft();
    form.noValidate = true;
    fieldsetEl.disabled = false;
    submitBtnEl.disabled = false;
    form.hidden = false;
    if (staticFallbackEl) {
      staticFallbackEl.hidden = true;
    }

    // Mark initialized ONLY after all handlers and UI activation succeed
    form.setAttribute('data-rfq-initialized', 'true');
  } catch {
    // Clean up any partial listeners and preserve fail-safe static fallback state
    listenerController.abort();
    fieldsetEl.disabled = true;
    submitBtnEl.disabled = true;
    form.hidden = true;
    if (staticFallbackEl) {
      staticFallbackEl.hidden = false;
    }
    form.removeAttribute('data-rfq-initialized');
  }
}
