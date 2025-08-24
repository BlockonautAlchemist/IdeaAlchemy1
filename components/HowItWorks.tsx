'use client';

import { MessageSquare, Cpu, BookOpen } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      icon: MessageSquare,
      title: 'Share Your Vision',
      description: 'Fill out our guided form with your idea, target users, and key features. We\'ll ask the right questions to understand your vision.',
      color: '#FED66D'
    },
    {
      number: '2',
      icon: Cpu,
      title: 'We Build the Prototype',
      description: 'Our team creates your AI-powered MVP using cutting-edge tools and frameworks, delivering a working prototype in days.',
      color: '#5CFBF7'
    },
    {
      number: '3',
      icon: BookOpen,
      title: 'You Own the Playbook',
      description: 'Receive your prototype plus detailed documentation, tool recommendations, and a clear roadmap for next steps.',
      color: '#AD19D1'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 text-[#F5F5F7]">
            How It <span className="text-[#FED66D]">Works</span>
          </h2>
          <p className="text-xl text-[#F5F5F7]/80 max-w-3xl mx-auto">
            Our proven 3-step alchemical process transforms your raw idea into refined gold
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-24 left-1/3 right-1/3 h-px bg-gradient-to-r from-[#FED66D] via-[#5CFBF7] to-[#AD19D1] opacity-30"></div>

          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative group">
                <div className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/30 transition-all duration-300 hover:border-[#FED66D]/50 hover:shadow-xl hover:shadow-[#FED66D]/10 alchemy-glow h-full min-h-[320px] flex flex-col">
                  {/* Icon */}
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      backgroundColor: `${step.color}20`,
                      boxShadow: `0 0 30px ${step.color}20`
                    }}
                  >
                    <IconComponent 
                      className="w-8 h-8"
                      style={{ color: step.color }}
                    />
                  </div>

                  <h3 className="font-serif text-2xl font-bold mb-4 text-[#F5F5F7] group-hover:text-[#FED66D] transition-colors duration-300">
                    {step.title}
                  </h3>
                  
                  <p className="text-[#F5F5F7]/70 leading-relaxed flex-1">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;