import React from 'react';
import type { Lang, ServicePageData } from '../../services/types';

interface ServiceWorkflowProps {
  service: ServicePageData;
  lang: Lang;
}

export function ServiceWorkflow({ service, lang }: ServiceWorkflowProps) {
  const { review, workflow, engagement, whyHailam } = service;
  return (
    <>
      {/* Section 05 — Highlighted Engineering Document Review */}
      <section
        id="document-review"
        className="bg-[#101B1A] svc-grid-surface border-b border-[#55E6C1]/20 py-14 sm:py-16 lg:py-20 text-[#F5F8F7]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#55E6C1]">
                {review.eyebrow[lang]}
              </p>
              <h2 className="svc-balance mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {review.heading[lang]}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
                {review.description[lang]}
              </p>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs leading-relaxed text-slate-300">
                {review.scopeNote[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-md border border-[#55E6C1]/25 bg-[#132220] p-5">
                <h3 className="text-sm font-bold text-[#55E6C1]">
                  {review.checksHeading[lang]}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm leading-snug text-slate-200">
                  {review.checks[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-[#55E6C1]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-white/15 bg-[#132220] p-5">
                <h3 className="text-sm font-bold text-white">
                  {review.outputsHeading[lang]}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm leading-snug text-slate-200">
                  {review.outputs[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 border border-[#55E6C1]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06 — Delivery Workflow */}
      <section
        id="workflow"
        className="bg-white border-b border-slate-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {workflow.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {workflow.intro[lang]}
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {workflow.steps.map((step) => (
              <li
                key={step.number}
                className="rounded-md border border-slate-200 bg-[#F9FBFA] p-4 flex flex-col"
              >
                <span className="svc-mono text-xs font-bold text-[#087F65] pb-2 border-b border-slate-200">
                  {step.number}
                </span>
                <h3 className="mt-3 text-sm font-bold leading-snug text-[#101B1A]">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {step.description[lang]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {service.challenges && (
        <section
          id="challenges"
          className="bg-[#F5F8F7] border-b border-slate-200 py-14 sm:py-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
                {service.challenges.heading[lang]}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {service.challenges.intro[lang]}
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {service.challenges.items.map((item) => (
                <article
                  key={item.title.en}
                  className="rounded-md border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-sm sm:text-base font-bold leading-snug text-[#101B1A]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 07 — Engagement Options */}
      <section
        id="engagement"
        className="bg-[#F5F8F7] border-b border-slate-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {engagement.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {engagement.intro[lang]}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
            {engagement.options.map((opt) => (
              <article
                key={opt.code}
                className="rounded-md border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="svc-mono text-xs font-bold text-[#087F65]">
                    {lang === 'vi' ? `Phương án ${opt.code}` : `Option ${opt.code}`}
                  </p>
                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#101B1A]">
                    {opt.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {opt.description[lang]}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-200 text-xs leading-relaxed text-[#124E40] font-medium">
                  {opt.fit[lang]}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            {engagement.disclaimer[lang]}
          </p>
        </div>
      </section>

      {/* Section 08 — Why Work With HAILAM E&C */}
      <section
        id="why-hailam"
        className="bg-white border-b border-slate-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {whyHailam.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {whyHailam.intro[lang]}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
            {whyHailam.items.map((item) => (
              <div
                key={item.title.en}
                className="pt-4 border-t border-slate-200"
              >
                <h3 className="text-base font-bold leading-snug text-[#101B1A]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
