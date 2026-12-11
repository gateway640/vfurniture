import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ShieldCheck, Wrench } from 'lucide-react';
import { SERVICES } from '../../data/services';

const ICONS = [Layers, ShieldCheck, Wrench];

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-14 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-14">
          <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
            Furniture &amp; fabrication services
          </h2>
          <Link
            to="/services"
            className="text-[14px] font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] hover:border-[#082462] pb-0.5 whitespace-nowrap transition-colors"
          >
            View all
          </Link>
        </div>

        {/* Exact Interio Outlined Card Row with Animated Top Icon Badge & Coral Underline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((svc, idx) => {
            const IconComp = ICONS[idx % ICONS.length];
            return (
              <Link
                key={svc.id}
                to="/services"
                className="group relative bg-white border border-[#C4CBD5] hover:border-[#082462] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(74,69,65,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] px-6 pb-8 pt-10 text-center flex flex-col justify-between"
              >
                <div className="w-14 h-14 rounded-full bg-[#F7F3EA] border border-[#E4D8BD] group-hover:bg-[#082462] group-hover:border-[#082462] text-[#082462] group-hover:text-white group-hover:scale-110 transition-all duration-300 flex items-center justify-center mx-auto -mt-17 mb-5">
                  <IconComp className="w-6 h-6" strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="text-lg font-medium text-[#082462]">{svc.title}</h3>
                  <p className="text-xs sm:text-sm text-[#1E222B] mt-2 leading-relaxed max-w-xs mx-auto">
                    {svc.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex flex-col items-center text-xs sm:text-sm font-medium text-[#1E222B] group-hover:text-[#082462] transition-colors mx-auto">
                  <span>Read More</span>
                  <span className="block w-8 group-hover:w-16 h-[1.5px] bg-[#C29A53] group-hover:bg-[#082462] mt-1 transition-all duration-300" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
