import React from 'react';
import { BRAND_PARTNERS } from '../../data/clientsAndPartners';
import { SectionHeader } from '../common/SectionHeader';

export const BrandPartnersStrip: React.FC = () => {
  return (
    <section className="py-14 bg-white border-y border-[#EAE1D5]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our Brand Partners"
          title="Prime Raw Materials, Coatings & Architectural Hardware"
          subtitle="We build exclusively with India’s most trusted steel mills, powder coating leaders, fastener brands, and ISI laminated board manufacturers."
          align="center"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {BRAND_PARTNERS.map((bp) => (
            <div
              key={bp.id}
              className="rounded-xl border border-[#E3DDD6] bg-white p-4 flex flex-col items-center text-center hover:border-[#0E2C68] hover:shadow-md transition-all"
            >
              <div className="h-16 w-full flex items-center justify-center">
                <img
                  src={bp.logo}
                  alt={bp.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <p className="text-xs font-bold text-[#2F2B28] mt-3">{bp.name}</p>
              <p className="text-[11px] text-[#78716A] mt-0.5 line-clamp-2">{bp.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
