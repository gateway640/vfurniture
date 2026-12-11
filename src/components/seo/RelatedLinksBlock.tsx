import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface LinkEntry {
  label: string;
  to: string;
}

const LOCAL_VIZAG_LINKS: LinkEntry[] = [
  { label: 'Furniture Manufacturer in Vizag', to: '/furniture-in-vizag' },
  { label: 'Steel Furniture in Visakhapatnam', to: '/steel-furniture-visakhapatnam' },
  { label: 'Office Furniture in Vizag', to: '/office-furniture-vizag' },
  { label: 'Institutional & College Furniture Vizag', to: '/institutional-furniture-visakhapatnam' },
  { label: 'Factory Showroom Gajuwaka & Autonagar', to: '/furniture-near-gajuwaka-autonagar' },
  { label: 'Delivery Across MVP Colony, Madhurawada & Dwaraka Nagar', to: '/furniture-mvp-colony-madhurawada-dwaraka-nagar' },
];

const CONCEPT_AND_GUIDE_LINKS: LinkEntry[] = [
  { label: 'Educational Campuses & Hostel Bunks', to: '/shop-by-space/educational-campuses' },
  { label: 'Ergonomic Corporate & Office Workspaces', to: '/shop-by-space/corporate-workspaces' },
  { label: 'Heavy-Duty Industrial Racks & Lockers', to: '/shop-by-space/industrial-warehouses' },
  { label: 'SS 316 Hospital & Pharma Cleanrooms', to: '/shop-by-space/hospital-and-pharma-cleanrooms' },
  { label: 'Space-Saving Compactors & Bunk Systems', to: '/collections/space-saving-compactors-and-bunks' },
  { label: 'Coastal Rust-Proof GI Steel Collection', to: '/collections/rust-proof-coastal-steel-furniture' },
  { label: 'Guide: Steel vs Teak/Engineered Wood in Vizag Coastal Climate', to: '/guides/steel-vs-wood-furniture-coastal-weather-vizag' },
  { label: 'All Furniture Buying Guides', to: '/guides' },
];

interface RelatedLinksBlockProps {
  excludePath?: string;
  heading?: string;
}

export const RelatedLinksBlock: React.FC<RelatedLinksBlockProps> = ({
  excludePath,
  heading = 'Explore Related Furniture Concepts & Visakhapatnam Delivery Hubs',
}) => {
  const localLinks = LOCAL_VIZAG_LINKS.filter((item) => item.to !== excludePath);
  const conceptLinks = CONCEPT_AND_GUIDE_LINKS.filter((item) => item.to !== excludePath);

  return (
    <section
      aria-label={heading}
      className="bg-[#F6F4EF] border-t border-[#E1E5EB] py-12"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <p className="text-xs font-medium text-[#082462] mb-1">
          Visakhapatnam &amp; Andhra Pradesh Directory
        </p>
        <h2 className="text-xl sm:text-2xl font-medium text-[#1E222B] tracking-tight mb-7">
          {heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#D1D6DE] p-6">
            <h3 className="text-sm font-semibold text-[#1E222B] pb-2.5 border-b border-[#E1E5EB] mb-4">
              Popular Searches in Vizag &amp; Visakhapatnam
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 list-none p-0 m-0">
              {localLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-start gap-1.5 text-[13px] text-[#1E222B] hover:text-[#082462] transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#082462]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#D1D6DE] p-6">
            <h3 className="text-sm font-semibold text-[#1E222B] pb-2.5 border-b border-[#E1E5EB] mb-4">
              Related Furniture Spaces &amp; Buying Guides
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 list-none p-0 m-0">
              {conceptLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-start gap-1.5 text-[13px] text-[#1E222B] hover:text-[#082462] transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#1E222B] group-hover:text-[#082462]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
