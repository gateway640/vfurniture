import React, { useMemo, useState } from 'react';
import { MapPin, Phone, Mail, ShieldCheck, MessageCircle, ExternalLink, Check } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useQuote } from '../context/QuoteContext';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { getStaticPageMeta } from '../lib/seo/metadata';
import { buildBreadcrumbSchema, buildFurnitureStoreSchema } from '../lib/seo/schemas';

type EnquiryType = 'bulk' | 'custom' | 'dealer' | 'service';

export const ContactPage: React.FC = () => {
  const { items } = useQuote();
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('bulk');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Visakhapatnam');
  const [message, setMessage] = useState(() => {
    if (items.length === 0) return '';
    return (
      'Quote List Items:\n' +
      items
        .map((i) => `- [${i.product.sku}] ${i.product.name} (Qty: ${i.quantity}, Finish: ${i.selectedFinish})`)
        .join('\n')
    );
  });
  const [submitted, setSubmitted] = useState(false);

  const meta = getStaticPageMeta(
    '/contact',
    'Contact Venkatadri Industries — Autonagar, Visakhapatnam',
    'Request bulk institutional quotes & custom CAD fabrication at Plot 125, D Block, IDA Autonagar, Gajuwaka, Visakhapatnam. Call 8074062117 or WhatsApp 9393126969.'
  );
  const schemas = useMemo(
    () => [
      buildFurnitureStoreSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact & Quote Desk', path: '/contact' },
      ]),
    ],
    []
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappBody = `Hello Venkatadri Industries,\nEnquiry Type: ${enquiryType.toUpperCase()}\nName: ${fullName}\nOrganization: ${organization}\nPhone: ${phone}\nCity: ${city}\nDetails:\n${message}`;
  const whatsappLink = `https://wa.me/${COMPANY.whatsappRaw}?text=${encodeURIComponent(whatsappBody)}`;
  const emailLink = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[vfurniture.in] ${enquiryType.toUpperCase()} Enquiry from ${organization || fullName}`
  )}&body=${encodeURIComponent(whatsappBody)}`;

  return (
    <div className="bg-[#F6F4EF] min-h-screen">
      <SeoHead
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogType={meta.ogType}
        ogImage={meta.ogImage}
        schemas={schemas}
      />
      <section className="bg-[#1E222B] text-white py-14">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[{ name: 'Home', path: '/' }, { name: 'Contact & Quote Desk' }]}
            className="mb-4"
          />
          <h1 className="text-3xl sm:text-5xl font-medium mt-2 tracking-[-0.02em]">
            Contact {COMPANY.firmName}
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-2 max-w-2xl">
            Reach us for bulk institutional quotes, custom CAD fabrication, or showroom visits in Autonagar, Visakhapatnam.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-[2px] border border-[#D1D6DE] p-6 sm:p-8">
          <h2 className="text-xl font-medium text-[#1E222B] mb-4">What are you looking for?</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              ['bulk', 'Bulk / Institutional quote'],
              ['custom', 'Custom sheet-metal / lab'],
              ['dealer', 'Dealer enquiry'],
              ['service', 'Service & powder coating'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setEnquiryType(key as EnquiryType)}
                className={`h-9 px-3.5 rounded-[2px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  enquiryType === key
                    ? 'bg-[#1E222B] text-white'
                    : 'bg-[#F6F4EF] text-[#1E222B] hover:bg-[#EAE4DA]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="rounded-[2px] bg-[#F6F4EF] border border-[#D1D6DE] p-6 space-y-4 text-center">
              <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white mx-auto flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-xl font-medium text-[#1E222B]">
                Quotation details ready to send
              </h3>
              <p className="text-sm text-[#5C626E]">
                Send your requirement directly to our Managing Partner via WhatsApp or Email below.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 px-5 rounded-[2px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Send on WhatsApp</span>
                </a>
                <a href={emailLink} className="h-11 px-5 text-sm btn-navy">
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Open email client</span>
                </a>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-medium text-[#1E222B] hover:underline pt-2 cursor-pointer"
              >
                Edit form details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#5C626E] block mb-1">Full name *</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 px-3.5 rounded-[2px] border border-[#D1D6DE] text-sm outline-none focus:border-[#1E222B]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#5C626E] block mb-1">
                    Institution or company
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="College, hospital, office, or home"
                    className="w-full h-11 px-3.5 rounded-[2px] border border-[#D1D6DE] text-sm outline-none focus:border-[#1E222B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#5C626E] block mb-1">Mobile number *</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full h-11 px-3.5 rounded-[2px] border border-[#D1D6DE] text-sm outline-none focus:border-[#1E222B]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#5C626E] block mb-1">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-11 px-3.5 rounded-[2px] border border-[#D1D6DE] text-sm outline-none focus:border-[#1E222B]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#5C626E] block mb-1">Delivery city</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-[2px] border border-[#D1D6DE] text-sm outline-none focus:border-[#1E222B]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#5C626E] block mb-1">
                  Product SKUs, quantities & custom specs *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share SKU codes (for example, 100x VEF 001 Student Benches, 20x VOF 001 Plain Almirahs) or custom sizes"
                  className="w-full p-3.5 rounded-[2px] border border-[#D1D6DE] text-sm outline-none focus:border-[#1E222B]"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button type="submit" className="h-11 px-6 text-sm btn-primary cursor-pointer">
                  Prepare quotation
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="h-11 px-5 rounded-[2px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-[2px] border border-[#D1D6DE] p-6 space-y-4">
            <h3 className="text-lg font-medium text-[#1E222B]">{COMPANY.firmName}</h3>
            <div className="flex items-start gap-3 text-sm text-[#5C626E]">
              <MapPin className="w-5 h-5 text-[#1E222B] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="font-medium text-[#1E222B]">{COMPANY.address.line1}</p>
                <p>{COMPANY.address.line2}</p>
                <a
                  href={COMPANY.address.googleMapsShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E222B] hover:text-[#082462] mt-2"
                >
                  <span>Google Business Profile & directions</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="border-t border-[#D1D6DE] pt-4 space-y-2.5 text-sm">
              {COMPANY.contacts.map((ct) => (
                <div key={ct.phoneRaw} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-[#1E222B]">{ct.name}</p>
                    {ct.role && <p className="text-xs text-[#5C626E]">{ct.role}</p>}
                  </div>
                  <a
                    href={`tel:${ct.phoneRaw}`}
                    className="h-9 px-3 rounded-[2px] bg-[#F6F4EF] text-xs font-medium text-[#1E222B] hover:bg-[#1E222B] hover:text-white inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    <span>{ct.phoneRaw}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="border-t border-[#D1D6DE] pt-4 text-sm space-y-2">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#16A34A] shrink-0" strokeWidth={1.5} />
                <a
                  href={`https://wa.me/${COMPANY.whatsappRaw}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#1E222B] hover:underline"
                >
                  WhatsApp: {COMPANY.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Mail className="w-4 h-4 text-[#1E222B] shrink-0" strokeWidth={1.5} />
                <a href={`mailto:${COMPANY.email}`} className="font-medium text-[#1E222B] hover:underline">
                  {COMPANY.email}
                </a>
                <span className="text-[#5C626E]">·</span>
                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#082462] hover:underline"
                >
                  {COMPANY.domain}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#5C626E] font-mono">
                <ShieldCheck className="w-4 h-4 text-[#1E222B] shrink-0" strokeWidth={1.5} />
                <span>GST {COMPANY.gstNo} · {COMPANY.workingHours}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[2px] border border-[#D1D6DE] overflow-hidden">
            <iframe
              title="Venkatadri Industries Autonagar Visakhapatnam Map"
              src="https://www.google.com/maps?q=Venkatadri+Industries+Plot+125+D+Block+Autonagar+Gajuwaka+Visakhapatnam+530012&output=embed"
              className="w-full h-64 border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
