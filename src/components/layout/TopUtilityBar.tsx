import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, MapPin, Phone, Wrench } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const TopUtilityBar: React.FC = () => {
  return (
    <div className="hidden lg:block bg-white border-b border-[#EFECE6] text-[#4A4541] text-[12px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-9 flex items-center justify-between">
        <span className="font-mono text-[11px] text-[#78716A] whitespace-nowrap">
          {COMPANY.firmName} · GST {COMPANY.gstNo}
        </span>

        <div className="flex items-center gap-6">
          <Link
            to="/machinery"
            className="inline-flex items-center gap-1.5 text-[#4A4541] hover:text-[#FF5D55] transition-colors whitespace-nowrap"
          >
            <Factory className="w-3.5 h-3.5 text-[#78716A]" strokeWidth={1.5} />
            <span>Autonagar Plant</span>
          </Link>
          <Link
            to="/furniture-in-vizag"
            className="inline-flex items-center gap-1.5 text-[#4A4541] hover:text-[#FF5D55] transition-colors whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 text-[#78716A]" strokeWidth={1.5} />
            <span>Vizag &amp; AP Delivery</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-[#4A4541] hover:text-[#FF5D55] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#78716A]" strokeWidth={1.5} />
            <span>Contact Us</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-[#4A4541] hover:text-[#FF5D55] transition-colors whitespace-nowrap"
          >
            <Wrench className="w-3.5 h-3.5 text-[#78716A]" strokeWidth={1.5} />
            <span>Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
