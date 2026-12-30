import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Linkedin, ShieldCheck, Award } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { METRICS, PILLARS, SITE, TEAM, TEAM_MEMBERS, TIMELINE, getSavedCmsContent } from '../data/siteConfig';

export default function About() {
  const cms = getSavedCmsContent();
  const team = cms?.team || TEAM;
  const metrics = cms?.metrics || METRICS;
  const pillars = cms?.pillars || PILLARS;
  const teamMembers = cms?.teamMembers || TEAM_MEMBERS;
  const timeline = cms?.timeline || TIMELINE;
  useEffect(() => {
    document.title = `About — ${SITE.name}`;
  }, []);

  return (
    <>
      {/* Page header — replaces empty gray circle placeholder */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] bg-eng-grid py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[12px] text-[#64748B]">
            <Link to="/" className="hover:text-[#0A1628]">
              Home
            </Link>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0A1628]">About</span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0A1628] sm:text-[44px]">
                About KM UniTech
              </h1>
              <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#475569]">
                We are an MSME-registered, ISO 9001:2015 certified technology startup founded
                in {SITE.founded}. Our work spans custom software engineering, in-house digital
                platforms, and structured community programs.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A1628] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#1E293B]"
                >
                  Work With Us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/social-impact"
                  className="inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0A1628] hover:bg-[#F8FAFC]"
                >
                  See Social Impact
                </Link>
              </div>
            </div>

            {/* Clean credentials card instead of empty gray circle */}
            <aside className="rounded-xl border border-[#CBD5E1] bg-white p-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                Verified Credentials
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D4ED8]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#0A1628]">
                      ISO 9001:2015 Certified
                    </p>
                    <p className="text-[12.5px] text-[#64748B]">
                      Quality management framework across delivery and docs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1D4ED8]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#0A1628]">
                      MSME — Udyam Approved Startup
                    </p>
                    <p className="text-[12.5px] text-[#64748B]">
                      Registered Indian enterprise · Founded {SITE.founded}.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <p className="text-[13px] text-[#475569]">
                  <strong className="font-semibold text-[#0A1628]">Profit commitment:</strong>{' '}
                  A dedicated share of profits directly funds education and community initiatives.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Metrics — replaces the 4 "TBA" placeholder boxes */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] md:grid-cols-4 md:divide-x md:divide-y-0">
            {metrics.map((m) => (
              <div key={m.label} className="px-3 py-8 odd:pl-0 md:px-7 md:first:pl-0">
                <p className="font-mono text-[30px] font-semibold text-[#0A1628] tabular-nums">
                  {m.value}
                </p>
                <p className="mt-1 text-[13.5px] font-semibold text-[#0A1628]">{m.label}</p>
                <p className="mt-0.5 text-[12px] text-[#64748B]">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="01"
            eyebrow="Operating Principles"
            title="How we think about building"
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, idx) => (
              <div
                key={item.label}
                className="flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8]">
                  0{idx + 1} · {item.label}
                </span>
                <h3 className="mt-3 text-[15.5px] font-bold text-[#0A1628]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team — clean static 3x2 grid (fixes "Founded" typo & broken LinkedIn URL!) */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="02"
            eyebrow="Leadership & Team"
            title="People behind KM UniTech"
            description="A focused multidisciplinary team leading product delivery, operations, community programs, and documentation."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-6"
              >
                <div className="flex items-center gap-3.5">
                  {member.image ? (
                    <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-lg border border-[#DEE7E1] bg-white p-1.5 shadow-sm">
                      <img
                        src={member.image}
                        alt={`${member.name} profile`}
                        className="h-full w-full rounded object-cover object-center"
                      />
                    </div>
                  ) : (
                    <span className="inline-flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-lg bg-[#0A1628] font-mono text-[15px] font-semibold text-white">
                      {member.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="truncate text-[16px] font-bold text-[#0A1628]">
                      {member.name}
                    </h3>
                    <p className="text-[13px] font-medium text-[#1D4ED8]">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[13.5px] leading-[1.55] text-[#475569]">
                  {member.focus}
                </p>
                <div className="mt-auto flex items-center gap-3 border-t border-[#F1F5F9] pt-4 text-[12.5px]">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#475569] hover:text-[#0A1628]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                  {(member.linkedin || TEAM.find((t) => t.name === member.name)?.linkedin) && (
                    <a
                      href={member.linkedin || TEAM.find((t) => t.name === member.name)?.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#475569] hover:text-[#1D4ED8]"
                    >
                      <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional team members */}
      <section className="border-t border-[#E2E8F0] bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="03"
            eyebrow="Team"
            title="KM UniTech team"
            description="The people contributing to KM UniTech projects, programs, operations, and community work."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div className="flex items-center gap-3.5">
                  {member.image ? (
                    <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-lg border border-[#DEE7E1] bg-white p-1.5 shadow-sm">
                      <img
                        src={member.image}
                        alt={`${member.name} profile`}
                        className="h-full w-full rounded object-cover object-center"
                      />
                    </div>
                  ) : (
                    <span className="inline-flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-lg bg-[#112019] font-mono text-[15px] font-semibold text-white">
                      {member.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="truncate text-[16px] font-bold text-[#0A1628]">
                      {member.name}
                    </h3>
                    <p className="text-[13px] font-medium text-[#176B4D]">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[13.5px] leading-[1.55] text-[#475569]">
                  {member.focus}
                </p>
                {member.email && (
                  <div className="mt-4 flex items-center gap-3 border-t border-[#E2E8F0] pt-4 text-[12.5px]">
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#475569] hover:text-[#0A1628]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Email
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline — clean engineering changelog style with consistent ISO dates */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeader
            index="04"
            eyebrow="Timeline"
            title="Key milestones"
            description="Chronological log of major company, certification, and product releases."
          />

          <div className="mt-10 overflow-hidden rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {timeline.map((entry) => (
              <div
                key={entry.date}
                className="grid grid-cols-1 gap-3 bg-white p-6 md:grid-cols-12 md:items-center"
              >
                <div className="flex items-center gap-3 md:col-span-3">
                  <span className="font-mono text-[13px] font-semibold text-[#0A1628] tabular-nums">
                    {entry.date}
                  </span>
                  <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#475569]">
                    {entry.tag}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-[16px] font-bold text-[#0A1628]">{entry.title}</h3>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[#475569]">
                    {entry.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
