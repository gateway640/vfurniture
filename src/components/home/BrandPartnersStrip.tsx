import React from 'react';
import { BRAND_PARTNERS } from '../../data/clientsAndPartners';

export const BrandPartnersStrip: React.FC = () => {
  return (
    <section className="py-12 bg-[#F6F4EF] border-t border-[#E1E5EB]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-medium text-[#082462] mb-1">Our brand partners</p>
            <h2 className="text-2xl sm:text-[28px] font-medium text-[#1E222B] tracking-[-0.015em]">
              Certified steel, coatings &amp; hardware
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5C626E] max-w-md">
            We manufacture exclusively with verified raw material coils, powder finishes, fasteners, and ISI laminated boards.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {BRAND_PARTNERS.map((bp) => (
            <div
              key={bp.id}
              className="border border-[#DCE0E6] bg-white p-4 flex flex-col items-center text-center hover:border-[#082462] transition-colors"
            >
              <div className="h-14 w-full bg-white p-2 flex items-center justify-center">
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
              <p className="text-xs font-medium text-[#1E222B] mt-2.5">{bp.name}</p>
              <p className="text-[11px] text-[#5C626E] mt-0.5 line-clamp-2">{bp.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
