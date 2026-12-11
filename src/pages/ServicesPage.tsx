import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { FAQS } from '../data/company';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFaqSchema } from '../lib/seo/schemas';

export const ServicesPage: React.FC = () => {
  const meta = getStaticPageMeta(
    '/services',
    'Custom Sheet-Metal Fabrication & Powder Coating Services',
    'Custom CAD sheet-metal OEM builds, chemical anti-rust phosphating & 40-60 micron powder coating, campus bench & movable compactor installation in Vizag.'
  );
  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
      buildFaqSchema(FAQS),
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
      <section className="bg-[#1F1B16] text-white py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[{ name: 'Home', path: '/' }, { name: 'Services' }]}
            className="mb-4"
          />
          <p className="text-sm font-medium text-[#E8C57B]">
            Fabrication, finishing & after-purchase care
          </p>
          <h1 className="text-3xl sm:text-5xl font-medium mt-2 max-w-3xl tracking-[-0.02em]">
            Manufacturing & institutional services
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
            Bespoke sheet-metal OEM builds, in-house chemical anti-rust powder coating, and complete campus or compactor installation.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc) => (
            <div key={svc.id} className="rounded-[14px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] overflow-hidden flex flex-col p-3">
              <div className="aspect-[16/10] bg-white rounded-[8px] p-4 flex items-center justify-center border border-[rgba(31,27,22,0.06)]">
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
                  <h2 className="text-xl font-medium text-[#1F1B16] mt-1">{svc.title}</h2>
                  <p className="text-sm text-[#5E554A] mt-2 leading-relaxed">{svc.description}</p>
                  <ul className="mt-4 space-y-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-[#1F1B16]">
                        <Check className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="mt-6 h-10 px-4 text-xs btn-navy">
                  <span>Book service or custom enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqAccordion />
      <RelatedLinksBlock excludePath="/services" />
    </div>
  );
};
