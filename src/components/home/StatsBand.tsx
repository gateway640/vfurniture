import React from 'react';
import { COMPANY } from '../../data/company';

export const StatsBand: React.FC = () => {
  return (
    <section className="py-14 lg:py-16 bg-[#0E2C68] text-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#E8C57B]">Venkatadri in numbers</p>
          <h2 className="text-2xl sm:text-3xl font-medium mt-1.5 tracking-[-0.015em]">
            Built for scale and institutional compliance
          </h2>
          <p className="text-sm text-white/75 mt-2">
            Combining 25+ years of management expertise with a CNC-driven production plant in Autonagar, Visakhapatnam.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {COMPANY.stats.map((st) => (
            <div
              key={st.label}
              className="rounded-[12px] bg-white/8 border border-white/15 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-medium text-[#E8C57B] tabular-nums tracking-tight">
                  {st.value}
                </div>
                {st.unit && (
                  <div className="text-xs font-medium text-white/75 mt-0.5">{st.unit}</div>
                )}
              </div>
              <p className="text-xs text-white/85 mt-3 leading-snug">{st.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
