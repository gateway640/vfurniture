import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Factory, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/company';
import { StatsBand } from '../components/home/StatsBand';
import { BrandPartnersStrip } from '../components/home/BrandPartnersStrip';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

export const AboutPage: React.FC = () => {
  const meta = getStaticPageMeta(
    '/about',
    'About Venkatadri Industries — CNC Steel Plant in Vizag',
    'Established 2022 with 25+ years management experience. 10,000 sq. ft. Bystronic laser & Amada CNC steel furniture factory in Autonagar, Visakhapatnam.'
  );
  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    ],
    []
  );

  return (
    <div>
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <section className="relative bg-[#1F1B16] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/hero/hero-office-workstation.jpg"
            alt="Venkatadri Industries 10,000 sq. ft. CNC steel furniture plant in Autonagar Visakhapatnam"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[{ name: 'Home', path: '/' }, { name: 'About Us' }]}
            className="mb-4"
          />
          <p className="text-sm font-medium text-[#E8C57B]">About {COMPANY.firmName}</p>
          <h1 className="text-3xl sm:text-5xl font-medium mt-2 max-w-3xl leading-[1.08] tracking-[-0.02em]">
            Designed for durability. Crafted with steel precision.
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-4 max-w-2xl leading-relaxed">
            {COMPANY.motto}
          </p>
        </div>
      </section>

      <div className="bg-[#F7F4EE] border-b border-[rgba(31,27,22,0.09)] sticky top-16 z-30">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 flex items-center gap-6 overflow-x-auto no-scrollbar py-3 text-sm font-medium text-[#5E554A]">
          <a href="#story" className="hover:text-[#0E2C68] whitespace-nowrap">Company story</a>
          <a href="#philosophy" className="hover:text-[#0E2C68] whitespace-nowrap">Core values</a>
          <a href="#leadership" className="hover:text-[#0E2C68] whitespace-nowrap">Leadership</a>
          <a href="#certifications" className="hover:text-[#0E2C68] whitespace-nowrap">Certifications & GST</a>
        </div>
      </div>

      <section id="story" className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#5E554A] leading-relaxed">
            <p className="text-sm font-medium text-[#0E2C68]">
              Established {COMPANY.establishedYear} · {COMPANY.experienceYears} years management experience
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] tracking-[-0.015em]">
              Sheet-metal manufacturing in Autonagar, Visakhapatnam
            </h2>
            <p>
              Established in {COMPANY.establishedYear}, <strong className="font-medium text-[#1F1B16]">{COMPANY.firmName}</strong> is a steel furniture manufacturing company committed to delivering high-quality, durable, and long-lasting furniture solutions. Backed by a management team with over <strong className="font-medium text-[#1F1B16]">25 years of industry experience</strong>, we combine technical expertise, manufacturing excellence, and customer-focused service.
            </p>
            <p>
              Our manufacturing facility features a <strong className="font-medium text-[#1F1B16]">10,000 sq. ft. covered production area</strong>, equipped with Bystronic Group DNE Laser Cutting, Japan&apos;s Amada CNC Press Brake, CNC Hollow Pipe Bending, and an in-house Powder Coating Plant—supported by skilled technicians.
            </p>
            <p>
              At Venkatadri Industries, every product represents three essential values: <strong className="font-medium text-[#1F1B16]">Durability, Quality, and Long Life</strong>. From selecting Tata Steel, JSW, Jindal, and APL Apollo raw materials to chemical anti-corrosion treatment and 40–60 micron powder finishing, we monitor every stage of fabrication.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#F7F4EE] rounded-[14px] border border-[rgba(31,27,22,0.09)] p-6">
              <Factory className="w-7 h-7 text-[#0E2C68] mb-3" strokeWidth={1.5} />
              <h3 className="text-lg font-medium text-[#1F1B16]">10,000 sq. ft. CNC plant</h3>
              <p className="text-xs sm:text-sm text-[#5E554A] mt-1.5 leading-relaxed">
                {COMPANY.address.full}
              </p>
              <Link
                to="/machinery"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#0E2C68] hover:text-[#C93B32]"
              >
                <span>Inspect plant & machinery</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <img
              src="/images/products/mvgr-student-bench-real.jpg"
              alt="Venkatadri Industries institutional student desk installation at MVGR campus"
              width={640}
              height={400}
              loading="lazy"
              decoding="async"
              className="rounded-[14px] border border-[rgba(31,27,22,0.09)] w-full h-56 object-cover"
            />
          </div>
        </div>
      </section>

      <section id="philosophy" className="py-16 bg-[#F7F4EE]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-medium text-[#5E554A]">Design philosophy</p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] mt-1 tracking-[-0.015em]">
              Durability. Quality. Long life.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMPANY.coreValues.map((v) => (
              <div key={v.title} className="bg-white rounded-[14px] border border-[rgba(31,27,22,0.09)] p-6">
                <Award className="w-6 h-6 text-[#0E2C68] mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium text-[#1F1B16]">{v.title}</h3>
                <p className="text-sm text-[#5E554A] mt-2 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

      <section id="leadership" className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#1F1B16] mb-6 tracking-[-0.015em]">
            Management & key contacts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COMPANY.contacts.map((ct) => (
              <div
                key={ct.phoneRaw}
                className="rounded-[14px] border border-[rgba(31,27,22,0.09)] bg-[#F7F4EE] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-medium text-[#5E554A]">{ct.role}</p>
                  <h3 className="text-xl font-medium text-[#1F1B16] mt-1">{ct.name}</h3>
                  <p className="text-xs text-[#7B7266] mt-1">{COMPANY.firmName}, Visakhapatnam</p>
                </div>
                <div className="space-y-2 text-sm tabular-nums">
                  <a
                    href={`tel:${ct.phoneRaw}`}
                    className="flex items-center gap-2 font-medium text-[#0E2C68] hover:text-[#C93B32]"
                  >
                    <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>+91 {ct.phoneRaw}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="flex items-center gap-2 text-xs text-[#5E554A] hover:text-[#0E2C68]"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    <span>{COMPANY.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="py-16 bg-[#F7F4EE]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="w-5 h-5 text-[#0E2C68]" strokeWidth={1.5} />
            <h2 className="text-2xl font-medium text-[#1F1B16]">
              Registrations & quality certifications
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPANY.certifications.map((cert) => (
              <div key={cert.code} className="bg-white rounded-[12px] border border-[rgba(31,27,22,0.09)] p-4">
                <span className="font-mono text-xs font-medium text-[#0E2C68]">{cert.label}</span>
                <p className="text-xs text-[#5E554A] mt-1">{cert.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandPartnersStrip />
    </div>
  );
};
