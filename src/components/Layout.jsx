import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Check, Linkedin, Instagram, Youtube } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SERVICES, SITE, getSavedCmsContent } from '../data/siteConfig';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();
  const cms = getSavedCmsContent();
  const site = cms?.site ? { ...SITE, ...cms.site } : SITE;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#112019]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0A1628] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      {/* Sticky hairline header — clean Title Case nav, NO public Admin button */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#DEE7E1] bg-[#FCFDFC]/95 shadow-[0_8px_30px_-24px_rgba(17,32,25,0.35)] backdrop-blur-md'
            : 'border-[#DEE7E1]/80 bg-white'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <BrandLogo variant="dark" />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EAF4EE] text-[#176B4D]'
                      : 'text-[#405047] hover:bg-[#F4F7F5] hover:text-[#112019]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#405047] transition-colors hover:text-[#112019]"
            >
              Admin Panel
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-md bg-[#112019] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#176B4D]"
            >
              Start a Project
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] text-[#0A1628] hover:bg-[#F8FAFC] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <div className="border-t border-[#E2E8F0] bg-white px-5 pb-5 pt-3 lg:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2.5 text-[14.5px] font-medium ${
                      isActive
                        ? 'bg-[#EAF4EE] text-[#176B4D]'
                        : 'text-[#405047] hover:bg-[#F4F7F5]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-[#E2E8F0] pt-3">
                <Link
                  to="/admin"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-[14px] font-medium text-[#112019]"
                >
                  Admin Panel
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-[#112019] px-4 py-2.5 text-[14px] font-semibold text-white"
                >
                  Start a Project
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Structured dark engineering footer */}
      <footer className="border-t border-[#274136] bg-[#112019] text-slate-300">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <BrandLogo variant="light" />
              <p className="mt-4 max-w-xs text-[13.5px] leading-[1.65] text-slate-400">
                {site.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {SITE.certifications.map((cert) => (
                  <span
                    key={cert.label}
                    className="rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {cert.label}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href={SITE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="KM UniTech on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="KM UniTech on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="KM UniTech on YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Company links */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Consistent 6-item Services column (matches homepage!) */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {SERVICES.filter(
                  (svc) => !['Cloud Services', 'Cybersecurity', 'Data Analytics'].includes(svc.title)
                ).map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to={`/#service-${svc.id}`}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Updates form */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                Stay Updated
              </h3>
              <p className="mt-4 text-[13.5px] leading-[1.6] text-slate-400">
                Product notes for UniVerse, UniLink early access, and workshop announcements.
              </p>
              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-[13px] text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Thanks — email saved for this preview.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-[13px] text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Join
                  </button>
                </form>
              )}
              <p className="mt-3 text-[12px] text-slate-500">
                Or email{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="text-slate-300 underline decoration-slate-600 underline-offset-2 hover:text-white"
                >
                  {site.email}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 text-[12.5px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
              <Link to="/contact" className="transition-colors hover:text-white">
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
