import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { SectionHeader } from '../common/SectionHeader';

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-14 lg:py-20 bg-[#FAF8F5]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Manufacturing & After-Purchase Services"
          title="End-to-End Fabrication, Refurbishing & Installation Care"
          subtitle="From CAD-based custom manufacturing to multi-stage powder coat renewal and on-site rayal-peg or compactor installation."
          ctaLabel="View All Services"
          ctaTo="/services"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-2xl border border-[#E3DDD6] overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[16/10] bg-white border-b border-[#EAE1D5] overflow-hidden flex items-center justify-center p-4">
                <img
                  src={svc.image}
                  alt={svc.title}
                  loading="lazy"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5D55]">
                    {svc.subtitle}
                  </span>
                  <h3 className="text-lg font-bold text-[#2F2B28] mt-1">{svc.title}</h3>
                  <p className="text-xs sm:text-sm text-[#6B645E] mt-2 leading-relaxed">
                    {svc.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-[#4A4541]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0E2C68] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0E2C68] hover:text-[#FF5D55]"
                >
                  <span>Read More</span>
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
