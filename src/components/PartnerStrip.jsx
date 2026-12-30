import React from 'react';
import { PARTNERS, getSavedCmsContent } from '../data/siteConfig';

/**
 * Clean monochrome partner wordmark strip with subtle border tiles.
 * Eliminates broken external CDN logo links.
 */
export default function PartnerStrip() {
  const cms = getSavedCmsContent();
  const partners = cms?.partners || PARTNERS;
  const repeated = [...partners, ...partners];

  return (
    <section
      aria-label="Partner organizations"
      className="border-y border-[#DEE7E1] bg-[#F4F7F5] py-8"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="mb-5 text-center font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#64748B]">
          Collaborating with 8+ growing startups &amp; learning communities
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent"
          aria-hidden="true"
        />
        <div className="animate-marquee-x flex items-center gap-3 px-4">
          {repeated.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="flex shrink-0 items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#F1F5F9] font-mono text-[10.5px] font-semibold text-[#334155]">
                {partner.code}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[13px] font-semibold text-[#0A1628]">
                  {partner.name}
                </span>
                <span className="text-[10.5px] text-[#64748B]">{partner.sector}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
