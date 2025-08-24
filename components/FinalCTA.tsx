'use client';

import { ArrowRight, Sparkles } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="energy-line mb-16 max-w-6xl mx-auto"></div>
      
      <div className="max-w-4xl mx-auto text-center relative">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-[#FED66D] mb-4">
            <Sparkles className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wide">The Transformation Awaits</span>
            <Sparkles className="w-6 h-6" />
          </div>
          
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#F5F5F7] via-[#FED66D] to-[#F5F5F7] bg-clip-text text-transparent leading-tight">
            Ready to Turn Your Idea
            <br />
            Into <span className="text-[#FED66D]">Gold?</span>
          </h2>
          
          <p className="text-xl text-[#F5F5F7]/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Submit your idea—no obligation. We'll confirm scope before work begins 
            and have you holding a working prototype within a week.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <a
            href="#start-prototype"
            className="btn-primary text-xl px-10 py-5 inline-flex items-center gap-3 group shadow-2xl shadow-[#FED66D]/20 hover:shadow-[#FED66D]/40 transition-all duration-300"
            data-analytics="final-cta-start-prototype"
          >
            <Sparkles className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
            Start Your Prototype
            <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <p className="text-sm text-[#F5F5F7]/60">
          Join the founders who've already transformed their ideas into reality
        </p>

        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-r from-[#FED66D]/10 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-l from-[#AD19D1]/10 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute top-1/4 right-1/3 w-24 h-24 bg-gradient-to-b from-[#5CFBF7]/10 to-transparent rounded-full blur-2xl"></div>
        </div>
      </div>

      <div className="energy-line mt-16 max-w-6xl mx-auto"></div>
    </section>
  );
};

export default FinalCTA;