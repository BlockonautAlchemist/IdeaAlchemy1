'use client';

import { Rocket, ScrollText, Wrench, MapPin } from 'lucide-react';

const WhatYouReceive = () => {
  const deliverables = [
    {
      icon: Rocket,
      title: 'A Working AI-Powered MVP',
      description: 'Fully functional prototype with AI features, clean code, and modern architecture ready for demonstration and testing.',
      features: ['React/Next.js frontend', 'AI integration', 'Responsive design', 'Clean codebase']
    },
    {
      icon: ScrollText,
      title: 'The Alchemist\'s Playbook',
      description: 'Comprehensive documentation explaining every aspect of your prototype, from setup to deployment strategies.',
      features: ['Setup instructions', 'Architecture overview', 'API documentation', 'Deployment guide']
    },
    {
      icon: Wrench,
      title: 'Tool & Service Recommendations',
      description: 'Curated list of services, APIs, and tools specifically chosen for your project type and scale requirements.',
      features: ['Hosting solutions', 'Database options', 'Third-party services', 'Scaling strategies']
    },
    {
      icon: MapPin,
      title: 'A Clear Roadmap to Completion',
      description: 'Step-by-step plan for taking your prototype to a full product, including timelines and milestone markers.',
      features: ['Development phases', 'Feature priorities', 'Resource planning', 'Timeline estimates']
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 text-[#F5F5F7]">
            What You'll <span className="text-[#FED66D]">Receive</span>
          </h2>
          <p className="text-xl text-[#F5F5F7]/80 max-w-3xl mx-auto">
            Everything you need to validate your idea and continue development
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {deliverables.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={index} 
                className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/30 transition-all duration-300 hover:border-[#FED66D]/50 hover:shadow-xl hover:shadow-[#FED66D]/10 alchemy-glow group h-full min-h-[380px] flex flex-col"
              >
                <div className="flex items-start gap-6 h-full">
                  <div className="w-14 h-14 bg-gradient-to-r from-[#FED66D]/20 to-[#F59E0B]/20 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <IconComponent className="w-7 h-7 text-[#FED66D]" />
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-serif text-xl font-bold mb-3 text-[#F5F5F7] group-hover:text-[#FED66D] transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    <p className="text-[#F5F5F7]/70 mb-4 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    
                    <ul className="space-y-2 mt-auto">
                      {item.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2 text-sm text-[#F5F5F7]/60">
                          <div className="w-1.5 h-1.5 bg-[#5CFBF7] rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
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

export default WhatYouReceive;