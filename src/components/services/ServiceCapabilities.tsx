import React from 'react';
import type { Lang, ServicePageData } from '../../services/types';

interface ServiceCapabilitiesProps {
  service: ServicePageData;
  lang: Lang;
}

export function ServiceCapabilities({ service, lang }: ServiceCapabilitiesProps) {
  const { capabilities } = service;
  return (
    <section
      id="capabilities"
      className="bg-[#F5F8F7] svc-grid-light border-b border-slate-200 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="svc-balance text-2xl sm:text-3xl font-bold tracking-tight text-[#101B1A]">
            {capabilities.heading[lang]}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
            {capabilities.intro[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {capabilities.items.map((cap) => (
            <article
              key={cap.number}
              className="rounded-md border border-slate-200 bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <p className="svc-mono text-xs font-semibold text-[#087F65]">
                  {cap.number}
                </p>
                <h3 className="mt-2 text-base font-bold leading-snug text-[#101B1A]">
                  {cap.title[lang]}
                </h3>
                <ul className="mt-3.5 space-y-2 text-[13.5px] leading-snug text-slate-600">
                  {cap.items[lang].map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[0.48rem] h-1 w-1 shrink-0 bg-[#124E40]"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
