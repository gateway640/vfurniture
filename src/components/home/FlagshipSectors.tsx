import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CLIENTS } from '../../data/clientsAndPartners';

export const FlagshipSectors: React.FC = () => {
  return (
    <>
      {/* Exact Interio Asymmetric Split Section: "Shop for your business" */}
      <section className="bg-white border-y border-[#E1E5EB]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-12 lg:py-16">
            <p className="text-xs sm:text-sm font-medium text-[#082462] mb-2">
              Shop for your business
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-medium text-[#1E222B] leading-[1.16] tracking-[-0.015em] max-w-md">
              We enhance modern businesses and working environments
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5C626E] mt-3 leading-relaxed max-w-md">
              Your campus, hospital, office, or plant demands dependable engineering. We manufacture ISO, BIFMA, and GreenGuard compliant systems with factory-direct custom fabrication.
            </p>
            <Link to="/business" className="mt-7 h-12 px-8 text-sm btn-primary">
              <span>Go to business</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="lg:col-span-6 h-[320px] sm:h-[440px] bg-[#F6F4EF] overflow-hidden">
            <img
              src="/images/products/mvgr-student-bench-real.jpg"
              alt="Venkatadri Industries B2B institutional furniture installation"
              width={720}
              height={460}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interio Everyday Living 5-Tile Bento Showcase + 13 Client Strip */}
      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4 mb-7">
            <h2 className="text-[28px] sm:text-[34px] font-medium text-[#1E222B] tracking-[-0.015em]">
              Venkatadri across institutions
            </h2>
            <Link
              to="/clients"
              className="text-[14px] font-medium text-[#1E222B] hover:text-[#082462] border-b border-[#1E222B] pb-0.5 whitespace-nowrap"
            >
              View all 13 clients
            </Link>
          </div>

          {/* 5-Panel Bento Grid matching Interio Screenshot 12 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-10">
            <div className="md:col-span-6 grid grid-cols-2 gap-3">
              <Link to="/category/educational" className="group relative aspect-square bg-[#F6F4EF] overflow-hidden ring-1 ring-inset ring-transparent hover:ring-[#082462]/35 transition-all">
                <img
                  src="/images/products/vef-001.jpg"
                  alt="VEF 001 Student Modesty Bench for colleges"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="absolute bottom-3 left-3 bg-white/95 group-hover:bg-[#082462] group-hover:text-white px-2.5 py-1 text-xs font-medium text-[#1E222B] transition-colors duration-200">
                  Campus Benches
                </span>
              </Link>
              <Link to="/category/office" className="group relative aspect-square bg-[#F6F4EF] overflow-hidden ring-1 ring-inset ring-transparent hover:ring-[#082462]/35 transition-all">
                <img
                  src="/images/products/vof-006.jpg"
                  alt="Modular Office Work Station with Storage"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="absolute bottom-3 left-3 bg-white/95 group-hover:bg-[#082462] group-hover:text-white px-2.5 py-1 text-xs font-medium text-[#1E222B] transition-colors duration-200">
                  Modular Offices
                </span>
              </Link>
              <Link to="/category/industrial" className="group relative aspect-square bg-[#F6F4EF] overflow-hidden ring-1 ring-inset ring-transparent hover:ring-[#082462]/35 transition-all">
                <img
                  src="/images/products/vif-003.jpg"
                  alt="Heavy-Duty Industrial Multi-Bent Store Rack"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain p-4 mix-blend-multiply group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="absolute bottom-3 left-3 bg-white/95 group-hover:bg-[#082462] group-hover:text-white px-2.5 py-1 text-xs font-medium text-[#1E222B] transition-colors duration-200">
                  Warehouse Racks
                </span>
              </Link>
              <Link to="/category/residential" className="group relative aspect-square bg-[#F6F4EF] overflow-hidden ring-1 ring-inset ring-transparent hover:ring-[#082462]/35 transition-all">
                <img
                  src="/images/products/vrf-003.jpg"
                  alt="Modular Steel Kitchen Cabinets"
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="absolute bottom-3 left-3 bg-white/95 group-hover:bg-[#082462] group-hover:text-white px-2.5 py-1 text-xs font-medium text-[#1E222B] transition-colors duration-200">
                  Modular Steel Kitchens
                </span>
              </Link>
            </div>

            <Link
              to="/category/hospital-pharma"
              className="md:col-span-6 group relative min-h-[320px] bg-[#F6F4EF] overflow-hidden block"
            >
              <img
                src="/images/products/lab-work-table.jpg"
                alt="SS 316 Pharma and Hospital Cleanroom Furniture"
                width={680}
                height={680}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/85">Hospital &amp; Cleanrooms</p>
                <p className="text-xl font-medium mt-0.5 group-hover:text-[#E5C17B] transition-colors">SS 316 Lab Workbenches &amp; Patient Wards</p>
              </div>
            </Link>
          </div>

          {/* 13 Client Logos Strip */}
          <div className="border border-[#D1D6DE] bg-[#FAF8F5] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <h3 className="text-base font-medium text-[#1E222B]">
                Premier universities, enterprises &amp; public bodies supplied
              </h3>
              <Link
                to="/clients"
                className="text-xs font-medium text-[#082462] hover:underline whitespace-nowrap"
              >
                See full deployment list →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {CLIENTS.map((client) => (
                <div
                  key={client.id}
                  title={`${client.name} — ${client.workDelivered}`}
                  className="bg-white border border-[#E1E5EB] p-3 flex flex-col items-center justify-center text-center"
                >
                  <div className="h-12 w-full flex items-center justify-center">
                    <img
                      src={client.logo}
                      alt={`${client.name} — institutional client of Venkatadri Industries`}
                      width={140}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <span className="mt-2 text-[11px] font-medium text-[#5C626E] line-clamp-1">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
