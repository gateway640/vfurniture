import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, MapPin, Phone, Wrench } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const TopUtilityBar: React.FC = () => {
  return (
    <div className="hidden lg:block bg-white border-b border-[#D1D6DE] text-[#1E222B] text-[13.5px] xl:text-[15px] font-medium">
      <div className="max-w-[1440px] mx-auto px-6 xl:px-10 h-12 flex items-center justify-between gap-4">
        <span className="text-[#1E222B] whitespace-nowrap">
          {COMPANY.firmName} · <strong className="font-bold">GST {COMPANY.gstNo}</strong>
        </span>

        <div className="flex items-center gap-5 xl:gap-8">
          <Link
            to="/machinery"
            className="inline-flex items-center gap-2 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <Factory className="w-4 h-4 text-[#082462] shrink-0" strokeWidth={1.85} />
            <span>Autonagar, Gajuwaka</span>
          </Link>
          <Link
            to="/furniture-in-vizag"
            className="inline-flex items-center gap-2 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <MapPin className="w-4 h-4 text-[#082462] shrink-0" strokeWidth={1.85} />
            <span>Vizag &amp; AP Delivery</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#082462] shrink-0" strokeWidth={1.85} />
            <span>Contact Us</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <Wrench className="w-4 h-4 text-[#082462] shrink-0" strokeWidth={1.85} />
            <span>Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
