import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ShieldCheck, Wrench } from 'lucide-react';
import { SERVICES } from '../../data/services';

const ICONS = [Layers, ShieldCheck, Wrench];

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-14 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-12">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#4A4541] tracking-[-0.015em]">
            Furniture &amp; fabrication services
          </h2>
          <Link
            to="/services"
            className="text-[14px] font-medium text-[#4A4541] hover:text-[#FF5D55] border-b border-[#4A4541] hover:border-[#FF5D55] pb-0.5 whitespace-nowrap"
          >
            View all
          </Link>
        </div>

        {/* Exact Interio Outlined Card Row with Top-Overlapping Pale Coral Icon Badge */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc, idx) => {
            const IconComp = ICONS[idx % ICONS.length];
            return (
              <div
                key={svc.id}
                className="relative bg-white border border-[#C9C1B7] px-6 pb-8 pt-10 text-center flex flex-col justify-between"
              >
                <div className="w-14 h-14 rounded-full bg-[#FFF2F1] border border-[#F8D8D5] flex items-center justify-center text-[#FF5D55] mx-auto -mt-17 mb-5">
                  <IconComp className="w-6 h-6" strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="text-lg font-medium text-[#FF5D55]">{svc.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4A4541] mt-2 leading-relaxed max-w-xs mx-auto">
                    {svc.description}
                  </p>
                </div>

                <Link
                  to="/services"
                  className="mt-6 inline-flex flex-col items-center text-xs sm:text-sm font-medium text-[#4A4541] hover:text-[#FF5D55] transition-colors mx-auto"
                >
                  <span>Read More</span>
                  <span className="block w-8 h-[1.5px] bg-[#4A4541] mt-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
