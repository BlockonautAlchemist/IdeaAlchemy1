'use client';

import { Clock, DollarSign, Shield, Unlock } from 'lucide-react';

const WhyChooseUs = () => {
  const valueProps = [
    {
      icon: Clock,
      title: 'Speed That Matters',
      description: 'Get tangible results in under 7 days. No months-long development cycles or endless meetings.',
      highlight: 'Results in days, not months'
    },
    {
      icon: DollarSign,
      title: 'Affordable Validation',
      description: 'Test your concept before investing big. Our fixed pricing means no surprise costs or scope creep.',
      highlight: 'Fixed pricing, no surprises'
    },
    {
      icon: Shield,
      title: 'Clarity & Control',
      description: 'You own both the prototype and the knowledge. Complete transparency in our process and deliverables.',
      highlight: 'Full ownership & transparency'
    },
    {
      icon: Unlock,
      title: 'No Lock-In',
      description: 'We give you the recipe, not just the result. Take your prototype anywhere and continue with any team.',
      highlight: 'Complete freedom to continue'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 text-[#F5F5F7]">
            Why Choose <span className="text-[#FED66D]">IdeaAlchemy</span>
          </h2>
          <p className="text-xl text-[#F5F5F7]/80 max-w-3xl mx-auto">
            We're different from traditional development agencies and consultants
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {valueProps.map((prop, index) => {
            const IconComponent = prop.icon;
            return (
              <div 
                key={index}
                className="relative group h-full"
              >
                <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/30 transition-all duration-300 hover:border-[#FED66D]/50 hover:shadow-2xl hover:shadow-[#FED66D]/10 alchemy-glow h-full min-h-[320px] flex flex-col">
                  <div className="flex items-start gap-6 h-full">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#FED66D]/20 to-[#F59E0B]/20 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#FED66D]/20">
                      <IconComponent className="w-8 h-8 text-[#FED66D]" />
                    </div>
                    
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-serif text-2xl font-bold mb-3 text-[#F5F5F7] group-hover:text-[#FED66D] transition-colors duration-300">
                        {prop.title}
                      </h3>
                      
                      <p className="text-[#F5F5F7]/70 mb-4 leading-relaxed flex-1">
                        {prop.description}
                      </p>
                      
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#5CFBF7] bg-[#5CFBF7]/10 px-3 py-1 rounded-full mt-auto self-start">
                        <div className="w-2 h-2 bg-[#5CFBF7] rounded-full"></div>
                        {prop.highlight}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;