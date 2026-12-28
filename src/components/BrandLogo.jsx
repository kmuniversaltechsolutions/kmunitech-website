import React from 'react';
import { Link } from 'react-router-dom';
import { getSavedCmsContent, SITE } from '../data/siteConfig';

/**
 * Official KM UniTech logo served locally from /public/km-unitech-logo.jpg
 * (zero external CDN dependencies).
 */
export function BrandMark({ variant = 'dark', size = 40 }) {
  const cms = getSavedCmsContent();
  const logoSrc = cms?.photos?.logo || '/km-unitech-logo.jpg';
  const frameClasses =
    variant === 'light'
      ? 'bg-white ring-1 ring-white/20'
      : 'bg-white ring-1 ring-[#E2E8F0]';

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg p-0.5 ${frameClasses}`}
    >
      <img
        src={logoSrc}
        alt={`${SITE.name} logo`}
        width={size}
        height={size}
        className="h-full w-full object-contain"
        decoding="async"
      />
    </span>
  );
}

export default function BrandLogo({ variant = 'dark', showTagline = true, to = '/' }) {
  const cms = getSavedCmsContent();
  const siteName = cms?.site?.name || SITE.name;
  const tagline = cms?.site?.tagline || SITE.tagline;
  const textColor = variant === 'light' ? 'text-white' : 'text-[#112019]';
  const subColor = variant === 'light' ? 'text-slate-400' : 'text-[#64748B]';

  const inner = (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark variant={variant} size={40} />
      <span className="flex flex-col leading-none">
        <span className={`text-[15px] font-bold tracking-[-0.02em] ${textColor}`}>
          {siteName}
        </span>
        {showTagline && (
          <span className={`mt-1 text-[10.5px] font-medium tracking-[0.01em] ${subColor}`}>
            {tagline}
          </span>
        )}
      </span>
    </span>
  );

  if (!to) return inner;

  return (
    <Link
      to={to}
      className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176B4D]"
      aria-label={`${SITE.name} Home`}
    >
      {inner}
    </Link>
  );
}
