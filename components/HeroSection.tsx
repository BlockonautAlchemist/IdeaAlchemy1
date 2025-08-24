'use client';

import { ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-[#F5F5F7] via-[#FED66D] to-[#F5F5F7] bg-clip-text text-transparent leading-tight">
            From Idea to Prototype
            <br />
            <span className="text-[#FED66D]">in Under a Week</span>
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl mb-8 text-[#F5F5F7]/80 max-w-3xl mx-auto leading-relaxed">
            We turn your vision into a working AI-powered MVP—fast, affordable, 
            and complete with the playbook to take it further.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="#start-prototype"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2 group"
              data-analytics="hero-cta-start-prototype"
            >
              Start Your Prototype
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#how-it-works"
              className="btn-secondary text-lg px-8 py-4 inline-flex items-center gap-2 group"
              data-analytics="hero-cta-see-how-it-works"
            >
              <Play className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              See How It Works
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-[#F5F5F7]/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#5CFBF7] rounded-full"></div>
              <span>Founder-friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#FED66D] rounded-full"></div>
              <span>Fixed price</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#AD19D1] rounded-full"></div>
              <span>No lock-in</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-r from-[#FED66D]/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-gradient-to-l from-[#AD19D1]/5 to-transparent rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default HeroSection;