import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Factory, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { StatsBand } from '../components/home/StatsBand';
import { BrandPartnersStrip } from '../components/home/BrandPartnersStrip';

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Hero Banner (Mirroring interio.com/about-us) */}
      <section className="relative bg-[#2B2724] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="/images/hero/hero-office-workstation.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E8C57B]">
            About {COMPANY.firmName}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2 max-w-3xl leading-tight">
            Designed for Durability. Crafted with Steel Precision.
          </h1>
          <p className="text-sm sm:text-lg text-white/85 mt-4 max-w-2xl leading-relaxed">
            {COMPANY.motto}
          </p>
        </div>
      </section>

      {/* Sub-Navigation Anchor Bar */}
      <div className="bg-[#F5F0EA] border-b border-[#E3DDD6] sticky top-[72px] z-30">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center gap-6 overflow-x-auto no-scrollbar py-3 text-xs sm:text-sm font-bold text-[#4A4541]">
          <a href="#story" className="hover:text-[#0E2C68] whitespace-nowrap">Company Story</a>
          <a href="#philosophy" className="hover:text-[#0E2C68] whitespace-nowrap">Core Values</a>
          <a href="#leadership" className="hover:text-[#0E2C68] whitespace-nowrap">Leadership</a>
          <a href="#certifications" className="hover:text-[#0E2C68] whitespace-nowrap">Certifications & GST</a>
        </div>
      </div>

      {/* Company Story (Exact Narrative from Brochure Page 2) */}
      <section id="story" className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#4A4541] leading-relaxed">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
              Established {COMPANY.establishedYear} • {COMPANY.experienceYears} Years Leadership Legacy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2F2B28]">
              Precision Sheet-Metal Manufacturing from Autonagar, Visakhapatnam
            </h2>
            <p>
              Established in {COMPANY.establishedYear}, <strong>{COMPANY.firmName}</strong> is a growing steel furniture manufacturing company committed to delivering high-quality, durable, and long-lasting furniture solutions. Backed by a management team with over <strong>25 years of industry experience</strong>, we combine technical expertise, manufacturing excellence, and customer-focused service to create products that meet the highest standards of quality and reliability.
            </p>
            <p>
              Our manufacturing facility features a spacious <strong>10,000 sq. ft. covered production area</strong>, equipped with advanced high-end CNC machinery—including Bystronic Group DNE Laser Cutting, Japan&apos;s Amada CNC Press Brake, CNC Hollow Pipe Bending, and an in-house Powder Coating Plant—supported by a team of highly skilled and experienced technicians.
            </p>
            <p>
              At Venkatadri Industries, we believe every product should represent three essential values: <strong>Durability, Quality, and Long Life</strong>. From selecting certified raw materials (Tata Steel, JSW, Jindal, APL Apollo) to chemical anti-corrosion treatment and final 40–60 micron powder finishing, we pay close attention to every detail.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#FAF8F5] rounded-2xl border border-[#E3DDD6] p-6">
              <Factory className="w-8 h-8 text-[#0E2C68] mb-3" />
              <h3 className="text-lg font-bold text-[#2F2B28]">10,000 Sq. Ft. CNC Plant</h3>
              <p className="text-xs sm:text-sm text-[#6B645E] mt-1.5 leading-relaxed">
                {COMPANY.address.full}
              </p>
              <Link
                to="/machinery"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5D55] hover:underline"
              >
                <span>Inspect Plant & Machinery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <img
              src="/images/products/mvgr-student-bench-real.jpg"
              alt="Venkatadri Institutional Installation"
              className="rounded-2xl border border-[#E3DDD6] w-full h-56 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="philosophy" className="py-14 bg-[#F5F0EA]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5D55]">
              Our Design Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mt-1">
              Durability. Quality. Long Life.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY.coreValues.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl border border-[#E3DDD6] p-6">
                <Award className="w-8 h-8 text-[#0E2C68] mb-3" />
                <h3 className="text-xl font-bold text-[#2F2B28]">{v.title}</h3>
                <p className="text-sm text-[#6B645E] mt-2 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

      {/* Leadership & Direct Contacts */}
      <section id="leadership" className="py-14 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#2F2B28] mb-6">
            Management & Key Contacts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPANY.contacts.map((ct) => (
              <div
                key={ct.phoneRaw}
                className="rounded-2xl border border-[#E3DDD6] bg-[#FAF8F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF5D55]">
                    {ct.role}
                  </span>
                  <h3 className="text-xl font-bold text-[#0E2C68] mt-1">{ct.name}</h3>
                  <p className="text-xs text-[#6B645E] mt-1">{COMPANY.firmName}, Visakhapatnam</p>
                </div>
                <div className="space-y-2 text-sm">
                  <a
                    href={`tel:${ct.phoneRaw}`}
                    className="flex items-center gap-2 font-bold text-[#2F2B28] hover:text-[#0E2C68]"
                  >
                    <Phone className="w-4 h-4 text-[#FF5D55]" />
                    <span>+91 {ct.phoneRaw}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-center gap-2 text-xs text-[#6B645E] hover:text-[#0E2C68]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Registrations */}
      <section id="certifications" className="py-14 bg-[#F5F0EA]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="w-6 h-6 text-[#0E2C68]" />
            <h2 className="text-2xl font-bold text-[#2F2B28]">
              Statutory Registrations & Quality Certifications
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPANY.certifications.map((cert) => (
              <div key={cert.code} className="bg-white rounded-xl border border-[#E3DDD6] p-4">
                <span className="text-xs font-extrabold text-[#0E2C68]">{cert.label}</span>
                <p className="text-xs text-[#4A4541] mt-1 font-medium">{cert.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandPartnersStrip />
    </div>
  );
};
