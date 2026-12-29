import React, { useState } from 'react';
import { Layers, ChevronRight } from 'lucide-react';

const SOLAR_LAYERS = [
  {
    id: 1,
    title: 'Tempered ARC Solar Glass',
    short: 'Front protective glass layer',
    description:
      'Low-iron toughened glass with an anti-reflective coating helps maximize sunlight transmission while shielding the internal solar cells from weather and dust.',
    role: 'Light Transmission & Weather Shield',
    image: '/assets/layer1_arc_glass.jpg',
  },
  {
    id: 2,
    title: 'EVA Encapsulant Film',
    short: 'Moisture & impact cushioning',
    description:
      'Encapsulant layers bond and protect the photovoltaic cells against humidity, vibration, and thermal stress for long-term outdoor durability.',
    role: 'Cell Sealing & Protection',
    image: '/assets/layer2_eva_film.jpg',
  },
  {
    id: 3,
    title: 'Solar Cell Matrix',
    short: 'Core electricity generation layer',
    description:
      'Interconnected silicon solar cells convert incident sunlight into direct current (DC) electricity, which your inverter transforms for household or commercial use.',
    role: 'Photovoltaic Power Conversion',
    image: '/assets/layer3_cell_matrix.jpg',
  },
  {
    id: 4,
    title: 'Backsheet / Rear Glass',
    short: 'Rear electrical & UV insulation',
    description:
      'The protective backsheet (or rear glass in dual-glass modules) insulates the internal circuitry and guards the panel rear against moisture and UV exposure.',
    role: 'Insulation & Structural Barrier',
    image: '/assets/layer4_backsheet.jpg',
  },
  {
    id: 5,
    title: 'Frame & Junction Box',
    short: 'Mounting strength & safe wiring',
    description:
      'An anodized aluminum frame supports secure rooftop or ground mounting, while the sealed junction box houses connectors and protective bypass diodes.',
    role: 'Mounting & Electrical Connection',
    image: '/assets/layer5_junction_box.jpg',
  },
];

export default function TechExplorer() {
  const [activeId, setActiveId] = useState(1);
  const current = SOLAR_LAYERS.find((layer) => layer.id === activeId) || SOLAR_LAYERS[0];

  return (
    <section id="solar-technology" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0B4EA2] text-xs font-bold mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>How Solar Modules Work</span>
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Inside a Modern Solar Panel
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select any layer below to understand the typical construction of a rooftop or
            agricultural solar module.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Layer Selector */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Solar panel layers">
            {SOLAR_LAYERS.map((layer) => {
              const isActive = layer.id === activeId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(layer.id)}
                  className={`w-full text-left p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                    isActive
                      ? 'bg-[#0B4EA2] border-[#0B4EA2] text-white shadow-md'
                      : 'bg-white border-slate-200 text-[#0A2540] hover:border-[#0B4EA2]/50 hover:bg-blue-50/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg font-heading text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-[#0B4EA2]'
                      }`}
                    >
                      0{layer.id}
                    </span>
                    <div className="min-w-0">
                      <div className="font-heading text-sm font-bold truncate">{layer.title}</div>
                      <div className={`text-xs truncate ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>
                        {layer.short}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-400'}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Layer Detail Card */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <div className="relative h-60 sm:h-72 bg-slate-900 overflow-hidden">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-opacity duration-300"
                loading="lazy"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#0A2540] text-xs font-bold shadow-sm">
                Layer {current.id} of 5
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-600">
                {current.role}
              </div>
              <h3 className="mt-1.5 font-heading text-2xl font-bold text-[#0A2540]">
                {current.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {current.description}
              </p>
              <p className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                Illustrative overview of typical photovoltaic module construction. Exact module
                brand, wattage, and warranty terms are confirmed in your project quotation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
