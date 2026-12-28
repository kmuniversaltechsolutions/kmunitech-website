import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/siteConfig';

export default function NotFound() {
  useEffect(() => {
    document.title = `Page Not Found — ${SITE.name}`;
  }, []);

  return (
    <section className="mx-auto flex max-w-[1200px] flex-col items-start px-5 py-24 sm:px-8">
      <p className="font-mono text-[13px] font-semibold text-[#1D4ED8]">404</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.03em] text-[#0A1628]">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-[#475569]">
        The route you requested doesn&rsquo;t exist or has moved. Use the navigation above or
        return to the homepage.
      </p>
      <Link
        to="/"
        className="mt-7 rounded-lg bg-[#0A1628] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1E293B]"
      >
        Back to Home
      </Link>
    </section>
  );
}
