import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Handshake, Lightbulb, HeartHandshake, Globe2 } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { PARTNERS, SITE, getSavedCmsContent } from '../data/siteConfig';

const BENEFITS = [
  {
    icon: Handshake,
    title: 'Shared Growth',
    body: 'Co-hosted workshops, technical initiatives, and cross-community referrals with zero bloat.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Innovation',
    body: 'Direct engineering collaboration on prototypes, student platforms, and pilot programs.',
  },
  {
    icon: HeartHandshake,
    title: 'Social Impact Alignment',
    body: 'Every collaboration feeds into measurable learning access and grassroots support.',
  },
  {
    icon: Globe2,
    title: 'Expanding Network',
    body: 'Work alongside startups, academies, and student builder communities across domains.',
  },
];

const POSTER_FILES = [
  'WhatsApp Image 2026-12-29 at 9.53.18 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.18 AM (2).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.18 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.19 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.19 AM (2).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.19 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.20 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.21 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.22 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.24 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.26 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.26 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.27 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.27 AM (2).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.27 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.28 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.28 AM (2).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.28 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.29 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.29 AM (2).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.29 AM.jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.30 AM (1).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.30 AM (2).jpeg',
  'WhatsApp Image 2026-12-29 at 9.53.30 AM.jpeg',
];

const POSTER_SLIDES = Array.from({ length: 6 }, (_, i) =>
  POSTER_FILES.slice(i * 4, i * 4 + 4)
);

export default function Collaboration() {
  const cms = getSavedCmsContent();
  const partners = cms?.partners || PARTNERS;
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % POSTER_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);
  const [form, setForm] = useState({
    organization: '',
    contactName: '',
    email: '',
    type: 'Startup Partnership',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = `Collaboration — ${SITE.name}`;
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] bg-eng-grid py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[12px] text-[#64748B]">
            <Link to="/" className="hover:text-[#0A1628]">
              Home
            </Link>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0A1628]">Collaboration</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1628] sm:text-[44px]">
                Stronger outcomes through direct collaboration
              </h1>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#475569]">
                We team up with startups, colleges, academies, and community builders on
                workshops, shared platforms, and delivery partnerships.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#partner-form"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1E40AF]"
                >
                  Submit a Request
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#partners"
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0A1628] hover:bg-[#F8FAFC]"
                >
                  View Partners
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#CBD5E1] bg-white p-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                Ecosystem Snapshot
              </p>
              <p className="mt-3 font-mono text-[38px] font-semibold leading-none text-[#0A1628] tabular-nums">
                8+
              </p>
              <p className="mt-2 text-[14.5px] font-semibold text-[#0A1628]">
                Active Partner Organizations
              </p>
              <p className="mt-1 text-[13.5px] leading-[1.6] text-[#475569]">
                Spanning startup communities, technical academies, advisory teams, and student
                builder groups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Directory — clean balanced 4x2 grid (no broken external images or aborted video!) */}
      <section id="partners" className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="01"
            eyebrow="Network"
            title="Organizations we collaborate with"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white font-mono text-[11.5px] font-semibold text-[#0A1628]">
                  {partner.code}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-[14.5px] font-bold text-[#0A1628]">
                    {partner.name}
                  </h3>
                  <p className="truncate text-[12px] text-[#64748B]">{partner.sector}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Posters Carousel (24 posters, 6 slides of 2x2 grid) */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              index="02"
              eyebrow="Posters"
              title="Collaboration highlights"
              description="24 event and partnership posters across our community and ecosystem collaborations."
            />
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setSlideIndex((i) => (i - 1 + POSTER_SLIDES.length) % POSTER_SLIDES.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0A1628] transition-colors hover:bg-[#F1F5F9]"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIndex((i) => (i + 1) % POSTER_SLIDES.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0A1628] transition-colors hover:bg-[#F1F5F9]"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-[440px] overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {POSTER_SLIDES.map((slide, sIdx) => (
                <div key={sIdx} className="w-full shrink-0">
                  <div className="grid grid-cols-2 gap-3">
                    {slide.map((file, pIdx) => (
                      <img
                        key={file}
                        src={`/posters/${encodeURIComponent(file)}`}
                        alt={`Collaboration poster ${sIdx * 4 + pIdx + 1}`}
                        className="w-full h-auto rounded-lg object-contain"
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {POSTER_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  slideIndex === idx ? 'w-7 bg-[#176B4D]' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="02"
            eyebrow="Why Collaborate"
            title="Built for low-friction execution"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-6"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D4ED8]">
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-bold text-[#0A1628]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Request Form */}
      <section id="partner-form" className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                index="03"
                eyebrow="Become a Partner"
                title="Propose a collaboration"
                description="Tell us about your organization, community, or initiative. We review every proposal directly."
              />
              <ul className="mt-6 space-y-2.5 text-[14px] text-[#334155]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  Co-branded technical workshops &amp; sessions
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  Startup &amp; engineering delivery partnerships
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  Early integration with UniVerse &amp; UniLink
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-8">
                  <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#15803D]">
                    Request Recorded (Preview Mode)
                  </p>
                  <h3 className="mt-2 text-[20px] font-bold text-[#0A1628]">
                    Thanks, {form.contactName || 'partner'}.
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#334155]">
                    This redesign preview does not transmit form submissions to a live backend.
                    Wire this handler to your preferred endpoint or email{' '}
                    <a
                      href={`mailto:${SITE.email}`}
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      {SITE.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[13px] font-semibold text-[#0A1628]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="org-name"
                        className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                      >
                        Organization Name
                      </label>
                      <input
                        id="org-name"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Acme Labs"
                        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.contactName}
                        onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="partner-email"
                        className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                      >
                        Work Email
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@organization.com"
                        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="partner-type"
                        className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                      >
                        Collaboration Type
                      </label>
                      <select
                        id="partner-type"
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A1628] focus:border-[#1D4ED8] focus:outline-none"
                      >
                        <option>Startup Partnership</option>
                        <option>College / Workshop Program</option>
                        <option>Technology Delivery</option>
                        <option>Social Impact Initiative</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="partner-msg"
                      className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                    >
                      Overview
                    </label>
                    <textarea
                      id="partner-msg"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share goals, timeline, and how you'd like to collaborate."
                      className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E293B]"
                  >
                    Submit Request
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
