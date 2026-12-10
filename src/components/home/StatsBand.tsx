import React from 'react';
import { COMPANY } from '../../data/company';

export const StatsBand: React.FC = () => {
  return (
    <section className="py-14 lg:py-16 bg-[#0E2C68] text-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E8C57B]">
            Venkatadri in Numbers
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2">
            Built for Scale, Certified for Institutional Excellence
          </h2>
          <p className="text-sm text-white/75 mt-2">
            Combining 25+ years of management expertise with a modern CNC-driven manufacturing facility in Autonagar, Visakhapatnam.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {COMPANY.stats.map((st) => (
            <div
              key={st.label}
              className="rounded-2xl bg-white/8 border border-white/15 p-5 text-center hover:bg-white/12 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#E8C57B] tracking-tight">
                {st.value}
              </div>
              {st.unit && (
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/80 mt-0.5">
                  {st.unit}
                </div>
              )}
              <p className="text-xs text-white/85 mt-2 leading-snug">{st.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
