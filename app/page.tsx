'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import OutcomesBar from '@/components/OutcomesBar';
import HowItWorks from '@/components/HowItWorks';
import WhatYouReceive from '@/components/WhatYouReceive';
import WhyChooseUs from '@/components/WhyChooseUs';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import IdeaIntakeModal from '@/components/IdeaIntakeModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#start-prototype') {
        setIsModalOpen(true);
      }
    };

    // Check on mount
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Handle CTA clicks
    const handleCTAClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href="#start-prototype"]');
      if (link) {
        e.preventDefault();
        setIsModalOpen(true);
      }
    };

    document.addEventListener('click', handleCTAClick);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleCTAClick);
    };
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    // Clear the hash without triggering navigation
    if (window.location.hash === '#start-prototype') {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <main className="min-h-screen mystical-bg">
      {/* Alchemy symbols background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="alchemy-symbol top-1/4 left-1/4 w-24 h-24 opacity-[0.02]">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="50" cy="35" r="8" fill="currentColor"/>
            <circle cx="35" cy="58" r="8" fill="currentColor"/>
            <circle cx="65" cy="58" r="8" fill="currentColor"/>
          </svg>
        </div>
        <div className="alchemy-symbol top-3/4 right-1/4 w-32 h-32 opacity-[0.02]">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon points="50,20 20,70 80,70" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
        <div className="alchemy-symbol top-1/2 right-1/3 w-20 h-20 opacity-[0.02]">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2" transform="rotate(45 50 50)"/>
            <circle cx="50" cy="50" r="10" fill="currentColor"/>
          </svg>
        </div>
      </div>

      <Header />
      <HeroSection />
      <OutcomesBar />
      <HowItWorks />
      <WhatYouReceive />
      <WhyChooseUs />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />

      <IdeaIntakeModal isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}