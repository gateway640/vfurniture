import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CLIENTS, BRAND_PARTNERS } from '../data/clientsAndPartners';
import { MapPin, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

export const ClientsPage: React.FC = () => {
  const meta = getStaticPageMeta(
    '/clients',
    'Institutional Clients & Steel Partners — Vizag',
    'Trusted by Andhra University, GITAM, MVGR, IMU, Visakha Valley, Vizag Steel, GMR & Coromandel. Backed by TATA, JSW, Jindal, Greenlam & Godrej partners.'
  );
  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Clients & Partners', path: '/clients' },
      ]),
    ],
    []
  );

  return (
    <div>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <section className="bg-[#0E2C68] text-white py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[{ name: 'Home', path: '/' }, { name: 'Clients & Partners' }]}
            className="mb-4"
          />
          <p className="text-sm font-medium text-[#E8C57B]">Institutional & industrial trust</p>
          <h1 className="text-3xl sm:text-5xl font-medium mt-2 tracking-[-0.02em]">
            Our clients & brand partners
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
            Supplying premier universities, autonomous colleges, schools, steel corporations, and infrastructure groups across Andhra Pradesh and India.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7F4EE]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] mb-8 tracking-[-0.015em]">
            13 institutional & corporate clients
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLIENTS.map((cl) => (
              <div
                key={cl.id}
                className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] p-5 flex items-start gap-4"
              >
                <div className="w-24 h-20 rounded-[8px] border border-[rgba(31,27,22,0.08)] bg-white p-2 flex items-center justify-center shrink-0">
                  <img
                    src={cl.logo}
                    alt={`${cl.name} — institutional client of Venkatadri Industries`}
                    width={96}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#7B7266]">{cl.sector}</p>
                  <h3 className="text-sm font-medium text-[#1F1B16] mt-0.5">{cl.name}</h3>
                  <p className="text-xs text-[#5E554A] mt-1 leading-relaxed">{cl.workDelivered}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0E2C68] mt-2">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} /> {cl.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="py-16 bg-white border-t border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] mb-2 tracking-[-0.015em]">
            Raw material & hardware brand partners
          </h2>
          <p className="text-sm text-[#5E554A] mb-8 max-w-2xl">
            Every Venkatadri product uses verified components from India&apos;s established steel, coating, hardware, and board manufacturers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRAND_PARTNERS.map((bp) => (
              <div
                key={bp.id}
                className="rounded-[14px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] p-5 flex flex-col items-center text-center"
              >
                <div className="w-full h-20 bg-white rounded-[8px] border border-[rgba(31,27,22,0.08)] p-2 flex items-center justify-center mb-3">
                  <img
                    src={bp.logo}
                    alt={`${bp.name} — ${bp.category}`}
                    width={160}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <h3 className="text-sm font-medium text-[#1F1B16]">{bp.name}</h3>
                <span className="text-xs font-medium text-[#0E2C68] mt-0.5">{bp.category}</span>
                <p className="text-xs text-[#5E554A] mt-2 leading-relaxed">{bp.usage}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="h-11 px-6 text-sm btn-primary">
              <span>Partner with Venkatadri Industries</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
