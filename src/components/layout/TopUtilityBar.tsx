import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, MapPin, Phone, Wrench } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const TopUtilityBar: React.FC = () => {
  return (
    <div className="hidden lg:block bg-white border-b border-[#E1E5EB] text-[#1E222B] text-[13px] font-medium">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-10 flex items-center justify-between">
        <span className="font-mono text-[12px] text-[#1E222B] font-medium whitespace-nowrap">
          {COMPANY.firmName} · GST {COMPANY.gstNo}
        </span>

        <div className="flex items-center gap-6">
          <Link
            to="/machinery"
            className="inline-flex items-center gap-1.5 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <Factory className="w-3.5 h-3.5 text-[#082462]" strokeWidth={1.75} />
            <span>Autonagar, Gajuwaka</span>
          </Link>
          <Link
            to="/furniture-in-vizag"
            className="inline-flex items-center gap-1.5 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 text-[#082462]" strokeWidth={1.75} />
            <span>Vizag &amp; AP Delivery</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#082462]" strokeWidth={1.75} />
            <span>Contact Us</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-[#1E222B] hover:text-[#082462] transition-colors whitespace-nowrap"
          >
            <Wrench className="w-3.5 h-3.5 text-[#082462]" strokeWidth={1.75} />
            <span>Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
