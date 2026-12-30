import React, { useState } from 'react';
import {
  Landmark,
  CheckCircle2,
  Calculator,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Info,
} from 'lucide-react';

const SUBSIDY_SLABS = [
  {
    capacity: '1 kW Rooftop System',
    amount: '₹30,000',
    note: 'Central Financial Assistance',
    fit: 'Suitable for compact homes with lower monthly electricity consumption.',
    featured: false,
  },
  {
    capacity: '2 kW Rooftop System',
    amount: '₹60,000',
    note: 'Central Financial Assistance',
    fit: 'Balanced option for typical Indian households with regular appliance use.',
    featured: true,
  },
  {
    capacity: '3 kW & Above',
    amount: '₹78,000',
    note: 'Maximum Capped Central Subsidy',
    fit: 'Best suited for larger homes. Subsidy remains capped at ₹78,000 above 3 kW.',
    featured: false,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation & Site Review',
    desc: 'We review your electricity bill, roof area, and consumption pattern to recommend a suitable system capacity.',
  },
  {
    step: '02',
    title: 'Portal Application Guidance',
    desc: 'Step-by-step guidance for registration and technical feasibility approval on the official PM Surya Ghar portal.',
  },
  {
    step: '03',
    title: 'Installation & Net Metering',
    desc: 'Rooftop solar installation using compliant DCR modules followed by coordination for DISCOM net-meter inspection.',
  },
  {
    step: '04',
    title: 'Commissioning & Subsidy Credit',
    desc: 'After commissioning approval, eligible subsidy is credited directly to the beneficiary bank account by the government.',
  },
];

const FAQS = [
  {
    q: 'Who can apply under PM Surya Ghar: Muft Bijli Yojana?',
    a: 'Indian residential homeowners with a valid grid-connected domestic electricity connection and suitable roof space can apply through the official national portal (pmsuryaghar.gov.in), subject to local DISCOM approval and scheme guidelines.',
  },
  {
    q: 'How is the subsidy amount disbursed?',
    a: 'After installation, inspection, and commissioning approval on the official portal, the Central Financial Assistance (subsidy) is transferred via Direct Benefit Transfer (DBT) to the applicant’s linked bank account. Timelines are governed by the portal and DISCOM.',
  },
  {
    q: 'Why do solar panels need to be DCR-compliant for this scheme?',
    a: 'To qualify for the central residential subsidy under PM Surya Ghar, the installed solar modules must meet the government’s Domestic Content Requirement (DCR) and ALMM listing norms in force at the time of application.',
  },
  {
    q: 'Are commercial or factory roofs eligible for PM Surya Ghar?',
    a: 'No. PM Surya Ghar is strictly for residential rooftop connections. Commercial, industrial, and non-scheme installations are handled separately under our Non-PM Solar Installation services.',
  },
];

export default function PmSolarSection({ onSelectInquiry }) {
  const [monthlyBill, setMonthlyBill] = useState(4000);
  const [openFaq, setOpenFaq] = useState(0);

  // Indicative residential sizing & subsidy estimator (official central slabs)
  let recommendedKw = Math.ceil(monthlyBill / 7.5 / 120);
  if (recommendedKw < 1) recommendedKw = 1;
  if (recommendedKw > 10) recommendedKw = 10;

  let subsidy = 78000;
  if (recommendedKw === 1) subsidy = 30000;
  else if (recommendedKw === 2) subsidy = 60000;

  return (
    <section id="pm-solar" className="py-20 sm:py-24 bg-[#FFFBEB]/60 border-y border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-4">
            <Landmark className="w-3.5 h-3.5" />
            <span>Government Scheme Division</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            PM Surya Ghar: Muft Bijli Yojana
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Dedicated consultation and rooftop solar installation guidance for residential
            customers applying under the Government of India&apos;s rooftop solar subsidy scheme.
          </p>
        </div>

        {/* Subsidy Slabs */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBSIDY_SLABS.map((slab) => (
            <div
              key={slab.capacity}
              className={`corp-card rounded-2xl p-6 sm:p-7 bg-white border ${
                slab.featured
                  ? 'border-amber-400 ring-1 ring-amber-300 shadow-md relative'
                  : 'border-slate-200'
              }`}
            >
              {slab.featured && (
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-[#0A2540] text-[11px] font-bold uppercase tracking-wide mb-4">
                  Common Home Choice
                </span>
              )}
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {slab.capacity}
              </div>
              <div className="mt-2 font-heading text-4xl font-extrabold text-[#0A2540]">
                {slab.amount}
              </div>
              <div className="mt-1 text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{slab.note}</span>
              </div>
              <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                {slab.fit}
              </p>
            </div>
          ))}
        </div>

        {/* Official verification note */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-600 bg-white/80 border border-amber-200/70 rounded-lg px-4 py-3">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            Subsidy figures reflect central residential slabs published under PM Surya Ghar: Muft
            Bijli Yojana. Final eligibility, state top-ups (if any), and disbursement are subject to
            current government and DISCOM guidelines on{' '}
            <a
              href="https://pmsuryaghar.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B4EA2] hover:underline inline-flex items-center gap-1"
            >
              pmsuryaghar.gov.in
              <ExternalLink className="w-3 h-3" />
            </a>
            .
          </span>
        </div>

        {/* Estimator + Process Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Indicative Subsidy Estimator */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-lg bg-[#0B4EA2]/10 text-[#0B4EA2] flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#0A2540]">
                Residential Subsidy Estimator
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Slide to match your average monthly electricity bill for an indicative capacity and
              applicable central subsidy bracket.
            </p>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm font-medium mb-3">
                  <label htmlFor="bill-range" className="text-slate-700">
                    Monthly Electricity Bill
                  </label>
                  <span className="font-heading font-bold text-[#0B4EA2]">
                    ₹{monthlyBill.toLocaleString('en-IN')} / month
                  </span>
                </div>
                <input
                  id="bill-range"
                  type="range"
                  min="1000"
                  max="20000"
                  step="500"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(parseInt(e.target.value, 10))}
                  className="solar-slider"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
                  <span>₹1,000</span>
                  <span>₹10,000</span>
                  <span>₹20,000+</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3.5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-sm text-slate-600">Indicative System Size</span>
                  <span className="font-heading text-lg font-extrabold text-[#0A2540]">
                    {recommendedKw} kW
                  </span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-sm text-slate-600">Applicable Central Subsidy</span>
                  <span className="font-heading text-xl font-extrabold text-emerald-700">
                    ₹{subsidy.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Exact system pricing, roof assessment, and final savings depend on your location,
                  tariff slab, shading, and selected components. Contact us for a tailored quotation.
                </p>
              </div>

              <a
                href="#contact"
                onClick={() => onSelectInquiry('Solar Rooftop (PM Surya Ghar Subsidy)')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0B4EA2] hover:bg-[#083B7A] text-white text-sm font-semibold transition-colors"
              >
                <span>Enquire for {recommendedKw} kW PM Surya Ghar Solar</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="lg:col-span-7">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540] mb-6">
              How the Application &amp; Installation Process Works
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white rounded-xl p-5 border border-slate-200"
                >
                  <span className="font-heading text-xs font-extrabold tracking-widest text-amber-600">
                    STEP {item.step}
                  </span>
                  <h4 className="mt-1.5 font-heading text-base font-bold text-[#0A2540]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Compact FAQ Accordion */}
            <div className="mt-8">
              <h4 className="font-heading text-base font-bold text-[#0A2540] mb-3">
                Frequently Asked Questions
              </h4>
              <div className="space-y-2.5">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-sm font-semibold text-[#0A2540]">{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
