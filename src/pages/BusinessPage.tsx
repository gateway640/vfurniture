import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileSpreadsheet } from 'lucide-react';
import { ProductItem, PRODUCTS } from '../data/products';
import { SECTOR_SOLUTIONS } from '../data/categories';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import { FlagshipSectors } from '../components/home/FlagshipSectors';
import { StatsBand } from '../components/home/StatsBand';
import { MachineryShowcase } from '../components/home/MachineryShowcase';
import { FactoryVisitCTA } from '../components/home/FactoryVisitCTA';
import { COMPANY } from '../data/company';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { getBusinessMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

export const BusinessPage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const institutionalTop = PRODUCTS.filter((p) =>
    ['VEF 001', 'VEF 007', 'VOF 001', 'VOF 005', 'VOF 006', 'VIF 003', 'VIF 004', 'VPH 001'].includes(p.sku)
  );
  const meta = getBusinessMeta();
  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'For Businesses', path: '/business' },
      ]),
    ],
    []
  );

  return (
    <>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <section className="relative bg-[#1E222B] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/hero/hero-office-workstation.jpg"
            alt="Venkatadri Industries B2B office and campus steel furniture fabrication"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs
              theme="dark"
              items={[{ name: 'Home', path: '/' }, { name: 'For Businesses & Tenders' }]}
              className="mb-4"
            />
            <p className="text-sm font-medium text-[#E5C17B] mb-3">
              B2B & institutional procurement
            </p>
            <h1 className="text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
              Workspaces, campuses, and plants engineered in steel.
            </h1>
            <p className="text-sm sm:text-base text-white/80 mt-4 leading-relaxed max-w-2xl">
              Direct factory partner for universities, schools, corporate offices, pharma labs, hospitals, and steel plants. Tender-ready specifications with ISO, BIFMA, GreenGuard, MSME, and GST ({COMPANY.gstNo}).
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="h-11 px-6 text-sm btn-primary border border-[#E5C17B]/65">
                <FileSpreadsheet className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <span>Submit bulk BOQ</span>
              </Link>
              <Link to="/products" className="h-11 px-6 text-sm btn-secondary">
                Browse 57 models
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/8 border border-white/15 rounded-[2px] p-6 space-y-3">
            <h2 className="text-base font-medium text-[#E5C17B]">4-stage B2B execution</h2>
            {[
              'Site feasibility, layout measurements, and prototype samples',
              'Bystronic fiber laser cutting & Amada CNC press brake forming',
              'Multi-tank chemical anti-rust treatment & 40–60 micron curing',
              'On-site rayal-peg wall mounting, compactor tracks & handover',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-white/85">
                <Check className="w-4 h-4 text-[#E5C17B] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F4EF]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#1E222B] mb-8 tracking-[-0.015em]">
            Solutions for every institutional sector
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECTOR_SOLUTIONS.map((sec) => (
              <Link
                key={sec.id}
                to={`/solutions/${sec.slug}`}
                className="group bg-white rounded-[2px] border border-[#D1D6DE] overflow-hidden flex flex-col hover:border-[#1E222B]/40 transition-colors p-3"
              >
                <div className="aspect-[16/10] bg-white rounded-[2px] overflow-hidden">
                  <img
                    src={sec.heroImage}
                    alt={`${sec.title} — ${sec.subtitle}`}
                    width={480}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-2.5 pt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-medium text-[#1E222B] group-hover:text-[#1E222B]">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-[#5C626E] mt-1.5 leading-relaxed">{sec.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#1E222B]">
                    <span>Explore solution</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#5C626E]">Tender-grade specs</p>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#1E222B] mt-1 tracking-[-0.015em]">
                High-volume B2B models
              </h2>
            </div>
            <Link to="/products" className="text-sm font-medium text-[#1E222B] hover:text-[#082462] whitespace-nowrap">
              All products →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {institutionalTop.map((p) => (
              <ProductCard key={p.sku} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      <FlagshipSectors />
      <StatsBand />
      <MachineryShowcase />
      <FactoryVisitCTA />
      <RelatedLinksBlock excludePath="/business" />

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
};
