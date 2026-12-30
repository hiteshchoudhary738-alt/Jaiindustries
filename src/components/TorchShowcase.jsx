import React from 'react';
import {
  Flashlight,
  BatteryCharging,
  Home,
  Moon,
  ShieldAlert,
  Briefcase,
  ArrowRight,
  MessageCircle,
  Clock,
} from 'lucide-react';
import BrandName from './BrandName';

const MODELS = [
  {
    name: 'Jai Plus',
    category: 'Rechargeable Torch',
    image: '/assets/torch_product.jpg',
    description:
      'Designed for dependable portable lighting during household power cuts, night-time farm work, and outdoor utility needs.',
    highlights: [
      'Rechargeable battery with good backup after ~8 hours of full charging',
      'Practical for agricultural night checks & emergency lighting',
      'Detailed specifications & bulk pricing available on enquiry',
    ],
  },
  {
    name: 'Jai Lite',
    category: 'Compact Emergency Lighting',
    image: '/assets/torch_hero_bg.jpg',
    description:
      'Handy rechargeable torch suited for everyday household use, travel, shops, and quick emergency lighting when conventional power goes out.',
    highlights: [
      'Rechargeable design with good backup after ~8 hours of full charging',
      'Convenient for daily home, shop, and outdoor tasks',
      'Model details, stock & dealer rates available on enquiry',
    ],
  },
];

const USE_CASES = [
  {
    icon: Home,
    title: 'Household Power Cuts',
    desc: 'Reliable portable light ready for evenings and unexpected electricity outages.',
  },
  {
    icon: Moon,
    title: 'Night-Time Farm Work',
    desc: 'Practical illumination for outdoor agricultural rounds, irrigation checks, and field movement.',
  },
  {
    icon: ShieldAlert,
    title: 'Emergency Lighting',
    desc: 'Dependable backup lighting kept on hand for safety during storms or urgent night tasks.',
  },
  {
    icon: Briefcase,
    title: 'Everyday Utility',
    desc: 'Useful for shops, workshops, watchmen, and regular personal or professional use.',
  },
];

export default function TorchShowcase({ onSelectInquiry }) {
  return (
    <section id="products" className="py-20 sm:py-24 bg-[#0A2540] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold mb-4">
              <Flashlight className="w-3.5 h-3.5" />
              <span>Lighting Products Division</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Rechargeable Torches &amp; Emergency Lighting
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Built for everyday dependability — <BrandName /> offers rechargeable torches suited
              for homes, farms, shops, and emergency lighting needs.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/5 border border-white/15 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Charging &amp; Backup</div>
              <div className="text-sm font-bold text-white">
                ~8 Hrs Full Charge • Good Battery Backup
              </div>
            </div>
          </div>
        </div>

        {/* Product Model Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MODELS.map((model) => (
            <article
              key={model.name}
              className="rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10 hover:border-amber-400/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-950">
                  <img
                    src={model.image}
                    alt={`${model.name} rechargeable torch`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A2540]/85 backdrop-blur-sm border border-white/15 text-[11px] font-semibold text-amber-300">
                    {model.category}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 translate="no" className="notranslate font-heading text-2xl font-bold text-white">
                    {model.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {model.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {model.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <BatteryCharging className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={() => onSelectInquiry('Rechargeable Torches Bulk Purchase')}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0A2540] text-sm font-bold transition-colors"
                >
                  <span>
                    Enquire About <span translate="no" className="notranslate">{model.name}</span>
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/919828104233?text=${encodeURIComponent(
                    `Hello Jai Industries, I would like details and pricing for the ${model.name} rechargeable torch.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/10 text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Image authenticity disclaimer (subtle & transparent) */}
        <p className="mt-4 text-xs text-slate-400">
          Note: Representative lighting imagery shown above. Contact us on WhatsApp or via enquiry
          form for current model photographs, technical specifications, retail and bulk dealer
          availability.
        </p>

        {/* Primary Use Cases Strip */}
        <div className="mt-14 pt-12 border-t border-white/10">
          <h3 className="font-heading text-lg font-bold text-white mb-6">
            Primary Everyday &amp; Field Applications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
      </div>
    </section>
  );
}
