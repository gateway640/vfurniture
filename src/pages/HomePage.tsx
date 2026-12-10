import React, { useState } from 'react';
import { ProductItem } from '../data/products';
import { QuickSpecModal } from '../components/common/QuickSpecModal';
import { HeroSlider } from '../components/home/HeroSlider';
import { QuickCategoryStrip } from '../components/home/QuickCategoryStrip';
import { TabbedCatalogExplorer } from '../components/home/TabbedCatalogExplorer';
import { SmartFinderBanner } from '../components/home/SmartFinderBanner';
import { InteractiveLookbook } from '../components/home/InteractiveLookbook';
import { FlagshipSectors } from '../components/home/FlagshipSectors';
import { DualSolutionsBanner } from '../components/home/DualSolutionsBanner';
import { BestSellersSection } from '../components/home/BestSellersSection';
import { StatsBand } from '../components/home/StatsBand';
import { MachineryShowcase } from '../components/home/MachineryShowcase';
import { BrandPartnersStrip } from '../components/home/BrandPartnersStrip';
import { ServicesSection } from '../components/home/ServicesSection';
import { TestimonialsAndValues } from '../components/home/TestimonialsAndValues';
import { FactoryVisitCTA } from '../components/home/FactoryVisitCTA';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { COMPANY } from '../data/company';

export const HomePage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  return (
    <>
      <HeroSlider />
      <QuickCategoryStrip />
      <TabbedCatalogExplorer onQuickView={setQuickViewProduct} />
      <SmartFinderBanner />
      <InteractiveLookbook />
      <FlagshipSectors />
      <DualSolutionsBanner />
      <BestSellersSection onQuickView={setQuickViewProduct} />
      <StatsBand />
      <MachineryShowcase />
      <BrandPartnersStrip />
      <ServicesSection />
      <TestimonialsAndValues />
      <FactoryVisitCTA />
      <FaqAccordion />

      {/* Interio-style SEO & Engineering Overview Block */}
      <section className="py-10 bg-white border-t border-[#EAE1D5]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 text-xs text-[#6B645E] space-y-2.5 leading-relaxed">
          <h2 className="text-base font-bold text-[#2F2B28]">
            {COMPANY.firmName} ({COMPANY.domain}) — Steel, Institutional, Industrial & Office Furniture Manufacturer in Visakhapatnam
          </h2>
          <p>
            Located at {COMPANY.address.full}, {COMPANY.firmName} manufactures precision sheet-metal and tubular steel furniture across Educational Benches (VEF 001–009), Seating & Auditorium Chairs (VSS 001–012), Office Storewells, Compactors & Modular Workstations (VOF 001–010), Industrial Heavy-Duty Racks, 15-Door Personal Lockers, Canteen SS 316 Dining Tables, Hostel Bunk Beds & Library Book Stacks (VIF 001–009), Residential Steel Wardrobes & Modular Kitchens (VRF 001–006), plus Hospital Cots, Pharma Cleanroom Lab Tables, Pressed Steel Doors, and Fire-Rated Cabinets (VCF / VHF / VPH series).
          </p>
        </div>
      </section>

      <QuickSpecModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};
