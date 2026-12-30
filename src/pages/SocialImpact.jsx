import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { IMPACT_INITIATIVES, IMPACT_PILLARS, SITE, getSavedCmsContent } from '../data/siteConfig';

export default function SocialImpact() {
  const cms = getSavedCmsContent();
  const impactPillars = cms?.impactPillars || IMPACT_PILLARS;
  const impactInitiatives = cms?.impactInitiatives || IMPACT_INITIATIVES;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = impactInitiatives[activeIndex] || impactInitiatives[0];

  useEffect(() => {
    document.title = `Social Impact — ${SITE.name}`;
  }, []);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? IMPACT_INITIATIVES.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === IMPACT_INITIATIVES.length - 1 ? 0 : i + 1));

  return (
    <>
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] bg-eng-grid py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[12px] text-[#64748B]">
            <Link to="/" className="hover:text-[#0A1628]">
              Home
            </Link>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0A1628]">Social Impact</span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1628] sm:text-[44px]">
                Technology paired with direct community contribution
              </h1>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#475569]">
                A substantial portion of KM UniTech operating profits is committed to trust
                contributions, direct resource drives, and practical educational access.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#initiatives"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1E293B]"
                >
                  View Initiatives
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/collaboration#partner-form"
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0A1628] hover:bg-[#F8FAFC]"
                >
                  Collaborate With Us
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
                <img
                  src="/community-empowerment.jpeg"
                  alt="KM UniTech community empowerment initiative"
                  className="h-60 w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8]">
                    Approach 01
                  </p>
                  <h2 className="mt-1.5 text-[15px] font-bold text-[#0A1628]">
                    Community Empowerment
                  </h2>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#475569]">
                    Long-term skill building via workshops, mentorship, and student learning hubs.
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
                <img
                  src="https://www.kmunitech.in/videos/firstimg.jpeg"
                  alt="KM UniTech NGO support initiative"
                  className="h-60 w-full object-cover"
                />
                <div className="p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8]">
                    Approach 02
                  </p>
                  <h2 className="mt-2 text-[16px] font-bold text-[#0A1628]">
                    Direct Support
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                    Hands-on assistance coordinated directly with verified local NGOs and drives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width running strip of Community Empowerment & Direct Support */}
      <section
        aria-label="Community impact gallery"
        className="border-y border-[#DEE7E1] bg-[#F4F7F5] py-8"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="mb-5 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#526059]">
            Community Empowerment &amp; Direct Support
          </p>
        </div>
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee-x gap-4 px-4">
            {[
              { src: '/community-empowerment.jpeg', alt: 'Community Empowerment' },
              { src: 'https://www.kmunitech.in/videos/firstimg.jpeg', alt: 'Direct Support' },
              { src: '/community-empowerment.jpeg', alt: 'Community Empowerment' },
              { src: 'https://www.kmunitech.in/videos/firstimg.jpeg', alt: 'Direct Support' },
              { src: '/community-empowerment.jpeg', alt: 'Community Empowerment' },
              { src: 'https://www.kmunitech.in/videos/firstimg.jpeg', alt: 'Direct Support' },
              { src: '/community-empowerment.jpeg', alt: 'Community Empowerment' },
              { src: 'https://www.kmunitech.in/videos/firstimg.jpeg', alt: 'Direct Support' },
            ].map((img, idx) => (
              <div
                key={idx}
                className="flex h-36 w-60 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#DEE7E1] bg-white p-1.5"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full rounded object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Focus Areas */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="01"
            eyebrow="Focus Areas"
            title="Four pillars guiding every contribution"
          />

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_PILLARS.map((item) => (
              <div key={item.id} className="bg-white p-6">
                <span className="font-mono text-[11.5px] font-semibold text-[#1D4ED8]">
                  {item.index}
                </span>
                <h3 className="mt-3 text-[17px] font-bold text-[#0A1628]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean interactive showcase — zero floating ⌘K overlay clutter! */}
      <section id="initiatives" className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="02"
            eyebrow="Contributions"
            title="Active impact programs"
            description="Browse our three core contribution tracks."
          />

          <div className="mt-10 overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
            {/* Selector tabs */}
            <div
              role="tablist"
              aria-label="Impact programs"
              className="grid grid-cols-1 border-b border-[#E2E8F0] bg-[#F8FAFC] sm:grid-cols-3"
            >
              {IMPACT_INITIATIVES.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-3 border-b-2 px-5 py-4 text-left transition-colors sm:border-r sm:last:border-r-0 ${
                      selected
                        ? 'border-b-[#1D4ED8] bg-white text-[#0A1628]'
                        : 'border-b-transparent text-[#64748B] hover:bg-white/70 hover:text-[#0A1628]'
                    }`}
                  >
                    <span className="font-mono text-[11.5px] font-semibold text-[#1D4ED8]">
                      {item.index}
                    </span>
                    <span className="text-[14px] font-semibold">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8]">
                  {current.index} / 0{IMPACT_INITIATIVES.length} · {current.category}
                </p>
                <h3 className="mt-2.5 text-[28px] font-bold tracking-[-0.025em] text-[#0A1628]">
                  {current.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#475569]">
                  {current.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {current.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-[#334155]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 lg:col-span-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                  How Contributions Work
                </p>
                <dl className="mt-4 space-y-3 border-b border-[#E2E8F0] pb-5 text-[13.5px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#64748B]">Funding Model</dt>
                    <dd className="font-semibold text-[#0A1628]">Profit-share commitment</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#64748B]">Distribution</dt>
                    <dd className="font-semibold text-[#0A1628]">Direct &amp; NGO-led</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#64748B]">Focus Areas</dt>
                    <dd className="font-semibold text-[#0A1628]">4 active pillars</dd>
                  </div>
                </dl>
                <div className="pt-4">
                  <Link
                    to="/contact?topic=impact"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1D4ED8] hover:text-[#1E40AF]"
                  >
                    Partner on an impact drive
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
