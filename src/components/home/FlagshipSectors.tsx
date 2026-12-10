import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SECTOR_SOLUTIONS } from '../../data/categories';
import { CLIENTS } from '../../data/clientsAndPartners';
import { SectionHeader } from '../common/SectionHeader';

export const FlagshipSectors: React.FC = () => {
  const [activeId, setActiveId] = useState(SECTOR_SOLUTIONS[0].id);
  const current = SECTOR_SOLUTIONS.find((s) => s.id === activeId) || SECTOR_SOLUTIONS[0];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Our Flagship Sectors & Institutional Trust"
          title="Trusted by Premier Universities, Steel Plants & Hospitals"
          subtitle="Blending CNC design precision, heavy-gauge materials, and on-site installation for large campuses, industrial enterprises, and clinical facilities."
          ctaLabel="View All 13+ Clients"
          ctaTo="/clients"
        />

        {/* Interio B2B Vertical-Tab Showcase Pattern */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {SECTOR_SOLUTIONS.map((sec) => {
              const active = sec.id === activeId;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveId(sec.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0E2C68] text-white border-[#0E2C68] shadow-md'
                      : 'bg-[#FAF8F5] text-[#2F2B28] border-[#E3DDD6] hover:border-[#0E2C68]'
                  }`}
                >
                  <p className="text-sm font-bold">{sec.title}</p>
                  <p className={`text-xs mt-1 ${active ? 'text-white/80' : 'text-[#78716A]'}`}>
                    {sec.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 relative min-h-[260px] bg-white">
              <img
                src={current.heroImage}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF5D55]">
                  Sector Spotlight
                </span>
                <h3 className="text-2xl font-bold text-[#2F2B28] mt-1">{current.title}</h3>
                <p className="text-sm text-[#6B645E] mt-2 leading-relaxed">{current.summary}</p>
                <ul className="mt-4 space-y-2">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-[#4A4541]">
                      <CheckCircle2 className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/solutions/${current.slug}`}
                  className="px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 btn-interio-primary"
                >
                  <span>Explore Sector Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to={`/category/${current.slug}`}
                  className="px-4 py-2.5 text-xs font-bold btn-interio-outline"
                >
                  View Products
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* All 13 Real Client Logos Showcase (Cleanly Cropped from Brochure Page 2) */}
        <div className="rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0E2C68]">
                Our Esteemed Clients
              </span>
              <h3 className="text-xl font-bold text-[#2F2B28]">
                Institutions & Enterprises We Proudly Supply
              </h3>
            </div>
            <Link
              to="/clients"
              className="text-xs font-bold text-[#FF5D55] hover:underline inline-flex items-center gap-1"
            >
              <span>See Client Project Profiles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
            {CLIENTS.map((client) => (
              <div
                key={client.id}
                title={`${client.name} — ${client.workDelivered}`}
                className="bg-white rounded-xl border border-[#E3DDD6] p-3 flex flex-col items-center justify-center text-center hover:shadow-md hover:border-[#0E2C68]/40 transition-all"
              >
                <div className="h-14 w-full flex items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="mt-2 text-[10px] font-semibold text-[#6B645E] line-clamp-1">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
