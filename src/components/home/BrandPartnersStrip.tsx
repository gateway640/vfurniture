import React from 'react';
import { BRAND_PARTNERS } from '../../data/clientsAndPartners';
import { SectionHeader } from '../common/SectionHeader';

export const BrandPartnersStrip: React.FC = () => {
  return (
    <section className="py-16 bg-white border-y border-[rgba(31,27,22,0.09)]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our brand partners"
          title="Certified steel, coatings & hardware"
          subtitle="We manufacture exclusively with verified raw material coils, powder finishes, fasteners, and ISI laminated boards."
          align="center"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {BRAND_PARTNERS.map((bp) => (
            <div
              key={bp.id}
              className="rounded-[12px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE]/50 p-4 flex flex-col items-center text-center hover:border-[#0E2C68]/40 transition-colors"
            >
              <div className="h-14 w-full bg-white rounded-[8px] border border-[rgba(31,27,22,0.06)] p-2 flex items-center justify-center">
                <img
                  src={bp.logo}
                  alt={`${bp.name} — ${bp.category} supplied to Venkatadri Industries`}
                  width={180}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <p className="text-xs font-medium text-[#1F1B16] mt-3">{bp.name}</p>
              <p className="text-[11px] text-[#7B7266] mt-0.5 line-clamp-2">{bp.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
