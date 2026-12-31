import React, { useState, useEffect } from 'react';
import { CalendarClock, ArrowRight, ExternalLink } from 'lucide-react';
import BrandName from './BrandName';

function isHindiDocument() {
  if (typeof document === 'undefined') return false;
  const lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  return lang === 'hi' || lang.startsWith('hi-');
}

export default function SchemeAnnouncement({ onSelectInquiry }) {
  const [isHindi, setIsHindi] = useState(isHindiDocument);

  useEffect(() => {
    const sync = () => setIsHindi(isHindiDocument());
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="PM Surya Ghar Yojana announcement"
      className="bg-white pt-10 sm:pt-12 pb-2"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#0A2540] border border-amber-400/40 shadow-lg px-5 py-6 sm:px-8 sm:py-7 lg:px-10">
          {/* Subtle accent stripe */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1.5 bg-amber-400"
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pl-2">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <CalendarClock className="w-5 h-5" />
              </div>

              <div className="min-w-0">
                <h2 className="font-heading text-lg sm:text-xl lg:text-2xl font-extrabold text-white leading-snug tracking-tight">
                  {isHindi ? (
                    <>
                      पीएम सूर्य घर योजना –{' '}
                      <span className="inline-block px-2 py-0.5 rounded-md bg-amber-400 text-[#0A2540] font-black">
                        31 मार्च 2027
                      </span>{' '}
                      से पहले आवेदन करें!
                    </>
                  ) : (
                    <>
                      PM Surya Ghar Yojana – Apply Before{' '}
                      <span className="inline-block px-2 py-0.5 rounded-md bg-amber-400 text-[#0A2540] font-black whitespace-nowrap">
                        31 March 2027
                      </span>
                      !
                    </>
                  )}
                </h2>

                <p className="mt-2 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-3xl">
                  {isHindi ? (
                    <>
                      पीएम सूर्य घर मुफ्त बिजली योजना के तहत रूफटॉप सोलर इंस्टॉलेशन के लिए सहायता
                      प्राप्त करें। पात्रता, आवेदन और इंस्टॉलेशन के मार्गदर्शन के लिए{' '}
                      <BrandName className="font-semibold text-white" /> से संपर्क करें।
                    </>
                  ) : (
                    <>
                      Get assistance with your rooftop solar installation under the PM Surya Ghar
                      Muft Bijli Yojana. Contact{' '}
                      <BrandName className="font-semibold text-white" /> for guidance on
                      eligibility, application and installation.
                    </>
                  )}
                </p>

                <p className="mt-2 text-[11px] text-slate-400">
                  {isHindi ? (
                    <>
                      पात्रता, समय-सीमा और सब्सिडी वितरण आधिकारिक सरकारी एवं डिस्कॉम दिशानिर्देशों के
                      अधीन हैं। नवीनतम विवरण{' '}
                      <a
                        href="https://pmsuryaghar.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-300 hover:underline inline-flex items-center gap-0.5"
                      >
                        pmsuryaghar.gov.in
                        <ExternalLink className="w-3 h-3" />
                      </a>{' '}
                      पर देखें।
                    </>
                  ) : (
                    <>
                      Eligibility, completion timelines, and subsidy disbursement remain subject to
                      official MNRE &amp; DISCOM guidelines on{' '}
                      <a
                        href="https://pmsuryaghar.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-300 hover:underline inline-flex items-center gap-0.5"
                      >
                        pmsuryaghar.gov.in
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      .
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="shrink-0 pl-0 sm:pl-15 lg:pl-0">
              <a
                href="#contact"
                onClick={() => onSelectInquiry?.('Solar Rooftop (PM Surya Ghar Subsidy)')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0A2540] text-sm font-bold shadow-md transition-colors whitespace-nowrap"
              >
                <span>{isHindi ? 'अभी पूछताछ करें' : 'Enquire Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
