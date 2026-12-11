import React from 'react';
import { Link } from 'react-router-dom';

export const DualSolutionsBanner: React.FC = () => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative overflow-hidden aspect-[16/11] bg-[#4A4541]">
          <img
            src="/images/products/vrf-003.jpg"
            alt="Modular steel kitchens and metal wall cupboards in Visakhapatnam"
            width={680}
            height={468}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-6 bottom-6 sm:inset-x-12 sm:bottom-8 bg-[#4A4541]/68 backdrop-blur-[2px] text-white px-6 py-7 text-center max-w-md mx-auto">
            <p className="text-xs font-medium tracking-wide text-white/90">
              Modular Steel Kitchens
            </p>
            <h2 className="text-2xl sm:text-[28px] font-medium mt-1.5 leading-snug">
              Looking for a termite-proof kitchen?
            </h2>
            <Link
              to="/category/residential"
              className="mt-5 inline-flex flex-col items-center text-xs sm:text-sm font-semibold text-white hover:text-[#FF5D55] transition-colors"
            >
              <span>Book a consultation</span>
              <span className="block w-8 h-[1.5px] bg-white mt-1.5" />
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden aspect-[16/11] bg-[#4A4541]">
          <img
            src="/images/products/lab-work-table.jpg"
            alt="Custom SS 316 pharma lab workbenches and institutional turnkey spaces"
            width={680}
            height={468}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-6 bottom-6 sm:inset-x-12 sm:bottom-8 bg-[#4A4541]/68 backdrop-blur-[2px] text-white px-6 py-7 text-center max-w-md mx-auto">
            <p className="text-xs font-medium tracking-wide text-white/90">
              Campus, Plant &amp; Lab Turnkey
            </p>
            <h2 className="text-2xl sm:text-[28px] font-medium mt-1.5 leading-snug">
              Looking to outfit your workspace?
            </h2>
            <Link
              to="/contact"
              className="mt-5 inline-flex flex-col items-center text-xs sm:text-sm font-semibold text-white hover:text-[#FF5D55] transition-colors"
            >
              <span>Request site measurement</span>
              <span className="block w-8 h-[1.5px] bg-white mt-1.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
