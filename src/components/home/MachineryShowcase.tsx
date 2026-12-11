import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { MACHINERY } from '../../data/machinery';

export const MachineryShowcase: React.FC = () => {
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 space-y-12">
        {/* Interio Split Promo Strip (Image Left + Warm Sand Block Right with Outlined Button) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#F6F4EF] overflow-hidden">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#EAECF0] overflow-hidden">
            <img
              src="/images/products/vrf-003.jpg"
              alt="Custom modular steel furniture and wardrobes manufactured at Venkatadri Industries Visakhapatnam"
              width={680}
              height={420}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center items-start">
            <h2 className="text-[26px] sm:text-[32px] font-medium text-[#1E222B] leading-[1.2] tracking-[-0.015em]">
              Upgrade Your Facility, Custom Steel Built to Spec
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5C626E] mt-3 leading-relaxed max-w-md">
              From single storewells to 500-desk campus tenders — order custom 14–22G sheet thicknesses, laser-perforated logos, and 40–60 micron powder coat colors directly from our Autonagar plant.
            </p>
            <Link
              to="/machinery"
              className="mt-7 h-11 px-8 text-xs font-semibold btn-secondary shadow-sm"
            >
              Explore Now
            </Link>
          </div>
        </div>

        {/* Crisp 4-Machine Precision Line */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[#082462]">
                In-house production infrastructure
              </p>
              <h3 className="text-2xl sm:text-[28px] font-medium text-[#1E222B] mt-0.5">
                Swiss Bystronic laser &amp; Japanese Amada CNC precision
              </h3>
            </div>
            <Link
              to="/machinery"
              className="text-xs font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] pb-0.5 self-start sm:self-auto whitespace-nowrap"
            >
              Inspect machinery specs
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MACHINERY.map((m) => (
              <Link
                key={m.id}
                to="/machinery"
                className="group border border-[#D1D6DE] hover:border-[#082462] hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(74,69,65,0.08)] bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#F6F4EF] p-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={m.image}
                    alt={`${m.name} (${m.origin}) at Venkatadri Industries Visakhapatnam`}
                    width={320}
                    height={240}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-mono text-[#5C626E]">{m.origin}</p>
                    <p className="text-sm font-medium text-[#1E222B] group-hover:text-[#082462] transition-colors mt-1">
                      {m.name}
                    </p>
                    <span className="block w-6 group-hover:w-14 h-[2px] bg-[#082462] mt-1.5 mb-2.5 transition-[width] duration-300" />
                    <ul className="space-y-1">
                      {m.specs.slice(0, 2).map((sp) => (
                        <li key={sp} className="flex items-start gap-1.5 text-xs text-[#5C626E]">
                          <Check className="w-3.5 h-3.5 text-[#082462] shrink-0 mt-0.5" strokeWidth={1.6} />
                          <span className="line-clamp-1">{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
