import React from 'react';
import { Link } from 'react-router-dom';
import { Factory } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const FactoryVisitCTA: React.FC = () => {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[460px] flex items-center bg-[#1E222B] overflow-hidden">
      <img
        src="/images/hero/hero-office-workstation.jpg"
        alt="Venkatadri Industries factory display center at Autonagar Gajuwaka Visakhapatnam"
        width={1440}
        height={500}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 py-12 flex justify-center lg:justify-end">
        {/* Exact Interio Translucent Frosted Overlay Card */}
        <div className="w-full max-w-md bg-[#1E222B]/78 backdrop-blur-[3px] text-white px-7 py-9 sm:px-9 sm:py-10 text-center">
          <h2 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.015em]">
            Visit our showroom near you
          </h2>
          <p className="text-xs sm:text-sm text-white/90 mt-3 leading-relaxed">
            {COMPANY.address.full}. Inspect gauge thicknesses, 40–60 μm powder coat swatches, and active CNC fabrication with our partners (+91 {COMPANY.contacts[0].phoneRaw}).
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/furniture-near-gajuwaka-autonagar" className="h-11 px-7 text-xs btn-primary border border-[#E5C17B]/65 w-full sm:w-auto">
              <span>Autonagar showroom &gt;</span>
              <Factory className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            </Link>
            <a
              href={COMPANY.address.googleMapsShareUrl}
              target="_blank"
              rel="noreferrer"
              className="h-11 px-5 text-xs btn-ghost-dark w-full sm:w-auto"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
