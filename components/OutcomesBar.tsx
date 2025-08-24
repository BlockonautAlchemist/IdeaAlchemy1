'use client';

import { Zap, Timer, FileText, Map } from 'lucide-react';

const OutcomesBar = () => {
  const outcomes = [
    {
      icon: Zap,
      text: 'Transform ideas into gold',
      color: '#FED66D'
    },
    {
      icon: Timer,
      text: 'Demo-ready in days',
      color: '#5CFBF7'
    },
    {
      icon: FileText,
      text: 'Own the code + playbook',
      color: '#AD19D1'
    },
    {
      icon: Map,
      text: 'Clarity on next steps',
      color: '#FED66D'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative">
      <div className="energy-line mb-16 max-w-4xl mx-auto"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {outcomes.map((outcome, index) => {
            const IconComponent = outcome.icon;
            return (
              <div
                key={index}
                className="text-center group alchemy-glow"
              >
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{ 
                    borderColor: outcome.color,
                    boxShadow: `0 0 20px ${outcome.color}20`
                  }}
                >
                  <IconComponent 
                    className="w-8 h-8 transition-colors duration-300" 
                    style={{ color: outcome.color }}
                  />
                </div>
                <p className="text-lg font-medium text-[#F5F5F7] group-hover:text-[#FED66D] transition-colors duration-300">
                  {outcome.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="energy-line mt-16 max-w-4xl mx-auto"></div>
    </section>
  );
};

export default OutcomesBar;