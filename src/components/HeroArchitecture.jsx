import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers, Cpu, HeartHandshake } from 'lucide-react';
import { SERVICES, PRODUCTS, IMPACT_PILLARS, getSavedCmsContent } from '../data/siteConfig';

const TABS = [
  { id: 'services', label: 'Domains', icon: Layers },
  { id: 'products', label: 'Platforms', icon: Cpu },
  { id: 'impact', label: 'Impact', icon: HeartHandshake },
];

/**
 * Code-crafted interactive overview panel replacing the cropped hero raster image.
 * Built with clean 1px hairlines, monospace indices, and real interactive state.
 */
export default function HeroArchitecture() {
  const [activeTab, setActiveTab] = useState('services');
  const cms = getSavedCmsContent();
  const services = cms?.services || SERVICES;
  const products = cms?.products || PRODUCTS;
  const impactPillars = cms?.impactPillars || IMPACT_PILLARS;

  return (
    <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_1px_2px_rgba(10,22,40,0.04),0_12px_32px_-16px_rgba(10,22,40,0.12)]">
      {/* Top window bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-[#CBD5E1] sm:inline-block" aria-hidden="true" />
          <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-[#CBD5E1] sm:inline-block" aria-hidden="true" />
          <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-[#CBD5E1] sm:inline-block" aria-hidden="true" />
          <span className="truncate font-mono text-[11px] font-medium text-[#64748B] sm:ml-2">
            {cms?.home?.overviewTitle || 'kmunitech.in / overview'}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#15803D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
          ISO 9001:2015
        </span>
      </div>

      {/* Tab switcher */}
      <div
        role="tablist"
        aria-label="KM UniTech Capabilities"
        className="grid grid-cols-3 border-b border-[#E2E8F0] bg-white"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 text-[12.5px] font-medium transition-colors ${
                active
                  ? 'border-[#176B4D] bg-[#EAF4EE] text-[#176B4D]'
                  : 'border-transparent text-[#66756D] hover:bg-[#F4F7F5] hover:text-[#112019]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Panel body */}
      <div className="min-h-[300px] p-4 sm:p-5">
        {activeTab === 'services' && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
                {cms?.home?.overviewDomainsHeading || '03 Engineering Domains'}
              </p>
              <a
                href="#services"
                className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-[#176B4D] hover:text-[#11583F]"
              >
                View details
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0]">
              {SERVICES.map((svc) => (
                <a
                  key={svc.id}
                  href={`#service-${svc.id}`}
                  className="group flex items-center justify-between gap-3 px-3.5 py-2.5 transition-colors hover:bg-[#F8FAFC]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="font-mono text-[11px] font-medium text-[#94A3B8] tabular-nums">
                      {svc.index}
                    </span>
                    <span className="truncate text-[13.5px] font-semibold text-[#112019] group-hover:text-[#176B4D]">
                      {svc.title}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#64748B]">
                    {svc.tag}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-3">
            <div className="mb-1 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
                In-House Software Platforms
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
              >
                All platforms
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[15px] font-bold text-[#0A1628]">
                        {product.name}
                      </h3>
                      <span className="font-mono text-[10.5px] text-[#64748B]">
                        {product.version}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#64748B]">
                      {product.category}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] ${
                      product.statusTone === 'live'
                        ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                        : 'border-[#E2E8F0] bg-white text-[#475569]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        product.statusTone === 'live' ? 'bg-[#16A34A]' : 'bg-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                    {product.status}
                  </span>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.55] text-[#475569]">
                  {product.tagline}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-2.5">
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {product.specs[2].value}
                  </span>
                  {product.external ? (
                    <a
                      href={product.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                    >
                      Visit site
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={product.ctaHref}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                    >
                      Early access
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'impact' && (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
                Profit-Backed Community Pillars
              </p>
              <Link
                to="/social-impact"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
              >
                Read more
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {IMPACT_PILLARS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-[#1D4ED8]">
                      {item.index}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 text-[14px] font-semibold text-[#0A1628]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-[#475569]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom status line */}
      <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono text-[11px] text-[#64748B]">
        <span>MSME — Udyam Registered</span>
        <span>Est. 2025 · India</span>
      </div>
    </div>
  );
}
