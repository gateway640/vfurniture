import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { MACHINERY } from '../../data/machinery';
import { SectionHeader } from '../common/SectionHeader';

export const MachineryShowcase: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-[#F7F4EE]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our premium machinery"
          title="Swiss laser cutting & Japanese CNC precision"
          subtitle="Our 10,000 sq. ft. facility runs automated fiber laser cutting, press brake bending, mandrel pipe bending, and powder curing."
          ctaLabel="Inspect plant & process"
          ctaTo="/machinery"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MACHINERY.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 bg-white p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[rgba(31,27,22,0.08)]">
                <img
                  src={m.image}
                  alt={`${m.name} (${m.origin}) at Venkatadri Industries Visakhapatnam`}
                  width={360}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="max-h-48 w-full object-contain"
                />
              </div>
              <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#5E554A]">{m.origin}</p>
                  <h3 className="text-lg font-medium text-[#1F1B16] mt-1">{m.name}</h3>
                  <p className="text-xs font-medium text-[#0E2C68] mt-0.5">{m.highlight}</p>

                  <ul className="mt-3.5 space-y-1.5">
                    {m.specs.map((sp) => (
                      <li key={sp} className="flex items-start gap-2 text-xs text-[#5E554A]">
                        <Check className="w-3.5 h-3.5 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{sp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/machinery"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#0E2C68] hover:text-[#C93B32] whitespace-nowrap"
                >
                  <span>View machine spec</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
