import React from 'react';
import type { Lang, ServicePageData } from '../../services/types';

interface ServiceDeliverablesProps {
  service: ServicePageData;
  lang: Lang;
}

export function ServiceDeliverables({ service, lang }: ServiceDeliverablesProps) {
  const { deliverables, sample } = service;
  return (
    <>
      <section
        id="deliverables"
        className="bg-white border-b border-slate-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
              {deliverables.heading[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {deliverables.intro[lang]}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-md border border-slate-200 bg-white">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#101B1A] text-[#F5F8F7]">
                  <th scope="col" className="px-4 py-3.5 font-semibold w-[22%]">
                    {deliverables.columns.deliverable[lang]}
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold w-[28%]">
                    {deliverables.columns.input[lang]}
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold w-[32%]">
                    {deliverables.columns.output[lang]}
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold w-[18%]">
                    {deliverables.columns.format[lang]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {deliverables.rows.map((row, idx) => (
                  <tr
                    key={row.deliverable.en}
                    className={idx % 2 === 1 ? 'bg-[#F9FBFA]' : 'bg-white'}
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-semibold text-[#101B1A] align-top"
                    >
                      {row.deliverable[lang]}
                    </th>
                    <td className="px-4 py-3.5 text-slate-600 align-top leading-relaxed">
                      {row.input[lang]}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 align-top leading-relaxed">
                      {row.output[lang]}
                    </td>
                    <td className="px-4 py-3.5 svc-mono text-xs font-medium text-[#124E40] align-top whitespace-nowrap">
                      {row.format}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            {deliverables.formatNote[lang]}
          </p>
        </div>
      </section>

      <section
        id="sample-document"
        className="bg-[#F5F8F7] border-b border-slate-200 py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
                {sample.heading[lang]}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {sample.intro[lang]}
              </p>
            </div>
            <a
              href={`/${lang}/?service=${service.slug}&intent=sample#contact`}
              className="svc-interactive self-start md:self-auto inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 rounded-md border border-[#124E40] text-sm font-semibold text-[#124E40] hover:bg-[#124E40] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F65]"
            >
              {sample.ctaLabel[lang]}
            </a>
          </div>

          <div className="mt-8 rounded-md border border-slate-300 bg-white overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 sm:px-5 py-3 bg-[#EDF2F0] border-b border-slate-300">
              <p className="svc-mono text-xs font-bold tracking-wide text-[#101B1A]">
                {sample.docTitle[lang]}
              </p>
              <p className="text-xs font-medium text-slate-600">
                {sample.disclaimer[lang]}
              </p>
            </div>

            <p className="md:hidden print:hidden px-4 py-2 bg-[#F9FBFA] border-b border-slate-200 text-xs font-medium text-[#2F7D62] flex items-center gap-1.5">
              <svg
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="shrink-0"
              >
                <path d="M5 4L2 8l3 4" />
                <path d="M11 4l3 4-3 4" />
                <line x1="2.5" y1="8" x2="13.5" y2="8" />
              </svg>
              <span>
                {lang === 'vi'
                  ? 'Vuốt ngang để xem đầy đủ bảng dữ liệu'
                  : 'Swipe horizontally to view the full table'}
              </span>
            </p>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F9FBFA] text-[#124E40]">
                    {sample.columns.map((col) => (
                      <th
                        key={col}
                        scope="col"
                        className="px-4 sm:px-5 py-3 svc-mono text-xs font-semibold"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {sample.rows.map((row) => (
                    <tr key={row.tagNo}>
                      <td className="px-4 sm:px-5 py-3 svc-mono font-semibold text-[#101B1A] whitespace-nowrap">
                        {row.tagNo}
                      </td>
                      <td className="px-4 sm:px-5 py-3 text-slate-700 whitespace-nowrap">
                        {row.instrumentType}
                      </td>
                      <td className="px-4 sm:px-5 py-3 text-slate-700 whitespace-nowrap">
                        {row.service}
                      </td>
                      <td className="px-4 sm:px-5 py-3 svc-mono text-xs text-slate-700 whitespace-nowrap">
                        {row.signal}
                      </td>
                      <td className="px-4 sm:px-5 py-3 svc-mono text-xs font-semibold text-[#087F65] whitespace-nowrap">
                        {row.system}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-4 sm:px-5 py-2.5 bg-[#F9FBFA] border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>{sample.disclaimer[lang]}</span>
              <span className="svc-mono">REV A · SAMPLE FORMAT</span>
            </div>
          </div>

          {sample.metrics && sample.metrics.length > 0 && (
            <dl className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {sample.metrics.map((metric) => (
                <div
                  key={metric.label.en}
                  className="rounded-md border border-slate-200 bg-white px-4 py-3"
                >
                  <dt className="text-[11px] font-medium text-slate-500">
                    {metric.label[lang]}
                  </dt>
                  <dd className="mt-1 svc-mono text-sm font-bold text-[#101B1A]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {sample.relationChain && sample.relationChain.length > 0 && (
            <div className="mt-6 rounded-md border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold tracking-wide text-[#124E40]">
                {lang === 'vi'
                  ? 'Chuỗi liên kết tài liệu kỹ thuật minh họa'
                  : 'Illustrative Engineering Document Relationship Chain'}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#101B1A] svc-mono">
                {sample.relationChain.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span>{step}</span>
                    {idx < sample.relationChain!.length - 1 && (
                      <span aria-hidden="true" className="text-[#087F65]">
                        &rarr;
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
              {sample.relationNote && (
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {sample.relationNote[lang]}
                </p>
              )}
            </div>
          )}

          {sample.explanationItems && sample.explanationItems[lang].length > 0 && (
            <div className="mt-6 rounded-md border border-slate-200 bg-white p-5">
              {sample.explanationHeading && (
                <h3 className="text-sm font-bold text-[#101B1A]">
                  {sample.explanationHeading[lang]}
                </h3>
              )}
              <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm leading-relaxed text-slate-700">
                {sample.explanationItems[lang].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] h-1 w-1 shrink-0 bg-[#124E40]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(service.slug === 'instrumentation-control' ||
            service.slug === 'engineering-outsourcing') && (
            <div
              className="mt-6 rounded-md border border-[#DCE6E2] border-l-4 border-l-[#2F7D62] bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              data-service-portfolio-cta={service.slug}
            >
              <p className="text-sm leading-relaxed text-[#202B29] max-w-2xl">
                {lang === 'vi'
                  ? 'Tham khảo cấu trúc hồ sơ và cách đối chiếu dữ liệu giữa các tài liệu I&C liên quan.'
                  : 'Explore sample deliverables and see how related I&C engineering records are reconciled.'}
              </p>
              <a
                href={`/${lang}/engineering-samples/#sample-documents`}
                className="svc-interactive self-start sm:self-auto inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 rounded-md bg-[#0F2420] text-sm font-semibold text-white hover:bg-[#2F7D62] transition-colors max-w-full whitespace-normal text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F65]"
              >
                {lang === 'vi'
                  ? 'Xem bộ hồ sơ kỹ thuật mẫu →'
                  : 'Explore Engineering Document Samples →'}
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
