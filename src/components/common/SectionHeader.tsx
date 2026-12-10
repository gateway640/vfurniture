import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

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
      } mb-8`}
    >
      <div>
        {eyebrow && (
          <p className="text-sm font-medium text-[#5E554A] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1F1B16] tracking-[-0.015em] leading-[1.15]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[15px] text-[#5E554A] mt-2 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {ctaLabel && ctaTo && (
        <Link
          to={ctaTo}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E2C68] hover:text-[#C93B32] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      )}
    </div>
  );
};
