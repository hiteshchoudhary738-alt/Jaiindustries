import React from 'react';
import { Sprout, Droplets, SunMedium, Zap, ArrowRight, Info } from 'lucide-react';
import BrandName from './BrandName';

const FARM_APPLICATIONS = [
  {
    icon: Droplets,
    title: 'Solar-Powered Water Pumps',
    desc: 'Reliable daytime pumping solutions for borewells, open wells, and farm irrigation — designed to cut dependence on erratic grid supply and diesel.',
  },
  {
    icon: SunMedium,
    title: 'Agricultural Land Solar Setups',
    desc: 'Practical ground-mounted solar arrays built to support farm lighting, equipment, and daily agricultural energy needs.',
  },
  {
    icon: Zap,
    title: 'Lower Conventional Power Reliance',
    desc: 'Harness abundant Rajasthan sunlight to support consistent farming schedules while reducing recurring fuel and electricity burdens.',
  },
];

export default function AgriculturalSection({ onSelectInquiry }) {
  return (
    <section
      id="agricultural-solar"
      className="py-20 sm:py-24 bg-[#F0FDF4]/80 border-y border-emerald-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-emerald-200/70 bg-white">
              <img
                src="/assets/solar_hero_bg.jpg"
                alt="Solar arrays installed beside green agricultural fields"
                className="w-full h-72 sm:h-96 object-cover"
                loading="lazy"
              />
              <div className="p-4 sm:p-5 bg-white flex flex-wrap items-center justify-between gap-2 border-t border-emerald-100">
                <div>
                  <div className="font-heading text-sm font-bold text-[#0A2540]">
                    Solar Solutions for Farms &amp; Irrigation
                  </div>
                  <div className="text-xs text-slate-500">
                    System sizing tailored to water depth, land area &amp; load requirements
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  Agricultural Division
                </span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-4">
              <Sprout className="w-3.5 h-3.5" />
              <span>Agricultural Solar Solutions</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] leading-tight tracking-tight">
              Powering Farming Operations with Clean Solar Energy
            </h2>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              <BrandName /> supports farmers and agricultural landowners with solar water pump
              solutions and dependable solar installations tailored to rural field conditions.
            </p>

            <div className="mt-8 space-y-5">
              {FARM_APPLICATIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0A2540]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-white/80 border border-emerald-200 p-3.5 text-xs text-slate-600">
              <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                Government agricultural solar schemes and subsidy availability (such as PM-KUSUM)
                vary by state and application cycle. Contact us for current guidance and
                eligibility.
              </span>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                onClick={() => onSelectInquiry('Farm Solar Water Pump (PM-KUSUM)')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Enquire About Farm Solar Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
