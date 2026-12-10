import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const DualSolutionsBanner: React.FC = () => {
  return (
    <section className="py-6 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Banner: Custom Kitchens / Residential & Metal Wall Cupboards */}
        <div className="relative rounded-2xl overflow-hidden min-h-[300px] bg-[#2B2724] group">
          <img
            src="/images/products/vrf-003.jpg"
            alt="Modular Steel Kitchens & Metal Wall Cupboards"
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1715]/95 via-[#1A1715]/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E8C57B]">
              Residential & Custom Steel
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mt-1">
              Termite-Proof Modular Kitchens & Wall Cupboards
            </h3>
            <p className="text-xs sm:text-sm text-white/85 mt-2 max-w-md">
              Built in JSW / TATA galvanized steel & SS 304 with Ebco soft-close hardware and rayal-peg wall installation.
            </p>
            <Link
              to="/category/residential"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold btn-interio-primary"
            >
              <span>Explore Residential Range</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Banner: Pharma Labs, Cleanrooms & Custom Sheet Metal */}
        <div className="relative rounded-2xl overflow-hidden min-h-[300px] bg-[#0E2C68] group">
          <img
            src="/images/products/lab-work-table.jpg"
            alt="Custom Pharma Lab & Hospital Furniture"
            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09152E]/95 via-[#09152E]/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E8C57B]">
              Pharma, Hospital & OEM Sheet-Metal
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mt-1">
              Need Custom SS 316 Lab Benches or Bulk Turnkey?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 mt-2 max-w-md">
              Share your CAD layout or department tender specs—we fabricate laboratory tables, hospital cots, pressed steel doors & compactors to order.
            </p>
            <Link
              to="/category/hospital-pharma"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold btn-interio-primary"
            >
              <span>Explore Hospital & Pharma</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
