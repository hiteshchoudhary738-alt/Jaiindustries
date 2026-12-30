import React from 'react';
import { ArrowRight, Sun, Building2, Sprout, Flashlight } from 'lucide-react';
import BrandName from './BrandName';

const PILLARS = [
  {
    icon: Sun,
    title: 'PM Surya Ghar Solar',
    desc: 'Residential rooftop guidance & subsidy assistance',
    href: '#pm-solar',
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    icon: Building2,
    title: 'Non-PM Solar',
    desc: 'Residential, commercial & industrial installations',
    href: '#non-pm-solar',
    accent: 'text-[#0B4EA2] bg-blue-50',
  },
  {
    icon: Sprout,
    title: 'Agricultural Solar',
    desc: 'Solar water pumps & farm energy solutions',
    href: '#agricultural-solar',
    accent: 'text-emerald-700 bg-emerald-50',
  },
  {
    icon: Flashlight,
    title: 'Rechargeable Torches',
    desc: 'Household, farm & emergency portable lighting',
    href: '#products',
    accent: 'text-slate-700 bg-slate-100',
  },
];

export default function Hero({ onSelectInquiry }) {
  return (
    <section id="home" className="relative bg-[#0A2540]">
      {/* Background Image with balanced corporate scrim */}
      <div className="relative overflow-hidden">
        <img
          src="/assets/solar_hero_bg.jpg"
          alt="Solar panel installation overlooking green farmland"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A2540]/92 via-[#0A2540]/80 to-[#0A2540]/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-28 sm:pb-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold text-amber-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Rajasthan&apos;s Trusted Solar &amp; Lighting Partner</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-[1.12] tracking-tight">
              Reliable Solar Energy &amp; Portable Lighting for{' '}
              <span className="text-amber-400">Homes, Businesses &amp; Farms</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              From PM Surya Ghar rooftop solar guidance and commercial installations to agricultural
              solar water pumps and dependable rechargeable torches — <BrandName /> delivers practical
              energy solutions backed by local support.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
              <a
                href="#pm-solar"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0A2540] text-sm sm:text-base font-bold shadow-lg transition-colors"
              >
                <span>Explore Solar Schemes</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={() => onSelectInquiry('Solar Rooftop (PM Surya Ghar Subsidy)')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 text-sm sm:text-base font-semibold backdrop-blur-sm transition-colors"
              >
                <span>Request Free Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Pillar Business Strip Overlapping Hero Base */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                className="corp-card group bg-white rounded-xl p-5 border border-slate-200 shadow-md flex items-start gap-4"
              >
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${item.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading text-sm font-bold text-[#0A2540] group-hover:text-[#0B4EA2] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 leading-snug">{item.desc}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
