import React from 'react';
import { Link } from 'react-router-dom';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTo?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaTo,
  align = 'left',
}) => {
  return (
    <div
      className={`flex flex-col ${
        align === 'center'
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end justify-between gap-4'
      } mb-7`}
    >
      <div>
        {eyebrow && (
          <p className="text-xs font-medium text-[#FF5D55] mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-[26px] sm:text-[34px] font-medium text-[#4A4541] tracking-[-0.015em] leading-[1.18]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[14px] sm:text-[15px] text-[#78716A] mt-2 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {ctaLabel && ctaTo && (
        <Link
          to={ctaTo}
          className="inline-flex flex-col items-start text-[13.5px] font-medium text-[#4A4541] hover:text-[#FF5D55] transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b border-[#4A4541] hover:border-[#FF5D55]"
        >
          <span>{ctaLabel}</span>
        </Link>
      )}
    </div>
  );
};
