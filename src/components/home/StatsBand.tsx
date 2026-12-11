import React from 'react';
import { COMPANY } from '../../data/company';

export const StatsBand: React.FC = () => {
  const headlineStats = COMPANY.stats.slice(0, 3);

  return (
    <section className="py-14 lg:py-16 bg-[#082462] text-white text-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.015em]">
          Venkatadri for Andhra Pradesh &amp; India
        </h2>
        <p className="text-sm sm:text-base text-white/90 mt-2 max-w-2xl mx-auto">
          Providing heavy-gauge durability and precision engineering from Visakhapatnam to campuses and industries nationwide
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {headlineStats.map((st) => (
            <div key={st.label} className="space-y-1">
              <div className="text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums text-[#E5C17B]">
                {st.value}
                {st.unit ? <span className="text-xl sm:text-2xl font-medium ml-1">{st.unit}</span> : ''}
              </div>
              <p className="text-sm text-white/90">{st.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
