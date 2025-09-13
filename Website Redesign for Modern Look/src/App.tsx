import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortalsSection } from './components/PortalsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { EstablishmentSection } from './components/EstablishmentSection';
import { FinalCTA } from './components/FinalCTA';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafbfc] font-['Inter',_sans-serif]">
      <Header />
      <Hero />
      
      <main className="space-y-20">
        <PortalsSection />
        <BenefitsSection />
        <AdvantagesSection />
        <EstablishmentSection />
        <WhyChooseSection />
        <FeaturesGrid />
        <FinalCTA />
      </main>
      
      <Newsletter />
      <Footer />
    </div>
  );
}