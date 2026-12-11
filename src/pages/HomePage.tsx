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

      {/* Exact Interio Top-to-Bottom Section Cadence */}
      <HeroSlider />
      <QuickCategoryStrip />
      <BestSellersSection onQuickView={setQuickViewProduct} />
      <SmartFinderBanner />
      <TabbedCatalogExplorer onQuickView={setQuickViewProduct} />
      <InteractiveLookbook />
      <DualSolutionsBanner />
      <MachineryShowcase />
      <StatsBand />
      <FactoryVisitCTA />
      <ServicesSection />
      <TestimonialsAndValues />
      <FlagshipSectors />
      <BrandPartnersStrip />
      <FaqAccordion />

      {/* Bottom SEO Narrative Strip matching Interio Screenshot 13/14 */}
      <section className="py-10 bg-white border-t border-[#4A4541]/40">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 text-xs text-[#78716A] space-y-3 leading-relaxed">
          <h2 className="text-xl sm:text-2xl font-medium text-[#4A4541]">
            Explore {COMPANY.firmName} Furniture Online
          </h2>
          <p className="text-[#4A4541] font-medium">
            Buy Direct-Factory Steel, Institutional &amp; Workspace Furniture in Visakhapatnam ({COMPANY.domain})
          </p>
          <p>
            Located at {COMPANY.address.full}, {COMPANY.firmName} manufactures precision sheet-metal and tubular steel furniture across Educational Modesty Benches (VEF 001–009), Seating &amp; Auditorium Chairs (VSS 001–012), Office Storewells, Movable Compactors &amp; Modular Workstations (VOF 001–010), Industrial Heavy-Duty Racks, 15/18-Door Personal Lockers, Canteen SS 316 Dining Tables, Hostel Bunk Beds &amp; Library Book Stacks (VIF 001–009), Residential Steel Wardrobes &amp; Modular Kitchens (VRF 001–006), plus Hospital Cots, Pharma Cleanroom Lab Tables, Pressed Steel Doors, and Fire-Rated Cabinets (VCF / VHF / VPH series).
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
