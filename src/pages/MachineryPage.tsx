import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { MACHINERY, PROCESS_STEPS } from '../data/machinery';
import { COMPANY } from '../data/company';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

export const MachineryPage: React.FC = () => {
  const meta = getStaticPageMeta(
    '/machinery',
    'CNC Laser & Press Brake Steel Plant — Visakhapatnam',
    'Inspect Swiss Bystronic fiber laser cutting, Japan Amada CNC press brake bending, mandrel pipe bending & powder coating plant at Autonagar, Vizag.',
    '/images/machinery/CNC-Laser-Cutting-Machine-Fiber.jpg'
  );
  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'CNC Plant & Machinery', path: '/machinery' },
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
            items={[{ name: 'Home', path: '/' }, { name: 'CNC Plant & Machinery' }]}
            className="mb-4"
          />
          <p className="text-sm font-medium text-[#E8C57B]">
            10,000 sq. ft. production plant · IDA Autonagar, Visakhapatnam
          </p>
          <h1 className="text-3xl sm:text-5xl font-medium mt-2 max-w-3xl tracking-[-0.02em]">
            CNC machinery & fabrication line
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
            Swiss Bystronic laser cutting, Japanese Amada CNC bending, mandrel pipe bending, and an in-house electrostatic powder coating curing oven.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 space-y-6">
          {MACHINERY.map((m) => (
            <div
              key={m.id}
              className="rounded-[16px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-5 bg-white p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[rgba(31,27,22,0.08)]">
                <img
                  src={m.image}
                  alt={`${m.name} (${m.origin}) at Venkatadri Industries IDA Autonagar`}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="max-h-72 w-full object-contain"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-3">
                <p className="text-xs font-medium text-[#5E554A]">
                  {m.origin} — {m.manufacturer}
                </p>
                <h2 className="text-2xl font-medium text-[#1F1B16]">{m.name}</h2>
                <p className="text-sm font-medium text-[#0E2C68]">{m.highlight}</p>
                <p className="text-sm text-[#5E554A] leading-relaxed">{m.capabilityNote}</p>
                <ul className="space-y-2 pt-2">
                  {m.specs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs sm:text-sm text-[#1F1B16]">
                      <Check className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#F7F4EE] border-t border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#5E554A]">Quality assurance pipeline</p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] mt-1 tracking-[-0.015em]">
              From prime steel coil to campus installation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((st) => (
              <div key={st.step} className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] p-6">
                <span className="font-mono text-sm text-[#0E2C68]">{st.step}</span>
                <h3 className="text-base font-medium text-[#1F1B16] mt-1.5">{st.title}</h3>
                <p className="text-xs sm:text-sm text-[#5E554A] mt-2 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="h-11 px-6 text-sm btn-primary">
              <span>Schedule a visit at {COMPANY.address.line1}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
