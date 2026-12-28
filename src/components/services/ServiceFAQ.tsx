import React from 'react';
import type { CalculatorMeta } from '../../engineering/formulas';
import type { KnowledgeArticle } from '../../knowledge/types';
import type { Lang, ServicePageData } from '../../services/types';

interface ServiceFAQProps {
  service: ServicePageData;
  lang: Lang;
  publishedRelatedArticles: KnowledgeArticle[];
  relatedTools: CalculatorMeta[];
  relatedServices?: ServicePageData[];
}

export function ServiceFAQ({
  service,
  lang,
  publishedRelatedArticles,
  relatedTools,
  relatedServices = [],
}: ServiceFAQProps) {
  const { relatedKnowledge, faq, finalCta } = service;
  const relatedGridClass =
    relatedServices.length === 1
      ? 'grid-cols-1'
      : relatedServices.length === 2 || relatedServices.length === 4
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-3';

  return (
    <>
      {/* Section 09 — Related Engineering Knowledge (publication-aware) */}
      <section
        id="related-knowledge"
        className="bg-[#F5F8F7] border-b border-slate-200 py-14 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
                {relatedKnowledge.heading[lang]}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {relatedKnowledge.intro[lang]}
              </p>
              <a
                href={`/${lang}/knowledge/`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#124E40] hover:text-[#087F65] hover:underline"
              >
                {relatedKnowledge.hubLinkLabel[lang]} &rarr;
              </a>
            </div>

            <div className="lg:col-span-7">
              {publishedRelatedArticles.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {publishedRelatedArticles.map((art) => (
                    <li
                      key={art.slug}
                      className="rounded-md border border-slate-200 bg-white p-4 flex flex-col justify-between"
                    >
                      <a
                        href={`/${lang}/knowledge/${art.slug}/`}
                        className="text-sm font-bold leading-snug text-[#101B1A] hover:text-[#124E40] hover:underline"
                      >
                        {art.title[lang]}
                      </a>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {art.excerpt[lang]}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-md border border-slate-200 bg-white p-5 sm:p-6">
                  <p className="text-sm leading-relaxed text-slate-700">
                    {relatedKnowledge.fallbackLabel[lang]}
                  </p>
                  <p className="mt-4 pt-4 border-t border-slate-200 text-xs leading-relaxed text-slate-600">
                    <strong className="text-[#101B1A]">
                      {lang === 'vi' ? 'Chủ đề liên quan: ' : 'Related topics: '}
                    </strong>
                    {relatedKnowledge.topics[lang].join(' · ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Related Engineering Tools */}
      <section
        id="related-tools"
        className="bg-white border-b border-slate-200 py-14 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {service.relatedTools.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {service.relatedTools.intro[lang]}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedTools.map((tool) => (
              <a
                key={tool.slug}
                href={`/${lang}/tools/${tool.slug}/`}
                className="svc-interactive group rounded-md border border-slate-200 bg-[#F9FBFA] hover:border-[#124E40] hover:bg-white p-5 flex flex-col justify-between transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F65]"
              >
                <div>
                  <h3 className="text-sm font-bold leading-snug text-[#101B1A] group-hover:text-[#124E40]">
                    {tool.title[lang]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {tool.purpose[lang]}
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-[#124E40]">
                  {lang === 'vi' ? 'Mở công cụ' : 'Open calculator'} &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services (reciprocal internal links) */}
      {relatedServices.length > 0 && (
        <section
          id="related-services"
          className="bg-white border-b border-slate-200 py-14 sm:py-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
                {lang === 'vi' ? 'Dịch vụ kỹ thuật liên quan' : 'Related Engineering Services'}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                {lang === 'vi'
                  ? 'Khám phá các dịch vụ kỹ thuật có thể kết hợp với phạm vi công việc của dự án.'
                  : 'Explore complementary engineering services for your project requirements.'}
              </p>
            </div>
            <div className={`mt-8 grid ${relatedGridClass} gap-4 sm:gap-5`}>
              {relatedServices.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/${lang}/${rel.routeBase}/`}
                  className="svc-interactive group rounded-md border border-slate-200 bg-[#F9FBFA] hover:border-[#124E40] hover:bg-white p-5 flex flex-col justify-between transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F65]"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-bold leading-snug text-[#101B1A] group-hover:text-[#124E40]">
                      {rel.shortLabel?.[lang] || rel.breadcrumbLabel[lang]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {rel.summary?.[lang] || rel.seo.description[lang]}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-[#124E40]">
                    {lang === 'vi' ? 'Xem dịch vụ' : 'View service'} &rarr;
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 11 — Frequently Asked Questions */}
      <section
        id="faq"
        className="bg-[#F5F8F7] border-b border-slate-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {faq.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {faq.intro[lang]}
            </p>
          </div>

          <div className="mt-8 divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
            {faq.items.map((item, idx) => (
              <details
                key={idx}
                className="svc-faq-item group"
                open={idx === 0}
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer text-sm sm:text-[15px] font-semibold text-[#101B1A] hover:text-[#124E40] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#087F65]">
                  <span>{item.question[lang]}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="svc-faq-chevron h-4 w-4 shrink-0 text-[#124E40]"
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 max-w-[68ch]">
                  {item.answer[lang]}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12 — Final RFQ Conversion */}
      <section
        id="rfq"
        className="bg-[#124E40] svc-grid-surface py-14 sm:py-16 lg:py-20 text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="svc-balance text-2xl sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight text-white">
            {finalCta.heading[lang]}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#E4F0EC] max-w-2xl mx-auto">
            {finalCta.description[lang]}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`/${lang}/?service=${service.slug}&intent=quote#contact`}
              className="svc-interactive inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-md bg-[#C81010] hover:bg-[#A30E0E] text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]"
            >
              {finalCta.primaryCta[lang]}
            </a>
            <a
              href={`/${lang}/?service=${service.slug}&intent=consultation#contact`}
              className="svc-interactive inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-md border border-[#55E6C1]/60 bg-[#101B1A]/35 hover:bg-[#101B1A]/65 text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]"
            >
              {finalCta.secondaryCta[lang]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
