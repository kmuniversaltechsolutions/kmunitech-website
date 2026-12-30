import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Clock } from 'lucide-react';
import { SERVICES, SITE, getSavedCmsContent } from '../data/siteConfig';

export default function Contact() {
  const cms = getSavedCmsContent();
  const site = { ...SITE, ...cms?.site };
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');
  const initialTopic = searchParams.get('topic');

  const getDefaultSubject = () => {
    if (initialTopic === 'unilink') return 'UniLink Early Access Request';
    if (initialTopic === 'impact') return 'Social Impact Collaboration';
    if (initialService) {
      const match = SERVICES.find((s) => s.id === initialService);
      if (match) return `Inquiry: ${match.title}`;
    }
    return '';
  };

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: getDefaultSubject(),
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = `Contact — ${SITE.name}`;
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
            <span className="text-[#0A1628]">Contact</span>
          </nav>

          <div className="max-w-2xl">
            <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1628] sm:text-[44px]">
              Get in touch
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#475569]">
              Have a question ,Contact us for product inquiries, project discussions, collaborations, workshops, or general support. Our team is here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-8">
                  <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#15803D]">
                    Message Recorded (Preview Mode)
                  </p>
                  <h2 className="mt-2 text-[22px] font-bold text-[#0A1628]">
                    Thanks for reaching out, {form.name || 'there'}.
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#334155]">
                    This front-end redesign preview does not send live emails yet. You can connect
                    it to your API/Formspree endpoint or email directly at{' '}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-semibold text-[#1D4ED8] underline"
                    >
                      {site.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#0A1628]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-6 sm:p-8"
                >
                  <h2 className="text-[20px] font-bold tracking-[-0.015em] text-[#0A1628]">
                    Write your inquiry
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#64748B]">
                    Share enough context so we can route your message to the right team lead.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                      >
                        Your Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                      >
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="c-subject"
                      className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                    >
                      Subject
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Project scope, workshop request, or product inquiry"
                      className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="c-message"
                      className="mb-1.5 block text-[13px] font-medium text-[#0A1628]"
                    >
                      Message
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your goals, requirements, or timeline..."
                      className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#0A1628] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                  >
                    Send Message
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct channels — "Chat With Us" actually links to WhatsApp now! */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2.5 text-[#0A1628]">
                  <Mail className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="text-[15px] font-bold">Direct Email</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#475569]">
                  Send project scopes, questions, or formal proposals straight to our inbox.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[13.5px] font-medium text-[#1D4ED8] hover:underline"
                >
                  {site.email}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2.5 text-[#0A1628]">
                  <MessageCircle className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  <h3 className="text-[15px] font-bold">WhatsApp Community</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#475569]">
                  For quick updates, community discussions, and direct coordination with the
                  team.
                </p>
                <a
                  href={SITE.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-[13px] font-semibold text-[#0A1628] hover:bg-[#F8FAFC]"
                >
                  Open WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2.5 text-[#0A1628]">
                  <Clock className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="text-[15px] font-bold">Response Time &amp; Socials</h3>
                </div>
                <p className="mt-2 text-[13.5px] text-[#475569]">
                  Typical reply within 24 business hours.
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-[13px] font-medium">
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0A1628] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0A1628] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    Instagram
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0A1628] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#1D4ED8]"
                  >
                    YouTube
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
