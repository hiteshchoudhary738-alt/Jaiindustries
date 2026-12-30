import React from 'react';
import { ShieldCheck, Compass, Wrench, HeadphonesIcon } from 'lucide-react';
import BrandName from './BrandName';

const REASONS = [
  {
    icon: Compass,
    title: 'Clear Scheme Guidance',
    desc: 'Straightforward assistance to help you understand PM Surya Ghar eligibility, documentation, and the difference between scheme and non-scheme solar.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest, Transparent Approach',
    desc: 'Practical recommendations tailored to your actual electricity consumption, roof space, or farm irrigation requirements — without inflated promises.',
  },
  {
    icon: Wrench,
    title: 'End-to-End Support',
    desc: 'From initial site consultation and system planning to installation coordination and product selection for homes, farms, and businesses.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Local Presence in Bali, Pali',
    desc: 'Accessible, direct customer support via phone and WhatsApp so you always have a reliable point of contact before and after purchase.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B4EA2] mb-3">
              About <BrandName />
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] leading-tight tracking-tight">
              Practical Energy Solutions Built for Everyday Needs
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed">
              Based in Bali, District Pali, Rajasthan, <BrandName /> serves households,
              commercial establishments, and farmers with dependable solar energy installations and
              portable rechargeable lighting products.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Whether you are exploring rooftop solar under the PM Surya Ghar Muft Bijli Yojana,
              planning an independent residential or commercial solar setup, powering agricultural
              water pumps, or sourcing reliable rechargeable torches for night work and power cuts,
              our team helps you make an informed decision.
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center gap-4">
              <img
                src="/assets/company_logo.png"
                alt="JAI INDUSTRIES emblem"
                className="h-12 w-auto object-contain"
              />
              <div>
                <div className="font-heading text-sm font-bold text-[#0A2540]">
                  <BrandName />
                </div>
                <div className="text-xs text-slate-500">
                  Solar Installation Solutions &amp; Rechargeable Lighting • Rajasthan, India
                </div>
              </div>
            </div>
          </div>

          {/* Right Value Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="corp-card bg-slate-50 rounded-xl p-6 border border-slate-200/80"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B4EA2]/10 text-[#0B4EA2] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0A2540]">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
