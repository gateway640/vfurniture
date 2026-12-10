import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { FaqAccordion } from '../components/home/FaqAccordion';

export const ServicesPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#4A4541] text-white py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
            Fabrication, Finishing & After-Purchase Care
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 max-w-3xl">
            Our Manufacturing & Institutional Services
          </h1>
          <p className="text-sm sm:text-lg text-white/80 mt-3 max-w-2xl leading-relaxed">
            From bespoke sheet-metal OEM builds to in-house chemical anti-rust powder coating and complete campus or compactor installation.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc) => (
            <div key={svc.id} className="rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-white p-4 flex items-center justify-center border-b border-[#EAE1D5]">
                <img src={svc.image} alt={svc.title} className="w-full h-full object-contain rounded-lg" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF5D55]">{svc.subtitle}</span>
                  <h2 className="text-xl font-bold text-[#2F2B28] mt-1">{svc.title}</h2>
                  <p className="text-sm text-[#6B645E] mt-2 leading-relaxed">{svc.description}</p>
                  <ul className="mt-4 space-y-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-[#4A4541]">
                        <CheckCircle2 className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="mt-6 px-5 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-2 btn-interio-navy">
                  <span>Book Service / Custom Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqAccordion />
    </div>
  );
};
