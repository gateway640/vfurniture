import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';

const HELP_GROUPS = [
  {
    id: 'educational',
    label: 'Classroom & Campuses',
    tiles: [
      { title: 'Student Modesty Benches', to: '/product/vef-001', image: '/images/products/vef-001.jpg' },
      { title: 'Dual & Desk Benches', to: '/product/vef-005', image: '/images/products/vef-005.jpg' },
      { title: 'Library Book Stacks', to: '/product/vif-007', image: '/images/products/vif-007.jpg' },
      { title: 'Lecture Pad Chairs', to: '/product/vss-008', image: '/images/products/vss-008.jpg' },
    ],
  },
  {
    id: 'office',
    label: 'Office & Study',
    tiles: [
      { title: 'Modular Workstations', to: '/product/vof-006', image: '/images/products/vof-006.jpg' },
      { title: 'Steel Storewells', to: '/product/vof-001', image: '/images/products/vof-001.jpg' },
      { title: 'Movable Compactors', to: '/product/vof-005', image: '/images/products/vof-005.jpg' },
      { title: 'Executive Tables', to: '/product/vof-009', image: '/images/products/vof-009.jpg' },
    ],
  },
  {
    id: 'seating',
    label: 'Seating & Chairs',
    tiles: [
      { title: 'Medium Back Chairs', to: '/product/vss-002', image: '/images/products/vss-002.jpg' },
      { title: 'Revolving Task Chairs', to: '/product/vss-005', image: '/images/products/vss-005.jpg' },
      { title: 'SS Seater Tandems', to: '/product/vss-011', image: '/images/products/vss-011.jpg' },
      { title: 'Airport Sofas', to: '/product/vss-012', image: '/images/products/vss-012.jpg' },
    ],
  },
  {
    id: 'industrial',
    label: 'Industrial & Racks',
    tiles: [
      { title: 'Heavy-Duty Racks', to: '/product/vif-003', image: '/images/products/vif-003.jpg' },
      { title: 'Slotted Angle Racks', to: '/product/vif-001', image: '/images/products/vif-001.jpg' },
      { title: '15/18 Door Lockers', to: '/product/vif-004', image: '/images/products/vif-004.jpg' },
      { title: 'SS 316 Canteens', to: '/product/vif-005', image: '/images/products/vif-005.jpg' },
    ],
  },
  {
    id: 'hospital-pharma',
    label: 'Hospital & Pharma',
    tiles: [
      { title: 'Pharma Lab Tables', to: '/product/vph-001', image: '/images/products/lab-work-table.jpg' },
      { title: 'Patient Beds & Cots', to: '/product/vcf-004', image: '/images/products/vcf-004.jpg' },
      { title: 'SS 304 Bedside Lockers', to: '/product/vcf-006', image: '/images/products/vcf-006.jpg' },
      { title: 'Cleanroom SS Trolleys', to: '/product/vph-002', image: '/images/products/ss-trolley.jpg' },
    ],
  },
  {
    id: 'residential',
    label: 'Almirahs & Home',
    tiles: [
      { title: 'Wardrobe Storewells', to: '/product/vrf-001', image: '/images/products/vrf-001.jpg' },
      { title: 'Steel King/Queen Beds', to: '/product/vrf-002', image: '/images/products/vrf-002.jpg' },
      { title: 'Modular Steel Kitchens', to: '/product/vrf-003', image: '/images/products/vrf-003.jpg' },
      { title: 'Wall-Mount Cupboards', to: '/product/vrf-005', image: '/images/products/vrf-005.jpg' },
    ],
  },
];

export const QuickCategoryStrip: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HELP_GROUPS[activeIdx];
  const catMeta = CATEGORIES.find((c) => c.slug === current.id);

  return (
    <section className="py-14 bg-[#F6F4EF]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
            How can we help you?
          </h2>
          {catMeta && (
            <Link
              to={`/category/${catMeta.slug}`}
              className="text-xs font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] hover:border-[#082462] pb-0.5 whitespace-nowrap self-start sm:self-auto"
            >
              Explore {catMeta.shortName}
            </Link>
          )}
        </div>

        {/* Interio Partitioned Sharp Tab Bar (Single Outer Box, Divided Columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#C4CBD5] divide-y sm:divide-y-0 sm:divide-x divide-[#C4CBD5] mb-8">
          {HELP_GROUPS.map((grp, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={grp.id}
                onClick={() => setActiveIdx(idx)}
                className={`py-3.5 px-4 text-center text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1E222B] font-semibold'
                    : 'bg-[#F6F4EF] text-[#5C626E] hover:text-[#1E222B]'
                }`}
              >
                {grp.label}
              </button>
            );
          })}
        </div>

        {/* 4-Up Sharp Landscape Photo Cards + Animated Coral Underline */}
        <div key={current.id} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-panel-enter">
          {current.tiles.map((tile) => (
            <Link key={tile.title} to={tile.to} className="group block">
              <div className="aspect-[16/10] bg-white overflow-hidden ring-1 ring-inset ring-[#E1E5EB] group-hover:ring-[#082462]/45 transition-all duration-300">
                <img
                  src={tile.image}
                  alt={`${tile.title} by Venkatadri Industries Visakhapatnam`}
                  width={360}
                  height={225}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-3 mix-blend-multiply group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>
              <div className="pt-3">
                <p className="text-[15px] font-medium text-[#1E222B] group-hover:text-[#082462] transition-colors duration-200">
                  {tile.title}
                </p>
                <span className="block w-7 group-hover:w-16 h-[2px] bg-[#C29A53] mt-1 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </div>
            </Link>
          ))}
        </div>

        {/* Thin Horizontal Coral Progress Bar */}
        <div className="mt-10 max-w-3xl mx-auto h-[2px] bg-[#D8DCE3] relative overflow-hidden">
          <div
            className="h-full bg-[#082462] transition-all duration-300"
            style={{
              width: `${100 / HELP_GROUPS.length}%`,
              marginLeft: `${(activeIdx * 100) / HELP_GROUPS.length}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
};
