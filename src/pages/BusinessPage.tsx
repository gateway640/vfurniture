import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileSpreadsheet, Building2 } from 'lucide-react';
import { ProductItem, PRODUCTS } from '../data/products';
import { SECTOR_SOLUTIONS } from '../data/categories';
import { ProductCard } from '../components/common/ProductCard';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import { FlagshipSectors } from '../components/home/FlagshipSectors';
import { StatsBand } from '../components/home/StatsBand';
import { MachineryShowcase } from '../components/home/MachineryShowcase';
import { FactoryVisitCTA } from '../components/home/FactoryVisitCTA';
import { COMPANY } from '../data/company';

export const BusinessPage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const institutionalTop = PRODUCTS.filter((p) =>
    ['VEF 001', 'VEF 007', 'VOF 001', 'VOF 005', 'VOF 006', 'VIF 003', 'VIF 004', 'VPH 001'].includes(p.sku)
  );

  return (
    <>
      {/* B2B Hero mirroring interio.com/business/ */}
      <section className="relative bg-[#091E4A] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="/images/hero/hero-office-workstation.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#E8C57B] mb-4">
              <Building2 className="w-4 h-4" />
              <span>B2B & Institutional Procurement Portal</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Workspaces, Campuses & Plants Reimagined with Steel Precision.
            </h1>
            <p className="text-sm sm:text-lg text-white/85 mt-4 leading-relaxed max-w-2xl">
              Direct factory partner for Universities, Schools, Corporate Offices, Pharma Labs, Hospitals, and Steel Plants. Tender-ready specifications with ISO, BIFMA, GreenGuard, MSME & GST ({COMPANY.gstNo}).
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="px-6 py-3.5 text-sm font-bold inline-flex items-center gap-2 btn-interio-primary">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Submit Tender / Bulk BOQ</span>
              </Link>
              <Link
                to="/products"
                className="px-6 py-3.5 text-sm font-bold rounded-[20px_3px_3px_3px] bg-white text-[#0E2C68] hover:bg-[#F5F0EA]"
              >
                Browse All 57+ SKUs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#E8C57B]">4-Stage B2B Execution Advantage</h2>
            {[
              'Planning with Purpose — Site feasibility, layout measurements & sample prototypes',
              'Precision CNC Engineering — Bystronic laser cutting & Amada zero-tolerance bending',
              'Anti-Corrosion Protection — Chemical pre-treatment & 40–60 micron powder coating',
              'Turnkey Installation — Rayal-peg wall mounting, compactor rail setup & post-sale care',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#FF5D55] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sector Cards */}
      <section className="py-14 bg-[#F5F0EA]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mb-8">
            B2B Solutions for Every Institutional Sector
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECTOR_SOLUTIONS.map((sec) => (
              <Link
                key={sec.id}
                to={`/solutions/${sec.slug}`}
                className="group bg-white rounded-2xl border border-[#E3DDD6] overflow-hidden flex flex-col hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/10] bg-white overflow-hidden">
                  <img
                    src={sec.heroImage}
                    alt={sec.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#0E2C68] group-hover:text-[#FF5D55]">
                      {sec.title}
                    </h3>
                    <p className="text-xs text-[#6B645E] mt-1.5 leading-relaxed">{sec.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0E2C68]">
                    <span>Explore Solution</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* High-Volume B2B Models */}
      <section className="py-14 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
                Tender-Grade Specs
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mt-1">
                High-Volume B2B & Government Models
              </h2>
            </div>
            <Link to="/products" className="text-sm font-bold text-[#0E2C68] hover:text-[#FF5D55]">
              All Products →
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

      <QuickSpecModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
};
