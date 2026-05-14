import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ClientsSection } from './components/ClientsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TechnologiesSection } from './components/TechnologiesSection';
import { AboutSection } from './components/AboutSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { ChatBot } from './components/ChatBot';

export default function App() {
  return (
    <div className="min-h-screen bg-[#05070A] font-sans text-slate-100 selection:bg-indigo-500/30 overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <FeaturesSection />
        <ClientsSection />
        <PortfolioSection />
        <TechnologiesSection />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}
