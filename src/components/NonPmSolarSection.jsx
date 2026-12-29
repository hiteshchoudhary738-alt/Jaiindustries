import React from 'react';
import { Home, Building2, Check, ArrowRight } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: Home,
    badge: 'Residential • Non-Scheme',
    title: 'Residential Rooftop Solar (Non-PM)',
    desc: 'Independent rooftop solar installations for homeowners who prefer custom configurations or do not opt for the PM government subsidy process.',
    points: [
      'Flexible system design tailored to roof layout and household load',
      'Consultation on module, inverter, and mounting options',
      'Direct installation scheduling without subsidy portal timelines',
      'Suitable for homes, farmhouses, and residential annexes',
    ],
    ctaLabel: 'Enquire for Non-PM Home Solar',
    inquiryType: 'Residential Solar (Non-PM Scheme)',
    accent: 'text-[#0B4EA2] bg-blue-50',
  },
  {
    icon: Building2,
    badge: 'Commercial & Industrial',
    title: 'Commercial & Industrial Solar Plants',
    desc: 'Complete solar energy solutions designed to help shops, warehouses, offices, factories, and institutions reduce long-term electricity expenses.',
    points: [
      'Site evaluation based on daytime power demand and roof capacity',
      'Structured planning for dependable daytime power generation',
      'End-to-end installation coordination and technical support',
      'Clear consultation on system sizing and operational considerations',
    ],
    ctaLabel: 'Request Commercial Consultation',
    inquiryType: 'Commercial Solar Plant',
    accent: 'text-[#0A2540] bg-slate-100',
  },
];

export default function NonPmSolarSection({ onSelectInquiry }) {
  return (
    <section id="non-pm-solar" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B4EA2] mb-3">
              Non-PM Solar Installations
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
              Custom Solar Solutions Without Government Scheme Constraints
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Separate from PM Surya Ghar, our Non-PM solar services cover independent residential
              rooftops as well as commercial and industrial establishments seeking tailored
              installations.
            </p>
          </div>
          <a
            href="#contact"
            onClick={() => onSelectInquiry('Commercial Solar Plant')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B4EA2] hover:text-[#083B7A] shrink-0"
          >
            <span>Discuss your project</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SOLUTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="corp-card bg-slate-50 rounded-2xl border border-slate-200 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.accent}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-[#0A2540]">{item.title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <a
                    href="#contact"
                    onClick={() => onSelectInquiry(item.inquiryType)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0A2540] hover:bg-[#0B4EA2] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
