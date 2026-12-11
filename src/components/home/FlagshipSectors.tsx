import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SECTOR_SOLUTIONS } from '../../data/categories';
import { CLIENTS } from '../../data/clientsAndPartners';
import { SectionHeader } from '../common/SectionHeader';

export const FlagshipSectors: React.FC = () => {
  const [activeId, setActiveId] = useState(SECTOR_SOLUTIONS[0].id);
  const current = SECTOR_SOLUTIONS.find((s) => s.id === activeId) || SECTOR_SOLUTIONS[0];

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <SectionHeader
          eyebrow="Sectors & institutional deployments"
          title="Trusted by universities, plants, and hospitals"
          subtitle="CNC-engineered furniture delivered across campuses, industrial corridors, and clinical facilities."
          ctaLabel="View all 13 clients"
          ctaTo="/clients"
        />

        {/* Vertical Tabs + Sector Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {SECTOR_SOLUTIONS.map((sec) => {
              const active = sec.id === activeId;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveId(sec.id)}
                  className={`text-left p-4 rounded-[12px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0E2C68] text-white border-[#0E2C68]'
                      : 'bg-[#F7F4EE] text-[#1F1B16] border-[rgba(31,27,22,0.09)] hover:bg-[#EFE9DF]'
                  }`}
                >
                  <p className="text-sm font-medium">{sec.title}</p>
                  <p className={`text-xs mt-1 leading-relaxed ${active ? 'text-white/80' : 'text-[#5E554A]'}`}>
                    {sec.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-[16px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] overflow-hidden grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-6 relative min-h-[240px] bg-white">
              <img
                src={current.heroImage}
                alt={`${current.title} — ${current.subtitle}`}
                width={640}
                height={420}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-6 p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#5E554A]">Sector spotlight</p>
                <h3 className="text-xl sm:text-2xl font-medium text-[#1F1B16] mt-1">{current.title}</h3>
                <p className="text-sm text-[#5E554A] mt-2 leading-relaxed">{current.summary}</p>
                <ul className="mt-4 space-y-2">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-[#1F1B16]">
                      <Check className="w-4 h-4 text-[#0E2C68] shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link to={`/solutions/${current.slug}`} className="h-10 px-4 text-xs btn-primary">
                  <span>Explore solution</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                </Link>
                <Link to={`/category/${current.slug}`} className="h-10 px-4 text-xs btn-secondary">
                  View products
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 13 Client Logos */}
        <div className="rounded-[16px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <p className="text-xs font-medium text-[#5E554A]">Our clients</p>
              <h3 className="text-xl font-medium text-[#1F1B16] mt-0.5">
                Institutions and enterprises we supply
              </h3>
            </div>
            <Link
              to="/clients"
              className="text-xs font-medium text-[#0E2C68] hover:text-[#C93B32] inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>See client profiles</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
            {CLIENTS.map((client) => (
              <div
                key={client.id}
                title={`${client.name} — ${client.workDelivered}`}
                className="bg-white rounded-[10px] border border-[rgba(31,27,22,0.08)] p-3 flex flex-col items-center justify-center text-center hover:border-[#0E2C68]/40 transition-colors"
              >
                <div className="h-14 w-full flex items-center justify-center">
                  <img
                    src={client.logo}
                    alt={`${client.name} — institutional client of Venkatadri Industries`}
                    width={140}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="mt-2 text-[11px] font-medium text-[#5E554A] line-clamp-1">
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
