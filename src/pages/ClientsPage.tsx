import React from 'react';
import { Link } from 'react-router-dom';
import { CLIENTS, BRAND_PARTNERS } from '../data/clientsAndPartners';
import { MapPin, ArrowRight } from 'lucide-react';

export const ClientsPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#0E2C68] text-white py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
            Institutional & Industrial Trust
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Our Clients & Brand Partners
          </h1>
          <p className="text-sm sm:text-lg text-white/85 mt-3 max-w-2xl leading-relaxed">
            Supplying premier universities, autonomous colleges, schools, steel corporations, infrastructure leaders, and tier-1 materials across Andhra Pradesh and India.
          </p>
        </div>
      </section>

      {/* 13 Clients Detail Grid */}
      <section className="py-14 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mb-8">
            13+ Premier Institutional & Corporate Clients
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLIENTS.map((cl) => (
              <div
                key={cl.id}
                className="bg-white rounded-2xl border border-[#E3DDD6] p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-20 rounded-xl border border-[#EAE1D5] bg-white p-2 flex items-center justify-center shrink-0">
                  <img src={cl.logo} alt={cl.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5D55]">
                    {cl.sector}
                  </span>
                  <h3 className="text-sm font-bold text-[#2F2B28] mt-0.5">{cl.name}</h3>
                  <p className="text-xs text-[#6B645E] mt-1 leading-relaxed">{cl.workDelivered}</p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E2C68] mt-2">
                    <MapPin className="w-3 h-3" /> {cl.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 Brand Partners Detail Grid */}
      <section id="partners" className="py-14 bg-white border-t border-[#E3DDD6]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mb-2">
            Our Raw Material & Hardware Brand Partners
          </h2>
          <p className="text-sm text-[#6B645E] mb-8 max-w-2xl">
            Every Venkatadri product uses verified components from India&apos;s highest-rated steel, coating, hardware, and board manufacturers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRAND_PARTNERS.map((bp) => (
              <div
                key={bp.id}
                className="rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] p-5 flex flex-col items-center text-center"
              >
                <div className="w-full h-20 bg-white rounded-xl border border-[#EAE1D5] p-2 flex items-center justify-center mb-3">
                  <img src={bp.logo} alt={bp.name} className="max-h-full max-w-full object-contain" />
                </div>
                <h3 className="text-sm font-bold text-[#2F2B28]">{bp.name}</h3>
                <span className="text-[11px] font-semibold text-[#0E2C68] mt-0.5">{bp.category}</span>
                <p className="text-xs text-[#6B645E] mt-2 leading-relaxed">{bp.usage}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2 btn-interio-primary">
              <span>Partner With Venkatadri Industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
