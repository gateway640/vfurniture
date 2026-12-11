import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { SectionHeader } from '../common/SectionHeader';

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-[#F7F4EE]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Fabrication & after-purchase care"
          title="Custom manufacturing, coating & installation"
          subtitle="From CAD sheet-metal customization to multi-stage powder coat renewal and on-site rayal-peg mounting."
          ctaLabel="View all services"
          ctaTo="/services"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] overflow-hidden flex flex-col p-3"
            >
              <div className="aspect-[16/10] bg-white rounded-[8px] border border-[rgba(31,27,22,0.06)] overflow-hidden flex items-center justify-center p-3">
                <img
                  src={svc.image}
                  alt={`${svc.title} — ${svc.subtitle}`}
                  width={480}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-3 pt-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#5E554A]">{svc.subtitle}</p>
                  <h3 className="text-lg font-medium text-[#1F1B16] mt-1">{svc.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5E554A] mt-2 leading-relaxed">
                    {svc.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-[#1F1B16]">
                        <Check className="w-3.5 h-3.5 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0E2C68] hover:text-[#C93B32] whitespace-nowrap"
                >
                  <span>Read more</span>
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
