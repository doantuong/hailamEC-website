import React from 'react';
import type { SampleLanguage } from '../../engineering-samples/types';

export interface SampleCommercialCtaProps {
  readonly lang: SampleLanguage;
}

export interface CommercialCardSpec {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly scope: readonly string[];
  readonly ctaLabel: string;
  readonly href: string;
}

export function getCommercialEngagementCards(lang: SampleLanguage): readonly CommercialCardSpec[] {
  if (lang === 'vi') {
    return [
      {
        id: 'review',
        code: '01',
        title: 'Rà soát hồ sơ kỹ thuật',
        scope: [
          'Rà soát P&ID và Danh mục thiết bị đo (Instrument Index).',
          'Đối chiếu danh mục tín hiệu vào/ra (I/O List Reconciliation).',
          'Lập nhật ký sai lệch hồ sơ kỹ thuật (Discrepancy Register).',
          'Tổng hợp báo cáo rà soát hồ sơ (Engineering Review Summary).',
        ],
        ctaLabel: 'Yêu cầu rà soát hồ sơ',
        href: '/vi/?service=engineering-outsourcing&intent=quote#contact',
      },
      {
        id: 'documentation',
        code: '02',
        title: 'Lập hồ sơ kỹ thuật I&C',
        scope: [
          'Danh mục thiết bị đo (Instrument Index).',
          'Phiếu thông số thiết bị đo (Instrument Datasheets).',
          'Danh mục tín hiệu vào/ra (I/O List).',
          'Sơ đồ vòng đo (Loop Diagram).',
          'Danh mục cáp và bảng đấu nối hộp nối.',
        ],
        ctaLabel: 'Yêu cầu báo giá lập hồ sơ',
        href: '/vi/?service=instrumentation-control&intent=quote#contact',
      },
      {
        id: 'remote',
        code: '03',
        title: 'Hỗ trợ kỹ thuật từ xa',
        scope: [
          'Trích xuất dữ liệu kỹ thuật (Engineering Data Extraction).',
          'Cập nhật bản vẽ kỹ thuật 2D.',
          'Hỗ trợ cập nhật Redline và bản vẽ hoàn công (As-Built).',
          'Điều phối và kiểm soát hồ sơ kỹ thuật.',
        ],
        ctaLabel: 'Trao đổi phạm vi công việc',
        href: '/vi/?service=engineering-outsourcing&intent=consultation#contact',
      },
    ];
  }

  return [
    {
      id: 'review',
      code: '01',
      title: 'Engineering Document Review',
      scope: [
        'P&ID and Instrument Index Review.',
        'I/O List Reconciliation.',
        'Discrepancy Register.',
        'Engineering Review Summary.',
      ],
      ctaLabel: 'Request a Document Review',
      href: '/en/?service=engineering-outsourcing&intent=quote#contact',
    },
    {
      id: 'documentation',
      code: '02',
      title: 'I&C Engineering Documentation',
      scope: [
        'Instrument Index.',
        'Instrument Datasheets.',
        'I/O List.',
        'Loop Diagram.',
        'Cable and Junction Box Schedules.',
      ],
      ctaLabel: 'Request a Documentation Quote',
      href: '/en/?service=instrumentation-control&intent=quote#contact',
    },
    {
      id: 'remote',
      code: '03',
      title: 'Remote Engineering Support',
      scope: [
        'Engineering Data Extraction.',
        '2D Drawing Updates.',
        'Redline and As-Built Support.',
        'Engineering Document Coordination.',
      ],
      ctaLabel: 'Discuss Your Requirements',
      href: '/en/?service=engineering-outsourcing&intent=consultation#contact',
    },
  ];
}

const COMMERCIAL_COPY: Readonly<
  Record<
    SampleLanguage,
    {
      readonly heading: string;
      readonly finalHeading: string;
      readonly finalBody: string;
      readonly finalCta: string;
      readonly finalHref: string;
      readonly privacyNote: string;
    }
  >
> = {
  vi: {
    heading: 'Bạn cần hỗ trợ kỹ thuật cho dự án?',
    finalHeading: 'Bắt đầu từ yêu cầu kỹ thuật của bạn',
    finalBody:
      'Cho chúng tôi biết loại hồ sơ, số lượng bản vẽ, số lượng tag hoặc I/O dự kiến và yêu cầu bàn giao để cùng xác định phạm vi công việc phù hợp.',
    finalCta: 'Gửi yêu cầu báo giá',
    finalHref: '/vi/?service=engineering-outsourcing&intent=quote#contact',
    privacyNote:
      'Bạn có thể bắt đầu bằng thông tin sơ bộ. Vui lòng không gửi tài liệu mật hoặc thông tin truy cập qua biểu mẫu công khai.',
  },
  en: {
    heading: 'How Can We Support Your Engineering Project?',
    finalHeading: 'Start With Your Engineering Requirements',
    finalBody:
      'Share the document types, approximate drawing count, instrument tags or I/O volume, and required deliverables to help us assess your engineering scope.',
    finalCta: 'Request a Quote',
    finalHref: '/en/?service=engineering-outsourcing&intent=quote#contact',
    privacyNote:
      'Preliminary information is sufficient to start a discussion. Please do not submit confidential documents or access credentials through the public form.',
  },
};

export function SampleCommercialCta({
  lang,
}: SampleCommercialCtaProps): React.ReactElement {
  const copy = COMMERCIAL_COPY[lang];
  const cards = getCommercialEngagementCards(lang);

  return (
    <>
      <section
        id="sample-enquiry"
        className="hl-samples-commercial"
        aria-labelledby="hl-samples-commercial-heading"
      >
        <div className="hl-samples-container">
          <header className="hl-samples-section-header">
            <span className="hl-samples-accent-rule" aria-hidden="true" />
            <h2 id="hl-samples-commercial-heading" className="hl-samples-section-heading">
              {copy.heading}
            </h2>
          </header>

          <div className="hl-samples-commercial-grid">
            {cards.map((card) => (
              <article key={card.id} className="hl-samples-eng-card">
                <div className="hl-samples-eng-card-body">
                  <span className="hl-samples-eng-code">{card.code}</span>
                  <h3 className="hl-samples-eng-title">{card.title}</h3>
                  <ul className="hl-samples-eng-list">
                    {card.scope.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="hl-samples-eng-card-foot">
                  <a href={card.href} className="hl-samples-btn hl-samples-btn--outline-dark">
                    <span>{card.ctaLabel}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hl-samples-final-cta" aria-labelledby="hl-samples-final-cta-heading">
        <div className="hl-samples-container">
          <div className="hl-samples-final-inner">
            <div className="hl-samples-final-copy">
              <h2 id="hl-samples-final-cta-heading" className="hl-samples-final-heading">
                {copy.finalHeading}
              </h2>
              <p className="hl-samples-final-body">{copy.finalBody}</p>
              <p className="hl-samples-final-privacy">{copy.privacyNote}</p>
            </div>

            <div className="hl-samples-final-action">
              <a href={copy.finalHref} className="hl-samples-btn hl-samples-btn--primary">
                <span>{copy.finalCta}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
