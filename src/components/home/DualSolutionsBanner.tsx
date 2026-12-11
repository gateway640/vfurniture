import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const DualSolutionsBanner: React.FC = () => {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative rounded-[16px] overflow-hidden min-h-[300px] bg-[#1F1B16]">
          <img
            src="/images/products/vrf-003.jpg"
            alt="Modular steel kitchens and metal wall cupboards in Visakhapatnam"
            width={640}
            height={420}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171411]/95 via-[#171411]/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <p className="text-xs font-medium text-[#E8C57B]">Residential & custom steel</p>
            <h2 className="text-2xl font-medium mt-1 leading-snug">
              Modular kitchens & wall cupboards
            </h2>
            <p className="text-sm text-white/80 mt-2 max-w-md">
              Built in JSW and TATA galvanized steel with Ebco soft-close hardware and rayal-peg installation.
            </p>
            <Link to="/category/residential" className="mt-4 h-10 px-5 text-xs btn-primary">
              <span>Explore residential</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="relative rounded-[16px] overflow-hidden min-h-[300px] bg-[#0E2C68]">
          <img
            src="/images/products/lab-work-table.jpg"
            alt="Custom SS 316 pharma lab workbenches and hospital ward furniture"
            width={640}
            height={420}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09152E]/95 via-[#09152E]/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <p className="text-xs font-medium text-[#E8C57B]">Pharma, hospital & OEM</p>
            <h2 className="text-2xl font-medium mt-1 leading-snug">
              SS 316 lab benches & bulk turnkey
            </h2>
            <p className="text-sm text-white/80 mt-2 max-w-md">
              Share your CAD drawing or tender BOQ for custom lab workbenches, hospital cots, and pressed doors.
            </p>
            <Link to="/category/hospital-pharma" className="mt-4 h-10 px-5 text-xs btn-primary">
              <span>Explore hospital & pharma</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
