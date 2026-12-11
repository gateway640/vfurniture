import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const SmartFinderBanner: React.FC = () => {
  const navigate = useNavigate();
  const [sector, setSector] = useState('educational');
  const [material, setMaterial] = useState('all');

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (material !== 'all') params.set('material', material);
    navigate(`/category/${sector}${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Centered Headline Block matching Interio "Upmods. Your Sofa, Your Way!" Editorial Strip */}
        <h2 className="text-center text-[28px] sm:text-[36px] font-medium text-[#1E222B] tracking-[-0.015em] mb-7">
          Modular Steel. Your Spec, Your Way!
        </h2>

        <div className="relative overflow-hidden bg-[#2F2A26] aspect-[16/7] max-h-[460px] w-full flex items-end">
          <img
            src="/images/machinery/dne-laser-cutting.jpg"
            alt="Precision Bystronic fiber laser steel furniture fabrication at Venkatadri Industries Autonagar"
            width={1280}
            height={560}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#26211D]/85 via-transparent to-transparent" />
          <div className="relative z-10 p-6 sm:p-10 w-full flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#E5C17B] font-semibold">
                In-house CNC fabrication · Autonagar, Visakhapatnam
              </p>
              <p className="text-lg sm:text-2xl font-medium mt-1">
                Custom dimensions, 14G–22G sheet gauges &amp; RAL powder coats built to order
              </p>
            </div>
            <Link to="/machinery" className="h-11 px-7 text-xs btn-primary shrink-0 self-start md:self-auto">
              Inspect CNC plant
            </Link>
          </div>
        </div>

        {/* Clean Specification Finder Bar underneath */}
        <form
          onSubmit={handleFind}
          className="mt-6 bg-[#F6F4EF] border border-[#D8DCE3] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-[#1E222B] mb-1.5">
              Select Facility / Space
            </label>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full h-10 px-3 bg-white border border-[#C4CBD5] text-sm text-[#1E222B] outline-none focus:border-[#082462]"
            >
              <option value="educational">School or Engineering College</option>
              <option value="office">Corporate Office &amp; Admin</option>
              <option value="industrial">Factory &amp; Warehouse</option>
              <option value="hospital-pharma">Hospital or Pharma Cleanroom</option>
              <option value="seating">Auditorium &amp; Terminal Seating</option>
              <option value="residential">Home Wardrobes &amp; Steel Kitchen</option>
              <option value="customized">Pressed Doors &amp; Fire Cabinets</option>
            </select>
          </div>

          <div className="md:col-span-4">
            <label className="block text-xs font-medium text-[#1E222B] mb-1.5">
              Preferred Steel / Material Grade
            </label>
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="w-full h-10 px-3 bg-white border border-[#C4CBD5] text-sm text-[#1E222B] outline-none focus:border-[#082462]"
            >
              <option value="all">All Grades (GI / CRCA / SS)</option>
              <option value="galvanized">Galvanized Iron (Coastal Rust-Proof)</option>
              <option value="ss">SS 316 / 304 Stainless Steel</option>
              <option value="crca">Prime TATA / JSW CRCA</option>
              <option value="plb">Steel + Action TESA PLB Top</option>
            </select>
          </div>

          <div className="md:col-span-4 flex items-center gap-3">
            <button type="submit" className="w-full h-10 px-6 text-sm btn-primary cursor-pointer">
              <span>Find Matching SKUs</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            </button>
          </div>

          <div className="md:col-span-12 pt-2 border-t border-[#D8DCE3] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#5C626E]">
            <span className="font-medium text-[#1E222B]">Direct Hubs:</span>
            <Link to="/shop-by-space/educational-campuses" className="hover:text-[#082462] underline underline-offset-2">
              Educational Campuses
            </Link>
            <Link to="/shop-by-space/corporate-workspaces" className="hover:text-[#082462] underline underline-offset-2">
              Corporate Workspaces
            </Link>
            <Link to="/shop-by-space/industrial-warehouses" className="hover:text-[#082462] underline underline-offset-2">
              Industrial Warehouses
            </Link>
            <Link to="/shop-by-space/hospital-and-pharma-cleanrooms" className="hover:text-[#082462] underline underline-offset-2">
              SS 316 Pharma &amp; Hospitals
            </Link>
            <Link to="/furniture-in-vizag" className="hover:text-[#082462] underline underline-offset-2">
              Furniture in Vizag
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};
