import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ExternalLink, ArrowRight } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const FactoryVisitCTA: React.FC = () => {
  return (
    <section className="py-16 bg-[#1F1B16] text-white">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-sm font-medium text-[#E8C57B]">
            Visit our manufacturing plant & display unit
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight tracking-[-0.015em]">
            Inspect steel gauge quality in Autonagar, Visakhapatnam
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
            Examine samples of student modesty benches, 20G plain and glass storewells, and SS 316 lab tables directly inside our 10,000 sq. ft. facility.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
            <div className="rounded-[12px] bg-white/6 border border-white/12 p-4">
              <div className="flex items-center gap-2 text-[#E8C57B] font-medium text-xs mb-1.5">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                <span>Factory address</span>
              </div>
              <p className="text-white text-sm">{COMPANY.address.line1}</p>
              <p className="text-white/70 text-xs mt-0.5">{COMPANY.address.line2}</p>
            </div>

            <div className="rounded-[12px] bg-white/6 border border-white/12 p-4">
              <div className="flex items-center gap-2 text-[#E8C57B] font-medium text-xs mb-1.5">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                <span>Direct leadership contact</span>
              </div>
              {COMPANY.contacts.map((c) => (
                <p key={c.phoneRaw} className="text-xs text-white/85 mt-1 tabular-nums">
                  <span className="font-medium text-white">{c.name}:</span>{' '}
                  <a href={`tel:${c.phoneRaw}`} className="underline hover:text-[#E8C57B]">
                    +91 {c.phoneRaw}
                  </a>
                </p>
              ))}
              <p className="text-xs text-white/65 mt-1">{COMPANY.email}</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={COMPANY.address.googleMapsShareUrl}
              target="_blank"
              rel="noreferrer"
              className="h-11 px-5 text-sm btn-primary"
            >
              <span>Locate on Google Maps</span>
              <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </a>
            <Link to="/contact" className="h-11 px-5 text-sm btn-secondary">
              <span>Request visit / quote</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white text-[#1F1B16] rounded-[16px] p-6 sm:p-7">
          <p className="text-xs font-medium text-[#5E554A] mb-1">Verified credentials</p>
          <h3 className="text-xl font-medium mb-4">{COMPANY.firmName}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMPANY.certifications.map((cert) => (
              <div
                key={cert.code}
                className="p-3 rounded-[10px] bg-[#F7F4EE] border border-[rgba(31,27,22,0.08)]"
              >
                <span className="font-mono text-xs font-medium text-[#0E2C68]">
                  {cert.label}
                </span>
                <p className="text-xs text-[#5E554A] mt-0.5">{cert.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
