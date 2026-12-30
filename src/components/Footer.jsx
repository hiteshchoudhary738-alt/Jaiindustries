import React from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import BrandName from './BrandName';

export default function Footer() {
  return (
    <footer className="bg-[#0A2540] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Summary */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white rounded-lg p-1.5 inline-flex items-center justify-center">
              <img
                src="/assets/company_logo.png"
                alt="JAI INDUSTRIES logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <span className="block font-heading text-lg font-extrabold text-white leading-tight">
                <BrandName />
              </span>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                Solar &amp; Lighting Solutions
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Serving homes, commercial establishments, and farms with solar installation solutions
            and dependable rechargeable lighting products.
          </p>
        </div>

        {/* Solar Services */}
        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">
            Solar Solutions
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#pm-solar" className="text-slate-300 hover:text-white transition-colors">
                PM Surya Ghar Scheme
              </a>
            </li>
            <li>
              <a href="#non-pm-solar" className="text-slate-300 hover:text-white transition-colors">
                Non-PM Residential Solar
              </a>
            </li>
            <li>
              <a href="#non-pm-solar" className="text-slate-300 hover:text-white transition-colors">
                Commercial &amp; Industrial Solar
              </a>
            </li>
            <li>
              <a
                href="#agricultural-solar"
                className="text-slate-300 hover:text-white transition-colors"
              >
                Agricultural Solar &amp; Pumps
              </a>
            </li>
            <li>
              <a
                href="#solar-technology"
                className="text-slate-300 hover:text-white transition-colors"
              >
                How Solar Panels Work
              </a>
            </li>
          </ul>
        </div>

        {/* Products & Company */}
        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">
            Products &amp; Company
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#products" className="text-slate-300 hover:text-white transition-colors">
                Rechargeable Torches
              </a>
            </li>
            <li>
              <a href="#products" translate="no" className="notranslate text-slate-300 hover:text-white transition-colors">
                Jai Plus &amp; Jai Lite
              </a>
            </li>
            <li>
              <a href="#about" className="text-slate-300 hover:text-white transition-colors">
                About <BrandName />
              </a>
            </li>
            <li>
              <a href="#contact" className="text-slate-300 hover:text-white transition-colors">
                Enquiry &amp; Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <span>
                <BrandName />, New Bus Stand Bali, Bali, Dist. Pali, Rajasthan, India
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="flex flex-col">
                <a href="tel:+919828104233" className="hover:text-white transition-colors">
                  +91 9828104233
                </a>
                <a href="tel:+919783588201" className="hover:text-white transition-colors">
                  +91 9783588201
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <a
                href="mailto:info@jaiindustries.com"
                className="hover:text-white transition-colors"
              >
                info@jaiindustries.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a
                href="https://wa.me/919828104233"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 hover:text-emerald-200 transition-colors"
              >
                WhatsApp Support
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} <BrandName />. All rights reserved.
          </div>
          <div>Bali, Dist. Pali, Rajasthan, India</div>
        </div>
      </div>
    </footer>
  );
}
