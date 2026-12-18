import React, { useEffect, useState } from 'react';
import {
  AnalyticsLanguage,
  AnalyticsStatus,
  getAnalyticsStatus,
  setAnalyticsConsent,
  subscribeAnalyticsStatus,
} from '../utils/analytics';

interface ConsentBannerProps {
  lang: AnalyticsLanguage;
}

const COPY = {
  vi: {
    badge: 'Quyền riêng tư',
    heading: 'Tùy chọn phân tích & quyền riêng tư',
    description:
      'HAILAM E&C chỉ thu thập số liệu sử dụng ẩn danh (không quảng cáo, không theo dõi chéo trang, không lưu thông tin liên hệ hay dữ liệu kỹ thuật cá nhân) nếu bạn đồng ý.',
    policyLink: 'Xem chính sách',
    policyHide: 'Thu gọn chính sách',
    policySummary:
      'Biểu mẫu RFQ chỉ tạo bản nháp email trên thiết bị của bạn tới info@hailamec.com và không lưu trên server. Các thông số phân tích chỉ ghi nhận ngôn ngữ, đường dẫn sạch, chiến dịch UTM chuẩn hóa và sự kiện tương tác ẩn danh.',
    accept: 'Chấp nhận',
    decline: 'Từ chối',
    withdraw: 'Rút lại đồng ý',
    close: 'Đóng',
    statusOn: 'Phân tích: Bật',
    statusOff: 'Phân tích: Tắt',
    statusBlocked: 'DNT/GPC: Đã chặn theo trình duyệt',
  },
  en: {
    badge: 'Privacy',
    heading: 'Privacy & Analytics Preferences',
    description:
      'HAILAM E&C collects anonymous service engagement metrics (no ads, no cross-site tracking, and no personal or confidential engineering data) only with your consent.',
    policyLink: 'Privacy summary',
    policyHide: 'Hide summary',
    policySummary:
      'The RFQ form prepares an email draft on your device to info@hailamec.com without storing data on any server. Analytics only records language, clean page path, standardized UTM tags, and anonymous interaction events.',
    accept: 'Accept',
    decline: 'Decline',
    withdraw: 'Withdraw consent',
    close: 'Close',
    statusOn: 'Analytics: On',
    statusOff: 'Analytics: Off',
    statusBlocked: 'Blocked by DNT/GPC',
  },
} as const;

export default function ConsentBanner({ lang }: ConsentBannerProps) {
  const [status, setStatus] = useState<AnalyticsStatus>(() => getAnalyticsStatus());
  const [showPolicy, setShowPolicy] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    setStatus(getAnalyticsStatus());
    return subscribeAnalyticsStatus((nextStatus) => {
      setStatus(nextStatus);
    });
  }, []);

  if (!status.measurementIdConfigured) {
    return null;
  }

  const t = COPY[lang];
  const needsInitialDecision =
    status.requireExplicitConsent &&
    status.consentChoice === null &&
    !status.browserOptOutActive;

  const isDialogOpen = needsInitialDecision || manualOpen;

  const handleAccept = () => {
    setAnalyticsConsent(true);
    setManualOpen(false);
  };

  const handleDeclineOrWithdraw = () => {
    setAnalyticsConsent(false);
    setManualOpen(false);
  };

  return (
    <div id="hailam-consent-container">
      {isDialogOpen && (
        <aside
          id="hailam-consent-banner"
          role="dialog"
          aria-modal="false"
          aria-labelledby="hailam-consent-title"
          className="fixed bottom-20 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-[410px] z-[910] rounded-lg bg-[#101B1A] text-[#F5F8F7] border border-[#55E6C1]/35 shadow-2xl p-4"
        >
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#55E6C1]">
                {t.badge}
              </span>
              <h2 id="hailam-consent-title" className="text-sm font-bold text-[#F5F8F7] m-0">
                {t.heading}
              </h2>
            </div>
            {!needsInitialDecision && (
              <button
                type="button"
                id="hailam-consent-close-btn"
                onClick={() => setManualOpen(false)}
                className="text-xs text-slate-300 hover:text-white px-2 py-1 rounded border border-slate-700"
              >
                {t.close}
              </button>
            )}
          </div>

          <p className="text-xs leading-relaxed text-slate-200 mb-2.5">{t.description}</p>

          {showPolicy && (
            <p
              id="hailam-consent-policy-summary"
              className="text-[11px] leading-relaxed text-slate-300 bg-[#172322] border border-slate-700/80 rounded p-2.5 mb-3"
            >
              {t.policySummary}
            </p>
          )}

          {status.browserOptOutActive && (
            <p className="text-[11px] font-semibold text-[#55E6C1] mb-2">{t.statusBlocked}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              id="hailam-consent-policy-toggle"
              onClick={() => setShowPolicy((prev) => !prev)}
              className="text-xs underline text-[#55E6C1] hover:text-white bg-transparent border-0 p-0 cursor-pointer"
            >
              {showPolicy ? t.policyHide : t.policyLink}
            </button>

            {!status.browserOptOutActive && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="hailam-consent-decline-btn"
                  onClick={handleDeclineOrWithdraw}
                  className="px-3 py-2 min-h-[38px] rounded text-xs font-semibold border border-slate-500 text-[#F5F8F7] bg-[#172322] hover:border-[#55E6C1] cursor-pointer transition-colors"
                >
                  {status.consentChoice === 'granted' ? t.withdraw : t.decline}
                </button>
                <button
                  type="button"
                  id="hailam-consent-accept-btn"
                  onClick={handleAccept}
                  className="px-3.5 py-2 min-h-[38px] rounded text-xs font-semibold bg-[#124E40] hover:bg-[#196654] text-white border border-[#55E6C1]/40 cursor-pointer transition-colors"
                >
                  {t.accept}
                </button>
              </div>
            )}
          </div>
        </aside>
      )}

      {!needsInitialDecision && (
        <button
          type="button"
          id="hailam-consent-manage-btn"
          aria-expanded={manualOpen}
          aria-controls="hailam-consent-banner"
          onClick={() => setManualOpen((prev) => !prev)}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[890] px-3 min-h-[40px] rounded-md bg-[#172322]/95 text-[#F5F8F7] border border-[#55E6C1]/35 shadow-lg text-xs font-medium hover:border-[#55E6C1] cursor-pointer transition-colors"
        >
          {status.browserOptOutActive
            ? t.statusOff
            : status.consentGranted
            ? t.statusOn
            : t.statusOff}
        </button>
      )}
    </div>
  );
}
