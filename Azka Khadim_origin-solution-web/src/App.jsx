import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandGuidelinesSection from './components/BrandGuidelinesSection';
import ServicesSection from './components/ServicesSection';
import SRSDashboardPreview from './components/SRSDashboardPreview';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

export default function App() {
  const [isGridActive, setIsGridActive] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const scrollToSRS = () => {
    const el = document.getElementById('srs-platform');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen bg-origin-dark text-slate-100 font-sans ${isGridActive ? 'safe-space-grid' : ''}`}>
      
      {/* Navigation Bar */}
      <Navbar
        isGridActive={isGridActive}
        setIsGridActive={setIsGridActive}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onExploreSRS={scrollToSRS} />

        {/* Brand Guidelines & Visual Identity System */}
        <BrandGuidelinesSection />

        {/* Services & Core Capabilities */}
        <ServicesSection onSelectService={scrollToSRS} />

        {/* SRS Enterprise Platform & Interactive Modules Demo */}
        <SRSDashboardPreview onOpenAuth={() => setIsAuthOpen(true)} />

        {/* Portfolio & Case Studies Showcase */}
        <PortfolioSection />

        {/* Client Onboarding & Contact Intake */}
        <ContactSection />
      </main>

      {/* Client Portal SSO Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* Footer */}
      <Footer onOpenAuth={() => setIsAuthOpen(true)} />

    </div>
  );
}
