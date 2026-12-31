import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SchemeAnnouncement from './components/SchemeAnnouncement';
import AboutSection from './components/AboutSection';
import PmSolarSection from './components/PmSolarSection';
import NonPmSolarSection from './components/NonPmSolarSection';
import AgriculturalSection from './components/AgriculturalSection';
import TorchShowcase from './components/TorchShowcase';
import TechExplorer from './components/TechExplorer';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';

export default function App() {
  const [selectedInquiryType, setSelectedInquiryType] = useState(
    'Solar Rooftop (PM Surya Ghar Subsidy)'
  );

  const handleSelectInquiry = (type) => {
    setSelectedInquiryType(type);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onRequestQuote={handleSelectInquiry} />
      <main className="flex-grow">
        <Hero onSelectInquiry={handleSelectInquiry} />
        <SchemeAnnouncement onSelectInquiry={handleSelectInquiry} />
        <AboutSection />
        <PmSolarSection onSelectInquiry={handleSelectInquiry} />
        <NonPmSolarSection onSelectInquiry={handleSelectInquiry} />
        <AgriculturalSection onSelectInquiry={handleSelectInquiry} />
        <TorchShowcase onSelectInquiry={handleSelectInquiry} />
        <TechExplorer />
        <LeadForm selectedType={selectedInquiryType} />
      </main>
      <Footer />
    </div>
  );
}
