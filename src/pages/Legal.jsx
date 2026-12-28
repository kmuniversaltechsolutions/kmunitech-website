import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/siteConfig';

export function PrivacyPolicy() {
  useEffect(() => {
    document.title = `Privacy Policy — ${SITE.name}`;
  }, []);

  return (
    <article className="mx-auto max-w-[780px] px-5 py-16 sm:px-8 lg:py-20">
      <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
        Legal · Last updated December 2026
      </p>
      <h1 className="mt-3 text-[34px] font-extrabold tracking-[-0.03em] text-[#0A1628]">
        Privacy Policy
      </h1>
      <p className="mt-4 text-[15px] leading-[1.7] text-[#475569]">
        This policy explains how {SITE.legalName} handles information submitted through our
        website, inquiry forms, and newsletter sign-ups.
      </p>

      <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#334155]">
        <section>
          <h2 className="text-[19px] font-bold text-[#0A1628]">1. Information we collect</h2>
          <p className="mt-2">
            When you contact us or submit a collaboration request, we collect only the details
            you choose to provide: name, email address, organization name, subject, and message
            contents.
          </p>
        </section>

        <section>
          <h2 className="text-[19px] font-bold text-[#0A1628]">2. How we use information</h2>
          <p className="mt-2">
            We use submitted details strictly to reply to inquiries, evaluate partnership
            requests, share requested product updates (such as UniLink early access), and
            improve our services. We do not sell personal data to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-[19px] font-bold text-[#0A1628]">3. Data retention &amp; contact</h2>
          <p className="mt-2">
            To request deletion or correction of your submitted information, email{' '}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-[#1D4ED8] underline underline-offset-2"
            >
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-[#E2E8F0] pt-6">
        <Link to="/" className="text-[14px] font-semibold text-[#1D4ED8] hover:underline">
          &larr; Back to Home
        </Link>
      </div>
    </article>
  );
}

export function Terms() {
  useEffect(() => {
    document.title = `Terms & Conditions — ${SITE.name}`;
  }, []);

  return (
    <article className="mx-auto max-w-[780px] px-5 py-16 sm:px-8 lg:py-20">
      <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
        Legal · Last updated December 2026
      </p>
      <h1 className="mt-3 text-[34px] font-extrabold tracking-[-0.03em] text-[#0A1628]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-4 text-[15px] leading-[1.7] text-[#475569]">
        These terms govern general use of {SITE.name}&rsquo;s website and linked product
        previews. Specific client engagements and platform subscriptions are governed by
        separate written agreements.
      </p>

      <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#334155]">
        <section>
          <h2 className="text-[19px] font-bold text-[#0A1628]">1. Website content</h2>
          <p className="mt-2">
            All descriptions of services, platforms, and timelines on this website are provided
            for informational purposes and may be updated as products evolve.
          </p>
        </section>

        <section>
          <h2 className="text-[19px] font-bold text-[#0A1628]">2. Intellectual property</h2>
          <p className="mt-2">
            The {SITE.name} name, logo mark, copy, and software platforms remain the property of{' '}
            {SITE.legalName} unless explicitly stated otherwise.
          </p>
        </section>

        <section>
          <h2 className="text-[19px] font-bold text-[#0A1628]">3. External links</h2>
          <p className="mt-2">
            Links to partner websites, social profiles, or community channels are provided for
            convenience. {SITE.legalName} is not responsible for third-party content or privacy
            practices.
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-[#E2E8F0] pt-6">
        <Link to="/" className="text-[14px] font-semibold text-[#1D4ED8] hover:underline">
          &larr; Back to Home
        </Link>
      </div>
    </article>
  );
}
