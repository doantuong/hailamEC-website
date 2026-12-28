import React from 'react';
import type { Lang, ServicePageData } from '../../services/types';

export function ServiceTechnicalScopeSection({
  service,
  lang,
}: {
  service: ServicePageData;
  lang: Lang;
}) {
  const scope = service.technicalScope;
  if (!scope) return null;
  const isSplit = scope.layout === 'split';

  return (
    <section
      id="technical-scope"
      className="bg-white border-b border-slate-200 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
            {scope.heading[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            {scope.intro[lang]}
          </p>
        </div>

        <div
          className={
            isSplit
              ? 'mt-9 grid grid-cols-1 lg:grid-cols-2 gap-6'
              : 'mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
          }
        >
          {scope.groups.map((grp) => (
            <article
              key={grp.title.en}
              className={
                isSplit
                  ? 'rounded-md border border-slate-300 bg-[#F9FBFA] p-6'
                  : 'rounded-md border border-slate-200 bg-[#F9FBFA] p-5'
              }
            >
              <h3 className="text-base sm:text-lg font-bold leading-snug text-[#101B1A]">
                {grp.title[lang]}
              </h3>
              {grp.subtitle && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#124E40] font-medium">
                  {grp.subtitle[lang]}
                </p>
              )}
              <ul className="mt-4 space-y-2 text-sm leading-snug text-slate-700">
                {grp.items[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.52rem] h-1 w-1 shrink-0 bg-[#087F65]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {scope.note && (
          <p className="mt-5 text-xs leading-relaxed text-slate-500 max-w-4xl">
            {scope.note[lang]}
          </p>
        )}
      </div>
    </section>
  );
}

export function ServiceCustomerInputsSection({
  service,
  lang,
}: {
  service: ServicePageData;
  lang: Lang;
}) {
  const inputs = service.customerInputs;
  if (!inputs) return null;

  return (
    <section
      id="customer-inputs"
      className="bg-white border-b border-slate-200 py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {inputs.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {inputs.intro[lang]}
            </p>
            {inputs.note && (
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                {inputs.note[lang]}
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {inputs.items[lang].map((item, idx) => (
                <li
                  key={idx}
                  className="rounded-md border border-slate-200 bg-[#F9FBFA] px-4 py-3 text-sm leading-snug text-slate-700 flex items-start gap-2.5"
                >
                  <span className="svc-mono text-xs font-bold text-[#087F65] shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceInsightSection({
  service,
  lang,
}: {
  service: ServicePageData;
  lang: Lang;
}) {
  const insight = service.insight;
  if (!insight) return null;
  const ctaHref = `/${lang}/?service=${service.slug}&intent=${insight.ctaIntent || 'consultation'}#contact`;

  return (
    <section
      id="technical-guidance"
      className="bg-[#EDF2F0] border-b border-slate-300 py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-md border border-slate-300 bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            {insight.eyebrow && (
              <p className="text-xs font-semibold tracking-[0.1em] text-[#087F65]">
                {insight.eyebrow[lang]}
              </p>
            )}
            <h2 className="svc-balance mt-2 text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#101B1A]">
              {insight.heading[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600">
              {insight.intro[lang]}
            </p>
            {insight.ctaLabel && (
              <a
                href={ctaHref}
                className="svc-interactive mt-6 inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 rounded-md bg-[#124E40] hover:bg-[#0C382E] text-sm font-semibold text-white transition-colors max-w-full whitespace-normal text-center"
              >
                {insight.ctaLabel[lang]}
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-3 text-sm leading-relaxed text-slate-700">
              {insight.points[lang].map((point, idx) => (
                <li
                  key={idx}
                  className="pb-3 border-b border-slate-200 last:border-b-0 last:pb-0 flex items-start gap-3"
                >
                  <span className="svc-mono text-xs font-bold text-[#124E40] shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {insight.note && (
              <p className="mt-5 pt-4 border-t border-slate-200 text-xs leading-relaxed text-slate-500">
                {insight.note[lang]}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceIndustriesSection({
  service,
  lang,
}: {
  service: ServicePageData;
  lang: Lang;
}) {
  const industries = service.industries;
  if (!industries) return null;

  return (
    <section
      id="industries"
      className="bg-white border-b border-slate-200 py-12 sm:py-14"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
            {industries.heading[lang]}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
            {industries.intro[lang]}
          </p>
        </div>

        <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
          {industries.items[lang].map((item, idx) => (
            <li
              key={idx}
              className="pt-3 border-t border-slate-200 text-sm font-medium text-[#101B1A]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
