import React from 'react';

export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  action = null,
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={
        action
          ? 'flex flex-col gap-4 md:flex-row md:items-end md:justify-between'
          : isCenter
            ? 'mx-auto max-w-2xl text-center'
            : 'max-w-2xl'
      }
    >
      <div className={action ? 'max-w-2xl' : ''}>
        {(index || eyebrow) && (
          <p
            className={`mb-3 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#176B4D] ${
              isCenter ? 'justify-center' : ''
            }`}
          >
            {index && <span className="text-slate-400">{index}</span>}
            {index && eyebrow && <span className="text-slate-300">/</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <h2 className="text-[29px] font-extrabold leading-[1.14] tracking-[-0.035em] text-[#112019] sm:text-[38px]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#475569]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
