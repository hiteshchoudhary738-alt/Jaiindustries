import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import BrandName from './BrandName';

const NAV_LINKS = [
  { label: 'PM Solar', href: '#pm-solar' },
  { label: 'Non-PM Solar', href: '#non-pm-solar' },
  { label: 'Agricultural', href: '#agricultural-solar' },
  { label: 'Torches', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onRequestQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleQuoteClick = () => {
    setMobileOpen(false);
    if (onRequestQuote) {
      onRequestQuote('Solar Rooftop (PM Surya Ghar Subsidy)');
    }
  };

  return (
    <div className="sticky top-0 z-50">
      {/* Compact Top Utility Bar */}
      <div className="bg-[#0A2540] text-slate-200 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:flex-wrap items-center justify-between gap-y-1.5 gap-x-4">
          <div className="flex items-center gap-1.5 text-slate-300 max-w-full">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">New Bus Stand Bali, Dist. Pali, Rajasthan</span>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1 sm:gap-x-5 font-medium">
            <a
              href="tel:+919828104233"
              className="hover:text-amber-400 transition-colors inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
              <span>+91 9828104233</span>
            </a>
            <a
              href="tel:+919783588201"
              className="hover:text-amber-400 transition-colors inline-flex items-center whitespace-nowrap"
            >
              <span>+91 9783588201</span>
            </a>
            <a
              href="https://wa.me/919828104233?text=Hello%20Jai%20Industries%2C%20I%20would%20like%20to%20enquire%20about%20your%20solar%20solutions%20or%20rechargeable%20torches."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
          scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/assets/company_logo.png"
              alt="JAI INDUSTRIES logo"
              className="h-11 sm:h-12 w-auto object-contain"
            />
            <div className="leading-tight">
              <span className="block font-heading text-lg sm:text-xl font-extrabold tracking-tight text-[#0A2540]">
                <BrandName split accentClass="text-[#0B4EA2]" />
              </span>
              <span className="block text-[10px] sm:text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                Solar &amp; Lighting Solutions
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-[#0B4EA2] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={handleQuoteClick}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B4EA2] hover:bg-[#083B7A] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Request Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-[#0B4EA2] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href="#contact"
                  onClick={handleQuoteClick}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B4EA2] text-white text-sm font-semibold"
                >
                  <span>Request Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+919828104233"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium"
                >
                  <Phone className="w-4 h-4 text-[#0B4EA2]" />
                  <span>Call +91 9828104233</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
