import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { MACHINERY } from '../../data/machinery';
import { SectionHeader } from '../common/SectionHeader';

export const MachineryShowcase: React.FC = () => {
  return (
    <section className="py-14 lg:py-20 bg-[#F5F0EA]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our Premium Machinery"
          title="Swiss Laser Cutting & Japanese CNC Precision Under One Roof"
          subtitle="Our 10,000 sq. ft. covered production plant houses world-class CNC machinery and an automated powder coating line—delivering zero-tolerance repeatability on every batch."
          ctaLabel="Inspect Full Plant & Process"
          ctaTo="/machinery"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MACHINERY.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl border border-[#E3DDD6] overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:shadow-lg transition-shadow"
            >
              <div className="sm:col-span-5 bg-white p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[#EAE1D5]">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="max-h-52 w-full object-contain"
                />
              </div>
              <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5D55]">
                    {m.origin}
                  </span>
                  <h3 className="text-lg font-bold text-[#2F2B28] mt-1">{m.name}</h3>
                  <p className="text-xs font-semibold text-[#0E2C68] mt-0.5">{m.highlight}</p>

                  <ul className="mt-3.5 space-y-1.5">
                    {m.specs.map((sp) => (
                      <li key={sp} className="flex items-start gap-2 text-xs text-[#6B645E]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0E2C68] shrink-0 mt-0.5" />
                        <span>{sp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/machinery"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0E2C68] hover:text-[#FF5D55]"
                >
                  <span>View Production Spec</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
