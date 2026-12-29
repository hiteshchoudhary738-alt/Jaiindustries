import React, { useState, useEffect, useMemo } from 'react';
import {
  Send,
  CheckCircle2,
  User,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Loader2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import SearchableSelect from './SearchableSelect';
import { INDIAN_STATES_UTS, getDistrictsForState } from '../data/indiaLocations';

const INQUIRY_OPTIONS = [
  'Solar Rooftop (PM Surya Ghar Subsidy)',
  'Residential Solar (Non-PM Scheme)',
  'Commercial Solar Plant',
  'Farm Solar Water Pump (PM-KUSUM)',
  'Rechargeable Torches Bulk Purchase',
];

const PIN_CODE_REGEX = /^[1-9][0-9]{5}$/;

export default function LeadForm({ selectedType }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    cityVillage: '',
    state: '',
    district: '',
    pinCode: '',
    type: selectedType || INQUIRY_OPTIONS[0],
    bill: '₹2,500 - ₹5,000',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [pinTouched, setPinTouched] = useState(false);

  useEffect(() => {
    if (selectedType && INQUIRY_OPTIONS.includes(selectedType)) {
      setFormData((prev) => ({
        ...prev,
        type: selectedType,
        bill:
          selectedType === 'Rechargeable Torches Bulk Purchase'
            ? 'Bulk Torch Inquiry'
            : prev.bill === 'Bulk Torch Inquiry'
              ? '₹2,500 - ₹5,000'
              : prev.bill,
      }));
    }
  }, [selectedType]);

  const districtOptions = useMemo(
    () => getDistrictsForState(formData.state),
    [formData.state]
  );

  const isTorchInquiry = formData.type === 'Rechargeable Torches Bulk Purchase';
  const isPinValid = PIN_CODE_REGEX.test(formData.pinCode);
  const showPinError = pinTouched && formData.pinCode.length > 0 && !isPinValid;

  const formattedLocation = [
    formData.cityVillage.trim(),
    formData.district.trim(),
    formData.state.trim(),
  ]
    .filter(Boolean)
    .join(', ')
    .concat(formData.pinCode.trim() ? ` - ${formData.pinCode.trim()}` : '');

  const handleStateChange = (newState) => {
    setFormData((prev) => ({
      ...prev,
      state: newState,
      district: prev.state === newState ? prev.district : '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setPinTouched(true);

    if (!formData.state) {
      setErrorMsg('Please select a State or Union Territory.');
      return;
    }
    if (!formData.district) {
      setErrorMsg('Please select a District.');
      return;
    }
    if (!formData.cityVillage.trim()) {
      setErrorMsg('Please enter your City or Village.');
      return;
    }
    if (!isPinValid) {
      setErrorMsg('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setSubmitting(true);

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      cityVillage: formData.cityVillage.trim(),
      district: formData.district.trim(),
      state: formData.state.trim(),
      pinCode: formData.pinCode.trim(),
      // Preserved combined field for backward compatibility with existing records/integrations
      location: formattedLocation,
      type: formData.type,
      bill: isTorchInquiry ? 'Bulk Torch Inquiry' : formData.bill,
    };

    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.error || 'We could not submit your enquiry right now. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setErrorMsg(
        'Unable to reach the enquiry server right now. Please call or message us on WhatsApp directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setPinTouched(false);
    setErrorMsg(null);
    setFormData({
      name: '',
      phone: '',
      cityVillage: '',
      state: '',
      district: '',
      pinCode: '',
      type: selectedType || INQUIRY_OPTIONS[0],
      bill: '₹2,500 - ₹5,000',
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Information Column */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B4EA2] mb-3">
              Contact &amp; Enquiry
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] leading-tight tracking-tight">
              Speak With Our Team for a Quote or Consultation
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Share your requirements for PM Surya Ghar solar, non-PM residential or commercial
              installations, agricultural solar solutions, or rechargeable torches.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#0B4EA2]/10 text-[#0B4EA2] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Phone / Sales Helpline
                  </div>
                  <div className="mt-1 flex flex-col sm:flex-row sm:gap-3 text-sm font-bold text-[#0A2540]">
                    <a href="tel:+919828104233" className="hover:text-[#0B4EA2]">
                      +91 9828104233
                    </a>
                    <span className="hidden sm:inline text-slate-300">|</span>
                    <a href="tel:+919783588201" className="hover:text-[#0B4EA2]">
                      +91 9783588201
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/919828104233?text=Hello%20Jai%20Industries%2C%20I%20would%20like%20to%20enquire%20about%20your%20solar%20services%20or%20rechargeable%20torches."
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 hover:border-emerald-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                    WhatsApp Support
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#0A2540]">
                    Chat directly with our team
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#0B4EA2]/10 text-[#0B4EA2] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Email
                  </div>
                  <a
                    href="mailto:info@jaiindustries.com"
                    className="mt-1 block text-sm font-bold text-[#0A2540] hover:text-[#0B4EA2]"
                  >
                    info@jaiindustries.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#0B4EA2]/10 text-[#0B4EA2] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Address
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#0A2540] leading-relaxed">
                    Jai Industries, New Bus Stand Bali, Bali, Dist. Pali, Rajasthan, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Business hours 10:00A.M - 7:00P.M</span>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-9 shadow-sm">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 mb-7">
                Fill in the details below and our team will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Personal Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                    >
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:ring-2 focus:ring-[#0B4EA2]/30 focus:border-[#0B4EA2] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-bold">
                        +91
                      </span>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        title="Please enter a 10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                          })
                        }
                        placeholder="10-digit mobile number"
                        className="w-full pl-12 pr-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:ring-2 focus:ring-[#0B4EA2]/30 focus:border-[#0B4EA2] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Structured Location Group */}
                <div className="pt-2 pb-1 border-t border-slate-200/80">
                  <div className="text-xs font-bold text-[#0B4EA2] uppercase tracking-wider mb-3.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Location Details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* State (Searchable Dropdown) */}
                    <div>
                      <label
                        htmlFor="inquiry-state"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                      >
                        State / Union Territory *
                      </label>
                      <SearchableSelect
                        id="inquiry-state"
                        options={INDIAN_STATES_UTS}
                        value={formData.state}
                        onChange={handleStateChange}
                        placeholder="Select State / UT"
                        searchPlaceholder="Search state or UT..."
                        emptyMessage="No matching state found"
                        required
                      />
                    </div>

                    {/* District (Dependent Dropdown) */}
                    <div>
                      <label
                        htmlFor="inquiry-district"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                      >
                        District *
                      </label>
                      <SearchableSelect
                        id="inquiry-district"
                        options={districtOptions}
                        value={formData.district}
                        onChange={(district) => setFormData((prev) => ({ ...prev, district }))}
                        placeholder={
                          formData.state ? 'Select District' : 'Select State first'
                        }
                        searchPlaceholder="Search district..."
                        emptyMessage="No matching district found"
                        disabled={!formData.state}
                        required
                      />
                    </div>

                    {/* City / Village (Text Input) */}
                    <div>
                      <label
                        htmlFor="inquiry-city"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                      >
                        City / Village *
                      </label>
                      <input
                        id="inquiry-city"
                        type="text"
                        required
                        value={formData.cityVillage}
                        onChange={(e) =>
                          setFormData({ ...formData, cityVillage: e.target.value })
                        }
                        placeholder="Enter city or village name"
                        className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:ring-2 focus:ring-[#0B4EA2]/30 focus:border-[#0B4EA2] focus:outline-none transition-colors"
                      />
                    </div>

                    {/* PIN Code (6-Digit Indian Postal Validation) */}
                    <div>
                      <label
                        htmlFor="inquiry-pin"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                      >
                        PIN Code *
                      </label>
                      <input
                        id="inquiry-pin"
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={6}
                        pattern="[1-9][0-9]{5}"
                        title="Enter a valid 6-digit Indian PIN code (cannot start with 0)"
                        value={formData.pinCode}
                        onBlur={() => setPinTouched(true)}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            pinCode: e.target.value.replace(/\D/g, '').slice(0, 6),
                          })
                        }
                        placeholder="e.g. 306701"
                        className={`w-full px-3.5 py-3 rounded-lg bg-white border text-slate-900 text-sm focus:ring-2 focus:outline-none transition-colors ${
                          showPinError
                            ? 'border-red-400 focus:ring-red-200 focus:border-red-500'
                            : 'border-slate-300 focus:ring-[#0B4EA2]/30 focus:border-[#0B4EA2]'
                        }`}
                      />
                      {showPinError && (
                        <p className="mt-1 text-[11px] font-medium text-red-600">
                          Enter a valid 6-digit Indian PIN code (first digit 1–9).
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Service / Product Details */}
                <div className="pt-2 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className={isTorchInquiry ? 'sm:col-span-2' : ''}>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                    >
                      Service / Product *
                    </label>
                    <select
                      id="inquiry-type"
                      value={formData.type}
                      onChange={(e) => {
                        const nextType = e.target.value;
                        setFormData({
                          ...formData,
                          type: nextType,
                          bill:
                            nextType === 'Rechargeable Torches Bulk Purchase'
                              ? 'Bulk Torch Inquiry'
                              : formData.bill === 'Bulk Torch Inquiry'
                                ? '₹2,500 - ₹5,000'
                                : formData.bill,
                        });
                      }}
                      className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:ring-2 focus:ring-[#0B4EA2]/30 focus:border-[#0B4EA2] focus:outline-none transition-colors"
                    >
                      {INQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {!isTorchInquiry && (
                    <div>
                      <label
                        htmlFor="inquiry-bill"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
                      >
                        Monthly Electricity Bill (Optional)
                      </label>
                      <select
                        id="inquiry-bill"
                        value={formData.bill}
                        onChange={(e) => setFormData({ ...formData, bill: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:ring-2 focus:ring-[#0B4EA2]/30 focus:border-[#0B4EA2] focus:outline-none transition-colors"
                      >
                        <option value="Below ₹2,500">Below ₹2,500 / month</option>
                        <option value="₹2,500 - ₹5,000">₹2,500 - ₹5,000 / month</option>
                        <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000 / month</option>
                        <option value="Above ₹10,000">Above ₹10,000 / month</option>
                      </select>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-red-700 text-xs font-medium"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-lg font-bold text-white bg-[#0B4EA2] hover:bg-[#083B7A] disabled:opacity-60 text-sm sm:text-base shadow-sm transition-colors flex items-center justify-center gap-2.5"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting your enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {submitted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-success-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-2xl border border-slate-200">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3
              id="enquiry-success-title"
              className="font-heading text-2xl font-bold text-[#0A2540]"
            >
              Enquiry Received
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Thank you, <span className="font-semibold text-[#0A2540]">{formData.name}</span>. We
              have recorded your enquiry for{' '}
              <span className="font-semibold text-[#0A2540]">{formData.type}</span> from{' '}
              <span className="font-semibold text-[#0A2540]">{formattedLocation}</span> and will
              reach out on <span className="font-semibold text-[#0A2540]">+91 {formData.phone}</span>.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="mt-6 w-full py-3 rounded-lg bg-[#0B4EA2] hover:bg-[#083B7A] text-white text-sm font-semibold transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
