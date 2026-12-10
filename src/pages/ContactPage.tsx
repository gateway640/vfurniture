import React, { useState } from 'react';
import { MapPin, Phone, Mail, ShieldCheck, MessageCircle, ExternalLink, CheckCircle2 } from 'lucide-react';
import { COMPANY } from '../data/company';
import { useQuote } from '../context/QuoteContext';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappBody = `Hello Venkatadri Industries,\nEnquiry Type: ${enquiryType.toUpperCase()}\nName: ${fullName}\nOrganization: ${organization}\nPhone: ${phone}\nCity: ${city}\nDetails:\n${message}`;
  const whatsappLink = `https://wa.me/${COMPANY.contacts[0].whatsappRaw}?text=${encodeURIComponent(whatsappBody)}`;
  const emailLink = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[vfurniture.in] ${enquiryType.toUpperCase()} Enquiry from ${organization || fullName}`
  )}&body=${encodeURIComponent(whatsappBody)}`;

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#0E2C68] text-white py-14">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
            Direct Factory Quotation & Plant Visit
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Contact {COMPANY.shortName}
          </h1>
          <p className="text-sm sm:text-base text-white/85 mt-2 max-w-2xl">
            Reach our Managing Partners directly for bulk institutional quotes, custom CAD fabrication, hospital/pharma tenders, or factory visits at Autonagar, Visakhapatnam.
          </p>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Interio-style Tabbed Enquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E3DDD6] p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-[#2F2B28] mb-4">What Are You Looking For?</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              ['bulk', 'Bulk / Institutional Quote'],
              ['custom', 'Custom Sheet-Metal / Lab'],
              ['dealer', 'Dealer / Partner Enquiry'],
              ['service', 'Service & Powder Coating'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setEnquiryType(key as EnquiryType)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  enquiryType === key
                    ? 'bg-[#0E2C68] text-white'
                    : 'bg-[#F5F0EA] text-[#4A4541] hover:bg-[#EAE1D5]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-[#F5F0EA] border border-[#E3DDD6] p-6 space-y-4 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto" />
              <h3 className="text-xl font-bold text-[#2F2B28]">
                Quotation Details Ready for Dispatch!
              </h3>
              <p className="text-sm text-[#5C554F]">
                Send your filled requirement directly to our Managing Partner via WhatsApp or Email below for immediate processing.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp (+91 91773 84096)</span>
                </a>
                <a
                  href={emailLink}
                  className="px-6 py-3 text-sm font-bold inline-flex items-center gap-2 btn-interio-navy"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Email Client</span>
                </a>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-[#0E2C68] hover:underline pt-2 cursor-pointer"
              >
                Edit Form Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#4A4541] block mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#4A4541] block mb-1">
                    Institution / Company Name
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="College, Hospital, Plant or Home"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#4A4541] block mb-1">Mobile Number *</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#4A4541] block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#4A4541] block mb-1">Delivery City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#4A4541] block mb-1">
                  Product SKUs, Quantities & Custom Specs *
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share SKU numbers (e.g., 100x VEF 001 Student Benches, 20x VOF 001 Plain Almirahs) or custom sizes..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3DDD6] text-sm outline-none focus:border-[#0E2C68]"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button type="submit" className="px-7 py-3.5 text-sm font-bold btn-interio-primary cursor-pointer">
                  Prepare Quotation Dispatch
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3.5 rounded-[20px_3px_3px_3px] bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Right: Plant Location, Partners & GST Credentials */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-[#E3DDD6] p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#2F2B28]">{COMPANY.firmName}</h3>
            <div className="flex items-start gap-3 text-sm text-[#4A4541]">
              <MapPin className="w-5 h-5 text-[#FF5D55] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#2F2B28]">{COMPANY.address.line1}</p>
                <p>{COMPANY.address.line2}</p>
                <a
                  href={COMPANY.address.googleMapsShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E2C68] hover:text-[#FF5D55] mt-2"
                >
                  <span>View Google Business Profile & Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="border-t border-[#EAE1D5] pt-4 space-y-2.5 text-sm">
              {COMPANY.contacts.map((ct) => (
                <div key={ct.phoneRaw} className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#2F2B28]">{ct.name}</p>
                    <p className="text-xs text-[#78716A]">{ct.role}</p>
                  </div>
                  <a
                    href={`tel:${ct.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F0EA] text-xs font-bold text-[#0E2C68] hover:bg-[#0E2C68] hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{ct.phoneRaw}</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="border-t border-[#EAE1D5] pt-4 text-sm space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0E2C68]" />
                <a href={`mailto:${COMPANY.email}`} className="font-semibold text-[#0E2C68] hover:underline">
                  {COMPANY.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#4A4541]">
                <ShieldCheck className="w-4 h-4 text-[#FF5D55]" />
                <span>GST No: {COMPANY.gstNo} • {COMPANY.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Google Maps Embed Frame for Autonagar Gajuwaka Visakhapatnam */}
          <div className="bg-white rounded-2xl border border-[#E3DDD6] overflow-hidden shadow-xs">
            <iframe
              title="Venkatadri Industries Autonagar Visakhapatnam Map"
              src="https://www.google.com/maps?q=Venkatadri+Industries+Plot+125+D+Block+Autonagar+Gajuwaka+Visakhapatnam+530012&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
