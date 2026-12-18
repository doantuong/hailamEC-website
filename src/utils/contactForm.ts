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

const STRINGS = {
  vi: {
    defaultLocation: 'Chưa cung cấp',
    safeDefaultSubject: '[RFQ] Yêu cầu kỹ thuật & Báo giá | HAILAM E&C',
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
    },
  },
  en: {
    defaultLocation: 'Not specified',
    safeDefaultSubject: '[RFQ] Engineering Enquiry & Quotation | HAILAM E&C',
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
  const serviceDisplay =
    sanitizeSingleLine(input.serviceLabel) || sanitizeSingleLine(input.serviceValue);
  const message = sanitizeMultiline(input.message);

  const rawSubject = sanitizeSingleLine(`[RFQ] ${serviceDisplay} | ${company} | HAILAM E&C`);
  const safeSubject =
    rawSubject.length > RFQ_SUBJECT_MAX_LENGTH ? t.safeDefaultSubject : rawSubject;
  const subject = safeSubject;

  const body =
    lang === 'en'
      ? [
          'Dear HAI LAM ENGINEERING & CONSTRUCTION Team,',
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

    // 2. Live validation, invalidation, and fresh draft synchronization on edits
    const handleFieldEdit = (event: Event) => {
      emitRfqStart();
      const validation = validateLiveForm();

      const target = event.target;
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

    // 5. Initialize clean baseline fallback state, enable form, hide static fallback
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
