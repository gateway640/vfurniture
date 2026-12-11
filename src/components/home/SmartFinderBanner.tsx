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
    <section className="py-10 bg-[#F7F4EE]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="rounded-[16px] bg-[#0E2C68] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E8C57B] mb-1.5">Smart specification finder</p>
            <h2 className="text-2xl sm:text-[28px] font-medium tracking-[-0.015em] leading-tight">
              Find the right steel furniture for your facility
            </h2>
            <p className="text-sm text-white/80 mt-2 leading-relaxed">
              Filter our 57 models by sector and steel grade — fabricated from TATA, JSW, and Jindal raw materials.
            </p>
          </div>

          <form onSubmit={handleFind} className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto lg:min-w-[540px]">
            <div>
              <label className="block text-xs text-white/75 mb-1.5">Facility / Space</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full h-11 px-3 rounded-[8px] bg-white text-[#1F1B16] text-sm font-medium outline-none"
              >
                <option value="educational">School or College</option>
                <option value="office">Corporate Office</option>
                <option value="industrial">Factory or Warehouse</option>
                <option value="hospital-pharma">Hospital or Pharma Lab</option>
                <option value="seating">Auditorium Seating</option>
                <option value="residential">Home & Modular</option>
                <option value="customized">Doors & Fire Safety</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-white/75 mb-1.5">Material Grade</label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full h-11 px-3 rounded-[8px] bg-white text-[#1F1B16] text-sm font-medium outline-none"
              >
                <option value="all">Any Steel / Grade</option>
                <option value="galvanized">Galvanized Iron (GI)</option>
                <option value="ss">SS 316 / 304 Stainless</option>
                <option value="crca">CRCA Sheet Steel</option>
                <option value="plb">Pre-Laminated Top</option>
              </select>
            </div>

            <div className="flex items-end">
              <button type="submit" className="w-full h-11 px-5 text-sm btn-primary cursor-pointer">
                <span>Match models</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              </button>
            </div>
          </form>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5E554A]">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#7B7266]">
            Direct Space Hubs:
          </span>
          <Link to="/shop-by-space/educational-campuses" className="hover:text-[#0E2C68] underline underline-offset-2">
            Educational Campuses
          </Link>
          <Link to="/shop-by-space/corporate-workspaces" className="hover:text-[#0E2C68] underline underline-offset-2">
            Corporate Workspaces
          </Link>
          <Link to="/shop-by-space/industrial-warehouses" className="hover:text-[#0E2C68] underline underline-offset-2">
            Industrial Warehouses
          </Link>
          <Link to="/shop-by-space/hospital-and-pharma-cleanrooms" className="hover:text-[#0E2C68] underline underline-offset-2">
            SS 316 Pharma &amp; Hospitals
          </Link>
          <Link to="/furniture-in-vizag" className="hover:text-[#0E2C68] underline underline-offset-2">
            Furniture in Vizag
          </Link>
        </div>
      </div>
    </section>
  );
};
