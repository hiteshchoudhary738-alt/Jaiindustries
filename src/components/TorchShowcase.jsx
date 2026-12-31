import React, { useState } from 'react';
import {
  Flashlight,
  Home,
  Moon,
  ShieldAlert,
  Briefcase,
  ArrowRight,
  MessageCircle,
  Check,
} from 'lucide-react';
import BrandName from './BrandName';

const PRODUCT_GALLERY = [
  {
    id: 'main',
    src: '/assets/torch_real_main.jpg',
    label: 'Front View & Charger',
    alt: 'Rechargeable Emergency Torch front view showing orange body, black reflector bezel, strap, and charger',
  },
  {
    id: 'angle',
    src: '/assets/torch_real_angle.jpg',
    label: 'Handle & Switch Angle',
    alt: 'Rechargeable Emergency Torch side angle showing carry handle, strap, and switch',
  },
  {
    id: 'closeup',
    src: '/assets/torch_real_closeup.jpg',
    label: 'Body & Switch Close-Up',
    alt: 'Close-up of the orange Rechargeable Emergency Torch body, handle, and rocker switch',
  },
];

const PRACTICAL_HIGHLIGHTS = [
  'Bright orange body with integrated carry handle and shoulder strap',
  'Supplied with matching AC battery charger',
  'Front reflector bezel and easy-access rocker switch',
  'Suitable for household power cuts, agricultural fields, and emergency use',
];

const USE_CASES = [
  {
    icon: Home,
    title: 'Household Power Cuts',
    desc: 'Portable lighting ready at home during unexpected electricity outages.',
  },
  {
    icon: Moon,
    title: 'Agricultural Fields at Night',
    desc: 'Practical illumination for night-time farm visits, irrigation checks, and outdoor paths.',
  },
  {
    icon: ShieldAlert,
    title: 'Emergency Lighting',
    desc: 'Reliable backup lighting to keep on hand for urgent night situations.',
  },
  {
    icon: Briefcase,
    title: 'Everyday Outdoor & Utility Use',
    desc: 'Convenient handheld lighting for shops, watchmen, and general outdoor activities.',
  },
];

export default function TorchShowcase({ onSelectInquiry }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = PRODUCT_GALLERY[activeIndex] || PRODUCT_GALLERY[0];

  return (
    <section id="products" className="py-20 sm:py-24 bg-[#0A2540] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold mb-4">
            <Flashlight className="w-3.5 h-3.5" />
            <span>Lighting Products</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Rechargeable Emergency Torch
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Actual product photographs of the <BrandName /> orange rechargeable torch, built for
            practical lighting across homes, farms, and outdoor emergencies.
          </p>
        </div>

        {/* Main Product Showcase: Gallery + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive Product Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl overflow-hidden bg-white border border-white/15 shadow-xl">
              <div className="aspect-[16/10] w-full flex items-center justify-center bg-[#f4f7fb] p-3 sm:p-5">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-full max-w-full w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold text-[#0A2540]">{activeImage.label}</span>
                <span>
                  Photo {activeIndex + 1} of {PRODUCT_GALLERY.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Selector */}
            <div
              className="grid grid-cols-3 gap-3 sm:gap-4"
              role="tablist"
              aria-label="Rechargeable Emergency Torch photos"
            >
              {PRODUCT_GALLERY.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group rounded-xl overflow-hidden bg-[#f4f7fb] border-2 transition-all text-left focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                      isActive
                        ? 'border-amber-400 shadow-lg ring-1 ring-amber-400/50'
                        : 'border-white/15 hover:border-white/40 opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full p-1.5 flex items-center justify-center">
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="w-full h-full object-contain rounded"
                        loading="lazy"
                      />
                    </div>
                    <div
                      className={`px-2 py-1.5 text-[10px] sm:text-xs font-semibold truncate text-center ${
                        isActive ? 'bg-amber-400 text-[#0A2540]' : 'bg-slate-900/90 text-slate-200'
                      }`}
                    >
                      {photo.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Details Panel */}
          <div className="lg:col-span-5 bg-slate-900/65 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/35 text-orange-300 text-xs font-semibold mb-4">
                Original Product Photos
              </span>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">
                Rechargeable Emergency Torch
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Practical handheld rechargeable torch designed for everyday household backup,
                agricultural night work, outdoor movement, and emergency lighting situations.
              </p>

              <ul className="mt-6 space-y-3">
                {PRACTICAL_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
                Contact our team for model availability (<span translate="no" className="notranslate">Jai Plus</span> /{' '}
                <span translate="no" className="notranslate">Jai Lite</span>), retail or bulk dealer
                enquiries, and current product details.
              </p>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="#contact"
                onClick={() => onSelectInquiry('Rechargeable Torches Bulk Purchase')}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-sm font-bold shadow-md transition-colors"
              >
                <span>Enquire About This Product</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/919828104233?text=Hello%20JAI%20INDUSTRIES%2C%20I%20would%20like%20to%20enquire%20about%20the%20Rechargeable%20Emergency%20Torch."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/10 text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Night-Time Promotional Visual Banner */}
        <div className="mt-14 rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-xl">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            <img
              src="/assets/torch_night_promo.jpg"
              alt="Farmer using the orange JAI INDUSTRIES Rechargeable Emergency Torch in an agricultural field at night"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/95 via-[#0A2540]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-xl">
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-amber-300 mb-1.5">
                  Built for Real-World Conditions
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug">
                  Reliable Night Lighting for Fields, Homes &amp; Emergencies
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-200">
                  Practical illumination during night-time agricultural rounds, power cuts, and
                  outdoor tasks.
                </p>
              </div>
              <a
                href="#contact"
                onClick={() => onSelectInquiry('Rechargeable Torches Bulk Purchase')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-xs sm:text-sm font-bold shrink-0 transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Primary Use Cases Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl p-5 bg-white/5 border border-white/10"
              >
                <Icon className="w-5 h-5 text-amber-400 mb-3" />
                <h4 className="font-heading text-sm font-bold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
