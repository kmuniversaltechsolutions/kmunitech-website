import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Quote,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import HeroArchitecture from '../components/HeroArchitecture';
import PartnerStrip from '../components/PartnerStrip';
import ServiceIcon from '../components/ServiceIcon';
import {
  METRICS,
  PILLARS,
  SERVICES,
  PRODUCTS,
  IMPACT_PILLARS,
  TESTIMONIALS,
  SITE,
  getSavedCmsContent,
} from '../data/siteConfig';

export default function Home() {
  const { hash } = useLocation();
  const cms = getSavedCmsContent();
  const testimonials = cms?.testimonials || TESTIMONIALS;

  useEffect(() => {
    document.title = `${SITE.name} — ${SITE.tagline}`;
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      }
    }
  }, [hash]);

  return (
    <>
      {/* Hero Section — restrained engineering grid with an editorial hierarchy */}
      <section className="relative overflow-hidden border-b border-[#DEE7E1] bg-[#F7F9F7] bg-eng-grid">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#334155]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
                {cms?.home?.heroBadge || 'ISO 9001:2015 Certified · MSME Startup'}
              </div>

              <h1 className="animate-rise text-[42px] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#112019] sm:text-[58px] lg:text-[64px]">
                {cms?.home?.heroTitle || 'All domain one destination'}
              </h1>

              <p className="animate-rise-delay mt-5 max-w-[530px] text-[17px] leading-[1.68] text-[#405047]">
                {cms?.home?.heroDescription || (
                  <>
                    KM UniTech builds custom software, operates in-house platforms{' '}
                    <strong className="font-semibold text-[#0A1628]">UniVerse</strong> and{' '}
                    <strong className="font-semibold text-[#0A1628]">UniLink</strong>, and
                    reinvests a meaningful share of profits into education and community impact.
                  </>
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={cms?.home?.primaryCtaHref || '/products'}
                  className="inline-flex items-center gap-2 rounded-md bg-[#176B4D] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#11583F]"
                >
                  {cms?.home?.primaryCtaLabel || 'Explore Platforms'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 text-[14px] font-semibold text-[#0A1628] transition-colors hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
                >
                  Contact Team
                </Link>
              </div>

              <dl className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#E2E8F0] pt-6 text-[13px]">
                <div>
                  <dt className="sr-only">Production product</dt>
                  <dd className="flex items-center gap-2 font-medium text-[#334155]">
                    <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                    UniVerse live at universe.kmunitech.in
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Partners</dt>
                  <dd className="flex items-center gap-2 font-medium text-[#334155]">
                    <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                    8+ active startup &amp; community partners
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <HeroArchitecture />
            </div>
          </div>
        </div>
      </section>

      {/* Clean partner strip (zero broken CDN images) */}
      <PartnerStrip />

      {/* Grounded metrics bar — zero contradictions, tabular numbers */}
      <section aria-label="Organization overview" className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] md:grid-cols-4 md:divide-x md:divide-y-0">
            {(cms?.metrics || METRICS).map((metric, index) => (
              <div
                key={metric.label}
                className="surface-hover relative px-3 py-8 odd:pl-0 md:px-7 md:py-10 md:first:pl-0"
              >
                <span className="absolute left-0 top-5 hidden h-5 w-1 rounded-r-full bg-[#176B4D] md:block" aria-hidden="true" />
                <p className="font-mono text-[32px] font-semibold tracking-[-0.03em] text-[#0A1628] tabular-nums sm:text-[36px]">
                  {metric.value}
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#0A1628]">
                  {metric.label}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-[#64748B]">
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services — balanced 3x2 grid (fixes the 4-col orphan slots & mismatched icons!) */}
      <section id="services" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="01"
            eyebrow="Capabilities"
            title={cms?.home?.capabilitiesTitle || 'Three engineering domains, one accountable team'}
            description="Practical delivery across web, mobile, cloud, security, and analytics—aligned with the exact services we list and maintain."
            action={
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
              >
                Discuss a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0] md:grid-cols-2 lg:grid-cols-3">
            {(cms?.services || SERVICES).map((svc) => (
              <article
                key={svc.id}
                id={`service-${svc.id}`}
                className="flex flex-col bg-white p-6 transition-colors hover:bg-[#F8FAFC] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D4ED8]">
                    <ServiceIcon name={svc.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11.5px] font-medium text-[#94A3B8] tabular-nums">
                    {svc.index}
                  </span>
                </div>

                <h3 className="mt-5 text-[17.5px] font-bold tracking-[-0.015em] text-[#0A1628]">
                  {svc.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                  {svc.short}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-[#F1F5F9] pt-4 text-[12.5px] text-[#334155]">
                  {svc.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <Link
                    to={`/contact?service=${svc.id}`}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                  >
                    Inquire
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are — uniform equal-height cards */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader
                index="02"
                eyebrow="Who We Are"
                title="Built for reliability and shared growth"
                description="Founded in July 2025, KM UniTech pairs structured ISO 9001:2015 processes with a hands-on startup culture focused on shipping real work."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0A1628] transition-colors hover:border-[#94A3B8]"
                >
                  About KM UniTech
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {(cms?.pillars || PILLARS).map((pillar, i) => (
                <div
                  key={pillar.label}
                  className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-6"
                >
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8]">
                    0{i + 1} · {pillar.label}
                  </p>
                  <h3 className="mt-3 text-[16.5px] font-bold tracking-[-0.015em] text-[#0A1628]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Preview */}
      <section className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="03"
            eyebrow="In-House Platforms"
            title="Products engineered by our team"
            description="Alongside client work, we build and maintain focused platforms for education and startup collaboration."
            action={
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
              >
                Compare platforms
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(cms?.products || PRODUCTS).map((product) => (
              <div
                key={product.id}
                className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {product.logo && (
                      <img
                        src={product.logo}
                        alt={`${product.name} logo`}
                        className={`${
                          product.id === 'universe' ? 'h-14 w-14' : 'h-11 w-11'
                        } shrink-0 rounded-lg border border-[#E2E8F0] object-cover`}
                      />
                    )}
                    <div>
                      <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                        {product.category}
                      </p>
                      <h3 className="mt-1.5 text-[24px] font-bold tracking-[-0.025em] text-[#0A1628]">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      product.statusTone === 'live'
                        ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]'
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

                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#475569]">
                  {product.description}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-5 sm:grid-cols-3">
                  {product.specs.map((spec) => (
                    <div key={spec.key}>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#64748B]">
                        {spec.key}
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold text-[#0A1628]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto pt-6">
                  {product.external ? (
                    <a
                      href={product.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E293B]"
                    >
                      {product.ctaLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={product.ctaHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0A1628] transition-colors hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
                    >
                      {product.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology With Purpose — properly links to /social-impact! */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                index="04"
                eyebrow="Social Impact"
                title="Commercial work that funds community support"
                description="KM UniTech sets aside a meaningful share of profits toward local trusts, NGO partnerships, and hands-on student programs across four focus areas."
              />
              <Link
                to="/social-impact"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
              >
                Explore Our Impact
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {(cms?.impactPillars || IMPACT_PILLARS).map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-5"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2 text-[16px] font-bold text-[#0A1628]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#475569]">
                    {pillar.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials — static crisp 3-column grid (no dizzying repeated marquee!) */}
      <section className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="05"
            eyebrow="Partner Feedback"
            title="From founders we collaborate with"
            description="Direct words from leaders across our partner communities and student programs."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <Quote className="h-5 w-5 text-[#1D4ED8]" strokeWidth={1.75} aria-hidden="true" />
                <blockquote className="mt-4 text-[14.5px] leading-[1.65] text-[#1E293B]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-[#E2E8F0] pt-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0A1628] font-mono text-[11.5px] font-semibold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#0A1628]">
                      {item.author}
                    </p>
                    <p className="text-[12px] text-[#64748B]">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Clean restrained CTA band */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#CBD5E1] bg-white p-8 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-[24px] font-bold tracking-[-0.025em] text-[#0A1628] sm:text-[28px]">
                Have a build, workshop, or partnership in mind?
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">
                Reach out directly with your scope or timeline. We respond within one business day.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E293B]"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/collaboration"
                className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 text-[14px] font-semibold text-[#0A1628] transition-colors hover:bg-[#F8FAFC]"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
