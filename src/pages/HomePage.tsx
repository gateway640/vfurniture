import React, { useMemo, useState } from 'react';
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
import { COMPANY, FAQS } from '../data/company';
import { SeoHead } from '../components/seo/SeoHead';
import { RelatedLinksBlock } from '../components/seo/RelatedLinksBlock';
import { getHomeMeta } from '../lib/seo/metadata';
import {
  buildFaqSchema,
  buildFurnitureStoreSchema,
  buildWebsiteSchema,
} from '../lib/seo/schemas';

export const HomePage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const meta = getHomeMeta();
  const schemas = useMemo(
    () => [buildFurnitureStoreSchema(), buildWebsiteSchema(), buildFaqSchema(FAQS)],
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

      <section className="py-10 bg-white border-t border-[rgba(31,27,22,0.09)]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 text-xs text-[#5E554A] space-y-2 leading-relaxed">
          <h2 className="text-sm font-medium text-[#1F1B16]">
            {COMPANY.firmName} ({COMPANY.domain}) — Steel, institutional, industrial, and office furniture manufacturer in Visakhapatnam
          </h2>
          <p>
            Located at {COMPANY.address.full}, {COMPANY.firmName} manufactures precision sheet-metal and tubular steel furniture across Educational Benches (VEF 001–009), Seating & Auditorium Chairs (VSS 001–012), Office Storewells, Compactors & Modular Workstations (VOF 001–010), Industrial Heavy-Duty Racks, 15-Door Personal Lockers, Canteen SS 316 Dining Tables, Hostel Bunk Beds & Library Book Stacks (VIF 001–009), Residential Steel Wardrobes & Modular Kitchens (VRF 001–006), plus Hospital Cots, Pharma Cleanroom Lab Tables, Pressed Steel Doors, and Fire-Rated Cabinets (VCF / VHF / VPH series).
          </p>
        </div>
      </section>

      <RelatedLinksBlock excludePath="/" />

      <QuickSpecModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};
