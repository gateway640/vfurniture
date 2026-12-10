import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const FactoryVisitCTA: React.FC = () => {
  return (
    <section className="py-14 bg-[#4A4541] text-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
            Visit Our Manufacturing Plant & Display Unit
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
            Experience Our Steel Gauge Quality Up Close in Autonagar, Visakhapatnam
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            Inspect physical samples of student modesty benches, 20G plain & glass storewells, SS 316 lab/canteen tables, and witness our Swiss Bystronic laser & Japanese Amada bending lines in action.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
            <div className="rounded-xl bg-white/10 border border-white/15 p-4">
              <div className="flex items-center gap-2 text-[#E8C57B] font-bold text-xs uppercase tracking-wider mb-1">
                <MapPin className="w-4 h-4" />
                <span>Factory Address</span>
              </div>
              <p className="text-white/95 font-medium">{COMPANY.address.line1}</p>
              <p className="text-white/75 text-xs mt-0.5">{COMPANY.address.line2}</p>
            </div>

            <div className="rounded-xl bg-white/10 border border-white/15 p-4">
              <div className="flex items-center gap-2 text-[#E8C57B] font-bold text-xs uppercase tracking-wider mb-1">
                <Phone className="w-4 h-4" />
                <span>Direct Leadership Contact</span>
              </div>
              {COMPANY.contacts.map((c) => (
                <p key={c.phoneRaw} className="text-xs text-white/90 mt-1">
                  <strong>{c.name}:</strong>{' '}
                  <a href={`tel:${c.phoneRaw}`} className="underline hover:text-[#E8C57B]">
                    +91 {c.phoneRaw}
                  </a>
                </p>
              ))}
              <p className="text-xs text-white/75 mt-1">{COMPANY.email}</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={COMPANY.address.googleMapsShareUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 text-xs sm:text-sm font-bold inline-flex items-center gap-2 btn-interio-primary"
            >
              <span>Locate Factory on Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/contact"
              className="px-6 py-3 text-xs sm:text-sm font-bold rounded-[20px_3px_3px_3px] bg-white text-[#2F2B28] hover:bg-[#F5F0EA] inline-flex items-center gap-2 transition-colors"
            >
              <span>Request Factory Visit / Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Certifications Card */}
        <div className="lg:col-span-5 bg-white text-[#2F2B28] rounded-2xl p-6 sm:p-7 shadow-xl">
          <div className="flex items-center gap-2 text-[#0E2C68] font-bold text-xs uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-[#FF5D55]" />
            <span>Verified Credentials & Registrations</span>
          </div>
          <h3 className="text-xl font-bold mb-4">{COMPANY.firmName}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMPANY.certifications.map((cert) => (
              <div
                key={cert.code}
                className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E3DDD6]"
              >
                <span className="text-[11px] font-extrabold text-[#0E2C68] uppercase tracking-wider">
                  {cert.label}
                </span>
                <p className="text-xs font-semibold text-[#4A4541] mt-0.5">{cert.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
